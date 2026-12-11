// Asset: gothic_alchemy_bench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Gothic alchemy crafting workstation with hollow sliding apothecary drawer, hinged side cubbies,
// brass-glass distillation alembic, transmutation circle slab, and optional gothic pointed-arch reagent hutch.

export const meta = {
  id: 'gothic_alchemy_bench',
  name: 'Gothic Alchemy Bench',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'crafting_station',
    'openable_container',
    'emissive_night_glow',
    'customizable_colorway'
  ],
  sceneTags: ['gothic', 'alchemy', 'bench', 'crafting', 'potion', 'workbench', 'arcane', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Main tabletop center stone transmutation slab for placing cauldrons, flasks, or relics',
    interior_socket: 'Inside front apothecary drawer cavity for storing reagents, vials, or scrolls',
    slot_1: 'Left tabletop or hutch slot for small potion bottles and ingredients',
    slot_2: 'Right tabletop or hutch slot for small potion bottles and ingredients'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_oak',
      options: ['obsidian_oak', 'cathedral_slate', 'crimson_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    hasUpperRack: {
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
      label: 'Obsidian Oak Lab',
      values: { colorway: 'obsidian_oak', accentColor: '', benchWidth: 1.48, hasUpperRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Table',
      values: { colorway: 'cathedral_slate', accentColor: '', benchWidth: 1.15, hasUpperRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Apothecary Bench',
      values: { colorway: 'crimson_velvet', accentColor: '', benchWidth: 1.85, hasUpperRack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ritual Brew',
      values: { colorway: 'obsidian_oak', accentColor: '#00E5FF', benchWidth: 1.50, hasUpperRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Low Transmuter',
      values: { colorway: 'crimson_velvet', accentColor: '#FF9E2C', benchWidth: 1.35, hasUpperRack: false, openAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'gothic_potion_rack',
    'brass_alchemical_cauldron',
    'arcane_grimoire_lectern',
    'iron_apothecary_lantern'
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
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_oak', 'cathedral_slate', 'crimson_velvet'], 'obsidian_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.15, 1.85, 1.48);
  const hasUpperRack = options.hasUpperRack !== undefined ? Boolean(options.hasUpperRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasUpperRack, openAmount, nightMode, scale: scaleVal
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
    obsidian_oak:    { wood: '#4E3629', woodDark: '#36241B', stone: '#5B626E', iron: '#2F3540', brass: '#D4A24C', cloth: '#6E2338', parchment: '#E8D8B8', glow: '#32E685', altElixir: '#9B4DFF' },
    cathedral_slate: { wood: '#5E544C', woodDark: '#3F3832', stone: '#767E8A', iron: '#2B313B', brass: '#C48B45', cloth: '#2B426B', parchment: '#EFE2C8', glow: '#00E5FF', altElixir: '#FF6B4A' },
    crimson_velvet:  { wood: '#5A2C24', woodDark: '#3C1C17', stone: '#4F4C54', iron: '#322E36', brass: '#E6B84C', cloth: '#8C1F32', parchment: '#F0DEC0', glow: '#FF3B6B', altElixir: '#32E685' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const benchW = benchWidth * S;
  const benchD = 0.68 * S;
  const tableY = 0.84 * S;
  const topThick = 0.068 * S;
  const topBotY = tableY - topThick;
  const footH = 0.048 * S;
  const legW = 0.088 * S;
  const legX = benchW * 0.5 - 0.095 * S;
  const legZ = benchD * 0.5 - 0.085 * S;
  const apronH = 0.22 * S;
  const apronD = benchD - 0.09 * S;
  const apronCenterY = topBotY - apronH * 0.5;
  const lowerShelfY = 0.19 * S;
  const lowerShelfThick = 0.040 * S;
  const drawerBayW = Math.min(0.46 * S, benchW * 0.34);
  const sideBayW = (legX * 2 - legW - drawerBayW) * 0.5;
  const drawerW = drawerBayW - 0.052 * S;
  const drawerH = apronH - 0.052 * S;
  const drawerD = apronD * 0.72;
  const rackH = 0.74 * S;
  const rackD = 0.21 * S;
  const rackW = benchW * 0.84;
  const rackCenterZ = -benchD * 0.5 + rackD * 0.5 + 0.022 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, benchW, benchD, tableY, topThick, topBotY, footH, legW, legX, legZ,
    apronH, apronD, apronCenterY, lowerShelfY, lowerShelfThick,
    drawerBayW, sideBayW, drawerW, drawerH, drawerD,
    rackH, rackD, rackW, rackCenterZ, sm, hasUpperRack
  });

  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matStone = makeMat('mat_bench_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_bench_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matParchment = makeMat('mat_bench_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matCork = makeMat('mat_bench_cork', 'wood_natural', {
    color: '#A67C52', roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matWax = makeMat('mat_bench_wax', 'primary_surface', {
    color: '#F5EAD6', roughness: 0.48, metalness: 0.02
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matElixirGlow = makeMat('mat_elixir_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matElixirAlt = makeMat('mat_elixir_alt', 'emissive_core', {
    color: pal.altElixir, roughness: 0.14, metalness: 0.10,
    emissive: pal.altElixir, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: pal.altElixir, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.altElixir, nightEmissiveIntensity: 1.15
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bench_stone) matByName.mat_bench_stone.color.set(p.stone);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_cloth) matByName.mat_bench_cloth.color.set(p.cloth);
    if (matByName.mat_bench_parchment) matByName.mat_bench_parchment.color.set(p.parchment);
    if (matByName.mat_elixir_glow) {
      matByName.mat_elixir_glow.color.set(gHex);
      setDayEmissive(matByName.mat_elixir_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_elixir_glow, gHex, 1.45);
    }
    if (matByName.mat_elixir_alt) {
      matByName.mat_elixir_alt.color.set(p.altElixir);
      setDayEmissive(matByName.mat_elixir_alt, p.altElixir, 0.18);
      setNightEmissive(matByName.mat_elixir_alt, p.altElixir, 1.15);
    }
    if (matByName.mat_burner_flame) {
      setDayEmissive(matByName.mat_burner_flame, '#FF9E2C', 0.45);
      setNightEmissive(matByName.mat_burner_flame, '#FF9E2C', 1.55);
    }
  });

  // 1. PRIMARY STRUCTURE: GOTHIC LEGS, PLINTHS, SIDE ARCHES & LOWER SHELF
  const legH = L.topBotY - L.footH + 0.014 * S;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.38, L.footH, L.legW * 1.38, 0.012 * S, 2, L.sm, 0.88));
  const legGeo = makeRoundedBox(L.legW, legH, L.legW, 0.014 * S, 2, L.sm, 0.94);
  const legCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.16, 0.036 * S, L.legW * 1.16, 0.008 * S, 2, L.sm));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bench_foot_${tag}`, footGeo, matStone);
      foot.position.set(sx * L.legX, L.footH * 0.5, sz * L.legZ);
      animGroup.add(foot);

      const leg = makeMesh(`bench_leg_${tag}`, legGeo, matWoodDark);
      leg.position.set(sx * L.legX, L.footH + legH * 0.5 - 0.008 * S, sz * L.legZ);
      animGroup.add(leg);

      const collar = makeMesh(`bench_leg_collar_${tag}`, legCollarGeo, matIron);
      collar.position.set(sx * L.legX, L.lowerShelfY + L.lowerShelfThick * 0.5 + 0.018 * S, sz * L.legZ);
      animGroup.add(collar);
    }

    const sideSpanZ = L.legZ * 2 - L.legW + 0.016 * S;
    const archH = 0.16 * S;
    const halfSpan = sideSpanZ * 0.5;
    const archPts = [
      [-halfSpan, archH], [halfSpan, archH],
      [halfSpan, 0], [halfSpan * 0.58, 0],
      [halfSpan * 0.28, archH * 0.52], [0, archH * 0.72],
      [-halfSpan * 0.28, archH * 0.52], [-halfSpan * 0.58, 0],
      [-halfSpan, 0]
    ];
    const sideArchGeo = makeBeveledExtrude(archPts, 0.038 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const sideArch = makeMesh(`bench_side_arch_${sx > 0 ? 'l' : 'r'}`, sideArchGeo, matWood);
    sideArch.position.set(sx * L.legX, L.topBotY - L.apronH - archH + 0.010 * S, 0);
    animGroup.add(sideArch);
    sideArchGeo.dispose();
  }
  footGeo.dispose(); legGeo.dispose(); legCollarGeo.dispose();

  // Lower storage shelf + wrought-iron rear X-braces (back_34 detail)
  const shelfW = L.legX * 2 + L.legW * 0.35;
  const shelfD = L.legZ * 2 - L.legW * 0.35;
  const lowerShelfGeo = makeRoundedBox(shelfW, L.lowerShelfThick, shelfD, 0.010 * S, 2, L.sm);
  const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', lowerShelfGeo, matWood));
  lowerShelf.position.set(0, L.lowerShelfY, 0);
  animGroup.add(lowerShelf);
  lowerShelfGeo.dispose();

  const rearBraceZ = -L.legZ;
  makeStrutBetween('bench_rear_brace_a', [-L.legX, L.lowerShelfY + 0.01 * S, rearBraceZ], [L.legX, L.topBotY - L.apronH + 0.01 * S, rearBraceZ], 0.013 * S, matIron, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('bench_rear_brace_b', [L.legX, L.lowerShelfY + 0.01 * S, rearBraceZ], [-L.legX, L.topBotY - L.apronH + 0.01 * S, rearBraceZ], 0.013 * S, matIron, { embed: 0.02 * S, parent: animGroup });

  // Lower shelf clutter: heavy iron cauldron + stacked leather grimoires
  const rCaul = 0.145 * S;
  const caulPts = [
    [0, 0], [rCaul * 0.62, 0.008 * S], [rCaul * 0.96, 0.075 * S], [rCaul, 0.14 * S],
    [rCaul * 0.84, 0.21 * S], [rCaul * 0.94, 0.245 * S], [rCaul * 0.80, 0.252 * S],
    [rCaul * 0.72, 0.20 * S], [rCaul * 0.74, 0.06 * S], [0, 0.035 * S]
  ];
  const caulGeo = makeLatheProfile(caulPts, 18);
  const cauldron = markNamedPart(makeMesh('lower_shelf_cauldron', caulGeo, matIron));
  cauldron.position.set(-L.legX * 0.45, L.lowerShelfY + L.lowerShelfThick * 0.5 - 0.008 * S, 0.02 * S);
  animGroup.add(cauldron);
  caulGeo.dispose();

  const bookGeo = makeRoundedBox(0.24 * S, 0.048 * S, 0.18 * S, 0.008 * S, 2, L.sm);
  const pageEdgeGeo = makeRoundedBox(0.22 * S, 0.034 * S, 0.168 * S, 0.004 * S, 1, 2.2);
  for (let bi = 0; bi < 3; bi++) {
    const bx = L.legX * 0.42 + (bi === 2 ? -0.012 * S : 0);
    const by = L.lowerShelfY + L.lowerShelfThick * 0.5 + 0.022 * S + bi * 0.047 * S;
    const yaw = (bi - 1) * 0.14 + (rand() - 0.5) * 0.05;
    const cover = makeMesh(`shelf_tome_cover_${bi + 1}`, bookGeo, bi === 1 ? matCloth : matWoodDark);
    cover.position.set(bx, by, 0.03 * S);
    cover.rotation.y = yaw;
    animGroup.add(cover);
    const pages = makeMesh(`shelf_tome_pages_${bi + 1}`, pageEdgeGeo, matParchment);
    pages.position.set(bx + Math.sin(yaw) * 0.008 * S, by, 0.03 * S + Math.cos(yaw) * 0.008 * S);
    pages.rotation.y = yaw;
    animGroup.add(pages);
  }
  bookGeo.dispose(); pageEdgeGeo.dispose();

  // 2. UPPER APRON CABINET: HOLLOW CENTER DRAWER BAY + FLANKING HINGED CUBBIES
  const centerBayGeo = makeRecessedPanel(L.drawerBayW, L.apronH, L.apronD, 0.024 * S, L.apronD * 0.78, 0.008 * S, { upAxis: '+z' });
  const centerBay = markNamedPart(makeMesh('bench_drawer_bay', centerBayGeo, matWood));
  centerBay.position.set(0, L.apronCenterY, 0);
  animGroup.add(centerBay);
  centerBayGeo.dispose();

  // Rear wainscoting panel (back_34 polish)
  const rearApronW = L.legX * 2 - L.legW - 0.012 * S;
  const rearApronGeo = makeRecessedPanel(rearApronW, L.apronH - 0.018 * S, 0.032 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearApron = makeMesh('bench_rear_wainscot', rearApronGeo, matWoodDark);
  rearApron.position.set(0, L.apronCenterY, -L.apronD * 0.5 - 0.012 * S);
  animGroup.add(rearApron);
  rearApronGeo.dispose();

  // Prismatic sliding center apothecary drawer (Zeroed Rest Pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, L.apronCenterY, L.apronD * 0.5 - L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.25 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.23 * S] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_box', drawerBoxGeo, matWoodDark));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.007 * S, 2, L.sm);
  const drawerFace = makeMesh('drawer_front_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerLinerGeo = makeRoundedBox(L.drawerW - 0.044 * S, 0.012 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.2);
  const drawerLiner = makeMesh('drawer_velvet_liner', drawerLinerGeo, matCloth);
  drawerLiner.position.set(0, -L.drawerH * 0.26, 0);
  drawerOffset.add(drawerLiner);
  drawerLinerGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.036 * S, -0.024 * S], [0, -0.036 * S], [-0.036 * S, -0.024 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0.004 * S, L.drawerD * 0.5 + 0.022 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matBrass);
  pullRing.position.set(0, -0.014 * S, L.drawerD * 0.5 + 0.030 * S);
  pullRing.rotation.x = 0.28;
  drawerOffset.add(pullRing);

  // Miniature reagent vials resting inside the hollow drawer
  const rMiniVial = 0.018 * S;
  const miniVialGeo = makeLatheProfile([
    [0, 0], [rMiniVial, 0.004 * S], [rMiniVial, 0.055 * S], [rMiniVial * 0.48, 0.072 * S],
    [rMiniVial * 0.54, 0.085 * S], [0, 0.085 * S]
  ], 12);
  const miniCorkGeo = new THREE.CylinderGeometry(rMiniVial * 0.44, rMiniVial * 0.36, 0.018 * S, 8);
  for (const [vi, vx, vz] of [[1, -0.085 * S, 0.04 * S], [2, 0.0 * S, -0.02 * S], [3, 0.085 * S, 0.03 * S]]) {
    const vGlass = makeMesh(`drawer_vial_${vi}`, miniVialGeo, vi === 2 ? matElixirGlow : matElixirAlt, false);
    vGlass.position.set(vx, -L.drawerH * 0.24, vz);
    vGlass.rotation.set(Math.PI * 0.5, 0.25 * vi, 0.15 * vi);
    drawerOffset.add(vGlass);
    const vCork = makeMesh(`drawer_vial_cork_${vi}`, miniCorkGeo, matCork);
    vCork.position.set(vx, -L.drawerH * 0.24, vz + 0.046 * S);
    vCork.rotation.x = Math.PI * 0.5;
    drawerOffset.add(vCork);
  }
  miniVialGeo.dispose(); miniCorkGeo.dispose();

  // Flanking hollow side cubbies with hinged gothic doors (Zeroed Rest Pose)
  if (L.sideBayW > 0.14 * S) {
    const cubbyW = L.sideBayW - 0.016 * S;
    const cubbyGeo = makeRecessedPanel(cubbyW, L.apronH, L.apronD - 0.012 * S, 0.022 * S, L.apronD * 0.68, 0.007 * S, { upAxis: '+z' });
    const doorW = cubbyW - 0.024 * S;
    const doorH = L.apronH - 0.026 * S;
    const doorGeo = makeRoundedBox(doorW, doorH, 0.022 * S, 0.006 * S, 2, L.sm);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.72, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.6));
    const knobGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cubbyX = sx * (L.drawerBayW * 0.5 + L.sideBayW * 0.5);
      const cubby = makeMesh(`bench_side_cubby_${sideTag}`, cubbyGeo, matWoodDark);
      cubby.position.set(cubbyX, L.apronCenterY, 0);
      animGroup.add(cubby);

      const hingeX = cubbyX + sx * (doorW * 0.5);
      const hingeZ = L.apronD * 0.5 + 0.004 * S;
      const limitsY = sx > 0 ? [0, 100] : [-100, 0];
      const doorPivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [hingeX, L.apronCenterY, hingeZ], {
        role: 'cabinet_door',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: limitsY },
        defaultOpenRatio: openAmount
      }));
      const openRad = sx * openAmount * 1.15;
      const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_offset`, { rot: [0, openRad, 0] });

      const doorPanel = makeMesh(`cabinet_door_${sideTag}`, doorGeo, matWood);
      doorPanel.position.set(-sx * doorW * 0.5, 0, 0.008 * S);
      doorOffset.add(doorPanel);

      for (const sy of [-0.28, 0.28]) {
        const strap = makeMesh(`door_strap_${sideTag}_${sy > 0 ? 't' : 'b'}`, strapGeo, matIron);
        strap.position.set(-sx * doorW * 0.36, sy * doorH, 0.020 * S);
        doorOffset.add(strap);
      }

      const knob = makeMesh(`door_knob_${sideTag}`, knobGeo, matBrass);
      knob.position.set(-sx * (doorW - 0.036 * S), 0, 0.026 * S);
      doorOffset.add(knob);
    }
    cubbyGeo.dispose(); doorGeo.dispose(); strapGeo.dispose(); knobGeo.dispose();
  }

  // 3. HEAVY CHAMFERED TABLETOP + STONE TRANSMUTATION SLAB + IRON CORNERS
  const topGeo = makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.016 * S, 2, L.sm);
  const topMesh = markNamedPart(makeMesh('bench_tabletop', topGeo, matWood));
  topMesh.position.set(0, L.tableY - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.topThick + 0.014 * S, 0.088 * S, 0.010 * S, 2, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cap = makeMesh(`top_corner_bracket_${cTag}`, cornerCapGeo, matIron);
      cap.position.set(sx * (L.benchW * 0.5 - 0.036 * S), L.tableY - L.topThick * 0.5, sz * (L.benchD * 0.5 - 0.036 * S));
      animGroup.add(cap);

      const rv = makeMesh(`top_corner_rivet_${cTag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.benchW * 0.5 - 0.028 * S), L.tableY + 0.008 * S, sz * (L.benchD * 0.5 - 0.028 * S));
      animGroup.add(rv);
    }
  }
  cornerCapGeo.dispose(); rivetGeo.dispose();

  // Stone work slab on center-front + draped velvet runner on right
  const slabW = Math.min(0.46 * S, L.benchW * 0.34);
  const slabD = 0.36 * S;
  const slabH = 0.018 * S;
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slabW, slabH, slabD, 0.006 * S, 2, 2.5));
  const stoneSlab = markNamedPart(makeMesh('tabletop_stone_slab', slabGeo, matStone));
  stoneSlab.position.set(0.02 * S, L.tableY + slabH * 0.5 - 0.004 * S, 0.09 * S);
  animGroup.add(stoneSlab);
  slabGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_alchemy_circle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 2;
      const x = cx + Math.cos(a) * rad * 0.82;
      const y = cy + Math.sin(a) * rad * 0.82;
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IGNIS', cx, cy - rad * 0.62, rad * 0.85);
    ctx2d.fillText('AETHER', cx, cy + rad * 0.62, rad * 0.85);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const circleDiam = Math.min(slabW, slabD) * 0.82;
  mountSurfaceDecal('transmutation_circle_decal', stoneSlab, matRuneDecal, [circleDiam, circleDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. HERO ASYMMETRIC TABLETOP PROPS: DISTILLATION ALEMBIC + GRIMOIRE + MORTAR + CANDLES
  // 4A. Left Side: Brass & Glass Distillation Alembic Rig
  const alembicX = -L.benchW * 0.31;
  const alembicZ = 0.08 * S;
  const ringY = L.tableY + 0.145 * S;
  const rStand = 0.072 * S;

  const burnerRing = markNamedPart(makeMesh('alembic_stand_ring', new THREE.TorusGeometry(rStand, 0.009 * S, 8, 18), matIron));
  burnerRing.rotation.x = Math.PI * 0.5;
  burnerRing.position.set(alembicX, ringY, alembicZ);
  animGroup.add(burnerRing);

  for (let li = 0; li < 3; li++) {
    const ang = (li * Math.PI * 2) / 3 + 0.4;
    const pTop = [alembicX + Math.cos(ang) * rStand, ringY, alembicZ + Math.sin(ang) * rStand];
    const pBot = [alembicX + Math.cos(ang) * (rStand * 1.28), L.tableY - 0.006 * S, alembicZ + Math.sin(ang) * (rStand * 1.28)];
    makeStrutBetween(`alembic_stand_leg_${li + 1}`, pBot, pTop, 0.008 * S, matIron, { embed: 0.01 * S, parent: animGroup });
  }

  // Spirit burner + glowing flame under the flask
  const rLamp = 0.044 * S;
  const lampGeo = makeLatheProfile([
    [0, 0], [rLamp, 0.004 * S], [rLamp * 0.92, 0.042 * S], [rLamp * 0.38, 0.062 * S], [rLamp * 0.34, 0.080 * S], [0, 0.080 * S]
  ], 14);
  const spiritLamp = makeMesh('alembic_spirit_lamp', lampGeo, matBrass);
  spiritLamp.position.set(alembicX, L.tableY - 0.005 * S, alembicZ);
  animGroup.add(spiritLamp);
  lampGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0.014 * S], [0.012 * S, 0.032 * S], [0, 0.052 * S]
  ], 10);
  const burnerFlame = makeMesh('alembic_burner_flame', flameGeo, matFlame, false);
  burnerFlame.position.set(alembicX, L.tableY + 0.072 * S, alembicZ);
  animGroup.add(burnerFlame);

  // Bulbous glass boiling flask + inner glowing elixir
  const rFlask = 0.082 * S;
  const flaskGeo = makeLatheProfile([
    [0, 0], [rFlask * 0.66, 0.012 * S], [rFlask, 0.068 * S], [rFlask * 0.92, 0.128 * S],
    [rFlask * 0.34, 0.175 * S], [rFlask * 0.36, 0.235 * S], [rFlask * 0.44, 0.248 * S], [0, 0.248 * S]
  ], 16);
  const boilingFlask = markNamedPart(makeMesh('alembic_boiling_flask', flaskGeo, matGlass, false));
  boilingFlask.position.set(alembicX, ringY - 0.018 * S, alembicZ);
  animGroup.add(boilingFlask);
  flaskGeo.dispose();

  const rLiq = rFlask - 0.010 * S;
  const liqGeo = makeLatheProfile([
    [0, 0.008 * S], [rLiq * 0.64, 0.018 * S], [rLiq, 0.068 * S], [rLiq * 0.92, 0.105 * S], [0, 0.105 * S]
  ], 14);
  const boilingLiq = makeMesh('alembic_boiling_liquid', liqGeo, matElixirGlow, false);
  boilingLiq.position.set(alembicX, ringY - 0.018 * S, alembicZ);
  animGroup.add(boilingLiq);
  liqGeo.dispose();

  // Brass neck collar + swan-neck condenser coil into receiving retort
  const neckCollar = makeMesh('alembic_neck_collar', new THREE.TorusGeometry(rFlask * 0.38, 0.011 * S, 8, 14), matBrass);
  neckCollar.rotation.x = Math.PI * 0.5;
  neckCollar.position.set(alembicX, ringY + 0.205 * S, alembicZ);
  animGroup.add(neckCollar);

  const retortX = alembicX + 0.195 * S;
  const retortZ = alembicZ + 0.045 * S;
  const tubePts = [
    [alembicX, ringY + 0.222 * S, alembicZ],
    [alembicX + 0.02 * S, ringY + 0.315 * S, alembicZ + 0.01 * S],
    [alembicX + 0.105 * S, ringY + 0.325 * S, alembicZ + 0.025 * S],
    [retortX - 0.01 * S, ringY + 0.185 * S, retortZ],
    [retortX, L.tableY + 0.115 * S, retortZ]
  ];
  const tubeGeo = makeTaperedTube(tubePts, [0.014 * S, 0.013 * S, 0.012 * S, 0.010 * S, 0.010 * S], 18, 10);
  const condenserTube = markNamedPart(makeMesh('alembic_condenser_tube', tubeGeo, matBrass));
  animGroup.add(condenserTube);
  tubeGeo.dispose();

  const rRetort = 0.056 * S;
  const retortGeo = makeLatheProfile([
    [0, 0], [rRetort * 0.78, 0.005 * S], [rRetort, 0.042 * S], [rRetort * 0.42, 0.095 * S],
    [rRetort * 0.46, 0.128 * S], [0, 0.128 * S]
  ], 14);
  const retortFlask = makeMesh('alembic_retort_flask', retortGeo, matGlass, false);
  retortFlask.position.set(retortX, L.tableY - 0.004 * S, retortZ);
  animGroup.add(retortFlask);
  retortGeo.dispose();

  const retortLiqGeo = makeLatheProfile([
    [0, 0.006 * S], [rRetort * 0.70, 0.010 * S], [rRetort * 0.88, 0.040 * S], [rRetort * 0.65, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const retortLiq = makeMesh('alembic_retort_liquid', retortLiqGeo, matElixirGlow, false);
  retortLiq.position.set(retortX, L.tableY - 0.004 * S, retortZ);
  animGroup.add(retortLiq);
  retortLiqGeo.dispose();

  // 4B. Right Side: Stone Mortar & Pestle + Open Grimoire + Candle Cluster
  const mortarX = L.benchW * 0.24;
  const mortarZ = 0.15 * S;
  const rMortar = 0.068 * S;
  const mortarGeo = makeLatheProfile([
    [0, 0], [rMortar * 0.72, 0.006 * S], [rMortar * 0.96, 0.048 * S], [rMortar, 0.088 * S],
    [rMortar * 0.84, 0.092 * S], [rMortar * 0.72, 0.036 * S], [0, 0.028 * S]
  ], 16);
  const mortar = markNamedPart(makeMesh('tabletop_mortar', mortarGeo, matStone));
  mortar.position.set(mortarX, L.tableY - 0.004 * S, mortarZ);
  animGroup.add(mortar);
  mortarGeo.dispose();

  const pestleGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0.012 * S], [0.015 * S, 0.065 * S], [0.019 * S, 0.125 * S], [0, 0.138 * S]
  ], 10);
  const pestle = makeMesh('tabletop_pestle', pestleGeo, matStone);
  pestle.position.set(mortarX + 0.010 * S, L.tableY + 0.026 * S, mortarZ - 0.005 * S);
  pestle.rotation.set(-0.18, 0.4, -0.46);
  animGroup.add(pestle);
  pestleGeo.dispose();

  // Open leather-bound alchemy grimoire
  const bookX = L.benchW * 0.34;
  const bookZ = -0.02 * S;
  const grimoireBaseGeo = makeRoundedBox(0.26 * S, 0.020 * S, 0.20 * S, 0.005 * S, 1, 2.4);
  const grimoireBase = markNamedPart(makeMesh('tabletop_grimoire_cover', grimoireBaseGeo, matCloth));
  grimoireBase.position.set(bookX, L.tableY + 0.008 * S, bookZ);
  grimoireBase.rotation.y = -0.26;
  animGroup.add(grimoireBase);
  grimoireBaseGeo.dispose();

  const pageGeo = makeSubdividedSheet(0.23 * S, 0.175 * S, 0.016 * S, { segX: 8, segY: 4, curveZ: -0.012 * S, centered: true });
  const grimoirePages = makeMesh('tabletop_grimoire_pages', pageGeo, matParchment);
  grimoirePages.position.set(bookX, L.tableY + 0.024 * S, bookZ);
  grimoirePages.rotation.set(-Math.PI * 0.5, 0, -0.26);
  animGroup.add(grimoirePages);
  pageGeo.dispose();

  // Wrought-iron dual candlestick at far right front
  const candX = L.benchW * 0.42;
  const candZ = 0.17 * S;
  const rCandBase = 0.048 * S;
  const candBaseGeo = makeLatheProfile([
    [0, 0], [rCandBase, 0.005 * S], [rCandBase * 0.85, 0.018 * S], [rCandBase * 0.32, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const candBase = makeMesh('tabletop_candle_dish', candBaseGeo, matBrass);
  candBase.position.set(candX, L.tableY - 0.004 * S, candZ);
  animGroup.add(candBase);
  candBaseGeo.dispose();

  for (const [ci, ox, oz, ch] of [[1, -0.015 * S, -0.006 * S, 0.135 * S], [2, 0.016 * S, 0.010 * S, 0.095 * S]]) {
    const rCandle = 0.014 * S;
    const cGeo = makeLatheProfile([
      [0, 0], [rCandle, 0.003 * S], [rCandle * 0.94, ch * 0.92], [rCandle * 0.72, ch], [0, ch - 0.004 * S]
    ], 10);
    const candle = makeMesh(`tabletop_candle_${ci}`, cGeo, matWax);
    candle.position.set(candX + ox, L.tableY + 0.016 * S, candZ + oz);
    animGroup.add(candle);
    cGeo.dispose();

    const cFlame = makeMesh(`tabletop_candle_flame_${ci}`, flameGeo, matFlame, false);
    cFlame.scale.setScalar(0.68);
    cFlame.position.set(candX + ox, L.tableY + 0.014 * S + ch, candZ + oz);
    animGroup.add(cFlame);
  }
  flameGeo.dispose();

  // 5. OPTIONAL UPPER GOTHIC POINTED-ARCH APOTHECARY RACK (STRUCTURE KNOB)
  if (L.hasUpperRack) {
    const stileW = 0.064 * S;
    const stileX = L.rackW * 0.5 - stileW * 0.5;
    const stileGeo = makeRoundedBox(stileW, L.rackH, L.rackD, 0.010 * S, 2, L.sm);
    for (const sx of [-1, 1]) {
      const stile = makeMesh(`rack_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWoodDark);
      stile.position.set(sx * stileX, L.tableY + L.rackH * 0.5 - 0.014 * S, L.rackCenterZ);
      animGroup.add(stile);
    }
    stileGeo.dispose();

    // Recessed gothic backboard (back_34 polish)
    const backW = L.rackW - stileW * 1.4;
    const backGeo = makeRecessedPanel(backW, L.rackH - 0.04 * S, 0.036 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
    const rackBack = markNamedPart(makeMesh('rack_backboard', backGeo, matWood));
    rackBack.position.set(0, L.tableY + L.rackH * 0.5 - 0.01 * S, L.rackCenterZ - L.rackD * 0.5 + 0.018 * S);
    animGroup.add(rackBack);
    backGeo.dispose();

    // Gothic pointed lancet arch pediment + finial spire
    const pedW = L.rackW * 0.52;
    const pedH = 0.24 * S;
    const pedPts = [
      [-pedW, 0], [pedW, 0], [pedW * 0.94, 0.048 * S],
      [pedW * 0.54, pedH * 0.44], [pedW * 0.22, pedH * 0.78],
      [0, pedH],
      [-pedW * 0.22, pedH * 0.78], [-pedW * 0.54, pedH * 0.44],
      [-pedW * 0.94, 0.048 * S]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, L.rackD + 0.022 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const pediment = markNamedPart(makeMesh('rack_gothic_pediment', pedGeo, matWoodDark));
    pediment.position.set(0, L.tableY + L.rackH - 0.022 * S, L.rackCenterZ);
    animGroup.add(pediment);
    pedGeo.dispose();

    // Forged iron spire finial atop gothic arch
    const finialGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0.008 * S], [0.014 * S, 0.042 * S], [0.022 * S, 0.068 * S], [0.008 * S, 0.125 * S], [0, 0.155 * S]
    ], 10);
    const finial = makeMesh('rack_iron_finial', finialGeo, matIron);
    finial.position.set(0, L.tableY + L.rackH + pedH - 0.032 * S, L.rackCenterZ);
    animGroup.add(finial);
    finialGeo.dispose();

    // Two upper reagent shelves with brass gallery rails & colorful apothecary bottles
    const rShelfW = L.rackW - stileW * 1.6;
    const rShelfD = L.rackD - 0.036 * S;
    const rShelfGeo = makeRoundedBox(rShelfW, 0.028 * S, rShelfD, 0.006 * S, 2, L.sm);
    const shelfHeights = [L.tableY + 0.26 * S, L.tableY + 0.50 * S];

    const rBottle = 0.030 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0.005 * S], [rBottle * 1.06, 0.052 * S], [rBottle * 0.45, 0.088 * S],
      [rBottle * 0.52, 0.118 * S], [0, 0.118 * S]
    ], 12);
    const crystalVialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const stopperGeo = new THREE.CylinderGeometry(0.013 * S, 0.010 * S, 0.022 * S, 8);

    for (let si = 0; si < shelfHeights.length; si++) {
      const sy = shelfHeights[si];
      const rShelf = makeMesh(`rack_shelf_${si + 1}`, rShelfGeo, matWood);
      rShelf.position.set(0, sy, L.rackCenterZ + 0.012 * S);
      animGroup.add(rShelf);

      makeStrutBetween(
        `rack_rail_${si + 1}`,
        [-rShelfW * 0.48, sy + 0.034 * S, L.rackCenterZ + rShelfD * 0.45],
        [rShelfW * 0.48, sy + 0.034 * S, L.rackCenterZ + rShelfD * 0.45],
        0.006 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
      );

      const bottleCount = 4;
      for (let bi = 0; bi < bottleCount; bi++) {
        const bx = -rShelfW * 0.36 + (bi / (bottleCount - 1)) * (rShelfW * 0.72);
        const bz = L.rackCenterZ + 0.015 * S + (rand() - 0.5) * 0.018 * S;
        const isGlow = (si + bi) % 2 === 0;
        if (si === 1 && bi === 1) {
          const crys = makeMesh(`rack_crystal_${si}_${bi}`, crystalVialGeo, matElixirGlow, false);
          crys.position.set(bx, sy + 0.044 * S, bz);
          crys.rotation.y = 0.5;
          animGroup.add(crys);
        } else {
          const bot = makeMesh(`rack_bottle_${si}_${bi}`, bottleGeo, isGlow ? matElixirGlow : matElixirAlt, false);
          bot.position.set(bx, sy + 0.010 * S, bz);
          bot.scale.set(0.85 + (bi % 2) * 0.22, 0.85 + (si * 0.18), 0.85 + (bi % 2) * 0.22);
          animGroup.add(bot);
          const cork = makeMesh(`rack_cork_${si}_${bi}`, stopperGeo, matCork);
          cork.position.set(bx, sy + 0.010 * S + 0.118 * S * (0.85 + si * 0.18) + 0.004 * S, bz);
          animGroup.add(cork);
        }
      }
    }
    rShelfGeo.dispose(); bottleGeo.dispose(); crystalVialGeo.dispose(); stopperGeo.dispose();

    // Asymmetric focal accent: Hanging wrought-iron lantern on left stile
    const armStartX = -stileX - stileW * 0.35;
    const armY = L.tableY + L.rackH - 0.10 * S;
    const lantX = armStartX - 0.145 * S;
    const armGeo = makeTaperedTube([
      [armStartX + 0.02 * S, armY, L.rackCenterZ],
      [armStartX - 0.07 * S, armY + 0.055 * S, L.rackCenterZ + 0.02 * S],
      [lantX, armY + 0.025 * S, L.rackCenterZ + 0.04 * S]
    ], 0.009 * S, 12, 8);
    const lantArm = makeMesh('rack_lantern_arm', armGeo, matIron);
    animGroup.add(lantArm);
    armGeo.dispose();

    const lantY = armY - 0.105 * S;
    const lantZ = L.rackCenterZ + 0.04 * S;
    makeStrutBetween('rack_lantern_chain', [lantX, armY + 0.025 * S, lantZ], [lantX, lantY + 0.068 * S, lantZ], 0.005 * S, matIron, { embed: 0.008 * S, parent: animGroup });

    const lantCapGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0.006 * S], [0.032 * S, 0.036 * S], [0.012 * S, 0.056 * S], [0, 0.062 * S]
    ], 8);
    const lantCap = markNamedPart(makeMesh('rack_lantern_cap', lantCapGeo, matIron));
    lantCap.position.set(lantX, lantY + 0.022 * S, lantZ);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0.012 * S], [0.052 * S, 0.024 * S], [0, 0.024 * S]
    ], 8);
    const lantBase = makeMesh('rack_lantern_base', lantBaseGeo, matIron);
    lantBase.position.set(lantX, lantY - 0.072 * S, lantZ);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    const lantGlassGeo = new THREE.CylinderGeometry(0.042 * S, 0.036 * S, 0.078 * S, 8);
    const lantGlass = makeMesh('rack_lantern_glass', lantGlassGeo, matGlass, false);
    lantGlass.position.set(lantX, lantY - 0.012 * S, lantZ);
    animGroup.add(lantGlass);
    lantGlassGeo.dispose();

    const lantCore = makeMesh('rack_lantern_core', new THREE.OctahedronGeometry(0.020 * S, 0), matFlame, false);
    lantCore.position.set(lantX, lantY - 0.012 * S, lantZ);
    animGroup.add(lantCore);
  }

  // 6. SOCKETS & ANALYTICAL COLLIDERS
  addSocket('top_stack', animGroup, [0.02 * S, L.tableY + slabH - 0.004 * S, 0.09 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.15, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_1', animGroup, [-L.benchW * 0.16, L.tableY, -0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.benchW * 0.16, L.tableY, -0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_alchemy_bench_body',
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