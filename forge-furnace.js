// Asset: forge_furnace | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'forge_furnace',
  name: 'Blacksmith Forge Furnace',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.96,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_hatch', 'light_source', 'customizable_colorway'],
  sceneTags: ['forge', 'furnace', 'blacksmith', 'crafting', 'hearth', 'workshop', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside firebox grate for heated ingots, crucibles, or fire VFX',
    slot_1: 'Front hearth ledge for smithing tools, tongs, or raw ore',
    vfx_exhaust: 'Chimney crown flue exit for smoke plumes and rising embers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_stone',
      options: ['hearth_stone', 'dwarven_basalt', 'gilded_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    furnaceWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 1.00,
      max: 1.56,
      step: 0.06
    },
    hasSideBellows: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hatchOpen: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Village Hearth Forge',
      values: { colorway: 'hearth_stone', accentColor: '', furnaceWidth: 1.24, hasSideBellows: true, hatchOpen: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Smelter',
      values: { colorway: 'dwarven_basalt', accentColor: '', furnaceWidth: 1.00, hasSideBellows: false, hatchOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Dwarven Foundry',
      values: { colorway: 'gilded_foundry', accentColor: '', furnaceWidth: 1.54, hasSideBellows: true, hatchOpen: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blazing Night Furnace',
      values: { colorway: 'dwarven_basalt', accentColor: '#FF6A00', furnaceWidth: 1.30, hasSideBellows: true, hatchOpen: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Smelting Hearth',
      values: { colorway: 'gilded_foundry', accentColor: '#00E5FF', furnaceWidth: 1.42, hasSideBellows: false, hatchOpen: 0.50, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_block',
    'quench_water_trough',
    'weapon_grindstone_wheel',
    'iron_ore_coal_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_stone', 'dwarven_basalt', 'gilded_foundry'], 'hearth_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const furnaceWidth = clamp(options.furnaceWidth, 1.00, 1.56, 1.24);
  const hasSideBellows = options.hasSideBellows !== undefined ? Boolean(options.hasSideBellows) : true;
  const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, furnaceWidth, hasSideBellows, hatchOpen, nightMode, scale: scaleVal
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
    hearth_stone:   { stone: '#7C828C', mortar: '#5F6670', iron: '#3A414A', brass: '#D4A24C', wood: '#8E5E36', leather: '#5C3A24', ember: '#FF7A1A' },
    dwarven_basalt: { stone: '#4E545E', mortar: '#3B4048', iron: '#2A3038', brass: '#C9963E', wood: '#6B4326', leather: '#472C1C', ember: '#FF5E1A' },
    gilded_foundry: { stone: '#6E665E', mortar: '#544E48', iron: '#383E46', brass: '#E2B24C', wood: '#7D4E2B', leather: '#5E3822', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_stone;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthW = (furnaceWidth + 0.14) * S;
  const plinthH = 0.12 * S;
  const plinthD = 1.04 * S;
  const baseW = furnaceWidth * S;
  const baseH = 0.62 * S;
  const baseD = 0.90 * S;
  const hearthW = (furnaceWidth + 0.12) * S;
  const hearthH = 0.11 * S;
  const hearthD = 1.02 * S;
  const hearthTopY = plinthH + baseH + hearthH;

  const boxW = (furnaceWidth - 0.08) * S;
  const boxH = 0.72 * S;
  const boxD = 0.80 * S;
  const boxZ = -0.05 * S;
  const boxWallT = 0.13 * S;
  const boxTopY = hearthTopY + boxH;
  const boxFrontZ = boxZ + boxD * 0.5;
  const openingW = boxW - boxWallT * 2;
  const openingH = boxH - boxWallT * 2;

  const hoodH = 0.48 * S;
  const flueW = 0.44 * S;
  const flueH = 0.64 * S;
  const flueD = 0.42 * S;
  const hoodTopY = boxTopY + hoodH;
  const flueTopY = hoodTopY + flueH;
  const cowlY = flueTopY + 0.16 * S;

  const L = strictLayout({
    S, smooth,
    plinthW, plinthH, plinthD,
    baseW, baseH, baseD,
    hearthW, hearthH, hearthD, hearthTopY,
    boxW, boxH, boxD, boxZ, boxWallT, boxTopY, boxFrontZ,
    openingW, openingH,
    hoodH, flueW, flueH, flueD, hoodTopY, flueTopY, cowlY,
    hasSideBellows
  });

  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matMortar = makeMat('mat_forge_mortar', 'secondary_trim', {
    color: pal.mortar, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_forge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matLeather = makeMat('mat_forge_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matIngot = makeMat('mat_forge_ingot', 'emissive_core', {
    color: '#D86B28', roughness: 0.28, metalness: 0.46,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_stone;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_mortar) matByName.mat_forge_mortar.color.set(p.mortar);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.65);
    }
    if (matByName.mat_forge_ingot) {
      setDayEmissive(matByName.mat_forge_ingot, eHex, 0.35);
      setNightEmissive(matByName.mat_forge_ingot, eHex, 1.25);
    }
  });

  const forgeBodyGroup = makeGroup('forge_body_group');
  animGroup.add(forgeBodyGroup);

  // 1. Stepped Foundation Plinth & Recessed Pedestal Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('forge_plinth', plinthGeo, matMortar));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  forgeBodyGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.15 * S, 0.24 * S, 0.022 * S, { face: '+z' });
  const baseMesh = markNamedPart(makeMesh('forge_pedestal', baseGeo, matStone));
  baseMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  forgeBodyGroup.add(baseMesh);
  baseGeo.dispose();

  // Sliding Ash Tray Drawer inside lower front recess (prismatic_slide)
  const drawerW = L.baseW - 0.34 * S;
  const drawerH = 0.14 * S;
  const drawerD = 0.22 * S;
  const ashSlideDist = hatchOpen * 0.18 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, L.plinthH + 0.15 * S + drawerH * 0.5, L.baseD * 0.5 - 0.11 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: hatchOpen * 0.5
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ash_offset', { pos: [0, 0, ashSlideDist] });

  const ashBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.024 * S, drawerH * 0.65, 0.010 * S, { upAxis: '+y' });
  const ashBoxMesh = makeMesh('forge_ash_tray', ashBoxGeo, matIron);
  drawerOffset.add(ashBoxMesh);
  ashBoxGeo.dispose();

  const ashFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.024 * S, drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const ashFront = makeMesh('forge_ash_front', ashFrontGeo, matIron);
  ashFront.position.set(0, 0, drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(ashFront);
  ashFrontGeo.dispose();

  const ashRing = makeMesh('forge_ash_pull_ring', new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14), matBrass);
  ashRing.position.set(0, -0.008 * S, drawerD * 0.5 + 0.024 * S);
  drawerOffset.add(ashRing);

  // Stacked spare coal & firewood logs tucked in upper base alcove above ash drawer
  const rLog = 0.036 * S;
  const logGeo = makeLatheProfile([[0, -0.14 * S], [rLog, -0.135 * S], [rLog * 0.94, 0.135 * S], [0, 0.14 * S]], 10);
  for (const [li, lx, ly] of [[1, -0.09, 0], [2, 0.0, 0], [3, 0.09, 0], [4, -0.045, rLog * 1.72], [5, 0.045, rLog * 1.72]]) {
    const logMesh = makeMesh(`forge_firewood_${li}`, logGeo, matWood);
    logMesh.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08);
    logMesh.position.set(lx * S, L.plinthH + 0.34 * S + ly, L.baseD * 0.5 - 0.12 * S);
    forgeBodyGroup.add(logMesh);
  }
  logGeo.dispose();

  // 2. Cantilevered Hearth Ledge Slab & Corner Masonry Brackets
  const hearthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthH, L.hearthD, 0.022 * S, 2, L.smooth, 1.03));
  const hearthMesh = markNamedPart(makeMesh('forge_hearth_slab', hearthGeo, matMortar));
  hearthMesh.position.set(0, L.plinthH + L.baseH + L.hearthH * 0.5, 0.02 * S);
  forgeBodyGroup.add(hearthMesh);
  hearthGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.02 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = makeMesh(`forge_corner_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      col.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.plinthH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      forgeBodyGroup.add(col);

      const rv = makeMesh(`forge_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.plinthH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.016 * S));
      forgeBodyGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // 3. True Hollow Firebox Chamber (zero blind-sealed doors)
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.boxWallT, L.boxD * 0.78, 0.022 * S, { face: '+z' });
  const boxMesh = markNamedPart(makeMesh('forge_firebox', boxGeo, matStone));
  boxMesh.position.set(0, L.hearthTopY + L.boxH * 0.5, L.boxZ);
  forgeBodyGroup.add(boxMesh);
  boxGeo.dispose();

  // Arched Masonry Lintel & Keystone over Firebox Opening
  const archHalfW = L.openingW * 0.5 + 0.055 * S;
  const archPts = [
    [-archHalfW, 0],
    [-archHalfW, 0.09 * S],
    [-archHalfW * 0.55, 0.145 * S],
    [0, 0.165 * S],
    [archHalfW * 0.55, 0.145 * S],
    [archHalfW, 0.09 * S],
    [archHalfW, 0],
    [archHalfW - 0.075 * S, 0],
    [archHalfW * 0.45, 0.068 * S],
    [0, 0.082 * S],
    [-archHalfW * 0.45, 0.068 * S],
    [-(archHalfW - 0.075 * S), 0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.052 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const archMesh = markNamedPart(makeMesh('forge_firebox_arch', archGeo, matMortar));
  archMesh.position.set(0, L.hearthTopY + L.boxH - L.boxWallT - 0.02 * S, L.boxFrontZ + 0.012 * S);
  forgeBodyGroup.add(archMesh);
  archGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.072 * S, 0.012 * S, 1, 2.6, 1.18));
  const keystoneMesh = makeMesh('forge_keystone', keystoneGeo, matBrass);
  keystoneMesh.position.set(0, L.hearthTopY + L.boxH - 0.045 * S, L.boxFrontZ + 0.022 * S);
  forgeBodyGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  // Firebox Interior: Iron Grate, Glowing Coal Bed, Charcoal Chunks & Heated Ingot
  const grateBarGeo = makeRoundedBox(0.024 * S, 0.024 * S, L.boxD * 0.62, 0.005 * S, 1, 2.8);
  for (let gi = -2; gi <= 2; gi++) {
    const gBar = makeMesh(`forge_grate_bar_${gi + 3}`, grateBarGeo, matIron);
    gBar.position.set(gi * (L.openingW * 0.17), L.hearthTopY + L.boxWallT + 0.012 * S, L.boxZ + 0.02 * S);
    forgeBodyGroup.add(gBar);
  }
  grateBarGeo.dispose();

  const coalMoundGeo = makeSmoothBlob(L.openingW * 0.34, {
    wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.4, scaleX: 1.24, scaleY: 0.44, scaleZ: 0.88, seed: 19
  });
  const coalMound = markNamedPart(makeMesh('forge_ember_bed', coalMoundGeo, matEmber, false));
  coalMound.position.set(0, L.hearthTopY + L.boxWallT + 0.055 * S, L.boxZ + 0.04 * S);
  forgeBodyGroup.add(coalMound);
  coalMoundGeo.dispose();

  const coalChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  for (const [ci, cx, cy, cz] of [
    [1, -0.14, 0.05, 0.08],
    [2, 0.15, 0.06, 0.05],
    [3, -0.05, 0.08, -0.04],
    [4, 0.08, 0.07, 0.11]
  ]) {
    const chunk = makeMesh(`forge_coal_chunk_${ci}`, coalChunkGeo, matEmber, false);
    chunk.position.set(cx * S, L.hearthTopY + L.boxWallT + 0.075 * S + cy * S, L.boxZ + cz * S);
    chunk.rotation.set(0.4 * ci, 0.9 * ci, 0.25 * ci);
    forgeBodyGroup.add(chunk);
  }
  coalChunkGeo.dispose();

  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.044 * S, 0.082 * S, 0.010 * S, 1, 2.6, 0.82));
  const ingotMesh = markNamedPart(makeMesh('forge_heated_ingot', ingotGeo, matIngot, false));
  ingotMesh.position.set(-0.02 * S, L.hearthTopY + L.boxWallT + 0.145 * S, L.boxZ + 0.06 * S);
  ingotMesh.rotation.set(0.08, 0.28, -0.06);
  forgeBodyGroup.add(ingotMesh);
  ingotGeo.dispose();

  // 4. Twin Hinged Iron Firebox Doors (door_l_pivot +X -> +Y open; door_r_pivot -X -> -Y open)
  const doorW = L.openingW * 0.5 - 0.008 * S;
  const doorH = L.openingH - 0.018 * S;
  const doorThick = 0.032 * S;
  const doorY = L.hearthTopY + L.boxWallT + L.openingH * 0.5;
  const doorOpenRad = hatchOpen * 1.75;

  const doorPanelGeo = makeRecessedPanel(doorW, doorH, doorThick, 0.042 * S, 0.016 * S, 0.008 * S, { face: '+z' });
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.72, 0.034 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const hingePinGeo = makeLatheProfile([[0, -0.028 * S], [0.016 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.085 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const ventBarGeo = makeRoundedBox(doorW * 0.56, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.8);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const limits = side === 'l' ? { y: [0, 110] } : { y: [-110, 0] };
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * (L.openingW * 0.5 + 0.006 * S), doorY, L.boxFrontZ + 0.016 * S], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: limits,
      defaultOpenRatio: hatchOpen
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * doorOpenRad, 0]
    });

    const panel = makeMesh(`forge_door_${side}_panel`, doorPanelGeo, matIron);
    panel.position.set(-sgn * (doorW * 0.5), 0, 0);
    doorOffset.add(panel);

    for (const [hi, hy] of [[1, doorH * 0.28], [2, -doorH * 0.28]]) {
      const strap = makeMesh(`forge_door_${side}_strap_${hi}`, hingeStrapGeo, matBrass);
      strap.position.set(-sgn * (doorW * 0.38), hy, doorThick * 0.5 + 0.006 * S);
      doorOffset.add(strap);

      const pin = makeMesh(`forge_door_${side}_pin_${hi}`, hingePinGeo, matBrass);
      pin.position.set(0, hy, -0.006 * S);
      doorOffset.add(pin);
    }

    for (const [vi, vy] of [[1, 0.042 * S], [2, 0], [3, -0.042 * S]]) {
      const vBar = makeMesh(`forge_door_${side}_vent_${vi}`, ventBarGeo, matBrass);
      vBar.position.set(-sgn * (doorW * 0.5), vy, 0.006 * S);
      doorOffset.add(vBar);
    }

    const handle = makeMesh(`forge_door_${side}_handle`, doorHandleGeo, matBrass);
    handle.position.set(-sgn * (doorW - 0.036 * S), 0, doorThick * 0.5 + 0.016 * S);
    doorOffset.add(handle);
  }
  doorPanelGeo.dispose(); hingeStrapGeo.dispose(); hingePinGeo.dispose(); doorHandleGeo.dispose(); ventBarGeo.dispose();

  // 5. Tapered Chimney Hood, Flue Stack, Rain Cowl & Crest Plaque
  const chimneyGroup = makeGroup('forge_chimney_group');
  animGroup.add(chimneyGroup);

  const hoodCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.048 * S, 0.064 * S, L.boxD + 0.048 * S, 0.014 * S, 1, 2.8));
  const hoodCollar = makeMesh('forge_hood_collar', hoodCollarGeo, matIron);
  hoodCollar.position.set(0, L.boxTopY + 0.022 * S, L.boxZ);
  chimneyGroup.add(hoodCollar);
  hoodCollarGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.02 * S, L.hoodH, L.boxD - 0.02 * S, 0.028 * S, 2, L.smooth, 0.48));
  const hoodMesh = markNamedPart(makeMesh('forge_chimney_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.boxTopY + L.hoodH * 0.5 + 0.012 * S, L.boxZ);
  chimneyGroup.add(hoodMesh);
  hoodGeo.dispose();

  const flueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW, L.flueH, L.flueD, 0.022 * S, 2, L.smooth, 0.90));
  const flueMesh = markNamedPart(makeMesh('forge_chimney_flue', flueGeo, matStone));
  flueMesh.position.set(0, L.hoodTopY + L.flueH * 0.5 - 0.015 * S, L.boxZ);
  chimneyGroup.add(flueMesh);
  flueGeo.dispose();

  const flueBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.036 * S, 0.048 * S, L.flueD + 0.036 * S, 0.010 * S, 1, 2.8));
  for (const [bi, by] of [[1, L.hoodTopY + L.flueH * 0.24], [2, L.hoodTopY + L.flueH * 0.78]]) {
    const band = makeMesh(`forge_flue_band_${bi}`, flueBandGeo, matIron);
    band.position.set(0, by, L.boxZ);
    chimneyGroup.add(band);
  }
  flueBandGeo.dispose();

  // Front Chimney Guild Crest Plaque + Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = makeMesh('forge_crest_plaque', plaqueGeo, matIron);
  plaqueMesh.position.set(0, L.hoodTopY + L.flueH * 0.50, L.boxZ + L.flueD * 0.5 + 0.006 * S);
  chimneyGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_forge_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized Anvil Silhouette
    ctx2d.fillStyle = '#E2B24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.42);
    ctx2d.lineTo(w * 0.78, h * 0.42);
    ctx2d.lineTo(w * 0.66, h * 0.58);
    ctx2d.lineTo(w * 0.72, h * 0.76);
    ctx2d.lineTo(w * 0.28, h * 0.76);
    ctx2d.lineTo(w * 0.34, h * 0.58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.33, w - 40);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('forge_crest_decal', plaqueMesh, matCrestDecal, [0.20 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: chimneyGroup
  });

  // Chimney Crown Rim + 4 Struts + Pitched Iron Rain Cowl (Top-Down Polish)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.08 * S, 0.056 * S, L.flueD + 0.08 * S, 0.012 * S, 1, 2.8));
  const crownMesh = makeMesh('forge_chimney_crown', crownGeo, matMortar);
  crownMesh.position.set(0, L.flueTopY, L.boxZ);
  chimneyGroup.add(crownMesh);
  crownGeo.dispose();

  const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flueW + 0.16 * S, 0.095 * S, L.flueD + 0.16 * S, 0.016 * S, 2, 2.4, 0.34));
  const cowlMesh = markNamedPart(makeMesh('forge_chimney_cowl', cowlGeo, matIron));
  cowlMesh.position.set(0, L.cowlY, L.boxZ);
  chimneyGroup.add(cowlMesh);
  cowlGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `forge_cowl_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.flueW * 0.38), L.flueTopY + 0.01 * S, L.boxZ + sz * (L.flueD * 0.38)],
        [sx * (L.flueW * 0.34), L.cowlY - 0.02 * S, L.boxZ + sz * (L.flueD * 0.34)],
        0.014 * S,
        matIron,
        { embed: 0.018 * S, parent: chimneyGroup }
      );
    }
  }

  // 6. Back-3/4 Masonry Buttress, Clean-Out Hatch & +X Side Tool Rack
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.44, L.baseH + L.boxH * 0.92, 0.14 * S, 0.020 * S, 2, L.smooth, 0.78));
  const buttressMesh = makeMesh('forge_rear_buttress', buttressGeo, matMortar);
  buttressMesh.position.set(0, L.plinthH + (L.baseH + L.boxH * 0.92) * 0.5, L.boxZ - L.boxD * 0.5 - 0.04 * S);
  forgeBodyGroup.add(buttressMesh);
  buttressGeo.dispose();

  const cleanoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const cleanoutMesh = makeMesh('forge_rear_cleanout', cleanoutGeo, matIron);
  cleanoutMesh.position.set(0, L.plinthH + 0.32 * S, L.boxZ - L.boxD * 0.5 - 0.115 * S);
  forgeBodyGroup.add(cleanoutMesh);
  cleanoutGeo.dispose();

  // +X Side Smithing Tool Rail + Hanging Forging Hammer & Tongs
  const railX = L.boxW * 0.5 + 0.075 * S;
  const railY = L.hearthTopY + 0.36 * S;
  makeStrutBetween('forge_tool_rail', [railX, railY, L.boxZ - 0.22 * S], [railX, railY, L.boxZ + 0.22 * S], 0.014 * S, matIron, { parent: forgeBodyGroup });
  for (const [ti, tz] of [[1, L.boxZ - 0.18 * S], [2, L.boxZ + 0.18 * S]]) {
    makeStrutBetween(`forge_tool_bracket_${ti}`, [L.boxW * 0.5 - 0.01 * S, railY, tz], [railX, railY, tz], 0.013 * S, matBrass, { embed: 0.016 * S, parent: forgeBodyGroup });
  }

  // Hanging Hammer on +X Rail
  const hammerGroup = makeGroup('forge_hanging_hammer');
  hammerGroup.position.set(railX + 0.006 * S, railY - 0.01 * S, L.boxZ + 0.07 * S);
  hammerGroup.rotation.set(0, 0, -0.06);
  const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  const hammerHead = makeMesh('forge_hammer_head', hammerHeadGeo, matIron);
  hammerGroup.add(hammerHead);
  hammerHeadGeo.dispose();
  makeStrutBetween('forge_hammer_handle', [0, 0, 0], [0, -0.28 * S, 0], [0.015 * S, 0.018 * S], matWood, { embedA: 0.02 * S, parent: hammerGroup });
  forgeBodyGroup.add(hammerGroup);

  // Hanging Tongs on +X Rail
  const tongsGroup = makeGroup('forge_hanging_tongs');
  tongsGroup.position.set(railX + 0.006 * S, railY - 0.01 * S, L.boxZ - 0.08 * S);
  tongsGroup.rotation.set(0.05, 0, -0.05);
  makeStrutBetween('forge_tongs_arm_1', [0, 0.02 * S, -0.012 * S], [0, -0.34 * S, -0.026 * S], 0.009 * S, matIron, { parent: tongsGroup });
  makeStrutBetween('forge_tongs_arm_2', [0, 0.02 * S, 0.012 * S], [0, -0.34 * S, 0.026 * S], 0.009 * S, matIron, { parent: tongsGroup });
  const tongsPivot = makeMesh('forge_tongs_pin', rivetGeo, matBrass);
  tongsPivot.position.set(0, -0.05 * S, 0);
  tongsGroup.add(tongsPivot);
  forgeBodyGroup.add(tongsGroup);

  // 7. Side Forge Bellows Assembly (-X Flank, controlled by hasSideBellows)
  let bellowsGroup = null;
  if (hasSideBellows) {
    bellowsGroup = makeGroup('forge_bellows_group');
    animGroup.add(bellowsGroup);

    const bX = -(L.boxW * 0.5 + 0.34 * S);
    const bY = L.hearthTopY + 0.06 * S;
    const bZ = L.boxZ - 0.04 * S;

    // Timber Trestle Frame resting firmly on y = 0
    for (const sz of [-1, 1]) {
      const legZ = bZ + sz * 0.22 * S;
      makeStrutBetween(`bellows_leg_outer_${sz > 0 ? 'f' : 'b'}`, [bX - 0.14 * S, 0, legZ], [bX - 0.05 * S, bY - 0.02 * S, legZ * 0.85 + bZ * 0.15], 0.026 * S, matWood, { embedB: 0.02 * S, parent: bellowsGroup });
      makeStrutBetween(`bellows_leg_inner_${sz > 0 ? 'f' : 'b'}`, [bX + 0.14 * S, 0, legZ], [bX + 0.05 * S, bY - 0.02 * S, legZ * 0.85 + bZ * 0.15], 0.026 * S, matWood, { embedB: 0.02 * S, parent: bellowsGroup });
    }
    makeStrutBetween('bellows_crossbar', [bX, bY - 0.03 * S, bZ - 0.20 * S], [bX, bY - 0.03 * S, bZ + 0.20 * S], 0.024 * S, matWood, { parent: bellowsGroup });
    makeStrutBetween('bellows_stretcher', [bX - 0.10 * S, 0.24 * S, bZ - 0.20 * S], [bX - 0.10 * S, 0.24 * S, bZ + 0.20 * S], 0.020 * S, matWood, { parent: bellowsGroup });

    // Teardrop Bellows Board Profile (in XZ plane, nozzle pointing +X toward firebox)
    const boardPts = [
      [0.24 * S, 0.045 * S],
      [0.06 * S, 0.19 * S],
      [-0.14 * S, 0.22 * S],
      [-0.24 * S, 0.14 * S],
      [-0.24 * S, -0.14 * S],
      [-0.14 * S, -0.22 * S],
      [0.06 * S, -0.19 * S],
      [0.24 * S, -0.045 * S]
    ];
    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, 0.032 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 1 }));

    const lowerBoard = makeMesh('bellows_lower_board', boardGeo, matWood);
    lowerBoard.position.set(bX, bY, bZ);
    bellowsGroup.add(lowerBoard);

    // Pleated Leather Accordion Gussets
    for (let pi = 0; pi < 3; pi++) {
      const pFrac = (pi + 1) / 4;
      const pleatScale = 0.88 + (pi % 2 === 0 ? 0.06 : -0.04);
      const pleatGeo = makeBeveledExtrude(boardPts, 0.046 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 1 });
      const pleatMesh = makeMesh(`bellows_pleat_${pi + 1}`, pleatGeo, matLeather);
      pleatMesh.scale.set(pleatScale, 1, pleatScale);
      pleatMesh.position.set(bX, bY + 0.03 * S + pFrac * 0.16 * S, bZ);
      pleatMesh.rotation.z = -pFrac * 0.18;
      bellowsGroup.add(pleatMesh);
      pleatGeo.dispose();
    }

    // Articulated Upper Bellows Pump Board (lever_pivot at nozzle end)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', bellowsGroup, [bX + 0.22 * S, bY + 0.05 * S, bZ], {
      role: 'bellows_pump',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-16, 16] },
      defaultOpenRatio: hatchOpen
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'bellows_pump_offset', {
      rot: [0, 0, -0.24 + hatchOpen * 0.14]
    });

    const upperBoard = markNamedPart(makeMesh('bellows_upper_board', boardGeo, matWood));
    upperBoard.position.set(-0.22 * S, 0.14 * S, 0);
    leverOffset.add(upperBoard);
    boardGeo.dispose();

    const pumpHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const pumpHandle = makeMesh('bellows_pump_handle', pumpHandleGeo, matBrass);
    pumpHandle.position.set(-0.48 * S, 0.155 * S, 0);
    leverOffset.add(pumpHandle);
    pumpHandleGeo.dispose();

    // Brass Nozzle Cone & Tuyere Air Pipe Embedded into Firebox Wall
    const nozzleGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.046 * S, 0.03 * S],
      [0.028 * S, 0.14 * S],
      [0, 0.14 * S]
    ], 12);
    const nozzleMesh = makeMesh('bellows_brass_nozzle', nozzleGeo, matBrass);
    nozzleMesh.rotation.z = -Math.PI * 0.5;
    nozzleMesh.position.set(bX + 0.21 * S, bY + 0.05 * S, bZ);
    bellowsGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    makeStrutBetween(
      'bellows_tuyere_pipe',
      [bX + 0.32 * S, bY + 0.05 * S, bZ],
      [-L.boxW * 0.5 + 0.03 * S, L.hearthTopY + 0.14 * S, bZ],
      0.026 * S,
      matIron,
      { embed: 0.025 * S, parent: bellowsGroup }
    );
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.hearthTopY + L.boxWallT + 0.18 * S, L.boxZ + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.hearthW * 0.32, L.hearthTopY + 0.005 * S, L.hearthD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('vfx_exhaust', animGroup, [0, L.cowlY + 0.06 * S, L.boxZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(forgeBodyGroup, {
    name: 'col_forge_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chimneyGroup, {
    name: 'col_forge_chimney',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bellowsGroup) {
    addAutoCollider(bellowsGroup, {
      name: 'col_forge_bellows',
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