// Asset: arena_gold_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Unified vinyl_chibi G2

export const meta = {
  id: 'arena_gold_chest',
  name: 'Arena Gold Chest',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arena', 'chest', 'gold', 'treasure', 'trophy', 'loot', 'dungeon', 'gladiator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined chest cavity for champion loot or relic pickups',
    slot_1: 'Left interior hoard slot for secondary arena loot items',
    slot_2: 'Right interior hoard slot for secondary arena loot items',
    top_stack: 'Crown center of lid for stacking trophies, scrolls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champion_gold',
      options: ['champion_gold', 'obsidian_arena', 'crimson_coliseum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.24,
      step: 0.04
    },
    hasTreasureHoard: {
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
      label: 'Champion Gold Chest',
      values: { colorway: 'champion_gold', accentColor: '', chestWidth: 0.98, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Coffer',
      values: { colorway: 'obsidian_arena', accentColor: '', chestWidth: 0.78, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Coliseum Hoard',
      values: { colorway: 'crimson_coliseum', accentColor: '', chestWidth: 1.22, hasTreasureHoard: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Arena Vault',
      values: { colorway: 'obsidian_arena', accentColor: '#00E5FF', chestWidth: 1.02, hasTreasureHoard: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Coliseum Strongbox',
      values: { colorway: 'crimson_coliseum', accentColor: '#FF9E2C', chestWidth: 1.14, hasTreasureHoard: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_champion_trophy',
    'gladiator_key_ring',
    'coliseum_brazier_stand',
    'gold_bullion_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champion_gold', 'obsidian_arena', 'crimson_coliseum'], 'champion_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.78, 1.24, 0.98);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasTreasureHoard, openAmount, nightMode, scale: scaleVal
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
    champion_gold:    { wood: '#6B3E26', gold: '#E8B84B', iron: '#3C424D', velvet: '#9E2634', hoard: '#FFD147', gem: '#FF3B6B', bannerBg: '#4A1D24' },
    obsidian_arena:   { wood: '#3A3E4A', gold: '#D8A94E', iron: '#252932', velvet: '#2E4372', hoard: '#F5C142', gem: '#00E5FF', bannerBg: '#1D2538' },
    crimson_coliseum: { wood: '#7A282B', gold: '#F0C050', iron: '#3A3336', velvet: '#6B1822', hoard: '#FFCA3A', gem: '#FF9E2C', bannerBg: '#52151C' }
  };
  const pal = PALETTES[colorway] || PALETTES.champion_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const wallT = 0.056 * S;
  const cavityDepth = baseH * 0.72;
  const footH = 0.044 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2 - 0.012 * S;
  const innerD = baseD - wallT * 2 - 0.012 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, cavityDepth, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, smooth, hasTreasureHoard
  });

  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_arena_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_arena_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matHoard = makeMat('mat_hoard_gold', 'metal_hardware', {
    color: pal.hoard, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_arena_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champion_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_velvet) matByName.mat_arena_velvet.color.set(p.velvet);
    if (matByName.mat_arena_gold) matByName.mat_arena_gold.color.set(p.gold);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_hoard_gold) matByName.mat_hoard_gold.color.set(p.hoard);
    if (matByName.mat_arena_gem) {
      matByName.mat_arena_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arena_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_arena_gem, gHex, 1.45);
    }
  });

  // Primary Base Hull (hollow cavity) + Velvet Interior Cushion
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW, 0.024 * S, L.innerD, 0.008 * S, 1, L.smooth);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Lower Plinth Apron Rails & Upper Gold Rim Molding
  const lowerRailFGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, 0.036 * S, L.baseD + 0.018 * S, 0.009 * S, 1, L.smooth));
  const lowerRail = markNamedPart(makeMesh('chest_lower_plinth', lowerRailFGeo, matGold));
  lowerRail.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(lowerRail);
  lowerRailFGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, 0.032 * S, L.baseD + 0.022 * S, 0.008 * S, 1, L.smooth));
  const rimBand = makeMesh('chest_upper_rim_trim', rimBandGeo, matIron);
  rimBand.position.set(0, L.footH + L.baseH - 0.018 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // Four Stepped Arena Feet, Armored Corner Posts, Side Ribs & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.footH, 0.125 * S, 0.014 * S, 1, L.smooth, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.008 * S, 0.062 * S, 0.012 * S, 1, L.smooth));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${sTag}_${zTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}_${zTag}`, cornerPostGeo, matGold);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [rIdx, ry] of [0.24, 0.52, 0.80].entries()) {
        const rvZ = makeMesh(`chest_rivet_z_${sTag}_${zTag}_${rIdx}`, rivetGeo, matHoard);
        rvZ.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rvZ);
      }
    }

    // Side Handle Backplate, Staple & Forged Ring
    const hPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.12 * S, 0.14 * S, 0.008 * S, 1, L.smooth));
    const hPlate = makeMesh(`chest_handle_plate_${sTag}`, hPlateGeo, matGold);
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(hPlate);
    hPlateGeo.dispose();

    const rHandle = 0.056 * S;
    const hRingGeo = new THREE.TorusGeometry(rHandle, 0.013 * S, 8, 16);
    const hRing = markNamedPart(makeMesh(`chest_handle_${sTag}`, hRingGeo, matIron));
    hRing.rotation.y = Math.PI * 0.5;
    hRing.rotation.z = sx * 0.14;
    hRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(hRing);
    hRingGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Rear Articulated Hinge Straps & Back Embossed Plate (back_34 polish)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH * 0.72, 0.022 * S, 0.006 * S, 1, L.smooth));
  const rKnuckle = 0.018 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.082 * S, 8);
  for (const [hIdx, hx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const rStrap = makeMesh(`rear_hinge_base_${hIdx + 1}`, rearStrapGeo, matIron);
    rStrap.position.set(hx, L.lidHingeY - L.baseH * 0.38, L.lidHingeZ - 0.006 * S);
    animGroup.add(rStrap);

    const knuckle = makeMesh(`rear_hinge_knuckle_${hIdx + 1}`, knuckleGeo, matGold);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  rearStrapGeo.dispose();
  knuckleGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, L.baseH * 0.44, 0.018 * S, 0.007 * S, 1, L.smooth));
  const backPlate = makeMesh('rear_arena_plate', backPlateGeo, matGold);
  backPlate.position.set(0, L.footH + L.baseH * 0.50, L.lidHingeZ - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // Front Arena Shield Lock Escutcheon, Wing Flanks & Champion Core Gem
  const lockShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.068 * S], [0.088 * S, 0.068 * S], [0.072 * S, -0.058 * S], [0, -0.108 * S], [-0.072 * S, -0.058 * S]],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockShield = markNamedPart(makeMesh('chest_lock_shield', lockShieldGeo, matGold));
  lockShield.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockShield);
  lockShieldGeo.dispose();

  const wingFlankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.028 * S], [0.085 * S, 0.044 * S], [0.068 * S, -0.006 * S], [0.095 * S, -0.026 * S], [0, -0.036 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const flank = makeMesh(`chest_lock_wing_${sx > 0 ? 'l' : 'r'}`, wingFlankGeo, matIron);
    flank.position.set(sx * 0.076 * S, L.lidHingeY - 0.045 * S, L.baseD * 0.5 + 0.008 * S);
    if (sx < 0) flank.rotation.y = Math.PI;
    animGroup.add(flank);
  }
  wingFlankGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.028 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const rLockGem = 0.030 * S;
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLockGem, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.scale.set(0.92, 1.18, 0.65);
  corePivot.add(lockGem);
  lockGemGeo.dispose();

  // Front Arena Banner Decal (mounted below lock shield with safe maxWidth)
  const matBannerDecal = makeCanvasDecal('mat_arena_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F0C050';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFD97D';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFE38E';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA CHAMPION', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('chest_front_banner', baseMesh, matBannerDecal, [0.30 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, -0.118 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior Treasure Hoard (coins, gold bullion bars, arena goblet, faceted gems)
  if (L.hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.32, {
      wSeg: 14, hSeg: 9, amp: 0.075, freq: 3.4, scaleX: 1.28, scaleY: 0.34, scaleZ: 0.72, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matHoard));
    mound.position.set(0, L.cavityFloorY + L.cavityDepth * 0.52, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.052 * S, 0.007 * S, 1, L.smooth, 0.82));
    const ingotSpots = [
      [-L.innerW * 0.26, L.cavityFloorY + L.cavityDepth * 0.62, 0.06 * S, 0.22],
      [-L.innerW * 0.22, L.cavityFloorY + L.cavityDepth * 0.74, 0.02 * S, -0.18],
      [L.innerW * 0.25, L.cavityFloorY + L.cavityDepth * 0.60, -0.05 * S, 0.35]
    ];
    for (const [idx, [ix, iy, iz, iYaw]] of ingotSpots.entries()) {
      const ingot = makeMesh(`hoard_gold_ingot_${idx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.08, iYaw, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.036 * S, 0.012 * S], [0.014 * S, 0.028 * S],
      [0.012 * S, 0.066 * S], [0.044 * S, 0.088 * S], [0.050 * S, 0.132 * S],
      [0.040 * S, 0.132 * S], [0.032 * S, 0.095 * S], [0, 0.088 * S]
    ], 14);
    const goblet = markNamedPart(makeMesh('hoard_arena_goblet', gobletGeo, matHoard));
    goblet.position.set(L.innerW * 0.16, L.cavityFloorY + L.cavityDepth * 0.58, 0.03 * S);
    goblet.rotation.set(0.16, 0.4, -0.22);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const rHoardGem = 0.038 * S;
    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rHoardGem, 0)));
    const gemSpots = [
      [-0.14, 0.04, 0.05], [0.02, 0.07, 0.06], [0.13, 0.05, -0.06],
      [-0.06, 0.06, -0.06], [0.22, 0.03, 0.06]
    ];
    for (const [gi, [gx, gy, gz]] of gemSpots.entries()) {
      const gMesh = makeMesh(`hoard_champion_gem_${gi + 1}`, hoardGemGeo, matGem, false);
      gMesh.position.set(gx * S, L.cavityFloorY + L.cavityDepth * 0.68 + gy * S, gz * S);
      gMesh.rotation.set(0.35 * (gi + 1), 0.72 * (gi + 1), 0.25 * (gi + 1));
      animGroup.add(gMesh);
    }
    hoardGemGeo.dispose();
  }

  // Articulated Hollow Vaulted Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Three Armored Gold Rib Bands (all hollow to preserve vaulted interior clearance)
  const sideBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, sideBandGeo, matGold);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const sz of [-1, 1]) {
      const lRiv = makeMesh(`lid_band_rivet_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHoard);
      lRiv.position.set(bx, L.lidH * 0.58, L.baseD * 0.5 + sz * (L.baseD * 0.5 + 0.018 * S));
      lidOffset.add(lRiv);
    }
  }
  sideBandGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.105 * S, 0.110 * S, L.lidH + 0.020 * S, L.baseD + 0.032 * S, L.baseD + 0.036 * S, L.archH + 0.020 * S,
    { hollow: true, wallThickness: 0.028 * S }
  ));
  const centerBand = markNamedPart(makeMesh('chest_lid_center_band', centerBandGeo, matIron));
  centerBand.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(centerBand);
  centerBandGeo.dispose();

  // Top-Down Champion Medallion & Crown Finials (top_down polish)
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.098 * S, 0.014 * S], [0.084 * S, 0.024 * S], [0, 0.024 * S]
  ], 16));
  const medallion = markNamedPart(makeMesh('lid_champion_medallion', medallionGeo, matGold));
  medallion.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(medallion);
  medallionGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_lid_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFD147';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE38E';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? w * 0.28 : w * 0.12;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.35 });
  mountSurfaceDecal('lid_medallion_emblem', medallion, matMedallionDecal, [0.145 * S, 0.145 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Sculpted Front Locking Hasp & Rear Lid Hinge Straps
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.026 * S, 0.009 * S, 1, L.smooth));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matGold));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.cavityFloorY + L.cavityDepth * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.cavityFloorY + L.cavityDepth * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.032 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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