// Asset: jewelcrafting_bench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'jewelcrafting_bench',
  name: 'Jewelcrafting Bench',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['crafting', 'jewelcrafting', 'workbench', 'gem', 'artisan', 'workshop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center leather work mat for uncut gems, ring settings, or precision tools',
    interior_socket: 'Inside sliding gem-sorting drawer for loose gemstones or delicate pickups',
    top_stack: 'Upper hutch shelf or rear deck for lanterns, vials, or small crafting props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'gilded_alchemist', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.04,
      max: 1.56,
      step: 0.04
    },
    hasUpperHutch: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Bench',
      values: { colorway: 'artisan_walnut', accentColor: '', benchWidth: 1.28, hasUpperHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apprentice Desk',
      values: { colorway: 'artisan_walnut', accentColor: '', benchWidth: 1.04, hasUpperHutch: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Goldsmith Station',
      values: { colorway: 'gilded_alchemist', accentColor: '#FFCA3A', benchWidth: 1.56, hasUpperHutch: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Lapidary Bench',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', benchWidth: 1.32, hasUpperHutch: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Tabletop Lapidary',
      values: { colorway: 'gilded_alchemist', accentColor: '#FF3B6B', benchWidth: 1.40, hasUpperHutch: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gem_cutting_loupe',
    'uncut_crystal_cluster',
    'artisan_wooden_stool',
    'velvet_jewelry_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'gilded_alchemist', 'arcane_obsidian'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.04, 1.56, 1.28);
  const hasUpperHutch = options.hasUpperHutch !== undefined ? Boolean(options.hasUpperHutch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasUpperHutch, openAmount, nightMode, scale: scaleVal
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
    artisan_walnut: {
      wood: '#8D5B34', woodDark: '#5C381E', leather: '#4B2E1B', velvet: '#7E2438',
      stone: '#7E8690', iron: '#3A414A', brass: '#D4A24C', glass: '#9CE0F6',
      gem: '#FF3B6B', gemAlt: '#2F8FD6', bulb: '#FF9E2C'
    },
    gilded_alchemist: {
      wood: '#7A4628', woodDark: '#4D2B17', leather: '#5A3A22', velvet: '#1F5C4A',
      stone: '#8B897E', iron: '#433C36', brass: '#E8BC52', glass: '#A8EAD5',
      gem: '#3FB950', gemAlt: '#FFCA3A', bulb: '#FFB347'
    },
    arcane_obsidian: {
      wood: '#4B4554', woodDark: '#302C38', leather: '#383040', velvet: '#3A2464',
      stone: '#666E7C', iron: '#2B313C', brass: '#B6C4D4', glass: '#8FD3F4',
      gem: '#00E5FF', gemAlt: '#C94BFF', bulb: '#5CE6FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const benchW = benchWidth * S;
  const benchD = 0.68 * S;
  const tableY = 0.78 * S;
  const topThick = 0.064 * S;
  const apronH = 0.17 * S;
  const apronBotY = tableY - topThick - apronH;
  const legH = tableY - topThick + 0.018 * S;
  const legInsetX = 0.088 * S;
  const legInsetZ = 0.078 * S;
  const legX = benchW * 0.5 - legInsetX;
  const legZ = benchD * 0.5 - legInsetZ;
  const stretcherY = 0.18 * S;
  const stretcherH = 0.044 * S;
  const drawerBayW = benchW * 0.56;
  const drawerBayH = apronH - 0.022 * S;
  const drawerBayD = benchD - 0.14 * S;
  const drawerW = drawerBayW - 0.044 * S;
  const drawerH = drawerBayH - 0.026 * S;
  const drawerD = drawerBayD - 0.032 * S;
  const drawerY = tableY - topThick - apronH * 0.5;
  const drawerZ = benchD * 0.5 - legInsetZ * 0.45 - drawerD * 0.5;
  const hutchH = 0.54 * S;
  const hutchD = 0.19 * S;
  const hutchW = benchW - 0.06 * S;
  const hutchZ = -benchD * 0.5 + hutchD * 0.5 + 0.018 * S;
  const hutchShelfY = tableY + 0.25 * S;
  const hutchTopY = tableY + hutchH;
  const wheelX = -benchW * 0.34;
  const wheelZ = -0.02 * S;
  const rWheel = 0.092 * S;
  const lampX = benchW * 0.34;
  const lampZ = -0.06 * S;
  const boxX = benchW * 0.30;
  const boxZ = 0.17 * S;
  const boxW = 0.19 * S;
  const boxH = 0.068 * S;
  const boxD = 0.14 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, benchW, benchD, tableY, topThick, apronH, apronBotY, legH,
    legInsetX, legInsetZ, legX, legZ, stretcherY, stretcherH,
    drawerBayW, drawerBayH, drawerBayD, drawerW, drawerH, drawerD, drawerY, drawerZ,
    hutchH, hutchD, hutchW, hutchZ, hutchShelfY, hutchTopY,
    wheelX, wheelZ, rWheel, lampX, lampZ,
    boxX, boxZ, boxW, boxH, boxD, smoothness
  });

  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_bench_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_bench_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matStone = makeMat('mat_lapidary_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_bench_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matGemAlt = makeMat('mat_bench_gem_alt', 'secondary_trim', {
    color: pal.gemAlt, roughness: 0.14, metalness: 0.18
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: pal.bulb, roughness: 0.16, metalness: 0.05,
    emissive: pal.bulb, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.bulb, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.bulb, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
    if (matByName.mat_bench_velvet) matByName.mat_bench_velvet.color.set(p.velvet);
    if (matByName.mat_lapidary_stone) matByName.mat_lapidary_stone.color.set(p.stone);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_glass) matByName.mat_bench_glass.color.set(p.glass);
    if (matByName.mat_bench_gem_alt) matByName.mat_bench_gem_alt.color.set(p.gemAlt);
    if (matByName.mat_bench_gem) {
      matByName.mat_bench_gem.color.set(gHex);
      setDayEmissive(matByName.mat_bench_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_bench_gem, gHex, 1.35);
    }
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_lamp_bulb, p.bulb, 0.16);
      setNightEmissive(matByName.mat_lamp_bulb, p.bulb, 1.55);
    }
  });

  // 1. Primary Tabletop Slab & Edge Gallery Rails
  const topGeo = makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.015 * S, 2, L.smoothness);
  const tabletopMesh = markNamedPart(makeMesh('bench_tabletop', topGeo, matWood));
  tabletopMesh.position.set(0, L.tableY - L.topThick * 0.5, 0);
  animGroup.add(tabletopMesh);
  topGeo.dispose();

  const railH = 0.036 * S;
  const railT = 0.024 * S;
  const backRailGeo = makeRoundedBox(L.benchW - 0.02 * S, railH, railT, 0.007 * S, 1, 2.5);
  const backRail = makeMesh('bench_gallery_rail_back', backRailGeo, matWoodDark);
  backRail.position.set(0, L.tableY + railH * 0.5 - 0.006 * S, -L.benchD * 0.5 + railT * 0.5 + 0.008 * S);
  animGroup.add(backRail);
  backRailGeo.dispose();

  const sideRailGeo = makeRoundedBox(railT, railH, L.benchD - 0.05 * S, 0.007 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`bench_gallery_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matWoodDark);
    sRail.position.set(sx * (L.benchW * 0.5 - railT * 0.5 - 0.008 * S), L.tableY + railH * 0.5 - 0.006 * S, 0);
    animGroup.add(sRail);
  }
  sideRailGeo.dispose();

  // 2. Turned Hardwood Legs, Brass Ferrules, Stretcher Rails & Lower Storage Shelf
  const rLegBot = 0.026 * S;
  const rLegMid = 0.034 * S;
  const rLegTop = 0.040 * S;
  const legGeo = makeLatheProfile([
    [0, 0],
    [rLegBot, 0],
    [rLegBot * 1.04, 0.055 * S],
    [rLegBot * 0.88, 0.08 * S],
    [rLegMid * 1.08, L.stretcherY],
    [rLegMid * 0.94, L.stretcherY + 0.07 * S],
    [rLegTop, L.apronBotY],
    [rLegTop, L.legH],
    [0, L.legH]
  ], 14);
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rLegBot * 1.08, 0],
    [rLegBot * 1.12, 0.052 * S],
    [rLegBot * 0.96, 0.060 * S],
    [0, 0.060 * S]
  ], 14));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.058 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = makeMesh(`bench_leg_${tag}`, legGeo, matWoodDark);
      leg.position.set(sx * L.legX, 0, sz * L.legZ);
      animGroup.add(leg);

      const ferrule = makeMesh(`bench_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(sx * L.legX, 0, sz * L.legZ);
      animGroup.add(ferrule);

      const cornerB = makeMesh(`bench_apron_bracket_${tag}`, cornerBracketGeo, matIron);
      cornerB.position.set(sx * (L.legX + 0.006 * S), L.tableY - L.topThick - 0.032 * S, sz * (L.legZ + 0.006 * S));
      animGroup.add(cornerB);
    }
  }
  legGeo.dispose(); ferruleGeo.dispose(); cornerBracketGeo.dispose();

  const sideStretcherGeo = makeRoundedBox(0.042 * S, L.stretcherH, L.legZ * 2 + 0.02 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const st = makeMesh(`bench_stretcher_${sx > 0 ? 'l' : 'r'}`, sideStretcherGeo, matWoodDark);
    st.position.set(sx * L.legX, L.stretcherY, 0);
    animGroup.add(st);
  }
  sideStretcherGeo.dispose();

  const rearStretcherGeo = makeRoundedBox(L.legX * 2 + 0.02 * S, L.stretcherH, 0.042 * S, 0.008 * S, 1, 2.5);
  const rearStretcher = makeMesh('bench_stretcher_rear', rearStretcherGeo, matWoodDark);
  rearStretcher.position.set(0, L.stretcherY, -L.legZ * 0.35);
  animGroup.add(rearStretcher);
  rearStretcherGeo.dispose();

  const lowerShelfW = L.legX * 2 - 0.04 * S;
  const lowerShelfD = L.legZ * 1.28;
  const lowerShelfGeo = makeRoundedBox(lowerShelfW, 0.028 * S, lowerShelfD, 0.008 * S, 1, 2.4);
  const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', lowerShelfGeo, matWood));
  lowerShelf.position.set(0, L.stretcherY + L.stretcherH * 0.5 + 0.008 * S, -L.legZ * 0.22);
  animGroup.add(lowerShelf);
  lowerShelfGeo.dispose();

  // Raw ore storage crate on lower shelf (asymmetric left-rear placement)
  const crateW = 0.28 * S;
  const crateH = 0.15 * S;
  const crateD = 0.22 * S;
  const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.022 * S, crateH * 0.72, 0.006 * S, { upAxis: '+y' });
  const oreCrate = markNamedPart(makeMesh('bench_ore_crate', crateGeo, matWoodDark));
  oreCrate.position.set(-L.legX * 0.48, L.stretcherY + L.stretcherH * 0.5 + 0.018 * S + crateH * 0.5, -L.legZ * 0.24);
  oreCrate.rotation.y = 0.07;
  animGroup.add(oreCrate);
  crateGeo.dispose();

  const oreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)));
  for (const [oi, ox, oy, oz] of [[1, -0.05, 0.02, 0.02], [2, 0.04, 0.03, -0.02], [3, 0.0, 0.04, 0.03]]) {
    const ore = makeMesh(`bench_ore_chunk_${oi}`, oreGeo, oi === 2 ? matGemAlt : matStone);
    ore.position.set(oreCrate.position.x + ox * S, oreCrate.position.y + oy * S, oreCrate.position.z + oz * S);
    ore.rotation.set(0.5 * oi, 0.9 * oi, 0.3 * oi);
    animGroup.add(ore);
  }
  oreGeo.dispose();

  // 3. Under-Table Apron, Recessed Drawer Bay & Detailed Rear Wainscoting (-Z)
  const bayHousingGeo = makeRecessedPanel(L.drawerBayW, L.apronH, L.drawerBayD, 0.022 * S, L.drawerBayD * 0.82, 0.008 * S, { upAxis: '+z' });
  const bayHousing = markNamedPart(makeMesh('bench_drawer_housing', bayHousingGeo, matWoodDark));
  bayHousing.position.set(0, L.drawerY, L.legZ - L.drawerBayD * 0.5 + 0.018 * S);
  animGroup.add(bayHousing);
  bayHousingGeo.dispose();

  const sideApronW = (L.legX * 2 - L.drawerBayW) * 0.5 + 0.024 * S;
  const frontFlankGeo = makeRoundedBox(sideApronW, L.apronH, 0.032 * S, 0.006 * S, 1, 2.5);
  const sideApronGeo = makeRoundedBox(0.032 * S, L.apronH, L.legZ * 2 + 0.01 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const flank = makeMesh(`bench_apron_front_${sx > 0 ? 'l' : 'r'}`, frontFlankGeo, matWood);
    flank.position.set(sx * (L.drawerBayW * 0.5 + sideApronW * 0.5 - 0.01 * S), L.drawerY, L.legZ);
    animGroup.add(flank);

    const sideAp = makeMesh(`bench_apron_side_${sx > 0 ? 'l' : 'r'}`, sideApronGeo, matWood);
    sideAp.position.set(sx * L.legX, L.drawerY, 0);
    animGroup.add(sideAp);
  }
  frontFlankGeo.dispose(); sideApronGeo.dispose();

  // Rear recessed wainscoting panel (-Z) + leather blueprint tube for BACK 3/4 polish
  const rearPanelGeo = makeRecessedPanel(L.legX * 2 - 0.02 * S, L.apronH, 0.038 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('bench_rear_wainscot', rearPanelGeo, matWood));
  rearPanel.position.set(0, L.drawerY, -L.legZ);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const tubeGeo = makeLatheProfile([
    [0, -0.19 * S], [0.026 * S, -0.19 * S], [0.028 * S, -0.16 * S],
    [0.024 * S, -0.15 * S], [0.024 * S, 0.15 * S],
    [0.028 * S, 0.16 * S], [0.026 * S, 0.19 * S], [0, 0.19 * S]
  ], 12);
  const scrollTube = makeMesh('bench_rear_scroll_tube', tubeGeo, matLeather);
  scrollTube.rotation.z = Math.PI * 0.5;
  scrollTube.position.set(0.08 * S, L.drawerY, -L.legZ - 0.036 * S);
  animGroup.add(scrollTube);
  tubeGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.056 * S, 0.005 * S, 1, 2.5));
  for (const [si, sx] of [[1, -0.05 * S], [2, 0.21 * S]]) {
    const strap = makeMesh(`bench_rear_tube_strap_${si}`, strapGeo, matBrass);
    strap.position.set(sx, L.drawerY, -L.legZ - 0.028 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // 4. Sliding Gem-Sorting Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.30 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.26 * S]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('bench_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const drawerFace = makeMesh('bench_drawer_face', drawerFaceGeo, matWoodDark);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.drawerW - 0.044 * S, 0.012 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.2);
  const velvetPad = makeMesh('bench_drawer_velvet', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, -L.drawerH * 0.22, 0);
  drawerOffset.add(velvetPad);
  velvetPadGeo.dispose();

  // Drawer internal dividers & sorted gems
  const divGeo = makeRoundedBox(0.010 * S, L.drawerH * 0.52, L.drawerD - 0.044 * S, 0.002 * S, 1, 2.2);
  for (const dx of [-L.drawerW * 0.16, L.drawerW * 0.16]) {
    const div = makeMesh(`bench_drawer_divider_${dx > 0 ? 'l' : 'r'}`, divGeo, matWoodDark);
    div.position.set(dx, -L.drawerH * 0.04, 0);
    drawerOffset.add(div);
  }
  divGeo.dispose();

  const drawerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (const [gi, gx, gz, useAlt] of [
    [1, -L.drawerW * 0.28, 0.04 * S, false],
    [2, -L.drawerW * 0.24, -0.05 * S, true],
    [3, 0.02 * S, 0.03 * S, false],
    [4, L.drawerW * 0.28, 0.02 * S, true]
  ]) {
    const dg = makeMesh(`bench_drawer_gem_${gi}`, drawerGemGeo, useAlt ? matGemAlt : matGem, false);
    dg.position.set(gx, -L.drawerH * 0.08, gz);
    dg.rotation.set(0.4 * gi, 0.8 * gi, 0.2 * gi);
    drawerOffset.add(dg);
  }
  drawerGemGeo.dispose();

  // Sculpted brass drawer pull handle + label plate
  const pullGeo = makeTaperedTube([
    [-0.068 * S, 0, 0],
    [-0.052 * S, 0, 0.028 * S],
    [0, 0, 0.034 * S],
    [0.052 * S, 0, 0.028 * S],
    [0.068 * S, 0, 0]
  ], 0.009 * S, 12, 8);
  const drawerPull = makeMesh('bench_drawer_pull', pullGeo, matBrass);
  drawerPull.position.set(0, -0.012 * S, L.drawerD * 0.5 + 0.016 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const labelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const labelFrame = makeMesh('bench_drawer_label_frame', labelFrameGeo, matBrass);
  mountOnBounds(labelFrame, drawerFace, '+z', 0.002 * S, [0, 0.032 * S, 0], drawerOffset);
  labelFrameGeo.dispose();

  const matDrawerDecal = makeCanvasDecal('mat_drawer_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F7E3B5';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GEMS', w * 0.5, h * 0.52, w - 24);
  }, { width: 128, height: 48, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('bench_drawer_label_decal', labelFrame, matDrawerDecal, [0.092 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: drawerOffset
  });

  // 5. Jeweler's Front V-Notch Bench Pin, Iron C-Clamp & Leather Work Mat
  const pinPts = [
    [-0.064 * S, -0.02 * S], [0.064 * S, -0.02 * S],
    [0.054 * S, 0.135 * S], [0.024 * S, 0.135 * S],
    [0, 0.075 * S], [-0.024 * S, 0.135 * S], [-0.054 * S, 0.135 * S]
  ];
  const benchPinGeo = makeBeveledExtrude(pinPts, 0.022 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const benchPin = markNamedPart(makeMesh('bench_jeweler_pin', benchPinGeo, matWood));
  benchPin.position.set(0, L.tableY - 0.008 * S, L.benchD * 0.5 - 0.015 * S);
  animGroup.add(benchPin);
  benchPinGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.096 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const pinClamp = makeMesh('bench_pin_clamp', clampGeo, matIron);
  pinClamp.position.set(0, L.tableY - L.topThick * 0.5 - 0.004 * S, L.benchD * 0.5 + 0.006 * S);
  animGroup.add(pinClamp);
  clampGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.007 * S, 0.016 * S], [0.007 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  const thumbScrew = makeMesh('bench_pin_thumbscrew', thumbScrewGeo, matBrass);
  thumbScrew.position.set(0, L.tableY - L.topThick - 0.054 * S, L.benchD * 0.5 + 0.014 * S);
  animGroup.add(thumbScrew);
  thumbScrewGeo.dispose();

  // Center leather work mat + gem-cutting blueprint parchment
  const matW = L.benchW * 0.38;
  const matD = 0.34 * S;
  const workMatGeo = makeRoundedBox(matW, 0.008 * S, matD, 0.003 * S, 1, 2.2);
  const workMat = markNamedPart(makeMesh('bench_leather_mat', workMatGeo, matLeather));
  workMat.position.set(0, L.tableY + 0.002 * S, 0.05 * S);
  animGroup.add(workMat);
  workMatGeo.dispose();

  const blueprintGeo = makeRoundedBox(0.19 * S, 0.005 * S, 0.14 * S, 0.002 * S, 1, 2.2);
  const blueprintSheet = makeMesh('bench_blueprint_sheet', blueprintGeo, matStone);
  blueprintSheet.position.set(-0.08 * S, L.tableY + 0.007 * S, 0.04 * S);
  blueprintSheet.rotation.y = 0.14;
  animGroup.add(blueprintSheet);
  blueprintGeo.dispose();

  const matBlueprintDecal = makeCanvasDecal('mat_gem_blueprint_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4C2A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.32, h * 0.25);
    ctx2d.lineTo(w * 0.48, h * 0.50);
    ctx2d.lineTo(w * 0.32, h * 0.75);
    ctx2d.lineTo(w * 0.16, h * 0.50);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h * 0.48, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A3118';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FACET 58°', w * 0.72, h * 0.82, w * 0.44);
  }, { width: 256, height: 192, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('bench_blueprint_decal', blueprintSheet, matBlueprintDecal, [0.178 * S, 0.128 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: blueprintSheet
  });

  // Hero work-in-progress faceted gem + brass ring setting on the mat
  const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const heroGem = markNamedPart(makeMesh('bench_hero_gem', heroGemGeo, matGem, false));
  heroGem.position.set(0.08 * S, L.tableY + 0.032 * S, 0.07 * S);
  heroGem.rotation.set(0.25, 0.65, 0.18);
  animGroup.add(heroGem);
  heroGemGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
  const heroRing = makeMesh('bench_work_ring', ringGeo, matBrass);
  heroRing.rotation.x = Math.PI * 0.5;
  heroRing.position.set(0.03 * S, L.tableY + 0.011 * S, 0.14 * S);
  animGroup.add(heroRing);
  ringGeo.dispose();

  // 6. Left-Side Lapidary Gem-Faceting Wheel Assembly (Rotary Joint)
  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.20 * S, 0.008 * S, 1, 2.8));
  const wheelBase = markNamedPart(makeMesh('lapidary_wheel_base', cradleBaseGeo, matIron));
  wheelBase.position.set(L.wheelX, L.tableY + 0.012 * S, L.wheelZ);
  animGroup.add(wheelBase);
  cradleBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.055 * S, 0], [0.055 * S, 0], [0.028 * S, 0.14 * S], [-0.028 * S, 0.14 * S]
  ], 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`lapidary_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
    cheek.position.set(L.wheelX + sx * 0.052 * S, L.tableY + 0.022 * S, L.wheelZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const wheelAxleY = L.tableY + 0.135 * S;
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', animGroup, [L.wheelX, wheelAxleY, L.wheelZ], {
    role: 'lapidary_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const wheelDiskGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rWheel * 0.92, -0.026 * S], [L.rWheel, -0.018 * S],
    [L.rWheel, 0.018 * S], [L.rWheel * 0.92, 0.026 * S], [0, 0.026 * S]
  ], 20);
  const wheelDisk = markNamedPart(makeMesh('lapidary_stone_wheel', wheelDiskGeo, matStone));
  wheelDisk.rotation.z = Math.PI * 0.5;
  wheelPivot.add(wheelDisk);
  wheelDiskGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.072 * S], [0.014 * S, -0.072 * S], [0.024 * S, -0.032 * S],
    [0.024 * S, 0.032 * S], [0.014 * S, 0.072 * S], [0, 0.072 * S]
  ], 12));
  const wheelHub = makeMesh('lapidary_wheel_hub', hubGeo, matBrass);
  wheelHub.rotation.z = Math.PI * 0.5;
  wheelPivot.add(wheelHub);
  hubGeo.dispose();

  const crankArm = makeStrutBetween('lapidary_crank_arm', [-0.068 * S, 0, 0], [-0.076 * S, 0.065 * S, 0.028 * S], 0.009 * S, matBrass, {
    embed: 0.008 * S, parent: wheelPivot
  });
  void crankArm;
  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.014 * S, 0.028 * S], [0.010 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const crankGrip = makeMesh('lapidary_crank_grip', crankGripGeo, matWoodDark);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.072 * S, 0.065 * S, 0.028 * S);
  wheelPivot.add(crankGrip);
  crankGripGeo.dispose();

  // Miniature Jeweler's Horn Anvil & Ring Mandrel (Front-Left)
  const stumpGeo = makeLatheProfile([
    [0, 0], [0.066 * S, 0], [0.062 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const anvilStump = makeMesh('bench_anvil_stump', stumpGeo, matWoodDark);
  anvilStump.position.set(L.wheelX + 0.02 * S, L.tableY - 0.004 * S, 0.19 * S);
  animGroup.add(anvilStump);
  stumpGeo.dispose();

  const anvilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, 0], [0.048 * S, 0], [0.032 * S, 0.032 * S],
    [0.076 * S, 0.056 * S], [0.072 * S, 0.068 * S],
    [-0.064 * S, 0.068 * S], [-0.046 * S, 0.036 * S]
  ], 0.044 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const jewelerAnvil = markNamedPart(makeMesh('bench_mini_anvil', anvilGeo, matIron));
  jewelerAnvil.position.set(L.wheelX + 0.02 * S, L.tableY + 0.058 * S, 0.19 * S);
  jewelerAnvil.rotation.y = 0.22;
  animGroup.add(jewelerAnvil);
  anvilGeo.dispose();

  // 7. Right-Side Articulated Brass Magnifying Loupe & Banker Lamp
  const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S],
    [0.042 * S, 0.036 * S], [0.024 * S, 0.078 * S], [0, 0.078 * S]
  ], 16));
  const lampBase = markNamedPart(makeMesh('lamp_brass_base', lampBaseGeo, matBrass));
  lampBase.position.set(L.lampX, L.tableY - 0.004 * S, L.lampZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampPivot = markNamedPart(mountPivotAtLocal('lamp_arm_pivot', animGroup, [L.lampX, L.tableY + 0.072 * S, L.lampZ], {
    role: 'lamp_articulation',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 34] },
    defaultOpenRatio: openAmount
  }));
  const lampOffset = makeOffsetGroup(lampPivot, 'lamp_arm_offset', { rot: [openAmount * 0.26, 0, 0] });

  makeStrutBetween('lamp_lower_arm', [0, 0, 0], [-0.035 * S, 0.21 * S, 0.04 * S], 0.011 * S, matBrass, { embed: 0.010 * S, parent: lampOffset });
  const elbowJoint = makeMesh('lamp_elbow_knuckle', new THREE.SphereGeometry(0.020 * S, 10, 8), matIron);
  elbowJoint.position.set(-0.035 * S, 0.21 * S, 0.04 * S);
  lampOffset.add(elbowJoint);

  makeStrutBetween('lamp_upper_arm', [-0.035 * S, 0.21 * S, 0.04 * S], [-0.11 * S, 0.29 * S, 0.12 * S], 0.010 * S, matBrass, { embed: 0.010 * S, parent: lampOffset });

  // Brass lamp shade hood + glowing bulb
  const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.062 * S], [0.022 * S, 0.058 * S], [0.056 * S, 0.036 * S],
    [0.074 * S, 0], [0.068 * S, 0], [0.048 * S, 0.032 * S], [0, 0.052 * S]
  ], 18));
  const lampShade = markNamedPart(makeMesh('lamp_brass_shade', shadeGeo, matBrass));
  lampShade.position.set(-0.11 * S, 0.24 * S, 0.12 * S);
  lampShade.rotation.set(0.28, 0, 0.24);
  lampOffset.add(lampShade);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
  const lampBulb = makeMesh('lamp_glow_bulb', bulbGeo, matBulb, false);
  lampBulb.position.set(-0.11 * S, 0.252 * S, 0.125 * S);
  lampOffset.add(lampBulb);
  bulbGeo.dispose();

  // Magnifying loupe ring suspended from the elbow
  makeStrutBetween('loupe_arm', [-0.035 * S, 0.21 * S, 0.04 * S], [-0.14 * S, 0.14 * S, 0.13 * S], 0.007 * S, matBrass, { embed: 0.008 * S, parent: lampOffset });
  const rLens = 0.056 * S;
  const loupeRim = makeMesh('loupe_brass_rim', new THREE.TorusGeometry(rLens, 0.008 * S, 8, 20), matBrass);
  loupeRim.position.set(-0.18 * S, 0.125 * S, 0.155 * S);
  loupeRim.rotation.set(Math.PI * 0.44, 0.15, -0.18);
  lampOffset.add(loupeRim);

  const lensGeo = makeLatheProfile([
    [0, -0.005 * S], [rLens * 0.94, -0.002 * S], [rLens * 0.94, 0.002 * S], [0, 0.005 * S]
  ], 18);
  const loupeLens = makeMesh('loupe_glass_lens', lensGeo, matGlass, false);
  loupeLens.position.copy(loupeRim.position);
  loupeLens.rotation.set(loupeRim.rotation.x - Math.PI * 0.5, loupeRim.rotation.y, loupeRim.rotation.z);
  lampOffset.add(loupeLens);
  lensGeo.dispose();

  // 8. Front-Right Openable Velvet Gem Coffer (Hinged Lid Joint)
  const gemBoxBaseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.016 * S, L.boxH * 0.70, 0.004 * S, { upAxis: '+y' });
  const gemBoxBase = markNamedPart(makeMesh('gem_coffer_base', gemBoxBaseGeo, matWoodDark));
  gemBoxBase.position.set(L.boxX, L.tableY + L.boxH * 0.5 - 0.004 * S, L.boxZ);
  animGroup.add(gemBoxBase);
  gemBoxBaseGeo.dispose();

  const cofferCushionGeo = makeRoundedBox(L.boxW - 0.038 * S, 0.018 * S, L.boxD - 0.038 * S, 0.004 * S, 1, 2.2);
  const cofferCushion = makeMesh('gem_coffer_cushion', cofferCushionGeo, matVelvet);
  cofferCushion.position.set(L.boxX, L.tableY + L.boxH * 0.44, L.boxZ);
  animGroup.add(cofferCushion);
  cofferCushionGeo.dispose();

  const cofferGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const cofferGem = makeMesh('gem_coffer_prism', cofferGemGeo, matGem, false);
  cofferGem.position.set(L.boxX, L.tableY + L.boxH * 0.72, L.boxZ);
  cofferGem.rotation.set(0.2, 0.5, 0.1);
  animGroup.add(cofferGem);
  cofferGemGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.boxX, L.tableY + L.boxH - 0.004 * S, L.boxZ - L.boxD * 0.5], {
    role: 'coffer_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const cofferLidGeo = makeVaultedChestBox(L.boxW, L.boxW * 1.02, 0.028 * S, L.boxD, L.boxD * 1.02, 0.024 * S, {
    hollow: true, wallThickness: 0.012 * S
  });
  const cofferLid = markNamedPart(makeMesh('gem_coffer_lid', cofferLidGeo, matWoodDark));
  cofferLid.position.set(0, 0.014 * S, L.boxD * 0.5);
  lidOffset.add(cofferLid);
  cofferLidGeo.dispose();

  const cofferClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const cofferClasp = makeMesh('gem_coffer_clasp', cofferClaspGeo, matBrass);
  cofferClasp.position.set(0, 0.0, L.boxD + 0.004 * S);
  lidOffset.add(cofferClasp);
  cofferClaspGeo.dispose();

  // 9. Optional Upper Tool Hutch, Gem Vials, Hanging Tools & Guild Plaque
  if (hasUpperHutch) {
    const postW = 0.044 * S;
    const postGeo = makeRoundedBox(postW, L.hutchH, L.hutchD - 0.012 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const post = makeMesh(`hutch_upright_${sx > 0 ? 'l' : 'r'}`, postGeo, matWoodDark);
      post.position.set(sx * (L.hutchW * 0.5 - postW * 0.5), L.tableY + L.hutchH * 0.5 - 0.010 * S, L.hutchZ);
      animGroup.add(post);
    }
    postGeo.dispose();

    const hutchBackGeo = makeRecessedPanel(L.hutchW - postW * 1.6, L.hutchH - 0.03 * S, 0.034 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
    const hutchBack = markNamedPart(makeMesh('hutch_backboard', hutchBackGeo, matWood));
    hutchBack.position.set(0, L.tableY + L.hutchH * 0.5 - 0.008 * S, L.hutchZ - L.hutchD * 0.5 + 0.022 * S);
    animGroup.add(hutchBack);
    hutchBackGeo.dispose();

    const shelfGeo = makeRoundedBox(L.hutchW - postW, 0.030 * S, L.hutchD - 0.018 * S, 0.007 * S, 1, 2.4);
    const midShelf = markNamedPart(makeMesh('hutch_mid_shelf', shelfGeo, matWood));
    midShelf.position.set(0, L.hutchShelfY, L.hutchZ + 0.004 * S);
    animGroup.add(midShelf);
    shelfGeo.dispose();

    const corniceGeo = makeRoundedBox(L.hutchW + 0.044 * S, 0.042 * S, L.hutchD + 0.028 * S, 0.009 * S, 2, 2.5);
    const hutchCornice = markNamedPart(makeMesh('hutch_top_cornice', corniceGeo, matWoodDark));
    hutchCornice.position.set(0, L.hutchTopY - 0.016 * S, L.hutchZ + 0.006 * S);
    animGroup.add(hutchCornice);
    corniceGeo.dispose();

    // Brass guard rail along the mid shelf
    makeStrutBetween('hutch_shelf_rail', [-(L.hutchW * 0.45), L.hutchShelfY + 0.036 * S, L.hutchZ + L.hutchD * 0.42], [L.hutchW * 0.45, L.hutchShelfY + 0.036 * S, L.hutchZ + L.hutchD * 0.42], 0.006 * S, matBrass, { embed: 0.008 * S, parent: animGroup });

    // Front Guild Signboard Plaque on top cornice
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const guildPlaque = markNamedPart(makeMesh('hutch_guild_plaque', plaqueGeo, matBrass));
    guildPlaque.position.set(0, L.hutchTopY + 0.028 * S, L.hutchZ + L.hutchD * 0.42);
    animGroup.add(guildPlaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_guild_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#332012';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8BC52';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF2D2';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LAPIDARY', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('hutch_guild_plaque_decal', guildPlaque, matPlaqueDecal, [0.285 * S, 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // 3 Apothecary Glass Gem-Dust Vials on the mid shelf (left side)
    const rVial = 0.024 * S;
    const vialGlassGeo = makeLatheProfile([
      [0, 0], [rVial, 0], [rVial, 0.068 * S], [rVial * 0.56, 0.088 * S],
      [rVial * 0.66, 0.098 * S], [0, 0.098 * S]
    ], 12);
    const vialCoreGeo = makeLatheProfile([
      [0, 0.006 * S], [rVial * 0.78, 0.006 * S], [rVial * 0.78, 0.054 * S], [0, 0.054 * S]
    ], 10);
    const corkGeo = makeLatheProfile([
      [0, 0], [rVial * 0.44, 0], [rVial * 0.52, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (const [vi, vx, useGemMat] of [[1, -L.hutchW * 0.34, true], [2, -L.hutchW * 0.25, false], [3, -L.hutchW * 0.16, true]]) {
      const vy = L.hutchShelfY + 0.012 * S;
      const vz = L.hutchZ + 0.012 * S;
      const vCore = makeMesh(`hutch_vial_dust_${vi}`, vialCoreGeo, useGemMat ? matGem : matGemAlt, false);
      vCore.position.set(vx, vy, vz);
      animGroup.add(vCore);

      const vGlass = makeMesh(`hutch_vial_glass_${vi}`, vialGlassGeo, matGlass, false);
      vGlass.position.set(vx, vy, vz);
      animGroup.add(vGlass);

      const vCork = makeMesh(`hutch_vial_cork_${vi}`, corkGeo, matWood);
      vCork.position.set(vx, vy + 0.092 * S, vz);
      animGroup.add(vCork);
    }
    vialGlassGeo.dispose(); vialCoreGeo.dispose(); corkGeo.dispose();

    // Raw Crystal Cluster Display on mid shelf (right side)
    const standGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.044 * S, 0.018 * S], [0, 0.018 * S]
    ], 12));
    const crystalStand = makeMesh('hutch_crystal_stand', standGeo, matBrass);
    crystalStand.position.set(L.hutchW * 0.26, L.hutchShelfY + 0.012 * S, L.hutchZ + 0.012 * S);
    animGroup.add(crystalStand);
    standGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.072 * S], [0, 0.105 * S]
    ], 6)));
    for (const [ci, cx, cz, rx, rz, sc] of [
      [1, 0, 0, 0.05, -0.04, 1.0],
      [2, -0.018 * S, 0.010 * S, 0.18, 0.28, 0.76],
      [3, 0.020 * S, -0.008 * S, -0.16, -0.24, 0.68]
    ]) {
      const shard = makeMesh(`hutch_crystal_shard_${ci}`, shardGeo, ci === 2 ? matGemAlt : matGem, false);
      shard.position.set(crystalStand.position.x + cx, L.hutchShelfY + 0.024 * S, crystalStand.position.z + cz);
      shard.rotation.set(rx, ci * 0.9, rz);
      shard.scale.setScalar(sc);
      animGroup.add(shard);
    }
    shardGeo.dispose();

    // Hanging Tool Rack Bar below mid shelf (hammer, file, brass calipers)
    const rackY = L.tableY + 0.16 * S;
    const rackZ = L.hutchZ - L.hutchD * 0.5 + 0.048 * S;
    makeStrutBetween('hutch_tool_bar', [-0.22 * S, rackY, rackZ], [0.22 * S, rackY, rackZ], 0.007 * S, matIron, { embed: 0.008 * S, parent: animGroup });

    const toolHandleGeo = makeLatheProfile([[0, -0.09 * S], [0.009 * S, -0.09 * S], [0.007 * S, 0.01 * S], [0, 0.01 * S]], 8);
    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.020 * S, 0.004 * S, 1, 2.6));
    const hammerHandle = makeMesh('hutch_tool_hammer_handle', toolHandleGeo, matWoodDark);
    hammerHandle.position.set(-0.12 * S, rackY - 0.005 * S, rackZ + 0.008 * S);
    hammerHandle.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(hammerHandle);

    const hammerHead = makeMesh('hutch_tool_hammer_head', hammerHeadGeo, matBrass);
    hammerHead.position.set(-0.12 * S, rackY - 0.004 * S, rackZ + 0.008 * S);
    animGroup.add(hammerHead);

    const fileBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.095 * S, 0.006 * S, 0.002 * S, 1, 2.4));
    const fileTool = makeMesh('hutch_tool_file', fileBladeGeo, matIron);
    fileTool.position.set(0.0, rackY - 0.055 * S, rackZ + 0.008 * S);
    animGroup.add(fileTool);

    const caliperTool = makeMesh('hutch_tool_calipers', new THREE.TorusGeometry(0.032 * S, 0.005 * S, 6, 12, Math.PI * 1.45), matBrass);
    caliperTool.position.set(0.12 * S, rackY - 0.036 * S, rackZ + 0.008 * S);
    caliperTool.rotation.z = -Math.PI * 0.72;
    animGroup.add(caliperTool);

    toolHandleGeo.dispose(); hammerHeadGeo.dispose(); fileBladeGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Colliders
  addSocket('tabletop_center', animGroup, [0, L.tableY + 0.012 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [
    0,
    hasUpperHutch ? L.hutchTopY + 0.006 * S : L.tableY + 0.006 * S,
    hasUpperHutch ? L.hutchZ : -L.benchD * 0.26
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_bench_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.tableY * 0.5, 0],
    halfExtents: [L.benchW * 0.5, L.tableY * 0.5, L.benchD * 0.5],
    layer: 'prop'
  });
  if (hasUpperHutch) {
    addCollider({
      name: 'col_bench_hutch',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.tableY + L.hutchH * 0.5, L.hutchZ],
      halfExtents: [L.hutchW * 0.52, L.hutchH * 0.52, L.hutchD * 0.55],
      layer: 'prop'
    });
  }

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