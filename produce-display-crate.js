// Asset: produce_display_crate | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Tiered wooden retail produce display crate with slatted bins, stocked fruit, chalkboard sign & gooseneck lamp.

export const meta = {
  id: 'produce_display_crate',
  name: 'Produce Display Crate',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'retail_display', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['retail', 'market', 'crate', 'produce', 'grocery', 'display', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the primary upper display bin for featured produce or signage props',
    top_stack: 'Top center of the signboard header for hanging tags or promotional markers',
    slot_1: 'Bottom tier display bin center for produce baskets or small props',
    slot_2: 'Middle tier display bin center when 2 or more tiers are active',
    slot_3: 'Upper tier display bin center when 3 tiers are active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orchard_oak',
      options: ['orchard_oak', 'market_pine', 'artisan_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.28,
      step: 0.08
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasProduceStock: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orchard 2-Tier Display',
      values: { colorway: 'orchard_oak', accentColor: '', crateWidth: 0.96, tierCount: 2, hasProduceStock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Floor Crate',
      values: { colorway: 'market_pine', accentColor: '', crateWidth: 0.72, tierCount: 1, hasProduceStock: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 3-Tier Market Rack',
      values: { colorway: 'artisan_walnut', accentColor: '', crateWidth: 1.28, tierCount: 3, hasProduceStock: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Market Lit Stand',
      values: { colorway: 'orchard_oak', accentColor: '#FF9E2C', crateWidth: 1.04, tierCount: 2, hasProduceStock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty 3-Tier Rack',
      values: { colorway: 'market_pine', accentColor: '#3FB950', crateWidth: 1.12, tierCount: 3, hasProduceStock: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'market_wooden_scale',
    'striped_market_awning',
    'wicker_bread_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orchard_oak', 'market_pine', 'artisan_walnut'], 'orchard_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.72, 1.28, 0.96);
  const tierCount = clampInt(options.tierCount, 1, 3, 2);
  const hasProduceStock = options.hasProduceStock !== undefined ? Boolean(options.hasProduceStock) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, tierCount, hasProduceStock, nightMode, scale: S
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
    orchard_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      chalk: '#273036',
      liner: '#DFC79F',
      fruitA: '#C93B4B',
      fruitB: '#F29B2E',
      fruitC: '#56A846',
      leaf: '#3B8C5A',
      glow: '#FF9E2C'
    },
    market_pine: {
      wood: '#C89E68',
      woodDark: '#8E663B',
      iron: '#48515C',
      brass: '#C9A86A',
      chalk: '#25332E',
      liner: '#F2E5C9',
      fruitA: '#F4A226',
      fruitB: '#E6D038',
      fruitC: '#49A34E',
      leaf: '#2E6F40',
      glow: '#FFE08A'
    },
    artisan_walnut: {
      wood: '#6F492C',
      woodDark: '#472E1B',
      iron: '#2D333B',
      brass: '#E0AE4B',
      chalk: '#23262E',
      liner: '#CBB18A',
      fruitA: '#B83449',
      fruitB: '#6E8E3A',
      fruitC: '#D67B2E',
      leaf: '#2C6942',
      glow: '#FFAA3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orchard_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standW = crateWidth * S;
  const standD = 0.58 * S;
  const footH = 0.036 * S;
  const postW = 0.052 * S;
  const binW = standW - postW * 2 - 0.020 * S;
  const binH = 0.19 * S;
  const binD = 0.44 * S;
  const tierPitchY = 0.34 * S;
  const baseTierY = 0.24 * S;
  const topTierY = baseTierY + (tierCount - 1) * tierPitchY;
  const frontPostH = topTierY + binH * 0.45;
  const signY = topTierY + binH * 0.5 + 0.25 * S;
  const signW = standW * 0.86;
  const signH = 0.26 * S;
  const rearPostH = signY + signH * 0.42;
  const tiltRad = 0.22;

  const L = strictLayout({
    S, standW, standD, footH, postW, binW, binH, binD,
    tierPitchY, baseTierY, topTierY, frontPostH, rearPostH,
    signY, signW, signH, tiltRad, tierCount
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matChalk = makeMat('mat_crate_chalkboard', 'stone_mineral', {
    color: pal.chalk, roughness: 0.88, metalness: 0.02
  });
  const matLiner = makeMat('mat_crate_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFruitA = makeMat('mat_produce_a', 'primary_surface', {
    color: pal.fruitA, roughness: 0.36, metalness: 0.04
  });
  const matFruitB = makeMat('mat_produce_b', 'secondary_trim', {
    color: pal.fruitB, roughness: 0.42, metalness: 0.04
  });
  const matFruitC = makeMat('mat_produce_c', 'organic_skin', {
    color: pal.fruitC, roughness: 0.40, metalness: 0.04
  });
  const matLeaf = makeMat('mat_produce_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.52, metalness: 0.02
  });
  const matBulb = makeMat('mat_crate_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orchard_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_chalkboard) matByName.mat_crate_chalkboard.color.set(p.chalk);
    if (matByName.mat_crate_liner) matByName.mat_crate_liner.color.set(p.liner);
    if (matByName.mat_produce_a) matByName.mat_produce_a.color.set(p.fruitA);
    if (matByName.mat_produce_b) matByName.mat_produce_b.color.set(p.fruitB);
    if (matByName.mat_produce_c) matByName.mat_produce_c.color.set(p.fruitC);
    if (matByName.mat_produce_leaf) matByName.mat_produce_leaf.color.set(p.leaf);
    if (matByName.mat_crate_bulb) {
      matByName.mat_crate_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_crate_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_bulb, gHex, 1.55);
    }
  });

  const postX = L.standW * 0.5 - L.postW * 0.5;
  const frontZ = L.standD * 0.5 - L.postW * 0.5;
  const rearZ = -L.standD * 0.5 + L.postW * 0.5;

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.012 * S],
    [0.024 * S, L.footH], [0, L.footH]
  ], 10));
  const frontPostGeo = makeRoundedBox(L.postW, L.frontPostH, L.postW, 0.010 * S, 2, smoothVal);
  const rearPostGeo = makeRoundedBox(L.postW, L.rearPostH, L.postW, 0.010 * S, 2, smoothVal);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014 * S, 0.022 * S, L.postW + 0.014 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * postX;

    const footF = makeMesh(`stand_foot_${tag}_f`, footGeo, matIron);
    footF.position.set(px, 0, frontZ);
    const footB = makeMesh(`stand_foot_${tag}_b`, footGeo, matIron);
    footB.position.set(px, 0, rearZ);
    animGroup.add(footF, footB);

    const postF = markNamedPart(makeMesh(`stand_post_front_${tag}`, frontPostGeo, matWoodDark));
    postF.position.set(px, L.footH + L.frontPostH * 0.5 - 0.008 * S, frontZ);
    const capF = makeMesh(`stand_post_cap_f_${tag}`, postCapGeo, matBrass);
    capF.position.set(px, L.footH + L.frontPostH - 0.004 * S, frontZ);

    const postB = markNamedPart(makeMesh(`stand_post_rear_${tag}`, rearPostGeo, matWoodDark));
    postB.position.set(px, L.footH + L.rearPostH * 0.5 - 0.008 * S, rearZ);
    const capB = makeMesh(`stand_post_cap_b_${tag}`, postCapGeo, matBrass);
    capB.position.set(px, L.footH + L.rearPostH - 0.004 * S, rearZ);

    animGroup.add(postF, capF, postB, capB);

    const baseSideRail = makeMesh(`stand_side_rail_low_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, L.standD - L.postW * 0.4, 0.008 * S, 1, 2.6), matWoodDark);
    baseSideRail.position.set(px, L.footH + 0.075 * S, 0);
    animGroup.add(baseSideRail);

    makeStrutBetween(
      `stand_side_diag_${tag}`,
      [px, L.footH + 0.08 * S, rearZ],
      [px, L.footH + L.frontPostH * 0.72, frontZ],
      0.013 * S, matIron, { parent: animGroup, embed: 0.016 * S }
    );
  }
  footGeo.dispose();
  frontPostGeo.dispose();
  rearPostGeo.dispose();
  postCapGeo.dispose();

  const lowerFrontRail = makeMesh('stand_front_kickrail', makeRoundedBox(L.standW - L.postW * 0.4, 0.048 * S, 0.034 * S, 0.008 * S, 1, 2.6), matWoodDark);
  lowerFrontRail.position.set(0, L.footH + 0.075 * S, frontZ);
  const lowerRearRail = makeMesh('stand_rear_kickrail', makeRoundedBox(L.standW - L.postW * 0.4, 0.048 * S, 0.034 * S, 0.008 * S, 1, 2.6), matWoodDark);
  lowerRearRail.position.set(0, L.footH + 0.075 * S, rearZ);
  const upperRearRail = markNamedPart(makeMesh('stand_rear_upper_rail', makeRoundedBox(L.standW - L.postW * 0.4, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.6), matWoodDark));
  upperRearRail.position.set(0, L.topTierY + L.binH * 0.35, rearZ);
  animGroup.add(lowerFrontRail, lowerRearRail, upperRearRail);

  makeStrutBetween('stand_rear_xbrace_a', [-postX, L.footH + 0.09 * S, rearZ], [postX, L.topTierY + L.binH * 0.30, rearZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('stand_rear_xbrace_b', [postX, L.footH + 0.09 * S, rearZ], [-postX, L.topTierY + L.binH * 0.30, rearZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.016 * S });

  const rearPlaque = makeMesh('stand_rear_brass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.8)), matBrass);
  rearPlaque.position.set(0, L.topTierY + L.binH * 0.35, rearZ - 0.020 * S);
  animGroup.add(rearPlaque);

  const matTagDecals = [
    { label: 'FRESH', bg: '#2B3A32', fg: '#FFF6E5', accent: '#FF9E2C' },
    { label: 'LOCAL', bg: '#3B2C22', fg: '#FFF6E5', accent: '#E2C285' },
    { label: 'ORGANIC', bg: '#22332B', fg: '#FFF6E5', accent: '#56A846' }
  ].map((cfg, idx) => makeCanvasDecal(`mat_crate_tag_${idx + 1}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = cfg.bg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = cfg.accent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = cfg.fg;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(cfg.label, w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.52, metalness: 0.05 }));

  const binGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.028 * S, L.binH * 0.78, 0.009 * S, { upAxis: '+y' });
  const frontSlatGeo = makeRoundedBox(L.binW + 0.010 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const sideSlatGeo = makeRoundedBox(0.016 * S, 0.044 * S, L.binD + 0.008 * S, 0.005 * S, 1, 2.5);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.binH + 0.010 * S, 0.036 * S, 0.007 * S, 1, 3.0));
  const labelHolderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const fruitMats = [matFruitA, matFruitB, matFruitC];

  const leafGeo = makeBeveledExtrude(
    [[0, 0], [0.016 * S, 0.012 * S], [0.024 * S, 0.032 * S], [0, 0.048 * S], [-0.018 * S, 0.026 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const stemGeo = makeTaperedTube([[0, 0, 0], [0.004 * S, 0.014 * S, 0.002 * S], [0.010 * S, 0.024 * S, 0.005 * S]], [0.0045 * S, 0.003 * S], 6, 6);

  for (let t = 0; t < L.tierCount; t++) {
    const tierIdx = t + 1;
    const tierY = L.baseTierY + t * L.tierPitchY;
    const tierZ = 0.015 * S - t * 0.028 * S;

    for (const sgn of [-1, 1]) {
      const cleat = makeMesh(`crate_cleat_t${tierIdx}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.034 * S, L.standD - L.postW * 0.5, 0.007 * S, 1, 2.6), matWoodDark);
      cleat.position.set(sgn * (postX - 0.016 * S), tierY - L.binH * 0.48, 0);
      animGroup.add(cleat);
    }

    const tierGroup = makeGroup(`crate_tier_${tierIdx}_group`);
    tierGroup.position.set(0, tierY, tierZ);
    tierGroup.rotation.x = L.tiltRad;
    animGroup.add(tierGroup);

    const binMesh = markNamedPart(makeMesh(`crate_bin_${tierIdx}`, binGeo, matWood));
    tierGroup.add(binMesh);

    for (const sy of [-0.048 * S, 0.048 * S]) {
      const fSlat = makeMesh(`crate_front_slat_${tierIdx}_${sy > 0 ? 'u' : 'd'}`, frontSlatGeo, matWood);
      fSlat.position.set(0, sy, L.binD * 0.5 + 0.006 * S);
      const bSlat = makeMesh(`crate_back_slat_${tierIdx}_${sy > 0 ? 'u' : 'd'}`, frontSlatGeo, matWoodDark);
      bSlat.position.set(0, sy, -L.binD * 0.5 - 0.006 * S);
      tierGroup.add(fSlat, bSlat);

      for (const sx of [-1, 1]) {
        const sSlat = makeMesh(`crate_side_slat_${tierIdx}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, sideSlatGeo, matWood);
        sSlat.position.set(sx * (L.binW * 0.5 + 0.006 * S), sy, 0);
        tierGroup.add(sSlat);
      }
    }

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bracket = makeMesh(`crate_bracket_${tierIdx}_${cTag}`, cornerBracketGeo, matIron);
        bracket.position.set(sx * (L.binW * 0.5 - 0.006 * S), 0, sz * (L.binD * 0.5 - 0.006 * S));
        const rv = makeMesh(`crate_rivet_${tierIdx}_${cTag}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.binW * 0.5 - 0.004 * S), L.binH * 0.30, sz * (L.binD * 0.5 + 0.015 * S));
        tierGroup.add(bracket, rv);
      }
    }

    const holder = makeMesh(`crate_label_holder_${tierIdx}`, labelHolderGeo, matIron);
    holder.position.set(0, 0, L.binD * 0.5 + 0.018 * S);
    tierGroup.add(holder);
    mountSurfaceDecal(`crate_label_decal_${tierIdx}`, holder, matTagDecals[t % matTagDecals.length], [0.156 * S, 0.044 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: tierGroup
    });

    if (hasProduceStock) {
      const innerW = L.binW - 0.072 * S;
      const innerD = L.binD - 0.072 * S;
      const liner = makeMesh(`crate_liner_${tierIdx}`, makeRoundedBox(innerW, 0.026 * S, innerD, 0.008 * S, 1, 2.4), matLiner);
      liner.position.set(0, -L.binH * 0.24, 0);
      tierGroup.add(liner);

      const fMat = fruitMats[t % fruitMats.length];
      const bedGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.42, {
        wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.8,
        scaleX: (innerW * 0.48) / (Math.min(innerW, innerD) * 0.42),
        scaleY: 0.36,
        scaleZ: (innerD * 0.44) / (Math.min(innerW, innerD) * 0.42),
        seed: 11 + t * 17
      });
      const bedMesh = makeMesh(`crate_produce_bed_${tierIdx}`, bedGeo, fMat);
      bedMesh.position.set(0, -L.binH * 0.02, 0);
      tierGroup.add(bedMesh);
      bedGeo.dispose();

      const rFruit = 0.048 * S;
      const cols = Math.max(3, Math.min(6, Math.floor(innerW / (rFruit * 2.15))));
      const rows = 2;
      const spanX = (cols - 1) * rFruit * 2.02;
      const fruitGeo = makeSmoothBlob(rFruit, {
        wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 31 + t * 7
      });

      for (let row = 0; row < rows; row++) {
        const zPos = (row === 0 ? -0.24 : 0.24) * innerD;
        const yBase = L.binH * 0.22 + (row === 0 ? 0.022 * S : 0.0);
        for (let col = 0; col < cols; col++) {
          const xPos = -spanX * 0.5 + col * (spanX / Math.max(1, cols - 1)) + (rand() - 0.5) * 0.008 * S;
          const fruit = makeMesh(`crate_fruit_${tierIdx}_${row}_${col}`, fruitGeo, fMat);
          fruit.position.set(xPos, yBase + (rand() - 0.5) * 0.008 * S, zPos + (rand() - 0.5) * 0.008 * S);
          fruit.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI * 2, (rand() - 0.5) * 0.28);
          tierGroup.add(fruit);

          if ((col + row) % 2 === 0) {
            const stem = makeMesh(`crate_stem_${tierIdx}_${row}_${col}`, stemGeo, matWoodDark);
            stem.position.set(xPos, yBase + rFruit * 0.80, zPos);
            tierGroup.add(stem);

            const leaf = makeMesh(`crate_leaf_${tierIdx}_${row}_${col}`, leafGeo, matLeaf);
            leaf.position.set(xPos + 0.006 * S, yBase + rFruit * 0.92, zPos);
            leaf.rotation.set(0.45, (col * 1.1) + 0.3, -0.35);
            tierGroup.add(leaf);
          }
        }
      }
      fruitGeo.dispose();
    }

    addSocket(`slot_${tierIdx}`, tierGroup, [0, L.binH * 0.42, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  binGeo.dispose();
  frontSlatGeo.dispose();
  sideSlatGeo.dispose();
  cornerBracketGeo.dispose();
  labelHolderGeo.dispose();
  rivetGeo.dispose();
  leafGeo.dispose();
  stemGeo.dispose();

  const signFrameGeo = makeRecessedPanel(L.signW, L.signH, 0.038 * S, 0.026 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const signFrame = markNamedPart(makeMesh('crate_sign_frame', signFrameGeo, matWoodDark));
  signFrame.position.set(0, L.signY, rearZ + 0.012 * S);
  animGroup.add(signFrame);
  signFrameGeo.dispose();

  const chalkBack = makeMesh('crate_sign_chalkboard', makeRoundedBox(L.signW - 0.056 * S, L.signH - 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6), matChalk);
  chalkBack.position.set(0, L.signY, rearZ + 0.018 * S);
  animGroup.add(chalkBack);

  const matSignDecal = makeCanvasDecal('mat_crate_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252F35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FARM FRESH', w * 0.5, h * 0.38, w - 80);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('DAILY HARVEST  $2.50', w * 0.5, h * 0.72, w - 90);
  }, { width: 512, height: 224, roughness: 0.82, metalness: 0.02 });
  mountSurfaceDecal('crate_sign_decal', chalkBack, matSignDecal, [L.signW - 0.068 * S, L.signH - 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const lampArmGeo = makeTaperedTube([
    [0, L.signY + L.signH * 0.44, rearZ + 0.012 * S],
    [0, L.signY + L.signH * 0.44 + 0.095 * S, rearZ + 0.055 * S],
    [0, L.signY + L.signH * 0.44 + 0.088 * S, rearZ + 0.145 * S],
    [0, L.signY + L.signH * 0.44 + 0.042 * S, rearZ + 0.165 * S]
  ], [0.011 * S, 0.009 * S], 14, 8);
  const lampArm = markNamedPart(makeMesh('crate_lamp_arm', lampArmGeo, matBrass));
  const lampShadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.068 * S], [0.022 * S, 0.064 * S], [0.056 * S, 0.022 * S],
    [0.068 * S, 0], [0.058 * S, 0], [0.018 * S, 0.054 * S], [0, 0.056 * S]
  ], 14));
  const lampShade = markNamedPart(makeMesh('crate_lamp_shade', lampShadeGeo, matIron));
  lampShade.position.set(0, L.signY + L.signH * 0.44 - 0.014 * S, rearZ + 0.168 * S);
  lampShade.rotation.x = -0.34;
  const lampBulb = markNamedPart(makeMesh('crate_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 10, 8), matBulb, false));
  lampBulb.position.set(0, L.signY + L.signH * 0.44 + 0.004 * S, rearZ + 0.158 * S);
  animGroup.add(lampArm, lampShade, lampBulb);
  lampArmGeo.dispose();
  lampShadeGeo.dispose();

  addSocket('tabletop_center', animGroup, [0, L.topTierY + L.binH * 0.46, 0.015 * S - (L.tierCount - 1) * 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.signY + L.signH * 0.5, rearZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_display_crate_main',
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