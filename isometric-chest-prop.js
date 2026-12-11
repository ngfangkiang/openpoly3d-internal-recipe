// Asset: isometric_chest_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Isometric Hero Chest: Hollow recessed oak base, vaulted hollow lid, gilded bands, rear hinges & hoard

export const meta = {
  id: 'isometric_chest_prop',
  name: 'Isometric Chest Prop',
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
  sceneTags: ['isometric', 'dungeon', 'chest', 'treasure', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for hero loot drops or glowing relics',
    slot_1: 'Left interior cavity slot for secondary pickups or pouches',
    slot_2: 'Right interior cavity slot for secondary pickups or potions',
    top_stack: 'Top center of vaulted lid for stacking candles, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'emerald_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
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
      label: 'Royal Oak Isometric Chest',
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.92, bandCount: 2, hasTreasureHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Strongbox',
      values: { colorway: 'ironbound_crypt', accentColor: '', chestWidth: 0.72, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Emerald Coffer',
      values: { colorway: 'emerald_vault', accentColor: '', chestWidth: 1.16, bandCount: 3, hasTreasureHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Vault Night Chest',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', chestWidth: 0.96, bandCount: 3, hasTreasureHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Banded Reliquary',
      values: { colorway: 'emerald_vault', accentColor: '#FF9E2C', chestWidth: 1.08, bandCount: 3, hasTreasureHoard: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'isometric_wooden_crate',
    'dungeon_iron_key',
    'gold_coin_pouch',
    'isometric_stone_pedestal'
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

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'emerald_vault'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.18, 0.92);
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
    royal_oak:       { wood: '#9C6B3F', woodDark: '#6E4726', velvet: '#8C2332', brass: '#D4A24C', iron: '#3A414A', gold: '#F2B83B', gem: '#FF3B6B' },
    ironbound_crypt: { wood: '#5A4638', woodDark: '#3E3026', velvet: '#362B4E', brass: '#98A4B3', iron: '#2C323B', gold: '#DFB048', gem: '#00E5FF' },
    emerald_vault:   { wood: '#6B492D', woodDark: '#4B321E', velvet: '#1F5C46', brass: '#E0B24C', iron: '#353D3A', gold: '#FFCA3A', gem: '#38E58B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const baseW = chestWidth;
  const baseH = 0.40;
  const baseD = 0.58;
  const wallT = 0.056;
  const cavityDepth = baseH * 0.74;
  const footH = 0.042;
  const lidH = 0.145;
  const archH = 0.135;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + (baseH - cavityDepth);
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    baseW, baseH, baseD, wallT, cavityDepth, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, smoothness, bandCount
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_wood_dark) matByName.mat_chest_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024, 0.044, L.baseD + 0.024, 0.012, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('chest_plinth_trim', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + 0.022, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.016, 0.020, L.innerD - 0.016, 0.006, 1, 2.2);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.010, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH + 0.010, 0.115, 0.014, 2, L.smoothness));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH + 0.012, 0.056, 0.012, 2, L.smoothness));
  const rRivet = 0.012;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideX = sx > 0 ? 'l' : 'r';
      const sideZ = sz > 0 ? 'f' : 'b';

      const foot = makeMesh(`chest_foot_${sideX}_${sideZ}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sideX}_${sideZ}`, cornerPostGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.014), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, 0.24], [2, 0.80]]) {
        const rivetZ = makeMesh(`chest_rivet_z_${sideX}_${sideZ}_${rIdx}`, rivetGeo, matBrass);
        rivetZ.position.set(sx * (L.baseW * 0.5 - 0.014), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014));
        animGroup.add(rivetZ);
      }
    }

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.11, 0.14, 0.008, 1, 2.6));
    const handlePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matBrass);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.005), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const rHandle = 0.056;
    const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.013, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_ring_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.020), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
    handleRingGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const bandXs = L.bandCount === 3 ? [-L.baseW * 0.31, 0, L.baseW * 0.31] : [-L.baseW * 0.28, L.baseW * 0.28];
  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.baseH - 0.02, 0.022, 0.007, 1, 2.6));
  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.044, 0.036, 0.010, 2, 2.4));

  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const bIdx = i + 1;

    if (Math.abs(bx) > 0.01) {
      const frontStrap = makeMesh(`chest_base_strap_f_${bIdx}`, baseStrapGeo, matBrass);
      frontStrap.position.set(bx, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.005);
      animGroup.add(frontStrap);
    }

    const rearStrap = makeMesh(`chest_base_strap_b_${bIdx}`, baseStrapGeo, matBrass);
    rearStrap.position.set(bx, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.005);
    animGroup.add(rearStrap);

    const hingeKnuckle = markNamedPart(makeMesh(`chest_rear_hinge_${bIdx}`, rearHingeGeo, matIron));
    hingeKnuckle.position.set(bx, L.lidHingeY, -L.baseD * 0.5 - 0.014);
    animGroup.add(hingeKnuckle);
  }
  baseStrapGeo.dispose();
  rearHingeGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078, 0.060], [0.078, 0.060], [0.062, -0.068], [0, -0.102], [-0.062, -0.068]],
    0.026, 0.007, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.046, L.baseD * 0.5 + 0.010);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const rLockGem = 0.028;
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLockGem, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.042, L.baseD * 0.5 + 0.028);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2614';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.5 + 24, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.lineTo(w * 0.5 - 24, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL VAULT', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22, 0.088], {
    face: '+z',
    offsetUV: [0, -0.098],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(Math.min(L.innerW * 0.32, 0.26), {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.2, scaleX: 1.32, scaleY: 0.38, scaleZ: 0.72, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    moundMesh.position.set(0, L.cavityFloorY + 0.085, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.052, 0.007, 1, 2.5, 0.86));
    const ingotCoords = [
      [-L.innerW * 0.24, L.cavityFloorY + 0.038, 0.06],
      [-L.innerW * 0.22, L.cavityFloorY + 0.038, -0.05],
      [-L.innerW * 0.23, L.cavityFloorY + 0.072, 0.005]
    ];
    for (let i = 0; i < ingotCoords.length; i++) {
      const [ix, iy, iz] = ingotCoords[i];
      const ingot = makeMesh(`chest_gold_ingot_${i + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set(0, (rand() - 0.5) * 0.18, 0);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.040, 0], [0.042, 0.012], [0.014, 0.024], [0.012, 0.072],
      [0.022, 0.082], [0.052, 0.115], [0.056, 0.155], [0.044, 0.155], [0.036, 0.108], [0, 0.095]
    ], 14);
    const chaliceMesh = markNamedPart(makeMesh('chest_gold_chalice', chaliceGeo, matGold));
    chaliceMesh.position.set(L.innerW * 0.24, L.cavityFloorY + 0.042, -0.02);
    chaliceMesh.rotation.set(0.24, 0.35, -0.42);
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    const rHoardGem = 0.040;
    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rHoardGem, 0)));
    const gemSpots = [
      [-0.08, 0.145, 0.055],
      [0.09, 0.155, -0.035],
      [0.00, 0.172, 0.018]
    ];
    for (let i = 0; i < gemSpots.length; i++) {
      const [gx, gy, gz] = gemSpots[i];
      const gMesh = makeMesh(`chest_hoard_gem_${i + 1}`, hoardGemGeo, matGem, false);
      gMesh.position.set(gx, L.cavityFloorY + gy, gz);
      gMesh.rotation.set(0.35 * (i + 1), 0.72 * (i + 1), 0.22 * (i + 1));
      animGroup.add(gMesh);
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
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072, 0.076, L.lidH + 0.018, L.baseD + 0.026, L.baseD + 0.032, L.archH + 0.016,
    { hollow: true, wallThickness: 0.028 }
  ));
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const bIdx = i + 1;
    const band = markNamedPart(makeMesh(`chest_lid_band_${bIdx}`, lidBandGeo, matBrass));
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rSide, rz] of [['f', L.baseD + 0.018], ['b', -0.018]]) {
      const lidRivet = makeMesh(`chest_lid_rivet_${bIdx}_${rSide}`, rivetGeo, matBrass);
      lidRivet.position.set(bx, L.lidH * 0.62, rz);
      lidOffset.add(lidRivet);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072, 0.036], [-0.036, 0.072], [0.036, 0.072], [0.072, 0.036], [0.072, -0.036], [0.036, -0.072], [-0.036, -0.072], [-0.072, -0.036]],
    0.020, 0.005, { axis: 'y', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const medallionMesh = markNamedPart(makeMesh('chest_lid_medallion', medallionGeo, matBrass));
  medallionMesh.position.set(0, L.lidH + L.archH + 0.006, L.baseD * 0.5);
  lidOffset.add(medallionMesh);
  medallionGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060, 0.102, 0.026, 0.009, 2, 2.8));
  const haspMesh = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.014, L.baseD + 0.018);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.cavityFloorY + 0.04, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.cavityFloorY + 0.04, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018, L.baseD * 0.5], [0, 0, 0], {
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