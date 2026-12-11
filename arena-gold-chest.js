// Asset: arena_gold_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
    clearanceRadius: 0.70,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arena', 'gold', 'chest', 'treasure', 'reward', 'dungeon', 'gladiator', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow chest cavity for arena rewards, trophies, or glowing relic pickups',
    top_stack: 'Top crown of lid for stacking victory laurels, candles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champion_gold',
      options: ['champion_gold', 'obsidian_gladiator', 'crimson_colosseum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.22,
      step: 0.05
    },
    hasGoldHoard: {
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
      values: { colorway: 'champion_gold', accentColor: '', chestWidth: 0.96, hasGoldHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'obsidian_gladiator', accentColor: '', chestWidth: 0.76, hasGoldHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Colosseum Vault',
      values: { colorway: 'crimson_colosseum', accentColor: '', chestWidth: 1.22, hasGoldHoard: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glowing Victory Coffer',
      values: { colorway: 'champion_gold', accentColor: '#FF9E2C', chestWidth: 1.00, hasGoldHoard: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Gladiator Coffer',
      values: { colorway: 'obsidian_gladiator', accentColor: '#00E5FF', chestWidth: 1.14, hasGoldHoard: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_victory_key',
    'gladiator_gold_coin_stack',
    'colosseum_brazier_stand',
    'arena_weapon_rack'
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

  const colorway = pick(options.colorway, ['champion_gold', 'obsidian_gladiator', 'crimson_colosseum'], 'champion_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.76, 1.22, 0.96);
  const hasGoldHoard = options.hasGoldHoard !== undefined ? Boolean(options.hasGoldHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasGoldHoard, openAmount, nightMode, scale: scaleVal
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
    champion_gold: {
      wood: '#7A4624',
      gold: '#E5B443',
      iron: '#3A414A',
      velvet: '#A62839',
      coin: '#FFD147',
      gem: '#FF3B6B'
    },
    obsidian_gladiator: {
      wood: '#3E383C',
      gold: '#D4A24C',
      iron: '#282E38',
      velvet: '#2B5B84',
      coin: '#F2BC3D',
      gem: '#00E5FF'
    },
    crimson_colosseum: {
      wood: '#6B2A26',
      gold: '#F0C04E',
      iron: '#423632',
      velvet: '#7A1C2A',
      coin: '#FFD452',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.champion_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.040 * S;
  const plinthH = 0.055 * S;
  const wallT = 0.056 * S;
  const cavityD = baseH * 0.72;
  const lidH = 0.15 * S;
  const archH = 0.13 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityD;
  const linerH = 0.022 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthH, wallT, cavityD,
    lidH, archH, lidHingeY, lidHingeZ, cavityFloorY, linerH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matGold = makeMat('mat_chest_gold', 'primary_surface', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCoin = makeMat('mat_chest_coin', 'secondary_trim', {
    color: pal.coin, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champion_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_coin) matByName.mat_chest_coin.color.set(p.coin);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.45);
    }
  });

  // Hollow base shell (native upward-opening cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Stepped armored lower plinth trim (proud of base walls to avoid coplanar overlap)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.028 * S, L.plinthH, L.baseD + 0.028 * S, 0.012 * S, 2, L.smoothness, 0.97
  ));
  const plinthMesh = markNamedPart(makeMesh('chest_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Interior velvet cushion liner
  const linerW = L.baseW - L.wallT * 2 - 0.014 * S;
  const linerD = L.baseD - L.wallT * 2 - 0.014 * S;
  const linerGeo = makeRoundedBox(linerW, L.linerH, linerD, 0.006 * S, 1, 2.4);
  const linerMesh = makeMesh('chest_velvet_liner', linerGeo, matVelvet);
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Corner feet, gilded armor buttresses, chunky rivets & side ring handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH + 0.008 * S, 0.12 * S, 0.014 * S, 2, 2.5, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.010 * S, 0.062 * S, 0.012 * S, 2, 2.5));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const rHandleRing = 0.056 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandleRing, 0.013 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matGold);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      const rivetTop = makeMesh(`chest_rivet_top_${tag}`, rivetGeo, matCoin);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`chest_rivet_bot_${tag}`, rivetGeo, matCoin);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.28, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivetBot);
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const handleMount = makeMesh(`chest_handle_mount_${sideTag}`, handleMountGeo, matGold);
    handleMount.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handleMount);

    const handleRing = markNamedPart(makeMesh(`chest_handle_ring_${sideTag}`, handleRingGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.14;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); rivetGeo.dispose(); handleMountGeo.dispose(); handleRingGeo.dispose();

  // Rear forged strap hinges (back_34 engineering polish)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.14 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const rKnuckle = 0.017 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.072 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const strapBase = makeMesh(`chest_hinge_base_${hIdx}`, hingeStrapGeo, matIron);
    strapBase.position.set(hx, L.lidHingeY - 0.078 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(strapBase);

    const knuckle = makeMesh(`chest_hinge_knuckle_${hIdx}`, knuckleGeo, matGold);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose(); knuckleGeo.dispose();

  // Front arena shield lock escutcheon + faceted champion gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.088 * S, 0.052 * S],
      [0.088 * S, 0.052 * S],
      [0.074 * S, -0.056 * S],
      [0, -0.098 * S],
      [-0.074 * S, -0.056 * S]
    ],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matGold));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.scale.set(0.92, 1.18, 0.72);
  lockGem.position.set(0, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Front arena championship plaque decal (mounted cleanly below lock plate)
  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B443';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FFD147';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFD147';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA GOLD', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.26 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.046 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional overflowing arena gold hoard (coins, bullion ingots, stacks & gems)
  if (hasGoldHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 10, amp: 0.085, freq: 3.2, scaleX: 1.38, scaleY: 0.40, scaleZ: 0.76, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matCoin));
    mound.position.set(0, L.cavityFloorY + L.linerH + 0.072 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.048 * S, 0.068 * S, 0.007 * S, 1, 2.6, 0.78));
    const ingotPlacements = [
      [-0.14 * S, 0.145 * S, 0.04 * S, 0.24],
      [0.13 * S, 0.142 * S, -0.05 * S, -0.32],
      [0.01 * S, 0.184 * S, -0.01 * S, 0.12]
    ];
    for (const [idx, [ix, iy, iz, iyaw]] of ingotPlacements.entries()) {
      const ingot = makeMesh(`chest_ingot_${idx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, L.cavityFloorY + L.linerH + iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.06, iyaw + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    // Watertight closed gold coin stacks
    const rCoin = 0.036 * S;
    const coinStackGeo = makeLatheProfile([
      [0, 0],
      [rCoin, 0],
      [rCoin, 0.018 * S],
      [rCoin * 0.94, 0.022 * S],
      [rCoin, 0.038 * S],
      [rCoin * 0.94, 0.042 * S],
      [rCoin, 0.058 * S],
      [rCoin * 0.94, 0.062 * S],
      [rCoin, 0.078 * S],
      [0, 0.078 * S]
    ], 14);
    for (const [cTag, cx, cz] of [['l', -0.22 * S, -0.07 * S], ['r', 0.21 * S, 0.06 * S]]) {
      const stack = makeMesh(`chest_coin_stack_${cTag}`, coinStackGeo, matCoin);
      stack.position.set(cx, L.cavityFloorY + L.linerH + 0.095 * S, cz);
      stack.rotation.z = (rand() - 0.5) * 0.08;
      animGroup.add(stack);
    }
    coinStackGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.11, 0.195, 0.07], [2, 0.12, 0.190, 0.04], [3, -0.02, 0.225, -0.05]]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      g.position.set(gx * S, L.cavityFloorY + L.linerH + gy * S, gz * S);
      g.rotation.set(0.35 * gi, 0.65 * gi, 0.22 * gi);
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  // Zeroed hinge pivot at upper-rear rim; preview openAmount sunk into lid_open_offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow vaulted lid shell (zero loot clipping)
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin gilded hollow vaulted armor bands + top studs + rear lid hinge straps
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.076 * S, 0.080 * S, L.lidH + 0.016 * S, L.baseD + 0.028 * S, L.baseD + 0.032 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const lidStudGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.020 * S, 0.006 * S, 1, 2.5));

  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, bandGeo, matGold);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const studFront = makeMesh(`chest_lid_stud_f_${bIdx}`, lidStudGeo, matCoin);
    studFront.position.set(bx, L.lidH + L.archH * 0.55, L.baseD * 0.86);
    lidOffset.add(studFront);

    const studBack = makeMesh(`chest_lid_stud_b_${bIdx}`, lidStudGeo, matCoin);
    studBack.position.set(bx, L.lidH + L.archH * 0.55, L.baseD * 0.14);
    lidOffset.add(studBack);

    const lidStrap = makeMesh(`chest_hinge_lid_${bIdx}`, lidHingeStrapGeo, matIron);
    lidStrap.position.set(bx, 0.054 * S, -0.008 * S);
    lidOffset.add(lidStrap);
  }
  bandGeo.dispose(); lidStudGeo.dispose(); lidHingeStrapGeo.dispose();

  // Central gilded arena crown ridge on top of vaulted lid (top_down focal detail)
  const crestRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW * 0.34, 0.030 * S, 0.11 * S, 0.009 * S, 2, 2.4, 0.84
  ));
  const crestRidge = markNamedPart(makeMesh('chest_lid_crest', crestRidgeGeo, matGold));
  crestRidge.position.set(0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5);
  lidOffset.add(crestRidge);
  crestRidgeGeo.dispose();

  // Hinged front clasp hasp (aligns onto upper lock plate rim without obscuring the lock gem)
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.064 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matGold));
  hasp.position.set(0, 0.018 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.linerH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.026 * S, L.baseD * 0.5], [0, 0, 0], {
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