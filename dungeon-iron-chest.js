// Asset: dungeon_iron_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'dungeon_iron_chest',
  name: 'Dungeon Iron Chest',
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
  sceneTags: ['dungeon', 'iron', 'chest', 'strongbox', 'treasure', 'medieval', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow iron chest cavity for hero loot drops or glowing relics',
    slot_1: 'Left interior cavity slot for secondary dungeon pickups',
    slot_2: 'Right interior cavity slot for secondary dungeon pickups',
    top_stack: 'Top crown of the vaulted iron lid for stacking candles, keys, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'crypt_obsidian', 'gilded_armory']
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
      max: 1.24,
      step: 0.04
    },
    bandCount: {
      type: 'number',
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
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Chest',
      values: { colorway: 'forged_iron', accentColor: '', chestWidth: 0.94, bandCount: 3, hasTreasureHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Strongbox',
      values: { colorway: 'crypt_obsidian', accentColor: '', chestWidth: 0.72, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Armory Coffer',
      values: { colorway: 'gilded_armory', accentColor: '', chestWidth: 1.24, bandCount: 4, hasTreasureHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Runic Vault Chest',
      values: { colorway: 'crypt_obsidian', accentColor: '#00E5FF', chestWidth: 0.98, bandCount: 3, hasTreasureHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'gilded_armory', accentColor: '#FF9E2C', chestWidth: 1.12, bandCount: 4, hasTreasureHoard: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'wall_mounted_torch',
    'iron_bound_barrel',
    'stone_dungeon_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'crypt_obsidian', 'gilded_armory'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.24, 0.94);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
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
    forged_iron:    { hull: '#3A414A', trim: '#6B7685', brass: '#C89B4B', wood: '#5A402A', velvet: '#7C2332', gold: '#F0B73B', gem: '#FF9E2C' },
    crypt_obsidian: { hull: '#262B33', trim: '#535E6E', brass: '#8E99A8', wood: '#3E322B', velvet: '#3A2858', gold: '#D8A94B', gem: '#00E5FF' },
    gilded_armory:  { hull: '#383C44', trim: '#D4A24C', brass: '#E6B84C', wood: '#6E4726', velvet: '#8C2530', gold: '#FFCA3A', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const gemHex = resolveHex(accentColor, pal.gem);

  const baseW = chestWidth;
  const baseH = 0.40;
  const baseD = 0.58;
  const footH = 0.042;
  const wallT = 0.056;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.14;
  const archH = 0.135;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012;
  const rHandle = 0.056;
  const rHingePin = 0.016;
  const L = strictLayout({
    baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHandle, rHingePin, bandCount
  });

  const matHull = makeMat('mat_iron_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_iron_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_iron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_iron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_iron_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_iron_gold', 'secondary_trim', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_iron_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_iron_hull) matByName.mat_iron_hull.color.set(p.hull);
    if (matByName.mat_iron_trim) matByName.mat_iron_trim.color.set(p.trim);
    if (matByName.mat_iron_brass) matByName.mat_iron_brass.color.set(p.brass);
    if (matByName.mat_iron_wood) matByName.mat_iron_wood.color.set(p.wood);
    if (matByName.mat_iron_velvet) matByName.mat_iron_velvet.color.set(p.velvet);
    if (matByName.mat_iron_gold) matByName.mat_iron_gold.color.set(p.gold);
    if (matByName.mat_iron_gem) {
      matByName.mat_iron_gem.color.set(gHex);
      setDayEmissive(matByName.mat_iron_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_iron_gem, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Iron Base & Stepped Trim Collars
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.015, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024, 0.044, L.baseD + 0.024, 0.010, 2, 2.5));
  const lowerRim = makeMesh('chest_lower_rim', lowerRimGeo, matTrim);
  lowerRim.position.set(0, L.footH + 0.026, 0);
  animGroup.add(lowerRim);
  lowerRimGeo.dispose();

  const upperRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022, 0.036, L.baseD + 0.022, 0.009, 2, 2.5));
  const upperRim = makeMesh('chest_upper_rim', upperRimGeo, matTrim);
  upperRim.position.set(0, L.footH + L.baseH - 0.020, 0);
  animGroup.add(upperRim);
  upperRimGeo.dispose();

  // Oak side reinforcement inlays (proud of hull by 0.008m, inset inside corner posts)
  const sideInlayGeo = makeRoundedBox(0.018, L.baseH * 0.58, L.baseD * 0.62, 0.006, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sideInlay = makeMesh(`chest_side_oak_${sx > 0 ? 'l' : 'r'}`, sideInlayGeo, matWood);
    sideInlay.position.set(sx * (L.baseW * 0.5 + 0.002), L.footH + L.baseH * 0.50, 0);
    animGroup.add(sideInlay);
  }
  sideInlayGeo.dispose();

  // Velvet interior floor pad
  const velvetGeo = makeRoundedBox(L.baseW - L.wallT * 2 - 0.014, 0.028, L.baseD - L.wallT * 2 - 0.014, 0.008, 1, 2.2);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.014, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // 2. Corner Feet, Armored Brackets, Side Handles & Domed Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH + 0.008, 0.115, 0.014, 2, 2.6, 0.86));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, L.baseH + 0.010, 0.062, 0.011, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.095, 0.110, 0.008, 1, 2.5));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.013, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matHull);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.012), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012));
      animGroup.add(post);

      for (const [rIdx, ryFrac] of [[1, 0.24], [2, 0.78]]) {
        const rivetF = makeMesh(`chest_rivet_${tag}_z_${rIdx}`, rivetGeo, matBrass);
        rivetF.position.set(sx * (L.baseW * 0.5 - 0.012), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.020));
        animGroup.add(rivetF);

        const rivetS = makeMesh(`chest_rivet_${tag}_x_${rIdx}`, rivetGeo, matBrass);
        rivetS.position.set(sx * (L.baseW * 0.5 + 0.020), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 - 0.012));
        animGroup.add(rivetS);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const handleMount = makeMesh(`chest_handle_mount_${sideTag}`, handleMountGeo, matTrim);
    handleMount.position.set(sx * (L.baseW * 0.5 + 0.010), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handleMount);

    const handleRing = markNamedPart(makeMesh(`chest_handle_${sideTag}`, handleRingGeo, matBrass));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.14;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.024), L.footH + L.baseH * 0.49, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); handleMountGeo.dispose(); handleRingGeo.dispose();

  // Compute band X positions (2..4 bands evenly spaced across width)
  const bandXs = [];
  const bandSpan = L.baseW * 0.64;
  for (let i = 0; i < L.bandCount; i++) {
    const t = L.bandCount === 1 ? 0.5 : i / (L.bandCount - 1);
    bandXs.push(-bandSpan * 0.5 + t * bandSpan);
  }

  // Front & back vertical iron straps + rear hinge barrels (back-3/4 detail)
  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH - 0.044, 0.020, 0.007, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.072, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);

  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const skipFrontCenter = Math.abs(bx) < 0.11;
    if (!skipFrontCenter) {
      const strapF = makeMesh(`chest_base_strap_f_${i + 1}`, baseStrapGeo, matTrim);
      strapF.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.006);
      animGroup.add(strapF);
    }
    const strapB = makeMesh(`chest_base_strap_b_${i + 1}`, baseStrapGeo, matTrim);
    strapB.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.006);
    animGroup.add(strapB);

    const hingeBarrel = makeMesh(`chest_rear_hinge_${i + 1}`, hingeBarrelGeo, matBrass);
    hingeBarrel.position.set(bx, L.lidHingeY - 0.004, -L.baseD * 0.5 - 0.014);
    animGroup.add(hingeBarrel);
  }
  baseStrapGeo.dispose(); hingeBarrelGeo.dispose();

  // 3. Front Lock Escutcheon, Heavy Padlock, Glowing Rune Gem & Forged Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082, 0.062], [0.082, 0.062], [0.068, -0.055], [0, -0.105], [-0.068, -0.055]],
    0.024, 0.007, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.056, L.baseD * 0.5 + 0.010);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.092, 0.036, 0.012, 2, 2.5));
  const padlock = markNamedPart(makeMesh('chest_padlock', padlockGeo, matBrass));
  padlock.position.set(0, L.lidHingeY - 0.118, L.baseD * 0.5 + 0.030);
  animGroup.add(padlock);
  padlockGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.026, 0.008, 8, 12, Math.PI);
  const shackle = makeMesh('chest_padlock_shackle', shackleGeo, matTrim);
  shackle.position.set(0, L.lidHingeY - 0.070, L.baseD * 0.5 + 0.028);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.116, L.baseD * 0.5 + 0.048);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_iron_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#7A8696';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT IX', w * 0.5, h * 0.52, w - 68);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('chest_front_plaque', baseMesh, matCrestDecal, [0.22, 0.072], {
    face: '+z',
    offsetUV: [0, -0.105],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Optional Interior Treasure Hoard (Seated Strictly Inside Hollow Cavity)
  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.25, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.32, scaleY: 0.42, scaleZ: 0.78, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.115, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.052, 0.006, 1, 2.8, 0.80));
    const ingotCoords = [
      [-0.14, 0.165, -0.05, 0.14],
      [-0.08, 0.165, 0.04, -0.22],
      [-0.11, 0.200, -0.01, 0.08]
    ];
    for (let i = 0; i < ingotCoords.length; i++) {
      const [ix, iy, iz, ry] = ingotCoords[i];
      const ingot = makeMesh(`chest_gold_ingot_${i + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, L.cavityFloorY + iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0.0, 0.0], [0.036, 0.0], [0.034, 0.012], [0.012, 0.024],
      [0.011, 0.064], [0.038, 0.090], [0.044, 0.138], [0.034, 0.140],
      [0.024, 0.095], [0.0, 0.088]
    ], 14);
    const goblet = markNamedPart(makeMesh('chest_hoard_goblet', gobletGeo, matBrass));
    goblet.position.set(0.16, L.cavityFloorY + 0.155, -0.03);
    goblet.rotation.set(0.18, 0.4, -0.26);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const gemCoords = [
      [0.02, 0.215, 0.04],
      [0.11, 0.190, 0.08],
      [-0.19, 0.180, 0.06]
    ];
    for (let i = 0; i < gemCoords.length; i++) {
      const [gx, gy, gz] = gemCoords[i];
      const gem = makeMesh(`chest_hoard_gem_${i + 1}`, hoardGemGeo, matGem, false);
      gem.position.set(gx, L.cavityFloorY + gy, gz);
      gem.rotation.set(0.35 * (i + 1), 0.75 * (i + 1), 0.2 * (i + 1));
      animGroup.add(gem);
    }
    hoardGemGeo.dispose();
  }

  // 5. Hinged Hollow Vaulted Iron Lid (Zeroed Rest Pose via lid_open_offset)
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
    hollow: true, wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.03, 0.028, 0.048, 0.008, 1, 2.6));
  const ridgeMesh = makeMesh('chest_lid_ridge', ridgeGeo, matTrim);
  ridgeMesh.position.set(0, L.lidH + L.archH - 0.004, L.baseD * 0.5);
  lidOffset.add(ridgeMesh);
  ridgeGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068, 0.072, L.lidH + 0.016, L.baseD + 0.026, L.baseD + 0.030, L.archH + 0.016,
    { hollow: true, wallThickness: 0.026 }
  ));
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const band = makeMesh(`chest_lid_band_${i + 1}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const crownRivet = makeMesh(`chest_lid_rivet_top_${i + 1}`, rivetGeo, matBrass);
    crownRivet.position.set(bx, L.lidH + L.archH + 0.014, L.baseD * 0.5);
    lidOffset.add(crownRivet);

    const frontRivet = makeMesh(`chest_lid_rivet_f_${i + 1}`, rivetGeo, matBrass);
    frontRivet.position.set(bx, L.lidH * 0.55, L.baseD + 0.020);
    lidOffset.add(frontRivet);

    const backRivet = makeMesh(`chest_lid_rivet_b_${i + 1}`, rivetGeo, matBrass);
    backRivet.position.set(bx, L.lidH * 0.55, -0.020);
    lidOffset.add(backRivet);
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.105, 0.026, 0.009, 2, 2.6));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.010, L.baseD + 0.018);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.cavityFloorY + 0.12, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.cavityFloorY + 0.12, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.014, L.baseD * 0.5], [0, 0, 0], {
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