// Asset: field_blacksmith_forge | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Portable field blacksmith forge with recessed ember hearth, articulated bellows lever, sliding ash drawer, rear spark hood/chimney, and optional stump anvil + oak quench bucket cluster.
export const meta = {
  id: 'field_blacksmith_forge',
  name: 'Field Blacksmith Forge',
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
  affordances: ['placeable_floor', 'crafting_station', 'interactive_mechanism', 'light_source', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'crafting', 'camp', 'medieval', 'anvil', 'fire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glowing coal hearth for heated ingots, weapons, or fire VFX',
    slot_1: 'Lower storage shelf for smithing tools, coal sacks, or small crafting props',
    slot_2: 'Anvil work face (or right hearth ledge) for forging items and hammers',
    top_stack: 'Top chimney vent or rear rim for rising smoke and spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campaign_iron',
      options: ['campaign_iron', 'dwarven_bronze', 'legion_steel']
    },
    hearthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasChimneyHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFieldKit: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campaign Field Forge',
      values: { colorway: 'campaign_iron', hearthWidth: 0.86, hasChimneyHood: true, hasFieldKit: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Brazier',
      values: { colorway: 'legion_steel', hearthWidth: 0.68, hasChimneyHood: false, hasFieldKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dwarven Foundry',
      values: { colorway: 'dwarven_bronze', hearthWidth: 1.10, hasChimneyHood: true, hasFieldKit: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Blazing Hearth',
      values: { colorway: 'campaign_iron', hearthWidth: 0.90, hasChimneyHood: true, hasFieldKit: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Field Smithy',
      values: { colorway: 'dwarven_bronze', hearthWidth: 1.00, hasChimneyHood: false, hasFieldKit: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_stump',
    'oak_quench_barrel',
    'forged_weapon_rack',
    'charcoal_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campaign_iron', 'dwarven_bronze', 'legion_steel'], 'campaign_iron');
  const hearthWidth = clamp(options.hearthWidth, 0.68, 1.12, 0.86);
  const hasChimneyHood = options.hasChimneyHood !== undefined ? Boolean(options.hasChimneyHood) : true;
  const hasFieldKit = options.hasFieldKit !== undefined ? Boolean(options.hasFieldKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, hearthWidth, hasChimneyHood, hasFieldKit, openAmount, nightMode, scale: scaleVal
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
    campaign_iron: {
      iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C',
      wood: '#9C6B3F', darkWood: '#6E4726', leather: '#5A3A22',
      stone: '#484E57', ember: '#FF7B1F', emberNight: '#FF9E2C', water: '#2A6B7C'
    },
    dwarven_bronze: {
      iron: '#4A3E38', steel: '#C2B8AE', brass: '#E0A442',
      wood: '#7E4D2A', darkWood: '#56321A', leather: '#4D2C1B',
      stone: '#524A46', ember: '#FF6418', emberNight: '#FFB03B', water: '#2F787A'
    },
    legion_steel: {
      iron: '#343D48', steel: '#C8D3DE', brass: '#B6A88A',
      wood: '#8A6240', darkWood: '#5D4028', leather: '#4A3426',
      stone: '#505864', ember: '#FF5E2B', emberNight: '#FF8A3D', water: '#2C6378'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campaign_iron;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const S = scaleVal;
  const panW = hearthWidth * S;
  const panD = 0.64 * S;
  const panH = 0.22 * S;
  const tableY = 0.76 * S;
  const panCenterY = tableY + panH * 0.5;
  const shelfY = 0.28 * S;
  const legSpreadX = panW * 0.44;
  const legSpreadZ = panD * 0.42;
  const legTopX = panW * 0.38;
  const legTopZ = panD * 0.36;
  const rLeg = 0.028 * S;
  const rFoot = 0.052 * S;
  const footH = 0.026 * S;

  const bellowsBaseY = tableY + 0.04 * S;
  const bellowsHingeX = panW * 0.5 + 0.14 * S;
  const bellowsLen = 0.46 * S;
  const bellowsW = 0.34 * S;
  const bellowsHingeZ = 0.02 * S;

  const hoodH = 0.44 * S;
  const chimneyH = 0.56 * S;
  const rChimney = 0.088 * S;
  const chimneyZ = -panD * 0.28;

  const rStump = 0.175 * S;
  const stumpH = 0.54 * S;
  const stumpX = -(panW * 0.5 + rStump + 0.12 * S);
  const stumpZ = -0.06 * S;
  const rBucket = 0.145 * S;
  const bucketH = 0.32 * S;
  const bucketX = stumpX + 0.04 * S;
  const bucketZ = stumpZ + rStump + rBucket + 0.06 * S;

  const drawerW = panW * 0.46;
  const drawerH = 0.11 * S;
  const drawerD = panD * 0.56;
  const drawerY = tableY - drawerH * 0.5 + 0.01 * S;
  const drawerMaxSlide = 0.22 * S;

  const L = strictLayout({
    S, panW, panD, panH, tableY, panCenterY, shelfY,
    legSpreadX, legSpreadZ, legTopX, legTopZ, rLeg, rFoot, footH,
    bellowsBaseY, bellowsHingeX, bellowsLen, bellowsW, bellowsHingeZ,
    hoodH, chimneyH, rChimney, chimneyZ,
    rStump, stumpH, stumpX, stumpZ, rBucket, bucketH, bucketX, bucketZ,
    drawerW, drawerH, drawerD, drawerY, drawerMaxSlide,
    hasChimneyHood, hasFieldKit
  });

  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_forge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_forge_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_forge_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBark = makeMat('mat_forge_bark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.84, metalness: 0.01, microKind: 'bark'
  });
  const matLeather = makeMat('mat_forge_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matStone = makeMat('mat_forge_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.36, metalness: 0.06,
    emissive: nightMode ? pal.emberNight : pal.ember,
    emissiveIntensity: nightMode ? 1.65 : 0.65,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.65,
    nightEmissive: pal.emberNight, nightEmissiveIntensity: 1.65
  });
  const matWater = makeMat('mat_forge_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.18
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campaign_iron;
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_forge_steel) matByName.mat_forge_steel.color.set(p.steel);
    if (matByName.mat_forge_brass) matByName.mat_forge_brass.color.set(p.brass);
    if (matByName.mat_forge_wood) matByName.mat_forge_wood.color.set(p.wood);
    if (matByName.mat_forge_bark) matByName.mat_forge_bark.color.set(p.darkWood);
    if (matByName.mat_forge_leather) matByName.mat_forge_leather.color.set(p.leather);
    if (matByName.mat_forge_stone) matByName.mat_forge_stone.color.set(p.stone);
    if (matByName.mat_forge_water) matByName.mat_forge_water.color.set(p.water);
    if (matByName.mat_forge_ember) {
      matByName.mat_forge_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_forge_ember, p.ember, 0.65);
      setNightEmissive(matByName.mat_forge_ember, p.emberNight, 1.65);
    }
  });

  const hearthGroup = makeGroup('hearth_assembly');
  animGroup.add(hearthGroup);

  // 1. Primary Hearth Firepan (Recessed Cavity) & Legs
  const panGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.panW, L.panH, L.panD, 0.068 * S, L.panH * 0.62, 0.016 * S, { upAxis: '+y' })
  );
  const panMesh = markNamedPart(makeMesh('forge_firepan', panGeo, matIron));
  panMesh.position.set(0, L.panCenterY, 0);
  hearthGroup.add(panMesh);
  panGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panW * 0.96, 0.044 * S, L.panD * 0.96, 0.010 * S, 2, smooth));
  const apronMesh = makeMesh('forge_under_apron', apronGeo, matIron);
  apronMesh.position.set(0, L.tableY - 0.012 * S, 0);
  hearthGroup.add(apronMesh);
  apronGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.55], [L.rLeg * 1.15, L.footH], [0, L.footH]],
    12
  );
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pBot = [sx * L.legSpreadX, L.footH * 0.5, sz * L.legSpreadZ];
      const pTop = [sx * L.legTopX, L.tableY + 0.02 * S, sz * L.legTopZ];

      const foot = makeMesh(`forge_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * L.legSpreadX, 0, sz * L.legSpreadZ);
      hearthGroup.add(foot);

      makeStrutBetween(`forge_leg_${tag}`, pBot, pTop, [L.rLeg * 0.92, L.rLeg * 1.08], matIron, {
        embed: 0.016 * S, radialSeg: 10, parent: hearthGroup
      });

      const rivet = makeMesh(`forge_pan_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.panW * 0.5 - 0.028 * S), L.panCenterY + 0.045 * S, sz * (L.panD * 0.5 + 0.004 * S));
      hearthGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // Cross-braces & Lower Storage Shelf
  const shelfRatio = (L.shelfY - L.footH * 0.5) / (L.tableY + 0.02 * S - L.footH * 0.5);
  const braceX = L.legSpreadX + (L.legTopX - L.legSpreadX) * shelfRatio;
  const braceZ = L.legSpreadZ + (L.legTopZ - L.legSpreadZ) * shelfRatio;

  makeStrutBetween('forge_brace_front', [-braceX, L.shelfY, braceZ], [braceX, L.shelfY, braceZ], 0.017 * S, matIron, { embed: 0.018 * S, parent: hearthGroup });
  makeStrutBetween('forge_brace_back', [-braceX, L.shelfY, -braceZ], [braceX, L.shelfY, -braceZ], 0.017 * S, matIron, { embed: 0.018 * S, parent: hearthGroup });
  makeStrutBetween('forge_brace_left', [braceX, L.shelfY, -braceZ], [braceX, L.shelfY, braceZ], 0.017 * S, matIron, { embed: 0.018 * S, parent: hearthGroup });
  makeStrutBetween('forge_brace_right', [-braceX, L.shelfY, -braceZ], [-braceX, L.shelfY, braceZ], 0.017 * S, matIron, { embed: 0.018 * S, parent: hearthGroup });

  const shelfGeo = makeRoundedBox(braceX * 1.88, 0.032 * S, braceZ * 1.78, 0.008 * S, 2, smooth);
  const shelfMesh = markNamedPart(makeMesh('forge_lower_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY + 0.022 * S, 0);
  hearthGroup.add(shelfMesh);
  shelfGeo.dispose();

  // Stacked spare iron ingots on the lower shelf
  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.038 * S, 0.056 * S, 0.007 * S, 1, 2.4, 0.82));
  const ingotPositions = [
    [-0.14 * S, L.shelfY + 0.054 * S, 0.04 * S, 0.06],
    [-0.14 * S, L.shelfY + 0.054 * S, -0.04 * S, -0.04],
    [-0.14 * S, L.shelfY + 0.090 * S, 0.0, 0.10]
  ];
  for (const [idx, [ix, iy, iz, iry]] of ingotPositions.entries()) {
    const ingot = makeMesh(`shelf_ingot_${idx + 1}`, ingotGeo, matSteel);
    ingot.position.set(ix, iy, iz);
    ingot.rotation.y = iry;
    hearthGroup.add(ingot);
  }
  ingotGeo.dispose();

  // Front Forged Guild Crest Decal
  const matPlaqueDecal = makeCanvasDecal('mat_forge_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E0A442';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.32 });
  mountSurfaceDecal('forge_front_plaque', panMesh, matPlaqueDecal, [L.panW * 0.42, L.panH * 0.48], {
    face: '+z',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: hearthGroup
  });

  // 2. Coal Bed, Glowing Embers & Heated Forging Blade
  const coalBaseGeo = makeSmoothBlob(L.panW * 0.24, {
    wSeg: 14, hSeg: 9, amp: 0.12, freq: 3.6, scaleX: 1.45, scaleY: 0.32, scaleZ: 0.96, seed: 19
  });
  const coalBase = markNamedPart(makeMesh('forge_coal_bed', coalBaseGeo, matStone));
  coalBase.position.set(0, L.tableY + L.panH * 0.64, 0.02 * S);
  hearthGroup.add(coalBase);
  coalBaseGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  const emberLayout = [
    [0.0, 0.042, 0.01, 1.30, 0.72, 1.15],
    [-0.10, 0.032, 0.06, 1.05, 0.68, 0.95],
    [0.11, 0.030, -0.04, 1.10, 0.65, 1.02],
    [-0.04, 0.026, -0.09, 0.92, 0.62, 0.90],
    [0.08, 0.028, 0.09, 0.95, 0.60, 0.88]
  ];
  for (const [ei, [ex, ey, ez, sx, sy, sz]] of emberLayout.entries()) {
    const em = makeMesh(`forge_ember_${ei + 1}`, emberChunkGeo, matEmber, false);
    em.position.set(ex * S, L.tableY + L.panH * 0.68 + ey * S, ez * S);
    em.scale.set(sx, sy, sz);
    em.rotation.set(rand() * 0.8, rand() * 3.1, rand() * 0.8);
    hearthGroup.add(em);
  }
  emberChunkGeo.dispose();

  // Glowing forged blank resting diagonally across the coal bed
  const blankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.4));
  const heatedBlank = markNamedPart(makeMesh('forge_heated_blank', blankGeo, matEmber, false));
  heatedBlank.position.set(-0.04 * S, L.tableY + L.panH * 0.88, 0.03 * S);
  heatedBlank.rotation.set(0.08, 0.42, -0.14);
  hearthGroup.add(heatedBlank);
  blankGeo.dispose();

  // Rear Tool Rack Bar + Hanging Tongs & Hammer (Back-3/4 Polish)
  const rackZ = -(L.panD * 0.5 + 0.045 * S);
  const rackY = L.panCenterY - 0.02 * S;
  makeStrutBetween('forge_rack_post_l', [L.panW * 0.28, rackY, -L.panD * 0.5 + 0.01 * S], [L.panW * 0.28, rackY, rackZ], 0.012 * S, matIron, { embed: 0.012 * S, parent: hearthGroup });
  makeStrutBetween('forge_rack_post_r', [-L.panW * 0.28, rackY, -L.panD * 0.5 + 0.01 * S], [-L.panW * 0.28, rackY, rackZ], 0.012 * S, matIron, { embed: 0.012 * S, parent: hearthGroup });
  makeStrutBetween('forge_rack_bar', [-L.panW * 0.32, rackY, rackZ], [L.panW * 0.32, rackY, rackZ], 0.013 * S, matBrass, { embed: 0.010 * S, parent: hearthGroup });

  makeStrutBetween('forge_rear_tongs_a', [-0.10 * S, rackY + 0.01 * S, rackZ - 0.012 * S], [-0.12 * S, rackY - 0.26 * S, rackZ - 0.018 * S], 0.009 * S, matSteel, { embed: 0.008 * S, parent: hearthGroup });
  makeStrutBetween('forge_rear_tongs_b', [-0.08 * S, rackY + 0.01 * S, rackZ - 0.012 * S], [-0.06 * S, rackY - 0.26 * S, rackZ - 0.018 * S], 0.009 * S, matSteel, { embed: 0.008 * S, parent: hearthGroup });

  makeStrutBetween('forge_rear_poker_shaft', [0.10 * S, rackY + 0.01 * S, rackZ - 0.012 * S], [0.11 * S, rackY - 0.28 * S, rackZ - 0.016 * S], 0.010 * S, matIron, { embed: 0.008 * S, parent: hearthGroup });
  const pokerHookGeo = makeRoundedBox(0.055 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const pokerHook = makeMesh('forge_rear_poker_hook', pokerHookGeo, matIron);
  pokerHook.position.set(0.132 * S, rackY - 0.275 * S, rackZ - 0.016 * S);
  hearthGroup.add(pokerHook);
  pokerHookGeo.dispose();

  // 3. Sliding Ash / Coal Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', hearthGroup, [0, L.drawerY, L.panD * 0.14], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ash_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerBoxGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.65, 0.008 * S, { upAxis: '+y' })
  );
  const drawerBox = makeMesh('forge_ash_drawer_box', drawerBoxGeo, matIron);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, smooth));
  const drawerFace = makeMesh('forge_ash_drawer_face', drawerFaceGeo, matIron);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = new THREE.TorusGeometry(0.028 * S, 0.0075 * S, 8, 14, Math.PI);
  const drawerPull = makeMesh('forge_ash_drawer_pull', pullGeo, matBrass);
  drawerPull.rotation.set(Math.PI * 0.5, 0, 0);
  drawerPull.position.set(0, 0, L.drawerD * 0.5 + 0.020 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  // 4. Hinged Field Bellows Assembly (+X Side, lever_pivot)
  const bellowsGroup = makeGroup('bellows_assembly');
  animGroup.add(bellowsGroup);

  // Iron support bracket bridging from hearth leg & pan wall to bellows bottom board
  makeStrutBetween('bellows_bracket_a', [L.legTopX, L.tableY - 0.16 * S, L.bellowsHingeZ + 0.06 * S], [L.bellowsHingeX + L.bellowsLen * 0.45, L.bellowsBaseY, L.bellowsHingeZ + 0.06 * S], 0.018 * S, matIron, { embed: 0.018 * S, parent: bellowsGroup });
  makeStrutBetween('bellows_bracket_b', [L.legTopX, L.tableY - 0.16 * S, L.bellowsHingeZ - 0.06 * S], [L.bellowsHingeX + L.bellowsLen * 0.45, L.bellowsBaseY, L.bellowsHingeZ - 0.06 * S], 0.018 * S, matIron, { embed: 0.018 * S, parent: bellowsGroup });

  // Tuyere iron air nozzle connecting bellows into firepan wall
  const tuyereGeo = makeTaperedTube(
    [[L.panW * 0.5 - 0.04 * S, L.panCenterY - 0.01 * S, L.bellowsHingeZ], [L.bellowsHingeX + 0.04 * S, L.bellowsBaseY + 0.045 * S, L.bellowsHingeZ]],
    [0.032 * S, 0.048 * S], 10, 12
  );
  const tuyereMesh = markNamedPart(makeMesh('bellows_tuyere_nozzle', tuyereGeo, matBrass));
  bellowsGroup.add(tuyereMesh);
  tuyereGeo.dispose();

  // Teardrop bellows wooden boards profile in 2D (extruded along Y)
  const bellowsPts2D = [
    [0.0, -0.055 * S],
    [L.bellowsLen * 0.65, -L.bellowsW * 0.5],
    [L.bellowsLen, -L.bellowsW * 0.28],
    [L.bellowsLen, L.bellowsW * 0.28],
    [L.bellowsLen * 0.65, L.bellowsW * 0.5],
    [0.0, 0.055 * S]
  ];
  const boardGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(bellowsPts2D, 0.028 * S, 0.007 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 })
  );
  const lowerBoard = markNamedPart(makeMesh('bellows_lower_board', boardGeo, matWood));
  lowerBoard.position.set(L.bellowsHingeX, L.bellowsBaseY, L.bellowsHingeZ);
  bellowsGroup.add(lowerBoard);

  // Layered pleated leather bellows chamber
  const pleatCount = 3;
  for (let pi = 0; pi < pleatCount; pi++) {
    const t = (pi + 0.5) / pleatCount;
    const pleatPts = bellowsPts2D.map(([px, pz]) => [
      px * (0.94 - t * 0.04),
      pz * (0.92 - (pi % 2 === 0 ? 0.0 : 0.06))
    ]);
    const pleatGeo = makeBeveledExtrude(pleatPts, 0.036 * S, 0.009 * S, { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 1 });
    const pleat = makeMesh(`bellows_leather_pleat_${pi + 1}`, pleatGeo, matLeather);
    pleat.position.set(L.bellowsHingeX + 0.015 * S, L.bellowsBaseY + 0.028 * S + pi * 0.034 * S, L.bellowsHingeZ);
    pleat.rotation.z = openAmount * 0.18 * t;
    bellowsGroup.add(pleat);
    pleatGeo.dispose();
  }

  // Hinged Bellows Top Board & Pump Lever (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', bellowsGroup, [L.bellowsHingeX, L.bellowsBaseY + 0.135 * S, L.bellowsHingeZ], {
    role: 'bellows_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-6, 36] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', {
    rot: [0, 0, openAmount * 0.44]
  });

  const upperBoard = markNamedPart(makeMesh('bellows_upper_board', boardGeo, matWood));
  upperBoard.position.set(0, 0, 0);
  leverOffset.add(upperBoard);
  boardGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsLen * 0.85, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.4));
  const upperStrap = makeMesh('bellows_upper_strap', strapGeo, matBrass);
  upperStrap.position.set(L.bellowsLen * 0.46, 0.018 * S, 0);
  leverOffset.add(upperStrap);
  strapGeo.dispose();

  // Pump Handle Lever extending from bellows upper board (High-Contrast Affordance)
  makeStrutBetween('bellows_pump_rod', [L.bellowsLen * 0.82, 0.015 * S, 0], [L.bellowsLen + 0.16 * S, 0.06 * S, 0], 0.015 * S, matIron, {
    embed: 0.016 * S, parent: leverOffset
  });
  const handleGripGeo = makeLatheProfile(
    [[0, 0], [0.022 * S, 0], [0.026 * S, 0.03 * S], [0.024 * S, 0.11 * S], [0.018 * S, 0.13 * S], [0, 0.13 * S]],
    10
  );
  const handleGrip = markNamedPart(makeMesh('bellows_lever_grip', handleGripGeo, matBrass));
  handleGrip.rotation.z = -Math.PI * 0.42;
  handleGrip.position.set(L.bellowsLen + 0.14 * S, 0.056 * S, 0);
  leverOffset.add(handleGrip);
  handleGripGeo.dispose();

  // 5. Optional Rear Spark Hood & Riveted Field Chimney Stack
  let topSocketY = L.tableY + L.panH + 0.08 * S;
  let topSocketZ = 0;

  if (L.hasChimneyHood) {
    const hoodGroup = makeGroup('chimney_hood_assembly');
    hearthGroup.add(hoodGroup);

    const hoodBaseY = L.tableY + L.panH - 0.01 * S;
    const hoodWallPts = [
      [-L.panW * 0.46, 0],
      [L.panW * 0.46, 0],
      [L.panW * 0.24, L.hoodH],
      [-L.panW * 0.24, L.hoodH]
    ];
    const hoodBackGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(hoodWallPts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 })
    );
    const hoodBack = markNamedPart(makeMesh('forge_hood_backplate', hoodBackGeo, matIron));
    hoodBack.position.set(0, hoodBaseY, -L.panD * 0.5 + 0.032 * S);
    hoodGroup.add(hoodBack);
    hoodBackGeo.dispose();

    const canopyGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.panW * 0.92, L.hoodH * 0.62, L.panD * 0.56, 0.022 * S, 2, smooth, 0.52)
    );
    const canopyMesh = markNamedPart(makeMesh('forge_spark_hood', canopyGeo, matIron));
    canopyMesh.position.set(0, hoodBaseY + L.hoodH * 0.72, L.chimneyZ);
    hoodGroup.add(canopyMesh);
    canopyGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `forge_hood_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.panW * 0.42), hoodBaseY + 0.01 * S, -L.panD * 0.06],
        [sx * (L.panW * 0.36), hoodBaseY + L.hoodH * 0.58, L.chimneyZ + 0.10 * S],
        0.016 * S, matIron, { embed: 0.018 * S, parent: hoodGroup }
      );
    }

    const stackBaseY = hoodBaseY + L.hoodH * 0.95;
    const stackGeo = makeLatheProfile([
      [0, 0],
      [L.rChimney * 1.18, 0],
      [L.rChimney * 1.18, 0.045 * S],
      [L.rChimney, 0.06 * S],
      [L.rChimney * 0.96, L.chimneyH * 0.52],
      [L.rChimney * 1.06, L.chimneyH * 0.55],
      [L.rChimney * 0.94, L.chimneyH * 0.58],
      [L.rChimney * 0.92, L.chimneyH],
      [0, L.chimneyH]
    ], 16);
    const stackMesh = markNamedPart(makeMesh('forge_chimney_stack', stackGeo, matIron));
    stackMesh.position.set(0, stackBaseY, L.chimneyZ);
    hoodGroup.add(stackMesh);
    stackGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rChimney * 1.02, 0.014 * S, 8, 16);
    const collar = makeMesh('forge_chimney_collar', collarGeo, matBrass);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, stackBaseY + L.chimneyH * 0.55, L.chimneyZ);
    hoodGroup.add(collar);
    collarGeo.dispose();

    // Elevated rain cap supported by 3 struts
    const capY = stackBaseY + L.chimneyH + 0.095 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [L.rChimney * 1.55, 0], [L.rChimney * 1.48, 0.022 * S], [0.02 * S, 0.088 * S], [0, 0.092 * S]
    ], 14);
    const rainCap = markNamedPart(makeMesh('forge_chimney_cap', capGeo, matIron));
    rainCap.position.set(0, capY, L.chimneyZ);
    hoodGroup.add(rainCap);
    capGeo.dispose();

    for (let si = 0; si < 3; si++) {
      const ang = (si * Math.PI * 2) / 3 + 0.35;
      const rx = Math.cos(ang) * L.rChimney * 0.85;
      const rz = Math.sin(ang) * L.rChimney * 0.85;
      makeStrutBetween(
        `forge_cap_strut_${si + 1}`,
        [rx, stackBaseY + L.chimneyH - 0.01 * S, L.chimneyZ + rz],
        [rx * 1.1, capY + 0.015 * S, L.chimneyZ + rz * 1.1],
        0.009 * S, matIron, { embed: 0.012 * S, parent: hoodGroup }
      );
    }

    topSocketY = capY + 0.11 * S;
    topSocketZ = L.chimneyZ;
  }

  // 6. Optional Field Smithing Kit: Tree Stump + Horned Anvil + Oak Quench Bucket
  let kitGroup = null;
  let slot2Pos = [-(L.panW * 0.36), L.tableY + L.panH, L.panD * 0.20];

  if (L.hasFieldKit) {
    kitGroup = makeGroup('field_smithing_kit');
    animGroup.add(kitGroup);

    // Tree Stump Pedestal
    const stumpGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 1.16, 0],
      [L.rStump * 1.05, 0.08 * S],
      [L.rStump * 0.96, L.stumpH * 0.55],
      [L.rStump * 1.02, L.stumpH],
      [0, L.stumpH]
    ], 14);
    const stumpMesh = markNamedPart(makeMesh('anvil_tree_stump', stumpGeo, matBark));
    stumpMesh.position.set(L.stumpX, 0, L.stumpZ);
    kitGroup.add(stumpMesh);
    stumpGeo.dispose();

    const stumpHoopGeo = new THREE.TorusGeometry(L.rStump * 1.01, 0.014 * S, 8, 16);
    const stumpHoop = makeMesh('anvil_stump_hoop', stumpHoopGeo, matIron);
    stumpHoop.rotation.x = Math.PI * 0.5;
    stumpHoop.position.set(L.stumpX, L.stumpH * 0.78, L.stumpZ);
    kitGroup.add(stumpHoop);
    stumpHoopGeo.dispose();

    // Sculpted Horned Blacksmith Anvil
    const anvilGroup = makeGroup('blacksmith_anvil');
    anvilGroup.position.set(L.stumpX, L.stumpH - 0.012 * S, L.stumpZ);
    anvilGroup.rotation.y = 0.28;
    kitGroup.add(anvilGroup);

    const anvilFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.055 * S, 0.24 * S, 0.012 * S, 2, smooth, 0.86));
    const anvilFoot = makeMesh('anvil_foot', anvilFootGeo, matIron);
    anvilFoot.position.set(0, 0.028 * S, 0);
    anvilGroup.add(anvilFoot);
    anvilFootGeo.dispose();

    const anvilWaistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.088 * S, 0.16 * S, 0.012 * S, 2, smooth));
    const anvilWaist = makeMesh('anvil_waist', anvilWaistGeo, matIron);
    anvilWaist.position.set(0, 0.088 * S, 0);
    anvilGroup.add(anvilWaist);
    anvilWaistGeo.dispose();

    const anvilFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.072 * S, 0.26 * S, 0.010 * S, 2, smooth));
    const anvilFace = markNamedPart(makeMesh('anvil_face', anvilFaceGeo, matSteel));
    anvilFace.position.set(0, 0.160 * S, -0.02 * S);
    anvilGroup.add(anvilFace);
    anvilFaceGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.044 * S, 0.05 * S], [0.022 * S, 0.12 * S], [0.008 * S, 0.165 * S], [0, 0.172 * S]
    ], 12);
    const anvilHorn = markNamedPart(makeMesh('anvil_horn', hornGeo, matSteel));
    anvilHorn.rotation.x = Math.PI * 0.5;
    anvilHorn.position.set(0, 0.164 * S, 0.095 * S);
    anvilGroup.add(anvilHorn);
    hornGeo.dispose();

    // Smithing Hammer resting on anvil face
    const hammerGroup = makeGroup('anvil_hammer');
    hammerGroup.position.set(0.01 * S, 0.214 * S, -0.02 * S);
    hammerGroup.rotation.set(0, -0.45, 0);
    anvilGroup.add(hammerGroup);

    const hHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.042 * S, 0.042 * S, 0.007 * S, 1, 2.4));
    const hHead = makeMesh('smith_hammer_head', hHeadGeo, matSteel);
    hammerGroup.add(hHead);
    hHeadGeo.dispose();

    makeStrutBetween('smith_hammer_handle', [0, 0, -0.01 * S], [0, 0, -0.22 * S], [0.012 * S, 0.015 * S], matWood, {
      embed: 0.012 * S, parent: hammerGroup
    });

    slot2Pos = [L.stumpX, L.stumpH + 0.19 * S, L.stumpZ];

    // Oak Quench Bucket with Iron Hoops & Glossy Water Surface
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucket * 0.84, 0],
      [L.rBucket, L.bucketH],
      [L.rBucket * 0.88, L.bucketH],
      [L.rBucket * 0.78, L.bucketH * 0.72],
      [0, L.bucketH * 0.72]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('quench_oak_bucket', bucketGeo, matWood));
    bucketMesh.position.set(L.bucketX, 0, L.bucketZ);
    kitGroup.add(bucketMesh);
    bucketGeo.dispose();

    const waterGeo = new THREE.CylinderGeometry(L.rBucket * 0.89, L.rBucket * 0.86, 0.018 * S, 16);
    const waterMesh = makeMesh('quench_water_surface', waterGeo, matWater, false);
    waterMesh.position.set(L.bucketX, L.bucketH * 0.84, L.bucketZ);
    kitGroup.add(waterMesh);
    waterGeo.dispose();

    for (const [hi, frac] of [[1, 0.24], [2, 0.76]]) {
      const rHoop = L.rBucket * (0.84 + 0.16 * frac) + 0.006 * S;
      const hoopGeo = new THREE.TorusGeometry(rHoop, 0.010 * S, 8, 16);
      const hoop = makeMesh(`quench_bucket_hoop_${hi}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.bucketX, L.bucketH * frac, L.bucketZ);
      kitGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bailGeo = new THREE.TorusGeometry(L.rBucket * 1.02, 0.008 * S, 8, 16, Math.PI);
    const bail = makeMesh('quench_bucket_bail', bailGeo, matBrass);
    bail.position.set(L.bucketX, L.bucketH * 0.88, L.bucketZ);
    bail.rotation.set(0.55, 0.4, 0);
    kitGroup.add(bail);
    bailGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.tableY + L.panH * 0.85, 0.02 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.12 * S, L.shelfY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, slot2Pos, [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(hearthGroup, {
    name: 'col_forge_hearth',
    type: 'box',
    parentNode: hearthGroup,
    layer: 'prop'
  });
  addAutoCollider(bellowsGroup, {
    name: 'col_bellows_unit',
    type: 'box',
    parentNode: bellowsGroup,
    layer: 'mechanism'
  });
  if (kitGroup) {
    addAutoCollider(kitGroup, {
      name: 'col_field_kit',
      type: 'box',
      parentNode: kitGroup,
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