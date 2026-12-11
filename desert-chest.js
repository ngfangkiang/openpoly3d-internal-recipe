// Asset: desert_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'desert_chest',
  name: 'Desert Relic Chest',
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
  sceneTags: ['desert', 'chest', 'treasure', 'relic', 'oasis', 'sandstone', 'loot', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for relic pickups or glowing loot VFX',
    slot_1: 'Left interior tray slot for small desert potions or coin pouches',
    slot_2: 'Right interior tray slot for scrolls, keys, or gemstones',
    top_stack: 'Top crown of closed vaulted lid for stacking lanterns, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oasis_cedar',
      options: ['oasis_cedar', 'pharaoh_sandstone', 'midnight_caravan']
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
      label: 'Oasis Cedar Chest',
      values: { colorway: 'oasis_cedar', accentColor: '', chestWidth: 0.94, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sandstone Coffer',
      values: { colorway: 'pharaoh_sandstone', accentColor: '', chestWidth: 0.72, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Caravan Vault',
      values: { colorway: 'midnight_caravan', accentColor: '', chestWidth: 1.20, hasTreasureHoard: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Oasis Reliquary',
      values: { colorway: 'midnight_caravan', accentColor: '#00E5FF', chestWidth: 0.98, hasTreasureHoard: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Tomb Chest',
      values: { colorway: 'pharaoh_sandstone', accentColor: '#FF9E2C', chestWidth: 1.10, hasTreasureHoard: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desert_scarab_key',
    'desert_oil_lantern',
    'oasis_amphora_jar',
    'sandstone_caravan_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oasis_cedar', 'pharaoh_sandstone', 'midnight_caravan'], 'oasis_cedar');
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
    oasis_cedar:       { wood: '#A46F43', stone: '#DFC391', leather: '#5E3820', velvet: '#9E2B38', brass: '#D9A441', bronze: '#4F3E30', gold: '#F4BE3C', gem: '#00D8D6' },
    pharaoh_sandstone: { wood: '#C49A62', stone: '#E6D0A3', leather: '#6D4628', velvet: '#1F5C8C', brass: '#E8B84B', bronze: '#5A4A36', gold: '#FFCA3A', gem: '#FF9E2C' },
    midnight_caravan:  { wood: '#5B3F2E', stone: '#8E7F6B', leather: '#3C271C', velvet: '#5C2C6E', brass: '#C9973E', bronze: '#2E3440', gold: '#E5B23E', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.oasis_cedar;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.042 * S;
  const wallThick = 0.056 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityBottomY = footH + baseH * 0.26;
  const strapX = baseW * 0.28;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, lidH, archH,
    lidHingeY, lidHingeZ, cavityBottomY, strapX
  });

  const matWood = makeMat('mat_desert_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStone = makeMat('mat_desert_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_desert_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_desert_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_desert_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_desert_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGold = makeMat('mat_desert_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_desert_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oasis_cedar;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_desert_wood) matByName.mat_desert_wood.color.set(p.wood);
    if (matByName.mat_desert_stone) matByName.mat_desert_stone.color.set(p.stone);
    if (matByName.mat_desert_leather) matByName.mat_desert_leather.color.set(p.leather);
    if (matByName.mat_desert_velvet) matByName.mat_desert_velvet.color.set(p.velvet);
    if (matByName.mat_desert_brass) matByName.mat_desert_brass.color.set(p.brass);
    if (matByName.mat_desert_bronze) matByName.mat_desert_bronze.color.set(p.bronze);
    if (matByName.mat_desert_gold) matByName.mat_desert_gold.color.set(p.gold);
    if (matByName.mat_desert_gem) {
      matByName.mat_desert_gem.color.set(gHex);
      setDayEmissive(matByName.mat_desert_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_desert_gem, gHex, 1.45);
    }
  });

  // Hollow chest body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.74, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior velvet lining
  const velvetGeo = makeRoundedBox(L.baseW - L.wallThick * 2.16, 0.024 * S, L.baseD - L.wallThick * 2.16, 0.008 * S, 1, 2.4);
  const velvetMesh = makeMesh('chest_velvet_lining', velvetGeo, matVelvet);
  velvetMesh.position.set(0, L.cavityBottomY + 0.014 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Sandstone plinth feet, brass corner brackets, and chunky rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.124 * S, L.footH + 0.010 * S, 0.124 * S, 0.014 * S, 1, 2.6, 0.90));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.010 * S, 0.058 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matStone);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const corner = makeMesh(`chest_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      for (const [rIdx, yFrac] of [[1, 0.20], [2, 0.80]]) {
        const rivet = makeMesh(`chest_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * yFrac, sz * (L.baseD * 0.5 + 0.011 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  // Front and back lower sandstone apron trim
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.23 * S, 0.044 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  for (const [aTag, sz] of [['f', 1], ['b', -1]]) {
    const apron = makeMesh(`chest_apron_${aTag}`, apronGeo, matStone);
    apron.position.set(0, L.footH + 0.028 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(apron);
  }
  apronGeo.dispose();

  // Exterior caravan leather vertical straps (front & back, preserving hollow interior)
  const strapGeo = makeRoundedBox(0.068 * S, L.baseH - 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.4);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.042 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const strap = makeMesh(`chest_strap_${sTag}`, strapGeo, matLeather);
      strap.position.set(sx * L.strapX, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.003 * S));
      animGroup.add(strap);

      const buckle = makeMesh(`chest_buckle_${sTag}`, buckleGeo, matBrass);
      buckle.position.set(sx * L.strapX, L.footH + L.baseH * 0.34, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(buckle);
    }
  }
  strapGeo.dispose();
  buckleGeo.dispose();

  // Side sculpted bronze backplates + heavy carry rings
  const handlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.048 * S], [0.055 * S, 0.048 * S], [0.072 * S, 0], [0.055 * S, -0.048 * S], [-0.055 * S, -0.048 * S], [-0.072 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const handleRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`chest_handle_plate_${hTag}`, handlePlateGeo, matBronze);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`chest_handle_${hTag}`, handleRingGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  // Rear forged barrel hinges (back_34 detail)
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.076 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.075 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`chest_hinge_barrel_${hTag}`, hingeBarrelGeo, matBronze);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * L.strapX, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`chest_hinge_leaf_${hTag}`, hingeLeafGeo, matBronze);
    leaf.position.set(sx * L.strapX, L.lidHingeY - 0.044 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // Front ornate desert arch lockplate & glowing oasis crystal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.078 * S, 0.052 * S], [0, 0.076 * S], [0.078 * S, 0.052 * S],
      [0.068 * S, -0.056 * S], [0, -0.098 * S], [-0.068 * S, -0.056 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.055 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Desert sunburst decals (front lower panel & back center panel)
  const matMotifDecal = makeCanvasDecal('mat_desert_sunburst_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#4A2E1A',
      primaryColor: '#E6B84C',
      accentColor: '#2EC4B6'
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('chest_front_motif', baseMesh, matMotifDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('chest_back_motif', baseMesh, matMotifDecal, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior treasure hoard (structure knob)
  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.32, scaleY: 0.40, scaleZ: 0.76, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityBottomY + 0.135 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.15, 0.04, 0.06], [2, 0.14, 0.05, -0.04], [3, -0.02, 0.065, 0.03]]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, gemGeo, matGem, false);
      g.position.set(gx * S, L.cavityBottomY + 0.175 * S + gy * S, gz * S);
      g.rotation.set(0.35 * gi, 0.75 * gi, 0.25 * gi);
      animGroup.add(g);
    }
    gemGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.030 * S, 0.012 * S], [0.012 * S, 0.022 * S],
      [0.010 * S, 0.058 * S], [0.038 * S, 0.072 * S], [0.042 * S, 0.108 * S],
      [0.034 * S, 0.108 * S], [0.028 * S, 0.076 * S], [0, 0.070 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_relic_goblet', chaliceGeo, matGold));
    chalice.position.set(0.11 * S, L.cavityBottomY + 0.175 * S, 0.05 * S);
    chalice.rotation.set(0.24, 0.4, -0.32);
    animGroup.add(chalice);
    chaliceGeo.dispose();
  }

  // Zeroed rear hinge pivot + offset sink for preview openAmount
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  // Hollow vaulted lid shell
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted brass bands & stepped end rims
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const endRimGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.050 * S, 0.054 * S, L.lidH + 0.012 * S, L.baseD + 0.018 * S, L.baseD + 0.022 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));

  for (const [bIdx, bx] of [[1, -L.strapX], [2, L.strapX]]) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_rivet_${bIdx}`, rivetGeo, matBronze);
    topRivet.position.set(bx, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);
  }
  for (const [rTag, rx] of [['l', L.baseW * 0.5 - 0.020 * S], ['r', -(L.baseW * 0.5 - 0.020 * S)]]) {
    const rim = makeMesh(`chest_lid_rim_${rTag}`, endRimGeo, matBronze);
    rim.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rim);
  }
  bandGeo.dispose();
  endRimGeo.dispose();
  rivetGeo.dispose();

  // Sculpted sandstone crown ridge along lid apex (top_down focal detail)
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.028 * S, 0.076 * S, 0.008 * S, 1, 2.5, 0.88));
  const crestMesh = markNamedPart(makeMesh('chest_lid_crest', crestGeo, matStone));
  crestMesh.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crestMesh);
  crestGeo.dispose();

  // Hinged front hasp & oasis stud
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.102 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const haspStud = makeMesh('chest_hasp_gem', haspStudGeo, matGem, false);
  haspStud.position.set(0, 0.012 * S, L.baseD + 0.028 * S);
  lidOffset.add(haspStud);
  haspStudGeo.dispose();

  // Standard interactive sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityBottomY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.cavityBottomY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.cavityBottomY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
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