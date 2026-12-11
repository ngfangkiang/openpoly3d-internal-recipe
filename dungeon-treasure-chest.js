// Asset: dungeon_treasure_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Hollow vaulted chest with articulated lid, forged iron strap hinges, lock gem & optional hoard.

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
    interior_socket: 'Center of velvet-lined chest cavity for hero relics or glowing loot drops',
    slot_1: 'Left interior cavity slot for potions, keys, or small pickups',
    slot_2: 'Right interior cavity slot for scrolls, pouches, or small pickups',
    top_stack: 'Top center of vaulted lid for stacking candles, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'gilded_pirate', 'obsidian_arcane']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Chest',
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.94, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Strongbox',
      values: { colorway: 'ironbound_crypt', accentColor: '', chestWidth: 0.72, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pirate Coffer',
      values: { colorway: 'gilded_pirate', accentColor: '', chestWidth: 1.20, hasTreasureHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Vault Chest',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', chestWidth: 0.96, hasTreasureHoard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'gilded_pirate', accentColor: '#FF9E2C', chestWidth: 1.12, hasTreasureHoard: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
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
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'gilded_pirate', 'obsidian_arcane'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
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
    royal_oak:       { wood: '#8E5B32', woodDark: '#5E3B1E', velvet: '#7E1E2B', trim: '#D4A24C', iron: '#3A414A', gold: '#F2B83B', gem: '#FF3B6B' },
    ironbound_crypt: { wood: '#5A4434', woodDark: '#3B2C22', velvet: '#3B2848', trim: '#96A2B0', iron: '#2C323B', gold: '#D9A74A', gem: '#00E5FF' },
    gilded_pirate:   { wood: '#703E22', woodDark: '#4A2814', velvet: '#1D4D4F', trim: '#E5B749', iron: '#44372E', gold: '#FFCA3A', gem: '#3FB950' },
    obsidian_arcane: { wood: '#353946', woodDark: '#232630', velvet: '#2E1F47', trim: '#C6A358', iron: '#22262E', gold: '#E8B84B', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.56 * S;
  const footH = 0.040 * S;
  const plinthH = 0.042 * S;
  const wallT = 0.056 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.14 * S;
  const archH = 0.13 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const smooth = roleProfile.smoothness || 2.4;
  const hasCenterBand = chestWidth >= 1.05;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, innerW, innerD, smooth, hasCenterBand
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_wood_dark) matByName.mat_chest_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  // Primary hollow chest body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Stepped lower plinth skirt (proud of base by >= 0.010*S)
  const plinthGeo = makeRoundedBox(L.baseW + 0.028 * S, L.plinthH, L.baseD + 0.028 * S, 0.012 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('chest_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.45, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Interior velvet liner
  const velvetGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.024 * S, L.innerD - 0.014 * S, 0.008 * S, 2, L.smooth);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Corner feet, vertical corner armor posts, and rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.010 * S, 0.115 * S, 0.014 * S, 2, L.smooth, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.012 * S, 0.056 * S, 0.010 * S, 2, L.smooth));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const fbTag = sz > 0 ? 'f' : 'b';

      const foot = makeMesh(`chest_foot_${sideTag}_${fbTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sideTag}_${fbTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [rIdx, yFrac] of [[1, 0.24], [2, 0.80]]) {
        const rivet = makeMesh(`chest_corner_rivet_${sideTag}_${fbTag}_${rIdx}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }

    // Side forged carry handles (mount plate + torus ring)
    const sideTag = sx > 0 ? 'l' : 'r';
    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.135 * S, 0.008 * S, 1, L.smooth));
    const handleMount = makeMesh(`chest_handle_mount_${sideTag}`, mountGeo, matTrim);
    handleMount.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handleMount);
    mountGeo.dispose();

    const rHandle = 0.052 * S;
    const ringGeo = new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_${sideTag}`, ringGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.12;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
    ringGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Horizontal upper & lower trim straps on front and rear faces
  const hStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, L.smooth));
  for (const sz of [-1, 1]) {
    const fbTag = sz > 0 ? 'f' : 'b';
    const topStrap = makeMesh(`chest_base_strap_top_${fbTag}`, hStrapGeo, matIron);
    topStrap.position.set(0, L.lidHingeY - 0.026 * S, sz * (L.baseD * 0.5 + 0.005 * S));
    animGroup.add(topStrap);
  }
  hStrapGeo.dispose();

  // Vertical reinforcement straps (front & back) + rear forged hinge knuckles
  const bandXs = L.hasCenterBand ? [-L.baseW * 0.31, 0, L.baseW * 0.31] : [-L.baseW * 0.29, L.baseW * 0.29];
  const vStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH - 0.03 * S, 0.020 * S, 0.007 * S, 1, L.smooth));
  const knuckleGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.082 * S, 10);

  for (const [idx, bx] of bandXs.entries()) {
    const bTag = idx + 1;
    // Front vertical band (skip center front so lock plate stays unobstructed)
    if (Math.abs(bx) > 0.01) {
      const fBand = makeMesh(`chest_base_band_f_${bTag}`, vStrapGeo, matTrim);
      fBand.position.set(bx, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.006 * S);
      animGroup.add(fBand);
    }
    // Rear vertical band & hinge knuckle
    const bBand = makeMesh(`chest_base_band_b_${bTag}`, vStrapGeo, matTrim);
    bBand.position.set(bx, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(bBand);

    const knuckle = makeMesh(`chest_rear_hinge_knuckle_${bTag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  vStrapGeo.dispose();
  knuckleGeo.dispose();

  // Sculpted shield lock plate, keyhole, and glowing lock gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.074 * S, 0.056 * S], [0.074 * S, 0.056 * S], [0.058 * S, -0.068 * S], [0, -0.098 * S], [-0.058 * S, -0.068 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.092 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Front heraldic crest decal (mounted cleanly below the lock plate)
  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B0E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    // Stylized crown emblem
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.72);
    ctx2d.lineTo(w * 0.26, h * 0.36);
    ctx2d.lineTo(w * 0.40, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.28);
    ctx2d.lineTo(w * 0.60, h * 0.52);
    ctx2d.lineTo(w * 0.74, h * 0.36);
    ctx2d.lineTo(w * 0.70, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Interior treasure hoard (coins, ingots, royal chalice, faceted gems)
  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.30, {
      wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.2,
      scaleX: 1.42, scaleY: 0.42, scaleZ: Math.min(0.95, (L.innerD * 0.40) / (L.innerW * 0.30)),
      seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.14 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    // Sculpted gold coin stacks
    const rCoin = 0.032 * S;
    const coinStackGeo = makeLatheProfile([
      [0, 0], [rCoin, 0], [rCoin, 0.048 * S], [rCoin * 0.92, 0.052 * S], [0, 0.052 * S]
    ], 12);
    for (const [ci, cx, cz] of [[1, -0.24, 0.11], [2, 0.22, 0.10], [3, -0.18, -0.09], [4, 0.25, -0.08]]) {
      const stack = makeMesh(`chest_coin_stack_${ci}`, coinStackGeo, matGold);
      stack.position.set(cx * L.innerW, L.cavityFloorY + 0.16 * S, cz * L.innerD);
      stack.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
      animGroup.add(stack);
    }
    coinStackGeo.dispose();

    // Crossed gold ingots
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.054 * S, 0.006 * S, 1, 2.8, 0.78));
    for (const [ii, ix, iy, iz, ry] of [[1, -0.14 * S, 0.20 * S, 0.02 * S, 0.32], [2, -0.10 * S, 0.23 * S, 0.04 * S, -0.24]]) {
      const ingot = makeMesh(`chest_gold_ingot_${ii}`, ingotGeo, matGold);
      ingot.position.set(ix, L.cavityFloorY + iy, iz);
      ingot.rotation.set(0.08, ry, -0.06);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    // Sculpted royal goblet resting on the hoard
    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.034 * S, 0.010 * S], [0.012 * S, 0.022 * S],
      [0.011 * S, 0.068 * S], [0.018 * S, 0.076 * S], [0.044 * S, 0.115 * S],
      [0.048 * S, 0.145 * S], [0.040 * S, 0.148 * S], [0.034 * S, 0.112 * S], [0, 0.092 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_royal_chalice', chaliceGeo, matGold));
    chalice.position.set(0.16 * S, L.cavityFloorY + 0.21 * S, -0.02 * S);
    chalice.rotation.set(0.35, 0.4, -0.52);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Faceted hoard gemstones
    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    for (const [gi, gx, gy, gz] of [
      [1, -0.15, 0.23, 0.08],
      [2, 0.08, 0.25, 0.06],
      [3, -0.02, 0.26, -0.04],
      [4, 0.14, 0.22, 0.09]
    ]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      g.position.set(gx * S, L.cavityFloorY + gy * S, gz * S);
      g.rotation.set(0.35 * gi, 0.65 * gi, 0.25 * gi);
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  // Articulated hinged vaulted lid (Zeroed Rest Pose on lid_pivot; preview angle in lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow vaulted lid shell (guaranteed zero interior loot clipping)
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted brass straps + top-down arch rivets + rear lid hinge straps
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const lidRearLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.095 * S, 0.020 * S, 0.006 * S, 1, L.smooth));

  for (const [idx, bx] of bandXs.entries()) {
    const bTag = idx + 1;
    const band = makeMesh(`chest_lid_band_${bTag}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_rivet_top_${bTag}`, rivetGeo, matTrim);
    topRivet.position.set(bx, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);

    const rearLeaf = makeMesh(`chest_lid_hinge_leaf_${bTag}`, lidRearLeafGeo, matIron);
    rearLeaf.position.set(bx, 0.048 * S, -0.008 * S);
    lidOffset.add(rearLeaf);
  }
  lidBandGeo.dispose();
  lidRearLeafGeo.dispose();
  rivetGeo.dispose();

  // Lid lower front protective lip + articulated hasp tongue
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, 0.026 * S, 0.024 * S, 0.007 * S, 1, L.smooth));
  const lidLipFront = makeMesh('chest_lid_lip_f', lidLipGeo, matIron);
  lidLipFront.position.set(0, 0.013 * S, L.baseD + 0.006 * S);
  lidOffset.add(lidLipFront);
  lidLipGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.102 * S, 0.024 * S, 0.008 * S, 2, L.smooth));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets (moving top_stack bound to lidOffset)
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.cavityFloorY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.cavityFloorY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical colliders (base + articulated lid)
  addAutoCollider(baseMesh, {
    name: 'col_chest_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_chest_lid',
    type: 'box',
    parentNode: lidOffset,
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