// Asset: wooden_cutting_board | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'wooden_cutting_board',
  name: 'Wooden Cutting Board',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prep_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cutting_board', 'food', 'culinary', 'butcher_block', 'cooking', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or serving the cutting board',
    top_stack: 'Top center of butcher block surface for placing bowls, bread, or food pickups'
  },
  parameters: {
    woodStyle: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'maple_butcher', 'dark_acacia']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasChefKnife: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPrepIngredients: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    seasoning: {
      type: 'select',
      group: 'state',
      default: 'oiled',
      options: ['oiled', 'matte_raw', 'glazed_display']
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Prep Board',
      values: { woodStyle: 'warm_walnut', accentColor: '', boardWidth: 0.46, hasChefKnife: true, hasPrepIngredients: true, seasoning: 'oiled', scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bar Board',
      values: { woodStyle: 'maple_butcher', accentColor: '', boardWidth: 0.36, hasChefKnife: false, hasPrepIngredients: false, seasoning: 'matte_raw', scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Butcher Block',
      values: { woodStyle: 'dark_acacia', accentColor: '', boardWidth: 0.58, hasChefKnife: true, hasPrepIngredients: true, seasoning: 'oiled', scale: 1.20 }
    },
    night_or_state: {
      label: 'Seasoned Chef Board',
      values: { woodStyle: 'warm_walnut', accentColor: '#C93B4B', boardWidth: 0.48, hasChefKnife: true, hasPrepIngredients: false, seasoning: 'glazed_display', scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Charcuterie Serving Board',
      values: { woodStyle: 'maple_butcher', accentColor: '#2F6FD6', boardWidth: 0.52, hasChefKnife: false, hasPrepIngredients: true, seasoning: 'oiled', scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_bread_loaf',
    'cast_iron_skillet',
    'ceramic_spice_jar_set',
    'chef_knife_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const woodStyle = pick(options.woodStyle, ['warm_walnut', 'maple_butcher', 'dark_acacia'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.36, 0.58, 0.46);
  const hasChefKnife = options.hasChefKnife !== undefined ? Boolean(options.hasChefKnife) : true;
  const hasPrepIngredients = options.hasPrepIngredients !== undefined ? Boolean(options.hasPrepIngredients) : true;
  const seasoning = pick(options.seasoning, ['oiled', 'matte_raw', 'glazed_display'], 'oiled');
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    woodStyle, accentColor, boardWidth, hasChefKnife, hasPrepIngredients, seasoning, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_walnut:   { wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', bowl: '#F2ECE1', leather: '#5A3A22' },
    maple_butcher: { wood: '#C99E67', darkWood: '#8F6438', brass: '#C89B4B', bowl: '#4E7D73', leather: '#6B4428' },
    dark_acacia:   { wood: '#6B4528', darkWood: '#472B17', brass: '#E0B152', bowl: '#D6684C', leather: '#422817' }
  };
  const SEASON_ROUGH = { oiled: 0.70, matte_raw: 0.82, glazed_display: 0.54 };
  const pal = PALETTES[woodStyle] || PALETTES.warm_walnut;
  const bowlHex = resolveHex(accentColor, pal.bowl);
  const woodRough = SEASON_ROUGH[seasoning] || 0.70;

  const boardW = boardWidth * S;
  const boardD = 0.32 * S;
  const boardH = 0.036 * S;
  const footH = 0.010 * S;
  const rimW = 0.024 * S;
  const grooveDepth = 0.007 * S;
  const grooveGap = 0.009 * S;
  const deckW = boardW - 2 * (rimW + grooveGap);
  const deckD = boardD - 2 * (rimW + grooveGap);
  const deckTopY = footH + boardH;
  const handleLen = 0.112 * S;
  const rHole = 0.016 * S;
  const rBowl = 0.036 * S;
  const rTomato = 0.028 * S;
  const rSlice = 0.024 * S;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, rimW, grooveDepth, grooveGap,
    deckW, deckD, deckTopY, handleLen, rHole, rBowl, rTomato, rSlice
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: woodRough, metalness: 0.02,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_board_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: Math.min(0.86, woodRough + 0.05), metalness: 0.02,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: '#343942', roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_board_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBowl = makeMat('mat_ceramic_bowl', 'primary_surface', {
    color: bowlHex, roughness: 0.14, metalness: 0.06, aoMode: 'warm'
  });
  const matSalt = makeMat('mat_sea_salt', 'stone_mineral', {
    color: '#F6F3EC', roughness: 0.86, metalness: 0.0
  });
  const matCheese = makeMat('mat_artisan_cheese', 'organic_skin', {
    color: '#F0BA46', roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matCheeseRind = makeMat('mat_cheese_rind', 'organic_skin', {
    color: '#C77A28', roughness: 0.66, metalness: 0.02, aoMode: 'warm'
  });
  const matTomato = makeMat('mat_tomato_skin', 'organic_skin', {
    color: '#D6382C', roughness: 0.16, metalness: 0.04, aoMode: 'warm'
  });
  const matHerb = makeMat('mat_herb_leaf', 'organic_skin', {
    color: '#469644', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setBasePbr }) => {
    const p = PALETTES[applied.woodStyle] || PALETTES.warm_walnut;
    const wRough = SEASON_ROUGH[applied.seasoning] || 0.70;
    const bHex = rHex(applied.accentColor, p.bowl);
    if (matByName.mat_board_wood) {
      matByName.mat_board_wood.color.set(p.wood);
      setBasePbr(matByName.mat_board_wood, { roughness: wRough });
    }
    if (matByName.mat_board_dark_wood) {
      matByName.mat_board_dark_wood.color.set(p.darkWood);
      setBasePbr(matByName.mat_board_dark_wood, { roughness: Math.min(0.86, wRough + 0.05) });
    }
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_leather) matByName.mat_board_leather.color.set(p.leather);
    if (matByName.mat_ceramic_bowl) matByName.mat_ceramic_bowl.color.set(bHex);
  });

  const rimGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.rimW, L.grooveDepth, 0.007 * S, { upAxis: '+y' });
  const rimMesh = markNamedPart(makeMesh('board_base_rim', rimGeo, matWood));
  rimMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const deckH = 0.014 * S;
  const deckGeo = makeRoundedBox(L.deckW, deckH, L.deckD, 0.005 * S, { segments: 2, smoothness: 2.35, flatAxes: ['y'] });
  const deckMesh = markNamedPart(makeMesh('board_inner_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckTopY - deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.019 * S, L.footH], [0.016 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`board_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boardW * 0.5 - 0.042 * S), 0, sz * (L.boardD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const handlePts = [
    [0.068 * S, -0.046 * S],
    [0.068 * S, 0.046 * S],
    [-0.010 * S, 0.036 * S],
    [-0.056 * S, 0.032 * S],
    [-0.068 * S, 0.014 * S],
    [-0.068 * S, -0.014 * S],
    [-0.056 * S, -0.032 * S],
    [-0.010 * S, -0.036 * S]
  ];
  const holePts = [];
  for (let i = 0; i < 12; i++) {
    const a = -(i / 12) * Math.PI * 2;
    holePts.push([-0.034 * S + Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
  }
  const handleGeo = makeBeveledExtrude(handlePts, L.boardH * 0.72, 0.005 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [holePts]
  });
  const handleMesh = markNamedPart(makeMesh('board_paddle_handle', handleGeo, matDarkWood));
  handleMesh.position.set(-L.boardW * 0.5 - 0.046 * S, L.footH + L.boardH * 0.5, 0);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const holeWorldX = -L.boardW * 0.5 - 0.080 * S;
  const grommetGeo = new THREE.TorusGeometry(L.rHole + 0.001 * S, 0.004 * S, 8, 16);
  const grommet = makeMesh('board_grommet_ring', grommetGeo, matBrass);
  grommet.rotation.x = Math.PI * 0.5;
  grommet.position.set(holeWorldX, L.footH + L.boardH * 0.5, 0);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const loopPts = [
    [holeWorldX - 0.006 * S, L.footH + L.boardH * 0.60, 0.005 * S],
    [holeWorldX - 0.034 * S, L.footH + L.boardH * 0.50, 0.018 * S],
    [holeWorldX - 0.062 * S, L.footH + L.boardH * 0.34, 0.010 * S],
    [holeWorldX - 0.062 * S, L.footH + L.boardH * 0.32, -0.010 * S],
    [holeWorldX - 0.034 * S, L.footH + L.boardH * 0.44, -0.018 * S],
    [holeWorldX - 0.006 * S, L.footH + L.boardH * 0.40, -0.005 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 14, 6, { profile: 'strap', closed: true });
  const loopMesh = markNamedPart(makeMesh('board_leather_loop', loopGeo, matLeather));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.boardH * 0.72, 0.064 * S, 0.003 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [bi, bz] of [[1, -L.boardD * 0.28], [2, L.boardD * 0.28]]) {
    const brk = makeMesh(`board_end_bracket_${bi}`, bracketGeo, matBrass);
    brk.position.set(L.boardW * 0.5 - 0.002 * S, L.footH + L.boardH * 0.5, bz);
    animGroup.add(brk);
    for (const [ri, rz] of [[1, -0.018 * S], [2, 0], [3, 0.018 * S]]) {
      const riv = makeMesh(`board_brass_rivet_${bi}_${ri}`, rivetGeo, matBrass);
      riv.position.set(L.boardW * 0.5 + 0.006 * S, L.footH + L.boardH * 0.5, bz + rz);
      animGroup.add(riv);
    }
  }
  bracketGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.110 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const [gi, sz] of [[1, 1], [2, -1]]) {
    const grip = makeMesh(`board_side_grip_${gi}`, gripGeo, matDarkWood);
    grip.position.set(0, L.footH + L.boardH * 0.46, sz * (L.boardD * 0.5 + 0.002 * S));
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_board_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(58, 32, 14, 0.78)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = 'rgba(58, 32, 14, 0.84)';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('EST. 1924', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('board_brand_stamp', deckMesh, matBrandDecal, [0.072 * S, 0.036 * S], {
    face: '+y',
    offsetUV: [-L.deckW * 0.30, -L.deckD * 0.34],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  if (hasChefKnife) {
    const knifeGroup = makeGroup('chef_knife_group');
    knifeGroup.position.set(L.deckW * 0.28, L.deckTopY, 0.006 * S);
    knifeGroup.rotation.y = 0.16;
    animGroup.add(knifeGroup);

    const bladePts = [
      [-0.018 * S, -0.098 * S],
      [0.016 * S, -0.098 * S],
      [0.020 * S, -0.072 * S],
      [0.018 * S, 0.018 * S],
      [-0.018 * S, 0.018 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.004 * S, 0.0012 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh('knife_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, 0.003 * S, 0);
    knifeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.015 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    const bolsterMesh = makeMesh('knife_bolster', bolsterGeo, matBrass);
    bolsterMesh.position.set(0.004 * S, 0.008 * S, 0.022 * S);
    knifeGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const kHandleGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.074 * S, 0.006 * S, { segments: 2, smoothness: 2.4 });
    const kHandleMesh = markNamedPart(makeMesh('knife_handle', kHandleGeo, matDarkWood));
    kHandleMesh.position.set(0.004 * S, 0.009 * S, 0.062 * S);
    knifeGroup.add(kHandleMesh);
    kHandleGeo.dispose();

    for (const [ri, rz] of [[1, 0.046 * S], [2, 0.078 * S]]) {
      const kriv = makeMesh(`knife_rivet_${ri}`, rivetGeo, matBrass);
      kriv.position.set(0.004 * S, 0.0175 * S, rz);
      knifeGroup.add(kriv);
    }
  }
  rivetGeo.dispose();

  if (hasPrepIngredients) {
    const bowlX = -L.deckW * 0.30;
    const bowlZ = -L.deckD * 0.24;
    const bowlGeo = makeLatheProfile([
      [0, 0], [L.rBowl * 0.68, 0], [L.rBowl * 0.96, 0.012 * S], [L.rBowl, 0.028 * S],
      [L.rBowl * 0.84, 0.029 * S], [L.rBowl * 0.78, 0.009 * S], [0, 0.008 * S]
    ], 16);
    const bowlMesh = markNamedPart(makeMesh('salt_pinch_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(bowlX, L.deckTopY - 0.001 * S, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const saltGeo = makeSmoothBlob(L.rBowl * 0.66, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.6, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 11
    });
    const saltMesh = makeMesh('salt_mound', saltGeo, matSalt);
    saltMesh.position.set(bowlX, L.deckTopY + 0.016 * S, bowlZ);
    animGroup.add(saltMesh);
    saltGeo.dispose();

    const spoonGeo = makeTaperedTube([
      [bowlX - 0.005 * S, L.deckTopY + 0.018 * S, bowlZ + 0.004 * S],
      [bowlX + 0.022 * S, L.deckTopY + 0.032 * S, bowlZ - 0.018 * S],
      [bowlX + 0.040 * S, L.deckTopY + 0.040 * S, bowlZ - 0.032 * S]
    ], [0.005 * S, 0.003 * S, 0.0035 * S], 8, 6);
    animGroup.add(makeMesh('salt_pinch_spoon', spoonGeo, matWood));
    spoonGeo.dispose();

    const cheesePts = [
      [-0.028 * S, -0.024 * S],
      [0.028 * S, -0.018 * S],
      [0.004 * S, 0.028 * S]
    ];
    const cheeseGeo = makeBeveledExtrude(cheesePts, 0.028 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
    });
    const cheeseMesh = markNamedPart(makeMesh('artisan_cheese_wedge', cheeseGeo, matCheese));
    cheeseMesh.position.set(-0.008 * S, L.deckTopY + 0.013 * S, -L.deckD * 0.22);
    cheeseMesh.rotation.y = 0.24 + (rand() - 0.5) * 0.06;
    animGroup.add(cheeseMesh);
    cheeseGeo.dispose();

    const rindGeo = makeRoundedBox(0.054 * S, 0.028 * S, 0.007 * S, 0.002 * S, 1, 2.5);
    const rindMesh = makeMesh('cheese_wax_rind', rindGeo, matCheeseRind);
    rindMesh.position.set(-0.008 * S, L.deckTopY + 0.013 * S, -L.deckD * 0.22 - 0.022 * S);
    rindMesh.rotation.y = cheeseMesh.rotation.y - 0.10;
    animGroup.add(rindMesh);
    rindGeo.dispose();

    const tomHalfGeo = makeSmoothBlob(L.rTomato, {
      wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.04, scaleY: 0.68, scaleZ: 1.0, seed: 23
    });
    const tomHalf = markNamedPart(makeMesh('tomato_half', tomHalfGeo, matTomato));
    tomHalf.position.set(-0.068 * S, L.deckTopY + 0.016 * S, L.deckD * 0.16);
    tomHalf.rotation.set(0.05, rand() * 0.4, -0.04);
    animGroup.add(tomHalf);
    tomHalfGeo.dispose();

    const calyxGeo = makeBeveledExtrude([
      [0, 0.014 * S], [0.004 * S, 0.004 * S], [0.014 * S, 0.003 * S],
      [0.006 * S, -0.004 * S], [0.009 * S, -0.013 * S], [0, -0.006 * S],
      [-0.009 * S, -0.013 * S], [-0.006 * S, -0.004 * S], [-0.014 * S, 0.003 * S],
      [-0.004 * S, 0.004 * S]
    ], 0.004 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 });
    const calyx = makeMesh('tomato_calyx', calyxGeo, matHerb);
    calyx.position.set(-0.068 * S, L.deckTopY + 0.034 * S, L.deckD * 0.16);
    animGroup.add(calyx);
    calyxGeo.dispose();

    const matSliceDecal = makeCanvasDecal('mat_tomato_slice_decal', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
      ctx2d.fillStyle = '#D6382C';
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.fillStyle = '#EF6351';
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.fillStyle = '#B8251C';
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + 0.4;
        ctx2d.beginPath();
        ctx2d.ellipse(cx + Math.cos(a) * rad * 0.36, cy + Math.sin(a) * rad * 0.36, rad * 0.24, rad * 0.15, a, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#FCE694';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(a) * rad * 0.44, cy + Math.sin(a) * rad * 0.44, 4, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { size: 128, clipCircle: true, roughness: 0.20, metalness: 0.04 });

    const sliceGeo = makeLatheProfile([
      [0, 0], [L.rSlice * 0.94, 0], [L.rSlice, 0.002 * S],
      [L.rSlice, 0.006 * S], [L.rSlice * 0.94, 0.008 * S], [0, 0.008 * S]
    ], 16);
    for (const [si, sx, sy, sz, rx, rz] of [
      [1, -0.018 * S, L.deckTopY - 0.0005 * S, L.deckD * 0.22, 0.0, 0.0],
      [2, 0.008 * S, L.deckTopY + 0.0045 * S, L.deckD * 0.15, 0.06, -0.10]
    ]) {
      const slice = makeMesh(`tomato_slice_${si}`, sliceGeo, matTomato);
      slice.position.set(sx, sy, sz);
      slice.rotation.set(rx, si * 0.7, rz);
      animGroup.add(slice);
      mountSurfaceDecal(`tomato_slice_face_${si}`, slice, matSliceDecal, [L.rSlice * 1.72, L.rSlice * 1.72], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0018 * S,
        parent: animGroup
      });
    }
    sliceGeo.dispose();

    const stemGeo = makeTaperedTube([
      [-0.088 * S, L.deckTopY + 0.004 * S, 0.008 * S],
      [-0.062 * S, L.deckTopY + 0.008 * S, -0.004 * S],
      [-0.038 * S, L.deckTopY + 0.006 * S, 0.002 * S]
    ], [0.0022 * S, 0.0018 * S, 0.0014 * S], 8, 6);
    animGroup.add(makeMesh('herb_sprig_stem', stemGeo, matHerb));
    stemGeo.dispose();

    const leafGeo = makeSmoothBlob(0.013 * S, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 1.35, scaleY: 0.22, scaleZ: 0.85, seed: 31
    });
    for (const [li, lx, ly, lz, ry, rz] of [
      [1, -0.072 * S, L.deckTopY + 0.008 * S, -0.008 * S, 0.4, 0.08],
      [2, -0.056 * S, L.deckTopY + 0.010 * S, 0.008 * S, -0.5, -0.06],
      [3, -0.036 * S, L.deckTopY + 0.008 * S, 0.001 * S, 0.15, 0.05]
    ]) {
      const leaf = makeMesh(`herb_basil_leaf_${li}`, leafGeo, matHerb);
      leaf.position.set(lx, ly, lz);
      leaf.rotation.set(0.06, ry, rz);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.boardH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cutting_board',
    type: 'box',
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