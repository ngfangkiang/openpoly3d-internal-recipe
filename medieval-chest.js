// Asset: medieval_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'medieval_chest',
  name: 'Medieval Ironbound Chest',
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
  sceneTags: ['medieval', 'dungeon', 'chest', 'treasure', 'ironbound', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of chest cavity for hero relic or quest loot drops',
    slot_1: 'Left interior cavity slot for secondary pouches or potions',
    slot_2: 'Right interior cavity slot for secondary scrolls or keys',
    top_stack: 'Top center of vaulted lid for stacking candles, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'gilded_crusader']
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
      min: 0.74,
      max: 1.24,
      step: 0.05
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
      label: 'Royal Oak Chest',
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.96, bandCount: 2, hasTreasureHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Crypt Strongbox',
      values: { colorway: 'ironbound_crypt', accentColor: '', chestWidth: 0.74, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Crusader Coffer',
      values: { colorway: 'gilded_crusader', accentColor: '', chestWidth: 1.24, bandCount: 3, hasTreasureHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Vault Chest',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', chestWidth: 1.00, bandCount: 3, hasTreasureHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'gilded_crusader', accentColor: '#FF9E2C', chestWidth: 1.12, bandCount: 3, hasTreasureHoard: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'medieval_iron_key',
    'royal_gold_goblet',
    'dungeon_wall_torch',
    'banded_oak_barrel'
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

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'gilded_crusader'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.24, 0.96);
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
    royal_oak: {
      wood: '#8D5B34', velvet: '#8A2232', brass: '#D4A24C', iron: '#3A414A', gold: '#F2B83B', gem: '#FF3B6B'
    },
    ironbound_crypt: {
      wood: '#5A4332', velvet: '#3B2D52', brass: '#9AA4B2', iron: '#2C323B', gold: '#DFB14B', gem: '#00E5FF'
    },
    gilded_crusader: {
      wood: '#6E3F24', velvet: '#244A7C', brass: '#E6B84C', iron: '#433830', gold: '#FFCA3A', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const wallBorder = 0.056 * S;
  const recessDepth = baseH * 0.74;
  const footH = 0.042 * S;
  const lidH = 0.145 * S;
  const archH = 0.125 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - recessDepth;
  const innerW = baseW - wallBorder * 2 - 0.016 * S;
  const innerD = baseD - wallBorder * 2 - 0.016 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallBorder, recessDepth, footH,
    lidH, archH, lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, bandCount
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW, 0.030 * S, L.innerD, 0.008 * S, 2, 2.3);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.015 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, L.footH + 0.014 * S, 0.118 * S, 0.014 * S, 2, 2.4));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const sideBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.092 * S, 0.092 * S, 0.008 * S, 1, 2.5));
  const sideRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.054 * S), L.footH * 0.5 + 0.007 * S, sz * (L.baseD * 0.5 - 0.054 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, 0.22], [2, 0.78]]) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.013 * S));
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`chest_handle_boss_${sideTag}`, sideBossGeo, matIron);
    boss.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(boss);

    const handleRing = markNamedPart(makeMesh(`chest_handle_${sideTag}`, sideRingGeo, matBrass));
    handleRing.rotation.set(0, Math.PI * 0.5, sx * -0.14);
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
  }

  const skirtFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.036 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  for (const [sIdx, sz] of [[1, 1], [2, -1]]) {
    const skirt = makeMesh(`chest_skirt_rail_${sIdx}`, skirtFrontGeo, matIron);
    skirt.position.set(0, L.footH + 0.026 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(skirt);
  }
  skirtFrontGeo.dispose();

  const bandXs = L.bandCount === 3 ? [-L.baseW * 0.32, 0, L.baseW * 0.32] : [-L.baseW * 0.29, L.baseW * 0.29];
  const bodyStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.006 * S, 0.022 * S, 0.007 * S, 1, 2.4));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.086 * S, 10);

  for (const [bIdx, bx] of bandXs.entries()) {
    const isCenter = Math.abs(bx) < 0.01;
    if (!isCenter) {
      const fStrap = makeMesh(`chest_front_strap_${bIdx + 1}`, bodyStrapGeo, matBrass);
      fStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.005 * S);
      animGroup.add(fStrap);

      for (const [rIdx, ry] of [[1, 0.24], [2, 0.76]]) {
        const fr = makeMesh(`chest_front_strap_rivet_${bIdx + 1}_${rIdx}`, rivetGeo, matIron);
        fr.position.set(bx, L.footH + L.baseH * ry, L.baseD * 0.5 + 0.018 * S);
        animGroup.add(fr);
      }
    }

    const bStrap = makeMesh(`chest_back_strap_${bIdx + 1}`, bodyStrapGeo, matIron);
    bStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.005 * S);
    animGroup.add(bStrap);

    const br = makeMesh(`chest_back_strap_rivet_${bIdx + 1}`, rivetGeo, matBrass);
    br.position.set(bx, L.footH + L.baseH * 0.30, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(br);

    const knuckle = makeMesh(`chest_rear_hinge_${bIdx + 1}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(knuckle);
  }

  footGeo.dispose(); cornerPostGeo.dispose(); sideBossGeo.dispose(); sideRingGeo.dispose();
  bodyStrapGeo.dispose(); hingeKnuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.076 * S, 0.056 * S], [0.076 * S, 0.056 * S], [0.062 * S, -0.068 * S], [0, -0.104 * S], [-0.062 * S, -0.068 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3A2312',
      primaryColor: '#D4A24C',
      accentColor: '#F2B83B',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.24, scaleY: 0.36, scaleZ: 0.68, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.088 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.052 * S, 0.006 * S, 1, 2.4, 0.84));
    for (const [iIdx, ix, iy, iz, iry] of [
      [1, -0.18, 0.125, -0.05, 0.22],
      [2, -0.11, 0.148, 0.04, -0.18],
      [3, 0.16, 0.128, -0.04, 0.42]
    ]) {
      const ingot = makeMesh(`chest_gold_ingot_${iIdx}`, ingotGeo, matGold);
      ingot.position.set(ix * S, L.cavityFloorY + iy * S, iz * S);
      ingot.rotation.set((rand() - 0.5) * 0.08, iry, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.034 * S, 0.012 * S],
      [0.012 * S, 0.024 * S],
      [0.010 * S, 0.064 * S],
      [0.024 * S, 0.076 * S],
      [0.044 * S, 0.118 * S],
      [0.040 * S, 0.122 * S],
      [0, 0.102 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_royal_chalice', chaliceGeo, matGold));
    chalice.position.set(0.18 * S, L.cavityFloorY + 0.135 * S, 0.055 * S);
    chalice.rotation.set(0.45, 0.35, -0.62);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [gi, gx, gy, gz] of [
      [1, -0.15, 0.165, 0.06],
      [2, 0.02, 0.178, -0.02],
      [3, 0.11, 0.162, 0.07],
      [4, -0.04, 0.158, 0.09]
    ]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      g.position.set(gx * S, L.cavityFloorY + gy * S, gz * S);
      g.rotation.set(0.35 * gi, 0.65 * gi, 0.25 * gi);
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_rivet_top_${bIdx + 1}`, rivetGeo, matIron);
    topRivet.position.set(bx, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);

    for (const [szIdx, sz] of [[1, 0.16], [2, 0.84]]) {
      const sideRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${szIdx}`, rivetGeo, matIron);
      sideRivet.position.set(bx, L.lidH + L.archH * 0.58, L.baseD * sz);
      lidOffset.add(sideRivet);
    }
  }
  bandGeo.dispose();

  const ridgeCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.020 * S, 0.044 * S, 0.007 * S, 1, 2.4));
  const ridgeCrest = makeMesh('chest_lid_ridge_crest', ridgeCrestGeo, matIron);
  ridgeCrest.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(ridgeCrest);
  ridgeCrestGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.012 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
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