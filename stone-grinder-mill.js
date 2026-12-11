// Asset: stone_grinder_mill | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional rotary stone grain mill with timber trestle, carved bedstone & spout,
// spinning upper runner stone with wooden handle, optional grain hopper, sliding flour drawer, and oil lantern.

export const meta = {
  id: 'stone_grinder_mill',
  name: 'Stone Grinder Mill',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'rotary_grinder', 'customizable_colorway'],
  sceneTags: ['mill', 'grinder', 'stone', 'crafting', 'farm', 'flour', 'medieval', 'quern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of grain hopper or runner stone center for grain bowls or small props',
    interior_socket: 'Inside sliding flour catch drawer for flour piles or scoop pickups',
    slot_1: 'Lower timber shelf slot for additional grain sacks or crafting tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'village_granite',
      options: ['village_granite', 'mossy_sandstone', 'dark_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasGrainHopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawerOpen: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Village Granite Mill',
      values: { colorway: 'village_granite', accentColor: '', stoneRadius: 0.36, hasGrainHopper: true, drawerOpen: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hand Quern',
      values: { colorway: 'mossy_sandstone', accentColor: '', stoneRadius: 0.28, hasGrainHopper: false, drawerOpen: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Basalt Gristmill',
      values: { colorway: 'dark_basalt', accentColor: '', stoneRadius: 0.44, hasGrainHopper: true, drawerOpen: 0.65, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Evening Lantern Mill',
      values: { colorway: 'village_granite', accentColor: '#FF9E2C', stoneRadius: 0.38, hasGrainHopper: true, drawerOpen: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Sandstone Grinder',
      values: { colorway: 'mossy_sandstone', accentColor: '#00E5FF', stoneRadius: 0.40, hasGrainHopper: false, drawerOpen: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_grain_silo',
    'artisan_flour_sack_stack',
    'blacksmith_stone_anvil',
    'rustic_wooden_wheelbarrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['village_granite', 'mossy_sandstone', 'dark_basalt'], 'village_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneRadius = clamp(options.stoneRadius, 0.28, 0.44, 0.36);
  const hasGrainHopper = options.hasGrainHopper !== undefined ? Boolean(options.hasGrainHopper) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, stoneRadius, hasGrainHopper, drawerOpen, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    village_granite: {
      stone: '#878E99', runner: '#959CA6', wood: '#9C6B3F', woodDark: '#684324',
      iron: '#3C434D', brass: '#D4A24C', burlap: '#C9AE82', flour: '#F7F1E3',
      grain: '#E3B448', flame: '#FF9E2C'
    },
    mossy_sandstone: {
      stone: '#A89678', runner: '#B8A688', wood: '#8C6239', woodDark: '#5A3C22',
      iron: '#42474A', brass: '#C99642', burlap: '#BFA77A', flour: '#F5EFE0',
      grain: '#DEB042', flame: '#FFAE38'
    },
    dark_basalt: {
      stone: '#565D68', runner: '#646C78', wood: '#7A4E2D', woodDark: '#4D2E18',
      iron: '#2E343D', brass: '#DFAC4E', burlap: '#B59B72', flour: '#F4EEE0',
      grain: '#E6BA4C', flame: '#FF8A2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.village_granite;
  const flameHex = resolveHex(accentColor, pal.flame);

  const rStone = stoneRadius * S;
  const rBed = rStone * 1.12;
  const rEye = rStone * 0.23;
  const plinthH = 0.075 * S;
  const tableW = Math.max(rBed * 2.38, 0.94 * S);
  const tableD = Math.max(rBed * 2.12, 0.84 * S);
  const plinthW = tableW + 0.18 * S;
  const plinthD = tableD + 0.18 * S;
  const legW = 0.092 * S;
  const legH = 0.49 * S;
  const shelfY = plinthH + 0.125 * S;
  const apronH = 0.19 * S;
  const apronW = tableW - legW * 1.15;
  const apronD = tableD - legW * 1.15;
  const apronCenterY = plinthH + legH - apronH * 0.5 - 0.012 * S;
  const topH = 0.068 * S;
  const topW = tableW + 0.07 * S;
  const topD = tableD + 0.07 * S;
  const topY = plinthH + legH + topH * 0.5 - 0.015 * S;
  const topSurfaceY = topY + topH * 0.5;
  const bedH = 0.145 * S;
  const bedBaseY = topSurfaceY - 0.012 * S;
  const bedTopY = bedBaseY + bedH;
  const runnerH = 0.15 * S;
  const drawerW = apronW - 0.105 * S;
  const drawerH = apronH - 0.088 * S;
  const drawerD = apronD * 0.64;
  const drawerStroke = 0.22 * S;
  const gantryX = tableW * 0.5 - 0.042 * S;
  const gantryTopY = bedTopY + 0.56 * S;

  const L = strictLayout({
    S, rStone, rBed, rEye, plinthH, plinthW, plinthD,
    tableW, tableD, legW, legH, shelfY,
    apronH, apronW, apronD, apronCenterY,
    topH, topW, topD, topY, topSurfaceY,
    bedH, bedBaseY, bedTopY, runnerH,
    drawerW, drawerH, drawerD, drawerStroke,
    gantryX, gantryTopY,
    smooth: roleProfile.smoothness || 2.45
  });

  const matStone = makeMat('mat_mill_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matRunner = makeMat('mat_mill_runner', 'stone_mineral', {
    color: pal.runner, roughness: 0.86, metalness: 0.02, aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matWood = makeMat('mat_mill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_mill_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.70, metalness: 0.03
  });
  const matIron = makeMat('mat_mill_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_mill_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBurlap = makeMat('mat_mill_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matFlour = makeMat('mat_mill_flour', 'primary_surface', {
    color: pal.flour, roughness: 0.92, metalness: 0.0
  });
  const matGrain = makeMat('mat_mill_grain', 'secondary_trim', {
    color: pal.grain, roughness: 0.82, metalness: 0.02
  });
  const matGlass = makeMat('mat_mill_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, transparentLayer: 'outer'
  });
  const matFlame = makeMat('mat_mill_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.village_granite;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
    if (matByName.mat_mill_runner) matByName.mat_mill_runner.color.set(p.runner);
    if (matByName.mat_mill_wood) matByName.mat_mill_wood.color.set(p.wood);
    if (matByName.mat_mill_wood_dark) matByName.mat_mill_wood_dark.color.set(p.woodDark);
    if (matByName.mat_mill_iron) matByName.mat_mill_iron.color.set(p.iron);
    if (matByName.mat_mill_brass) matByName.mat_mill_brass.color.set(p.brass);
    if (matByName.mat_mill_burlap) matByName.mat_mill_burlap.color.set(p.burlap);
    if (matByName.mat_mill_flour) matByName.mat_mill_flour.color.set(p.flour);
    if (matByName.mat_mill_grain) matByName.mat_mill_grain.color.set(p.grain);
    if (matByName.mat_mill_flame) {
      matByName.mat_mill_flame.color.set(fHex);
      setDayEmissive(matByName.mat_mill_flame, fHex, 0.25);
      setNightEmissive(matByName.mat_mill_flame, fHex, 1.85);
    }
  });

  const baseGroup = animGroup;

  // 1. Flagstone Plinth & Timber Trestle Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth, 0.96));
  const plinth = markNamedPart(makeMesh('mill_stone_plinth', plinthGeo, matStone));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  baseGroup.add(plinth);
  plinthGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, L.legW, 0.016 * S, 2, L.smooth, 0.93));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.022 * S, 0.044 * S, L.legW + 0.022 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * (L.tableW * 0.5 - L.legW * 0.58);
      const lz = sz * (L.tableD * 0.5 - L.legW * 0.58);
      const leg = makeMesh(`mill_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matWood);
      leg.position.set(lx, L.plinthH + L.legH * 0.5 - 0.012 * S, lz);
      baseGroup.add(leg);

      const shoe = makeMesh(`mill_leg_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(lx, L.plinthH + 0.016 * S, lz);
      baseGroup.add(shoe);
    }
  }
  legGeo.dispose();
  shoeGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - L.legW * 0.9, 0.042 * S, L.tableD - L.legW * 0.9, 0.012 * S, 2, L.smooth));
  const lowerShelf = markNamedPart(makeMesh('mill_lower_shelf', shelfGeo, matWoodDark));
  lowerShelf.position.set(0, L.shelfY, 0);
  baseGroup.add(lowerShelf);
  shelfGeo.dispose();

  // Rear diagonal cross-bracing for back-3/4 visual richness
  const rearZ = -(L.tableD * 0.5 - L.legW * 0.58);
  const legSpanX = L.tableW * 0.5 - L.legW * 0.58;
  baseGroup.add(makeStrutBetween('mill_rear_brace_1', [-legSpanX, L.shelfY + 0.01 * S, rearZ], [legSpanX, L.apronCenterY - 0.04 * S, rearZ], 0.022 * S, matWoodDark, { embed: 0.02 * S }));
  baseGroup.add(makeStrutBetween('mill_rear_brace_2', [legSpanX, L.shelfY + 0.01 * S, rearZ], [-legSpanX, L.apronCenterY - 0.04 * S, rearZ], 0.022 * S, matWoodDark, { embed: 0.02 * S }));

  // Hollow apron housing for front sliding flour catch drawer
  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.042 * S, L.apronD * 0.72, 0.012 * S, { face: '+z' });
  const apronMesh = markNamedPart(makeMesh('mill_apron_cabinet', apronGeo, matWood));
  apronMesh.position.set(0, L.apronCenterY, 0);
  baseGroup.add(apronMesh);
  apronGeo.dispose();

  // Back guild plaque decal on rear apron face
  const matGuildPlaque = makeCanvasDecal('mat_mill_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D18A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRIST MILL', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EST. IV · STONE', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.14 });
  mountSurfaceDecal('mill_rear_plaque', apronMesh, matGuildPlaque, [0.34 * S, 0.14 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: baseGroup
  });

  // Heavy butcher-block timber tabletop + iron corner brackets & brass rivets
  const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topH, L.topD, 0.018 * S, 2, L.smooth, 1.03));
  const tabletop = markNamedPart(makeMesh('mill_tabletop', topGeo, matWood));
  tabletop.position.set(0, L.topY, 0);
  baseGroup.add(tabletop);
  topGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.topH + 0.012 * S, 0.085 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.topW * 0.5 - 0.032 * S);
      const bz = sz * (L.topD * 0.5 - 0.032 * S);
      const brk = makeMesh(`mill_top_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(bx, L.topY, bz);
      baseGroup.add(brk);

      const riv = makeMesh(`mill_top_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(bx + sx * 0.012 * S, L.topSurfaceY + 0.008 * S, bz + sz * 0.012 * S);
      baseGroup.add(riv);
    }
  }
  cornerBracketGeo.dispose();

  // 2. Sliding Front Flour Catch Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_flour_pivot', baseGroup, [0, L.apronCenterY, L.apronD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: drawerOpen
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, drawerOpen * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('mill_flour_drawer_box', drawerBoxGeo, matWoodDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.036 * S, L.drawerH + 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const drawerFace = makeMesh('mill_flour_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.014 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14, Math.PI);
  const drawerPull = makeMesh('mill_drawer_pull', pullGeo, matBrass);
  drawerPull.rotation.set(Math.PI * 0.5, 0, 0);
  drawerPull.position.set(0, 0, 0.026 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const drawerFlourGeo = makeSmoothBlob(L.drawerW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.12, scaleY: 0.36, scaleZ: 0.76, seed: 11
  });
  const drawerFlour = makeMesh('mill_drawer_flour_mound', drawerFlourGeo, matFlour);
  drawerFlour.position.set(0, 0.012 * S, -L.drawerD * 0.45);
  drawerOffset.add(drawerFlour);
  drawerFlourGeo.dispose();

  // 3. Stationary Lower Bedstone, Iron Hoop & Front Flour Spout
  const bedProfile = [
    [0, 0],
    [L.rBed * 0.96, 0],
    [L.rBed, 0.025 * S],
    [L.rBed, L.bedH - 0.018 * S],
    [L.rBed * 0.96, L.bedH],
    [L.rStone * 1.03, L.bedH],
    [L.rStone * 1.01, L.bedH - 0.028 * S],
    [0, L.bedH - 0.028 * S]
  ];
  const bedGeo = bakeConvexEdgeHighlight(makeLatheProfile(bedProfile, 24, null, 28));
  const bedMesh = markNamedPart(makeMesh('mill_lower_bedstone', bedGeo, matStone));
  bedMesh.position.set(0, L.bedBaseY, 0);
  baseGroup.add(bedMesh);
  bedGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rBed + 0.008 * S, 0.016 * S, 8, 28);
  hoopGeo.rotateX(Math.PI * 0.5);
  const bedHoop = markNamedPart(makeMesh('mill_bedstone_hoop', hoopGeo, matIron));
  bedHoop.position.set(0, L.bedBaseY + L.bedH * 0.50, 0);
  baseGroup.add(bedHoop);
  hoopGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.046 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`mill_hoop_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(sx * (L.rBed + 0.018 * S), L.bedBaseY + L.bedH * 0.50, 0);
    baseGroup.add(lug);

    const lugRiv = makeMesh(`mill_hoop_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    lugRiv.position.set(sx * (L.rBed + 0.040 * S), L.bedBaseY + L.bedH * 0.50, 0);
    baseGroup.add(lugRiv);
  }
  lugGeo.dispose();

  // Carved stone flour spout protruding at +Z over the sliding drawer
  const spoutPts = [
    [-0.082 * S, 0.055 * S], [-0.056 * S, 0.055 * S], [-0.048 * S, 0.018 * S],
    [0.048 * S, 0.018 * S], [0.056 * S, 0.055 * S], [0.082 * S, 0.055 * S],
    [0.068 * S, -0.025 * S], [-0.068 * S, -0.025 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.19 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const spoutMesh = markNamedPart(makeMesh('mill_flour_spout', spoutGeo, matStone));
  spoutMesh.position.set(0, L.bedTopY - 0.048 * S, L.rBed + 0.055 * S);
  spoutMesh.rotation.x = 0.14;
  baseGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutFlourGeo = makeSmoothBlob(0.048 * S, {
    wSeg: 10, hSeg: 7, amp: 0.08, freq: 3.0, scaleX: 0.92, scaleY: 0.42, scaleZ: 1.55, seed: 19
  });
  const spoutFlour = makeMesh('mill_spout_flour_stream', spoutFlourGeo, matFlour);
  spoutFlour.position.set(0, L.bedTopY - 0.032 * S, L.rBed + 0.072 * S);
  spoutFlour.rotation.x = 0.14;
  baseGroup.add(spoutFlour);
  spoutFlourGeo.dispose();

  // 4. Rotary Upper Runner Stone & Wooden Crank Handle (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', baseGroup, [0, L.bedTopY - 0.024 * S, 0], {
    role: 'grinder_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const runnerProfile = [
    [0, -0.006 * S],
    [L.rStone * 0.98, -0.006 * S],
    [L.rStone, 0.016 * S],
    [L.rStone, L.runnerH - 0.022 * S],
    [L.rStone * 0.94, L.runnerH],
    [L.rEye * 1.45, L.runnerH],
    [L.rEye, L.runnerH - 0.042 * S],
    [L.rEye * 0.78, 0.052 * S],
    [0, 0.052 * S]
  ];
  const runnerGeo = bakeConvexEdgeHighlight(makeLatheProfile(runnerProfile, 24, null, 28));
  const runnerMesh = markNamedPart(makeMesh('mill_upper_runner_stone', runnerGeo, matRunner));
  leverPivot.add(runnerMesh);
  runnerGeo.dispose();

  // Circular engraved millstone furrow decal on top face for top-down clarity
  const matFurrowDecal = makeCanvasDecal('mat_mill_furrows', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 46, 54, 0.55)';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.34, cy + Math.sin(a) * rad * 0.34);
      ctx2d.lineTo(cx + Math.cos(a + 0.32) * rad * 0.92, cy + Math.sin(a + 0.32) * rad * 0.92);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(247, 241, 227, 0.42)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.88, metalness: 0.0 });
  mountSurfaceDecal('mill_runner_furrows', runnerMesh, matFurrowDecal, [L.rStone * 1.78, L.rStone * 1.78], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: leverPivot
  });

  // Iron center spindle rynd inside grain eye + perimeter iron collar + 6 radial flutes
  const ryndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rEye * 1.55, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rynd = makeMesh('mill_center_rynd', ryndGeo, matIron);
  rynd.position.set(0, 0.064 * S, 0);
  leverPivot.add(rynd);
  ryndGeo.dispose();

  const runnerBandGeo = new THREE.TorusGeometry(L.rStone + 0.005 * S, 0.012 * S, 8, 24);
  runnerBandGeo.rotateX(Math.PI * 0.5);
  const runnerBand = makeMesh('mill_runner_iron_band', runnerBandGeo, matIron);
  runnerBand.position.set(0, L.runnerH * 0.48, 0);
  leverPivot.add(runnerBand);
  runnerBandGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.runnerH * 0.72, 0.036 * S, 0.007 * S, 1, 2.6));
  for (let fi = 0; fi < 6; fi++) {
    const ang = (fi / 6) * Math.PI * 2;
    const flute = makeMesh(`mill_runner_flute_${fi + 1}`, fluteGeo, matRunner);
    flute.position.set(Math.cos(ang) * (L.rStone - 0.004 * S), L.runnerH * 0.50, Math.sin(ang) * (L.rStone - 0.004 * S));
    flute.rotation.y = -ang;
    leverPivot.add(flute);
  }
  fluteGeo.dispose();

  // Sculpted wooden turning handle (mounted at outer radius, clears gantry & hopper)
  const handleX = L.rStone * 0.72;
  const ferruleGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.038 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 12);
  const handleFerrule = makeMesh('mill_handle_ferrule', ferruleGeo, matIron);
  handleFerrule.position.set(handleX, L.runnerH - 0.008 * S, 0);
  handleFerrule.rotation.z = -0.10;
  leverPivot.add(handleFerrule);
  ferruleGeo.dispose();

  const handleProfile = [
    [0, 0],
    [0.020 * S, 0],
    [0.018 * S, 0.045 * S],
    [0.028 * S, 0.115 * S],
    [0.026 * S, 0.175 * S],
    [0.017 * S, 0.205 * S],
    [0.025 * S, 0.222 * S],
    [0, 0.232 * S]
  ];
  const handleGeo = makeLatheProfile(handleProfile, 14);
  const handleMesh = markNamedPart(makeMesh('mill_turning_handle', handleGeo, matWoodDark));
  handleMesh.position.set(handleX, L.runnerH + 0.024 * S, 0);
  handleMesh.rotation.z = -0.10;
  leverPivot.add(handleMesh);
  handleGeo.dispose();

  const handleCap = makeMesh('mill_handle_brass_cap', rivetGeo, matBrass);
  handleCap.position.set(handleX + Math.sin(0.10) * 0.232 * S, L.runnerH + 0.024 * S + Math.cos(0.10) * 0.232 * S, 0);
  leverPivot.add(handleCap);

  // 5. Optional Overhead Timber Gantry & Pyramidal Grain Hopper
  let hopperTopY = L.bedTopY + L.runnerH;
  if (hasGrainHopper) {
    const postH = L.gantryTopY - L.topSurfaceY + 0.02 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, postH, 0.064 * S, 0.010 * S, 2, L.smooth));
    const postFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.036 * S, 0.088 * S, 0.008 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const px = sx * L.gantryX;
      const post = markNamedPart(makeMesh(`mill_gantry_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matWood));
      post.position.set(px, L.topSurfaceY + postH * 0.5 - 0.012 * S, 0);
      baseGroup.add(post);

      const pFoot = makeMesh(`mill_gantry_foot_${sx > 0 ? 'l' : 'r'}`, postFootGeo, matIron);
      pFoot.position.set(px, L.topSurfaceY + 0.014 * S, 0);
      baseGroup.add(pFoot);

      // Diagonal timber knee braces under top beam
      baseGroup.add(makeStrutBetween(
        `mill_gantry_brace_${sx > 0 ? 'l' : 'r'}`,
        [px, L.gantryTopY - 0.14 * S, 0],
        [px - sx * 0.13 * S, L.gantryTopY - 0.02 * S, 0],
        0.018 * S, matWoodDark, { embed: 0.018 * S }
      ));
    }
    postGeo.dispose();
    postFootGeo.dispose();

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryX * 2 + 0.14 * S, 0.062 * S, 0.082 * S, 0.012 * S, 2, L.smooth));
    const beam = markNamedPart(makeMesh('mill_gantry_beam', beamGeo, matWood));
    beam.position.set(0, L.gantryTopY, 0);
    baseGroup.add(beam);
    beamGeo.dispose();

    // Flared wooden grain hopper seated on the gantry beam, strictly above handle sweep
    const hopperH = 0.24 * S;
    const hopperBaseY = L.gantryTopY - 0.025 * S;
    const hopperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, hopperH, 0.24 * S, 0.016 * S, 2, 2.35, 1.52));
    const hopperMesh = markNamedPart(makeMesh('mill_grain_hopper', hopperGeo, matWood));
    hopperMesh.position.set(0, hopperBaseY + hopperH * 0.5, 0);
    baseGroup.add(hopperMesh);
    hopperGeo.dispose();

    const hopperRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.39 * S, 0.032 * S, 0.39 * S, 0.010 * S, 2, 2.5));
    const hopperRim = makeMesh('mill_hopper_rim', hopperRimGeo, matWoodDark);
    hopperRim.position.set(0, hopperBaseY + hopperH + 0.008 * S, 0);
    baseGroup.add(hopperRim);
    hopperRimGeo.dispose();

    const grainMoundGeo = makeSmoothBlob(0.155 * S, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 23
    });
    const grainMound = markNamedPart(makeMesh('mill_hopper_grain_pile', grainMoundGeo, matGrain));
    grainMound.position.set(0, hopperBaseY + hopperH + 0.012 * S, 0);
    baseGroup.add(grainMound);
    grainMoundGeo.dispose();

    // Narrow tapered wooden feed funnel dropping cleanly to stone eye (inside handle orbit)
    const funnelProfile = [
      [0, 0],
      [0.038 * S, 0],
      [0.044 * S, 0.055 * S],
      [0.072 * S, 0.24 * S],
      [0.095 * S, 0.34 * S],
      [0, 0.34 * S]
    ];
    const funnelGeo = makeLatheProfile(funnelProfile, 12);
    const funnelMesh = markNamedPart(makeMesh('mill_grain_feed_chute', funnelGeo, matWoodDark));
    funnelMesh.position.set(0, L.bedTopY + L.runnerH + 0.015 * S, 0);
    baseGroup.add(funnelMesh);
    funnelGeo.dispose();

    hopperTopY = hopperBaseY + hopperH + 0.075 * S;
  }

  // 6. Hero Asymmetric Accents: Burlap Flour Sack, Grain Bucket & Hanging Brass Oil Lantern
  const sackX = -L.tableW * 0.23;
  const sackZ = 0.04 * S;
  const sackBodyGeo = makeSmoothBlob(0.135 * S, {
    wSeg: 12, hSeg: 9, amp: 0.06, freq: 2.6, scaleX: 0.96, scaleY: 1.14, scaleZ: 0.88, seed: 31
  });
  const sackBody = markNamedPart(makeMesh('mill_flour_sack', sackBodyGeo, matBurlap));
  sackBody.position.set(sackX, L.shelfY + 0.135 * S, sackZ);
  sackBody.rotation.set((rand() - 0.5) * 0.06, 0.28, (rand() - 0.5) * 0.08);
  baseGroup.add(sackBody);
  sackBodyGeo.dispose();

  const sackTieGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
  sackTieGeo.rotateX(Math.PI * 0.5);
  const sackTie = makeMesh('mill_sack_rope_tie', sackTieGeo, matWoodDark);
  sackTie.position.set(sackX, L.shelfY + 0.265 * S, sackZ);
  baseGroup.add(sackTie);
  sackTieGeo.dispose();

  const sackNeckGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.072 * S, 0.052 * S], [0.058 * S, 0.056 * S], [0, 0.022 * S]], 12);
  const sackNeck = makeMesh('mill_sack_neck', sackNeckGeo, matBurlap);
  sackNeck.position.set(sackX, L.shelfY + 0.262 * S, sackZ);
  baseGroup.add(sackNeck);
  sackNeckGeo.dispose();

  // Grain bucket on opposite side of lower shelf
  const bucketX = L.tableW * 0.24;
  const bucketZ = -0.02 * S;
  const bucketProfile = [
    [0, 0], [0.088 * S, 0], [0.108 * S, 0.165 * S], [0.094 * S, 0.165 * S], [0.078 * S, 0.022 * S], [0, 0.022 * S]
  ];
  const bucketGeo = makeLatheProfile(bucketProfile, 14);
  const bucket = markNamedPart(makeMesh('mill_grain_bucket', bucketGeo, matWood));
  bucket.position.set(bucketX, L.shelfY + 0.018 * S, bucketZ);
  baseGroup.add(bucket);
  bucketGeo.dispose();

  const bucketGrainGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 7, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 37 });
  const bucketGrain = makeMesh('mill_bucket_grain', bucketGrainGeo, matGrain);
  bucketGrain.position.set(bucketX, L.shelfY + 0.162 * S, bucketZ);
  baseGroup.add(bucketGrain);
  bucketGrainGeo.dispose();

  // Asymmetric brass oil lantern at rear-right tabletop corner (strictly outside stone sweep)
  const lantX = L.topW * 0.5 - 0.095 * S;
  const lantZ = -(L.topD * 0.5 - 0.095 * S);
  const lantBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.074 * S, 0.024 * S], [0.056 * S, 0.058 * S], [0, 0.058 * S]
  ], 14);
  const lantBase = markNamedPart(makeMesh('mill_lantern_base', lantBaseGeo, matBrass));
  lantBase.position.set(lantX, L.topSurfaceY - 0.004 * S, lantZ);
  baseGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.052 * S, 0.055 * S], [0.042 * S, 0.115 * S], [0, 0.115 * S]
  ], 14);
  const lantGlass = makeMesh('mill_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, L.topSurfaceY + 0.052 * S, lantZ);
  baseGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.048 * S, 0.024 * S], [0.022 * S, 0.046 * S], [0, 0.052 * S]
  ], 12);
  const lantCap = makeMesh('mill_lantern_cap', lantCapGeo, matBrass);
  lantCap.position.set(lantX, L.topSurfaceY + 0.162 * S, lantZ);
  baseGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantFlameGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.036 * S], [0, 0.054 * S]], 10);
  const lantFlame = markNamedPart(makeMesh('mill_lantern_flame', lantFlameGeo, matFlame, false));
  lantFlame.position.set(lantX, L.topSurfaceY + 0.064 * S, lantZ);
  baseGroup.add(lantFlame);
  lantFlameGeo.dispose();

  const lantRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 12);
  const lantRing = makeMesh('mill_lantern_ring', lantRingGeo, matBrass);
  lantRing.position.set(lantX, L.topSurfaceY + 0.226 * S, lantZ);
  baseGroup.add(lantRing);
  lantRingGeo.dispose();

  rivetGeo.dispose();

  // 7. Standard Sockets & Colliders
  addSocket('top_stack', baseGroup, [0, hopperTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', baseGroup, [0, L.shelfY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider([plinth, tabletop, apronMesh], { name: 'col_mill_trestle', type: 'box', parentNode: baseGroup, layer: 'prop' });
  addAutoCollider([bedMesh, runnerMesh], { name: 'col_mill_stones', type: 'capsule', axis: 'y', parentNode: baseGroup, layer: 'prop' });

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