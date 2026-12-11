// Asset: isometric_loot_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'isometric_loot_chest',
  name: 'Isometric Loot Chest',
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
  sceneTags: ['isometric', 'dungeon', 'chest', 'loot', 'treasure', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow velvet-lined cavity for hero loot drops or glowing VFX',
    slot_1: 'Left interior hoard slot for secondary pickup or relic',
    slot_2: 'Right interior hoard slot for secondary pickup or relic',
    top_stack: 'Top crown of lid for stacking small props, candles, or quest icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'arcane_iron', 'gilded_relic']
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
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasLootHoard: {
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
      label: 'Royal Oak Loot Chest',
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.94, bandCount: 2, hasLootHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'arcane_iron', accentColor: '', chestWidth: 0.76, bandCount: 2, hasLootHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Tri-Band Hoard',
      values: { colorway: 'gilded_relic', accentColor: '', chestWidth: 1.18, bandCount: 3, hasLootHoard: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Night Vault',
      values: { colorway: 'arcane_iron', accentColor: '#00E5FF', chestWidth: 1.00, bandCount: 3, hasLootHoard: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Reliquary',
      values: { colorway: 'gilded_relic', accentColor: '#FF9E2C', chestWidth: 1.12, bandCount: 3, hasLootHoard: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'isometric_gold_key',
    'stacked_coin_pouch',
    'dungeon_floor_brazier',
    'banded_supply_crate'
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
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'arcane_iron', 'gilded_relic'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.76, 1.18, 0.94);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasLootHoard = options.hasLootHoard !== undefined ? Boolean(options.hasLootHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, bandCount, hasLootHoard, openAmount, nightMode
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
    royal_oak:    { wood: '#9C6B3F', woodDark: '#6E4726', trim: '#D4A24C', iron: '#3A414A', velvet: '#8E2434', gold: '#F2B83B', gem: '#FF3B6B' },
    arcane_iron:  { wood: '#57463B', woodDark: '#3C312B', trim: '#9AA8B8', iron: '#2B313B', velvet: '#2C3E6B', gold: '#E0B14A', gem: '#00E5FF' },
    gilded_relic: { wood: '#7A4628', woodDark: '#522D18', trim: '#E6B84C', iron: '#46382E', velvet: '#286446', gold: '#FFCA3A', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.58 * S;
  const wallT = 0.056 * S;
  const cavityDepth = baseH * 0.74;
  const footH = 0.044 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + (baseH - cavityDepth);
  const cornerPostW = 0.058 * S;
  const rRivet = 0.012 * S;
  const rHandle = 0.056 * S;
  const rHinge = 0.022 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, cavityDepth, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, cornerPostW, rRivet, rHandle, rHinge, smoothVal,
    bandCount, hasLootHoard
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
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
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const innerW = L.baseW - L.wallT * 2 - 0.014 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.014 * S;
  const velvetGeo = makeRoundedBox(innerW, 0.022 * S, innerD, 0.008 * S, 1, L.smoothVal);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.014 * S, 2, L.smoothVal, 0.86));
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.016 * S, 0.128 * S, 0.006 * S, 1, L.smoothVal));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerPostW, L.baseH + 0.018 * S, L.cornerPostW, 0.012 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.058 * S);
      const fz = sz * (L.baseD * 0.5 - 0.058 * S);

      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, (L.footH + 0.008 * S) * 0.5, fz);
      animGroup.add(foot);

      const collar = makeMesh(`chest_foot_collar_${tag}`, footCollarGeo, matTrim);
      collar.position.set(fx, L.footH - 0.004 * S, fz);
      animGroup.add(collar);

      const px = sx * (L.baseW * 0.5 - 0.016 * S);
      const pz = sz * (L.baseD * 0.5 - 0.016 * S);
      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matTrim);
      post.position.set(px, L.footH + L.baseH * 0.5, pz);
      animGroup.add(post);

      for (const [rIdx, ry] of [0.22, 0.80].entries()) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${rIdx + 1}`, rivetGeo, matIron);
        rivet.position.set(px, L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();
  cornerPostGeo.dispose();

  const fbRailW = L.baseW - L.cornerPostW * 2 - 0.008 * S;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbRailW, 0.036 * S, 0.022 * S, 0.006 * S, 1, L.smoothVal));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`chest_base_rail_${sz > 0 ? 'f' : 'b'}`, fbRailGeo, matIron);
    rail.position.set(0, L.footH + 0.024 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(rail);
  }
  fbRailGeo.dispose();

  const sideRailD = L.baseD - L.cornerPostW * 2 - 0.008 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, sideRailD, 0.006 * S, 1, L.smoothVal));
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.105 * S, 0.145 * S, 0.007 * S, 1, L.smoothVal));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideRail = makeMesh(`chest_side_rail_${sideTag}`, sideRailGeo, matIron);
    sideRail.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + 0.024 * S, 0);
    animGroup.add(sideRail);

    const hPlate = makeMesh(`chest_handle_plate_${sideTag}`, handlePlateGeo, matTrim);
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(hPlate);

    const hRing = makeMesh(`chest_handle_${sideTag}`, handleRingGeo, matIron);
    hRing.rotation.y = Math.PI / 2;
    hRing.rotation.z = sx * 0.14;
    hRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(hRing);

    for (const [rIdx, rz] of [-0.046 * S, 0.046 * S].entries()) {
      const hRivet = makeMesh(`chest_handle_rivet_${sideTag}_${rIdx + 1}`, rivetGeo, matIron);
      hRivet.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.54, rz);
      animGroup.add(hRivet);
    }
  }
  sideRailGeo.dispose();
  handlePlateGeo.dispose();
  handleRingGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078 * S, 0.062 * S], [0.078 * S, 0.062 * S], [0.062 * S, -0.072 * S], [0, -0.105 * S], [-0.062 * S, -0.072 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.020 * S, 0.046 * S, 0.010 * S, 0.005 * S, 1, 2.2);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.095 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.028 * S);
  lockGem.rotation.y = Math.PI * 0.25;
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3A2616',
      primaryColor: '#D4A24C',
      accentColor: '#F2B83B',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.098 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackSealDecal = makeCanvasDecal('mat_chest_back_seal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: '#322216',
      primaryColor: '#D4A24C',
      accentColor: '#FF9E2C',
      transparentBg: false
    });
  }, { width: 128, height: 128, roughness: 0.40, metalness: 0.20, clipCircle: true });

  mountSurfaceDecal('chest_back_seal', baseMesh, matBackSealDecal, [0.13 * S, 0.13 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bandXs = L.bandCount === 3
    ? [-L.baseW * 0.32, 0, L.baseW * 0.32]
    : [-L.baseW * 0.29, L.baseW * 0.29];

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH - 0.04 * S, 0.018 * S, 0.006 * S, 1, L.smoothVal));
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.042 * S],
    [L.rHinge, -0.042 * S],
    [L.rHinge * 1.15, -0.018 * S],
    [L.rHinge * 1.15, 0.018 * S],
    [L.rHinge, 0.042 * S],
    [0, 0.042 * S]
  ], 12);

  for (const [bIdx, bx] of bandXs.entries()) {
    const backStrap = makeMesh(`chest_back_strap_${bIdx + 1}`, baseStrapGeo, matIron);
    backStrap.position.set(bx, L.footH + L.baseH * 0.54, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(backStrap);

    const hingeBarrel = makeMesh(`chest_hinge_knuckle_${bIdx + 1}`, hingeBarrelGeo, matTrim);
    hingeBarrel.rotation.z = -Math.PI * 0.5;
    hingeBarrel.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hingeBarrel);
  }
  baseStrapGeo.dispose();
  hingeBarrelGeo.dispose();

  if (L.hasLootHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.28, {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.2, scaleX: 1.32, scaleY: 0.38, scaleZ: 0.76, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.145 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.056 * S, 0.008 * S, 1, 2.6, 0.78));
    const ingotSpots = [
      [-L.baseW * 0.20, L.cavityFloorY + 0.195 * S, 0.055 * S, 0.28],
      [-L.baseW * 0.16, L.cavityFloorY + 0.236 * S, 0.032 * S, -0.18],
      [L.baseW * 0.19, L.cavityFloorY + 0.198 * S, -0.052 * S, -0.35]
    ];
    for (const [iIdx, [ix, iy, iz, iYaw]] of ingotSpots.entries()) {
      const ingot = makeMesh(`chest_gold_ingot_${iIdx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.06, iYaw, (rand() - 0.5) * 0.06);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.044 * S, 0.016 * S],
      [0.016 * S, 0.034 * S],
      [0.014 * S, 0.078 * S],
      [0.054 * S, 0.112 * S],
      [0.058 * S, 0.148 * S],
      [0.046 * S, 0.152 * S],
      [0.040 * S, 0.118 * S],
      [0, 0.105 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_relic_chalice', chaliceGeo, matTrim));
    chalice.position.set(L.baseW * 0.06, L.cavityFloorY + 0.175 * S, -0.02 * S);
    chalice.rotation.set(0.08, 0.4, -0.12);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const gemSpots = [
      [-L.baseW * 0.10, L.cavityFloorY + 0.245 * S, -0.055 * S],
      [L.baseW * 0.14, L.cavityFloorY + 0.240 * S, 0.068 * S],
      [-0.02 * S, L.cavityFloorY + 0.268 * S, 0.045 * S],
      [L.baseW * 0.23, L.cavityFloorY + 0.215 * S, 0.018 * S]
    ];
    for (const [gIdx, [gx, gy, gz]] of gemSpots.entries()) {
      const gem = makeMesh(`chest_hoard_gem_${gIdx + 1}`, hoardGemGeo, matGem, false);
      gem.position.set(gx, gy, gz);
      gem.rotation.set(0.28 * (gIdx + 1), 0.65 * (gIdx + 1), 0.18 * (gIdx + 1));
      animGroup.add(gem);
    }
    hoardGemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.028 * S, 0.028 * S, 0.026 * S, 0.007 * S, 1, L.smoothVal));
  const lidFrontRim = makeMesh('chest_lid_front_rim', lidRimGeo, matWoodDark);
  lidFrontRim.position.set(0, 0.016 * S, L.baseD + 0.004 * S);
  lidOffset.add(lidFrontRim);
  lidRimGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.070 * S, 0.074 * S, L.lidH + 0.016 * S,
    L.baseD + 0.028 * S, L.baseD + 0.032 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));

  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const crownStud = makeMesh(`chest_lid_stud_top_${bIdx + 1}`, rivetGeo, matIron);
    crownStud.position.set(bx, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5);
    lidOffset.add(crownStud);

    const frontStud = makeMesh(`chest_lid_stud_front_${bIdx + 1}`, rivetGeo, matIron);
    frontStud.position.set(bx, L.lidH * 0.58, L.baseD + 0.020 * S);
    lidOffset.add(frontStud);

    const rearStud = makeMesh(`chest_lid_stud_rear_${bIdx + 1}`, rivetGeo, matIron);
    rearStud.position.set(bx, L.lidH * 0.58, -0.020 * S);
    lidOffset.add(rearStud);
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.026 * S, 0.008 * S, 2, L.smoothVal));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.008 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.20, L.cavityFloorY + 0.14 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.20, L.cavityFloorY + 0.14 * S, -0.04 * S], [0, 0, 0], {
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