// Asset: medieval_armor_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped oak pedestal with recessed sliding maintenance drawer, forged steel cuirass/pauldrons/tassets, articulated flip-up knight visor, heraldic tabard & optional side heater shield.

export const meta = {
  id: 'medieval_armor_stand',
  name: 'Medieval Knight Armor Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'equipment_display', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'knight', 'armor', 'stand', 'medieval', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Helmet mount at top of stand post for swapping headgear',
    slot_2: 'Side iron rack bracket for hanging shields or melee weapons',
    interior_socket: 'Inside sliding pedestal drawer for whetstones, oils, or relic pickups',
    top_stack: 'Pedestal deck corner for small candles or armory tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_steel',
      options: ['royal_steel', 'obsidian_knight', 'gilded_paladin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armorStyle: {
      type: 'select',
      group: 'structure',
      default: 'full_plate',
      options: ['full_plate', 'cuirass_only', 'champion_gilded']
    },
    hasSideShield: {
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
      label: 'Royal Steel Knight Stand',
      values: { colorway: 'royal_steel', accentColor: '', armorStyle: 'full_plate', hasSideShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cuirass Rack',
      values: { colorway: 'obsidian_knight', accentColor: '', armorStyle: 'cuirass_only', hasSideShield: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Paladin Display',
      values: { colorway: 'gilded_paladin', accentColor: '', armorStyle: 'champion_gilded', hasSideShield: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Armory Watch',
      values: { colorway: 'obsidian_knight', accentColor: '#00E5FF', armorStyle: 'full_plate', hasSideShield: false, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Plumed Champion Stand',
      values: { colorway: 'gilded_paladin', accentColor: '#FF9E2C', armorStyle: 'champion_gilded', hasSideShield: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'medieval_weapon_rack',
    'knight_heater_shield',
    'blacksmith_anvil_station',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCurvedPatch, makeSubdividedSheet, makeTaperedTube,
    makeVinylHead, makeHelmetShell, makeHelmetVisor,
    createHumanoidTorsoSpec, makeConformedGarmentShell,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_steel', 'obsidian_knight', 'gilded_paladin'], 'royal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armorStyle = pick(options.armorStyle, ['full_plate', 'cuirass_only', 'champion_gilded'], 'full_plate');
  const hasSideShield = options.hasSideShield !== undefined ? Boolean(options.hasSideShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armorStyle, hasSideShield, openAmount, nightMode, scale: scaleVal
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
    royal_steel:     { wood: '#8B5A32', stone: '#6E7682', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', gem: '#FF3B6B' },
    obsidian_knight: { wood: '#5A4130', stone: '#525964', steel: '#4A5360', iron: '#2A2F38', brass: '#9AA8B8', cloth: '#2F6FD6', leather: '#3F2A1D', gem: '#00E5FF' },
    gilded_paladin:  { wood: '#6E4427', stone: '#7A828E', steel: '#D8CEBC', iron: '#434A54', brass: '#E6B84C', cloth: '#3B8C5A', leather: '#684126', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footW = 0.68 * S;
  const footH = 0.056 * S;
  const footD = 0.54 * S;
  const pedW = 0.58 * S;
  const pedH = 0.27 * S;
  const pedD = 0.44 * S;
  const capW = 0.63 * S;
  const capH = 0.040 * S;
  const capD = 0.49 * S;
  const plinthTopY = footH + pedH + capH - 0.006 * S;
  const drawerW = 0.44 * S;
  const drawerH = 0.145 * S;
  const drawerD = 0.20 * S;
  const drawerCenterY = footH + pedH * 0.5;
  const postH = 1.24 * S;
  const rPost = 0.040 * S;
  const waistY = plinthTopY + 0.56 * S;
  const torsoH = 0.50 * S;
  const shoulderY = waistY + torsoH * 0.86;
  const crossW = 0.58 * S;
  const neckY = waistY + torsoH;
  const headH = 0.29 * S;
  const headCenterY = neckY + headH * 0.54;
  const pauldronX = crossW * 0.43;
  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, footW, footH, footD, pedW, pedH, pedD, capW, capH, capD, plinthTopY,
    drawerW, drawerH, drawerD, drawerCenterY,
    postH, rPost, waistY, torsoH, shoulderY, crossW, neckY, headH, headCenterY, pauldronX, smoothVal
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile?.weatheringPreset || 'subtle'
  });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_armor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_armor_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matGem = makeMat('mat_armor_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_armor_brass) matByName.mat_armor_brass.color.set(p.brass);
    if (matByName.mat_armor_cloth) matByName.mat_armor_cloth.color.set(p.cloth);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_armor_gem) {
      matByName.mat_armor_gem.color.set(gHex);
      setDayEmissive(matByName.mat_armor_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_armor_gem, gHex, 1.35);
    }
  });

  // 1. Stepped Pedestal Base + Recessed Maintenance Drawer Cavity
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.014 * S, 2, L.smoothVal));
  const footMesh = markNamedPart(makeMesh('stand_base_plinth', footGeo, matStone));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const pedGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.056 * S, 0.22 * S, 0.014 * S, { upAxis: '+z' });
  const pedMesh = markNamedPart(makeMesh('stand_pedestal_body', pedGeo, matWood));
  pedMesh.position.set(0, L.footH + L.pedH * 0.5 - 0.004 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.012 * S, 2, L.smoothVal));
  const capMesh = markNamedPart(makeMesh('stand_pedestal_cap', capGeo, matWood));
  capMesh.position.set(0, L.footH + L.pedH + L.capH * 0.5 - 0.006 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.pedH + 0.006 * S, 0.044 * S, 0.009 * S, 1, 2.8));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cPost = makeMesh(`pedestal_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      cPost.position.set(sx * (L.pedW * 0.5 - 0.012 * S), L.drawerCenterY - 0.004 * S, sz * (L.pedD * 0.5 - 0.012 * S));
      animGroup.add(cPost);

      const rv = makeMesh(`pedestal_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.pedW * 0.5 - 0.010 * S), L.drawerCenterY + L.pedH * 0.34, sz * (L.pedD * 0.5 + 0.009 * S));
      animGroup.add(rv);
    }
  }
  cornerGeo.dispose();

  // Rear pedestal iron strap & inspection plate for back_34 polish
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const backPlate = makeMesh('pedestal_back_plate', backPlateGeo, matIron);
  backPlate.position.set(0, L.drawerCenterY - 0.004 * S, -L.pedD * 0.5 - 0.005 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // 2. Articulated Prismatic Maintenance Drawer (drawer_base_pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.drawerCenterY - 0.004 * S, L.pedD * 0.5 - L.drawerD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.20 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.19 * S] });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.007 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drawer_tray', trayGeo, matWood));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  const faceMesh = markNamedPart(makeMesh('drawer_front_face', faceGeo, matWood));
  faceMesh.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(faceMesh);
  faceGeo.dispose();

  const pullBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const pullBoss = makeMesh('drawer_pull_plate', pullBossGeo, matBrass);
  pullBoss.position.set(0, 0, L.drawerD * 0.5 + 0.021 * S);
  drawerOffset.add(pullBoss);
  pullBossGeo.dispose();

  const rRing = 0.024 * S;
  const pullRingGeo = new THREE.TorusGeometry(rRing, 0.006 * S, 8, 14);
  const pullRing = makeMesh('drawer_pull_ring', pullRingGeo, matBrass);
  pullRing.position.set(0, -0.010 * S, L.drawerD * 0.5 + 0.032 * S);
  pullRing.rotation.x = 0.25;
  drawerOffset.add(pullRing);
  pullRingGeo.dispose();

  // Drawer interior contents (whetstone + cloth roll + glowing enchantment gem)
  const whetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  const whetMesh = makeMesh('drawer_whetstone', whetGeo, matStone);
  whetMesh.position.set(-0.085 * S, -0.024 * S, 0.01 * S);
  whetMesh.rotation.y = 0.14;
  drawerOffset.add(whetMesh);
  whetGeo.dispose();

  const clothRollGeo = makeLatheProfile([
    [0, -0.055 * S], [0.026 * S, -0.055 * S], [0.028 * S, 0], [0.026 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  const clothRoll = makeMesh('drawer_oil_cloth', clothRollGeo, matCloth);
  clothRoll.rotation.z = Math.PI * 0.5;
  clothRoll.position.set(0.08 * S, -0.022 * S, -0.01 * S);
  clothRoll.rotation.y = -0.18;
  drawerOffset.add(clothRoll);
  clothRollGeo.dispose();

  const rDrawerGem = 0.018 * S;
  const drawerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rDrawerGem, 0)));
  const drawerGem = makeMesh('drawer_rune_gem', drawerGemGeo, matGem, false);
  drawerGem.position.set(0.01 * S, -0.018 * S, 0.028 * S);
  drawerOffset.add(drawerGem);
  drawerGemGeo.dispose();

  // Front pedestal nameplate decal
  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E2216';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6DFA0';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL ARMORY', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('stand_front_plaque', capMesh, matPlaqueDecal, [0.22 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Turned Oak Center Post, Buttress Struts & Crossbars
  const postGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.084 * S, 0.035 * S],
    [0.056 * S, 0.085 * S],
    [L.rPost * 1.12, 0.14 * S],
    [L.rPost, 0.42 * S],
    [L.rPost * 1.24, 0.48 * S],
    [L.rPost, 0.54 * S],
    [L.rPost * 0.96, L.postH - 0.08 * S],
    [L.rPost * 1.30, L.postH - 0.04 * S],
    [0.024 * S, L.postH],
    [0, L.postH]
  ], 16);
  const postMesh = markNamedPart(makeMesh('stand_center_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `stand_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.capW * 0.36), L.plinthTopY, sz * (L.capD * 0.34)],
        [sx * (L.rPost * 0.7), L.plinthTopY + 0.26 * S, sz * (L.rPost * 0.7)],
        [0.016 * S, 0.013 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossW, 0.064 * S, 0.064 * S, 0.012 * S, 2, L.smoothVal));
  const crossMesh = markNamedPart(makeMesh('stand_shoulder_crossbar', crossGeo, matWood));
  crossMesh.position.set(0, L.shoulderY, 0);
  animGroup.add(crossMesh);
  crossGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.044 * S, 0.024 * S], [0.030 * S, 0.056 * S], [0, 0.064 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.crossW * 0.5 - 0.008 * S), L.shoulderY, 0);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const waistBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.044 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const waistBar = makeMesh('stand_waist_bar', waistBarGeo, matWood);
  waistBar.position.set(0, L.waistY, 0);
  animGroup.add(waistBar);
  waistBarGeo.dispose();

  // 4. Sculpted Plate Cuirass, Quilted Gambeson, Gorget & Tassets
  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: 0.205 * S,
    chestRz: 0.142 * S,
    waistTuck: 0.78,
    hipFlare: 1.04
  });

  const gambesonGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 18, smoothCapNormals: true });
  const gambesonMesh = markNamedPart(makeMesh('armor_gambeson_core', gambesonGeo, matCloth));
  gambesonMesh.position.set(0, L.waistY, 0);
  animGroup.add(gambesonMesh);
  gambesonGeo.dispose();

  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, 0.14 * L.torsoH, 0.94 * L.torsoH, {
    segY: 12, segA: 20, clearance: 0.014 * S, thickness: 0.018 * S, isArmorPlate: true
  }));
  const cuirassMesh = markNamedPart(makeMesh('armor_plate_cuirass', cuirassGeo, matSteel));
  cuirassMesh.position.set(0, L.waistY, 0);
  animGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  // Brass chest trim ridge & central emblem medallion
  const chestRidgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12 * S, 0.075 * S], [0.12 * S, 0.075 * S], [0.065 * S, -0.055 * S], [0, -0.11 * S], [-0.065 * S, -0.055 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const chestRidge = markNamedPart(makeMesh('armor_chest_crest_plate', chestRidgeGeo, matBrass));
  chestRidge.position.set(0, L.waistY + L.torsoH * 0.62, 0.165 * S);
  animGroup.add(chestRidge);
  chestRidgeGeo.dispose();

  const rChestGem = 0.024 * S;
  const chestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rChestGem, 0)));
  const chestGem = markNamedPart(makeMesh('armor_chest_gem', chestGemGeo, matGem, false));
  chestGem.position.set(0, L.waistY + L.torsoH * 0.63, 0.184 * S);
  animGroup.add(chestGem);
  chestGemGeo.dispose();

  // Back armor spine ridge + leather harness straps for back_34 richness
  const backRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.torsoH * 0.64, 0.024 * S, 0.008 * S, 1, 2.8));
  const backRidge = makeMesh('armor_back_spine_ridge', backRidgeGeo, matBrass);
  backRidge.position.set(0, L.waistY + L.torsoH * 0.54, -0.158 * S);
  animGroup.add(backRidge);
  backRidgeGeo.dispose();

  for (const [bIdx, by] of [[1, 0.36], [2, 0.68]]) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.6));
    const strap = makeMesh(`armor_back_strap_${bIdx}`, strapGeo, matLeather);
    strap.position.set(0, L.waistY + L.torsoH * by, -0.156 * S);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  // Gorget neck collar
  const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.145 * S, 0.022 * S], [0.112 * S, 0.068 * S], [0.088 * S, 0.082 * S], [0, 0.082 * S]
  ], 18));
  const gorgetMesh = markNamedPart(makeMesh('armor_gorget_collar', gorgetGeo, matBrass));
  gorgetMesh.position.set(0, L.neckY - 0.036 * S, 0);
  animGroup.add(gorgetMesh);
  gorgetGeo.dispose();

  // Waist belt & brass buckle
  const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * L.torsoH, 0.19 * L.torsoH, {
    segY: 6, segA: 20, overOuterGarment: true, clearance: 0.010 * S, thickness: 0.016 * S
  });
  const beltMesh = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
  beltMesh.position.set(0, L.waistY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const buckleMesh = makeMesh('armor_belt_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0, L.waistY + L.torsoH * 0.12, 0.168 * S);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // Heraldic front tabard with procedural medieval heraldry decal
  const tabardGeo = makeSubdividedSheet(0.19 * S, 0.34 * S, 0.014 * S, {
    segX: 6, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.08, curveZ: 0.018 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
  });
  const tabardMesh = markNamedPart(makeMesh('armor_front_tabard', tabardGeo, matCloth));
  tabardMesh.position.set(0, L.waistY + 0.03 * S, 0.158 * S);
  animGroup.add(tabardMesh);
  tabardGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_armor_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.brass,
      accentColor: pal.steel
    });
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.15 });
  mountSurfaceDecal('tabard_heraldry_crest', tabardMesh, matHeraldryDecal, [0.13 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Layered hip tassets (left & right)
  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.22 * S, 0.016 * S, 0.032 * S, 0.016 * S, { segX: 8, segY: 6, oval: 0.28 }));
  const tassetTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tasset = markNamedPart(makeMesh(`armor_tasset_${sx > 0 ? 'l' : 'r'}`, tassetGeo, matSteel));
    tasset.position.set(sx * 0.155 * S, L.waistY - 0.065 * S, 0.082 * S);
    tasset.rotation.set(-0.14, sx * 0.42, sx * 0.10);
    animGroup.add(tasset);

    const tTrim = makeMesh(`armor_tasset_trim_${sx > 0 ? 'l' : 'r'}`, tassetTrimGeo, matBrass);
    tTrim.position.set(sx * 0.162 * S, L.waistY - 0.145 * S, 0.098 * S);
    tTrim.rotation.set(-0.14, sx * 0.42, sx * 0.10);
    animGroup.add(tTrim);
  }
  tassetGeo.dispose();
  tassetTrimGeo.dispose();

  // 5. Conditional Full Plate / Champion Modules: Pauldrons, Helmet + Articulated Visor, Plume & Cape
  if (armorStyle !== 'cuirass_only') {
    // Layered shoulder pauldrons
    const pauldronTopGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.20 * S, 0.19 * S, 0.018 * S, 0.048 * S, 0.042 * S, { segX: 10, segY: 8, oval: 0.35 }));
    const pauldronLowGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.11 * S, 0.016 * S, 0.040 * S, 0.020 * S, { segX: 8, segY: 6, oval: 0.25 }));

    for (const sx of [-1, 1]) {
      const pTop = markNamedPart(makeMesh(`armor_pauldron_top_${sx > 0 ? 'l' : 'r'}`, pauldronTopGeo, matSteel));
      pTop.position.set(sx * L.pauldronX, L.shoulderY + 0.032 * S, 0);
      pTop.rotation.set(0, sx * Math.PI * 0.5, sx * 0.34);
      animGroup.add(pTop);

      const pLow = makeMesh(`armor_pauldron_lame_${sx > 0 ? 'l' : 'r'}`, pauldronLowGeo, matBrass);
      pLow.position.set(sx * (L.pauldronX + 0.032 * S), L.shoulderY - 0.056 * S, 0);
      pLow.rotation.set(0, sx * Math.PI * 0.5, sx * 0.18);
      animGroup.add(pLow);

      const pRiv = makeMesh(`pauldron_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      pRiv.position.set(sx * (L.pauldronX + 0.018 * S), L.shoulderY + 0.072 * S, 0.052 * S);
      animGroup.add(pRiv);
    }
    pauldronTopGeo.dispose();
    pauldronLowGeo.dispose();

    // Inner carved wooden mannequin head (visible when visor opens)
    const innerHeadGeo = makeVinylHead(L.headH * 0.86, 16);
    const innerHead = makeMesh('stand_mannequin_head', innerHeadGeo, matWood);
    innerHead.position.set(0, L.headCenterY, 0);
    animGroup.add(innerHead);
    innerHeadGeo.dispose();

    // Conformal Combat Knight Helmet + Articulated Visor (visor_pivot)
    const helmCfg = {
      style: 'combat_helm',
      expand: 0.022 * S,
      crownExpand: 0.026 * S,
      wallThick: 0.016 * S,
      faceOpenHalfWDeg: 52,
      faceTopElevDeg: 32,
      faceBotElevDeg: -26,
      chinGuard: true,
      crownRidge: 0.016 * S,
      napeFlare: 0.018 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
    const helmMesh = markNamedPart(makeMesh('armor_knight_helmet', helmGeo, matSteel));
    helmMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(helmMesh);
    helmGeo.dispose();

    const visorPivotLocalOffset = [0, 0.012 * S, 0.010 * S];
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [
      0,
      L.headCenterY + visorPivotLocalOffset[1],
      visorPivotLocalOffset[2]
    ], {
      role: 'visor_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] },
      defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

    const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
      ...helmCfg,
      visorStyle: 'tactical_armored',
      visorThick: 0.012 * S,
      keelRidge: 0.014 * S,
      pivotOrigin: visorPivotLocalOffset
    }));
    const visorMesh = markNamedPart(makeMesh('armor_helmet_visor', visorGeo, matBrass));
    visorOffset.add(visorMesh);
    visorGeo.dispose();

    // Cheek visor hinge rivets
    for (const sx of [-1, 1]) {
      const hRiv = makeMesh(`visor_hinge_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
      hRiv.position.set(sx * (L.headH * 0.48), L.headCenterY + visorPivotLocalOffset[1], visorPivotLocalOffset[2]);
      animGroup.add(hRiv);
    }

    // Champion Gilded Extras: Sweeping Crest Plume + Royal Draped Cape
    if (armorStyle === 'champion_gilded') {
      const plumeHolderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.12 * S, 0.008 * S, 1, 2.6));
      const plumeHolder = makeMesh('helmet_plume_mount', plumeHolderGeo, matBrass);
      plumeHolder.position.set(0, L.headCenterY + L.headH * 0.56, -0.02 * S);
      animGroup.add(plumeHolder);
      plumeHolderGeo.dispose();

      const plumePts = [
        [0, L.headCenterY + L.headH * 0.58, 0.03 * S],
        [0, L.headCenterY + L.headH * 0.78, -0.05 * S],
        [0, L.headCenterY + L.headH * 0.66, -0.17 * S],
        [0, L.headCenterY + L.headH * 0.36, -0.23 * S],
        [0, L.headCenterY + L.headH * 0.14, -0.20 * S]
      ];
      const plumeGeo = makeTaperedTube(plumePts, [0.022 * S, 0.042 * S, 0.046 * S, 0.030 * S, 0.010 * S], 14, 10, {
        profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
      });
      const plumeMesh = markNamedPart(makeMesh('helmet_crest_plume', plumeGeo, matCloth));
      animGroup.add(plumeMesh);
      plumeGeo.dispose();

      const capeGeo = makeSubdividedSheet(0.46 * S, 0.78 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.78, bottomWidthRatio: 1.18, curveZ: -0.065 * S, wrapCurvX: 0.85, pleatAmp: 0.014 * S, pleatCount: 3, centered: false
      });
      const capeMesh = markNamedPart(makeMesh('armor_champion_cape', capeGeo, matCloth));
      capeMesh.position.set(0, L.shoulderY + 0.02 * S, -0.168 * S);
      animGroup.add(capeMesh);
      capeGeo.dispose();

      for (const sx of [-1, 1]) {
        const clasp = makeMesh(`cape_clasp_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        clasp.scale.set(1.6, 1.6, 1.2);
        clasp.position.set(sx * 0.135 * S, L.shoulderY + 0.015 * S, 0.135 * S);
        animGroup.add(clasp);
      }
    }
  } else {
    // Turned wooden top finial when cuirass_only leaves the post crown exposed
    const finialGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.064 * S, 0.042 * S], [0.048 * S, 0.095 * S], [0.018 * S, 0.13 * S], [0, 0.145 * S]
    ], 14);
    const finialMesh = markNamedPart(makeMesh('stand_top_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.plinthTopY + L.postH - 0.018 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 6. Optional Asymmetric Side Heater Shield & Forged Iron Bracket
  if (hasSideShield) {
    const shieldX = L.crossW * 0.5 + 0.065 * S;
    const shieldY = L.waistY + 0.14 * S;
    const shieldZ = 0.03 * S;

    makeStrutBetween(
      'shield_rack_bracket',
      [L.rPost * 0.6, L.waistY + 0.18 * S, 0],
      [shieldX - 0.012 * S, shieldY + 0.04 * S, shieldZ],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const shieldPts = [
      [-0.17 * S, 0.22 * S],
      [0.17 * S, 0.22 * S],
      [0.16 * S, 0.02 * S],
      [0.10 * S, -0.14 * S],
      [0, -0.24 * S],
      [-0.10 * S, -0.14 * S],
      [-0.16 * S, 0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('stand_side_shield', shieldGeo, matSteel));
    shieldMesh.position.set(shieldX, shieldY, shieldZ);
    shieldMesh.rotation.set(0.08, 0.52, -0.06);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.042 * S, 0.018 * S], [0.016 * S, 0.032 * S], [0, 0.034 * S]
    ], 12);
    const shieldBoss = makeMesh('side_shield_boss', bossGeo, matBrass);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0.02 * S, 0.018 * S);
    shieldMesh.add(shieldBoss);
    bossGeo.dispose();

    mountSurfaceDecal('side_shield_heraldry', shieldMesh, matHeraldryDecal, [0.22 * S, 0.28 * S], {
      face: '+z',
      offsetUV: [0, 0.01 * S],
      surfaceOffset: 0.005 * S,
      parent: shieldMesh
    });
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.headCenterY, 0], [0, 0, 0], {
    accepts: ['helmet', 'hat']
  });
  addSocket('slot_2', animGroup, [L.crossW * 0.5 + 0.065 * S, L.waistY + 0.14 * S, 0.03 * S], [0, 0.52, 0], {
    accepts: ['shield', 'weapon_melee']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.capW * 0.34, L.plinthTopY, L.capD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_armor_stand_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_armor_stand_drawer',
    type: 'box',
    parentNode: drawerOffset,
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