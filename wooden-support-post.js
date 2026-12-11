// Asset: wooden_support_post | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Heavy timber support pillar with stone plinth, iron collars, knee braces & lantern hook.

export const meta = {
  id: 'wooden_support_post',
  name: 'Wooden Support Post',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'structural_support', 'lantern_mount', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mine', 'timber', 'post', 'pillar', 'support', 'wood', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top timber saddle beam for resting overhead rafters or stacked props',
    wall_mount: 'Front timber face mount for hanging lanterns, torches, or signs',
    slot_1: 'Side wooden peg anchor for hanging ropes, keys, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mine_oak',
      options: ['mine_oak', 'dark_timber', 'weathered_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    braceStyle: {
      type: 'select',
      group: 'structure',
      default: 'cross_braces',
      options: ['cross_braces', 'dual_braces', 'simple_corbel']
    },
    hasLanternHook: {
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
      label: 'Mine Oak Support Post',
      values: { colorway: 'mine_oak', accentColor: '', postHeight: 2.8, braceStyle: 'cross_braces', hasLanternHook: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Timber Stanchion',
      values: { colorway: 'weathered_pine', accentColor: '', postHeight: 2.2, braceStyle: 'simple_corbel', hasLanternHook: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Keep Pillar',
      values: { colorway: 'dark_timber', accentColor: '', postHeight: 3.6, braceStyle: 'cross_braces', hasLanternHook: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Lantern Post',
      values: { colorway: 'mine_oak', accentColor: '#FF9E2C', postHeight: 3.0, braceStyle: 'dual_braces', hasLanternHook: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Mine Prop',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', postHeight: 2.6, braceStyle: 'dual_braces', hasLanternHook: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mine_timber_archway',
    'hanging_iron_lantern',
    'wooden_dungeon_crate',
    'ironbound_mine_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mine_oak', 'dark_timber', 'weathered_pine'], 'mine_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.2, 3.6, 2.8);
  const braceStyle = pick(options.braceStyle, ['cross_braces', 'dual_braces', 'simple_corbel'], 'cross_braces');
  const hasLanternHook = options.hasLanternHook !== undefined ? Boolean(options.hasLanternHook) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, braceStyle, hasLanternHook, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mine_oak:       { wood: '#9C6B3F', woodTrim: '#6E4726', stone: '#767E8A', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C', glass: '#B8E4F8' },
    dark_timber:    { wood: '#5E3D24', woodTrim: '#3F2817', stone: '#5B626E', iron: '#2C323B', brass: '#C89844', flame: '#FF9E2C', glass: '#A7D8F0' },
    weathered_pine: { wood: '#A88A64', woodTrim: '#7A6144', stone: '#868A82', iron: '#444950', brass: '#BFA05E', flame: '#00E5FF', glass: '#C6EEF7' }
  };
  const pal = PALETTES[colorway] || PALETTES.mine_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = postHeight * S;
  const postW = 0.24 * S;
  const plinthBotW = 0.48 * S;
  const plinthTopW = 0.38 * S;
  const plinthLowerH = 0.16 * S;
  const plinthUpperH = 0.13 * S;
  const plinthH = 0.28 * S;
  const capH = 0.18 * S;
  const saddleH = capH * 0.60;
  const saddleW = braceStyle === 'simple_corbel' ? 0.46 * S : 0.72 * S;
  const shaftH = totalH - plinthH - capH + 0.04 * S;
  const braceBotY = totalH - capH - 0.42 * S;
  const lanternY = Math.min(plinthH + shaftH * 0.56, braceBotY - 0.16 * S);
  const pegY = plinthH + shaftH * 0.44;

  const L = strictLayout({
    S, totalH, postW, plinthBotW, plinthTopW, plinthLowerH, plinthUpperH, plinthH,
    capH, saddleH, saddleW, shaftH, braceBotY, lanternY, pegY
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.45;
  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.plinthH]
  });
  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matWoodTrim = makeMat('mat_post_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matIron = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_post_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_post_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mine_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_wood_trim) matByName.mat_post_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
    if (matByName.mat_post_glass) matByName.mat_post_glass.color.set(p.glass);
    if (matByName.mat_post_flame) {
      matByName.mat_post_flame.color.set(fHex);
      setDayEmissive(matByName.mat_post_flame, fHex, 0.30);
      setNightEmissive(matByName.mat_post_flame, fHex, 1.65);
    }
  });

  const shaftWAt = (y) => {
    const t = Math.max(0, Math.min(1, (y - (L.plinthH - 0.02 * S)) / L.shaftH));
    return L.postW * (1 - 0.06 * t);
  };

  // 1. Chiseled Stone Plinth Footing
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthLowerH, L.plinthBotW, 0.018 * S, 2, smoothVal));
  const plinthBase = markNamedPart(makeMesh('post_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthUpperH, L.plinthTopW, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.88 }));
  const plinthUpper = markNamedPart(makeMesh('post_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.01 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.105 * S, 0.11 * S, 0.105 * S, 0.012 * S, 1, 2.6)));
  for (let qi = 0; qi < 4; qi++) {
    const sx = qi % 2 === 0 ? 1 : -1;
    const sz = qi < 2 ? 1 : -1;
    const quoin = makeMesh(`plinth_quoin_${qi + 1}`, quoinGeo, matStone);
    quoin.position.set(sx * (L.plinthBotW * 0.5 - 0.036 * S), 0.056 * S, sz * (L.plinthBotW * 0.5 - 0.036 * S));
    quoin.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(quoin);
  }
  quoinGeo.dispose();

  // 2. Forged Iron Base Stirrup Shoe & Anchor Bolts
  const shoeH = 0.14 * S;
  const shoeW = L.postW + 0.032 * S;
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(shoeW, shoeH, shoeW, 0.012 * S, 2, 2.6));
  const shoeMesh = markNamedPart(makeMesh('post_base_shoe', shoeGeo, matIron));
  shoeMesh.position.set(0, L.plinthH + shoeH * 0.5 - 0.015 * S, 0);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);
  for (let fi = 0; fi < 4; fi++) {
    const ang = fi * Math.PI * 0.5;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const flange = makeMesh(`shoe_flange_${fi + 1}`, flangeGeo, matIron);
    flange.position.set(dx * (shoeW * 0.5 + 0.018 * S), L.plinthH + 0.006 * S, dz * (shoeW * 0.5 + 0.018 * S));
    flange.rotation.y = ang;
    animGroup.add(flange);

    const bolt = makeMesh(`shoe_bolt_${fi + 1}`, boltGeo, matBrass);
    bolt.position.set(dx * (shoeW * 0.5 + 0.026 * S), L.plinthH + 0.022 * S, dz * (shoeW * 0.5 + 0.026 * S));
    animGroup.add(bolt);
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // 3. Main Vertical Timber Shaft & Mid Collar Molding
  const shaftGeo = makeRoundedBox(L.postW, L.shaftH, L.postW, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.94 });
  const shaftMesh = markNamedPart(makeMesh('post_timber_shaft', shaftGeo, matWood));
  shaftMesh.position.set(0, L.plinthH - 0.02 * S + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const midCollarY = L.plinthH + L.shaftH * 0.18;
  const midCollarW = shaftWAt(midCollarY) + 0.022 * S;
  const midCollarGeo = makeRoundedBox(midCollarW, 0.052 * S, midCollarW, 0.010 * S, 1, 2.5);
  const midCollar = makeMesh('post_wood_molding', midCollarGeo, matWoodTrim);
  midCollar.position.set(0, midCollarY, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  // 4. Forged Iron Binding Collars & Chunky Rivets
  const bandYs = [L.plinthH + L.shaftH * 0.34, L.plinthH + L.shaftH * 0.72];
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let bi = 0; bi < bandYs.length; bi++) {
    const by = bandYs[bi];
    const bw = shaftWAt(by) + 0.028 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.058 * S, bw, 0.008 * S, 1, 2.8));
    const band = markNamedPart(makeMesh(`post_iron_band_${bi + 1}`, bandGeo, matIron));
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const ang = ri * Math.PI * 0.5;
      const rivet = makeMesh(`band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(ang) * (bw * 0.5 + 0.004 * S), by, Math.cos(ang) * (bw * 0.5 + 0.004 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 5. Top Capital Pad, Notched Saddle Beam & Top Tie-Plate
  const capPadH = L.capH * 0.44;
  const capPadW = L.postW + 0.10 * S;
  const capPadGeo = makeRoundedBox(capPadW, capPadH, capPadW, 0.014 * S, 2, 2.5);
  const capPad = markNamedPart(makeMesh('post_capital_pad', capPadGeo, matWoodTrim));
  capPad.position.set(0, L.totalH - L.capH + capPadH * 0.5, 0);
  animGroup.add(capPad);
  capPadGeo.dispose();

  const saddleHalfW = L.saddleW * 0.5;
  const saddlePts = [
    [-saddleHalfW, L.saddleH * 0.5],
    [saddleHalfW, L.saddleH * 0.5],
    [saddleHalfW, -L.saddleH * 0.10],
    [saddleHalfW - 0.075 * S, -L.saddleH * 0.5],
    [-(saddleHalfW - 0.075 * S), -L.saddleH * 0.5],
    [-saddleHalfW, -L.saddleH * 0.10]
  ];
  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.postW + 0.056 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const saddleBeam = markNamedPart(makeMesh('post_saddle_beam', saddleGeo, matWood));
  saddleBeam.position.set(0, L.totalH - L.saddleH * 0.5, 0);
  animGroup.add(saddleBeam);
  saddleGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW * 0.42, 0.018 * S, L.postW * 0.72, 0.005 * S, 1, 2.8));
  const topPlate = makeMesh('post_top_tie_plate', topPlateGeo, matIron);
  topPlate.position.set(0, L.totalH + 0.004 * S, 0);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  const dowelGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 8);
  for (const sgn of [-1, 1]) {
    const dowel = makeMesh(`post_top_dowel_${sgn > 0 ? 'l' : 'r'}`, dowelGeo, matBrass);
    dowel.position.set(sgn * (L.saddleW * 0.14), L.totalH + 0.014 * S, 0);
    animGroup.add(dowel);
  }
  dowelGeo.dispose();

  // 6. Structural Knee Braces / Corbels (braceStyle knob)
  const braceTopY = L.totalH - L.saddleH * 0.56;
  const braceShaftHalfW = shaftWAt(L.braceBotY) * 0.40;
  if (braceStyle === 'simple_corbel') {
    const corbelPts = [[0, 0], [0.14 * S, 0], [0.14 * S, -0.05 * S], [0.05 * S, -0.18 * S], [0, -0.18 * S]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.11 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const sgn of [-1, 1]) {
      const corbel = markNamedPart(makeMesh(`post_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matWoodTrim));
      corbel.position.set(sgn * (L.postW * 0.44), L.totalH - L.capH + 0.02 * S, 0);
      if (sgn < 0) corbel.rotation.y = Math.PI;
      animGroup.add(corbel);
    }
    corbelGeo.dispose();
  } else {
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.072 * S, 0.006 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pA = [sgn * braceShaftHalfW, L.braceBotY, 0];
      const pB = [sgn * (saddleHalfW - 0.09 * S), braceTopY, 0];
      const brace = markNamedPart(makeStrutBetween(`post_brace_${tag}`, pA, pB, 0.044 * S, matWoodTrim, {
        embed: 0.028 * S, radialSeg: 6, parent: animGroup
      }));
      const gusset = makeMesh(`post_brace_gusset_${tag}`, gussetGeo, matIron);
      gusset.position.set(sgn * (shaftWAt(L.braceBotY) * 0.5 + 0.012 * S), L.braceBotY - 0.024 * S, 0);
      animGroup.add(gusset);
      if (!brace.parent) animGroup.add(brace);
    }

    if (braceStyle === 'cross_braces') {
      const crossCorbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, L.saddleH - 0.018 * S, 0.60 * S, 0.012 * S, 2, 2.5));
      const crossCorbel = markNamedPart(makeMesh('post_cross_corbel_z', crossCorbelGeo, matWoodTrim));
      crossCorbel.position.set(0, L.totalH - L.saddleH * 0.5 - 0.009 * S, 0);
      animGroup.add(crossCorbel);
      crossCorbelGeo.dispose();

      for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const pA = [0, L.braceBotY, sgn * braceShaftHalfW];
        const pB = [0, braceTopY - 0.01 * S, sgn * 0.24 * S];
        const braceZ = markNamedPart(makeStrutBetween(`post_brace_${tag}`, pA, pB, 0.040 * S, matWoodTrim, {
          embed: 0.026 * S, radialSeg: 6, parent: animGroup
        }));
        const gussetZ = makeMesh(`post_brace_gusset_${tag}`, gussetGeo, matIron);
        gussetZ.position.set(0, L.braceBotY - 0.024 * S, sgn * (shaftWAt(L.braceBotY) * 0.5 + 0.012 * S));
        animGroup.add(gussetZ);
        if (!braceZ.parent) animGroup.add(braceZ);
      }
    }
    gussetGeo.dispose();
  }

  // 7. Side Utility Peg, Iron Tie-Ring & Back Mortise Wedges (4-View Detail)
  const pegX = -shaftWAt(L.pegY) * 0.5;
  const pegMesh = markNamedPart(makeStrutBetween('post_side_peg', [pegX + 0.02 * S, L.pegY, 0], [pegX - 0.11 * S, L.pegY + 0.022 * S, 0], [0.020 * S, 0.015 * S], matWoodTrim, {
    embed: 0.015 * S, radialSeg: 8, parent: animGroup
  }));
  if (!pegMesh.parent) animGroup.add(pegMesh);

  const rRing = 0.042 * S;
  const tieRingGeo = new THREE.TorusGeometry(rRing, 0.009 * S, 6, 14);
  const tieRing = makeMesh('post_tie_ring', tieRingGeo, matIron);
  tieRing.rotation.y = Math.PI * 0.5;
  tieRing.position.set(pegX - 0.068 * S, L.pegY - 0.024 * S, 0);
  animGroup.add(tieRing);
  tieRingGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.018 * S], [0.028 * S, 0.018 * S], [0.020 * S, -0.018 * S], [-0.020 * S, -0.018 * S]],
    0.042 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let wi = 0; wi < 2; wi++) {
    const wy = L.plinthH + L.shaftH * (0.26 + wi * 0.36);
    const wz = -shaftWAt(wy) * 0.5 - 0.006 * S;
    const wedge = makeMesh(`post_back_wedge_${wi + 1}`, wedgeGeo, matWoodTrim);
    wedge.position.set((wi === 0 ? -0.032 : 0.032) * S, wy, wz);
    wedge.rotation.z = (wi === 0 ? 0.06 : -0.05);
    animGroup.add(wedge);
  }
  wedgeGeo.dispose();

  // 8. Timber Guild Inspection Stamp Decal
  const matStampDecal = makeCanvasDecal('mat_post_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8C988';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MINE IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.15 });
  const stampOffsetY = (L.plinthH + L.shaftH * 0.25) - (L.plinthH - 0.02 * S + L.shaftH * 0.5);
  mountSurfaceDecal('post_timber_stamp', shaftMesh, matStampDecal, [0.145 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, stampOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Forged Iron Hanging Lantern Assembly (hasLanternHook knob)
  if (hasLanternHook) {
    const zFace = shaftWAt(L.lanternY) * 0.5;
    const lanternZ = zFace + 0.25 * S;

    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.21 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    const backplate = markNamedPart(makeMesh('lantern_backplate', backplateGeo, matIron));
    backplate.position.set(0, L.lanternY, zFace + 0.006 * S);
    animGroup.add(backplate);
    backplateGeo.dispose();

    const arm = markNamedPart(makeStrutBetween('lantern_arm', [0, L.lanternY + 0.062 * S, zFace], [0, L.lanternY + 0.062 * S, lanternZ + 0.025 * S], 0.015 * S, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    }));
    const armStrut = makeStrutBetween('lantern_arm_strut', [0, L.lanternY - 0.072 * S, zFace], [0, L.lanternY + 0.062 * S, zFace + 0.18 * S], 0.012 * S, matIron, {
      embed: 0.014 * S, radialSeg: 6, parent: animGroup
    });
    if (!arm.parent) animGroup.add(arm);
    if (!armStrut.parent) animGroup.add(armStrut);

    const hookRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const hookRing = makeMesh('lantern_hang_ring', hookRingGeo, matBrass);
    hookRing.position.set(0, L.lanternY + 0.036 * S, lanternZ);
    animGroup.add(hookRing);
    hookRingGeo.dispose();

    const capY = L.lanternY - 0.062 * S;
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.086 * S, 0], [0.068 * S, 0.044 * S], [0.026 * S, 0.074 * S], [0, 0.092 * S]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(0, capY, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const panY = L.lanternY - 0.242 * S;
    const lanternPanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.076 * S, 0.028 * S], [0, 0.028 * S]
    ], 8));
    const lanternPan = makeMesh('lantern_pan', lanternPanGeo, matIron);
    lanternPan.position.set(0, panY, lanternZ);
    animGroup.add(lanternPan);
    lanternPanGeo.dispose();

    const rCage = 0.066 * S;
    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci + 0.5) * Math.PI * 0.5;
      const cx = Math.cos(ang) * rCage;
      const cz = lanternZ + Math.sin(ang) * rCage;
      const bar = makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [cx, panY + 0.022 * S, cz], [cx, capY + 0.006 * S, cz], 0.006 * S, matIron, {
        embed: 0.008 * S, radialSeg: 6, parent: animGroup
      });
      if (!bar.parent) animGroup.add(bar);
    }

    const glassGeo = makeLatheProfile([
      [0, 0], [0.050 * S, 0], [0.056 * S, 0.078 * S], [0.050 * S, 0.156 * S], [0, 0.156 * S]
    ], 10);
    const lanternGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(0, panY + 0.026 * S, lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0));
    const lanternFlame = markNamedPart(makeMesh('lantern_flame', flameGeo, matFlame, false));
    lanternFlame.position.set(0, panY + 0.102 * S, lanternZ);
    lanternFlame.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanternFlame);
    flameGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.lanternY, shaftWAt(L.lanternY) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [pegX - 0.08 * S, L.pegY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'tool']
  });
  addAutoCollider([plinthBase, shaftMesh, saddleBeam], {
    name: 'col_post_main',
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