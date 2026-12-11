// Asset: gothic_alchemy_bench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Gothic alchemy crafting workbench with recessed reagent drawer, hinged specimen coffer,
// brass alembic distiller, transmutation circle decal, and optional pointed-arch apothecary hutch.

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
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'emissive_night', 'customizable_colorway'],
  sceneTags: ['gothic', 'alchemy', 'bench', 'crafting', 'potion', 'arcane', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left-center tabletop distillation pad for flasks, cauldrons, or alembic rigs',
    slot_2: 'Right-center tabletop transmutation workspace for tomes, mortars, or potions',
    interior_socket: 'Inside sliding front reagent drawer for bottled herbs, scrolls, or keys',
    top_stack: 'Upper shelf crown or rear deck for candles, skulls, or alchemical curios'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_walnut',
      options: ['obsidian_walnut', 'cathedral_stone', 'crimson_coven']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 1.92,
      step: 0.06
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
      label: 'Obsidian Walnut Bench',
      values: { colorway: 'obsidian_walnut', accentColor: '', benchWidth: 1.56, hasUpperRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Table',
      values: { colorway: 'cathedral_stone', accentColor: '', benchWidth: 1.20, hasUpperRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Coven Apothecary',
      values: { colorway: 'crimson_coven', accentColor: '#FF3B6B', benchWidth: 1.92, hasUpperRack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Arcane Brew',
      values: { colorway: 'obsidian_walnut', accentColor: '#00E5FF', benchWidth: 1.62, hasUpperRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Cathedral Desk',
      values: { colorway: 'cathedral_stone', accentColor: '#FF9E2C', benchWidth: 1.44, hasUpperRack: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_potion_rack',
    'alchemical_cauldron_stand',
    'arcane_grimoire_lectern',
    'wrought_iron_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_walnut', 'cathedral_stone', 'crimson_coven'], 'obsidian_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.20, 1.92, 1.56);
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
    obsidian_walnut: {
      wood: '#5C3B24', stone: '#5A616E', iron: '#353C46', brass: '#D4A24C',
      cloth: '#6E2335', leather: '#4B2E1B', parchment: '#EFE4CE', elixir: '#3CE87A', flame: '#FF9E2C'
    },
    cathedral_stone: {
      wood: '#7A5435', stone: '#868C96', iron: '#3C434E', brass: '#DFB354',
      cloth: '#2E4A7D', leather: '#5A3A22', parchment: '#F2E8D5', elixir: '#00E5FF', flame: '#FFAE42'
    },
    crimson_coven: {
      wood: '#4B2824', stone: '#4B4F5A', iron: '#2E323B', brass: '#D88F46',
      cloth: '#8F1F32', leather: '#3F211B', parchment: '#EBDEC5', elixir: '#FF3B6B', flame: '#FF8C2A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_walnut;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const tableW = benchWidth * S;
  const tableD = 0.74 * S;
  const tableH = 0.86 * S;
  const topThick = 0.072 * S;
  const plinthH = 0.064 * S;
  const legW = 0.135 * S;
  const legD = 0.58 * S;
  const legInsetX = tableW * 0.5 - 0.16 * S;
  const lowerShelfY = 0.23 * S;
  const lowerShelfThick = 0.036 * S;
  const apronH = 0.195 * S;
  const apronD = 0.62 * S;
  const apronW = Math.max(0.56 * S, (legInsetX - legW * 0.5) * 2 + 0.02 * S);
  const apronTopY = tableH - topThick;
  const apronCenterY = apronTopY - apronH * 0.5;
  const drawerW = Math.min(0.62 * S, apronW - 0.14 * S);
  const drawerH = apronH - 0.052 * S;
  const drawerD = 0.42 * S;
  const drawerSlideMax = 0.26 * S;
  const padW = tableW - 0.16 * S;
  const padD = tableD - 0.14 * S;
  const padThick = 0.014 * S;
  const workTopY = tableH + padThick;
  const rackD = 0.21 * S;
  const rackH = 0.78 * S;
  const rackW = tableW - 0.10 * S;
  const rackZ = -tableD * 0.5 + rackD * 0.5 + 0.012 * S;
  const cofferW = 0.27 * S;
  const cofferH = 0.11 * S;
  const cofferD = 0.19 * S;
  const cofferLidH = 0.045 * S;
  const cofferArchH = 0.036 * S;
  const cofferX = tableW * 0.28;
  const cofferZ = hasUpperRack ? (rackZ + rackD * 0.5 + cofferD * 0.5 + 0.08 * S) : (-tableD * 0.14);
  const smoothN = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, tableW, tableD, tableH, topThick, plinthH, legW, legD, legInsetX,
    lowerShelfY, lowerShelfThick, apronH, apronD, apronW, apronTopY, apronCenterY,
    drawerW, drawerH, drawerD, drawerSlideMax, padW, padD, padThick, workTopY,
    rackD, rackH, rackW, rackZ, hasUpperRack,
    cofferW, cofferH, cofferD, cofferLidH, cofferArchH, cofferX, cofferZ, smoothN
  });

  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_bench_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_bench_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_bench_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matParchment = makeMat('mat_bench_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.82, metalness: 0.0
  });
  const matWax = makeMat('mat_bench_wax', 'secondary_trim', {
    color: '#F3E7CC', roughness: 0.58, metalness: 0.0
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matElixir = makeMat('mat_bench_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.12, metalness: 0.12,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.28,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_bench_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.0,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.55,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_walnut;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_stone) matByName.mat_bench_stone.color.set(p.stone);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_cloth) matByName.mat_bench_cloth.color.set(p.cloth);
    if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
    if (matByName.mat_bench_parchment) matByName.mat_bench_parchment.color.set(p.parchment);
    if (matByName.mat_bench_elixir) {
      matByName.mat_bench_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_bench_elixir, eHex, 0.28);
      setNightEmissive(matByName.mat_bench_elixir, eHex, 1.45);
    }
    if (matByName.mat_bench_flame) {
      matByName.mat_bench_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_bench_flame, p.flame, 0.55);
      setNightEmissive(matByName.mat_bench_flame, p.flame, 1.85);
    }
  });

  // --- 1. Primary Structural Trestle Legs, Stone Plinths & Lower Shelf ---
  const benchBaseGroup = makeGroup('bench_structure');
  animGroup.add(benchBaseGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.08 * S, L.plinthH, L.legD + 0.08 * S, 0.014 * S, 2, L.smoothN, 0.92));
  const legColH = L.tableH - L.topThick - L.plinthH + 0.016 * S;
  const legColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, legColH, L.legD - 0.04 * S, 0.016 * S, 2, L.smoothN));
  const archCutPts = [
    [-L.legD * 0.34, 0], [L.legD * 0.34, 0], [L.legD * 0.30, 0.14 * S],
    [0, 0.24 * S], [-L.legD * 0.30, 0.14 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archCutPts, L.legW + 0.024 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sideIdx === 0 ? 'r' : 'l';
    const px = sx * L.legInsetX;

    const plinth = markNamedPart(makeMesh(`bench_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    benchBaseGroup.add(plinth);

    const col = markNamedPart(makeMesh(`bench_leg_${tag}`, legColGeo, matWood));
    col.position.set(px, L.plinthH + legColH * 0.5 - 0.008 * S, 0);
    benchBaseGroup.add(col);

    const buttress = makeMesh(`bench_leg_buttress_${tag}`, buttressGeo, matStone);
    buttress.position.set(px, L.plinthH + 0.015 * S, 0);
    benchBaseGroup.add(buttress);

    const footStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.022 * S, 0.042 * S, L.legD - 0.018 * S, 0.008 * S, 1, 2.8));
    const footStrap = makeMesh(`bench_leg_band_${tag}`, footStrapGeo, matIron);
    footStrap.position.set(px, L.apronTopY - 0.09 * S, 0);
    benchBaseGroup.add(footStrap);
    footStrapGeo.dispose();
  }
  plinthGeo.dispose();
  legColGeo.dispose();
  buttressGeo.dispose();

  const lowerShelfW = L.legInsetX * 2 - L.legW + 0.03 * S;
  const lowerShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowerShelfW, L.lowerShelfThick, L.legD - 0.12 * S, 0.010 * S, 2, L.smoothN));
  const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', lowerShelfGeo, matWood));
  lowerShelf.position.set(0, L.lowerShelfY, 0);
  benchBaseGroup.add(lowerShelf);
  lowerShelfGeo.dispose();

  // Rear wrought-iron X-brace for Back-3/4 silhouette polish
  const braceZ = -L.legD * 0.40;
  makeStrutBetween('rear_brace_a', [-L.legInsetX + 0.03 * S, L.lowerShelfY + 0.02 * S, braceZ], [L.legInsetX - 0.03 * S, L.apronTopY - 0.04 * S, braceZ], 0.014 * S, matIron, { embed: 0.02 * S, parent: benchBaseGroup });
  makeStrutBetween('rear_brace_b', [L.legInsetX - 0.03 * S, L.lowerShelfY + 0.02 * S, braceZ - 0.014 * S], [-L.legInsetX + 0.03 * S, L.apronTopY - 0.04 * S, braceZ - 0.014 * S], 0.014 * S, matIron, { embed: 0.02 * S, parent: benchBaseGroup });

  const rearMedallionGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const rearMedallion = makeMesh('rear_brace_medallion', rearMedallionGeo, matBrass);
  rearMedallion.position.set(0, (L.lowerShelfY + L.apronTopY) * 0.5, braceZ - 0.007 * S);
  benchBaseGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  // --- 2. Recessed Apron Housing & Sliding Reagent Drawer (Prismatic Joint) ---
  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.055 * S, L.drawerD + 0.02 * S, 0.012 * S, { face: '+z' });
  const apronMesh = markNamedPart(makeMesh('bench_apron_housing', apronGeo, matWood));
  apronMesh.position.set(0, L.apronCenterY, 0);
  benchBaseGroup.add(apronMesh);
  apronGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, L.apronCenterY, L.apronD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('reagent_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, L.smoothN));
  const drawerFace = makeMesh('reagent_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.010 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerEscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.026 * S], [0.055 * S, 0.026 * S], [0.042 * S, -0.026 * S], [-0.042 * S, -0.026 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const drawerEsc = makeMesh('drawer_escutcheon', drawerEscGeo, matBrass);
  drawerEsc.position.set(0, 0, 0.024 * S);
  drawerOffset.add(drawerEsc);
  drawerEscGeo.dispose();

  const drawerPull = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matIron);
  drawerPull.position.set(0, -0.010 * S, 0.036 * S);
  drawerOffset.add(drawerPull);

  // Reagent vials + scroll tucked inside sliding drawer
  const rDrawerVial = 0.019 * S;
  const drawerVialGeo = makeLatheProfile([
    [0, 0], [rDrawerVial, 0], [rDrawerVial, 0.046 * S], [rDrawerVial * 0.45, 0.064 * S],
    [rDrawerVial * 0.52, 0.072 * S], [0, 0.072 * S]
  ], 10);
  const drawerVialCoreGeo = makeLatheProfile([
    [0, 0.004 * S], [rDrawerVial * 0.78, 0.004 * S], [rDrawerVial * 0.78, 0.038 * S], [0, 0.038 * S]
  ], 10);
  for (let vi = 0; vi < 3; vi++) {
    const vx = (-0.075 + vi * 0.052) * S;
    const vz = -0.11 * S - (vi % 2) * 0.04 * S;
    const vGlass = makeMesh(`drawer_vial_${vi + 1}`, drawerVialGeo, matGlass, false);
    vGlass.position.set(vx, -L.drawerH * 0.32, vz);
    drawerOffset.add(vGlass);
    const vCore = makeMesh(`drawer_vial_core_${vi + 1}`, drawerVialCoreGeo, matElixir, false);
    vCore.position.set(vx, -L.drawerH * 0.32, vz);
    drawerOffset.add(vCore);
  }
  drawerVialGeo.dispose();
  drawerVialCoreGeo.dispose();

  const scrollGeo = makeLatheProfile([
    [0, -0.08 * S], [0.018 * S, -0.08 * S], [0.018 * S, 0.08 * S], [0, 0.08 * S]
  ], 10);
  const scrollMesh = makeMesh('drawer_parchment_scroll', scrollGeo, matParchment);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.rotation.y = 0.18;
  scrollMesh.position.set(0.085 * S, -L.drawerH * 0.24, -0.14 * S);
  drawerOffset.add(scrollMesh);
  scrollGeo.dispose();

  // --- 3. Thick Chamfered Tabletop, Iron Corners & Stone Transmutation Work Pad ---
  const topSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, L.smoothN));
  const topSlab = markNamedPart(makeMesh('bench_tabletop', topSlabGeo, matWood));
  topSlab.position.set(0, L.tableH - L.topThick * 0.5, 0);
  benchBaseGroup.add(topSlab);
  topSlabGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padThick, L.padD, 0.008 * S, 2, 2.5));
  const padMesh = markNamedPart(makeMesh('bench_slate_pad', padGeo, matStone));
  padMesh.position.set(0, L.tableH + L.padThick * 0.5 - 0.002 * S, 0);
  benchBaseGroup.add(padMesh);
  padGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.topThick + 0.014 * S, 0.095 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`table_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matIron);
      cap.position.set(sx * (L.tableW * 0.5 - 0.036 * S), L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 - 0.036 * S));
      benchBaseGroup.add(cap);

      const riv = makeMesh(`table_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.tableW * 0.5 - 0.022 * S), L.tableH + 0.008 * S, sz * (L.tableD * 0.5 - 0.022 * S));
      benchBaseGroup.add(riv);
    }
  }
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // 512px Circular Arcane Transmutation Decal on the stone work pad
  const matRuneDecal = makeCanvasDecal('mat_transmutation_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const a1 = ((i + 2) / 6) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.moveTo(cx + Math.cos(a0) * rad * 0.80, cy + Math.sin(a0) * rad * 0.80);
      ctx2d.lineTo(cx + Math.cos(a1) * rad * 0.80, cy + Math.sin(a1) * rad * 0.80);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = elixirHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALCHEMIA', cx, cy + rad * 0.56, rad * 1.15);
  }, {
    size: 512, clipCircle: true, roughness: 0.35, metalness: 0.25,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.12,
    nightEmissive: elixirHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('transmutation_circle_decal', padMesh, matRuneDecal, [0.34 * S, 0.34 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0.02 * S, -0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 4. Left Tabletop Hero Cluster: Iron Brazier + Glass Alembic Distiller ---
  const alembicX = -L.tableW * 0.29;
  const alembicZ = hasUpperRack ? 0.06 * S : -0.02 * S;

  const brazierGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.095 * S, 0.032 * S], [0.072 * S, 0.056 * S], [0, 0.048 * S]
  ], 14);
  const brazier = markNamedPart(makeMesh('alembic_brazier', brazierGeo, matIron));
  brazier.position.set(alembicX, L.workTopY - 0.004 * S, alembicZ);
  animGroup.add(brazier);
  brazierGeo.dispose();

  const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
  const ember = makeMesh('brazier_arcane_ember', emberGeo, matFlame, false);
  ember.scale.set(1.1, 0.55, 1.1);
  ember.position.set(alembicX, L.workTopY + 0.046 * S, alembicZ);
  animGroup.add(ember);
  emberGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.076 * S, 0.009 * S, 8, 16);
  const tripodRing = makeMesh('alembic_tripod_ring', ringGeo, matBrass);
  tripodRing.rotation.x = Math.PI * 0.5;
  tripodRing.position.set(alembicX, L.workTopY + 0.135 * S, alembicZ);
  animGroup.add(tripodRing);
  ringGeo.dispose();

  for (let ti = 0; ti < 3; ti++) {
    const ang = (ti / 3) * Math.PI * 2 + 0.4;
    const pBot = [alembicX + Math.cos(ang) * 0.092 * S, L.workTopY - 0.006 * S, alembicZ + Math.sin(ang) * 0.092 * S];
    const pTop = [alembicX + Math.cos(ang) * 0.074 * S, L.workTopY + 0.138 * S, alembicZ + Math.sin(ang) * 0.074 * S];
    makeStrutBetween(`alembic_tripod_leg_${ti + 1}`, pBot, pTop, 0.009 * S, matIron, { embed: 0.012 * S, parent: animGroup });
  }

  const rRetort = 0.092 * S;
  const retortGlassGeo = makeLatheProfile([
    [0, 0], [rRetort * 0.55, 0.012 * S], [rRetort, 0.075 * S], [rRetort * 0.92, 0.145 * S],
    [rRetort * 0.34, 0.195 * S], [rRetort * 0.36, 0.255 * S], [0, 0.260 * S]
  ], 16);
  const retortFlask = markNamedPart(makeMesh('alembic_retort_flask', retortGlassGeo, matGlass, false));
  retortFlask.position.set(alembicX, L.workTopY + 0.115 * S, alembicZ);
  animGroup.add(retortFlask);
  retortGlassGeo.dispose();

  const retortLiquidGeo = makeLatheProfile([
    [0, 0.012 * S], [rRetort * 0.48, 0.020 * S], [rRetort * 0.84, 0.075 * S],
    [rRetort * 0.78, 0.112 * S], [0, 0.112 * S]
  ], 14);
  const retortLiquid = makeMesh('alembic_retort_elixir', retortLiquidGeo, matElixir, false);
  retortLiquid.position.set(alembicX, L.workTopY + 0.115 * S, alembicZ);
  animGroup.add(retortLiquid);
  retortLiquidGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.044 * S, 0.022 * S], [0.024 * S, 0.052 * S], [0, 0.056 * S]
  ], 12);
  const alembicCap = makeMesh('alembic_brass_cap', capGeo, matBrass);
  alembicCap.position.set(alembicX, L.workTopY + 0.362 * S, alembicZ);
  animGroup.add(alembicCap);
  capGeo.dispose();

  const recvX = alembicX + 0.205 * S;
  const recvZ = alembicZ + 0.055 * S;
  const tubePts = [
    [alembicX, L.workTopY + 0.405 * S, alembicZ],
    [alembicX + 0.065 * S, L.workTopY + 0.435 * S, alembicZ + 0.015 * S],
    [alembicX + 0.145 * S, L.workTopY + 0.335 * S, alembicZ + 0.038 * S],
    [recvX, L.workTopY + 0.225 * S, recvZ],
    [recvX, L.workTopY + 0.155 * S, recvZ]
  ];
  const condenserGeo = makeTaperedTube(tubePts, [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 18, 8);
  const condenserTube = markNamedPart(makeMesh('alembic_condenser_tube', condenserGeo, matBrass));
  animGroup.add(condenserTube);
  condenserGeo.dispose();

  const rRecv = 0.056 * S;
  const recvFlaskGeo = makeLatheProfile([
    [0, 0], [rRecv, 0], [rRecv * 0.88, 0.065 * S], [rRecv * 0.34, 0.132 * S],
    [rRecv * 0.38, 0.168 * S], [0, 0.168 * S]
  ], 14);
  const recvFlask = makeMesh('alembic_receiver_flask', recvFlaskGeo, matGlass, false);
  recvFlask.position.set(recvX, L.workTopY - 0.004 * S, recvZ);
  animGroup.add(recvFlask);
  recvFlaskGeo.dispose();

  const recvLiqGeo = makeLatheProfile([
    [0, 0.006 * S], [rRecv * 0.84, 0.006 * S], [rRecv * 0.72, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const recvLiq = makeMesh('alembic_receiver_elixir', recvLiqGeo, matElixir, false);
  recvLiq.position.set(recvX, L.workTopY - 0.004 * S, recvZ);
  animGroup.add(recvLiq);
  recvLiqGeo.dispose();

  // --- 5. Hinged Gothic Specimen Coffer on Right Tabletop (lid_pivot) ---
  const cofferBaseGeo = makeRecessedPanel(L.cofferW, L.cofferH, L.cofferD, 0.020 * S, L.cofferH * 0.72, 0.007 * S, { upAxis: '+y' });
  const cofferBase = markNamedPart(makeMesh('specimen_coffer_base', cofferBaseGeo, matWood));
  cofferBase.position.set(L.cofferX, L.workTopY + L.cofferH * 0.5 - 0.004 * S, L.cofferZ);
  animGroup.add(cofferBase);
  cofferBaseGeo.dispose();

  const cofferLiningGeo = makeRoundedBox(L.cofferW - 0.048 * S, 0.022 * S, L.cofferD - 0.048 * S, 0.004 * S, 1, 2.2);
  const cofferLining = makeMesh('specimen_coffer_velvet', cofferLiningGeo, matCloth);
  cofferLining.position.set(L.cofferX, L.workTopY + 0.032 * S, L.cofferZ);
  animGroup.add(cofferLining);
  cofferLiningGeo.dispose();

  const soulShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const soulShard = makeMesh('specimen_soul_shard', soulShardGeo, matElixir, false);
  soulShard.scale.set(0.85, 1.35, 0.85);
  soulShard.rotation.set(0.25, 0.6, 0.35);
  soulShard.position.set(L.cofferX, L.workTopY + 0.062 * S, L.cofferZ);
  animGroup.add(soulShard);
  soulShardGeo.dispose();

  const lidHingeY = L.workTopY + L.cofferH - 0.004 * S;
  const lidHingeZ = L.cofferZ - L.cofferD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.cofferX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const cofferLidGeo = makeVaultedChestBox(L.cofferW, L.cofferW * 1.02, L.cofferLidH, L.cofferD, L.cofferD * 1.02, L.cofferArchH, {
    hollow: true, wallThickness: 0.016 * S
  });
  const cofferLid = markNamedPart(makeMesh('specimen_coffer_lid', cofferLidGeo, matWood));
  cofferLid.position.set(0, L.cofferLidH * 0.5, L.cofferD * 0.5);
  lidOffset.add(cofferLid);
  cofferLidGeo.dispose();

  const cofferBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.024 * S, 0.026 * S, L.cofferLidH + 0.008 * S, L.cofferD + 0.012 * S, L.cofferD + 0.014 * S, L.cofferArchH + 0.008 * S, {
    hollow: true, wallThickness: 0.012 * S
  }));
  for (const [bi, bx] of [-L.cofferW * 0.30, L.cofferW * 0.30].entries()) {
    const band = makeMesh(`coffer_lid_band_${bi + 1}`, cofferBandGeo, matBrass);
    band.position.set(bx, L.cofferLidH * 0.5, L.cofferD * 0.5);
    lidOffset.add(band);
  }
  cofferBandGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const cofferClasp = makeMesh('coffer_front_clasp', claspGeo, matBrass);
  cofferClasp.position.set(0, -0.006 * S, L.cofferD + 0.008 * S);
  lidOffset.add(cofferClasp);
  claspGeo.dispose();

  // --- 6. Right-Front Tabletop Props: Mortar & Pestle, Grimoire & Twin Candles ---
  const mortarX = L.tableW * 0.34;
  const mortarZ = L.tableD * 0.25;
  const rMortar = 0.064 * S;
  const mortarGeo = makeLatheProfile([
    [0, 0], [rMortar * 0.62, 0], [rMortar * 0.72, 0.016 * S], [rMortar, 0.072 * S],
    [rMortar * 0.92, 0.088 * S], [rMortar * 0.68, 0.084 * S], [rMortar * 0.46, 0.032 * S], [0, 0.026 * S]
  ], 14);
  const mortarMesh = markNamedPart(makeMesh('stone_mortar', mortarGeo, matStone));
  mortarMesh.position.set(mortarX, L.workTopY - 0.004 * S, mortarZ);
  animGroup.add(mortarMesh);
  mortarGeo.dispose();

  const pestleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.006 * S], [0.020 * S, 0.032 * S], [0.012 * S, 0.085 * S], [0.015 * S, 0.132 * S], [0, 0.140 * S]
  ], 10);
  const pestleMesh = makeMesh('stone_pestle', pestleGeo, matWood);
  pestleMesh.position.set(mortarX + 0.006 * S, L.workTopY + 0.024 * S, mortarZ - 0.004 * S);
  pestleMesh.rotation.set(0.32, 0.4, -0.46);
  animGroup.add(pestleMesh);
  pestleGeo.dispose();

  // Leather Grimoire on lower shelf + twin gothic candlesticks on tabletop
  const bookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.18 * S, 0.008 * S, 1, 2.6));
  const book1 = makeMesh('lower_grimoire_1', bookGeo, matLeather);
  book1.position.set(L.tableW * 0.16, L.lowerShelfY + L.lowerShelfThick * 0.5 + 0.026 * S, 0.03 * S);
  book1.rotation.y = 0.14;
  animGroup.add(book1);
  const book2 = makeMesh('lower_grimoire_2', bookGeo, matCloth);
  book2.position.set(L.tableW * 0.15, L.lowerShelfY + L.lowerShelfThick * 0.5 + 0.080 * S, 0.01 * S);
  book2.rotation.y = -0.22;
  animGroup.add(book2);
  bookGeo.dispose();

  // Lower shelf chunky carboy jug
  const rCarboy = 0.095 * S;
  const carboyGeo = makeLatheProfile([
    [0, 0], [rCarboy * 0.72, 0], [rCarboy, 0.075 * S], [rCarboy * 0.96, 0.175 * S],
    [rCarboy * 0.34, 0.245 * S], [rCarboy * 0.38, 0.295 * S], [0, 0.295 * S]
  ], 14);
  const carboyMesh = markNamedPart(makeMesh('lower_carboy_jug', carboyGeo, matGlass, false));
  carboyMesh.position.set(-L.tableW * 0.18, L.lowerShelfY + L.lowerShelfThick * 0.5 - 0.004 * S, 0.02 * S);
  animGroup.add(carboyMesh);
  carboyGeo.dispose();

  const carboyLiqGeo = makeLatheProfile([
    [0, 0.010 * S], [rCarboy * 0.65, 0.010 * S], [rCarboy * 0.86, 0.075 * S],
    [rCarboy * 0.80, 0.145 * S], [0, 0.145 * S]
  ], 12);
  const carboyLiq = makeMesh('lower_carboy_elixir', carboyLiqGeo, matElixir, false);
  carboyLiq.position.set(-L.tableW * 0.18, L.lowerShelfY + L.lowerShelfThick * 0.5 - 0.004 * S, 0.02 * S);
  animGroup.add(carboyLiq);
  carboyLiqGeo.dispose();

  // Gothic Twin Candle Dish on front-left corner
  const candleBaseX = -L.tableW * 0.38;
  const candleBaseZ = L.tableD * 0.28;
  const dishGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.078 * S, 0.016 * S], [0.058 * S, 0.018 * S], [0, 0.012 * S]
  ], 12);
  const candleDish = makeMesh('gothic_candle_dish', dishGeo, matBrass);
  candleDish.position.set(candleBaseX, L.workTopY - 0.004 * S, candleBaseZ);
  animGroup.add(candleDish);
  dishGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.028 * S], [0, 0.044 * S]
  ], 8);
  for (const [ci, ox, oz, ch] of [[1, -0.020, -0.008, 0.125], [2, 0.022, 0.012, 0.088]]) {
    const rCandle = 0.018 * S;
    const cGeo = makeLatheProfile([
      [0, 0], [rCandle, 0], [rCandle * 0.94, ch * S], [0, ch * S]
    ], 10);
    const cMesh = makeMesh(`gothic_candle_${ci}`, cGeo, matWax);
    cMesh.position.set(candleBaseX + ox * S, L.workTopY + 0.010 * S, candleBaseZ + oz * S);
    animGroup.add(cMesh);
    cGeo.dispose();

    const fMesh = makeMesh(`gothic_candle_flame_${ci}`, flameGeo, matFlame, false);
    fMesh.position.set(candleBaseX + ox * S, L.workTopY + 0.010 * S + ch * S, candleBaseZ + oz * S);
    animGroup.add(fMesh);
  }
  flameGeo.dispose();

  // --- 7. Structure Knob: Gothic Pointed-Arch Upper Reagent Hutch ---
  let rackGroup = null;
  if (L.hasUpperRack) {
    rackGroup = makeGroup('gothic_upper_rack');
    animGroup.add(rackGroup);

    const postW = 0.078 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, L.rackH, L.rackD, 0.012 * S, 2, L.smoothN));
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.036 * S, 0.035 * S], [0.046 * S, 0.055 * S],
      [0.018 * S, 0.125 * S], [0, 0.175 * S]
    ], 8));

    for (const [si, sx] of [-1, 1].entries()) {
      const tag = si === 0 ? 'r' : 'l';
      const postX = sx * (L.rackW * 0.5 - postW * 0.5);
      const post = markNamedPart(makeMesh(`rack_pilaster_${tag}`, postGeo, matWood));
      post.position.set(postX, L.tableH + L.rackH * 0.5 - 0.010 * S, L.rackZ);
      rackGroup.add(post);

      const finial = makeMesh(`rack_finial_${tag}`, finialGeo, matStone);
      finial.position.set(postX, L.tableH + L.rackH - 0.012 * S, L.rackZ);
      rackGroup.add(finial);
    }
    postGeo.dispose();
    finialGeo.dispose();

    const backBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - postW * 1.4, L.rackH - 0.04 * S, 0.034 * S, 0.008 * S, 1, 2.4));
    const backBoard = markNamedPart(makeMesh('rack_backboard', backBoardGeo, matWood));
    backBoard.position.set(0, L.tableH + L.rackH * 0.5 - 0.010 * S, L.rackZ - L.rackD * 0.5 + 0.022 * S);
    rackGroup.add(backBoard);
    backBoardGeo.dispose();

    // Rear iron decorative framing on hutch backboard for Back-3/4 visual appeal
    const rearTrimH = L.rackH - 0.14 * S;
    const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - postW * 2.0, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    for (const [bi, by] of [L.tableH + 0.14 * S, L.tableH + L.rackH - 0.14 * S].entries()) {
      const bar = makeMesh(`rack_rear_bar_${bi + 1}`, rearBarGeo, matIron);
      bar.position.set(0, by, L.rackZ - L.rackD * 0.5 - 0.002 * S);
      rackGroup.add(bar);
    }
    rearBarGeo.dispose();
    const rearCenterPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, rearTrimH, 0.018 * S, 0.005 * S, 1, 2.6));
    const rearCenterPost = makeMesh('rack_rear_spine', rearCenterPostGeo, matIron);
    rearCenterPost.position.set(0, L.tableH + L.rackH * 0.5 - 0.01 * S, L.rackZ - L.rackD * 0.5 - 0.003 * S);
    rackGroup.add(rearCenterPost);
    rearCenterPostGeo.dispose();

    // Sculpted Gothic Pointed-Arch Crown Header
    const archSpan = L.rackW * 0.5;
    const crownPts = [
      [-archSpan, 0], [archSpan, 0], [archSpan, 0.075 * S],
      [archSpan * 0.38, 0.115 * S], [0, 0.245 * S], [-archSpan * 0.38, 0.115 * S],
      [-archSpan, 0.075 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.rackD + 0.036 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('rack_gothic_crown', crownGeo, matStone));
    crownMesh.position.set(0, L.tableH + L.rackH - 0.020 * S, L.rackZ);
    rackGroup.add(crownMesh);
    crownGeo.dispose();

    // Brass apothecary nameplate decal on the gothic crown
    const matSignDecal = makeCanvasDecal('mat_apothecary_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B221A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2DFB6';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APOTHECARIUM', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.30 });
    mountSurfaceDecal('rack_apothecary_plate', crownMesh, matSignDecal, [0.34 * S, 0.095 * S], {
      face: '+z',
      offsetUV: [0, -0.032 * S],
      surfaceOffset: 0.0045 * S,
      parent: rackGroup
    });

    // Twin reagent shelves + potion bottles
    const shelfW = L.rackW - postW * 1.8;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.030 * S, L.rackD - 0.036 * S, 0.007 * S, 1, 2.4));
    const shelfYs = [L.tableH + 0.28 * S, L.tableH + 0.54 * S];
    const rBottle = 0.032 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle * 1.05, 0.055 * S], [rBottle * 0.42, 0.095 * S],
      [rBottle * 0.46, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const bottleLiqGeo = makeLatheProfile([
      [0, 0.006 * S], [rBottle * 0.84, 0.006 * S], [rBottle * 0.86, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const corkGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.34, 0], [rBottle * 0.40, 0.022 * S], [0, 0.022 * S]
    ], 8);

    const bottleCountPerShelf = Math.max(4, Math.min(7, Math.floor((shelfW / S) / 0.22)));
    for (let sIdx = 0; sIdx < shelfYs.length; sIdx++) {
      const sy = shelfYs[sIdx];
      const sh = makeMesh(`rack_shelf_${sIdx + 1}`, shelfGeo, matWood);
      sh.position.set(0, sy, L.rackZ + 0.012 * S);
      rackGroup.add(sh);

      for (let bIdx = 0; bIdx < bottleCountPerShelf; bIdx++) {
        const u = bottleCountPerShelf === 1 ? 0.5 : bIdx / (bottleCountPerShelf - 1);
        const bx = (u - 0.5) * (shelfW - 0.16 * S);
        const bz = L.rackZ + 0.018 * S + (rand() - 0.5) * 0.020 * S;
        const bScaleY = 0.86 + (bIdx % 3) * 0.14;

        const bGlass = makeMesh(`rack_bottle_${sIdx + 1}_${bIdx + 1}`, bottleGeo, matGlass, false);
        bGlass.scale.set(1, bScaleY, 1);
        bGlass.position.set(bx, sy + 0.013 * S, bz);
        rackGroup.add(bGlass);

        const bLiq = makeMesh(`rack_elixir_${sIdx + 1}_${bIdx + 1}`, bottleLiqGeo, (bIdx + sIdx) % 2 === 0 ? matElixir : matBrass, false);
        bLiq.scale.set(1, bScaleY, 1);
        bLiq.position.set(bx, sy + 0.013 * S, bz);
        rackGroup.add(bLiq);

        const cork = makeMesh(`rack_cork_${sIdx + 1}_${bIdx + 1}`, corkGeo, matLeather, false);
        cork.position.set(bx, sy + 0.013 * S + 0.120 * S * bScaleY, bz);
        rackGroup.add(cork);
      }
    }
    shelfGeo.dispose();
    bottleGeo.dispose();
    bottleLiqGeo.dispose();
    corkGeo.dispose();
  }

  // --- 8. Standard Sockets & Analytical Colliders ---
  addSocket('slot_1', animGroup, [alembicX, L.workTopY, alembicZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0.02 * S, L.workTopY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.25, -L.drawerD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket(
    'top_stack',
    animGroup,
    L.hasUpperRack ? [0, L.tableH + L.rackH + 0.225 * S, L.rackZ] : [0, L.workTopY, -L.tableD * 0.28],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );

  addAutoCollider(benchBaseGroup, {
    name: 'col_alchemy_bench_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_alchemy_upper_rack',
      type: 'box',
      parentNode: animGroup,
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