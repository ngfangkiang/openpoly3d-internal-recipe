// Asset: food_tub | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Stylized Culinary Takeaway Tub
export const meta = {
  id: 'food_tub',
  name: 'Artisan Food Tub',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'openable_container', 'customizable_colorway'],
  sceneTags: ['food', 'tub', 'takeaway', 'deli', 'culinary', 'meal', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grab and floating display center for the food tub',
    top_stack: 'Center of the lid top well for stacking condiments or a second tub'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ramen_deli',
      options: ['ramen_deli', 'berry_gelato', 'matcha_bento']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.23,
      min: 0.18,
      max: 0.30,
      step: 0.02
    },
    hasUtensil: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidOpen: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Savory Deli Tub',
      values: { colorway: 'ramen_deli', accentColor: '', tubHeight: 0.23, hasUtensil: true, lidOpen: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Gelato Pint',
      values: { colorway: 'berry_gelato', accentColor: '', tubHeight: 0.18, hasUtensil: false, lidOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Family Matcha Tub',
      values: { colorway: 'matcha_bento', accentColor: '', tubHeight: 0.30, hasUtensil: true, lidOpen: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Night Takeout',
      values: { colorway: 'ramen_deli', accentColor: '#FF9E2C', tubHeight: 0.25, hasUtensil: true, lidOpen: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Berry Dessert Tub',
      values: { colorway: 'berry_gelato', accentColor: '#FF3B6B', tubHeight: 0.22, hasUtensil: false, lidOpen: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bento_lunch_box',
    'ramen_noodle_bowl',
    'iced_boba_cup',
    'wooden_cutlery_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ramen_deli', 'berry_gelato', 'matcha_bento'], 'ramen_deli');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubHeight = clamp(options.tubHeight, 0.18, 0.30, 0.23);
  const hasUtensil = options.hasUtensil !== undefined ? Boolean(options.hasUtensil) : true;
  const lidOpen = clamp(options.lidOpen, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, tubHeight, hasUtensil, lidOpen, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    ramen_deli: {
      body: '#E8D6BC', lid: '#C93B4B', trim: '#7A3E2A', clasp: '#D4A24C',
      foodBase: '#D97B29', foodMain: '#F2D399', topping: '#C45A3B', garnish: '#4CA64C',
      wood: '#C29563', glow: '#FF9E2C', title: 'DELI TUB', sub: 'HOT & FRESH'
    },
    berry_gelato: {
      body: '#FFF3E8', lid: '#D94B7A', trim: '#8F3358', clasp: '#E6B84C',
      foodBase: '#E86A92', foodMain: '#FFF6E5', topping: '#B52B5A', garnish: '#3B8C5A',
      wood: '#C89E6C', glow: '#FF3B6B', title: 'GELATO', sub: 'BERRY SWIRL'
    },
    matcha_bento: {
      body: '#F2EFE6', lid: '#3B7A57', trim: '#264D38', clasp: '#C7A252',
      foodBase: '#6FA85B', foodMain: '#FAF6EB', topping: '#D96B43', garnish: '#2E6F40',
      wood: '#B38554', glow: '#00E5FF', title: 'BENTO TUB', sub: 'FRESH BOWL'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ramen_deli;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tubH = tubHeight * S;
  const rBot = 0.112 * S;
  const rTop = 0.146 * S;
  const rRim = 0.158 * S;
  const wallT = 0.011 * S;
  const floorY = 0.018 * S;
  const foodY = tubH * 0.76;
  const lidH = 0.036 * S;
  const rLid = rRim + 0.005 * S;
  const L = strictLayout({ S, tubH, rBot, rTop, rRim, wallT, floorY, foodY, lidH, rLid });

  const matBody = makeMat('mat_tub_body', 'primary_surface', {
    color: pal.body, roughness: 0.74, metalness: 0.02, aoMode: 'warm', microKind: 'cloth'
  });
  const matLid = makeMat('mat_tub_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.28, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matTrim = makeMat('mat_tub_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04
  });
  const matClasp = makeMat('mat_tub_clasp', 'metal_hardware', {
    color: pal.clasp, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matFoodBase = makeMat('mat_food_base', 'organic_skin', {
    color: pal.foodBase, roughness: 0.14, metalness: 0.02, aoMode: 'warm',
    clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matFoodMain = makeMat('mat_food_main', 'organic_skin', {
    color: pal.foodMain, roughness: 0.52, metalness: 0.0, aoMode: 'warm'
  });
  const matFoodTopping = makeMat('mat_food_topping', 'organic_skin', {
    color: pal.topping, roughness: 0.22, metalness: 0.02, aoMode: 'warm'
  });
  const matGarnish = makeMat('mat_food_garnish', 'cloth_accent', {
    color: pal.garnish, roughness: 0.44, metalness: 0.0
  });
  const matWood = makeMat('mat_utensil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.0, microKind: 'wood'
  });
  const matSealGlow = makeMat('mat_tub_seal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ramen_deli;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tub_body) matByName.mat_tub_body.color.set(p.body);
    if (matByName.mat_tub_lid) matByName.mat_tub_lid.color.set(p.lid);
    if (matByName.mat_tub_trim) matByName.mat_tub_trim.color.set(p.trim);
    if (matByName.mat_tub_clasp) matByName.mat_tub_clasp.color.set(p.clasp);
    if (matByName.mat_food_base) matByName.mat_food_base.color.set(p.foodBase);
    if (matByName.mat_food_main) matByName.mat_food_main.color.set(p.foodMain);
    if (matByName.mat_food_topping) matByName.mat_food_topping.color.set(p.topping);
    if (matByName.mat_food_garnish) matByName.mat_food_garnish.color.set(p.garnish);
    if (matByName.mat_utensil_wood) matByName.mat_utensil_wood.color.set(p.wood);
    if (matByName.mat_tub_seal_glow) {
      matByName.mat_tub_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tub_seal_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_tub_seal_glow, gHex, 1.35);
    }
  });

  const evalOuterR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.tubH));
    return L.rBot + (L.rTop - L.rBot) * t;
  };
  const evalInnerR = (y) => Math.max(0.02 * S, evalOuterR(y) - L.wallT);

  const tubGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.96, 0],
    [L.rBot, 0.008 * S],
    [L.rTop, L.tubH - 0.016 * S],
    [L.rRim, L.tubH - 0.012 * S],
    [L.rRim, L.tubH],
    [L.rTop - L.wallT, L.tubH],
    [L.rBot - L.wallT, L.floorY],
    [0, L.floorY]
  ], 24);
  const tubMesh = markNamedPart(makeMesh('tub_outer_body', tubGeo, matBody));
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTop - 0.002 * S, L.tubH - 0.024 * S],
    [L.rRim + 0.004 * S, L.tubH - 0.020 * S],
    [L.rRim + 0.004 * S, L.tubH - 0.004 * S],
    [L.rTop - 0.002 * S, L.tubH - 0.002 * S]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('tub_rim_collar', rimCollarGeo, matTrim)));
  rimCollarGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBot + 0.005 * S, 0],
    [L.rBot + 0.006 * S, 0.020 * S],
    [L.rBot - 0.002 * S, 0.024 * S],
    [0, 0.008 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('tub_base_ring', baseRingGeo, matTrim)));
  baseRingGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.014 * S], [0.024 * S, 0.014 * S], [0.018 * S, -0.014 * S], [-0.018 * S, -0.014 * S]],
    0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const hMesh = makeMesh(`tub_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matTrim);
    hMesh.position.set(sx * (L.rTop + 0.008 * S), L.tubH - 0.036 * S, 0);
    animGroup.add(hMesh);
  }
  handleGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const claspMesh = markNamedPart(makeMesh('tub_front_clasp', claspGeo, matClasp));
  claspMesh.position.set(0, L.tubH - 0.026 * S, L.rTop + 0.008 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('tub_fresh_seal', sealGeo, matSealGlow, false));
  sealMesh.position.set(0, L.tubH - 0.026 * S, L.rTop + 0.020 * S);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_tub_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.lid;
    ctx2d.fillRect(0, 0, w, h * 0.22);
    ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
    ctx2d.strokeStyle = pal.clasp;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B211B';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.72, w - 64);
  }, { width: 384, height: 192, roughness: 0.48, metalness: 0.02 });
  mountSurfaceDecal('tub_front_label', tubMesh, matFrontLabel, [0.16 * S, L.tubH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.014 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_tub_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A3A3A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#222222';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NUTRITION', 18, 34, w - 36);
    ctx2d.fillRect(16, 44, w - 32, 4);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(16, 62 + i * 20, w - 32, 2);
    }
    for (let b = 0; b < 14; b++) {
      const bw = b % 3 === 0 ? 5 : 2;
      ctx2d.fillRect(24 + b * 14, h - 54, bw, 34);
    }
  }, { width: 256, height: 192, roughness: 0.52, metalness: 0.0 });
  mountSurfaceDecal('tub_back_label', tubMesh, matBackLabel, [0.12 * S, L.tubH * 0.42], {
    face: '-z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rFoodBot = evalInnerR(L.floorY + 0.008 * S) - 0.004 * S;
  const rFoodTop = evalInnerR(L.foodY) - 0.004 * S;
  const foodBedGeo = makeLatheProfile([
    [0, L.floorY + 0.006 * S],
    [rFoodBot, L.floorY + 0.006 * S],
    [rFoodTop, L.foodY],
    [rFoodTop * 0.72, L.foodY + 0.008 * S],
    [0, L.foodY + 0.004 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('food_broth_bed', foodBedGeo, matFoodBase)));
  foodBedGeo.dispose();

  const moundOffsets = [
    [0, 0.010, 0, 1.05, 0.72, 1.0],
    [-0.048, 0.006, 0.032, 0.85, 0.65, 0.88],
    [0.046, 0.007, 0.028, 0.88, 0.62, 0.82],
    [-0.038, 0.005, -0.044, 0.82, 0.60, 0.86],
    [0.042, 0.006, -0.038, 0.84, 0.62, 0.82]
  ];
  for (let i = 0; i < moundOffsets.length; i++) {
    const [mx, my, mz, sx, sy, sz] = moundOffsets[i];
    const mGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + i * 7
    });
    const mound = makeMesh(`food_mound_${i + 1}`, mGeo, matFoodMain);
    mound.position.set(mx * S, L.foodY + my * S, mz * S);
    mound.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(mound);
    mGeo.dispose();
  }

  const toppingGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.032 * S, 0.006 * S, 1, 2.2);
  for (const [ti, tx, ty, tz, ry] of [
    [1, -0.034, 0.026, 0.024, 0.42],
    [2, 0.036, 0.024, 0.018, -0.58],
    [3, 0.004, 0.028, -0.036, 0.18]
  ]) {
    const top = makeMesh(`food_topping_${ti}`, toppingGeo, matFoodTopping);
    top.position.set(tx * S, L.foodY + ty * S, tz * S);
    top.rotation.set(0.14 * (ti - 2), ry, (rand() - 0.5) * 0.14);
    animGroup.add(top);
  }
  toppingGeo.dispose();

  const garnishGeo = makeSmoothBlob(0.016 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.4, scaleY: 0.42, scaleZ: 0.72, seed: 31
  });
  for (const [gi, gx, gy, gz] of [
    [1, 0.014, 0.034, 0.012],
    [2, -0.018, 0.032, -0.008],
    [3, 0.044, 0.026, -0.018],
    [4, -0.046, 0.025, 0.004]
  ]) {
    const leaf = makeMesh(`food_garnish_${gi}`, garnishGeo, matGarnish);
    leaf.position.set(gx * S, L.foodY + gy * S, gz * S);
    leaf.rotation.set((rand() - 0.5) * 0.25, gi * 1.1, (rand() - 0.5) * 0.25);
    animGroup.add(leaf);
  }
  garnishGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matClasp);
  hingeKnuckle.position.set(0, L.tubH - 0.004 * S, -L.rRim - 0.002 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.tubH + 0.004 * S, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: lidOpen
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpen * 1.45, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rTop * 0.78, 0.014 * S],
    [L.rTop * 0.86, 0.006 * S],
    [L.rRim - 0.002 * S, 0.006 * S],
    [L.rRim - 0.002 * S, -0.012 * S],
    [L.rLid, -0.012 * S],
    [L.rLid, L.lidH * 0.72],
    [L.rTop * 0.90, L.lidH],
    [L.rTop * 0.74, L.lidH],
    [L.rTop * 0.70, L.lidH - 0.008 * S],
    [0, L.lidH - 0.008 * S]
  ], 24);
  const lidMesh = markNamedPart(makeMesh('lid_main_shell', lidGeo, matLid));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTop * 0.88, L.lidH - 0.004 * S],
    [L.rLid + 0.004 * S, L.lidH - 0.004 * S],
    [L.rLid + 0.004 * S, L.lidH + 0.004 * S],
    [L.rTop * 0.88, L.lidH + 0.004 * S]
  ], 24));
  const lidRing = makeMesh('lid_grip_ring', lidRingGeo, matTrim);
  lidRing.position.set(0, 0, L.rRim);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.6));
  const pullTab = markNamedPart(makeMesh('lid_pull_tab', pullTabGeo, matLid));
  pullTab.position.set(0, 0.004 * S, L.rRim + L.rLid + 0.010 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH - 0.008 * S],
    [0.015 * S, L.lidH - 0.008 * S],
    [0.013 * S, L.lidH + 0.006 * S],
    [0, L.lidH + 0.008 * S]
  ], 12));
  const ventPlug = makeMesh('lid_vent_plug', ventGeo, matClasp);
  ventPlug.position.set(L.rTop * 0.42, 0, L.rRim - L.rTop * 0.34);
  lidOffset.add(ventPlug);
  ventGeo.dispose();

  const matLidSeal = makeCanvasDecal('mat_lid_top_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.clasp;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.lid;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.46, w * 0.72);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('100% FRESH', w * 0.5, h * 0.66, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });
  mountSurfaceDecal('lid_top_seal', lidMesh, matLidSeal, [L.rTop * 1.10, L.rTop * 1.10], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  if (hasUtensil) {
    const clipY = L.tubH * 0.52;
    const clipR = evalOuterR(clipY);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.028 * S, 0.005 * S, 1, 2.8));
    const clipMesh = markNamedPart(makeMesh('utensil_clip_mount', clipGeo, matTrim));
    clipMesh.position.set(clipR + 0.006 * S, clipY, 0.016 * S);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const spoonXBot = evalOuterR(0.050 * S) + 0.022 * S;
    const spoonXTop = evalOuterR(L.tubH * 0.90) + 0.018 * S;
    const handlePts = [
      [spoonXBot, 0.048 * S, 0.016 * S],
      [clipR + 0.020 * S, clipY, 0.016 * S],
      [spoonXTop, L.tubH * 0.84, 0.016 * S]
    ];
    const spoonHandleGeo = makeTaperedTube(handlePts, [0.006 * S, 0.007 * S, 0.008 * S], 10, 8, {
      profile: 'strap', aspect: 0.45
    });
    animGroup.add(markNamedPart(makeMesh('utensil_spoon_handle', spoonHandleGeo, matWood)));
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.020 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.46, scaleY: 1.35, scaleZ: 0.88, seed: 5
    });
    const spoonBowl = makeMesh('utensil_spoon_bowl', spoonBowlGeo, matWood);
    spoonBowl.position.set(spoonXTop + 0.002 * S, L.tubH * 0.90, 0.016 * S);
    spoonBowl.rotation.z = -0.14;
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.8));
    const bandMesh = makeMesh('utensil_band_tie', bandGeo, matClasp);
    bandMesh.position.set(clipR + 0.018 * S, clipY, 0.016 * S);
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.tubH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.rRim], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(animGroup, {
    name: 'col_food_tub',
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