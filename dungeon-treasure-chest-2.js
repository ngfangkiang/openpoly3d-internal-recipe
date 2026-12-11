// Asset: dungeon_treasure_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Hollow vaulted dungeon treasure chest with forged hinges, gilded crest decal, and overflowing hoard.

export const meta = {
  id: 'dungeon_treasure_chest',
  name: 'Dungeon Treasure Chest',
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
  sceneTags: ['dungeon', 'chest', 'treasure', 'fantasy', 'loot', 'prop', 'royal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior velvet cavity for primary relic or glowing loot VFX',
    slot_1: 'Left interior cavity slot for secondary loot pickups or potions',
    slot_2: 'Right interior cavity slot for secondary loot pickups or scrolls',
    top_stack: 'Top center of vaulted lid for stacking candles, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'gilded_pirate']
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Chest',
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.94, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Strongbox',
      values: { colorway: 'ironbound_crypt', accentColor: '', chestWidth: 0.72, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Warlord Coffer',
      values: { colorway: 'gilded_pirate', accentColor: '', chestWidth: 1.22, hasTreasureHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Vault Chest',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', chestWidth: 0.98, hasTreasureHoard: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'gilded_pirate', accentColor: '#FF9E2C', chestWidth: 1.12, hasTreasureHoard: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'gold_coin_pouch',
    'wall_mounted_torch',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'gilded_pirate'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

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
    royal_oak: {
      wood: '#8E5B32',
      woodDark: '#683E1F',
      trim: '#D4A24C',
      iron: '#3A414A',
      velvet: '#8B2635',
      gold: '#F2B83B',
      gem: '#FF3B6B'
    },
    ironbound_crypt: {
      wood: '#5A4332',
      woodDark: '#3E2D22',
      trim: '#9BA6B5',
      iron: '#2C323C',
      velvet: '#39466E',
      gold: '#DFB14B',
      gem: '#00E5FF'
    },
    gilded_pirate: {
      wood: '#6E3F24',
      woodDark: '#4D2A16',
      trim: '#E6B84C',
      iron: '#45362C',
      velvet: '#2A5C48',
      gold: '#FFCA3A',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const wallT = 0.056 * S;
  const recessD = baseH * 0.70;
  const footH = 0.042 * S;
  const velvetH = 0.018 * S;
  const lidH = 0.14 * S;
  const archH = 0.13 * S;
  const lidWallT = 0.036 * S;
  const cavityFloorY = footH + baseH - recessD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHandle = 0.052 * S;
  const rKnuckle = 0.018 * S;
  const rGem = 0.025 * S;
  const smoothness = roleProfile.smoothness || 2.35;
  const weathering = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, recessD, footH, velvetH,
    lidH, archH, lidWallT, cavityFloorY, innerW, innerD,
    lidHingeY, lidHingeZ, rRivet, rHandle, rKnuckle, rGem, smoothness
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_wood_dark) matByName.mat_chest_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.4);
    }
  });

  // 1. Hollow Recessed Base Body & Interior Velvet Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.014 * S, L.velvetH, L.innerD - 0.014 * S, 0.006 * S, 1, L.smoothness);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Horizontal lower wood skirting trim (stepped proud for zero Z-fighting)
  const skirtFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.12 * S, 0.048 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
    const skirt = makeMesh(`chest_skirt_${sTag}`, skirtFrontGeo, matWoodDark);
    skirt.position.set(0, L.footH + 0.046 * S, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(skirt);
  }
  skirtFrontGeo.dispose();

  // 2. Corner Feet, Beveled L-Brackets, Domed Rivets & Side Carry Handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 1, 2.8, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.012 * S, 0.056 * S, 0.011 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const handleStapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${sideTag}_${fbTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sideTag}_${fbTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, 0.22], [2, 0.80]]) {
        const rivet = makeMesh(`chest_rivet_${sideTag}_${fbTag}_${rIdx}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.015 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.013 * S));
        animGroup.add(rivet);
      }
    }

    const hPlate = makeMesh(`chest_handle_plate_${sideTag}`, handleBackGeo, matTrim);
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(hPlate);

    const hStaple = makeMesh(`chest_handle_staple_${sideTag}`, handleStapleGeo, matIron);
    hStaple.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.58, 0);
    animGroup.add(hStaple);

    const hRing = markNamedPart(makeMesh(`chest_handle_${sideTag}`, handleRingGeo, matIron));
    hRing.rotation.y = Math.PI * 0.5;
    hRing.rotation.z = sx * 0.14;
    hRing.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(hRing);
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  handleBackGeo.dispose();
  handleStapleGeo.dispose();
  handleRingGeo.dispose();

  // Rear forged hinge base straps & knuckles (back_34 detail)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.20 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.088 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hTag, hx] of [['l', L.baseW * 0.30], ['r', -L.baseW * 0.30]]) {
    const strap = makeMesh(`chest_rear_hinge_base_${hTag}`, rearStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.105 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`chest_hinge_knuckle_${hTag}`, knuckleGeo, matTrim);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  rearStrapGeo.dispose();
  knuckleGeo.dispose();

  // 3. Front Lock Escutcheon, Glowing Gem Affordance & Heraldic Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.078 * S, 0.056 * S],
      [0.078 * S, 0.056 * S],
      [0.062 * S, -0.068 * S],
      [0, -0.105 * S],
      [-0.062 * S, -0.068 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.095 * S, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382412';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    for (const dx of [-58, 58]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + dx, h * 0.5, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.098 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Interior Treasure Hoard (enclosed cleanly inside hollow lid cavity)
  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.30, {
      wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.2, scaleX: 1.38, scaleY: 0.44, scaleZ: 0.78, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + L.velvetH + 0.13 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.056 * S, 0.007 * S, 1, 2.8, 0.82));
    const ingotLayout = [
      [1, -0.17 * S, L.lidHingeY - 0.022 * S, -0.05 * S, 0.18, 0.32, -0.08],
      [2, -0.12 * S, L.lidHingeY + 0.012 * S, 0.02 * S, -0.12, -0.24, 0.14],
      [3, 0.16 * S, L.lidHingeY - 0.016 * S, 0.05 * S, 0.14, 0.55, -0.10]
    ];
    for (const [idx, ix, iy, iz, rx, ry, rz] of ingotLayout) {
      const ingot = makeMesh(`chest_gold_ingot_${idx}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set(rx, ry, rz);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gobletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.030 * S, 0.012 * S],
      [0.011 * S, 0.026 * S],
      [0.010 * S, 0.068 * S],
      [0.044 * S, 0.096 * S],
      [0.046 * S, 0.132 * S],
      [0.038 * S, 0.132 * S],
      [0.032 * S, 0.098 * S],
      [0, 0.092 * S]
    ], 14));
    const goblet = markNamedPart(makeMesh('chest_goblet', gobletGeo, matGold));
    goblet.position.set(0.11 * S, L.lidHingeY - 0.010 * S, -0.04 * S);
    goblet.rotation.set(0.35, 0.4, -0.58);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const gemLayout = [
      [1, -0.18 * S, L.lidHingeY + 0.028 * S, 0.06 * S],
      [2, 0.01 * S, L.lidHingeY + 0.055 * S, 0.02 * S],
      [3, 0.14 * S, L.lidHingeY + 0.032 * S, 0.07 * S],
      [4, -0.05 * S, L.lidHingeY + 0.036 * S, -0.08 * S]
    ];
    for (const [gi, gx, gy, gz] of gemLayout) {
      const gMesh = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      gMesh.position.set(gx, gy, gz);
      gMesh.rotation.set(0.32 * gi, 0.78 * gi, 0.24 * gi);
      animGroup.add(gMesh);
    }
    hoardGemGeo.dispose();
  }

  // 5. Zeroed Hinged Lid Pivot & Hollow Vaulted Lid Assembly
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
    hollow: true, wallThickness: L.lidWallT
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.070 * S, 0.074 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bTag, bx] of [['l', L.baseW * 0.30], ['r', -L.baseW * 0.30]]) {
    const band = makeMesh(`chest_lid_band_${bTag}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rzIdx, rzFrac, ryLift] of [[1, 0.16, 0.72], [2, 0.50, 1.0], [3, 0.84, 0.72]]) {
      const topRivet = makeMesh(`chest_lid_rivet_${bTag}_${rzIdx}`, rivetGeo, matTrim);
      topRivet.position.set(bx, L.lidH + L.archH * ryLift + 0.016 * S, L.baseD * rzFrac);
      lidOffset.add(topRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Top-down center crest medallion & front lid hasp
  const lidCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.095 * S, 0.007 * S, 1, 2.6));
  const lidCrest = makeMesh('chest_lid_crest', lidCrestGeo, matTrim);
  lidCrest.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(lidCrest);
  lidCrestGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.105 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.velvetH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + L.velvetH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.cavityFloorY + L.velvetH + 0.06 * S, 0], [0, 0, 0], {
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