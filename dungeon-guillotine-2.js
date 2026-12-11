// Asset: dungeon_guillotine | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_guillotine',
  name: 'Dungeon Guillotine',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'guillotine', 'trap', 'medieval', 'mechanism', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the wooden stock lunette for status VFX or prop placement',
    slot_1: 'Inside the front catch basket for loot drops or small props',
    top_stack: 'Center crest of the top crossbeam for mounting banners, skulls, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'cursed_obsidian', 'royal_inquisition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.05,
      step: 0.05
    },
    hasCatchBasket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bladeDrop: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironbound Oak Guillotine',
      values: { colorway: 'ironbound_oak', accentColor: '', frameHeight: 2.55, hasCatchBasket: true, bladeDrop: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Frame',
      values: { colorway: 'cursed_obsidian', accentColor: '', frameHeight: 2.10, hasCatchBasket: false, bladeDrop: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Inquisition Tower',
      values: { colorway: 'royal_inquisition', accentColor: '', frameHeight: 3.05, hasCatchBasket: true, bladeDrop: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cursed Arcane Trap',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', frameHeight: 2.65, hasCatchBasket: true, bladeDrop: 0.25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tripped Royal Frame',
      values: { colorway: 'royal_inquisition', accentColor: '#FF9E2C', frameHeight: 2.40, hasCatchBasket: false, bladeDrop: 1.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'executioner_greataxe',
    'wooden_dungeon_stocks',
    'iron_wall_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'cursed_obsidian', 'royal_inquisition'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.10, 3.05, 2.55);
  const hasCatchBasket = options.hasCatchBasket !== undefined ? Boolean(options.hasCatchBasket) : true;
  const bladeDrop = clamp(options.bladeDrop, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasCatchBasket, bladeDrop, nightMode, scale: scaleVal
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
    ironbound_oak: {
      wood: '#855834', woodDark: '#593920', stone: '#707884',
      iron: '#3A414A', blade: '#BCC7D4', brass: '#D4A24C',
      wicker: '#B8925A', grip: '#C93B4B', rune: '#FF9E2C'
    },
    cursed_obsidian: {
      wood: '#4B444D', woodDark: '#302B33', stone: '#545B66',
      iron: '#2C313A', blade: '#9BA9BA', brass: '#8D99AE',
      wicker: '#7A6855', grip: '#8E3B8A', rune: '#00E5FF'
    },
    royal_inquisition: {
      wood: '#6E3B28', woodDark: '#472316', stone: '#868C96',
      iron: '#363B45', blade: '#CDD6E0', brass: '#E3B448',
      wicker: '#C49A5E', grip: '#B8293D', rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthW = 1.56 * S;
  const plinthD = 1.44 * S;
  const plinthH = 0.09 * S;
  const deckW = 1.42 * S;
  const deckD = 1.30 * S;
  const deckH = 0.13 * S;
  const deckY = plinthH + deckH - 0.01 * S;
  const frameZ = 0.08 * S;
  const postOffsetX = 0.44 * S;
  const postW = 0.13 * S;
  const postD = 0.15 * S;
  const topBeamH = 0.18 * S;
  const topBeamD = 0.21 * S;
  const topBeamW = postOffsetX * 2 + 0.36 * S;
  const totalH = frameHeight * S;
  const topBeamY = totalH - topBeamH * 0.5;
  const postH = topBeamY - deckY + 0.03 * S;
  const stockW = postOffsetX * 2 - postW + 0.03 * S;
  const stockH = 0.18 * S;
  const stockD = 0.10 * S;
  const stockY = deckY + 0.54 * S;
  const rNeck = 0.105 * S;
  const carriageW = postOffsetX * 2 - postW - 0.035 * S;
  const carriageH = 0.17 * S;
  const carriageD = 0.115 * S;
  const bladeH = 0.34 * S;
  const bladeW = carriageW - 0.02 * S;
  const bladeThick = 0.022 * S;
  const bladeArmedY = topBeamY - topBeamH * 0.5 - carriageH * 0.5 - 0.05 * S;
  const bladeDroppedY = stockY + stockH * 0.5 + bladeH * 0.5 + carriageH * 0.5 - 0.12 * S;
  const dropTravel = Math.max(0.25 * S, bladeArmedY - bladeDroppedY);
  const leverX = postOffsetX + postW * 0.5 + 0.12 * S;
  const leverY = deckY + 0.52 * S;
  const basketZ = frameZ + 0.36 * S;
  const basketH = 0.34 * S;
  const rBasketBot = 0.17 * S;
  const rBasketTop = 0.23 * S;
  const rPulley = 0.095 * S;
  const rDrum = 0.068 * S;
  const drumY = deckY + 0.36 * S;
  const drumZ = frameZ - 0.44 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, deckW, deckD, deckH, deckY,
    frameZ, postOffsetX, postW, postD, postH,
    topBeamW, topBeamH, topBeamD, topBeamY, totalH,
    stockW, stockH, stockD, stockY, rNeck,
    carriageW, carriageH, carriageD, bladeH, bladeW, bladeThick,
    bladeArmedY, bladeDroppedY, dropTravel,
    leverX, leverY, basketZ, basketH, rBasketBot, rBasketTop,
    rPulley, rDrum, drumY, drumZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_guillotine_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_guillotine_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_guillotine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_guillotine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBlade = makeMat('mat_guillotine_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matBrass = makeMat('mat_guillotine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWicker = makeMat('mat_guillotine_wicker', 'cloth_accent', {
    color: pal.wicker, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGrip = makeMat('mat_guillotine_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.58, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_guillotine_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matRune = makeMat('mat_guillotine_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_guillotine_wood) matByName.mat_guillotine_wood.color.set(p.wood);
    if (matByName.mat_guillotine_wood_dark) matByName.mat_guillotine_wood_dark.color.set(p.woodDark);
    if (matByName.mat_guillotine_stone) matByName.mat_guillotine_stone.color.set(p.stone);
    if (matByName.mat_guillotine_iron) matByName.mat_guillotine_iron.color.set(p.iron);
    if (matByName.mat_guillotine_blade) matByName.mat_guillotine_blade.color.set(p.blade);
    if (matByName.mat_guillotine_brass) matByName.mat_guillotine_brass.color.set(p.brass);
    if (matByName.mat_guillotine_wicker) matByName.mat_guillotine_wicker.color.set(p.wicker);
    if (matByName.mat_guillotine_grip) matByName.mat_guillotine_grip.color.set(p.grip);
    if (matByName.mat_guillotine_rune) {
      matByName.mat_guillotine_rune.color.set(rCol);
      setDayEmissive(matByName.mat_guillotine_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_guillotine_rune, rCol, 1.55);
    }
  });

  // 1. Stepped Stone Plinth & Timber Platform Deck
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.97));
  const plinthMesh = markNamedPart(makeMesh('platform_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, smooth);
  const deckMesh = markNamedPart(makeMesh('platform_timber_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.plinthH - 0.01 * S + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Plank seam strips on top of deck for tactile top_down detail
  const plankGeo = makeRoundedBox(L.deckW - 0.08 * S, 0.014 * S, 0.16 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const pz = -L.deckD * 0.40 + i * (L.deckD * 0.16);
    const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(0, L.deckY + 0.003 * S, pz);
    plank.rotation.y = (rand() - 0.5) * 0.018;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // Corner iron brackets + rivets on platform
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.deckH + 0.016 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cMesh = makeMesh(`deck_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      cMesh.position.set(sx * (L.deckW * 0.5 - 0.04 * S), L.plinthH - 0.01 * S + L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.04 * S));
      animGroup.add(cMesh);

      const rv = makeMesh(`deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.deckW * 0.5 - 0.03 * S), L.deckY + 0.012 * S, sz * (L.deckD * 0.5 - 0.03 * S));
      animGroup.add(rv);
    }
  }
  cornerGeo.dispose();

  // Rear access stairs (-Z) for back_34 richness
  const step1Geo = makeRoundedBox(0.76 * S, 0.095 * S, 0.24 * S, 0.014 * S, 2, smooth);
  const step1 = markNamedPart(makeMesh('rear_step_lower', step1Geo, matWoodDark));
  step1.position.set(0, 0.0475 * S, -L.plinthD * 0.5 - 0.10 * S);
  animGroup.add(step1);
  step1Geo.dispose();

  const step2Geo = makeRoundedBox(0.70 * S, 0.085 * S, 0.18 * S, 0.012 * S, 2, smooth);
  const step2 = makeMesh('rear_step_upper', step2Geo, matWood);
  step2.position.set(0, 0.135 * S, -L.plinthD * 0.5 - 0.01 * S);
  animGroup.add(step2);
  step2Geo.dispose();

  // Front verdict plaque decal
  const matPlaqueDecal = makeCanvasDecal('mat_guillotine_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARD IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('deck_front_plaque', deckMesh, matPlaqueDecal, [0.34 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Twin Upright Guide Posts, Iron Channels & Buttress Struts
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.018 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.14 * S, L.postD + 0.045 * S, 0.014 * S, 1, 2.8));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.postH - 0.18 * S, 0.068 * S, 0.007 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postOffsetX;

    const post = markNamedPart(makeMesh(`upright_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.deckY - 0.015 * S + L.postH * 0.5, L.frameZ);
    animGroup.add(post);

    const shoe = makeMesh(`post_iron_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.deckY + 0.055 * S, L.frameZ);
    animGroup.add(shoe);

    // Inner guide channel rail
    const rail = makeMesh(`guide_rail_${tag}`, railGeo, matIron);
    rail.position.set(px - sx * (L.postW * 0.5 + 0.004 * S), L.deckY + L.postH * 0.5 + 0.03 * S, L.frameZ);
    animGroup.add(rail);

    // Rear angled buttress strut + side angled knee brace
    makeStrutBetween(
      `rear_buttress_${tag}`,
      [px, L.deckY + 0.04 * S, L.frameZ - 0.52 * S],
      [px, L.deckY + L.postH * 0.44, L.frameZ - L.postD * 0.35],
      [0.048 * S, 0.042 * S], matWoodDark, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `side_brace_${tag}`,
      [px + sx * 0.21 * S, L.deckY + 0.04 * S, L.frameZ],
      [px + sx * L.postW * 0.35, L.deckY + L.postH * 0.28, L.frameZ],
      [0.042 * S, 0.036 * S], matWoodDark, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Iron reinforcement bands mid-post
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.055 * S, L.postD + 0.024 * S, 0.009 * S, 1, 2.8));
    const strap = makeMesh(`post_strap_${tag}`, strapGeo, matIron);
    strap.position.set(px, L.deckY + L.postH * 0.68, L.frameZ);
    animGroup.add(strap);
    strapGeo.dispose();

    const rvF = makeMesh(`post_rivet_${tag}`, rivetGeo, matBrass);
    rvF.position.set(px, L.deckY + L.postH * 0.68, L.frameZ + L.postD * 0.5 + 0.015 * S);
    animGroup.add(rvF);
  }
  postGeo.dispose(); shoeGeo.dispose(); railGeo.dispose();

  // 3. Top Crossbeam (Lintel), Pulley Crown & Heraldic Crest Decal
  const topBeamGeo = makeRoundedBox(L.topBeamW, L.topBeamH, L.topBeamD, 0.022 * S, 2, smooth);
  const topBeam = markNamedPart(makeMesh('top_crossbeam', topBeamGeo, matWoodDark));
  topBeam.position.set(0, L.topBeamY, L.frameZ);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  // End iron caps on top crossbeam
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.topBeamH + 0.024 * S, L.topBeamD + 0.024 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbeam_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matIron);
    cap.position.set(sx * (L.topBeamW * 0.5 - 0.015 * S), L.topBeamY, L.frameZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Pulley housing arch & brass wheel on top of crossbeam
  const pulleyArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0], [0.14 * S, 0], [0.11 * S, 0.16 * S], [0.04 * S, 0.22 * S],
    [-0.04 * S, 0.22 * S], [-0.11 * S, 0.16 * S]
  ], 0.13 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 }));
  const pulleyArch = markNamedPart(makeMesh('top_pulley_housing', pulleyArchGeo, matIron));
  pulleyArch.position.set(0, L.topBeamY + L.topBeamH * 0.5 - 0.015 * S, L.frameZ);
  animGroup.add(pulleyArch);
  pulleyArchGeo.dispose();

  const pulleyWheelGeo = new THREE.CylinderGeometry(L.rPulley, L.rPulley, 0.042 * S, 16);
  const pulleyWheel = markNamedPart(makeMesh('top_pulley_wheel', pulleyWheelGeo, matBrass));
  pulleyWheel.rotation.z = Math.PI / 2;
  pulleyWheel.position.set(0, L.topBeamY + L.topBeamH * 0.5 + 0.11 * S, L.frameZ);
  animGroup.add(pulleyWheel);
  pulleyWheelGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_guillotine_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B211A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1C1612';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('crossbeam_front_crest', topBeam, matCrestDecal, [0.36 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Sculpted Wooden Stock (Lower Fixed Lunette + Upper Hinged Clamp)
  const sHalfW = L.stockW * 0.5;
  const sHalfH = L.stockH * 0.5;
  const rN = L.rNeck;
  const lowerStockPts = [
    [-sHalfW, -sHalfH],
    [sHalfW, -sHalfH],
    [sHalfW, sHalfH],
    [rN, sHalfH],
    [rN * 0.72, sHalfH - rN * 0.68],
    [0, sHalfH - rN],
    [-rN * 0.72, sHalfH - rN * 0.68],
    [-rN, sHalfH],
    [-sHalfW, sHalfH]
  ];
  const lowerStockGeo = makeBeveledExtrude(lowerStockPts, L.stockD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const lowerStock = markNamedPart(makeMesh('stock_lower_lunette', lowerStockGeo, matWoodDark));
  lowerStock.position.set(0, L.stockY, L.frameZ);
  animGroup.add(lowerStock);
  lowerStockGeo.dispose();

  // Vertical wooden legs supporting lower stock down to deck
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stock_leg_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.stockW * 0.34), L.deckY - 0.01 * S, L.frameZ],
      [sx * (L.stockW * 0.34), L.stockY - sHalfH + 0.02 * S, L.frameZ],
      [0.044 * S, 0.042 * S], matWood, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Hinged Upper Lunette Clamp (Zeroed Rest Pose)
  const stockClampPivot = markNamedPart(mountPivotAtLocal(
    'stock_clamp_pivot', animGroup,
    [sHalfW - 0.01 * S, L.stockY + sHalfH + 0.006 * S, L.frameZ],
    {
      role: 'stock_clamp_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-75, 0] },
      defaultOpenRatio: 0
    }
  ));
  const upperH = L.stockH * 0.88;
  const upperStockPts = [
    [0, 0],
    [0, upperH],
    [-L.stockW + 0.02 * S, upperH],
    [-L.stockW + 0.02 * S, 0],
    [-sHalfW - rN, 0],
    [-sHalfW - rN * 0.72, rN * 0.65],
    [-sHalfW, rN * 0.92],
    [-sHalfW + rN * 0.72, rN * 0.65],
    [-sHalfW + rN, 0]
  ];
  const upperStockGeo = makeBeveledExtrude(upperStockPts, L.stockD - 0.008 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2
  });
  const upperStock = markNamedPart(makeMesh('stock_upper_clamp', upperStockGeo, matWood));
  upperStock.position.set(0, 0, 0);
  stockClampPivot.add(upperStock);
  upperStockGeo.dispose();

  const clampHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, L.stockD + 0.024 * S, 0.008 * S, 1, 2.8));
  const clampHinge = makeMesh('stock_clamp_hinge_knuckle', clampHingeGeo, matIron);
  clampHinge.position.set(0, 0.015 * S, 0);
  stockClampPivot.add(clampHinge);
  clampHingeGeo.dispose();

  // 5. Prismatic Sliding Blade Carriage & Diagonal Steel Blade
  const bladePivot = markNamedPart(mountPivotAtLocal(
    'blade_slide_pivot', animGroup,
    [0, L.bladeArmedY, L.frameZ],
    {
      role: 'blade_drop_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-L.dropTravel, 0] },
      slideAxis: [0, 1, 0],
      defaultOpenRatio: bladeDrop
    }
  ));
  const bladeOffset = makeOffsetGroup(bladePivot, 'blade_drop_offset', {
    rot: [0, 0, 0],
    pos: [0, -bladeDrop * L.dropTravel, 0]
  });

  // Heavy iron-bound counterweight block (mouton)
  const carriageGeo = makeRoundedBox(L.carriageW, L.carriageH, L.carriageD, 0.016 * S, 2, smooth);
  const carriageMesh = markNamedPart(makeMesh('blade_counterweight', carriageGeo, matWoodDark));
  carriageMesh.position.set(0, 0, 0);
  bladeOffset.add(carriageMesh);
  carriageGeo.dispose();

  // Iron clamping collar + brass weights + glowing arcane rune medallion on carriage
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW + 0.02 * S, 0.052 * S, L.carriageD + 0.022 * S, 0.008 * S, 1, 2.8));
  const collarMesh = makeMesh('carriage_iron_collar', collarGeo, matIron);
  collarMesh.position.set(0, -L.carriageH * 0.28, 0);
  bladeOffset.add(collarMesh);
  collarGeo.dispose();

  const weightGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.055 * S, 10);
  for (const [wi, wx] of [[1, -0.21 * S], [2, 0.21 * S]]) {
    const wt = makeMesh(`carriage_brass_weight_${wi}`, weightGeo, matBrass);
    wt.position.set(wx, L.carriageH * 0.5 + 0.018 * S, 0);
    bladeOffset.add(wt);
  }
  weightGeo.dispose();

  const ringEye = makeMesh('carriage_rope_ring', new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 14), matIron);
  ringEye.position.set(0, L.carriageH * 0.5 + 0.025 * S, 0);
  bladeOffset.add(ringEye);

  const runeCore = makeMesh('carriage_rune_medallion', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matRune, false);
  runeCore.position.set(0, 0.015 * S, L.carriageD * 0.5 + 0.016 * S);
  bladeOffset.add(runeCore);

  // Diagonal Guillotine Steel Blade
  const bHalfW = L.bladeW * 0.5;
  const bladePts = [
    [-bHalfW, L.bladeH * 0.5],
    [bHalfW, L.bladeH * 0.5],
    [bHalfW, -L.bladeH * 0.10],
    [-bHalfW, -L.bladeH * 0.5]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }), 0.24);
  const bladeMesh = markNamedPart(makeMesh('guillotine_steel_blade', bladeGeo, matBlade));
  bladeMesh.position.set(0, -L.carriageH * 0.5 - L.bladeH * 0.5 + 0.03 * S, 0);
  bladeOffset.add(bladeMesh);
  bladeGeo.dispose();

  // Blade mounting rivets
  for (let ri = 0; ri < 4; ri++) {
    const rx = (-0.36 + ri * 0.24) * L.bladeW;
    const rv = makeMesh(`blade_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(rx, -L.carriageH * 0.28, L.carriageD * 0.5 + 0.014 * S);
    bladeOffset.add(rv);
  }

  // 6. Articulated Release Lever Mechanism (Right Side -X)
  const quadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, -0.05 * S], [0.14 * S, -0.05 * S], [0.11 * S, 0.12 * S],
    [0, 0.16 * S], [-0.11 * S, 0.12 * S]
  ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 1 }));
  const leverBox = markNamedPart(makeMesh('lever_quadrant_housing', quadGeo, matIron));
  leverBox.position.set(-L.leverX, L.leverY, L.frameZ);
  animGroup.add(leverBox);
  quadGeo.dispose();

  // Bridge from right upright post to lever housing
  makeStrutBetween(
    'lever_mount_bracket',
    [-L.postOffsetX, L.leverY, L.frameZ],
    [-L.leverX, L.leverY, L.frameZ],
    0.034 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot', animGroup,
    [-L.leverX, L.leverY, L.frameZ],
    {
      role: 'release_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-40, 40] },
      defaultOpenRatio: bladeDrop
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [-0.32 + bladeDrop * 0.68, 0, 0],
    pos: [0, 0, 0]
  });

  const leverShaft = makeStrutBetween(
    'lever_iron_arm',
    [0, 0, 0],
    [0, 0.34 * S, 0.04 * S],
    [0.016 * S, 0.014 * S], matIron, { embed: 0.015 * S, radialSeg: 8, parent: leverOffset }
  );
  markNamedPart(leverShaft);

  const gripGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.008 * S], [0.032 * S, 0.048 * S],
    [0.028 * S, 0.105 * S], [0.036 * S, 0.125 * S], [0, 0.145 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('lever_crimson_grip', gripGeo, matGrip));
  leverGrip.position.set(0, 0.31 * S, 0.036 * S);
  leverGrip.rotation.x = 0.12;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const leverGem = makeMesh('lever_indicator_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matRune, false);
  leverGem.position.set(-0.032 * S, 0.06 * S, 0.065 * S);
  leverBox.add(leverGem);

  // 7. Rear Rope Winch Drum & Continuous Hoist Rope
  const drumGeo = new THREE.CylinderGeometry(L.rDrum, L.rDrum, 0.42 * S, 14);
  const drumMesh = markNamedPart(makeMesh('rear_winch_drum', drumGeo, matWoodDark));
  drumMesh.rotation.z = Math.PI / 2;
  drumMesh.position.set(0, L.drumY, L.drumZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const flangeGeo = new THREE.CylinderGeometry(L.rDrum * 1.48, L.rDrum * 1.48, 0.024 * S, 14);
  for (const sx of [-1, 1]) {
    const fl = makeMesh(`winch_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
    fl.rotation.z = Math.PI / 2;
    fl.position.set(sx * 0.21 * S, L.drumY, L.drumZ);
    animGroup.add(fl);

    makeStrutBetween(
      `winch_stanchion_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.24 * S, L.deckY - 0.01 * S, L.drumZ],
      [sx * 0.24 * S, L.drumY + 0.04 * S, L.drumZ],
      0.026 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  flangeGeo.dispose();

  // Hoist rope from carriage ring -> top pulley -> rear winch drum
  const ropeStartY = L.bladeArmedY - bladeDrop * L.dropTravel + L.carriageH * 0.5 + 0.02 * S;
  const pulleyTopY = L.topBeamY + L.topBeamH * 0.5 + 0.11 * S + L.rPulley * 0.85;
  const ropeGeo = makeTaperedTube([
    [0, ropeStartY, L.frameZ],
    [0, pulleyTopY, L.frameZ],
    [0, pulleyTopY - 0.03 * S, L.frameZ - 0.11 * S],
    [0, L.drumY + L.rDrum * 0.6, L.drumZ]
  ], 0.014 * S, 16, 8);
  const ropeMesh = markNamedPart(makeMesh('hoist_hemp_rope', ropeGeo, matWicker));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // 8. Hanging Iron Dungeon Lantern (Left Side +X — Asymmetric Focal Accent & Night Glow)
  const lantY = L.deckY + L.postH * 0.72;
  const lantX = L.postOffsetX + L.postW * 0.5 + 0.22 * S;
  makeStrutBetween(
    'lantern_bracket_arm',
    [L.postOffsetX, lantY + 0.08 * S, L.frameZ],
    [lantX, lantY + 0.08 * S, L.frameZ],
    0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_bracket_brace',
    [L.postOffsetX, lantY - 0.08 * S, L.frameZ],
    [lantX - 0.05 * S, lantY + 0.08 * S, L.frameZ],
    0.014 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [lantX, lantY + 0.08 * S, L.frameZ],
    [lantX, lantY - 0.04 * S, L.frameZ],
    0.010 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );

  const lantCapGeo = makeLatheProfile([
    [0, 0.09 * S], [0.055 * S, 0.06 * S], [0.095 * S, 0.01 * S],
    [0.095 * S, -0.01 * S], [0, -0.01 * S]
  ], 8);
  const lantCap = markNamedPart(makeMesh('lantern_iron_roof', lantCapGeo, matIron));
  lantCap.position.set(lantX, lantY - 0.04 * S, L.frameZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.032 * S, 0.13 * S, 0.008 * S, 1, 2.8));
  const lantBase = makeMesh('lantern_iron_base', lantBaseGeo, matIron);
  lantBase.position.set(lantX, lantY - 0.22 * S, L.frameZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = new THREE.CylinderGeometry(0.064 * S, 0.052 * S, 0.16 * S, 8);
  const lantGlass = makeMesh('lantern_glass_housing', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantY - 0.13 * S, L.frameZ);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantCore = makeMesh('lantern_rune_flame', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matRune, false);
  lantCore.position.set(lantX, lantY - 0.13 * S, L.frameZ);
  animGroup.add(lantCore);

  // 9. Optional Front Woven Catch Basket (Structure Toggle)
  if (hasCatchBasket) {
    const bH = L.basketH;
    const rBot = L.rBasketBot;
    const rTop = L.rBasketTop;
    const basketGeo = makeLatheProfile([
      [0, 0],
      [rBot, 0],
      [rBot + (rTop - rBot) * 0.58, bH * 0.55],
      [rTop, bH],
      [rTop - 0.024 * S, bH + 0.014 * S],
      [rTop - 0.042 * S, bH - 0.01 * S],
      [rBot - 0.034 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    const basketMesh = markNamedPart(makeMesh('catch_wicker_basket', basketGeo, matWicker));
    basketMesh.position.set(0, L.deckY - 0.008 * S, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const strawGeo = makeSmoothBlob(rBot * 0.88, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19
    });
    const strawMesh = makeMesh('basket_straw_liner', strawGeo, matWood);
    strawMesh.position.set(0, L.deckY + 0.08 * S, L.basketZ);
    animGroup.add(strawMesh);
    strawGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 12);
    for (const sx of [-1, 1]) {
      const hMesh = makeMesh(`basket_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matWoodDark);
      hMesh.rotation.y = Math.PI / 2;
      hMesh.position.set(sx * (rTop + 0.006 * S), L.deckY + bH * 0.72, L.basketZ);
      animGroup.add(hMesh);
    }
    handleGeo.dispose();
  }
  rivetGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.stockY + L.stockH * 0.5, L.frameZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + (hasCatchBasket ? 0.14 * S : 0.02 * S), L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topBeamY + L.topBeamH * 0.5 + 0.21 * S, L.frameZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, deckMesh], {
    name: 'col_guillotine_platform',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([topBeam, lowerStock], {
    name: 'col_guillotine_frame',
    type: 'box',
    parentNode: animGroup,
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