// Asset: guillotine_wooden_frame | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'guillotine_wooden_frame',
  name: 'Guillotine Wooden Frame',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'articulated_mechanism', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'guillotine', 'timber', 'medieval', 'mechanism', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front catch basket center for small dungeon props or loot drops',
    top_stack: 'Top center of the timber crossbeam pediment for ravens, banners, or small props',
    slot_1: 'Rear timber bench surface for staging crates, ropes, or dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'ironbound_crypt', 'gilded_tribunal']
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
      min: 2.15,
      max: 3.05,
      step: 0.05
    },
    hasScaffoldSteps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropAmount: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Oak Scaffold',
      values: { colorway: 'aged_oak', accentColor: '', frameHeight: 2.55, hasScaffoldSteps: true, dropAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Frame',
      values: { colorway: 'ironbound_crypt', accentColor: '', frameHeight: 2.15, hasScaffoldSteps: false, dropAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Tribunal Scaffold',
      values: { colorway: 'gilded_tribunal', accentColor: '', frameHeight: 3.05, hasScaffoldSteps: true, dropAmount: 0.2, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Moonlit Triggered Frame',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', frameHeight: 2.65, hasScaffoldSteps: true, dropAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Field Sled Frame',
      values: { colorway: 'gilded_tribunal', accentColor: '#FF9E2C', frameHeight: 2.40, hasScaffoldSteps: false, dropAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dungeon_stocks',
    'iron_dungeon_cage',
    'wall_mounted_torch',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'ironbound_crypt', 'gilded_tribunal'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 2.15, 3.05, 2.55);
  const hasScaffoldSteps = options.hasScaffoldSteps !== undefined ? Boolean(options.hasScaffoldSteps) : true;
  const dropAmount = clamp(options.dropAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasScaffoldSteps, dropAmount, nightMode, scale: scaleVal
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
    aged_oak:        { wood: '#8E603A', darkWood: '#5F3D22', iron: '#383F49', brass: '#D4A24C', blade: '#B8C4D0', rope: '#C8A977', basket: '#A97E4F', grip: '#C93B4B', glow: '#FF9E2C' },
    ironbound_crypt: { wood: '#5A4A3E', darkWood: '#3D322B', iron: '#2B313B', brass: '#8E99A8', blade: '#9BA8B8', rope: '#9E9078', basket: '#7A6854', grip: '#2F6FD6', glow: '#00E5FF' },
    gilded_tribunal: { wood: '#704026', darkWood: '#4B2816', iron: '#3A322C', brass: '#E2B448', blade: '#C7D3DF', rope: '#D4B684', basket: '#B58952', grip: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckH = (hasScaffoldSteps ? 0.24 : 0.10) * S;
  const footH = (hasScaffoldSteps ? 0.04 : 0.025) * S;
  const deckTopY = footH + deckH;
  const deckW = (hasScaffoldSteps ? 1.56 : 1.22) * S;
  const deckD = (hasScaffoldSteps ? 1.44 : 1.08) * S;

  const postHalfX = 0.35 * S;
  const postW = 0.13 * S;
  const postD = 0.15 * S;
  const clearH = Math.max(1.75 * S, frameHeight * S - deckTopY - 0.18 * S);
  const topBeamH = 0.16 * S;
  const topBeamD = 0.19 * S;
  const topBeamW = postHalfX * 2 + postW * 2.55;
  const topBeamY = deckTopY + clearH;
  const topBeamTopY = topBeamY + topBeamH;
  const pedimentH = 0.14 * S;

  const innerSpan = postHalfX * 2 - postW;
  const railThick = 0.024 * S;
  const carriageW = innerSpan - railThick * 2 - 0.018 * S;
  const moutonH = 0.17 * S;
  const moutonD = 0.092 * S;
  const bladeH = 0.24 * S;
  const bladeDropSlope = 0.13 * S;
  const bladeThick = 0.018 * S;

  const lunetteY = deckTopY + 0.62 * S;
  const lunetteHalfH = 0.11 * S;
  const benchTopY = lunetteY - 0.04 * S;
  const benchLen = 0.68 * S;
  const benchCenterZ = -postD * 0.5 - benchLen * 0.5 + 0.02 * S;
  const basketZ = postD * 0.5 + 0.26 * S;

  const bladeRestY = topBeamY - moutonH * 0.5 - 0.08 * S;
  const bladeImpactY = lunetteY + lunetteHalfH + bladeH * 0.52;
  const dropTravel = Math.max(0.45 * S, bladeRestY - bladeImpactY);

  const pulleyY = topBeamTopY + pedimentH + 0.085 * S;
  const leverY = deckTopY + 0.88 * S;
  const rPulley = 0.085 * S;
  const rRope = 0.013 * S;
  const rRivet = 0.012 * S;

  const L = strictLayout({
    S, deckH, footH, deckTopY, deckW, deckD,
    postHalfX, postW, postD, clearH,
    topBeamH, topBeamD, topBeamW, topBeamY, topBeamTopY, pedimentH,
    innerSpan, railThick, carriageW, moutonH, moutonD, bladeH, bladeDropSlope, bladeThick,
    lunetteY, lunetteHalfH, benchTopY, benchLen, benchCenterZ, basketZ,
    bladeRestY, bladeImpactY, dropTravel,
    pulleyY, leverY, rPulley, rRope, rRivet, hasScaffoldSteps
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.4;
  const matWood = makeMat('mat_guillotine_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_guillotine_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_guillotine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_guillotine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBlade = makeMat('mat_guillotine_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_guillotine_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBasket = makeMat('mat_guillotine_basket', 'wood_natural', {
    color: pal.basket, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGrip = makeMat('mat_guillotine_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.48, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_guillotine_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_guillotine_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_guillotine_wood) matByName.mat_guillotine_wood.color.set(p.wood);
    if (matByName.mat_guillotine_dark_wood) matByName.mat_guillotine_dark_wood.color.set(p.darkWood);
    if (matByName.mat_guillotine_iron) matByName.mat_guillotine_iron.color.set(p.iron);
    if (matByName.mat_guillotine_brass) matByName.mat_guillotine_brass.color.set(p.brass);
    if (matByName.mat_guillotine_blade) matByName.mat_guillotine_blade.color.set(p.blade);
    if (matByName.mat_guillotine_rope) matByName.mat_guillotine_rope.color.set(p.rope);
    if (matByName.mat_guillotine_basket) matByName.mat_guillotine_basket.color.set(p.basket);
    if (matByName.mat_guillotine_grip) matByName.mat_guillotine_grip.color.set(p.grip);
    if (matByName.mat_guillotine_glow) {
      matByName.mat_guillotine_glow.color.set(gHex);
      setDayEmissive(matByName.mat_guillotine_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_guillotine_glow, gHex, 1.55);
    }
  });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  // ---- 1. Base Platform / Timber Sled ----
  if (L.hasScaffoldSteps) {
    const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.018 * S, 2, smoothVal);
    const deckMesh = markNamedPart(makeMesh('scaffold_deck', deckGeo, matDarkWood));
    deckMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const plankCount = 6;
    const plankW = (L.deckW - 0.10 * S) / plankCount - 0.012 * S;
    const plankGeo = makeRoundedBox(plankW, 0.024 * S, L.deckD - 0.04 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < plankCount; i++) {
      const px = -L.deckW * 0.5 + 0.05 * S + (i + 0.5) * ((L.deckW - 0.10 * S) / plankCount);
      const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
      plank.position.set(px, L.deckTopY + 0.008 * S, 0);
      plank.rotation.z = (rand() - 0.5) * 0.012;
      animGroup.add(plank);
    }
    plankGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH + 0.01 * S, 0.18 * S, 0.012 * S, 1, 2.8));
    const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.deckH + 0.016 * S, 0.075 * S, 0.010 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
        foot.position.set(sx * (L.deckW * 0.5 - 0.11 * S), L.footH * 0.5, sz * (L.deckD * 0.5 - 0.11 * S));
        animGroup.add(foot);

        const bracket = makeMesh(`deck_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
        bracket.position.set(sx * (L.deckW * 0.5 - 0.022 * S), L.footH + L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.022 * S));
        animGroup.add(bracket);

        const riv = makeMesh(`deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.deckW * 0.5 + 0.016 * S), L.footH + L.deckH * 0.72, sz * (L.deckD * 0.5 - 0.03 * S));
        animGroup.add(riv);
      }
    }
    footGeo.dispose();
    cornerBracketGeo.dispose();

    // Rear access timber steps (2 non-overlapping treads)
    const stepW = 0.64 * S;
    const step1H = L.deckTopY * 0.56;
    const step2H = L.deckTopY * 0.28;
    const step1Geo = makeRoundedBox(stepW, step1H, 0.22 * S, 0.012 * S, 1, 2.5);
    const step1 = markNamedPart(makeMesh('scaffold_step_upper', step1Geo, matWood));
    step1.position.set(0, step1H * 0.5, -L.deckD * 0.5 - 0.105 * S);
    animGroup.add(step1);
    step1Geo.dispose();

    const step2Geo = makeRoundedBox(stepW - 0.02 * S, step2H, 0.22 * S, 0.012 * S, 1, 2.5);
    const step2 = makeMesh('scaffold_step_lower', step2Geo, matDarkWood);
    step2.position.set(0, step2H * 0.5, -L.deckD * 0.5 - 0.32 * S);
    animGroup.add(step2);
    step2Geo.dispose();

    // Woven wicker catch basket on front deck
    const basketGeo = makeLatheProfile([
      [0, 0],
      [0.14 * S, 0],
      [0.18 * S, 0.16 * S],
      [0.195 * S, 0.30 * S],
      [0.175 * S, 0.31 * S],
      [0.155 * S, 0.16 * S],
      [0.12 * S, 0.03 * S],
      [0, 0.03 * S]
    ], 16);
    const basketMesh = markNamedPart(makeMesh('catch_basket', basketGeo, matBasket));
    basketMesh.position.set(0, L.deckTopY + 0.012 * S, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const basketRim = makeMesh('catch_basket_rim', new THREE.TorusGeometry(0.186 * S, 0.018 * S, 8, 16), matGrip);
    basketRim.rotation.x = Math.PI * 0.5;
    basketRim.position.set(0, L.deckTopY + 0.312 * S, L.basketZ);
    animGroup.add(basketRim);
  } else {
    // Low heavy timber sled base
    const skidGeo = makeRoundedBox(0.18 * S, L.deckH, L.deckD, 0.016 * S, 2, smoothVal);
    for (const sx of [-1, 1]) {
      const skid = markNamedPart(makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matDarkWood));
      skid.position.set(sx * L.postHalfX, L.footH + L.deckH * 0.5, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();

    const crossTieGeo = makeRoundedBox(L.deckW, L.deckH * 0.78, 0.16 * S, 0.014 * S, 1, smoothVal);
    for (const [ti, tz] of [[1, -L.deckD * 0.34], [2, 0], [3, L.deckD * 0.34]]) {
      const tie = makeMesh(`base_cross_tie_${ti}`, crossTieGeo, matWood);
      tie.position.set(0, L.footH + L.deckH * 0.42, tz);
      animGroup.add(tie);
    }
    crossTieGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH + 0.01 * S, 0.16 * S, 0.010 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`sled_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matIron);
        pad.position.set(sx * L.postHalfX, L.footH * 0.5, sz * (L.deckD * 0.5 - 0.12 * S));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  // ---- 2. Twin Upright Timber Posts, Iron Guide Rails & Bracing Struts ----
  const postGeo = makeRoundedBox(L.postW, L.clearH + 0.04 * S, L.postD, 0.016 * S, 2, smoothVal);
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.clearH - 0.08 * S, 0.048 * S, 0.006 * S, 1, 3.2));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.068 * S, L.postD + 0.022 * S, 0.010 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const postX = sx * L.postHalfX;
    const post = markNamedPart(makeMesh(`upright_post_${tag}`, postGeo, matWood));
    post.position.set(postX, L.deckTopY + L.clearH * 0.5 - 0.01 * S, 0);
    animGroup.add(post);

    const rail = makeMesh(`guide_rail_${tag}`, railGeo, matIron);
    rail.position.set(sx * (L.postHalfX - L.postW * 0.5 - L.railThick * 0.35), L.deckTopY + L.clearH * 0.5, 0);
    animGroup.add(rail);

    for (const [bi, byFrac] of [[1, 0.06], [2, 0.44], [3, 0.90]]) {
      const band = makeMesh(`post_band_${tag}_${bi}`, bandGeo, matIron);
      band.position.set(postX, L.deckTopY + L.clearH * byFrac, 0);
      animGroup.add(band);

      const riv = makeMesh(`post_rivet_${tag}_${bi}`, rivetGeo, matBrass);
      riv.position.set(postX, L.deckTopY + L.clearH * byFrac, L.postD * 0.5 + 0.014 * S);
      animGroup.add(riv);
    }

    // Outer side diagonal buttress strut
    const sideAnchorX = sx * (L.deckW * 0.5 - 0.14 * S);
    makeStrutBetween(
      `side_buttress_${tag}`,
      [sideAnchorX, L.deckTopY + 0.01 * S, 0],
      [postX + sx * L.postW * 0.35, L.deckTopY + L.clearH * 0.44, 0],
      [0.044 * S, 0.038 * S],
      matDarkWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Rear diagonal stability strut (back-3/4 silhouette detail)
    makeStrutBetween(
      `rear_buttress_${tag}`,
      [postX, L.deckTopY + 0.01 * S, -L.deckD * 0.5 + 0.14 * S],
      [postX, L.deckTopY + L.clearH * 0.46, -L.postD * 0.35],
      [0.042 * S, 0.036 * S],
      matDarkWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  railGeo.dispose();
  bandGeo.dispose();

  // ---- 3. Top Crossbeam, Gable Pediment, Crest Plaque & Pulley Assembly ----
  const topBeamGeo = makeRoundedBox(L.topBeamW, L.topBeamH, L.topBeamD, 0.018 * S, 2, smoothVal);
  const topBeam = markNamedPart(makeMesh('top_crossbeam', topBeamGeo, matWood));
  topBeam.position.set(0, L.topBeamY + L.topBeamH * 0.5, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const pedPts = [
    [-L.topBeamW * 0.44, 0],
    [L.topBeamW * 0.44, 0],
    [L.topBeamW * 0.34, L.pedimentH],
    [-L.topBeamW * 0.34, L.pedimentH]
  ];
  const pedGeo = makeBeveledExtrude(pedPts, L.topBeamD * 0.82, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const pediment = markNamedPart(makeMesh('top_pediment_cap', pedGeo, matDarkWood));
  pediment.position.set(0, L.topBeamTopY - 0.008 * S, 0);
  animGroup.add(pediment);
  pedGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.topBeamH + 0.02 * S, L.topBeamD + 0.02 * S, 0.010 * S, 1, 3.0));
  const mortiseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.034 * S, L.topBeamH + 0.026 * S, L.topBeamD + 0.024 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`crossbeam_cap_${tag}`, endCapGeo, matIron);
    cap.position.set(sx * (L.topBeamW * 0.5 - 0.01 * S), L.topBeamY + L.topBeamH * 0.5, 0);
    animGroup.add(cap);

    const strap = makeMesh(`crossbeam_mortise_strap_${tag}`, mortiseStrapGeo, matBrass);
    strap.position.set(sx * L.postHalfX, L.topBeamY + L.topBeamH * 0.5, 0);
    animGroup.add(strap);
  }
  endCapGeo.dispose();
  mortiseStrapGeo.dispose();

  // Embossed tribunal warning plaque decal on front of crossbeam
  const matPlaqueDecal = makeCanvasDecal('mat_guillotine_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRIBUNAL VII', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('crossbeam_crest_plaque', topBeam, matPlaqueDecal, [0.34 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Top iron pulley yoke & articulated pulley_wheel_pivot
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `pulley_yoke_${sz > 0 ? 'f' : 'b'}`,
      [0, L.topBeamTopY + L.pedimentH - 0.02 * S, sz * 0.048 * S],
      [0, L.pulleyY, sz * 0.044 * S],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_wheel_pivot', animGroup, [0, L.pulleyY, 0], {
    role: 'pulley_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const pulleyOffset = makeOffsetGroup(pulleyPivot, 'pulley_spin_offset', { rot: [0, 0, -dropAmount * 4.5] });
  const pulleyRim = makeMesh('pulley_rim', new THREE.TorusGeometry(L.rPulley, 0.018 * S, 8, 18), matBrass);
  pulleyOffset.add(pulleyRim);
  const pulleyHub = makeMesh('pulley_hub', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.098 * S, 10), matIron);
  pulleyHub.rotation.x = Math.PI * 0.5;
  pulleyOffset.add(pulleyHub);
  for (let sp = 0; sp < 4; sp++) {
    const spoke = makeMesh(`pulley_spoke_${sp + 1}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.rPulley * 1.85, 6), matBrass);
    spoke.rotation.z = (sp * Math.PI) / 4;
    pulleyOffset.add(spoke);
  }

  // ---- 4. Rear Bench (Bascule) & Hinged Lunette Neck Yoke ----
  const benchPlankGeo = makeRoundedBox(0.38 * S, 0.056 * S, L.benchLen, 0.012 * S, 2, smoothVal);
  const benchPlank = markNamedPart(makeMesh('bascule_bench', benchPlankGeo, matWood));
  benchPlank.position.set(0, L.benchTopY - 0.028 * S, L.benchCenterZ);
  animGroup.add(benchPlank);
  benchPlankGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bench_leg_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.15 * S, L.deckTopY + 0.01 * S, L.benchCenterZ - L.benchLen * 0.30],
      [sx * 0.13 * S, L.benchTopY - 0.04 * S, L.benchCenterZ - L.benchLen * 0.24],
      [0.036 * S, 0.032 * S],
      matDarkWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Lower fixed lunette yoke block with semicircular relief
  const lunW = L.innerSpan + 0.03 * S;
  const rNeck = 0.085 * S;
  const lowLunPts = [
    [-lunW * 0.5, -L.lunetteHalfH],
    [lunW * 0.5, -L.lunetteHalfH],
    [lunW * 0.5, 0],
    [rNeck, 0],
    [rNeck * 0.72, -rNeck * 0.68],
    [0, -rNeck * 0.92],
    [-rNeck * 0.72, -rNeck * 0.68],
    [-rNeck, 0],
    [-lunW * 0.5, 0]
  ];
  const lowLunGeo = makeBeveledExtrude(lowLunPts, 0.088 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const lowerLunette = markNamedPart(makeMesh('lunette_lower_block', lowLunGeo, matDarkWood));
  lowerLunette.position.set(0, L.lunetteY, 0);
  animGroup.add(lowerLunette);
  lowLunGeo.dispose();

  // Hinged upper lunette clamp (`lid_pivot` at upper-rear rim Z <= 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lunetteY + L.lunetteHalfH, -0.046 * S], {
    role: 'lunette_clamp_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: 1.0 - dropAmount
  }));
  const clampOpenAng = (1.0 - dropAmount) * 0.24;
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-clampOpenAng, 0, 0] });

  const upLunPts = [
    [-lunW * 0.5 + 0.01 * S, -L.lunetteHalfH],
    [-rNeck, -L.lunetteHalfH],
    [-rNeck * 0.72, -L.lunetteHalfH + rNeck * 0.68],
    [0, -L.lunetteHalfH + rNeck * 0.92],
    [rNeck * 0.72, -L.lunetteHalfH + rNeck * 0.68],
    [rNeck, -L.lunetteHalfH],
    [lunW * 0.5 - 0.01 * S, -L.lunetteHalfH],
    [lunW * 0.5 - 0.01 * S, 0],
    [-lunW * 0.5 + 0.01 * S, 0]
  ];
  const upLunGeo = makeBeveledExtrude(upLunPts, 0.084 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const upperLunette = markNamedPart(makeMesh('lunette_upper_clamp', upLunGeo, matWood));
  upperLunette.position.set(0, 0, 0.046 * S);
  lidOffset.add(upperLunette);
  upLunGeo.dispose();

  const latchHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.078 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const latchHasp = makeMesh('lunette_latch_hasp', latchHaspGeo, matBrass);
  latchHasp.position.set(lunW * 0.34, -L.lunetteHalfH * 0.5, 0.092 * S);
  lidOffset.add(latchHasp);
  latchHaspGeo.dispose();

  // ---- 5. Sliding Weighted Blade Carriage (`prismatic_slide` along Y) ----
  const carriagePivot = markNamedPart(mountPivotAtLocal('blade_carriage_pivot', animGroup, [0, L.bladeRestY, 0], {
    role: 'blade_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.dropTravel, 0] },
    defaultOpenRatio: dropAmount
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'blade_carriage_offset', {
    pos: [0, -dropAmount * L.dropTravel, 0]
  });

  // Heavy weighted timber + cast-iron mouton headblock
  const moutonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW, L.moutonH, L.moutonD, 0.014 * S, 2, 2.6));
  const mouton = markNamedPart(makeMesh('blade_mouton_block', moutonGeo, matIron));
  carriageOffset.add(mouton);
  moutonGeo.dispose();

  const moutonStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.moutonH + 0.018 * S, L.moutonD + 0.018 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const mStrap = makeMesh(`mouton_strap_${sx > 0 ? 'l' : 'r'}`, moutonStrapGeo, matBrass);
    mStrap.position.set(sx * (L.carriageW * 0.34), 0, 0);
    carriageOffset.add(mStrap);
  }
  moutonStrapGeo.dispose();

  const liftRing = makeMesh('mouton_lift_ring', new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 14), matBrass);
  liftRing.position.set(0, L.moutonH * 0.5 + 0.026 * S, 0);
  carriageOffset.add(liftRing);

  // Angled 45-degree beveled steel blade
  const bw = L.carriageW * 0.94;
  const bladePts = [
    [-bw * 0.5, 0],
    [bw * 0.5, 0],
    [bw * 0.5, -(L.bladeH - L.bladeDropSlope)],
    [-bw * 0.5, -L.bladeH]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const bladeMesh = markNamedPart(makeMesh('guillotine_blade', bladeGeo, matBlade));
  bladeMesh.position.set(0, -L.moutonH * 0.42, 0);
  carriageOffset.add(bladeMesh);
  bladeGeo.dispose();

  for (const [bi, bx] of [[1, -bw * 0.34], [2, -bw * 0.12], [3, bw * 0.12], [4, bw * 0.34]]) {
    const bolt = makeMesh(`blade_bolt_${bi}`, rivetGeo, matBrass);
    bolt.position.set(bx, -L.moutonH * 0.54, L.bladeThick * 0.5 + 0.008 * S);
    carriageOffset.add(bolt);
  }

  // ---- 6. Braided Hoist Rope, Winch Cleat & Articulated Release Lever ----
  const currentRingY = L.bladeRestY - dropAmount * L.dropTravel + L.moutonH * 0.5 + 0.03 * S;
  const hoistRopeGeo = makeTaperedTube(
    [
      [0, currentRingY, 0],
      [0, L.pulleyY - L.rPulley * 0.25, 0],
      [-L.rPulley * 0.85, L.pulleyY + L.rPulley * 0.65, 0],
      [-L.postHalfX - L.postW * 0.58, L.topBeamY - 0.12 * S, 0],
      [-L.postHalfX - L.postW * 0.58, L.leverY, 0.02 * S]
    ],
    L.rRope,
    24,
    8
  );
  const hoistRope = markNamedPart(makeMesh('hoist_rope', hoistRopeGeo, matRope));
  animGroup.add(hoistRope);
  hoistRopeGeo.dispose();

  // Timber rope cleat + rope coil on right (-X) upright
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const cleat = makeMesh('rope_cleat', cleatGeo, matIron);
  cleat.position.set(-L.postHalfX - L.postW * 0.5 - 0.018 * S, L.leverY - 0.16 * S, 0);
  animGroup.add(cleat);
  cleatGeo.dispose();

  for (let c = 0; c < 3; c++) {
    const coil = makeMesh(`rope_coil_${c + 1}`, new THREE.TorusGeometry(0.036 * S, L.rRope * 0.92, 6, 12), matRope);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.set(-L.postHalfX - L.postW * 0.5 - 0.026 * S, L.leverY - 0.18 * S + c * 0.022 * S, 0);
    animGroup.add(coil);
  }

  // Release lever (`lever_pivot` on right upright post, high-contrast grip affordance)
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.14 * S, 0.11 * S, 0.010 * S, 1, 3.0));
  const leverBox = makeMesh('lever_housing', leverBoxGeo, matIron);
  leverBox.position.set(-L.postHalfX - L.postW * 0.5 - 0.02 * S, L.leverY, 0.02 * S);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.postHalfX - L.postW * 0.5 - 0.048 * S, L.leverY, 0.02 * S], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 10] },
    defaultOpenRatio: dropAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-dropAmount * 0.85, 0, 0] });

  const leverArm = makeMesh('lever_arm', new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.34 * S, 8), matBrass);
  leverArm.position.set(0, 0.16 * S, 0);
  leverOffset.add(leverArm);

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0.01 * S],
    [0.028 * S, 0.07 * S],
    [0.022 * S, 0.13 * S],
    [0, 0.14 * S]
  ], 12);
  const leverGrip = markNamedPart(makeMesh('lever_grip', gripGeo, matGrip));
  leverGrip.position.set(0, 0.28 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const leverRune = makeMesh('lever_trigger_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  leverRune.position.set(0, 0.43 * S, 0);
  leverOffset.add(leverRune);

  // ---- 7. Asymmetric Hero Accent: Left (+X) Wrought-Iron Dungeon Lantern ----
  const lanternArmY = L.topBeamY - 0.22 * S;
  const lanternX = L.postHalfX + L.postW * 0.5 + 0.22 * S;
  makeStrutBetween(
    'lantern_arm_top',
    [L.postHalfX + L.postW * 0.4, lanternArmY, 0],
    [lanternX, lanternArmY + 0.02 * S, 0],
    [0.016 * S, 0.013 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_arm_brace',
    [L.postHalfX + L.postW * 0.4, lanternArmY - 0.18 * S, 0],
    [lanternX - 0.06 * S, lanternArmY, 0],
    [0.012 * S, 0.010 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [lanternX, lanternArmY + 0.01 * S, 0],
    [lanternX, lanternArmY - 0.09 * S, 0],
    [0.008 * S, 0.008 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternY = lanternArmY - 0.21 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [0.092 * S, 0.01 * S],
    [0.064 * S, 0.065 * S],
    [0.022 * S, 0.105 * S],
    [0, 0.115 * S]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('side_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternX, lanternY + 0.075 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0.012 * S],
    [0.082 * S, 0.042 * S],
    [0, 0.046 * S]
  ], 10);
  const lanternBase = makeMesh('side_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternY - 0.115 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.066 * S, 0.058 * S, 0.16 * S, 8);
  const lanternGlass = makeMesh('side_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameCore = makeMesh('side_lantern_flame', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false);
  flameCore.position.set(lanternX, lanternY - 0.005 * S, 0);
  flameCore.scale.set(0.85, 1.35, 0.85);
  animGroup.add(flameCore);

  rivetGeo.dispose();

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckTopY + (L.hasScaffoldSteps ? 0.18 : 0.04) * S, L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topBeamTopY + L.pedimentH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.benchTopY, L.benchCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_guillotine_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY * 0.5, 0],
    halfExtents: [L.deckW * 0.5, L.deckTopY * 0.5, L.deckD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_guillotine_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY + (L.topBeamTopY - L.deckTopY) * 0.5, 0],
    halfExtents: [L.topBeamW * 0.48, (L.topBeamTopY - L.deckTopY) * 0.5, L.topBeamD * 0.65],
    layer: 'prop'
  });
  addAutoCollider(carriageOffset, {
    name: 'col_blade_carriage',
    type: 'box',
    parentNode: carriageOffset,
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