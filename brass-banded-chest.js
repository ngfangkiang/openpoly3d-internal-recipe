// Asset: brass_banded_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Vaulted hollow chest with articulated brass bands & hoard

export const meta = {
  id: 'brass_banded_chest',
  name: 'Brass Banded Chest',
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
  sceneTags: ['dungeon', 'chest', 'brass', 'treasure', 'prop', 'fantasy', 'loot', 'vault'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior velvet cavity for hero relics or loot pickups',
    slot_1: 'Left interior loot slot for coins, potions, or small items',
    slot_2: 'Center interior loot slot for primary treasure item',
    slot_3: 'Right interior loot slot for scrolls, gems, or keys',
    top_stack: 'Top crown of vaulted lid for stacking lanterns, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'aged_walnut', 'royal_obsidian']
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
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Burnished Brass Coffer',
      values: { colorway: 'burnished_brass', chestWidth: 0.96, bandCount: 3, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Strongbox',
      values: { colorway: 'aged_walnut', chestWidth: 0.72, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Treasury Vault',
      values: { colorway: 'burnished_brass', chestWidth: 1.24, bandCount: 4, hasTreasureHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Obsidian Chest',
      values: { colorway: 'royal_obsidian', chestWidth: 1.00, bandCount: 3, hasTreasureHoard: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Footlocker',
      values: { colorway: 'aged_walnut', chestWidth: 1.12, bandCount: 4, hasTreasureHoard: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ornate_brass_key',
    'velvet_coin_satchel',
    'iron_wall_sconce',
    'reinforced_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_brass', 'aged_walnut', 'royal_obsidian'], 'burnished_brass');
  const chestWidth = clamp(options.chestWidth, 0.72, 1.24, 0.96);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, chestWidth, bandCount, hasTreasureHoard, openAmount, nightMode, scale: scaleVal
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
    burnished_brass: { wood: '#8E5A32', darkWood: '#613B1E', brass: '#D8A648', iron: '#3A424D', velvet: '#8F2436', gold: '#F4BE3C', gem: '#FF3B6B' },
    aged_walnut:     { wood: '#6A4428', darkWood: '#472C18', brass: '#C49546', iron: '#323840', velvet: '#2E5E4E', gold: '#E8B238', gem: '#FF9E2C' },
    royal_obsidian:  { wood: '#3A3E48', darkWood: '#252830', brass: '#E2B658', iron: '#2A2F38', velvet: '#4A266A', gold: '#F7C948', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_brass;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.56 * S;
  const footH = 0.040 * S;
  const wallThick = 0.052 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.145 * S;
  const archH = 0.125 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const bandW = 0.062 * S;
  const rRivet = 0.0105 * S;
  const rHandle = 0.052 * S;
  const rHinge = 0.016 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, bandW, rRivet, rHandle, rHinge,
    bandCount, hasTreasureHoard
  });

  const weatherMode = roleProfile.weatheringPreset || 'subtle';
  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: weatherMode
  });
  const matDarkWood = makeMat('mat_chest_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: weatherMode
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92, weathering: weatherMode
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: weatherMode
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.10, metalness: 0.16,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_dark_wood) matByName.mat_chest_dark_wood.color.set(p.darkWood);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_chest_gem, p.gem, 0.22);
      setNightEmissive(matByName.mat_chest_gem, p.gem, 1.40);
    }
  });

  // Base hollow wooden chest body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower molded wood plinth skirt (stepped proud for zero coplanar Z-fighting)
  const plinthGeo = makeRoundedBox(L.baseW + 0.022 * S, 0.044 * S, L.baseD + 0.022 * S, 0.010 * S, 2, 2.4);
  const plinthMesh = markNamedPart(makeMesh('chest_base_plinth', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Upper brass rim collar around cavity lip
  const rimH = 0.024 * S;
  const rimT = 0.018 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, rimH, rimT, 0.005 * S, 1, 2.8));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimT, rimH, L.baseD - 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const rFB = makeMesh(`chest_rim_${tag}`, rimFBGeo, matBrass);
    rFB.position.set(0, L.lidHingeY - rimH * 0.55, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(rFB);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rLR = makeMesh(`chest_rim_${tag}`, rimLRGeo, matBrass);
    rLR.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.lidHingeY - rimH * 0.55, 0);
    animGroup.add(rLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Forged iron corner feet, brass corner brackets & corner rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.012 * S, 2, 2.8, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${sTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}`, cornerPostGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ri, ry] of [[1, 0.24], [2, 0.78]]) {
        const rivZ = makeMesh(`chest_corner_rivet_z_${sTag}_${ri}`, rivetGeo, matBrass);
        rivZ.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivZ);

        const rivX = makeMesh(`chest_corner_rivet_x_${sTag}_${ri}`, rivetGeo, matBrass);
        rivX.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 - 0.012 * S));
        animGroup.add(rivX);
      }
    }
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Compute symmetric X positions for brass bands
  const bandXs = [];
  if (L.bandCount === 2) {
    bandXs.push(-L.baseW * 0.30, L.baseW * 0.30);
  } else if (L.bandCount === 3) {
    bandXs.push(-L.baseW * 0.33, 0, L.baseW * 0.33);
  } else {
    bandXs.push(-L.baseW * 0.36, -L.baseW * 0.145, L.baseW * 0.145, L.baseW * 0.36);
  }

  // Vertical brass bands on base front & back walls + rivets
  const baseBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandW, L.baseH - 0.012 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const isCenter = Math.abs(bx) < 0.005 * S;

    // Rear wall always receives full-height band for back_34 richness
    const bandBack = makeMesh(`chest_base_band_b_${i + 1}`, baseBandGeo, matBrass);
    bandBack.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.007 * S);
    animGroup.add(bandBack);

    for (const [ri, ry] of [[1, 0.22], [2, 0.54], [3, 0.84]]) {
      const rBack = makeMesh(`chest_band_rivet_b_${i + 1}_${ri}`, rivetGeo, matBrass);
      rBack.position.set(bx, L.footH + L.baseH * ry, -L.baseD * 0.5 - 0.016 * S);
      animGroup.add(rBack);
    }

    // Front wall skips center x=0 band so lock escutcheon & front crest decal stay unobstructed
    if (!isCenter) {
      const bandFront = makeMesh(`chest_base_band_f_${i + 1}`, baseBandGeo, matBrass);
      bandFront.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.007 * S);
      animGroup.add(bandFront);

      for (const [ri, ry] of [[1, 0.22], [2, 0.54], [3, 0.84]]) {
        const rFront = makeMesh(`chest_band_rivet_f_${i + 1}_${ri}`, rivetGeo, matBrass);
        rFront.position.set(bx, L.footH + L.baseH * ry, L.baseD * 0.5 + 0.016 * S);
        animGroup.add(rFront);
      }
    }
  }
  baseBandGeo.dispose();

  // Side carry handle escutcheons, staples & forged iron drop rings
  const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.048 * S], [0.075 * S, 0.048 * S], [0.095 * S, 0], [0.075 * S, -0.048 * S], [-0.075 * S, -0.048 * S], [-0.095 * S, 0]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.0115 * S, 8, 16);

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const plate = makeMesh(`chest_handle_plate_${tag}`, sidePlateGeo, matBrass);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(plate);

    const staple = makeMesh(`chest_handle_staple_${tag}`, stapleGeo, matIron);
    staple.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * 0.58, 0);
    animGroup.add(staple);

    const ring = markNamedPart(makeMesh(`chest_handle_${tag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(ring);
  }
  sidePlateGeo.dispose();
  stapleGeo.dispose();
  handleRingGeo.dispose();

  // Front shield lock escutcheon, keyhole, bezel & glowing lock gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.074 * S, 0.056 * S], [0.074 * S, 0.056 * S], [0.060 * S, -0.058 * S], [0, -0.094 * S], [-0.060 * S, -0.058 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.106 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const gemBezelGeo = new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 14);
  const gemBezel = makeMesh('chest_lock_bezel', gemBezelGeo, matIron);
  gemBezel.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(gemBezel);
  gemBezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Front heraldic treasury plaque decal on unobstructed lower center wood
  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382412';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#8E5A32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F4BE3C';
    for (const [cx, cy] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F4BE3C';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL VAULT', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.165 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior plush velvet lining (always present inside hollow cavity)
  const innerW = L.baseW - L.wallThick * 2 - 0.016 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.016 * S;
  const velvetGeo = makeRoundedBox(innerW, 0.026 * S, innerD, 0.008 * S, 2, 2.2);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.013 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Optional interior treasure hoard (fits cleanly under hollow vaulted lid)
  if (L.hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(Math.min(innerW * 0.30, innerD * 0.44), {
      wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.2,
      scaleX: (innerW * 0.44) / Math.min(innerW * 0.30, innerD * 0.44),
      scaleY: 0.42,
      scaleZ: (innerD * 0.42) / Math.min(innerW * 0.30, innerD * 0.44),
      seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.095 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.052 * S, 0.006 * S, 1, 2.8, 0.84));
    const ingotSpecs = [
      [-innerW * 0.24, 0.02, 0.04, 0.22],
      [-innerW * 0.19, 0.052, 0.01, -0.14],
      [innerW * 0.22, 0.025, -0.05, 0.45]
    ];
    for (let idx = 0; idx < ingotSpecs.length; idx++) {
      const [ix, iy, iz, iry] = ingotSpecs[idx];
      const ingot = makeMesh(`chest_gold_ingot_${idx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, L.cavityFloorY + 0.14 * S + iy * S, iz * S);
      ingot.rotation.set((rand() - 0.5) * 0.08, iry, (rand() - 0.5) * 0.10);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.034 * S, 0.012 * S],
      [0.012 * S, 0.024 * S],
      [0.011 * S, 0.068 * S],
      [0.022 * S, 0.076 * S],
      [0.044 * S, 0.125 * S],
      [0.040 * S, 0.134 * S],
      [0.032 * S, 0.122 * S],
      [0.012 * S, 0.082 * S],
      [0, 0.082 * S]
    ], 14);
    const goblet = markNamedPart(makeMesh('chest_hoard_goblet', gobletGeo, matGold));
    goblet.position.set(innerW * 0.18, L.cavityFloorY + 0.135 * S, 0.055 * S);
    goblet.rotation.set(0.32, 0.4, -0.45);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const gemCoords = [
      [-innerW * 0.26, 0.045, -0.06],
      [-innerW * 0.06, 0.072, 0.065],
      [innerW * 0.08, 0.078, -0.03],
      [innerW * 0.26, 0.052, 0.04]
    ];
    for (let gi = 0; gi < gemCoords.length; gi++) {
      const [gx, gy, gz] = gemCoords[gi];
      const gMesh = makeMesh(`chest_hoard_gem_${gi + 1}`, hoardGemGeo, matGem, false);
      gMesh.position.set(gx, L.cavityFloorY + 0.155 * S + gy * S, gz * S);
      gMesh.rotation.set(0.35 * (gi + 1), 0.72 * (gi + 1), 0.22 * (gi + 1));
      animGroup.add(gMesh);
    }
    hoardGemGeo.dispose();
  }

  // Rear forged hinge knuckles & lower strap leaves on back wall
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.092 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const hingeXs = [-L.baseW * 0.28, L.baseW * 0.28];

  for (let hi = 0; hi < hingeXs.length; hi++) {
    const hx = hingeXs[hi];
    const hTag = hi === 0 ? 'r' : 'l';
    const barrel = makeMesh(`chest_hinge_barrel_${hTag}`, hingeBarrelGeo, matIron);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);

    const lowLeaf = makeMesh(`chest_hinge_lower_${hTag}`, hingeLeafGeo, matIron);
    lowLeaf.position.set(hx, L.lidHingeY - 0.044 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(lowLeaf);
  }
  hingeBarrelGeo.dispose();

  // Articulated vaulted hollow lid (Zeroed Rest Pose on lid_pivot)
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
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Upper rear hinge leaves moving with lid
  for (let hi = 0; hi < hingeXs.length; hi++) {
    const hx = hingeXs[hi];
    const hTag = hi === 0 ? 'r' : 'l';
    const upLeaf = makeMesh(`chest_hinge_upper_${hTag}`, hingeLeafGeo, matIron);
    upLeaf.position.set(hx, 0.044 * S, -0.012 * S);
    lidOffset.add(upLeaf);
  }
  hingeLeafGeo.dispose();

  // Hollow vaulted brass lid bands + top-down arch rivets
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.bandW + 0.006 * S, L.bandW + 0.010 * S,
    L.lidH + 0.014 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const lBand = makeMesh(`chest_lid_band_${i + 1}`, lidBandGeo, matBrass);
    lBand.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(lBand);

    for (const [ri, rzOff, ryOff] of [[1, -0.20, 0.055], [2, 0, 0.132], [3, 0.20, 0.055]]) {
      const aRiv = makeMesh(`chest_lid_rivet_${i + 1}_${ri}`, rivetGeo, matBrass);
      aRiv.position.set(bx, L.lidH + ryOff * S, L.baseD * 0.5 + rzOff * S);
      lidOffset.add(aRiv);
    }
  }
  lidBandGeo.dispose();

  // Lid end-cap brass trim bands on ±X gables
  const lidEndBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.036 * S, 0.040 * S,
    L.lidH + 0.012 * S, L.baseD + 0.020 * S, L.baseD + 0.024 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const endBand = makeMesh(`chest_lid_end_band_${tag}`, lidEndBandGeo, matBrass);
    endBand.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(endBand);
  }
  lidEndBandGeo.dispose();

  // Front brass hasp clasp moving with lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.024 * S, 0.008 * S, 2, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspRivet = makeMesh('chest_hasp_rivet', rivetGeo, matIron);
  haspRivet.position.set(0, 0.016 * S, L.baseD + 0.028 * S);
  lidOffset.add(haspRivet);
  rivetGeo.dispose();

  // Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  for (const [idx, sx] of [[1, -0.22], [2, 0], [3, 0.22]]) {
    addSocket(`slot_${idx}`, animGroup, [sx * L.baseW, L.cavityFloorY + 0.045 * S, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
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