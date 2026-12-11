// Asset: artisan_citrus_reamer | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted countertop fluted citrus reamer with glass catch bowl, spout, C-handle, brass accents & fresh citrus garnish.
export const meta = {
  id: 'artisan_citrus_reamer',
  name: 'Artisan Citrus Reamer',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['citrus', 'reamer', 'juicer', 'kitchen', 'culinary', 'food', 'lemon', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for equipping or picking up the citrus reamer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lemon_ceramic',
      options: ['lemon_ceramic', 'artisan_olivewood', 'copper_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.15,
      min: 0.11,
      max: 0.20,
      step: 0.015
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    hasCitrusGarnish: {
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
      label: 'Sunlit Lemon Ceramic',
      values: { colorway: 'lemon_ceramic', accentColor: '', coneHeight: 0.15, ribCount: 8, hasCitrusGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Olivewood Reamer',
      values: { colorway: 'artisan_olivewood', accentColor: '', coneHeight: 0.11, ribCount: 6, hasCitrusGarnish: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Bistro Press',
      values: { colorway: 'copper_bistro', accentColor: '', coneHeight: 0.20, ribCount: 10, hasCitrusGarnish: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Bistro Night Glow',
      values: { colorway: 'copper_bistro', accentColor: '#FF9E2C', coneHeight: 0.16, ribCount: 8, hasCitrusGarnish: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Limewood Reamer',
      values: { colorway: 'artisan_olivewood', accentColor: '#76C945', coneHeight: 0.18, ribCount: 6, hasCitrusGarnish: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_pouring_pitcher',
    'wooden_cutting_board',
    'fresh_citrus_basket',
    'glass_lemonade_tumbler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lemon_ceramic', 'artisan_olivewood', 'copper_bistro'], 'lemon_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.11, 0.20, 0.15);
  const ribCountRaw = clampInt(options.ribCount, 6, 10, 8);
  const ribCount = ribCountRaw % 2 === 0 ? ribCountRaw : ribCountRaw - 1;
  const hasCitrusGarnish = options.hasCitrusGarnish !== undefined ? Boolean(options.hasCitrusGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, ribCount, hasCitrusGarnish, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
  });

  const PALETTES = {
    lemon_ceramic: {
      body: '#FFF6E5', bodyRough: 0.36, bodyMetal: 0.04, bodyHdrMetal: 0.08,
      wood: '#A67243', metal: '#D4A24C', cork: '#9C6B3F',
      juice: '#F7C93B', rind: '#F4C430', leaf: '#4E9A42'
    },
    artisan_olivewood: {
      body: '#9C6B3F', bodyRough: 0.72, bodyMetal: 0.02, bodyHdrMetal: 0.04,
      wood: '#7A4E2A', metal: '#B8C4D0', cork: '#6E4726',
      juice: '#8BD448', rind: '#67B83C', leaf: '#3B8C5A'
    },
    copper_bistro: {
      body: '#C8784E', bodyRough: 0.26, bodyMetal: 0.56, bodyHdrMetal: 0.90,
      wood: '#6E4726', metal: '#E2B66D', cork: '#5A3A22',
      juice: '#FF8A2B', rind: '#F2741F', leaf: '#3F8E4D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.lemon_ceramic;
  const juiceHex = resolveHex(accentColor, pal.juice);
  const rindHex = resolveHex(accentColor, pal.rind);

  const footH = 0.020 * S;
  const rFoot = 0.116 * S;
  const bowlBotY = footH + 0.010 * S;
  const bowlH = 0.135 * S;
  const bowlTopY = bowlBotY + bowlH;
  const rBowlBase = 0.114 * S;
  const rBowlBelly = 0.150 * S;
  const rBowlRim = 0.142 * S;
  const strainerY = bowlTopY + 0.022 * S;
  const rConeBase = 0.066 * S;
  const coneH = coneHeight * S;
  const rCitrus = 0.068 * S;
  const rMedallion = 0.024 * S;
  const L = strictLayout({
    S, footH, rFoot, bowlBotY, bowlH, bowlTopY,
    rBowlBase, rBowlBelly, rBowlRim, strainerY, rConeBase, coneH, rCitrus, rMedallion
  });

  const evalBowlR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.bowlBotY) / L.bowlH));
    const baseBlend = L.rBowlBase + (L.rBowlRim - L.rBowlBase) * u;
    return baseBlend + (L.rBowlBelly - baseBlend) * Math.sin(u * Math.PI);
  };

  const evalConeR = (t) => {
    const u = Math.max(0, Math.min(1, t));
    return L.rConeBase * Math.pow(Math.max(0, 1 - u * u * 0.96), 0.62);
  };

  const matBody = makeMat('mat_reamer_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_reamer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_reamer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_reamer_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matGlass = makeMat('mat_reamer_glass', 'glass_clear', {
    color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matJuice = makeMat('mat_citrus_juice', 'emissive_core', {
    color: juiceHex, roughness: 0.12, metalness: 0.04,
    emissive: juiceHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: juiceHex, dayEmissiveIntensity: 0.14,
    nightEmissive: juiceHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matRind = makeMat('mat_citrus_rind', 'organic_skin', {
    color: rindHex, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
  });
  const matPith = makeMat('mat_citrus_pith', 'cloth_accent', {
    color: '#FFF9EC', roughness: 0.82, metalness: 0.0, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_mint_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lemon_ceramic;
    const jHex = rHex(applied.accentColor, p.juice);
    const rCol = rHex(applied.accentColor, p.rind);
    if (matByName.mat_reamer_body) {
      matByName.mat_reamer_body.color.set(p.body);
      setBasePbr(matByName.mat_reamer_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_reamer_wood) matByName.mat_reamer_wood.color.set(p.wood);
    if (matByName.mat_reamer_metal) matByName.mat_reamer_metal.color.set(p.metal);
    if (matByName.mat_reamer_cork) matByName.mat_reamer_cork.color.set(p.cork);
    if (matByName.mat_citrus_rind) matByName.mat_citrus_rind.color.set(rCol);
    if (matByName.mat_mint_leaf) matByName.mat_mint_leaf.color.set(p.leaf);
    if (matByName.mat_citrus_juice) {
      matByName.mat_citrus_juice.color.set(jHex);
      setDayEmissive(matByName.mat_citrus_juice, jHex, 0.14);
      setNightEmissive(matByName.mat_citrus_juice, jHex, 1.15);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.96, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.98, L.footH], [0, L.footH]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('reamer_cork_foot', footGeo, matCork)));
  footGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH - 0.003 * S], [L.rFoot * 1.05, L.footH - 0.003 * S],
    [L.rFoot * 1.06, L.footH + 0.008 * S], [L.rFoot * 1.01, L.footH + 0.018 * S],
    [0, L.footH + 0.018 * S]
  ], 22));
  animGroup.add(makeMesh('reamer_base_bezel', baseRingGeo, matMetal));
  baseRingGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY], [L.rBowlBase, L.bowlBotY],
    [L.rBowlBelly * 0.97, L.bowlBotY + L.bowlH * 0.32],
    [L.rBowlBelly, L.bowlBotY + L.bowlH * 0.56],
    [L.rBowlRim * 1.02, L.bowlBotY + L.bowlH * 0.84],
    [L.rBowlRim, L.bowlTopY],
    [L.rBowlRim * 0.91, L.bowlTopY],
    [L.rBowlBelly * 0.91, L.bowlBotY + L.bowlH * 0.54],
    [L.rBowlBase * 0.88, L.bowlBotY + 0.014 * S],
    [0, L.bowlBotY + 0.014 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('reamer_catch_bowl', bowlGeo, matGlass, false)));
  bowlGeo.dispose();

  const juiceBotY = L.bowlBotY + 0.015 * S;
  const juiceTopY = L.bowlBotY + L.bowlH * 0.66;
  const juiceGeo = makeLatheProfile([
    [0, juiceBotY], [L.rBowlBase * 0.83, juiceBotY],
    [L.rBowlBelly * 0.86, L.bowlBotY + L.bowlH * 0.44],
    [evalBowlR(juiceTopY) * 0.84, juiceTopY - 0.004 * S],
    [evalBowlR(juiceTopY) * 0.82, juiceTopY],
    [0, juiceTopY - 0.003 * S]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('reamer_citrus_juice', juiceGeo, matJuice, false)));
  juiceGeo.dispose();

  const pulpGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [pi, px, pz, ps] of [
    [1, 0.042, 0.036, 1.0],
    [2, -0.052, 0.022, 0.85],
    [3, 0.018, -0.056, 0.90],
    [4, -0.030, -0.040, 0.75]
  ]) {
    const pulp = makeMesh(`reamer_juice_pulp_${pi}`, pulpGeo, matJuice, false);
    pulp.position.set(px * S, juiceTopY - 0.012 * S, pz * S);
    pulp.scale.set(ps, ps * 0.65, ps);
    animGroup.add(pulp);
  }
  pulpGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rBowlRim * 0.88, L.bowlTopY - 0.010 * S],
    [L.rBowlRim * 1.07, L.bowlTopY - 0.006 * S],
    [L.rBowlRim * 1.09, L.bowlTopY + 0.012 * S],
    [L.rBowlRim * 1.05, L.bowlTopY + 0.030 * S],
    [L.rBowlRim * 0.94, L.bowlTopY + 0.030 * S],
    [L.rBowlRim * 0.88, L.bowlTopY + 0.014 * S],
    [L.rBowlRim * 0.88, L.bowlTopY - 0.010 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('reamer_rim_collar', collarGeo, matBody)));
  collarGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBowlRim * 1.05, L.bowlTopY - 0.008 * S],
    [L.rBowlRim * 1.11, L.bowlTopY - 0.004 * S],
    [L.rBowlRim * 1.11, L.bowlTopY + 0.007 * S],
    [L.rBowlRim * 1.05, L.bowlTopY + 0.010 * S]
  ], 24));
  animGroup.add(makeMesh('reamer_rim_brass_band', rimBandGeo, matMetal));
  rimBandGeo.dispose();

  const strainerGeo = makeLatheProfile([
    [0, L.strainerY - 0.014 * S],
    [L.rConeBase * 1.15, L.strainerY - 0.014 * S],
    [L.rBowlRim * 0.72, L.strainerY - 0.022 * S],
    [L.rBowlRim * 0.95, L.strainerY - 0.004 * S],
    [L.rBowlRim * 0.95, L.strainerY + 0.004 * S],
    [L.rBowlRim * 0.72, L.strainerY - 0.012 * S],
    [L.rConeBase * 1.08, L.strainerY + 0.002 * S],
    [0, L.strainerY + 0.002 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('reamer_strainer_tray', strainerGeo, matBody)));
  strainerGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rMid = L.rBowlRim * 0.72;
    const bar = makeMesh(`reamer_strainer_bar_${i + 1}`, barGeo, matMetal);
    bar.position.set(Math.cos(a) * rMid, L.strainerY - 0.010 * S, Math.sin(a) * rMid);
    bar.rotation.y = -a;
    animGroup.add(bar);
  }
  barGeo.dispose();

  const spoutShape = [
    [-0.016 * S, 0.018 * S],
    [0.054 * S, 0.024 * S],
    [0.068 * S, 0.012 * S],
    [0.044 * S, -0.014 * S],
    [-0.016 * S, -0.018 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutShape, 0.046 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const spoutMesh = markNamedPart(makeMesh('reamer_pouring_spout', spoutGeo, matBody));
  spoutMesh.position.set(L.rBowlRim * 0.96, L.bowlTopY + 0.010 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const spoutLip = makeMesh('reamer_spout_channel', spoutLipGeo, matMetal);
  spoutLip.position.set(L.rBowlRim * 1.12, L.bowlTopY + 0.026 * S, 0);
  spoutLip.rotation.z = -0.14;
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  const handlePts = [
    [-L.rBowlRim * 0.94, L.bowlTopY + 0.010 * S, 0],
    [-L.rBowlBelly - 0.048 * S, L.bowlTopY + 0.012 * S, 0],
    [-L.rBowlBelly - 0.072 * S, L.bowlBotY + L.bowlH * 0.64, 0],
    [-L.rBowlBelly - 0.056 * S, L.bowlBotY + L.bowlH * 0.24, 0],
    [-L.rBowlBase * 0.90, L.bowlBotY + 0.022 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.013 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.013 * S], 16, 8, {
    profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('reamer_c_handle', handleGeo, matWood)));
  handleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, 0.044 * S, 0.007 * S, 2, 2.5));
  const topFerrule = makeMesh('reamer_handle_ferrule_top', ferruleGeo, matMetal);
  topFerrule.position.set(-L.rBowlRim * 1.05, L.bowlTopY + 0.010 * S, 0);
  const botFerrule = makeMesh('reamer_handle_ferrule_bot', ferruleGeo, matMetal);
  botFerrule.position.set(-L.rBowlBase * 1.02, L.bowlBotY + 0.024 * S, 0);
  animGroup.add(topFerrule, botFerrule);
  ferruleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const [ri, ry, rx] of [[1, L.bowlTopY + 0.010 * S, -L.rBowlRim * 1.06], [2, L.bowlBotY + 0.024 * S, -L.rBowlBase * 1.03]]) {
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`reamer_handle_rivet_${ri}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      riv.position.set(rx, ry, sz * 0.015 * S);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const conePivot = markNamedPart(mountPivotAtLocal('reamer_cone_pivot', animGroup, [0, L.strainerY, 0], {
    role: 'rotary_reamer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const conePairs = [[0, -0.012 * S], [L.rConeBase * 1.02, -0.012 * S]];
  for (let k = 0; k <= 10; k++) {
    const t = k / 10;
    conePairs.push([evalConeR(t), t * L.coneH]);
  }
  conePairs.push([0, L.coneH + 0.005 * S]);
  const coneGeo = makeLatheProfile(conePairs, 24);
  conePivot.add(markNamedPart(makeMesh('reamer_fluted_cone_core', coneGeo, matWood)));
  coneGeo.dispose();

  const coneCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rConeBase * 0.94, -0.004 * S], [L.rConeBase * 1.12, -0.004 * S],
    [L.rConeBase * 1.12, 0.014 * S], [L.rConeBase * 0.96, 0.016 * S]
  ], 20));
  conePivot.add(makeMesh('reamer_cone_base_collar', coneCollarGeo, matMetal));
  coneCollarGeo.dispose();

  const apexGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const apexCap = makeMesh('reamer_cone_apex_cap', apexGeo, matMetal);
  apexCap.position.set(0, L.coneH + 0.003 * S, 0);
  conePivot.add(apexCap);
  apexGeo.dispose();

  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    const ribPts = [];
    const ribRadii = [];
    for (let k = 0; k <= 7; k++) {
      const t = 0.05 + (k / 7) * 0.88;
      const bulge = Math.sin(t * Math.PI);
      const r = evalConeR(t) + (0.004 + 0.008 * bulge) * S;
      ribPts.push([c * r, t * L.coneH, s * r]);
      ribRadii.push((0.0045 + 0.0065 * bulge) * S);
    }
    const fluteGeo = makeTaperedTube(ribPts, ribRadii, 10, 6, { profile: 'd_trim' });
    conePivot.add(makeMesh(`reamer_cone_flute_${i + 1}`, fluteGeo, matWood));
    fluteGeo.dispose();
  }

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.006 * S],
    [L.rMedallion * 0.92, 0.012 * S], [0, 0.012 * S]
  ], 18));
  medGeo.rotateX(Math.PI / 2);
  const medallionMesh = markNamedPart(makeMesh('reamer_front_medallion', medGeo, matMetal));
  medallionMesh.position.set(0, L.bowlTopY + 0.008 * S, L.rBowlRim * 1.07);
  animGroup.add(medallionMesh);
  medGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_reamer_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B66D';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7C93B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESS', w * 0.5, h * 0.78, w * 0.70);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('reamer_front_emblem', medallionMesh, matBadgeDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const scalePts = [];
  for (let k = 0; k <= 5; k++) {
    const y = L.bowlBotY + 0.020 * S + (k / 5) * (L.bowlH - 0.032 * S);
    scalePts.push([0, y, -(evalBowlR(y) + 0.004 * S)]);
  }
  const scaleSpineGeo = makeTaperedTube(scalePts, 0.004 * S, 10, 6, { profile: 'strap', widthHint: [1, 0, 0] });
  animGroup.add(makeMesh('reamer_rear_scale_spine', scaleSpineGeo, matMetal));
  scaleSpineGeo.dispose();

  const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  for (const [ti, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
    const y = L.bowlBotY + L.bowlH * frac;
    const tick = makeMesh(`reamer_rear_scale_tick_${ti}`, tickGeo, matMetal);
    tick.position.set(0, y, -(evalBowlR(y) + 0.005 * S));
    animGroup.add(tick);
  }
  tickGeo.dispose();

  if (hasCitrusGarnish) {
    const citX = L.rBowlBelly + L.rCitrus * 0.82;
    const citZ = 0.068 * S;
    const citH = L.rCitrus * 0.92;
    const rindGeo = makeLatheProfile([
      [0, 0], [L.rCitrus * 0.42, 0.004 * S], [L.rCitrus * 0.84, citH * 0.34],
      [L.rCitrus, citH * 0.78], [L.rCitrus * 0.97, citH], [0, citH]
    ], 20);
    const citrusHalf = markNamedPart(makeMesh('garnish_citrus_half', rindGeo, matRind));
    citrusHalf.position.set(citX, 0, citZ);
    citrusHalf.rotation.y = (rand() - 0.5) * 0.35;
    animGroup.add(citrusHalf);
    rindGeo.dispose();

    const pithGeo = makeLatheProfile([
      [0, citH - 0.002 * S], [L.rCitrus * 0.94, citH - 0.002 * S],
      [L.rCitrus * 0.92, citH + 0.005 * S], [0, citH + 0.005 * S]
    ], 20);
    const pithCap = makeMesh('garnish_citrus_pith', pithGeo, matPith);
    pithCap.position.set(citX, 0, citZ);
    animGroup.add(pithCap);
    pithGeo.dispose();

    const matPulpDecal = makeCanvasDecal('mat_citrus_pulp_decal', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5;
      ctx2d.fillStyle = '#FFF9EC';
      ctx2d.fillRect(0, 0, w, h);
      for (let seg = 0; seg < 8; seg++) {
        const a0 = (seg / 8) * Math.PI * 2 + 0.09;
        const a1 = ((seg + 1) / 8) * Math.PI * 2 - 0.09;
        ctx2d.fillStyle = juiceHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, w * 0.41, a0, a1);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#FFF9EC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.02 });
    mountSurfaceDecal('garnish_citrus_segments', pithCap, matPulpDecal, [L.rCitrus * 1.66, L.rCitrus * 1.66], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const leafGeo = makeSubdividedSheet(0.036 * S, 0.064 * S, 0.005 * S, {
      segX: 4, segY: 6, topWidthRatio: 0.25, bottomWidthRatio: 0.35, curveZ: 0.010 * S, centered: true
    });
    for (const [li, lx, lz, ry] of [
      [1, citX - L.rCitrus * 0.62, citZ + L.rCitrus * 0.55, 0.55],
      [2, citX - L.rCitrus * 0.22, citZ + L.rCitrus * 0.86, 1.15]
    ]) {
      const leaf = makeMesh(`garnish_mint_leaf_${li}`, leafGeo, matLeaf);
      leaf.position.set(lx, 0.014 * S, lz);
      leaf.rotation.set(Math.PI * 0.44 + (rand() - 0.5) * 0.08, ry, 0.12 * li);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const wedgeGeo = makeBeveledExtrude([
      [0, 0], [0.044 * S, 0.028 * S], [0.024 * S, 0.048 * S],
      [-0.024 * S, 0.048 * S], [-0.044 * S, 0.028 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const rimWedge = makeMesh('garnish_rim_citrus_wedge', wedgeGeo, matRind);
    rimWedge.position.set(-L.rBowlRim * 0.68, L.bowlTopY + 0.020 * S, -L.rBowlRim * 0.72);
    rimWedge.rotation.set(0.18, 0.78, 0.22);
    animGroup.add(rimWedge);
    wedgeGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bowlBotY + L.bowlH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_citrus_reamer_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}