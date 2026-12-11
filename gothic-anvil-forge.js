// Asset: gothic_anvil_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Gothic Blacksmith Anvil & Stone Hearth Forge with Articulated Bellows Lever & Ash Drawer
export const meta = {
  id: 'gothic_anvil_forge',
  name: 'Gothic Anvil Forge',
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
  affordances: ['placeable_floor', 'crafting_station', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['gothic', 'anvil', 'forge', 'blacksmith', 'crafting', 'dungeon', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Anvil face center for placing heated blades, ingots, or smithing tools',
    interior_socket: 'Glowing stone hearth coal bed for crucible, fire VFX, or ore pickups',
    slot_1: 'Right anvil side rest for blacksmith hammer or tongs',
    slot_2: 'Left stone plinth ledge for quench bucket, lantern, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gothic',
      options: ['obsidian_gothic', 'cathedral_bronze', 'ashen_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    forgeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.32,
      max: 1.88,
      step: 0.04
    },
    hasQuenchStation: {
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
      label: 'Obsidian Gothic Forge',
      values: { colorway: 'obsidian_gothic', accentColor: '', forgeWidth: 1.56, hasQuenchStation: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Anvil',
      values: { colorway: 'ashen_crypt', accentColor: '', forgeWidth: 1.32, hasQuenchStation: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Foundry',
      values: { colorway: 'cathedral_bronze', accentColor: '', forgeWidth: 1.84, hasQuenchStation: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stoked Midnight Hearth',
      values: { colorway: 'obsidian_gothic', accentColor: '#FF6A1A', forgeWidth: 1.60, hasQuenchStation: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bronze Hearth',
      values: { colorway: 'cathedral_bronze', accentColor: '#00E5FF', forgeWidth: 1.72, hasQuenchStation: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blacksmith_runic_hammer',
    'gothic_iron_tongs',
    'hanging_forge_lantern',
    'coal_ore_barrow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gothic', 'cathedral_bronze', 'ashen_crypt'], 'obsidian_gothic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const forgeWidth = clamp(options.forgeWidth, 1.32, 1.88, 1.56);
  const hasQuenchStation = options.hasQuenchStation !== undefined ? Boolean(options.hasQuenchStation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, forgeWidth, hasQuenchStation, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_gothic:  { stone: '#4E5460', stoneDark: '#363B45', iron: '#2F3540', steel: '#9AA6B4', brass: '#D4A24C', wood: '#7C4F2C', leather: '#5A3222', ember: '#FF8C24' },
    cathedral_bronze: { stone: '#6E6964', stoneDark: '#4C4743', iron: '#3A3430', steel: '#B4B0A8', brass: '#E0AE54', wood: '#8B5A32', leather: '#633B26', ember: '#FF9E2C' },
    ashen_crypt:      { stone: '#5E6670', stoneDark: '#3E454E', iron: '#343D48', steel: '#A8B8C8', brass: '#9CA8B8', wood: '#5B4536', leather: '#443532', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gothic;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthW = forgeWidth * S;
  const plinthD = 1.14 * S;
  const plinthH = 0.10 * S;
  const deckY = plinthH;
  const hearthW = Math.min(plinthW * 0.56, 0.94 * S);
  const hearthD = 0.54 * S;
  const hearthH = 0.62 * S;
  const hearthZ = -plinthD * 0.5 + hearthD * 0.5 + 0.08 * S;
  const hearthTopY = deckY + hearthH;
  const hoodH = 0.68 * S;
  const flueH = 0.44 * S;
  const stumpH = 0.44 * S;
  const rStump = 0.165 * S;
  const anvilX = 0.04 * S;
  const anvilZ = plinthD * 0.5 - 0.28 * S;
  const anvilH = 0.30 * S;
  const anvilY = deckY + stumpH;
  const bellowsX = hearthW * 0.5 + 0.20 * S;
  const bellowsY = deckY + 0.44 * S;
  const bellowsZ = hearthZ + 0.04 * S;
  const quenchX = -plinthW * 0.5 + 0.24 * S;
  const quenchZ = anvilZ - 0.06 * S;
  const rTub = 0.16 * S;
  const tubH = 0.42 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, deckY,
    hearthW, hearthD, hearthH, hearthZ, hearthTopY, hoodH, flueH,
    stumpH, rStump, anvilX, anvilZ, anvilH, anvilY,
    bellowsX, bellowsY, bellowsZ, quenchX, quenchZ, rTub, tubH
  });

  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_forge_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matSteel = makeMat('mat_forge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrass = makeMat('mat_forge_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
  });
  const matLeather = makeMat('mat_forge_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matCoal = makeMat('mat_forge_coal', 'stone_mineral', {
    color: '#25282E', roughness: 0.91, metalness: 0.04
  });
  const matWater = makeMat('mat_forge_water', 'glass_clear', {
    color: '#2C4F60', roughness: 0.10, metalness: 0.18
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: emberHex, roughness: 0.20, metalness: 0.06,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gothic;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_stone_dark) matByName.mat_forge_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_steel) matByName.mat_forge_steel.color.set(p.steel);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(eHex);
      setDayEmissive(matByName.mat_forge_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_forge_ember, eHex, 1.55);
    }
  });

  // 1. Stepped Gothic Stone Plinth & Corner Iron Clamps
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.62, L.plinthD, 0.018 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('forge_plinth_base', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.31, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.05 * S, L.plinthH * 0.44, L.plinthD - 0.05 * S, 0.014 * S, 2, 2.4));
  const deckMesh = markNamedPart(makeMesh('forge_plinth_deck', deckGeo, matStone));
  deckMesh.position.set(0, L.plinthH * 0.78, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthH * 0.92, 0.085 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.48, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(clampMesh);

      const rev = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rev.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.94, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(rev);
    }
  }
  clampGeo.dispose();

  // 2. Gothic Stone Hearth Base (Hollow Fire Basin) + Sliding Ash Drawer
  const hearthGroup = makeMesh('hearth_pedestal', makeRecessedPanel(
    L.hearthW, L.hearthH, L.hearthD, 0.085 * S, L.hearthH * 0.34, 0.018 * S, { upAxis: '+y' }
  ), matStone);
  markNamedPart(hearthGroup);
  hearthGroup.position.set(0, L.deckY + L.hearthH * 0.5 - 0.012 * S, L.hearthZ);
  animGroup.add(hearthGroup);

  const mantelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW + 0.06 * S, 0.065 * S, L.hearthD + 0.05 * S, 0.014 * S, 2, 2.5));
  const mantelMesh = markNamedPart(makeMesh('hearth_mantel_rim', mantelGeo, matStoneDark));
  mantelMesh.position.set(0, L.hearthTopY - 0.025 * S, L.hearthZ);
  animGroup.add(mantelMesh);
  mantelGeo.dispose();

  // Front recessed bay for ash drawer + prismatic slide joint
  const ashBayGeo = makeRecessedPanel(L.hearthW * 0.46, 0.20 * S, 0.08 * S, 0.032 * S, 0.055 * S, 0.010 * S, { face: '+z' });
  const ashBayMesh = makeMesh('hearth_ash_bay', ashBayGeo, matStoneDark);
  ashBayMesh.position.set(0, L.deckY + 0.17 * S, L.hearthZ + L.hearthD * 0.5 - 0.012 * S);
  animGroup.add(ashBayMesh);
  ashBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, L.deckY + 0.17 * S, L.hearthZ + L.hearthD * 0.5 + 0.015 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ash_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.18 * S] });

  const drawerBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hearthW * 0.38, 0.13 * S, 0.24 * S, 0.022 * S, 0.09 * S, 0.008 * S, { upAxis: '+y' }));
  const drawerMesh = markNamedPart(makeMesh('ash_drawer_tray', drawerBoxGeo, matIron));
  drawerMesh.position.set(0, 0, -0.10 * S);
  drawerOffset.add(drawerMesh);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW * 0.41, 0.145 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const drawerFace = makeMesh('ash_drawer_face', drawerFaceGeo, matIron);
  drawerFace.position.set(0, 0, 0.018 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullRing = makeMesh('ash_drawer_ring', new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 12), matBrass);
  pullRing.position.set(0, -0.008 * S, 0.042 * S);
  drawerOffset.add(pullRing);

  // Rear & side gothic stone buttresses for 360-degree back_34 polish
  const buttressGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, L.hearthH + 0.02 * S, 0.13 * S, 0.014 * S, 1, 2.8, 0.78)));
  for (const sx of [-1, 1]) {
    const buttF = makeMesh(`hearth_buttress_${sx > 0 ? 'l' : 'r'}_f`, buttressGeo, matStoneDark);
    buttF.position.set(sx * (L.hearthW * 0.5 + 0.015 * S), L.deckY + L.hearthH * 0.5 - 0.01 * S, L.hearthZ + L.hearthD * 0.36);
    animGroup.add(buttF);

    const buttB = makeMesh(`hearth_buttress_${sx > 0 ? 'l' : 'r'}_b`, buttressGeo, matStoneDark);
    buttB.position.set(sx * (L.hearthW * 0.5 + 0.015 * S), L.deckY + L.hearthH * 0.5 - 0.01 * S, L.hearthZ - L.hearthD * 0.36);
    animGroup.add(buttB);
  }
  buttressGeo.dispose();

  const rearArchRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW * 0.24, L.hearthH * 0.92, 0.08 * S, 0.012 * S, 1, 2.8, 0.84));
  const rearArchRib = makeMesh('hearth_rear_buttress', rearArchRibGeo, matStoneDark);
  rearArchRib.position.set(0, L.deckY + L.hearthH * 0.46, L.hearthZ - L.hearthD * 0.5 - 0.025 * S);
  animGroup.add(rearArchRib);
  rearArchRibGeo.dispose();

  // 3. Glowing Coal Bed & Faceted Ember Chunks
  const coalGeo = makeSmoothBlob(L.hearthW * 0.27, {
    wSeg: 14, hSeg: 9, amp: 0.12, freq: 3.4, scaleX: 1.28, scaleY: 0.42, scaleZ: 0.74, seed: 19
  });
  const coalMesh = markNamedPart(makeMesh('hearth_coal_bed', coalGeo, matCoal));
  coalMesh.position.set(0, L.hearthTopY - 0.075 * S, L.hearthZ + 0.01 * S);
  animGroup.add(coalMesh);
  coalGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const emberCoords = [
    [-0.14, 0.022, 0.04, 1.0],
    [0.0, 0.048, -0.01, 1.35],
    [0.13, 0.026, 0.03, 1.05],
    [-0.06, 0.035, -0.07, 0.92],
    [0.08, 0.032, 0.07, 0.88]
  ];
  for (const [ei, [ex, ey, ez, esc]] of emberCoords.entries()) {
    const emb = makeMesh(`hearth_ember_${ei + 1}`, emberGeo, matEmber, false);
    emb.position.set(ex * S, L.hearthTopY - 0.055 * S + ey * S, L.hearthZ + ez * S);
    emb.scale.setScalar(esc);
    emb.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  // 4. Pointed Gothic Arch Hood, Iron Straps, Chimney Flue & Pinnacles
  const pillarH = 0.36 * S;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, pillarH, 0.11 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const pil = makeMesh(`hearth_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matStoneDark);
    pil.position.set(sx * (L.hearthW * 0.5 - 0.055 * S), L.hearthTopY + pillarH * 0.5 - 0.015 * S, L.hearthZ - L.hearthD * 0.22);
    animGroup.add(pil);
  }
  pillarGeo.dispose();

  const backWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW - 0.06 * S, pillarH + 0.06 * S, 0.10 * S, 0.012 * S, 1, 2.8));
  const backWall = markNamedPart(makeMesh('hearth_fireback', backWallGeo, matStone));
  backWall.position.set(0, L.hearthTopY + pillarH * 0.5 - 0.01 * S, L.hearthZ - L.hearthD * 0.5 + 0.055 * S);
  animGroup.add(backWall);
  backWallGeo.dispose();

  // Forged iron fire grate bars along front hearth lip
  for (const gx of [-0.22, -0.11, 0.0, 0.11, 0.22]) {
    makeStrutBetween(
      `hearth_grate_${Math.round((gx + 0.3) * 100)}`,
      [gx * L.hearthW, L.hearthTopY - 0.02 * S, L.hearthZ + L.hearthD * 0.42],
      [gx * L.hearthW, L.hearthTopY + 0.11 * S, L.hearthZ + L.hearthD * 0.42],
      [0.012 * S, 0.010 * S],
      matIron,
      { embed: 0.012 * S, parent: animGroup }
    );
  }
  makeStrutBetween(
    'hearth_grate_toprail',
    [-0.26 * L.hearthW, L.hearthTopY + 0.105 * S, L.hearthZ + L.hearthD * 0.42],
    [0.26 * L.hearthW, L.hearthTopY + 0.105 * S, L.hearthZ + L.hearthD * 0.42],
    0.013 * S,
    matIron,
    { embed: 0.010 * S, parent: animGroup }
  );

  // Pointed gothic arch hood
  const hoodBaseY = L.hearthTopY + pillarH - 0.03 * S;
  const hw = L.hearthW * 0.52;
  const hTopW = L.hearthW * 0.23;
  const hoodPts = [
    [-hw, 0],
    [-hw, L.hoodH * 0.18],
    [-hTopW, L.hoodH * 0.84],
    [0, L.hoodH],
    [hTopW, L.hoodH * 0.84],
    [hw, L.hoodH * 0.18],
    [hw, 0]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.hearthD * 0.90, 0.022 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('forge_gothic_hood', hoodGeo, matStoneDark));
  hoodMesh.position.set(0, hoodBaseY, L.hearthZ - 0.01 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Iron gothic strap bands wrapping hood + brass medallion crest
  const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-hw - 0.014 * S, -0.01 * S],
    [-hw - 0.014 * S, 0.065 * S],
    [hw + 0.014 * S, 0.065 * S],
    [hw + 0.014 * S, -0.01 * S]
  ], L.hearthD * 0.94, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const hoodBand = makeMesh('hood_iron_collar', strapGeo, matIron);
  hoodBand.position.set(0, hoodBaseY + 0.012 * S, L.hearthZ - 0.01 * S);
  animGroup.add(hoodBand);
  strapGeo.dispose();

  // Chimney flue & gothic crown cap
  const flueY = hoodBaseY + L.hoodH * 0.82;
  const flueW = L.hearthW * 0.34;
  const flueD = L.hearthD * 0.52;
  const flueGeo = bakeConvexEdgeHighlight(makeRoundedBox(flueW, L.flueH, flueD, 0.016 * S, 2, 2.5, 0.86));
  const flueMesh = markNamedPart(makeMesh('forge_chimney_flue', flueGeo, matStone));
  flueMesh.position.set(0, flueY + L.flueH * 0.5, L.hearthZ - 0.03 * S);
  animGroup.add(flueMesh);
  flueGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(flueW + 0.07 * S, 0.055 * S, flueD + 0.07 * S, 0.012 * S, 1, 2.8));
  const crownMesh = makeMesh('chimney_crown_cap', crownGeo, matIron);
  crownMesh.position.set(0, flueY + L.flueH + 0.015 * S, L.hearthZ - 0.03 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Gothic spire pinnacles on hood shoulders
  const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.036 * S, 0.04 * S], [0.022 * S, 0.14 * S], [0.006 * S, 0.24 * S], [0, 0.26 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    const sp = makeMesh(`hood_pinnacle_${sx > 0 ? 'l' : 'r'}`, spireGeo, matIron);
    sp.position.set(sx * (hw - 0.045 * S), hoodBaseY + L.hoodH * 0.15, L.hearthZ + L.hearthD * 0.36);
    animGroup.add(sp);
  }
  spireGeo.dispose();

  // 5. Front-Center Hero Gothic Anvil on Bound Oak Stump
  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStump * 1.16, 0],
    [L.rStump * 1.06, L.stumpH * 0.18],
    [L.rStump * 0.98, L.stumpH * 0.62],
    [L.rStump * 1.02, L.stumpH * 0.94],
    [L.rStump * 0.96, L.stumpH],
    [0, L.stumpH]
  ], 14);
  const stumpMesh = markNamedPart(makeMesh('anvil_oak_stump', stumpGeo, matWood));
  stumpMesh.position.set(L.anvilX, L.deckY - 0.012 * S, L.anvilZ);
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  for (const [hi, hy] of [[1, 0.14], [2, 0.34]]) {
    const hoop = makeMesh(`stump_iron_hoop_${hi}`, new THREE.TorusGeometry(L.rStump * 1.02, 0.014 * S, 8, 18), matIron);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(L.anvilX, L.deckY + hy * S, L.anvilZ);
    animGroup.add(hoop);
  }

  // Hero Gothic Anvil silhouette (beveled waist + broad steel face + tapered horn + gothic heel)
  const anvilPts = [
    [-0.17 * S, 0],
    [-0.17 * S, 0.055 * S],
    [-0.095 * S, 0.135 * S],
    [-0.165 * S, 0.215 * S],
    [-0.22 * S, L.anvilH - 0.045 * S],
    [-0.22 * S, L.anvilH],
    [0.16 * S, L.anvilH],
    [0.16 * S, L.anvilH - 0.075 * S],
    [0.095 * S, 0.135 * S],
    [0.17 * S, 0.055 * S],
    [0.17 * S, 0]
  ];
  const anvilBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(anvilPts, 0.18 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const anvilBody = markNamedPart(makeMesh('gothic_anvil_body', anvilBodyGeo, matIron));
  anvilBody.position.set(L.anvilX, L.anvilY - 0.014 * S, L.anvilZ);
  animGroup.add(anvilBody);
  anvilBodyGeo.dispose();

  const anvilFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.39 * S, 0.046 * S, 0.195 * S, 0.010 * S, 2, 2.6));
  const anvilFace = markNamedPart(makeMesh('gothic_anvil_face', anvilFaceGeo, matSteel));
  anvilFace.position.set(L.anvilX - 0.025 * S, L.anvilY + L.anvilH - 0.022 * S, L.anvilZ);
  animGroup.add(anvilFace);
  anvilFaceGeo.dispose();

  // Conical anvil horn pointing +X (rotation.z = -PI/2 maps +Y -> +X)
  const hornLen = 0.25 * S;
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.078 * S, 0],
    [0.068 * S, hornLen * 0.35],
    [0.042 * S, hornLen * 0.72],
    [0.016 * S, hornLen * 0.96],
    [0, hornLen]
  ], 14, [0.88, 1.0, 0.96]));
  const hornMesh = markNamedPart(makeMesh('gothic_anvil_horn', hornGeo, matSteel));
  hornMesh.rotation.z = -Math.PI * 0.5;
  hornMesh.position.set(L.anvilX + 0.13 * S, L.anvilY + L.anvilH - 0.068 * S, L.anvilZ);
  animGroup.add(hornMesh);
  hornGeo.dispose();

  // Heated glowing iron sword blank resting on anvil face
  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.062 * S, 0.006 * S, 1, 2.6));
  const ingotMesh = markNamedPart(makeMesh('heated_iron_billet', ingotGeo, matEmber, false));
  ingotMesh.position.set(L.anvilX - 0.03 * S, L.anvilY + L.anvilH + 0.010 * S, L.anvilZ + 0.01 * S);
  ingotMesh.rotation.y = 0.18;
  animGroup.add(ingotMesh);
  ingotGeo.dispose();

  // 6. Articulated Gothic Leather Bellows on +X Flank (`lever_pivot`)
  makeStrutBetween(
    'bellows_stand_leg_f',
    [L.bellowsX + 0.02 * S, L.deckY - 0.01 * S, L.bellowsZ + 0.12 * S],
    [L.bellowsX + 0.02 * S, L.bellowsY - 0.03 * S, L.bellowsZ + 0.08 * S],
    0.024 * S,
    matIron,
    { embed: 0.014 * S, parent: animGroup }
  );
  makeStrutBetween(
    'bellows_stand_leg_b',
    [L.bellowsX + 0.02 * S, L.deckY - 0.01 * S, L.bellowsZ - 0.12 * S],
    [L.bellowsX + 0.02 * S, L.bellowsY - 0.03 * S, L.bellowsZ - 0.08 * S],
    0.024 * S,
    matIron,
    { embed: 0.014 * S, parent: animGroup }
  );
  // Tuyere air pipe connecting bellows into hearth stone wall
  makeStrutBetween(
    'bellows_tuyere_pipe',
    [L.hearthW * 0.44, L.bellowsY + 0.01 * S, L.bellowsZ],
    [L.bellowsX - 0.06 * S, L.bellowsY + 0.01 * S, L.bellowsZ],
    [0.032 * S, 0.026 * S],
    matIron,
    { embed: 0.02 * S, parent: animGroup }
  );

  const bellowsBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.034 * S, 0.30 * S, 0.010 * S, 1, 2.6, 0.85));
  const bellowsBase = markNamedPart(makeMesh('bellows_lower_board', bellowsBaseGeo, matWood));
  bellowsBase.position.set(L.bellowsX, L.bellowsY - 0.025 * S, L.bellowsZ);
  animGroup.add(bellowsBase);
  bellowsBaseGeo.dispose();

  const bellowsBagGeo = makeRoundedBox(0.21 * S, 0.10 * S, 0.25 * S, 0.024 * S, 2, 2.2, 0.90);
  const bellowsBag = makeMesh('bellows_leather_bag', bellowsBagGeo, matLeather);
  bellowsBag.position.set(L.bellowsX, L.bellowsY + 0.038 * S, L.bellowsZ);
  animGroup.add(bellowsBag);
  bellowsBagGeo.dispose();

  // Zeroed `lever_pivot` at rear edge of bellows; preview angle sunk into `lever_pump_offset`
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bellowsX, L.bellowsY + 0.085 * S, L.bellowsZ - 0.14 * S], {
    role: 'bellows_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', { rot: [-openAmount * 0.46, 0, 0] });

  const bellowsTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.032 * S, 0.31 * S, 0.010 * S, 1, 2.6, 0.85));
  const bellowsTop = markNamedPart(makeMesh('bellows_upper_paddle', bellowsTopGeo, matWood));
  bellowsTop.position.set(0, 0.016 * S, 0.14 * S);
  leverOffset.add(bellowsTop);
  bellowsTopGeo.dispose();

  const handleBar = makeStrutBetween(
    'bellows_lever_handle',
    [0, 0.025 * S, 0.26 * S],
    [0.02 * S, 0.08 * S, 0.44 * S],
    [0.016 * S, 0.020 * S],
    matBrass,
    { embed: 0.014 * S, parent: leverOffset }
  );
  markNamedPart(handleBar);

  // 7. Optional Quench Barrel & Forged Tool Rack on -X Flank (`hasQuenchStation`)
  const quenchNodes = [];
  if (hasQuenchStation) {
    const tubGeo = makeLatheProfile([
      [0, 0],
      [L.rTub * 0.92, 0],
      [L.rTub * 1.04, L.tubH * 0.52],
      [L.rTub * 0.96, L.tubH],
      [L.rTub * 0.84, L.tubH],
      [L.rTub * 0.84, L.tubH * 0.86],
      [0, L.tubH * 0.86]
    ], 14);
    const tubMesh = markNamedPart(makeMesh('quench_oak_barrel', tubGeo, matWood));
    tubMesh.position.set(L.quenchX, L.deckY - 0.012 * S, L.quenchZ);
    animGroup.add(tubMesh);
    quenchNodes.push(tubMesh);
    tubGeo.dispose();

    const waterGeo = new THREE.CylinderGeometry(L.rTub * 0.85, L.rTub * 0.85, 0.02 * S, 14);
    const waterMesh = makeMesh('quench_water_surface', waterGeo, matWater, false);
    waterMesh.position.set(L.quenchX, L.deckY + L.tubH * 0.88, L.quenchZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    for (const [ti, ty] of [[1, 0.11], [2, 0.31]]) {
      const tHoop = makeMesh(`quench_hoop_${ti}`, new THREE.TorusGeometry(L.rTub * 1.02, 0.011 * S, 8, 16), matIron);
      tHoop.rotation.x = Math.PI * 0.5;
      tHoop.position.set(L.quenchX, L.deckY + ty * S, L.quenchZ);
      animGroup.add(tHoop);
    }

    // Forged tongs resting diagonally in quench tub
    const tongsShaft = makeStrutBetween(
      'quench_forged_tongs',
      [L.quenchX - 0.03 * S, L.deckY + L.tubH * 0.72, L.quenchZ],
      [L.quenchX + 0.07 * S, L.deckY + L.tubH + 0.18 * S, L.quenchZ - 0.06 * S],
      [0.010 * S, 0.012 * S],
      matIron,
      { embed: 0.010 * S, parent: animGroup }
    );
    quenchNodes.push(tongsShaft);

    // Wrought-iron hammer stand behind quench tub
    const rackZ = L.hearthZ + 0.10 * S;
    const rackPost = makeStrutBetween(
      'tool_rack_upright',
      [L.quenchX - 0.02 * S, L.deckY - 0.01 * S, rackZ],
      [L.quenchX - 0.02 * S, L.deckY + 0.62 * S, rackZ],
      0.018 * S,
      matIron,
      { embed: 0.015 * S, parent: animGroup }
    );
    quenchNodes.push(rackPost);

    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.055 * S, 0.010 * S, 1, 2.8));
    const hammerHead = markNamedPart(makeMesh('rack_smith_hammer', hammerHeadGeo, matSteel));
    hammerHead.position.set(L.quenchX + 0.04 * S, L.deckY + 0.58 * S, rackZ + 0.04 * S);
    hammerHead.rotation.z = 0.25;
    animGroup.add(hammerHead);
    quenchNodes.push(hammerHead);
    hammerHeadGeo.dispose();

    makeStrutBetween(
      'rack_hammer_handle',
      [L.quenchX + 0.04 * S, L.deckY + 0.58 * S, rackZ + 0.04 * S],
      [L.quenchX - 0.01 * S, L.deckY + 0.28 * S, rackZ + 0.04 * S],
      0.014 * S,
      matWood,
      { embed: 0.012 * S, parent: animGroup }
    );
  }
  rivetGeo.dispose();

  // 8. Surface Decals (Gothic Forge Lintel Plaque + Anvil Guild Crest)
  const matPlaqueDecal = makeCanvasDecal('mat_forge_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GOTHIC FORGE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.30 });

  mountSurfaceDecal('forge_lintel_plaque', hoodBand, matPlaqueDecal, [L.hearthW * 0.54, 0.062 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matCrestDecal = makeCanvasDecal('mat_anvil_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 10);
    ctx2d.lineTo(w - 14, h * 0.45);
    ctx2d.lineTo(w * 0.5, h - 10);
    ctx2d.lineTo(14, h * 0.45);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('anvil_guild_crest', anvilBody, matCrestDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.anvilX - 0.02 * S, L.anvilY + L.anvilH + 0.025 * S, L.anvilZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hearthTopY + 0.03 * S, L.hearthZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.anvilX + 0.24 * S, L.anvilY + L.anvilH - 0.02 * S, L.anvilZ], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.quenchX, L.deckY + (hasQuenchStation ? L.tubH + 0.02 * S : 0.02 * S), L.quenchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, hearthGroup, hoodMesh, flueMesh], {
    name: 'col_forge_hearth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([stumpMesh, anvilBody, anvilFace, hornMesh], {
    name: 'col_anvil_station',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasQuenchStation && quenchNodes.length > 0) {
    addAutoCollider(quenchNodes, {
      name: 'col_quench_station',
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