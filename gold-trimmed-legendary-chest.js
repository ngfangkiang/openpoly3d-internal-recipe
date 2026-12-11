// Asset: gold_trimmed_legendary_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gold_trimmed_legendary_chest',
  name: 'Gold Trimmed Legendary Chest',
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
  sceneTags: ['dungeon', 'legendary', 'chest', 'gold', 'treasure', 'fantasy', 'loot', 'royal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined chest cavity for legendary relic drops or aura VFX',
    top_stack: 'Apex of the vaulted gilded lid for stacking lanterns, crowns, or small props',
    slot_1: 'Left interior loot bay inside the chest cavity',
    slot_2: 'Right interior loot bay inside the chest cavity'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_gold',
      options: ['imperial_gold', 'obsidian_relic', 'celestial_ivory']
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
      min: 0.76,
      max: 1.26,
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
      label: 'Imperial Gold Chest',
      values: { colorway: 'imperial_gold', accentColor: '', chestWidth: 0.98, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Coffer',
      values: { colorway: 'obsidian_relic', accentColor: '', chestWidth: 0.76, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sovereign Hoard',
      values: { colorway: 'imperial_gold', accentColor: '', chestWidth: 1.24, hasTreasureHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Vault Relic',
      values: { colorway: 'obsidian_relic', accentColor: '#00E5FF', chestWidth: 1.02, hasTreasureHoard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Celestial Empty Reliquary',
      values: { colorway: 'celestial_ivory', accentColor: '#FF9E2C', chestWidth: 1.14, hasTreasureHoard: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ornate_golden_skeleton_key',
    'overflowing_treasure_goblet',
    'gilded_dungeon_brazier',
    'velvet_relic_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_relic', 'celestial_ivory'], 'imperial_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.76, 1.26, 0.98);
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
    imperial_gold:   { wood: '#6E3524', velvet: '#8C1D2C', gold: '#E8B84B', goldDark: '#B37E2A', iron: '#3A404B', coin: '#FFD14A', gem: '#FF3B6B' },
    obsidian_relic:  { wood: '#323642', velvet: '#2E2354', gold: '#DFB04A', goldDark: '#9A7228', iron: '#252933', coin: '#F2C14E', gem: '#00E5FF' },
    celestial_ivory: { wood: '#D8CDBB', velvet: '#28527A', gold: '#F0C454', goldDark: '#BA8B32', iron: '#4B5360', coin: '#FFE066', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.048 * S;
  const wallT = 0.056 * S;
  const cavityD = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHinge = 0.016 * S;
  const rHandle = 0.054 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityD, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ, rRivet, rHinge, rHandle
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matGoldDark = makeMat('mat_chest_gold_dark', 'secondary_trim', {
    color: pal.goldDark, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCoin = makeMat('mat_chest_coin', 'metal_hardware', {
    color: pal.coin, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gold_dark) matByName.mat_chest_gold_dark.color.set(p.goldDark);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_coin) matByName.mat_chest_coin.color.set(p.coin);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.45);
    }
  });

  // Hollow wooden chest base with recessed upward cavity
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Velvet interior floor pad (inset cleanly inside cavity)
  const linerGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.018 * S, L.innerD - 0.014 * S, 0.006 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Lower & upper stepped gold perimeter trim rails on base
  const railFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, 0.036 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, L.baseD + 0.016 * S, 0.007 * S, 1, 2.8));
  for (const [tierTag, ry] of [['bot', L.footH + 0.022 * S], ['top', L.lidHingeY - 0.020 * S]]) {
    for (const sz of [-1, 1]) {
      const rf = makeMesh(`chest_gold_rail_${tierTag}_${sz > 0 ? 'f' : 'b'}`, railFrontGeo, matGold);
      rf.position.set(0, ry, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rf);
    }
    for (const sx of [-1, 1]) {
      const rs = makeMesh(`chest_gold_rail_${tierTag}_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matGold);
      rs.position.set(sx * (L.baseW * 0.5 + 0.008 * S), ry, 0);
      animGroup.add(rs);
    }
  }
  railFrontGeo.dispose();
  railSideGeo.dispose();

  // Corner feet, gilded corner armor posts, corner caps, and domed 1.5x rivets
  const footLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.footH * 0.65, 0.125 * S, 0.014 * S, 2, 2.6, 0.88));
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, L.footH * 0.50, 0.112 * S, 0.010 * S, 1, 2.8));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.014 * S, 0.062 * S, 0.012 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${sTag}`, footLowerGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.325, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const collar = makeMesh(`chest_foot_collar_${sTag}`, footCollarGeo, matGoldDark);
      collar.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.80, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(collar);

      const post = makeMesh(`chest_corner_post_${sTag}`, cornerPostGeo, matGold);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ri, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rivZ = makeMesh(`chest_rivet_z_${sTag}_${ri}`, rivetGeo, matGoldDark);
        rivZ.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`chest_rivet_x_${sTag}_${ri}`, rivetGeo, matGoldDark);
        rivX.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 - 0.014 * S));
        animGroup.add(rivX);
      }
    }
  }
  footLowerGeo.dispose();
  footCollarGeo.dispose();
  cornerPostGeo.dispose();

  // Side gilded rosette mounts + carrying bail rings
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.058 * S], [0.048 * S, 0.028 * S], [0.048 * S, -0.028 * S], [0, -0.058 * S], [-0.048 * S, -0.028 * S], [-0.048 * S, 0.028 * S]],
    0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const ringGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
  const ringPinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.036 * S, 8);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const rosette = makeMesh(`chest_side_rosette_${sideTag}`, rosetteGeo, matGoldDark);
    rosette.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.55, 0);
    animGroup.add(rosette);

    const pin = makeMesh(`chest_handle_pin_${sideTag}`, ringPinGeo, matGold);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(sx * (L.baseW * 0.5 + 0.016 * S), L.footH + L.baseH * 0.58, 0);
    animGroup.add(pin);

    const handleRing = makeMesh(`chest_handle_${sideTag}`, ringGeo, matGold);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.rotation.z = sx * 0.14;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
  }
  rosetteGeo.dispose();
  ringGeo.dispose();
  ringPinGeo.dispose();

  // Rear twin hinge straps & hinge knuckles (back_34 detail)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH * 0.52, 0.020 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.082 * S, 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strap = makeMesh(`chest_rear_hinge_strap_${hi}`, hingeStrapGeo, matGoldDark);
    strap.position.set(hx, L.lidHingeY - L.baseH * 0.27, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);

    const knuckle = markNamedPart(makeMesh(`chest_hinge_knuckle_${hi}`, hingeKnuckleGeo, matIron));
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  // Front legendary lock escutcheon + arcane lock gem on core_pivot
  const lockShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.088 * S, 0.062 * S], [0.088 * S, 0.062 * S],
      [0.096 * S, 0.010 * S], [0.068 * S, -0.072 * S],
      [0, -0.112 * S], [-0.068 * S, -0.072 * S], [-0.096 * S, 0.010 * S]
    ],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockShieldGeo, matGold));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockShieldGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.046 * S], [0.040 * S, 0], [0, -0.046 * S], [-0.040 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockBezel = makeMesh('chest_lock_bezel', lockBezelGeo, matGoldDark);
  lockBezel.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.036 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.scale.set(0.95, 1.18, 0.65);
  corePivot.add(lockGem);
  lockGemGeo.dispose();

  // Front royal filigree emblem decals on left & right panels
  const matFiligreeDecal = makeCanvasDecal('mat_chest_filigree_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FFD14A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 32);
    ctx2d.lineTo(w * 0.66, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 32);
    ctx2d.lineTo(w * 0.34, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#6E3524';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.26, metalness: 0.45 });

  const panelSpanX = Math.max(0.14 * S, L.baseW * 0.28);
  for (const sx of [-1, 1]) {
    mountSurfaceDecal(`chest_front_filigree_${sx > 0 ? 'l' : 'r'}`, baseMesh, matFiligreeDecal, [panelSpanX * 0.72, 0.12 * S], {
      face: '+z',
      offsetUV: [sx * L.baseW * 0.25, -0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // Optional overflowing legendary treasure hoard inside cavity
  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(Math.min(L.innerW * 0.32, 0.28 * S), {
      wSeg: 14, hSeg: 9, amp: 0.07, freq: 3.4, scaleX: 1.42, scaleY: 0.40, scaleZ: 0.76, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matCoin));
    mound.position.set(0, L.cavityFloorY + 0.14 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    // Stacked gold bullion ingots on left side
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.036 * S, 0.058 * S, 0.008 * S, 1, 2.8, 0.84));
    for (const [ii, ix, iy, iz, iry] of [
      [1, -L.innerW * 0.24, 0.18, -0.04, 0.22],
      [2, -L.innerW * 0.20, 0.18, 0.04, -0.15],
      [3, -L.innerW * 0.22, 0.215, 0.0, 0.06]
    ]) {
      const ingot = makeMesh(`chest_gold_ingot_${ii}`, ingotGeo, matGold);
      ingot.position.set(ix, L.cavityFloorY + iy * S, iz * S);
      ingot.rotation.set((rand() - 0.5) * 0.06, iry, (rand() - 0.5) * 0.05);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    // Ceremonial gold chalice on right side (watertight closed lathe)
    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.034 * S, 0.012 * S],
      [0.012 * S, 0.022 * S], [0.014 * S, 0.056 * S],
      [0.046 * S, 0.088 * S], [0.052 * S, 0.132 * S],
      [0.042 * S, 0.132 * S], [0.034 * S, 0.092 * S], [0, 0.084 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_hoard_chalice', chaliceGeo, matGold));
    chalice.position.set(L.innerW * 0.24, L.cavityFloorY + 0.17 * S, -0.02 * S);
    chalice.rotation.set(0.16, 0.35, -0.22);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Faceted legendary gems embedded in the coin mound
    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
    for (const [gi, gx, gy, gz] of [
      [1, -0.08, 0.22, 0.06],
      [2, 0.09, 0.23, 0.04],
      [3, 0.0, 0.25, -0.03]
    ]) {
      const hg = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      hg.position.set(gx * S, L.cavityFloorY + gy * S, gz * S);
      hg.rotation.set(0.35 * gi, 0.65 * gi, 0.25 * gi);
      animGroup.add(hg);
    }
    hoardGemGeo.dispose();
  }

  // Zeroed hinge pivot at upper-rear rim; openAmount sunk into lid_open_offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  // Vaulted hollow wooden lid shell (mandatory hollow: true)
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Vaulted hollow gold bands (outer pair + center royal band, all hollow: true)
  const outerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.078 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const band = makeMesh(`chest_lid_band_${bi}`, outerBandGeo, matGold);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rAng] of [[1, -0.58], [2, 0.58]]) {
      const lr = makeMesh(`chest_lid_rivet_${bi}_${ri}`, rivetGeo, matGoldDark);
      lr.position.set(
        bx,
        L.lidH + Math.cos(rAng) * (L.archH + 0.018 * S),
        L.baseD * 0.5 + Math.sin(rAng) * (L.baseD * 0.44)
      );
      lidOffset.add(lr);
    }
  }
  outerBandGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.054 * S, 0.058 * S, L.lidH + 0.022 * S, L.baseD + 0.032 * S, L.baseD + 0.036 * S, L.archH + 0.020 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  const centerBand = makeMesh('chest_lid_band_center', centerBandGeo, matGoldDark);
  centerBand.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(centerBand);
  centerBandGeo.dispose();
  rivetGeo.dispose();

  // Perimeter lower gold trim strips on lid (keeps hollow underside open)
  const lidRimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.028 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const lidRimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, L.baseD + 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [rTag, rz] of [['f', L.baseD + 0.008 * S], ['b', -0.008 * S]]) {
    const lrf = makeMesh(`chest_lid_rim_${rTag}`, lidRimFrontGeo, matGold);
    lrf.position.set(0, 0.018 * S, rz);
    lidOffset.add(lrf);
  }
  for (const sx of [-1, 1]) {
    const lrs = makeMesh(`chest_lid_rim_${sx > 0 ? 'l' : 'r'}`, lidRimSideGeo, matGold);
    lrs.position.set(sx * (L.baseW * 0.5 + 0.008 * S), 0.018 * S, L.baseD * 0.5);
    lidOffset.add(lrs);
  }
  lidRimFrontGeo.dispose();
  lidRimSideGeo.dispose();

  // Ornate gold apex ridge crest along top of vaulted lid (top_down focal detail)
  const apexCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.026 * S, 0.044 * S, 0.008 * S, 2, 2.6, 0.85));
  const apexCrest = markNamedPart(makeMesh('chest_lid_apex_crest', apexCrestGeo, matGold));
  apexCrest.position.set(0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5);
  lidOffset.add(apexCrest);
  apexCrestGeo.dispose();

  // Front gilded lid hasp latch overlapping lock escutcheon cleanly
  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.068 * S], [0.036 * S, 0.068 * S], [0.028 * S, -0.045 * S], [0, -0.062 * S], [-0.028 * S, -0.045 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matGold));
  hasp.position.set(0, 0.008 * S, L.baseD + 0.026 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.26, L.cavityFloorY + 0.05 * S, 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.26, L.cavityFloorY + 0.05 * S, 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.030 * S, L.baseD * 0.5], [0, 0, 0], {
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