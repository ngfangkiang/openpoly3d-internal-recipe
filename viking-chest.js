// Asset: viking_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Nordic oak coffer with hollow vaulted lid, forged iron straps, rear hinges & runestone hoard

export const meta = {
  id: 'viking_chest',
  name: 'Viking Nordic Treasure Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'chest', 'treasure', 'dungeon', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for Viking relics or glowing rune pickups',
    slot_1: 'Left interior loot slot inside the wool-lined chest cavity',
    slot_2: 'Right interior loot slot inside the wool-lined chest cavity',
    top_stack: 'Crown of the vaulted lid for stacking lanterns, drinking horns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fjord_oak',
      options: ['fjord_oak', 'forged_iron', 'valhalla_gilt']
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
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Fjord Oak Chest',
      values: { colorway: 'fjord_oak', accentColor: '', chestWidth: 0.96, bandCount: 2, hasTreasureHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Ironbound Sea Strongbox',
      values: { colorway: 'forged_iron', accentColor: '', chestWidth: 0.72, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Valhalla Jarl Coffer',
      values: { colorway: 'valhalla_gilt', accentColor: '', chestWidth: 1.24, bandCount: 3, hasTreasureHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Runic Frost Vault',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', chestWidth: 1.00, bandCount: 3, hasTreasureHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Longship Chest',
      values: { colorway: 'valhalla_gilt', accentColor: '#FF9E2C', chestWidth: 1.12, bandCount: 3, hasTreasureHoard: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'viking_iron_key',
    'nordic_drinking_horn',
    'viking_round_shield',
    'nordic_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fjord_oak', 'forged_iron', 'valhalla_gilt'], 'fjord_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.24, 0.96);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, bandCount, hasTreasureHoard, openAmount, nightMode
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
    fjord_oak:     { wood: '#7D502E', lining: '#6E242B', iron: '#3A414A', brass: '#D4A24C', gold: '#F2B83B', rune: '#00E5FF' },
    forged_iron:   { wood: '#524032', lining: '#2C3A4E', iron: '#2A3038', brass: '#9AA6B4', gold: '#D9A74A', rune: '#00E5FF' },
    valhalla_gilt: { wood: '#693B20', lining: '#7A2029', iron: '#433831', brass: '#E6B84C', gold: '#FFCA3A', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.fjord_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const footH = 0.052 * S;
  const wallT = 0.056 * S;
  const cavityDepth = baseH * 0.74;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, lidH, archH, lidHingeY, lidHingeZ,
    bandCount, hasTreasureHoard
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_chest_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_chest_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.57, hdrMetalness: 0.91
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_chest_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.38 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fjord_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_lining) matByName.mat_chest_lining.color.set(p.lining);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_rune) {
      matByName.mat_chest_rune.color.set(rCol);
      setDayEmissive(matByName.mat_chest_rune, rCol, 0.20);
      setNightEmissive(matByName.mat_chest_rune, rCol, 1.38);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.baseW - L.wallT * 2 - 0.012 * S, 0.018 * S, L.baseD - L.wallT * 2 - 0.012 * S, 0.006 * S, 1, 2.4);
  const liningMesh = markNamedPart(makeMesh('chest_wool_lining', liningGeo, matLining));
  liningMesh.position.set(0, L.footH + L.baseH - L.cavityDepth + 0.009 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, L.baseD + 0.036 * S, 0.014 * S, 2, 2.5));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, L.footH * 0.62, 0.072 * S, 0.010 * S, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.016 * S, 0.058 * S, 0.011 * S, 2, 2.6));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`chest_sled_runner_${sideTag}`, runnerGeo, matWood));
    runner.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH * 0.5, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`chest_iron_shoe_${sideTag}_${fbTag}`, shoeGeo, matIron);
      shoe.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH * 0.31, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(shoe);

      const corner = makeMesh(`chest_corner_bracket_${sideTag}_${fbTag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rv = makeMesh(`chest_corner_rivet_${sideTag}_${fbTag}_${ryIdx}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.013 * S));
        animGroup.add(rv);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.068 * S], [0.056 * S, 0], [0, -0.068 * S], [-0.056 * S, 0]],
      0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const sidePlate = markNamedPart(makeMesh(`chest_handle_plate_${sideTag}`, plateGeo, matIron));
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.030 * S, 0.006 * S, 1, 2.5));
    const staple = makeMesh(`chest_handle_staple_${sideTag}`, stapleGeo, matBrass);
    staple.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(staple);
    stapleGeo.dispose();

    const rRing = 0.058 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012 * S, 8, 16);
    const ring = markNamedPart(makeMesh(`chest_iron_ring_${sideTag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.footH + L.baseH * 0.56 - rRing * 0.68, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  runnerGeo.dispose();
  shoeGeo.dispose();
  cornerGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.092 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  for (const [rIdx, sz] of [[1, 1], [2, -1]]) {
    const rail = makeMesh(`chest_lower_rail_${rIdx}`, railGeo, matIron);
    rail.position.set(0, L.footH + 0.048 * S, sz * (L.baseD * 0.5 + 0.007 * S));
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bandXs = L.bandCount === 3 ? [-L.baseW * 0.31, 0, L.baseW * 0.31] : [-L.baseW * 0.29, L.baseW * 0.29];
  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH - 0.012 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  const rHinge = 0.018 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.078 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);

  for (const [bIdx, bx] of bandXs.entries()) {
    const idx = bIdx + 1;
    const isCenter = Math.abs(bx) < 0.01;
    if (!isCenter) {
      const fStrap = makeMesh(`chest_front_strap_${idx}`, baseStrapGeo, matIron);
      fStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.007 * S);
      animGroup.add(fStrap);

      const fRiv = makeMesh(`chest_front_strap_rivet_${idx}`, rivetGeo, matBrass);
      fRiv.position.set(bx, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.018 * S);
      animGroup.add(fRiv);
    }

    const bStrap = makeMesh(`chest_rear_strap_${idx}`, baseStrapGeo, matIron);
    bStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.007 * S);
    animGroup.add(bStrap);

    const bRiv = makeMesh(`chest_rear_strap_rivet_${idx}`, rivetGeo, matBrass);
    bRiv.position.set(bx, L.footH + L.baseH * 0.34, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(bRiv);

    const barrel = markNamedPart(makeMesh(`chest_rear_hinge_${idx}`, hingeBarrelGeo, matBrass));
    barrel.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(barrel);
  }
  baseStrapGeo.dispose();
  hingeBarrelGeo.dispose();

  const lockShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.084 * S, 0.068 * S], [0.084 * S, 0.068 * S], [0.074 * S, -0.042 * S], [0, -0.105 * S], [-0.074 * S, -0.042 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_nordic_lock_plate', lockShieldGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockShieldGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_rune_lock_gem', lockGemGeo, matRune, false));
  lockGem.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_nordic_knot_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332012';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.lineTo(cx + 42, cy);
    ctx2d.lineTo(cx, cy + 42);
    ctx2d.lineTo(cx - 42, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + sx * 68, cy - 30);
      ctx2d.lineTo(cx + sx * 124, cy);
      ctx2d.lineTo(cx + sx * 68, cy + 30);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VALHALLA', cx, cy + 56, w - 56);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.22 });

  const decalW = Math.min(0.32 * S, L.baseW * 0.38);
  mountSurfaceDecal('chest_front_knotwork', baseMesh, matRuneDecal, [decalW, 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('chest_rear_knotwork', baseMesh, matRuneDecal, [decalW, 0.115 * S], {
    face: '-z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (L.hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.32, scaleY: 0.40, scaleZ: 0.76, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_gold_hoard', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.056 * S, 0.008 * S, 1, 2.6, 0.82));
    for (const [iIdx, ix, iy, iz, ry] of [
      [1, -0.15, 0.036, 0.06, 0.28],
      [2, 0.16, 0.038, -0.05, -0.42],
      [3, -0.02, 0.052, -0.06, 0.14]
    ]) {
      const ingot = makeMesh(`chest_gold_ingot_${iIdx}`, ingotGeo, matGold);
      ingot.position.set(ix * S, L.footH + L.baseH * 0.72 + iy * S, iz * S);
      ingot.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const armRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
    for (const [aIdx, ax, az, rx] of [[1, -0.18, -0.06, 1.15], [2, 0.19, 0.06, 1.28]]) {
      const armRing = makeMesh(`chest_gold_armring_${aIdx}`, armRingGeo, matBrass);
      armRing.position.set(ax * S, L.footH + L.baseH * 0.78, az * S);
      armRing.rotation.set(rx, 0.5 * aIdx, 0.25);
      animGroup.add(armRing);
    }
    armRingGeo.dispose();

    const runeStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.11, 0.065, 0.04], [2, 0.10, 0.072, -0.02], [3, 0.00, 0.088, 0.03]]) {
      const stone = makeMesh(`chest_hoard_runestone_${gi}`, runeStoneGeo, matRune, false);
      stone.position.set(gx * S, L.footH + L.baseH * 0.73 + gy * S, gz * S);
      stone.rotation.set(0.35 * gi, 0.85 * gi, 0.22 * gi);
      animGroup.add(stone);
    }
    runeStoneGeo.dispose();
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

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.018 * S, L.baseD + 0.028 * S, L.baseD + 0.032 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const bossGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  for (const [bIdx, bx] of bandXs.entries()) {
    const idx = bIdx + 1;
    const band = markNamedPart(makeMesh(`chest_lid_band_${idx}`, lidBandGeo, matIron));
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const crownBoss = makeMesh(`chest_lid_boss_${idx}`, bossGeo, matBrass);
    crownBoss.position.set(bx, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
    lidOffset.add(crownBoss);
  }
  lidBandGeo.dispose();
  bossGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.96, 0.024 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const lidRidge = markNamedPart(makeMesh('chest_lid_ridge', ridgeGeo, matBrass));
  lidRidge.position.set(0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
  lidOffset.add(lidRidge);
  ridgeGeo.dispose();

  for (const [rIdx, rx] of [[1, -L.baseW * 0.42], [2, L.baseW * 0.42]]) {
    const endRv = makeMesh(`chest_lid_ridge_rivet_${rIdx}`, rivetGeo, matIron);
    endRv.position.set(rx, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5);
    lidOffset.add(endRv);
  }
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.112 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matIron));
  hasp.position.set(0, -0.018 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_viking_chest_body',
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