// Asset: iron_reinforced_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Heavy iron-reinforced dungeon chest with hollow vaulted lid, forged straps, rear hinges & loot cavity
// Rig: hinge_mechanism (zeroed lid_pivot -> lid_open_offset) | alignMode: bottom-only

export const meta = {
  id: 'iron_reinforced_chest',
  name: 'Iron Reinforced Chest',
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
  sceneTags: ['dungeon', 'chest', 'iron', 'reinforced', 'strongbox', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for primary loot drops or glowing relic pickups',
    slot_1: 'Left interior cavity slot for potions, keys, or small loot items',
    slot_2: 'Right interior cavity slot for scrolls, coin pouches, or small gear',
    top_stack: 'Top center of chest lid for stacking lanterns, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron_oak',
      options: ['forged_iron_oak', 'bastion_steel', 'gilded_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      label: 'Forged Iron Oak Chest',
      values: { colorway: 'forged_iron_oak', accentColor: '', chestWidth: 0.94, bandCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Strongbox',
      values: { colorway: 'bastion_steel', accentColor: '', chestWidth: 0.72, bandCount: 2, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Vault Coffer',
      values: { colorway: 'gilded_vault', accentColor: '', chestWidth: 1.22, bandCount: 4, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Lock Vault',
      values: { colorway: 'bastion_steel', accentColor: '#00E5FF', chestWidth: 0.98, bandCount: 3, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Quad-Band Chest',
      values: { colorway: 'gilded_vault', accentColor: '#FF9E2C', chestWidth: 1.12, bandCount: 4, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'wooden_dungeon_crate',
    'iron_padlock_chain',
    'gold_coin_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron_oak', 'bastion_steel', 'gilded_vault'], 'forged_iron_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, bandCount, openAmount, nightMode, scale: scaleVal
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
    forged_iron_oak: { wood: '#7D512D', iron: '#3A424D', trim: '#9DA8B6', velvet: '#7E2431', gold: '#E8B23B', gem: '#FF9E2C' },
    bastion_steel:   { wood: '#574335', iron: '#2F3640', trim: '#B8C4D0', velvet: '#27426B', gold: '#D4A84F', gem: '#00E5FF' },
    gilded_vault:    { wood: '#6A3D22', iron: '#383A42', trim: '#D8A648', velvet: '#6D1E3E', gold: '#F5C13E', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const wallT = 0.054 * S;
  const cavityDepth = baseH * 0.74;
  const footH = 0.042 * S;
  const lidH = 0.145 * S;
  const archH = 0.125 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const bandW = 0.062 * S;
  const bandT = 0.016 * S;
  const rRivet = 0.011 * S;
  const rHinge = 0.016 * S;
  const rHandle = 0.052 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, cavityDepth, footH, lidH, archH,
    lidHingeY, lidHingeZ, bandW, bandT, rRivet, rHinge, rHandle, smoothVal, bandCount
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chest_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.45);
    }
  });

  // 1. Hollow Wooden Chest Base + Interior Velvet Liner
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const innerW = L.baseW - L.wallT * 2 - 0.014 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.014 * S;
  const cavityFloorY = L.footH + L.baseH - L.cavityDepth;
  const linerGeo = makeRoundedBox(innerW, 0.024 * S, innerD, 0.008 * S, 1, L.smoothVal);
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, cavityFloorY + 0.012 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Heavy Forged Iron Feet, Corner L-Armor Posts, Lower Rim & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.012 * S, 2, L.smoothVal, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.016 * S, 0.058 * S, 0.010 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ri, ryFrac] of [[1, 0.18], [2, 0.50], [3, 0.82]]) {
        const rivF = makeMesh(`chest_corner_rivet_${tag}_${ri}`, rivetGeo, matTrim);
        rivF.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivF);
      }
    }
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Horizontal forged iron lower & upper collar strips (stepped cleanly outside wood walls)
  const collarFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.048 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, L.smoothVal));
  const collarSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.034 * S, L.baseD - 0.048 * S, 0.006 * S, 1, L.smoothVal));
  for (const [yi, yPos] of [[1, L.footH + 0.024 * S], [2, L.lidHingeY - 0.022 * S]]) {
    for (const sz of [-1, 1]) {
      const barFB = makeMesh(`chest_collar_fb_${yi}_${sz > 0 ? 'f' : 'b'}`, collarFBGeo, matIron);
      barFB.position.set(0, yPos, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(barFB);
    }
    for (const sx of [-1, 1]) {
      const barS = makeMesh(`chest_collar_side_${yi}_${sx > 0 ? 'l' : 'r'}`, collarSideGeo, matIron);
      barS.position.set(sx * (L.baseW * 0.5 + 0.006 * S), yPos, 0);
      animGroup.add(barS);
    }
  }
  collarFBGeo.dispose();
  collarSideGeo.dispose();

  // 3. Side Forged Carry Handles (Mount Plate + Bracket + Drop Ring)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.11 * S, 0.14 * S, 0.007 * S, 1, L.smoothVal));
  const handleLoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, L.smoothVal));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const hPlate = markNamedPart(makeMesh(`chest_handle_plate_${sTag}`, handlePlateGeo, matIron));
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(hPlate);

    const hLoop = makeMesh(`chest_handle_loop_${sTag}`, handleLoopGeo, matTrim);
    hLoop.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.58, 0);
    animGroup.add(hLoop);

    const hRing = markNamedPart(makeMesh(`chest_handle_ring_${sTag}`, handleRingGeo, matTrim));
    hRing.rotation.y = Math.PI * 0.5;
    hRing.rotation.z = sx * 0.18;
    hRing.position.set(sx * (L.baseW * 0.5 + 0.028 * S), L.footH + L.baseH * 0.58 - L.rHandle * 0.86, 0);
    animGroup.add(hRing);
  }
  handlePlateGeo.dispose();
  handleLoopGeo.dispose();
  handleRingGeo.dispose();

  // 4. Parametric Forged Iron Reinforcement Bands (bandCount: 2..4) on Base Front/Back + Rear Hinges
  const bandXs = [];
  if (L.bandCount === 2) {
    bandXs.push(-L.baseW * 0.28, L.baseW * 0.28);
  } else if (L.bandCount === 3) {
    bandXs.push(-L.baseW * 0.34, 0, L.baseW * 0.34);
  } else {
    bandXs.push(-L.baseW * 0.36, -L.baseW * 0.12, L.baseW * 0.12, L.baseW * 0.36);
  }

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandW, L.baseH - 0.016 * S, L.bandT, 0.005 * S, 1, L.smoothVal));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, L.bandW * 1.18, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandW * 1.12, 0.095 * S, 0.020 * S, 0.005 * S, 1, L.smoothVal));

  for (const [bi, bx] of bandXs.entries()) {
    const idx = bi + 1;
    const frontStrap = makeMesh(`chest_base_band_f_${idx}`, baseStrapGeo, matIron);
    frontStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(frontStrap);

    const backStrap = makeMesh(`chest_base_band_b_${idx}`, baseStrapGeo, matIron);
    backStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.010 * S);
    animGroup.add(backStrap);

    const barrel = makeMesh(`chest_hinge_barrel_${idx}`, hingeBarrelGeo, matTrim);
    barrel.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);

    const lowerLeaf = makeMesh(`chest_hinge_leaf_low_${idx}`, hingeLeafGeo, matIron);
    lowerLeaf.position.set(bx, L.lidHingeY - 0.055 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(lowerLeaf);

    for (const [ri, ry] of [[1, L.footH + L.baseH * 0.28], [2, L.footH + L.baseH * 0.72]]) {
      const rB = makeMesh(`chest_band_rivet_b_${idx}_${ri}`, rivetGeo, matTrim);
      rB.position.set(bx, ry, -L.baseD * 0.5 - 0.018 * S);
      animGroup.add(rB);
      if (Math.abs(bx) > 0.04 * S || ry < L.footH + L.baseH * 0.45) {
        const rF = makeMesh(`chest_band_rivet_f_${idx}_${ri}`, rivetGeo, matTrim);
        rF.position.set(bx, ry, L.baseD * 0.5 + 0.018 * S);
        animGroup.add(rF);
      }
    }
  }
  baseStrapGeo.dispose();
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // 5. Heavy Forged Lock Escutcheon, Keyhole & Arcane Lock Gem (Focal Affordance)
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.078 * S, 0.058 * S],
      [0.078 * S, 0.058 * S],
      [0.068 * S, -0.058 * S],
      [0, -0.102 * S],
      [-0.068 * S, -0.058 * S]
    ],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.098 * S, L.baseD * 0.5 + 0.031 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.035 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // 6. Foundry Stencil / Heraldic Seal Decal on Unobstructed Front Wood Bay
  const matFoundryDecal = makeCanvasDecal('mat_chest_foundry_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#C8A458';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5C675';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON VAULT', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#9DA8B6';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MK-IV', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  const decalBayX = L.bandCount === 3 ? -L.baseW * 0.175 : 0;
  const decalBayY = L.bandCount === 3 ? -0.025 * S : -0.095 * S;
  const decalW = Math.min(0.175 * S, L.baseW * 0.185);
  mountSurfaceDecal('chest_front_foundry_plate', baseMesh, matFoundryDecal, [decalW, decalW * 0.50], {
    face: '+z',
    offsetUV: [decalBayX, decalBayY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Interior Gold Ingots, Coin Hoard & Arcane Gems (Seated Below Lid Cavity Rim)
  const moundGeo = makeSmoothBlob(Math.min(innerW * 0.34, 0.26 * S), {
    wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.2, scaleX: 1.32, scaleY: 0.38, scaleZ: 0.72, seed: 11
  });
  const coinMound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
  coinMound.position.set(0, cavityFloorY + 0.085 * S, 0);
  animGroup.add(coinMound);
  moundGeo.dispose();

  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.044 * S, 0.062 * S, 0.008 * S, 1, 2.5, 0.78));
  const ingotCoords = [
    [-innerW * 0.25, cavityFloorY + 0.046 * S, 0.04 * S, 0.22],
    [innerW * 0.24, cavityFloorY + 0.046 * S, -0.03 * S, -0.30],
    [innerW * 0.22, cavityFloorY + 0.088 * S, 0.01 * S, 0.12]
  ];
  for (const [ii, [ix, iy, iz, iRot]] of ingotCoords.entries()) {
    const ingot = makeMesh(`chest_gold_ingot_${ii + 1}`, ingotGeo, matGold);
    ingot.position.set(ix, iy, iz);
    ingot.rotation.y = iRot;
    animGroup.add(ingot);
  }
  ingotGeo.dispose();

  const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (const [gi, gx, gy, gz] of [[1, -0.10, 0.145, 0.04], [2, 0.09, 0.150, -0.05], [3, 0.0, 0.168, 0.01]]) {
    const hGem = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
    hGem.position.set(gx * S, cavityFloorY + gy * S, gz * S);
    hGem.rotation.set(0.35 * gi, 0.65 * gi, 0.25 * gi);
    animGroup.add(hGem);
  }
  hoardGemGeo.dispose();

  // 8. Zeroed Hinge Pivot & Hollow Vaulted Iron-Reinforced Lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted iron end-caps on left & right rims of lid
  const endCapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.060 * S, L.lidH + 0.016 * S, L.baseD + 0.022 * S, L.baseD + 0.026 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`chest_lid_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    cap.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(cap);
  }
  endCapGeo.dispose();

  // Parametric hollow vaulted iron bands + crown rivets + upper rear hinge leaves
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.bandW + 0.006 * S, L.bandW + 0.010 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  const upperLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandW * 1.12, 0.085 * S, 0.020 * S, 0.005 * S, 1, L.smoothVal));

  for (const [bi, bx] of bandXs.entries()) {
    const idx = bi + 1;
    const band = makeMesh(`chest_lid_band_${idx}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const upperLeaf = makeMesh(`chest_hinge_leaf_up_${idx}`, upperLeafGeo, matIron);
    upperLeaf.position.set(bx, 0.048 * S, -0.012 * S);
    lidOffset.add(upperLeaf);

    for (const [ri, rzOff, ryOff] of [
      [1, -0.17 * S, L.lidH + L.archH * 0.62],
      [2, 0, L.lidH + L.archH + 0.015 * S],
      [3, 0.17 * S, L.lidH + L.archH * 0.62]
    ]) {
      const rTop = makeMesh(`chest_lid_rivet_${idx}_${ri}`, rivetGeo, matTrim);
      rTop.position.set(bx, ryOff, L.baseD * 0.5 + rzOff);
      lidOffset.add(rTop);
    }
  }
  lidBandGeo.dispose();
  upperLeafGeo.dispose();
  rivetGeo.dispose();

  // Articulated Front Lid Hasp + Crossbar
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.040 * S, 0.028 * S, 0.020 * S, 0.006 * S, 1, L.smoothVal));
  const lidLip = makeMesh('chest_lid_front_lip', lidLipGeo, matIron);
  lidLip.position.set(0, 0.018 * S, L.baseD + 0.008 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.092 * S, 0.024 * S, 0.008 * S, 1, L.smoothVal));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.008 * S, L.baseD + 0.022 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.28, cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.28, cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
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