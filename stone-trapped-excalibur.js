// Asset: stone_trapped_excalibur | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Arthurian faceted granite boulder on stepped octagonal dais with iron anvil cleft,
// sliding Excalibur hero blade (prismatic_slide), glowing core_pivot gem, and optional shrine relics.

export const meta = {
  id: 'stone_trapped_excalibur',
  name: 'Stone-Trapped Excalibur',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'excalibur', 'sword', 'stone', 'shrine', 'relic', 'fantasy', 'arthurian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Sword-cleft anvil basin for arcane seal VFX or ritual pickups',
    top_stack: 'Pommel crown anchor atop Excalibur for floating quest markers or status VFX',
    slot_1: 'Front dais offering step for candles, chalices, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'camelot_granite',
      options: ['camelot_granite', 'mossy_glade', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boulderWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    hasShrineRelics: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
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
      label: 'Camelot Relic Shrine',
      values: { colorway: 'camelot_granite', accentColor: '', boulderWidth: 1.04, hasShrineRelics: true, pullAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Glade Stone',
      values: { colorway: 'mossy_glade', accentColor: '', boulderWidth: 0.80, hasShrineRelics: false, pullAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sovereign Dais',
      values: { colorway: 'camelot_granite', accentColor: '#FFCA3A', boulderWidth: 1.32, hasShrineRelics: true, pullAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Runic Awakening',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', boulderWidth: 1.08, hasShrineRelics: true, pullAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Drawn Forest Blade',
      values: { colorway: 'mossy_glade', accentColor: '#FF9E2C', boulderWidth: 1.16, hasShrineRelics: false, pullAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'royal_paladin_shield',
    'ancient_stone_altar',
    'dungeon_brazier_stand',
    'medieval_iron_chandelier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
    buildHeroBlade, buildSculptedWeaponGrip,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['camelot_granite', 'mossy_glade', 'obsidian_crypt'], 'camelot_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boulderWidth = clamp(options.boulderWidth, 0.80, 1.32, 1.04);
  const hasShrineRelics = options.hasShrineRelics !== undefined ? Boolean(options.hasShrineRelics) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boulderWidth, hasShrineRelics, pullAmount, nightMode, scale: scaleVal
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
    camelot_granite: {
      stone: '#7D8591', plinth: '#636B76', moss: '#4E8C46',
      steel: '#C2CEDB', gold: '#D8A64A', iron: '#3A414C',
      leather: '#5C3824', shield: '#2F6FD6', rune: '#00E5FF'
    },
    mossy_glade: {
      stone: '#757E78', plinth: '#5C655D', moss: '#3F8E47',
      steel: '#B8C6D2', gold: '#CFA049', iron: '#424946',
      leather: '#6A4228', shield: '#3B8C5A', rune: '#52FF9A'
    },
    obsidian_crypt: {
      stone: '#484D58', plinth: '#363A44', moss: '#3B5C54',
      steel: '#B6C4D8', gold: '#C89844', iron: '#2A2F38',
      leather: '#4A2C26', shield: '#7A2E4D', rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.camelot_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rDaisOuter = boulderWidth * 0.64 * S;
  const rDaisInner = boulderWidth * 0.51 * S;
  const daisLowerH = 0.095 * S;
  const daisUpperH = 0.085 * S;
  const daisTopY = daisLowerH + daisUpperH;
  const rBoulder = boulderWidth * 0.42 * S;
  const boulderH = 0.58 * S;
  const boulderCenterY = daisTopY + boulderH * 0.42;
  const anvilY = daisTopY + boulderH * 0.84;
  const anvilH = 0.14 * S;
  const cleftY = anvilY + anvilH * 0.92;
  const bladeLen = 0.92 * S;
  const guardLocalY = 0.36 * S;
  const gripLen = 0.24 * S;
  const rGrip = 0.024 * S;
  const pommelTopLocalY = guardLocalY + gripLen + 0.095 * S;
  const pullMax = 0.36 * S;
  const rShield = 0.19 * S;
  const rCandle = 0.028 * S;

  const L = strictLayout({
    S, hasShrineRelics,
    rDaisOuter, rDaisInner, daisLowerH, daisUpperH, daisTopY,
    rBoulder, boulderH, boulderCenterY, anvilY, anvilH, cleftY,
    bladeLen, guardLocalY, gripLen, rGrip, pommelTopLocalY, pullMax,
    rShield, rCandle
  });

  const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.plinth, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_shrine_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.82, metalness: 0.01
  });
  const matSteel = makeMat('mat_excalibur_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_excalibur_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_anvil_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_grip_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matShield = makeMat('mat_relic_shield', 'cloth_accent', {
    color: pal.shield, roughness: 0.46, metalness: 0.14
  });
  const matWax = makeMat('mat_votive_wax', 'primary_surface', {
    color: '#F5EBD6', roughness: 0.54, metalness: 0.01
  });
  const matRuneCore = makeMat('mat_excalibur_rune', 'emissive_core', {
    color: runeHex, roughness: 0.10, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_votive_flame', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.12, metalness: 0.05,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.camelot_granite;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
    if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
    if (matByName.mat_excalibur_steel) matByName.mat_excalibur_steel.color.set(p.steel);
    if (matByName.mat_excalibur_gold) matByName.mat_excalibur_gold.color.set(p.gold);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_grip_leather) matByName.mat_grip_leather.color.set(p.leather);
    if (matByName.mat_relic_shield) matByName.mat_relic_shield.color.set(p.shield);
    if (matByName.mat_excalibur_rune) {
      matByName.mat_excalibur_rune.color.set(gHex);
      setDayEmissive(matByName.mat_excalibur_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_excalibur_rune, gHex, 1.45);
    }
    if (matByName.mat_votive_flame) {
      setDayEmissive(matByName.mat_votive_flame, '#FF9E2C', 0.42);
      setNightEmissive(matByName.mat_votive_flame, '#FF9E2C', 1.55);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const daisLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDaisOuter), L.daisLowerH, 0.014 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }
  ));
  const daisLower = markNamedPart(makeMesh('shrine_dais_lower', daisLowerGeo, matPlinth));
  daisLower.position.set(0, L.daisLowerH * 0.5, 0);
  animGroup.add(daisLower);
  daisLowerGeo.dispose();

  const daisUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDaisInner), L.daisUpperH, 0.012 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const daisUpper = markNamedPart(makeMesh('shrine_dais_upper', daisUpperGeo, matPlinth));
  daisUpper.position.set(0, L.daisLowerH + L.daisUpperH * 0.5, 0);
  animGroup.add(daisUpper);
  daisUpperGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.016 * S, 2, 2.5, 0.84));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const dist = L.rDaisOuter * 0.82;
    const curb = makeMesh(`dais_corner_post_${i + 1}`, curbGeo, matPlinth);
    curb.position.set(Math.cos(a) * dist, L.daisLowerH + 0.045 * S, Math.sin(a) * dist);
    curb.rotation.y = -a;
    animGroup.add(curb);
  }
  curbGeo.dispose();

  const boulderGroup = makeGroup('boulder_cluster');
  const mainBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
    wSeg: 11, hSeg: 9, amp: 0.14, freq: 2.3, scaleX: 1.08, scaleY: 0.78, scaleZ: 0.96, seed: 19
  })));
  const mainBoulder = markNamedPart(makeMesh('boulder_main', mainBoulderGeo, matStone));
  mainBoulder.position.set(0, L.boulderCenterY, 0);
  boulderGroup.add(mainBoulder);
  mainBoulderGeo.dispose();

  const spurDefs = [
    { name: 'boulder_spur_l', r: L.rBoulder * 0.56, pos: [L.rBoulder * 0.62, L.daisTopY + 0.15 * S, 0.08 * S], rot: [0.12, 0.4, -0.18], seed: 31 },
    { name: 'boulder_spur_r', r: L.rBoulder * 0.52, pos: [-L.rBoulder * 0.58, L.daisTopY + 0.14 * S, -0.06 * S], rot: [-0.08, -0.5, 0.16], seed: 47 },
    { name: 'boulder_spur_back', r: L.rBoulder * 0.60, pos: [0.06 * S, L.daisTopY + 0.18 * S, -L.rBoulder * 0.56], rot: [-0.14, 0.2, 0.06], seed: 63 }
  ];
  for (const sp of spurDefs) {
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sp.r, {
      wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.5, scaleX: 1.05, scaleY: 0.76, scaleZ: 0.92, seed: sp.seed
    })));
    const spur = makeMesh(sp.name, sGeo, matStone);
    spur.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    spur.rotation.set(sp.rot[0] + (rand() - 0.5) * 0.05, sp.rot[1], sp.rot[2]);
    boulderGroup.add(spur);
    sGeo.dispose();
  }
  animGroup.add(boulderGroup);

  const anvilBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.anvilH, 0.28 * S, 0.022 * S, 2, 2.6, 0.86));
  const anvilBlock = markNamedPart(makeMesh('anvil_collar_block', anvilBlockGeo, matIron));
  anvilBlock.position.set(0, L.anvilY + L.anvilH * 0.42, 0);
  animGroup.add(anvilBlock);
  anvilBlockGeo.dispose();

  const cleftFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.26 * S, 0.045 * S, 0.16 * S, 0.036 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }
  ));
  const cleftFrame = markNamedPart(makeMesh('anvil_cleft_bezel', cleftFrameGeo, matGold));
  cleftFrame.position.set(0, L.cleftY - 0.012 * S, 0);
  animGroup.add(cleftFrame);
  cleftFrameGeo.dispose();

  const cleftSealGeo = makeRoundedBox(0.145 * S, 0.014 * S, 0.055 * S, 0.005 * S, 1, 2.4);
  const cleftSeal = markNamedPart(makeMesh('cleft_rune_seal', cleftSealGeo, matRuneCore, false));
  cleftSeal.position.set(0, L.cleftY - 0.008 * S, 0);
  animGroup.add(cleftSeal);
  cleftSealGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`anvil_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGold);
      rv.position.set(sx * 0.135 * S, L.anvilY + L.anvilH * 0.72, sz * 0.088 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.045 * S, 0.012 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('shrine_front_plaque', plaqueGeo, matPlinth));
  plaqueMesh.position.set(0, L.daisTopY + 0.14 * S, L.rBoulder * 0.86);
  plaqueMesh.rotation.x = -0.18;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_excalibur_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A3F48';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.55, 42);
    ctx2d.lineTo(w * 0.45, 42);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXCALIBUR', w * 0.5, h * 0.58, w - 48);
    ctx2d.fillStyle = '#D8A64A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('REX QUONDAM', w * 0.5, h * 0.80, w - 56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.24 });
  mountSurfaceDecal('plaque_inscription_decal', plaqueMesh, matPlaqueDecal, [0.23 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.04 * S, 0.01 * S, 1, 2.5));
  const backBracket = makeMesh('back_anchor_bracket', backBracketGeo, matIron);
  backBracket.position.set(0, L.daisTopY + 0.20 * S, -L.rBoulder * 0.90);
  animGroup.add(backBracket);
  backBracketGeo.dispose();

  const backRing = makeMesh('back_iron_ring', new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 14), matIron);
  backRing.position.set(0, L.daisTopY + 0.175 * S, -L.rBoulder * 0.95);
  animGroup.add(backRing);

  const swordPivot = markNamedPart(mountPivotAtLocal('drawer_excalibur_pivot', animGroup, [0, L.cleftY, 0], {
    role: 'sword_pull',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.pullMax] },
    defaultOpenRatio: pullAmount
  }));
  const swordOffset = makeOffsetGroup(swordPivot, 'sword_pull_offset', {
    rot: [0, 0, 0],
    pos: [0, pullAmount * L.pullMax, 0]
  });

  const bladeHolder = makeGroup('excalibur_blade_holder');
  bladeHolder.position.set(0, L.guardLocalY + 0.01 * S, 0);
  bladeHolder.rotation.z = Math.PI;
  const heroBlade = buildHeroBlade({
    blade: matSteel,
    core: matRuneCore,
    frame: matGold,
    emissive: matRuneCore
  }, {
    scale: S,
    length: L.bladeLen,
    widthBase: 0.095 * S,
    widthShoulder: 0.072 * S,
    thickX: 0.024 * S,
    hasFuller: true,
    hasRunes: true,
    name: 'excalibur_blade'
  });
  bladeHolder.add(heroBlade.group);
  swordOffset.add(bladeHolder);

  const guardPts = [
    [-0.24 * S, 0.032 * S], [-0.15 * S, 0.042 * S], [-0.075 * S, 0.058 * S],
    [0, 0.068 * S],
    [0.075 * S, 0.058 * S], [0.15 * S, 0.042 * S], [0.24 * S, 0.032 * S],
    [0.21 * S, -0.026 * S], [0.11 * S, -0.022 * S], [0.055 * S, -0.048 * S],
    [0, -0.065 * S],
    [-0.055 * S, -0.048 * S], [-0.11 * S, -0.022 * S], [-0.21 * S, -0.026 * S]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.058 * S, 0.011 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const guardMesh = markNamedPart(makeMesh('excalibur_crossguard', guardGeo, matGold));
  guardMesh.position.set(0, L.guardLocalY, 0);
  swordOffset.add(guardMesh);
  guardGeo.dispose();

  const quillonCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 1)));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`excalibur_quillon_cap_${sx > 0 ? 'l' : 'r'}`, quillonCapGeo, matGold);
    cap.position.set(sx * 0.235 * S, L.guardLocalY + 0.004 * S, 0);
    cap.scale.set(1.15, 0.92, 0.85);
    swordOffset.add(cap);
  }
  quillonCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swordOffset, [0, L.guardLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const guardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const sz of [1, -1]) {
    const gMesh = makeMesh(`excalibur_guard_gem_${sz > 0 ? 'f' : 'b'}`, guardGemGeo, matRuneCore, false);
    gMesh.position.set(0, 0, sz * 0.036 * S);
    gMesh.scale.set(0.85, 1.15, 0.58);
    corePivot.add(gMesh);
  }
  guardGemGeo.dispose();

  const gripRes = buildSculptedWeaponGrip({
    leather: matLeather,
    metal: matGold,
    gem: matRuneCore
  }, {
    scale: S,
    length: L.gripLen,
    radius: L.rGrip,
    wrapStyle: 'leather_spiral',
    name: 'excalibur_grip'
  });
  gripRes.group.position.set(0, L.guardLocalY + 0.048 * S, 0);
  swordOffset.add(gripRes.group);

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0.008 * S],
    [0.048 * S, 0.036 * S],
    [0.042 * S, 0.068 * S],
    [0.022 * S, 0.088 * S],
    [0, 0.095 * S]
  ], 10));
  const pommelMesh = markNamedPart(makeMesh('excalibur_pommel', pommelGeo, matGold));
  pommelMesh.position.set(0, L.guardLocalY + 0.048 * S + L.gripLen - 0.015 * S, 0);
  swordOffset.add(pommelMesh);
  pommelGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const pommelGem = makeMesh('excalibur_pommel_gem', pommelGemGeo, matRuneCore, false);
  pommelGem.position.set(0, L.pommelTopLocalY + 0.012 * S, 0);
  swordOffset.add(pommelGem);
  pommelGemGeo.dispose();

  if (L.hasShrineRelics) {
    const mossDefs = [
      { pos: [L.rBoulder * 0.72, L.daisTopY + 0.02 * S, 0.16 * S], r: 0.11 * S, sx: 1.35, sz: 0.95, seed: 11 },
      { pos: [-L.rBoulder * 0.65, L.daisTopY + 0.02 * S, 0.24 * S], r: 0.095 * S, sx: 1.15, sz: 1.10, seed: 23 },
      { pos: [0.14 * S, L.daisTopY + 0.02 * S, -L.rBoulder * 0.78], r: 0.12 * S, sx: 1.4, sz: 0.85, seed: 37 },
      { pos: [-0.22 * S, L.anvilY - 0.02 * S, 0.16 * S], r: 0.075 * S, sx: 1.2, sz: 0.9, seed: 51 }
    ];
    for (const [mIdx, mDef] of mossDefs.entries()) {
      const mGeo = makeSmoothBlob(mDef.r, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: mDef.sx, scaleY: 0.36, scaleZ: mDef.sz, seed: mDef.seed
      });
      const mMesh = makeMesh(`shrine_moss_${mIdx + 1}`, mGeo, matMoss);
      mMesh.position.set(mDef.pos[0], mDef.pos[1], mDef.pos[2]);
      animGroup.add(mMesh);
      mGeo.dispose();
    }

    for (const [tIdx, tx, tz, rotY] of [
      [1, L.rDaisInner * 0.84, L.rDaisInner * 0.32, 0.4],
      [2, -L.rDaisInner * 0.80, -L.rDaisInner * 0.28, 1.9],
      [3, L.rDaisInner * 0.28, -L.rDaisInner * 0.84, 3.1]
    ]) {
      const tuft = makeGroundFoliageClump(`shrine_grass_tuft_${tIdx}`, matMoss, {
        blades: 5, width: 0.09 * S, height: 0.11 * S, tiltDeg: 22
      });
      tuft.position.set(tx, L.daisLowerH + 0.005 * S, tz);
      tuft.rotation.y = rotY;
      animGroup.add(tuft);
    }

    const shieldGroup = makeGroup('relic_shield_group');
    const shieldBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S],
      [L.rShield, -0.008 * S],
      [L.rShield, 0.018 * S],
      [L.rShield * 0.82, 0.028 * S],
      [0, 0.042 * S]
    ], 16));
    shieldBodyGeo.rotateX(Math.PI * 0.5);
    const shieldBody = markNamedPart(makeMesh('relic_shield_body', shieldBodyGeo, matShield));
    shieldGroup.add(shieldBody);
    shieldBodyGeo.dispose();

    const shieldRim = makeMesh('relic_shield_rim', new THREE.TorusGeometry(L.rShield * 0.96, 0.015 * S, 8, 20), matGold);
    shieldRim.position.z = 0.012 * S;
    shieldGroup.add(shieldRim);

    const shieldBoss = makeMesh('relic_shield_boss', new THREE.SphereGeometry(0.048 * S, 10, 8), matGold);
    shieldBoss.scale.set(1, 1, 0.55);
    shieldBoss.position.z = 0.040 * S;
    shieldGroup.add(shieldBoss);

    const shieldTilt = -0.34;
    const shieldCenterY = L.daisLowerH + L.rShield * Math.cos(Math.abs(shieldTilt)) + 0.006 * S;
    shieldGroup.position.set(-L.rBoulder * 0.88, shieldCenterY, L.rBoulder * 0.56);
    shieldGroup.rotation.set(shieldTilt, -0.58, 0.08);
    animGroup.add(shieldGroup);

    const candleBaseX = L.rDaisInner * 0.72;
    const candleBaseZ = L.rDaisInner * 0.54;
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.105 * S, 0.018 * S], [0.085 * S, 0.024 * S], [0, 0.016 * S]
    ], 12));
    const saucer = markNamedPart(makeMesh('votive_candle_saucer', saucerGeo, matIron));
    saucer.position.set(candleBaseX, L.daisLowerH, candleBaseZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.013 * S, 0.012 * S], [0.010 * S, 0.032 * S], [0, 0.048 * S]
    ], 8);
    for (const [cIdx, dx, dz, ch] of [[1, -0.024 * S, 0.010 * S, 0.13 * S], [2, 0.028 * S, -0.016 * S, 0.092 * S]]) {
      const cGeo = makeLatheProfile([
        [0, 0], [L.rCandle, 0], [L.rCandle * 0.94, ch], [0, ch - 0.006 * S]
      ], 10);
      const candle = makeMesh(`votive_candle_${cIdx}`, cGeo, matWax);
      candle.position.set(candleBaseX + dx, L.daisLowerH + 0.014 * S, candleBaseZ + dz);
      animGroup.add(candle);
      cGeo.dispose();

      const flame = makeMesh(`votive_flame_${cIdx}`, flameGeo, matFlame, false);
      flame.position.set(candleBaseX + dx, L.daisLowerH + 0.014 * S + ch + 0.002 * S, candleBaseZ + dz);
      animGroup.add(flame);
    }
    flameGeo.dispose();

    const brazX = -L.rDaisInner * 0.64;
    const brazZ = -L.rDaisInner * 0.60;
    const brazY = L.daisLowerH + 0.24 * S;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.085 * S, 0.015 * S], [0.125 * S, 0.075 * S], [0.105 * S, 0.082 * S], [0, 0.038 * S]
    ], 12));
    const bowl = markNamedPart(makeMesh('shrine_brazier_bowl', bowlGeo, matIron));
    bowl.position.set(brazX, brazY, brazZ);
    animGroup.add(bowl);
    bowlGeo.dispose();

    const emberGeo = makeFaceted(makeSmoothBlob(0.072 * S, {
      wSeg: 7, hSeg: 5, amp: 0.18, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 89
    }));
    const ember = makeMesh('shrine_brazier_embers', emberGeo, matFlame, false);
    ember.position.set(brazX, brazY + 0.056 * S, brazZ);
    animGroup.add(ember);
    emberGeo.dispose();

    for (let li = 0; li < 3; li++) {
      const a = (li / 3) * Math.PI * 2 + 0.3;
      const pBot = [brazX + Math.cos(a) * 0.11 * S, L.daisLowerH + 0.005 * S, brazZ + Math.sin(a) * 0.11 * S];
      const pTop = [brazX + Math.cos(a) * 0.075 * S, brazY + 0.035 * S, brazZ + Math.sin(a) * 0.075 * S];
      makeStrutBetween(`brazier_leg_${li + 1}`, pBot, pTop, [0.013 * S, 0.010 * S], matIron, {
        embedA: 0.008 * S, embedB: 0.012 * S, radialSeg: 7, parent: animGroup
      });
    }
  }

  addSocket('interior_socket', animGroup, [0, L.cleftY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', swordOffset, [0, L.pommelTopLocalY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.daisLowerH, L.rDaisOuter * 0.78], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([daisLower, daisUpper, boulderGroup, anvilBlock], {
    name: 'col_shrine_boulder',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swordOffset, {
    name: 'col_excalibur_sword',
    type: 'capsule',
    parentNode: swordOffset,
    layer: 'mechanism'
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