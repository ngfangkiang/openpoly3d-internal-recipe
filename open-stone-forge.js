// Asset: open_stone_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Open-air masonry blacksmith forge with glowing charcoal bed, stepped stone windbreak,
// articulated side bellows (lever_pivot), sliding iron ash drawer (drawer_ash_pivot), and optional quench station.

export const meta = {
  id: 'open_stone_forge',
  name: 'Open Stone Forge',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'heat_source', 'interactive_bellows', 'customizable_colorway'],
  sceneTags: ['forge', 'blacksmith', 'crafting', 'stone', 'hearth', 'bellows', 'medieval', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glowing charcoal bed for heating ingots, billets, or crucibles',
    slot_1: 'Front stone hearth ledge for resting tongs, hammers, or flux bowls',
    slot_2: 'Left stone rim ledge for placing hot workpieces or smithing tools',
    top_stack: 'Top coping ledge of the rear stone windbreak for lanterns or small workshop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_hearth',
      options: ['granite_hearth', 'basalt_foundry', 'sandstone_smithy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    forgeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasQuenchAndTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Granite Village Forge',
      values: { colorway: 'granite_hearth', accentColor: '', forgeWidth: 1.18, hasQuenchAndTools: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Hearth',
      values: { colorway: 'sandstone_smithy', accentColor: '', forgeWidth: 0.95, hasQuenchAndTools: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Basalt Foundry',
      values: { colorway: 'basalt_foundry', accentColor: '', forgeWidth: 1.45, hasQuenchAndTools: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stoked Night Smelter',
      values: { colorway: 'basalt_foundry', accentColor: '#FF5A1F', forgeWidth: 1.25, hasQuenchAndTools: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Sandstone Hearth',
      values: { colorway: 'sandstone_smithy', accentColor: '#00E5FF', forgeWidth: 1.10, hasQuenchAndTools: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_iron_anvil',
    'forged_weapon_rack',
    'charcoal_supply_crate',
    'master_smithing_hammer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_hearth', 'basalt_foundry', 'sandstone_smithy'], 'granite_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const forgeWidth = clamp(options.forgeWidth, 0.95, 1.45, 1.18);
  const hasQuenchAndTools = options.hasQuenchAndTools !== undefined ? Boolean(options.hasQuenchAndTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, forgeWidth, hasQuenchAndTools, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    granite_hearth: {
      stone: '#7C838E', stoneDark: '#59606B', wood: '#8F5F38', leather: '#5E3B24',
      iron: '#39404A', brass: '#D4A24C', ember: '#FF7A1A', hotIron: '#FF9E2C', water: '#2A6B8F'
    },
    basalt_foundry: {
      stone: '#525864', stoneDark: '#3A3F49', wood: '#6B462B', leather: '#472B1C',
      iron: '#2E343D', brass: '#C99342', ember: '#FF5E1A', hotIron: '#FF8A2B', water: '#215573'
    },
    sandstone_smithy: {
      stone: '#B69A74', stoneDark: '#8C7250', wood: '#9C6B3F', leather: '#6B4226',
      iron: '#42474F', brass: '#E0AE52', ember: '#FF8524', hotIron: '#FFB03B', water: '#2E7D9B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_hearth;
  const emberHex = resolveHex(accentColor, pal.ember);
  const hotIronHex = resolveHex(accentColor, pal.hotIron);

  const S = scaleVal;
  const hearthW = forgeWidth * S;
  const hearthD = 0.86 * S;
  const plinthH = 0.10 * S;
  const hearthH = 0.72 * S;
  const hearthTopY = plinthH + hearthH;
  const wallBorder = 0.14 * S;
  const pitDepth = 0.19 * S;
  const pitFloorY = hearthTopY - pitDepth;
  const pitW = hearthW - wallBorder * 2;
  const pitD = hearthD - wallBorder * 2;

  const windbreakD = 0.17 * S;
  const windbreakZ = -hearthD * 0.5 + windbreakD * 0.5 + 0.01 * S;
  const wbLowerH = 0.34 * S;
  const wbUpperH = 0.26 * S;
  const wbCapH = 0.055 * S;
  const windbreakTopY = hearthTopY + wbLowerH + wbUpperH + wbCapH;

  const bellowsZ = -0.02 * S;
  const bellowsNozzleX = hearthW * 0.5 + 0.15 * S;
  const bellowsHingeY = hearthTopY - 0.14 * S;
  const bellowsLen = 0.52 * S;
  const bellowsW = 0.34 * S;

  const rBucket = 0.19 * S;
  const bucketH = 0.44 * S;
  const bucketX = -hearthW * 0.5 - rBucket - 0.075 * S;
  const bucketZ = 0.12 * S;

  const ashBayW = Math.min(0.46 * S, hearthW * 0.42);
  const ashBayH = 0.24 * S;
  const ashBayY = plinthH + 0.16 * S;

  const L = strictLayout({
    S, hearthW, hearthD, plinthH, hearthH, hearthTopY, wallBorder, pitDepth, pitFloorY, pitW, pitD,
    windbreakD, windbreakZ, wbLowerH, wbUpperH, wbCapH, windbreakTopY,
    bellowsZ, bellowsNozzleX, bellowsHingeY, bellowsLen, bellowsW,
    rBucket, bucketH, bucketX, bucketZ, ashBayW, ashBayH, ashBayY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_forge_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matCharcoal = makeMat('mat_forge_charcoal', 'stone_mineral', {
    color: '#2B2D32', roughness: 0.92, metalness: 0.01
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matLeather = makeMat('mat_forge_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_forge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_forge_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.22
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.38, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 2.15 : 0.72,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.72,
    nightEmissive: emberHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matHotIron = makeMat('mat_forge_hot_iron', 'emissive_core', {
    color: hotIronHex, roughness: 0.28, metalness: 0.38, hdrMetalness: 0.72,
    emissive: hotIronHex, emissiveIntensity: nightMode ? 1.75 : 0.55,
    dayEmissive: hotIronHex, dayEmissiveIntensity: 0.55,
    nightEmissive: hotIronHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_hearth;
    const eHex = rHex(applied.accentColor, p.ember);
    const hHex = rHex(applied.accentColor, p.hotIron);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_stone_dark) matByName.mat_forge_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_water) matByName.mat_forge_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.72);
      setNightEmissive(matByName.mat_forge_ember, eHex, 2.15);
    }
    if (matByName.mat_forge_hot_iron) {
      matByName.mat_forge_hot_iron.color.set(hHex);
      setDayEmissive(matByName.mat_forge_hot_iron, hHex, 0.55);
      setNightEmissive(matByName.mat_forge_hot_iron, hHex, 1.75);
    }
  });

  // ---- 1. Primary Masonry: Plinth, Hollow Stone Hearth & Corner Quoins ----
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.hearthW + 0.08 * S, L.plinthH, L.hearthD + 0.08 * S, 0.018 * S, 2, smoothVal, 0.96)
  );
  const plinthMesh = markNamedPart(makeMesh('forge_stone_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hearthGeo = makeRecessedPanel(L.hearthW, L.hearthH, L.hearthD, L.wallBorder, L.pitDepth, 0.022 * S, { upAxis: '+y' });
  const hearthMesh = markNamedPart(makeMesh('forge_stone_hearth', hearthGeo, matStone));
  hearthMesh.position.set(0, L.plinthH + L.hearthH * 0.5, 0);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const quoinLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.19 * S, 0.12 * S, 0.016 * S, 2, smoothVal));
  const quoinShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.19 * S, 0.16 * S, 0.016 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let c = 0; c < 3; c++) {
        const isLong = c % 2 === 0;
        const qW = isLong ? 0.16 * S : 0.12 * S;
        const qD = isLong ? 0.12 * S : 0.16 * S;
        const qMesh = makeMesh(
          `forge_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${c + 1}`,
          isLong ? quoinLongGeo : quoinShortGeo,
          c === 1 ? matStoneDark : matStone
        );
        qMesh.position.set(
          sx * (L.hearthW * 0.5 - qW * 0.5 + 0.018 * S),
          L.plinthH + 0.115 * S + c * 0.235 * S,
          sz * (L.hearthD * 0.5 - qD * 0.5 + 0.018 * S)
        );
        qMesh.rotation.y = (rand() - 0.5) * 0.02;
        animGroup.add(qMesh);
      }
    }
  }
  quoinLongGeo.dispose();
  quoinShortGeo.dispose();

  // ---- 2. Wrought-Iron Hearth Tension Bands & Rivets (All 4 Sides) ----
  const bandThick = 0.016 * S;
  const bandH = 0.042 * S;
  const bandYLevels = [L.hearthTopY - 0.075 * S, L.plinthH + 0.36 * S];
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [bIdx, bY] of bandYLevels.entries()) {
    const fbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.044 * S, bandH, bandThick, 0.005 * S, 1, 2.8));
    for (const sz of [-1, 1]) {
      const fbBand = makeMesh(`forge_band_${sz > 0 ? 'f' : 'b'}_${bIdx + 1}`, fbGeo, matIron);
      fbBand.position.set(0, bY, sz * (L.hearthD * 0.5 + 0.018 * S));
      animGroup.add(fbBand);
      for (const rx of [-0.34, 0, 0.34]) {
        const rv = makeMesh(`forge_rivet_${sz > 0 ? 'f' : 'b'}_${bIdx + 1}_${rx > 0 ? 'l' : rx < 0 ? 'r' : 'c'}`, rivetGeo, matBrass);
        rv.position.set(rx * L.hearthW, bY, sz * (L.hearthD * 0.5 + 0.026 * S));
        animGroup.add(rv);
      }
    }
    fbGeo.dispose();

    const sideGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandThick, bandH, L.hearthD + 0.036 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const sBand = makeMesh(`forge_band_${sx > 0 ? 'l' : 'r'}_${bIdx + 1}`, sideGeo, matIron);
      sBand.position.set(sx * (L.hearthW * 0.5 + 0.018 * S), bY, 0);
      animGroup.add(sBand);
      for (const rz of [-0.26, 0.26]) {
        const rv = makeMesh(`forge_rivet_${sx > 0 ? 'l' : 'r'}_${bIdx + 1}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.hearthW * 0.5 + 0.026 * S), bY, rz * L.hearthD);
        animGroup.add(rv);
      }
    }
    sideGeo.dispose();
  }

  // ---- 3. Front Recessed Iron Ash Bay & Prismatic Sliding Ash Drawer ----
  const ashFrameGeo = makeRecessedPanel(L.ashBayW, L.ashBayH, 0.044 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const ashFrameMesh = markNamedPart(makeMesh('forge_ash_bay_frame', ashFrameGeo, matIron));
  ashFrameMesh.position.set(0, L.ashBayY, L.hearthD * 0.5 + 0.028 * S);
  animGroup.add(ashFrameMesh);
  ashFrameGeo.dispose();

  const ashLintGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ashBayW + 0.08 * S, 0.055 * S, 0.068 * S, 0.012 * S, 2, smoothVal));
  const ashLintel = makeMesh('forge_ash_lintel', ashLintGeo, matStoneDark);
  ashLintel.position.set(0, L.ashBayY + L.ashBayH * 0.5 + 0.024 * S, L.hearthD * 0.5 + 0.024 * S);
  animGroup.add(ashLintel);
  ashLintGeo.dispose();

  const drawerAshPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, L.ashBayY - 0.015 * S, L.hearthD * 0.5 + 0.036 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerAshOffset = makeOffsetGroup(drawerAshPivot, 'drawer_ash_offset', { pos: [0, 0, openAmount * 0.18 * S] });

  const panW = L.ashBayW - 0.078 * S;
  const panH = L.ashBayH - 0.082 * S;
  const panD = 0.22 * S;
  const panGeo = makeRecessedPanel(panW, panH, panD, 0.018 * S, panH * 0.65, 0.006 * S, { upAxis: '+y' });
  const panMesh = markNamedPart(makeMesh('forge_ash_pan', panGeo, matIron));
  panMesh.position.set(0, 0, -panD * 0.36);
  drawerAshOffset.add(panMesh);
  panGeo.dispose();

  const panFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(panW + 0.026 * S, panH + 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const panFront = makeMesh('forge_ash_pan_face', panFrontGeo, matIron);
  panFront.position.set(0, 0, panD * 0.14);
  drawerAshOffset.add(panFront);
  panFrontGeo.dispose();

  const pullHandle = makeStrutBetween(
    'forge_ash_handle',
    [-0.065 * S, 0, panD * 0.14 + 0.028 * S],
    [0.065 * S, 0, panD * 0.14 + 0.028 * S],
    0.009 * S,
    matBrass,
    { parent: drawerAshOffset }
  );
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `forge_ash_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.055 * S, 0, panD * 0.14],
      [sx * 0.055 * S, 0, panD * 0.14 + 0.030 * S],
      0.008 * S,
      matBrass,
      { parent: drawerAshOffset }
    );
  }
  void pullHandle;

  const ashMoundGeo = makeSmoothBlob(panW * 0.34, {
    wSeg: 10, hSeg: 6, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.26, scaleZ: 0.72, seed: 19
  });
  const ashMound = makeMesh('forge_ash_bed', ashMoundGeo, matCharcoal);
  ashMound.position.set(0, panH * 0.12, -panD * 0.36);
  drawerAshOffset.add(ashMound);
  ashMoundGeo.dispose();

  // ---- 4. Open-Air Stepped Stone Back Windbreak Wall & Smithy Crest ----
  const wbLowerW = L.hearthW * 0.90;
  const wbLowerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(wbLowerW, L.wbLowerH + 0.02 * S, L.windbreakD, 0.020 * S, 2, smoothVal, 0.96)
  );
  const wbLowerMesh = markNamedPart(makeMesh('forge_windbreak_lower', wbLowerGeo, matStone));
  wbLowerMesh.position.set(0, L.hearthTopY + L.wbLowerH * 0.5 - 0.01 * S, L.windbreakZ);
  animGroup.add(wbLowerMesh);
  wbLowerGeo.dispose();

  const wbUpperW = L.hearthW * 0.64;
  const wbUpperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(wbUpperW, L.wbUpperH + 0.016 * S, L.windbreakD - 0.018 * S, 0.018 * S, 2, smoothVal, 0.94)
  );
  const wbUpperMesh = markNamedPart(makeMesh('forge_windbreak_upper', wbUpperGeo, matStoneDark));
  wbUpperMesh.position.set(0, L.hearthTopY + L.wbLowerH + L.wbUpperH * 0.5 - 0.008 * S, L.windbreakZ);
  animGroup.add(wbUpperMesh);
  wbUpperGeo.dispose();

  const wbCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(wbUpperW + 0.065 * S, L.wbCapH, L.windbreakD + 0.036 * S, 0.014 * S, 2, smoothVal)
  );
  const wbCapMesh = markNamedPart(makeMesh('forge_windbreak_cap', wbCapGeo, matStone));
  wbCapMesh.position.set(0, L.windbreakTopY - L.wbCapH * 0.5, L.windbreakZ);
  animGroup.add(wbCapMesh);
  wbCapGeo.dispose();

  // Stepped side shoulder corbels + rear masonry buttresses for rich back_34 & top_down silhouette
  const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, L.windbreakD + 0.02 * S, 0.012 * S, 2, smoothVal));
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.wbLowerH + L.wbUpperH * 0.55, 0.075 * S, 0.014 * S, 2, smoothVal, 0.82));
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`forge_windbreak_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matStoneDark);
    corbel.position.set(sx * (wbUpperW * 0.5 + 0.055 * S), L.hearthTopY + L.wbLowerH + 0.018 * S, L.windbreakZ);
    animGroup.add(corbel);

    const buttress = makeMesh(`forge_rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStone);
    buttress.position.set(
      sx * (wbUpperW * 0.34),
      L.hearthTopY + (L.wbLowerH + L.wbUpperH * 0.55) * 0.5 - 0.01 * S,
      L.windbreakZ - L.windbreakD * 0.5 - 0.025 * S
    );
    animGroup.add(buttress);
  }
  corbelGeo.dispose();
  buttressGeo.dispose();

  // Rear iron flue cleanout plate on back of windbreak
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const rearHatch = makeMesh('forge_rear_cleanout_plate', rearHatchGeo, matIron);
  rearHatch.position.set(0, L.hearthTopY + L.wbLowerH * 0.52, L.windbreakZ - L.windbreakD * 0.5 - 0.012 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  // Front smithy guild crest decal on upper windbreak wall
  const matGuildCrest = makeCanvasDecal('mat_forge_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized anvil silhouette
    ctx2d.fillStyle = '#E0AE52';
    ctx2d.beginPath();
    ctx2d.moveTo(48, 72);
    ctx2d.lineTo(208, 72);
    ctx2d.lineTo(188, 104);
    ctx2d.lineTo(164, 104);
    ctx2d.lineTo(176, 146);
    ctx2d.lineTo(80, 146);
    ctx2d.lineTo(92, 104);
    ctx2d.lineTo(64, 104);
    ctx2d.closePath();
    ctx2d.fill();
    // Stylized flame above anvil
    ctx2d.fillStyle = '#FF8524';
    ctx2d.beginPath();
    ctx2d.moveTo(128, 22);
    ctx2d.quadraticCurveTo(154, 46, 128, 66);
    ctx2d.quadraticCurveTo(102, 46, 128, 22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', w * 0.5, 184, w - 40);
  }, { width: 256, height: 200, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('forge_windbreak_crest', wbUpperMesh, matGuildCrest, [0.24 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- 5. Firepit Iron Grate, Glowing Ember Core, Charcoal & Heated Iron Billet ----
  for (let gi = 0; gi < 4; gi++) {
    const gz = -L.pitD * 0.30 + gi * (L.pitD * 0.20);
    makeStrutBetween(
      `forge_grate_bar_${gi + 1}`,
      [-L.pitW * 0.48, L.pitFloorY + 0.025 * S, gz],
      [L.pitW * 0.48, L.pitFloorY + 0.025 * S, gz],
      0.012 * S,
      matIron,
      { parent: animGroup }
    );
  }

  const emberCoreGeo = makeSmoothBlob(L.pitW * 0.30, {
    wSeg: 14, hSeg: 9, amp: 0.10, freq: 3.2, scaleX: 1.24, scaleY: 0.38, scaleZ: 0.84, seed: 11
  });
  const emberCoreMesh = markNamedPart(makeMesh('forge_ember_core', emberCoreGeo, matEmber, false));
  emberCoreMesh.position.set(0.02 * S, L.pitFloorY + 0.105 * S, 0.02 * S);
  animGroup.add(emberCoreMesh);
  emberCoreGeo.dispose();

  const coalBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.058 * S, 0)));
  const coalPositions = [
    [-0.28, 0.02, -0.14, 1.1], [-0.16, 0.05, -0.18, 0.9], [0.16, 0.04, -0.16, 1.0], [0.29, 0.02, -0.11, 1.15],
    [-0.31, 0.03, 0.04, 1.05], [-0.21, 0.07, 0.12, 0.92], [0.22, 0.06, 0.10, 0.98], [0.30, 0.02, 0.14, 1.08],
    [-0.08, 0.05, 0.17, 0.88], [0.09, 0.06, 0.16, 0.95], [-0.12, 0.09, -0.02, 0.78], [0.13, 0.09, 0.01, 0.82]
  ];
  for (const [ci, [cx, cy, cz, cs]] of coalPositions.entries()) {
    const coal = makeMesh(`forge_coal_${ci + 1}`, coalBaseGeo, matCharcoal);
    coal.position.set(cx * L.pitW, L.pitFloorY + 0.10 * S + cy * S, cz * L.pitD);
    coal.scale.set(cs * 1.1, cs * 0.72, cs * 0.95);
    coal.rotation.set(rand() * 2.4, rand() * 3.1, rand() * 1.8);
    animGroup.add(coal);
  }
  coalBaseGeo.dispose();

  // Heated iron billet resting diagonally in the embers
  const billetGroup = makeGroup('forge_heated_billet');
  billetGroup.position.set(-0.04 * S, L.hearthTopY + 0.018 * S, 0.08 * S);
  billetGroup.rotation.set(-0.18, 0.42, 0.08);
  const billetColdGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.024 * S, 0.24 * S, 0.006 * S, 1, 2.8));
  const billetCold = makeMesh('forge_billet_shank', billetColdGeo, matIron);
  billetCold.position.set(0, 0, 0.10 * S);
  billetGroup.add(billetCold);
  billetColdGeo.dispose();

  const billetHotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.15 * S, 0.007 * S, 1, 2.6));
  const billetHot = makeMesh('forge_billet_glow_tip', billetHotGeo, matHotIron, false);
  billetHot.position.set(0, 0, -0.08 * S);
  billetGroup.add(billetHot);
  billetHotGeo.dispose();
  animGroup.add(billetGroup);

  // ---- 6. Articulated Side Bellows Assembly (+X Hero Side, lever_pivot) ----
  const bellowsStandGroup = makeGroup('forge_bellows_stand');
  animGroup.add(bellowsStandGroup);

  // Iron tuyere air nozzle bridging hearth side wall to bellows snout
  const rPipe = 0.036 * S;
  const tuyereFlangeGeo = makeLatheProfile(
    [[0, 0], [0.065 * S, 0], [0.065 * S, 0.022 * S], [rPipe * 1.15, 0.032 * S], [rPipe * 1.15, 0.048 * S], [0, 0.048 * S]],
    14
  );
  const tuyereFlange = makeMesh('forge_tuyere_flange', tuyereFlangeGeo, matIron);
  tuyereFlange.rotation.z = -Math.PI * 0.5;
  tuyereFlange.position.set(L.hearthW * 0.5 - 0.008 * S, L.bellowsHingeY, L.bellowsZ);
  bellowsStandGroup.add(tuyereFlange);
  tuyereFlangeGeo.dispose();

  makeStrutBetween(
    'forge_tuyere_pipe',
    [L.hearthW * 0.5 - 0.06 * S, L.bellowsHingeY, L.bellowsZ],
    [L.bellowsNozzleX + 0.04 * S, L.bellowsHingeY, L.bellowsZ],
    [rPipe, rPipe * 0.86],
    matIron,
    { parent: bellowsStandGroup, radialSeg: 12 }
  );

  // Sturdy wooden A-frame trestle supporting bellows (grounded flat at y = 0)
  const standCenterX = L.bellowsNozzleX + L.bellowsLen * 0.54;
  const standTopY = L.bellowsHingeY - 0.03 * S;
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `forge_bellows_leg_${sz > 0 ? 'f' : 'b'}`,
      [standCenterX, 0.0, L.bellowsZ + sz * 0.19 * S],
      [standCenterX, standTopY, L.bellowsZ + sz * 0.11 * S],
      0.026 * S,
      matWood,
      { parent: bellowsStandGroup, embedA: 0.0, embedB: 0.015 * S, radialSeg: 8 }
    );
  }
  const standBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.048 * S, 0.28 * S, 0.008 * S, 1, 2.8));
  const standBeam = makeMesh('forge_bellows_crossbeam', standBeamGeo, matWood);
  standBeam.position.set(standCenterX, standTopY - 0.012 * S, L.bellowsZ);
  bellowsStandGroup.add(standBeam);
  standBeamGeo.dispose();

  // Teardrop bellows paddle profile in XZ (extruded along Y): snout at x = 0, wide body at x = bellowsLen
  const paddlePts = [
    [0, -0.045 * S],
    [L.bellowsLen * 0.30, -L.bellowsW * 0.36],
    [L.bellowsLen * 0.72, -L.bellowsW * 0.50],
    [L.bellowsLen, -L.bellowsW * 0.24],
    [L.bellowsLen, L.bellowsW * 0.24],
    [L.bellowsLen * 0.72, L.bellowsW * 0.50],
    [L.bellowsLen * 0.30, L.bellowsW * 0.36],
    [0, 0.045 * S]
  ];
  const paddleGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(paddlePts, 0.030 * S, 0.007 * S, { axis: 'y', cornerRadius: 0.026 * S, bevelSegments: 1 })
  );
  const lowerPaddle = markNamedPart(makeMesh('forge_bellows_lower_board', paddleGeo, matWood));
  lowerPaddle.position.set(L.bellowsNozzleX, L.bellowsHingeY - 0.026 * S, L.bellowsZ);
  bellowsStandGroup.add(lowerPaddle);

  // Pleated leather accordion gussets between lower and upper boards
  const pleatPts = paddlePts.map(([px, pz]) => [px * 0.94 + 0.015 * S, pz * 0.88]);
  const pleatH = (0.048 + openAmount * 0.065) * S;
  const pleatGeo = makeBeveledExtrude(pleatPts, pleatH * 0.44, 0.008 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 1 });
  for (let pi = 0; pi < 2; pi++) {
    const pleat = makeMesh(`forge_bellows_pleat_${pi + 1}`, pleatGeo, matLeather);
    pleat.position.set(
      L.bellowsNozzleX,
      L.bellowsHingeY + 0.008 * S + pi * (pleatH * 0.46),
      L.bellowsZ
    );
    pleat.rotation.z = openAmount * (0.09 + pi * 0.09);
    bellowsStandGroup.add(pleat);
  }
  pleatGeo.dispose();

  // Articulated Bellows Upper Board & Pump Handle (lever_pivot, zeroed rest pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bellowsNozzleX, L.bellowsHingeY + 0.048 * S, L.bellowsZ], {
    role: 'bellows_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-4, 28] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * 0.30] });

  const upperPaddle = markNamedPart(makeMesh('forge_bellows_upper_board', paddleGeo, matWood));
  upperPaddle.position.set(0, 0.018 * S, 0);
  leverOffset.add(upperPaddle);
  paddleGeo.dispose();

  // Brass perimeter studs & pump handle on upper bellows board
  for (const [si, [sx, sz]] of [
    [0.24, -0.22], [0.55, -0.34], [0.82, -0.26],
    [0.24, 0.22], [0.55, 0.34], [0.82, 0.26]
  ].entries()) {
    const stud = makeMesh(`forge_bellows_stud_${si + 1}`, rivetGeo, matBrass);
    stud.position.set(sx * L.bellowsLen, 0.036 * S, sz * L.bellowsW);
    leverOffset.add(stud);
  }
  rivetGeo.dispose();

  const handleGeo = makeLatheProfile(
    [[0, 0], [0.022 * S, 0], [0.026 * S, 0.04 * S], [0.020 * S, 0.14 * S], [0.028 * S, 0.19 * S], [0.016 * S, 0.21 * S], [0, 0.21 * S]],
    10
  );
  const bellowsHandle = markNamedPart(makeMesh('forge_bellows_handle', handleGeo, matWood));
  bellowsHandle.rotation.z = -Math.PI * 0.5;
  bellowsHandle.position.set(L.bellowsLen - 0.02 * S, 0.022 * S, 0);
  leverOffset.add(bellowsHandle);
  handleGeo.dispose();

  const collarGeo = makeLatheProfile(
    [[0, 0], [0.042 * S, 0], [0.042 * S, 0.032 * S], [0, 0.032 * S]],
    12
  );
  const snoutCollar = makeMesh('forge_bellows_snout_collar', collarGeo, matBrass);
  snoutCollar.rotation.z = -Math.PI * 0.5;
  snoutCollar.position.set(-0.012 * S, 0.015 * S, 0);
  leverOffset.add(snoutCollar);
  collarGeo.dispose();

  // ---- 7. Optional Quench Barrel, Side Tool Rack & Stacked Firewood (-X Side) ----
  let quenchGroup = null;
  if (hasQuenchAndTools) {
    quenchGroup = makeGroup('forge_quench_station');
    animGroup.add(quenchGroup);

    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucket * 0.84, 0],
      [L.rBucket * 0.94, L.bucketH * 0.45],
      [L.rBucket, L.bucketH],
      [L.rBucket * 0.86, L.bucketH],
      [L.rBucket * 0.82, L.bucketH * 0.84],
      [0, L.bucketH * 0.84]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('forge_quench_bucket', bucketGeo, matWood));
    bucketMesh.position.set(L.bucketX, 0, L.bucketZ);
    quenchGroup.add(bucketMesh);
    bucketGeo.dispose();

    const waterGeo = makeLatheProfile([
      [0, 0], [L.rBucket * 0.83, 0], [L.rBucket * 0.83, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const waterMesh = makeMesh('forge_quench_water', waterGeo, matWater);
    waterMesh.position.set(L.bucketX, L.bucketH * 0.845, L.bucketZ);
    quenchGroup.add(waterMesh);
    waterGeo.dispose();

    for (const [hi, hy, hr] of [[1, 0.24, 0.90], [2, 0.78, 0.985]]) {
      const hoop = makeMesh(
        `forge_quench_hoop_${hi}`,
        new THREE.TorusGeometry(L.rBucket * hr + 0.004 * S, 0.010 * S, 8, 20),
        matIron
      );
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.bucketX, L.bucketH * hy, L.bucketZ);
      quenchGroup.add(hoop);
    }

    // Side wrought-iron tool rack mounted into -X stone wall (z = -0.18 * S)
    const rackZ = -0.18 * S;
    const rackY = L.hearthTopY - 0.14 * S;
    const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.024 * S, 0.30 * S, 0.005 * S, 1, 2.8));
    const rackBar = markNamedPart(makeMesh('forge_tool_rack', rackBarGeo, matIron));
    rackBar.position.set(-L.hearthW * 0.5 - 0.036 * S, rackY, rackZ);
    quenchGroup.add(rackBar);
    rackBarGeo.dispose();

    for (const rz of [-0.10 * S, 0.10 * S]) {
      makeStrutBetween(
        `forge_rack_bracket_${rz > 0 ? 'f' : 'b'}`,
        [-L.hearthW * 0.5 + 0.02 * S, rackY, rackZ + rz],
        [-L.hearthW * 0.5 - 0.045 * S, rackY, rackZ + rz],
        0.010 * S,
        matIron,
        { parent: quenchGroup }
      );
    }

    // Hanging smithing hammer on tool rack
    const hammerX = -L.hearthW * 0.5 - 0.052 * S;
    const hammerZ = rackZ - 0.07 * S;
    makeStrutBetween(
      'forge_hammer_handle',
      [hammerX, rackY + 0.04 * S, hammerZ],
      [hammerX, rackY - 0.32 * S, hammerZ],
      0.013 * S,
      matWood,
      { parent: quenchGroup }
    );
    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.048 * S, 0.125 * S, 0.008 * S, 1, 2.6));
    const hammerHead = makeMesh('forge_hammer_head', hammerHeadGeo, matIron);
    hammerHead.position.set(hammerX, rackY + 0.028 * S, hammerZ);
    quenchGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    // Hanging forged iron tongs on tool rack
    const tongsZ = rackZ + 0.07 * S;
    for (const [ti, dz] of [[1, -0.014 * S], [2, 0.014 * S]]) {
      makeStrutBetween(
        `forge_tongs_arm_${ti}`,
        [hammerX, rackY + 0.05 * S, tongsZ + dz * 0.5],
        [hammerX, rackY - 0.35 * S, tongsZ + dz * 1.4],
        0.008 * S,
        matIron,
        { parent: quenchGroup }
      );
    }

    // Stacked firewood logs resting neatly behind the quench bucket (pyramid math, y >= 0)
    const rLog = 0.046 * S;
    const logLen = 0.34 * S;
    const logGeo = makeLatheProfile(
      [[0, -logLen * 0.5], [rLog, -logLen * 0.5], [rLog * 0.96, 0], [rLog, logLen * 0.5], [0, logLen * 0.5]],
      9
    );
    const logStackX = L.bucketX - 0.02 * S;
    const logStackZ = -0.26 * S;
    const logSlots = [
      [-rLog * 1.05, rLog],
      [rLog * 1.05, rLog],
      [0, rLog + rLog * Math.sqrt(3)]
    ];
    for (const [li, [lx, ly]] of logSlots.entries()) {
      const logMesh = makeMesh(`forge_firewood_${li + 1}`, logGeo, matWood);
      logMesh.rotation.x = Math.PI * 0.5;
      logMesh.rotation.z = (rand() - 0.5) * 0.08;
      logMesh.position.set(logStackX + lx, ly, logStackZ);
      quenchGroup.add(logMesh);
    }
    logGeo.dispose();
  }

  // ---- 8. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.hearthTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hearthTopY, L.hearthD * 0.5 - L.wallBorder * 0.5], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.hearthW * 0.5 + L.wallBorder * 0.5, L.hearthTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.windbreakTopY, L.windbreakZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, hearthMesh, wbLowerMesh, wbUpperMesh, wbCapMesh], {
    name: 'col_forge_hearth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bellowsStandGroup, leverPivot], {
    name: 'col_forge_bellows',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (quenchGroup) {
    addAutoCollider(quenchGroup, {
      name: 'col_forge_quench',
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