// Asset: small_rusty_loot_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'small_rusty_loot_chest',
  name: 'Small Rusty Loot Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chest', 'rusty', 'loot', 'prop', 'weathered', 'strongbox'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chest cavity for loot drops, coins, or small relics',
    top_stack: 'Top center of vaulted lid for stacking keys, candles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxidized_iron',
      options: ['oxidized_iron', 'swamp_copper', 'charred_salvage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.52,
      max: 0.86,
      step: 0.04
    },
    hasLootInside: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oxidized Iron Strongbox',
      values: { colorway: 'oxidized_iron', accentColor: '', chestWidth: 0.66, hasLootInside: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tiny Empty Salvage Box',
      values: { colorway: 'charred_salvage', accentColor: '', chestWidth: 0.52, hasLootInside: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Swamp Copper Coffer',
      values: { colorway: 'swamp_copper', accentColor: '', chestWidth: 0.86, hasLootInside: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Ember Stash',
      values: { colorway: 'oxidized_iron', accentColor: '#FF9E2C', chestWidth: 0.70, hasLootInside: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Verdigris Lockbox',
      values: { colorway: 'swamp_copper', accentColor: '#00E5FF', chestWidth: 0.78, hasLootInside: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'rusty_iron_key',
    'tarnished_coin_pouch',
    'dented_dungeon_lantern',
    'rotten_wooden_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxidized_iron', 'swamp_copper', 'charred_salvage'], 'oxidized_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.52, 0.86, 0.66);
  const hasLootInside = options.hasLootInside !== undefined ? Boolean(options.hasLootInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasLootInside, openAmount, nightMode, scale: scaleVal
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
    oxidized_iron:   { wood: '#6B4E37', rustIron: '#5A3C31', rustPatch: '#9E4B28', darkSteel: '#3A414A', liner: '#4D2A2E', lootGold: '#E0A838', gem: '#FF9E2C' },
    swamp_copper:    { wood: '#594B38', rustIron: '#4A665E', rustPatch: '#7C5438', darkSteel: '#353E42', liner: '#38453A', lootGold: '#D9B04C', gem: '#00E5FF' },
    charred_salvage: { wood: '#473C35', rustIron: '#4B3934', rustPatch: '#A6522B', darkSteel: '#2E333B', liner: '#3D322E', lootGold: '#E6B442', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.oxidized_iron;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.29 * S;
  const baseD = 0.42 * S;
  const footH = 0.030 * S;
  const wallT = 0.044 * S;
  const lidH = 0.11 * S;
  const archH = 0.095 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const bandX = baseW * 0.28;
  const rRivet = 0.010 * S;
  const rHandle = 0.042 * S;
  const rHinge = 0.016 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, bandX, rRivet, rHandle, rHinge
  });

  const matWood = makeMat('mat_rusty_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.82, metalness: 0.02, weathering: 'subtle'
  });
  const matRustIron = makeMat('mat_rust_iron', 'metal_hardware', {
    color: pal.rustIron, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.74,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRustPatch = makeMat('mat_rust_patch', 'secondary_trim', {
    color: pal.rustPatch, roughness: 0.76, metalness: 0.20,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matLiner = makeMat('mat_chest_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_loot_gold', 'metal_hardware', {
    color: pal.lootGold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxidized_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_rusty_wood) matByName.mat_rusty_wood.color.set(p.wood);
    if (matByName.mat_rust_iron) matByName.mat_rust_iron.color.set(p.rustIron);
    if (matByName.mat_rust_patch) matByName.mat_rust_patch.color.set(p.rustPatch);
    if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_chest_liner) matByName.mat_chest_liner.color.set(p.liner);
    if (matByName.mat_loot_gold) matByName.mat_loot_gold.color.set(p.lootGold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.72, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.baseW - L.wallT * 2.25, 0.016 * S, L.baseD - L.wallT * 2.25, 0.006 * S, 1, roleProfile.smoothness);
  const linerMesh = makeMesh('chest_interior_liner', linerGeo, matLiner);
  linerMesh.position.set(0, L.footH + L.baseH * 0.28 + 0.008 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 1, 2.6));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.010 * S, 0.044 * S, 0.009 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.095 * S, 0.005 * S, 1, 2.5));
  const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.010 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chest_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkSteel);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matRustIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      const rivetTop = makeMesh(`chest_rivet_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matRustPatch);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`chest_rivet_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matRustPatch);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.22, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(rivetBot);
    }

    const plate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matRustIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const handleRing = makeMesh(`chest_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matDarkSteel);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.rotation.z = sx * 0.14;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.016 * S), L.footH + L.baseH * 0.44, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); sidePlateGeo.dispose(); handleGeo.dispose();

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.baseH + 0.008 * S, L.baseD + 0.018 * S, 0.007 * S, 1, 2.5));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const [idx, bx] of [-L.bandX, L.bandX].entries()) {
    const strap = makeMesh(`chest_base_strap_${idx + 1}`, baseStrapGeo, matRustIron);
    strap.position.set(bx, L.footH + L.baseH * 0.5, 0);
    animGroup.add(strap);

    const barrel = makeMesh(`chest_rear_hinge_barrel_${idx + 1}`, hingeBarrelGeo, matDarkSteel);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`chest_rear_hinge_leaf_${idx + 1}`, hingeLeafGeo, matRustPatch);
    leaf.position.set(bx, L.lidHingeY - 0.050 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);
  }
  baseStrapGeo.dispose(); hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.044 * S], [0.056 * S, 0.044 * S], [0.044 * S, -0.052 * S], [0, -0.076 * S], [-0.044 * S, -0.052 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matRustIron));
  lockPlate.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.030 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const padlockTilt = (rand() - 0.5) * 0.14;
  const shackleGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12, Math.PI);
  const shackle = makeMesh('chest_padlock_shackle', shackleGeo, matDarkSteel);
  shackle.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.020 * S);
  shackle.rotation.z = padlockTilt;
  animGroup.add(shackle);
  shackleGeo.dispose();

  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, 2.4));
  const padlock = markNamedPart(makeMesh('chest_padlock_body', padlockGeo, matRustPatch));
  padlock.position.set(0, L.lidHingeY - 0.112 * S, L.baseD * 0.5 + 0.020 * S);
  padlock.rotation.z = padlockTilt;
  animGroup.add(padlock);
  padlockGeo.dispose();

  const matRustDecal = makeCanvasDecal('mat_rusty_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B261A';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#9E4B28';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C87038';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOOT', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.15 });
  mountSurfaceDecal('chest_front_rust_decal', baseMesh, matRustDecal, [0.16 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.082 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasLootInside) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.25, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.32, scaleY: 0.42, scaleZ: 0.76, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.58, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.5, 0.78));
    for (const [idx, ix, iz, yaw] of [[1, -0.10, 0.03, 0.28], [2, 0.09, -0.02, -0.35]]) {
      const ingot = makeMesh(`chest_loot_ingot_${idx}`, ingotGeo, matGold);
      ingot.position.set(ix * S, L.footH + L.baseH * 0.68, iz * S);
      ingot.rotation.set((rand() - 0.5) * 0.12, yaw, (rand() - 0.5) * 0.12);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.09, 0.04, -0.04], [2, 0.10, 0.05, 0.04], [3, 0.01, 0.07, 0.01]]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, gemGeo, matGem, false);
      g.position.set(gx * S, L.footH + L.baseH * 0.68 + gy * S, gz * S);
      g.rotation.set(0.35 * gi, 0.65 * gi, 0.2 * gi);
      animGroup.add(g);
    }
    gemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.060 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD + 0.026 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [idx, bx] of [-L.bandX, L.bandX].entries()) {
    const band = makeMesh(`chest_lid_band_${idx + 1}`, bandGeo, matRustIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_rivet_${idx + 1}`, rivetGeo, matRustPatch);
    topRivet.position.set(bx, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const rustPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.095 * S, 0.005 * S, 1, 2.4));
  const rustPatch = makeMesh('chest_lid_rust_patch', rustPatchGeo, matRustPatch);
  rustPatch.position.set(L.baseW * 0.11, L.lidH + L.archH * 0.86, L.baseD * 0.54);
  rustPatch.rotation.set(0.18, 0.12, -0.06);
  lidOffset.add(rustPatch);
  rustPatchGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.078 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  const hasp = makeMesh('chest_lid_hasp', haspGeo, matRustIron);
  hasp.position.set(0, -0.010 * S, L.baseD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_rusty_chest_body',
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