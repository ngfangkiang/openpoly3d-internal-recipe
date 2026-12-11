// Asset: dungeon_potion_shelf | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_potion_shelf',
  name: 'Dungeon Potion Shelf',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'alchemy', 'potion', 'shelf', 'cabinet', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding lower apothecary drawer for scrolls, herbs, or secret keys',
    slot_1: 'Left focal shelf alcove for placing custom potions or relics',
    slot_2: 'Center focal shelf alcove for grimoires or rare flasks',
    slot_3: 'Right focal shelf alcove for small alchemy props',
    top_stack: 'Top cornice center for stacking candles, skulls, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alchemist_oak',
      options: ['alchemist_oak', 'crypt_ironwood', 'arcane_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shelfWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.14,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasAlchemistProps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Alchemist Oak Shelf',
      values: { colorway: 'alchemist_oak', accentColor: '', shelfWidth: 1.14, tierCount: 3, hasAlchemistProps: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Empty Crypt Rack',
      values: { colorway: 'crypt_ironwood', accentColor: '', shelfWidth: 0.90, tierCount: 2, hasAlchemistProps: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Apothecary Tower',
      values: { colorway: 'arcane_ebony', accentColor: '', shelfWidth: 1.40, tierCount: 4, hasAlchemistProps: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Arcane Cabinet',
      values: { colorway: 'arcane_ebony', accentColor: '#00E5FF', shelfWidth: 1.18, tierCount: 3, hasAlchemistProps: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Low Elixir Bench',
      values: { colorway: 'alchemist_oak', accentColor: '#FF9E2C', shelfWidth: 1.32, tierCount: 2, hasAlchemistProps: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'alchemist_brewing_cauldron',
    'dungeon_alchemy_table',
    'wall_mounted_potion_rack',
    'glowing_elixir_bottle_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alchemist_oak', 'crypt_ironwood', 'arcane_ebony'], 'alchemist_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelfWidth = clamp(options.shelfWidth, 0.90, 1.40, 1.14);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasAlchemistProps = options.hasAlchemistProps !== undefined ? Boolean(options.hasAlchemistProps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, shelfWidth, tierCount, hasAlchemistProps, openAmount, nightMode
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
    alchemist_oak:  { wood: '#8D5E38', woodDark: '#633E22', iron: '#3A414A', brass: '#D4A24C', red: '#E63956', accent: '#00E5FF', amber: '#FF9E2C', stone: '#767E8A' },
    crypt_ironwood: { wood: '#5B493B', woodDark: '#3E3128', iron: '#2F3540', brass: '#A9B2BE', red: '#C93B4B', accent: '#3FB950', amber: '#E6B84C', stone: '#68707A' },
    arcane_ebony:   { wood: '#46384C', woodDark: '#2E2334', iron: '#2D3240', brass: '#E2B44F', red: '#FF3B6B', accent: '#00E5FF', amber: '#B266FF', stone: '#5E6474' }
  };
  const pal = PALETTES[colorway] || PALETTES.alchemist_oak;
  const accentHex = resolveHex(accentColor, pal.accent);

  const W = shelfWidth;
  const D = 0.44;
  const footH = 0.075;
  const cabinetH = 0.38;
  const shelfThick = 0.042;
  const tierH = 0.35;
  const postW = 0.068;
  const crownH = 0.072;
  const crestH = 0.16;
  const backThick = 0.026;
  const cabinetTopY = footH + cabinetH;
  const rackH = tierCount * tierH;
  const topCorniceY = cabinetTopY + rackH;
  const innerW = W - postW * 2.15;
  const drawerW = W - 0.125;
  const drawerH = cabinetH - 0.115;
  const drawerD = D - 0.095;
  const drawerTravel = drawerD * 0.68;
  const drawerCenterY = footH + cabinetH * 0.5;
  const L = strictLayout({
    W, D, footH, cabinetH, shelfThick, tierH, tierCount, postW,
    crownH, crestH, backThick, cabinetTopY, rackH, topCorniceY,
    innerW, drawerW, drawerH, drawerD, drawerTravel, drawerCenterY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92 });
  const matStone = makeMat('mat_stone_mortar', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matCork = makeMat('mat_potion_cork', 'secondary_trim', { color: '#C29B6C', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork' });
  const matParchment = makeMat('mat_scroll_parchment', 'cloth_accent', { color: '#E8D8B8', roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth' });
  const matBookCover = makeMat('mat_grimoire_cover', 'cloth_accent', { color: '#6E2B38', roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather' });
  const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matPotionRed = makeMat('mat_potion_red', 'emissive_core', {
    color: pal.red, roughness: 0.14, metalness: 0.10,
    emissive: pal.red, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: pal.red, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.red, nightEmissiveIntensity: 1.25
  });
  const matPotionAccent = makeMat('mat_potion_accent', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPotionAmber = makeMat('mat_potion_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.14, metalness: 0.10,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.15
  });
  const matCandleWax = makeMat('mat_candle_wax', 'primary_surface', { color: '#F5EBD6', roughness: 0.56, metalness: 0.0 });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: '#FFB84D', roughness: 0.15, metalness: 0.0,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alchemist_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
    if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
    if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
    if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
    if (matByName.mat_stone_mortar) matByName.mat_stone_mortar.color.set(p.stone);
    if (matByName.mat_potion_red) {
      matByName.mat_potion_red.color.set(p.red);
      setDayEmissive(matByName.mat_potion_red, p.red, 0.16);
      setNightEmissive(matByName.mat_potion_red, p.red, 1.25);
    }
    if (matByName.mat_potion_accent) {
      matByName.mat_potion_accent.color.set(aHex);
      setDayEmissive(matByName.mat_potion_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_potion_accent, aHex, 1.45);
    }
    if (matByName.mat_potion_amber) {
      matByName.mat_potion_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_potion_amber, p.amber, 0.14);
      setNightEmissive(matByName.mat_potion_amber, p.amber, 1.15);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, '#FF9E2C', 0.45);
      setNightEmissive(matByName.mat_candle_flame, '#FF9E2C', 1.85);
    }
  });

  // 1. Lower Cabinet Base (True Hollow Front Bay for Sliding Apothecary Drawer)
  const cabGeo = makeRecessedPanel(L.W, L.cabinetH, L.D, 0.052, L.D * 0.80, 0.014, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_base_shell', cabGeo, matWoodDark));
  cabMesh.position.set(0, L.drawerCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabTopSlabGeo = makeRoundedBox(L.W + 0.036, L.shelfThick, L.D + 0.028, 0.012, 2, smoothVal);
  const cabTopSlab = markNamedPart(makeMesh('cabinet_counter_slab', cabTopSlabGeo, matWood));
  cabTopSlab.position.set(0, L.cabinetTopY + L.shelfThick * 0.5, 0);
  animGroup.add(cabTopSlab);
  cabTopSlabGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH + 0.012, 0.115, 0.014, 1, 2.8, 0.88));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.088, 0.052, 0.008, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`shelf_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.W * 0.5 - 0.062), L.footH * 0.5, sz * (L.D * 0.5 - 0.062));
      animGroup.add(foot);

      const bracket = makeMesh(`cab_bracket_${tag}`, cornerBracketGeo, matIron);
      bracket.position.set(sx * (L.W * 0.5 - 0.014), L.footH + 0.048, sz * (L.D * 0.5 - 0.014));
      animGroup.add(bracket);

      const rivet = makeMesh(`cab_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.W * 0.5 - 0.014), L.footH + 0.048, sz * (L.D * 0.5 + 0.012));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  // 2. Interactive Sliding Apothecary Drawer (Zeroed Prismatic Pivot + Offset)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.drawerCenterY, 0.025], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerTravel] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerTravel]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.028, L.drawerH * 0.78, 0.008, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('apothecary_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = makeRoundedBox(L.drawerW + 0.024, L.drawerH + 0.022, 0.032, 0.009, 2, smoothVal);
  const drawerFront = markNamedPart(makeMesh('apothecary_drawer_front', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.012);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075, 0.028], [0.075, 0.028], [0.058, -0.028], [-0.058, -0.028]],
    0.016, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const handlePlate = makeMesh('drawer_handle_plate', handlePlateGeo, matBrass);
  handlePlate.position.set(0, 0, L.drawerD * 0.5 + 0.030);
  drawerOffset.add(handlePlate);
  handlePlateGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.034, 0.0085, 8, 14), matIron);
  pullRing.position.set(0, -0.016, L.drawerD * 0.5 + 0.044);
  pullRing.rotation.x = 0.25;
  drawerOffset.add(pullRing);

  const matDrawerLabel = makeCanvasDecal('mat_drawer_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ELIXIRS', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('drawer_label_plaque', drawerFront, matDrawerLabel, [0.22, 0.068], {
    face: '+z',
    offsetUV: [0, 0.065],
    surfaceOffset: 0.0045,
    parent: drawerOffset
  });

  if (hasAlchemistProps) {
    const scrollGeo = makeLatheProfile(
      [[0, -0.14], [0.024, -0.14], [0.026, -0.09], [0.023, 0.0], [0.026, 0.09], [0.024, 0.14], [0, 0.14]],
      lodSeg(10, 8)
    );
    const ribbonGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.022, lodSeg(10, 8));
    for (const [si, sx, sz, ry] of [[1, -0.18, 0.02, 0.14], [2, 0.12, -0.03, -0.22]]) {
      const sc = makeMesh(`drawer_scroll_${si}`, scrollGeo, matParchment);
      sc.rotation.set(0, ry, Math.PI * 0.5);
      sc.position.set(sx, -L.drawerH * 0.22, sz);
      drawerOffset.add(sc);

      const rb = makeMesh(`drawer_scroll_band_${si}`, ribbonGeo, matBookCover);
      rb.rotation.set(0, ry, Math.PI * 0.5);
      rb.position.set(sx, -L.drawerH * 0.22, sz);
      drawerOffset.add(rb);
    }
    scrollGeo.dispose();
    ribbonGeo.dispose();
  }

  // 3. Upper Timber Uprights, Backboard, Rear Iron X-Bracing & Open Shelf Tiers
  const postGeo = makeRoundedBox(L.postW, L.rackH + 0.03, L.postW, 0.012, 2, smoothVal);
  const postX = L.W * 0.5 - L.postW * 0.5 - 0.012;
  const postZ = L.D * 0.5 - L.postW * 0.5 - 0.012;
  const postCenterY = L.cabinetTopY + L.rackH * 0.5 + 0.01;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`shelf_post_${tag}`, postGeo, matWoodDark);
      post.position.set(sx * postX, postCenterY, sz * postZ);
      animGroup.add(post);
    }
    // Side horizontal & diagonal rails
    const sideRailY = L.cabinetTopY + L.rackH * 0.5;
    makeStrutBetween(
      `side_brace_${sx > 0 ? 'l' : 'r'}_a`,
      [sx * postX, L.cabinetTopY + 0.04, -postZ],
      [sx * postX, L.topCorniceY - 0.04, postZ],
      0.016, matIron, { embed: 0.015, parent: animGroup }
    );
    const sideBarGeo = makeRoundedBox(0.026, 0.036, L.D - L.postW * 1.8, 0.006, 1, 2.6);
    const sideBar = makeMesh(`side_rail_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matWood);
    sideBar.position.set(sx * postX, sideRailY, 0);
    animGroup.add(sideBar);
    sideBarGeo.dispose();
  }
  postGeo.dispose();

  // Backboard inset inside rear posts + Rear Iron X-Straps (4-view polish for back_34)
  const backGeo = makeRoundedBox(L.W - L.postW * 1.4, L.rackH + 0.02, L.backThick, 0.008, 1, 2.6);
  const backMesh = markNamedPart(makeMesh('shelf_backboard', backGeo, matWoodDark));
  backMesh.position.set(0, postCenterY, -L.D * 0.5 + L.backThick * 0.5 + 0.016);
  animGroup.add(backMesh);
  backGeo.dispose();

  const backOuterZ = -L.D * 0.5 + 0.008;
  makeStrutBetween(
    'back_iron_strap_a',
    [-postX, L.cabinetTopY + 0.04, backOuterZ],
    [postX, L.topCorniceY - 0.04, backOuterZ],
    0.014, matIron, { embed: 0.014, parent: animGroup }
  );
  makeStrutBetween(
    'back_iron_strap_b',
    [postX, L.cabinetTopY + 0.04, backOuterZ - 0.010],
    [-postX, L.topCorniceY - 0.04, backOuterZ - 0.010],
    0.014, matIron, { embed: 0.014, parent: animGroup }
  );

  // Shelf Planks, Front Iron Trim Strips & Corbels
  const plankGeo = makeRoundedBox(L.W - L.postW * 0.5, L.shelfThick, L.D - 0.04, 0.010, 2, smoothVal);
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.03, 0.020, 0.014, 0.004, 1, 3.0));
  const corbelGeo = makeBeveledExtrude(
    [[0, 0], [0.068, 0], [0.068, -0.022], [0.022, -0.075], [0, -0.075]],
    0.032, 0.005, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  );

  const shelfTopYs = [L.cabinetTopY + L.shelfThick];
  for (let t = 1; t < L.tierCount; t++) {
    const sy = L.cabinetTopY + t * L.tierH;
    const plank = markNamedPart(makeMesh(`shelf_plank_${t}`, plankGeo, matWood));
    plank.position.set(0, sy + L.shelfThick * 0.5, 0.006);
    animGroup.add(plank);
    shelfTopYs.push(sy + L.shelfThick);

    const trim = makeMesh(`shelf_trim_${t}`, trimStripGeo, matIron);
    trim.position.set(0, sy + L.shelfThick * 0.5, (L.D - 0.04) * 0.5 + 0.008);
    animGroup.add(trim);

    for (const sx of [-1, 1]) {
      const corb = makeMesh(`shelf_corbel_${t}_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matWoodDark);
      corb.position.set(sx * (postX - L.postW * 0.35), sy, postZ - 0.02);
      if (sx > 0) corb.rotation.y = Math.PI;
      animGroup.add(corb);

      const rv = makeMesh(`shelf_rivet_${t}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.innerW * 0.42), sy + L.shelfThick * 0.5, (L.D - 0.04) * 0.5 + 0.016);
      animGroup.add(rv);
    }
  }
  plankGeo.dispose();
  trimStripGeo.dispose();
  corbelGeo.dispose();
  rivetGeo.dispose();

  // 4. Crowning Gothic Cornice, Crest Medallion & Finials
  const corniceGeo = makeRoundedBox(L.W + 0.075, L.crownH, L.D + 0.06, 0.016, 2, smoothVal, 1.04);
  const corniceMesh = markNamedPart(makeMesh('shelf_top_cornice', corniceGeo, matWood));
  corniceMesh.position.set(0, L.topCorniceY + L.crownH * 0.5, 0.006);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const corniceTopY = L.topCorniceY + L.crownH;
  const crestPts = [
    [-L.W * 0.34, 0], [L.W * 0.34, 0],
    [L.W * 0.25, L.crestH * 0.62], [L.W * 0.11, L.crestH * 0.90],
    [0, L.crestH],
    [-L.W * 0.11, L.crestH * 0.90], [-L.W * 0.25, L.crestH * 0.62]
  ];
  const crestGeo = makeBeveledExtrude(crestPts, 0.048, 0.010, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 });
  const crestMesh = markNamedPart(makeMesh('shelf_gothic_crest', crestGeo, matWoodDark));
  crestMesh.position.set(0, corniceTopY - 0.008, -0.02);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.052, 0.056, 0.022, lodSeg(14, 10)));
  const medallion = makeMesh('crest_brass_medallion', medallionGeo, matBrass);
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, corniceTopY + L.crestH * 0.48, 0.016);
  animGroup.add(medallion);
  medallionGeo.dispose();

  const matCrestGlyph = makeCanvasDecal('mat_alchemy_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.78, h * 0.70);
    ctx2d.lineTo(w * 0.22, h * 0.70);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20, nightEmissive: accentHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
  mountSurfaceDecal('crest_alchemy_rune', medallion, matCrestGlyph, [0.088, 0.088], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const finialGeo = makeLatheProfile(
    [[0, 0], [0.032, 0], [0.036, 0.018], [0.022, 0.038], [0.034, 0.068], [0.026, 0.095], [0, 0.115]],
    lodSeg(10, 8)
  );
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`cornice_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.W * 0.5 - 0.01), corniceTopY - 0.006, 0.01);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // 5. Stylized Potion Bottles, Mortar & Pestle, Grimoire & Top Candle
  if (hasAlchemistProps) {
    const rSeg = lodSeg(12, 8);
    const roundFlaskGeo = makeLatheProfile(
      [[0, 0], [0.044, 0], [0.066, 0.038], [0.068, 0.082], [0.050, 0.122], [0.022, 0.145], [0.022, 0.185], [0.030, 0.195], [0.024, 0.205], [0, 0.205]],
      rSeg
    );
    const roundLiqGeo = makeLatheProfile(
      [[0, 0.008], [0.038, 0.008], [0.057, 0.040], [0.058, 0.080], [0.042, 0.110], [0, 0.110]],
      rSeg
    );
    const tallVialGeo = makeLatheProfile(
      [[0, 0], [0.034, 0], [0.042, 0.025], [0.040, 0.145], [0.020, 0.172], [0.020, 0.210], [0.028, 0.220], [0.022, 0.228], [0, 0.228]],
      rSeg
    );
    const tallLiqGeo = makeLatheProfile(
      [[0, 0.008], [0.029, 0.008], [0.034, 0.025], [0.033, 0.135], [0, 0.135]],
      rSeg
    );
    const conicalGeo = makeLatheProfile(
      [[0, 0], [0.060, 0], [0.064, 0.018], [0.032, 0.132], [0.020, 0.165], [0.026, 0.178], [0.020, 0.186], [0, 0.186]],
      rSeg
    );
    const conicalLiqGeo = makeLatheProfile(
      [[0, 0.008], [0.052, 0.008], [0.054, 0.020], [0.032, 0.098], [0, 0.098]],
      rSeg
    );
    const corkGeo = makeLatheProfile(
      [[0, 0], [0.017, 0], [0.021, 0.032], [0, 0.034]],
      lodSeg(8, 6)
    );
    const neckCollarGeo = new THREE.TorusGeometry(0.024, 0.0055, 6, 10);

    const bottleTypes = [
      { glass: roundFlaskGeo, liq: roundLiqGeo, corkY: 0.196, collarY: 0.162 },
      { glass: tallVialGeo,   liq: tallLiqGeo,  corkY: 0.218, collarY: 0.184 },
      { glass: conicalGeo,    liq: conicalLiqGeo, corkY: 0.176, collarY: 0.148 }
    ];
    const liquidMats = [matPotionRed, matPotionAccent, matPotionAmber];

    const perRow = Math.max(4, Math.floor(L.innerW / 0.19));
    let bottleIdx = 0;

    for (let row = 0; row < shelfTopYs.length; row++) {
      const baseY = shelfTopYs[row] - 0.003;
      const spanW = L.innerW - 0.16;
      for (let col = 0; col < perRow; col++) {
        // Leave space on bottom shelf right side for mortar & pestle, and middle shelf left for grimoire
        if (row === 0 && col === perRow - 1) continue;
        if (row === 1 && col === 0) continue;

        const u = perRow > 1 ? col / (perRow - 1) : 0.5;
        const bx = -spanW * 0.5 + u * spanW + (rand() - 0.5) * 0.018;
        const bz = ((col + row) % 2 === 0 ? 0.035 : -0.042) + (rand() - 0.5) * 0.018;
        const kind = bottleTypes[(bottleIdx + row) % bottleTypes.length];
        const liqMat = liquidMats[(bottleIdx + row * 2) % liquidMats.length];
        const bScale = 0.88 + rand() * 0.22;
        bottleIdx++;

        const liqMesh = makeMesh(`potion_liq_${bottleIdx}`, kind.liq, liqMat, false);
        liqMesh.position.set(bx, baseY, bz);
        liqMesh.scale.setScalar(bScale);
        animGroup.add(liqMesh);

        const glassMesh = makeMesh(`potion_glass_${bottleIdx}`, kind.glass, matGlass, false);
        glassMesh.position.set(bx, baseY, bz);
        glassMesh.scale.setScalar(bScale);
        animGroup.add(glassMesh);

        const corkMesh = makeMesh(`potion_cork_${bottleIdx}`, corkGeo, matCork);
        corkMesh.position.set(bx, baseY + kind.corkY * bScale, bz);
        corkMesh.scale.setScalar(bScale);
        animGroup.add(corkMesh);

        if (bottleIdx % 2 === 0) {
          const collar = makeMesh(`potion_collar_${bottleIdx}`, neckCollarGeo, matBrass);
          collar.rotation.x = Math.PI * 0.5;
          collar.position.set(bx, baseY + kind.collarY * bScale, bz);
          collar.scale.setScalar(bScale);
          animGroup.add(collar);
        }
      }
    }
    roundFlaskGeo.dispose(); roundLiqGeo.dispose();
    tallVialGeo.dispose(); tallLiqGeo.dispose();
    conicalGeo.dispose(); conicalLiqGeo.dispose();
    corkGeo.dispose(); neckCollarGeo.dispose();

    // Stone Mortar & Pestle on bottom shelf right
    const mortarX = L.innerW * 0.36;
    const mortarY = shelfTopYs[0] - 0.004;
    const mortarGeo = makeLatheProfile(
      [[0, 0], [0.056, 0], [0.082, 0.035], [0.088, 0.095], [0.072, 0.102], [0.058, 0.042], [0, 0.036]],
      lodSeg(12, 8)
    );
    const mortarMesh = markNamedPart(makeMesh('alchemist_mortar', mortarGeo, matStone));
    mortarMesh.position.set(mortarX, mortarY, 0.02);
    animGroup.add(mortarMesh);
    mortarGeo.dispose();

    makeStrutBetween(
      'alchemist_pestle',
      [mortarX - 0.012, mortarY + 0.038, 0.02],
      [mortarX + 0.052, mortarY + 0.155, 0.048],
      [0.018, 0.013], matStone, { embed: 0.006, parent: animGroup }
    );

    // Stacked Grimoire Tomes on shelf 1 left (if >= 2 tiers)
    if (shelfTopYs.length >= 2) {
      const bookX = -L.innerW * 0.34;
      const bookY = shelfTopYs[1] - 0.003;
      const bookGeo = makeRoundedBox(0.17, 0.048, 0.22, 0.008, 1, 2.6);
      const pagesGeo = makeRoundedBox(0.155, 0.034, 0.206, 0.004, 1, 2.4);
      const book1 = markNamedPart(makeMesh('grimoire_book_lower', bookGeo, matBookCover));
      book1.position.set(bookX, bookY + 0.024, 0.01);
      book1.rotation.y = 0.12;
      animGroup.add(book1);

      const pages1 = makeMesh('grimoire_pages_lower', pagesGeo, matParchment);
      pages1.position.set(bookX + 0.006, bookY + 0.024, 0.01);
      pages1.rotation.y = 0.12;
      animGroup.add(pages1);

      const book2 = makeMesh('grimoire_book_upper', bookGeo, matWoodDark);
      book2.position.set(bookX + 0.012, bookY + 0.070, 0.005);
      book2.scale.set(0.86, 0.85, 0.88);
      book2.rotation.y = -0.18;
      animGroup.add(book2);
      bookGeo.dispose();
      pagesGeo.dispose();
    }

    // Asymmetric Dripping Tallow Candle on Top Cornice Right
    const candleX = L.W * 0.31;
    const candleZ = 0.065;
    const saucerGeo = makeLatheProfile(
      [[0, 0], [0.058, 0], [0.068, 0.016], [0.058, 0.022], [0.030, 0.012], [0, 0.012]],
      lodSeg(12, 8)
    );
    const saucer = makeMesh('cornice_candle_saucer', saucerGeo, matBrass);
    saucer.position.set(candleX, corniceTopY - 0.004, candleZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const candleGeo = makeLatheProfile(
      [[0, 0], [0.028, 0], [0.029, 0.045], [0.025, 0.095], [0.027, 0.125], [0.018, 0.132], [0, 0.124]],
      lodSeg(10, 8)
    );
    const candle = markNamedPart(makeMesh('cornice_candle_body', candleGeo, matCandleWax));
    candle.position.set(candleX, corniceTopY + 0.006, candleZ);
    animGroup.add(candle);
    candleGeo.dispose();

    const flameGeo = makeFaceted(makeLatheProfile(
      [[0, 0], [0.013, 0.014], [0.011, 0.032], [0, 0.052]],
      lodSeg(8, 6)
    ));
    const flame = markNamedPart(makeMesh('cornice_candle_flame', flameGeo, matFlame, false));
    flame.position.set(candleX, corniceTopY + 0.136, candleZ);
    animGroup.add(flame);
    flameGeo.dispose();
  }

  // 6. Standard Hardware Sockets & Analytical Collider
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.30, shelfTopYs[0], 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, shelfTopYs[Math.min(1, shelfTopYs.length - 1)], 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_3', animGroup, [L.innerW * 0.30, shelfTopYs[shelfTopYs.length - 1], 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.W * 0.18, corniceTopY, 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_potion_shelf_body',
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