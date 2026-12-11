// Asset: isometric_chest_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Isometric Vaulted Treasure Chest — Hollow Cavity, Articulated Hinge Lid, Velvet Lining & Hoard
export const meta = {
  id: 'isometric_chest_prop',
  name: 'Isometric Treasure Chest',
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
    interior_socket: 'Center of hollow velvet chest cavity for primary loot drops or relic VFX',
    slot_1: 'Left interior compartment slot for secondary pickups or scrolls',
    slot_2: 'Right interior compartment slot for secondary pickups or potions',
    top_stack: 'Apex of vaulted lid for stacking candles, keys, or small diorama props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'obsidian_vault', 'emerald_reliquary']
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
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    bandCount: {
      type: 'integer',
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
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.94, bandCount: 2, hasTreasureHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'obsidian_vault', accentColor: '', chestWidth: 0.74, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Triple-Band Coffer',
      values: { colorway: 'emerald_reliquary', accentColor: '', chestWidth: 1.18, bandCount: 3, hasTreasureHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Night Vault',
      values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', chestWidth: 0.98, bandCount: 3, hasTreasureHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Reliquary',
      values: { colorway: 'royal_oak', accentColor: '#FF9E2C', chestWidth: 1.10, bandCount: 3, hasTreasureHoard: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'gold_coin_pouch',
    'isometric_loot_barrel',
    'dungeon_floor_torch'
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

  const colorway = pick(options.colorway, ['royal_oak', 'obsidian_vault', 'emerald_reliquary'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.18, 0.94);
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
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    royal_oak: {
      wood: '#8C5830', trim: '#D9A74A', iron: '#3A414A',
      velvet: '#8F2436', gold: '#F4BE3C', gem: '#FF3B6B', leather: '#5A3A22'
    },
    obsidian_vault: {
      wood: '#464C58', trim: '#B8C4D0', iron: '#2A303A',
      velvet: '#2E3D7A', gold: '#E5B44A', gem: '#00E5FF', leather: '#3C3532'
    },
    emerald_reliquary: {
      wood: '#6B4226', trim: '#E2B44B', iron: '#2F463B',
      velvet: '#256947', gold: '#FFCA3A', gem: '#38E88E', leather: '#4D331F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const baseW = chestWidth;
  const baseH = 0.40;
  const baseD = 0.58;
  const footH = 0.042;
  const wallThick = 0.056;
  const cavityDepth = baseH * 0.72;
  const innerW = baseW - wallThick * 2 - 0.016;
  const innerD = baseD - wallThick * 2 - 0.016;
  const lidH = 0.145;
  const archH = 0.135;
  const lidWallThick = 0.036;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.013;
  const rHandle = 0.056;

  const L = strictLayout({
    baseW, baseH, baseD, footH, wallThick, cavityDepth, innerW, innerD,
    lidH, archH, lidWallThick, lidHingeY, lidHingeZ, rRivet, rHandle
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_chest_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_leather) matByName.mat_chest_leather.color.set(p.leather);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetFloorY = L.footH + L.baseH - L.cavityDepth + 0.012;
  const velvetFloorGeo = makeRoundedBox(L.innerW, 0.024, L.innerD, 0.008, 1, 2.4);
  const velvetFloor = markNamedPart(makeMesh('chest_velvet_lining', velvetFloorGeo, matVelvet));
  velvetFloor.position.set(0, velvetFloorY, 0);
  animGroup.add(velvetFloor);
  velvetFloorGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, L.footH + 0.010, 0.125, 0.014, { segments: 2, smoothness: 2.4, taper: 0.88 }));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060, L.baseH + 0.016, 0.060, 0.012, { segments: 2, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${xTag}_${zTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${xTag}_${zTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.014), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.24], [2, 0.80]]) {
        const rivetF = makeMesh(`chest_rivet_${xTag}_${zTag}_${ryIdx}`, rivetGeo, matTrim);
        rivetF.position.set(
          sx * (L.baseW * 0.5 - 0.014),
          L.footH + L.baseH * ryFrac,
          sz * (L.baseD * 0.5 + 0.018)
        );
        animGroup.add(rivetF);
      }
    }

    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.095, 0.115, 0.008, 1, 2.5));
    const sidePlate = makeMesh(`chest_handle_plate_${xTag}`, sidePlateGeo, matTrim);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.006), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const handleLoopGeo = new THREE.TorusGeometry(L.rHandle, 0.012, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_${xTag}`, handleLoopGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.18;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.024), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
    handleLoopGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08, 0.044, 0.024, 0.008, 1, 2.5));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const rail = makeMesh(`chest_lower_rail_${rTag}`, fbRailGeo, matIron);
    rail.position.set(0, L.footH + 0.036, sz * (L.baseD * 0.5 + 0.006));
    animGroup.add(rail);
  }
  fbRailGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082, 0.062], [0.082, 0.062], [0.066, -0.072], [0, -0.108], [-0.066, -0.072]],
    0.026, 0.007, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052, L.baseD * 0.5 + 0.009);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.048, L.baseD * 0.5 + 0.028], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.scale.set(1.0, 1.25, 0.72);
  corePivot.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#362312';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F4BE3C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F4BE3C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT', w * 0.5, h * 0.5, w - 70);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.24, 0.095], {
    face: '+z',
    offsetUV: [0, -0.105],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const bandXs = bandCount === 3 ? [-L.baseW * 0.32, 0, L.baseW * 0.32] : [-L.baseW * 0.29, L.baseW * 0.29];
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.082, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.095, 0.018, 0.006, 1, 2.5));
  for (const [hIdx, hx] of bandXs.entries()) {
    const knuckle = makeMesh(`chest_rear_hinge_${hIdx + 1}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014);
    animGroup.add(knuckle);

    const hPlate = makeMesh(`chest_rear_strap_${hIdx + 1}`, hingePlateGeo, matTrim);
    hPlate.position.set(hx, L.lidHingeY - 0.056, L.lidHingeZ - 0.010);
    animGroup.add(hPlate);
  }
  hingeKnuckleGeo.dispose();
  hingePlateGeo.dispose();

  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.30, {
      wSeg: 14, hSeg: 9, amp: 0.075, freq: 3.2, scaleX: 1.38, scaleY: 0.38, scaleZ: 0.80, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, velvetFloorY + 0.078, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.036, 0.056, 0.007, { segments: 1, smoothness: 2.6, taper: 0.82 }));
    const ingotSpots = [
      [-L.innerW * 0.22, velvetFloorY + 0.135, 0.06, 0.22],
      [L.innerW * 0.20, velvetFloorY + 0.142, -0.05, -0.35],
      [0.02, velvetFloorY + 0.165, 0.04, 0.08]
    ];
    for (const [iIdx, [ix, iy, iz, iry]] of ingotSpots.entries()) {
      const ingot = makeMesh(`chest_gold_ingot_${iIdx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.14, iry, (rand() - 0.5) * 0.14);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.038, 0.010], [0.012, 0.022], [0.010, 0.062],
      [0.042, 0.095], [0.046, 0.132], [0.038, 0.132], [0.030, 0.098], [0, 0.088]
    ], 12);
    const goblet = markNamedPart(makeMesh('chest_hoard_goblet', gobletGeo, matGold));
    goblet.position.set(-L.innerW * 0.28, velvetFloorY + 0.115, -0.05);
    goblet.rotation.set(0.28, 0.4, -0.34);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const scrollGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.17, 10);
    scrollGeo.rotateZ(Math.PI * 0.5);
    const scroll = makeMesh('chest_hoard_scroll', scrollGeo, matLeather);
    scroll.position.set(L.innerW * 0.24, velvetFloorY + 0.135, 0.08);
    scroll.rotation.set(0.12, -0.45, 0.18);
    animGroup.add(scroll);
    scrollGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040, 0)));
    const gemSpots = [
      [-0.12, 0.175, 0.07],
      [0.14, 0.182, -0.03],
      [-0.02, 0.205, -0.06],
      [0.06, 0.192, 0.08]
    ];
    for (const [gi, [gx, gy, gz]] of gemSpots.entries()) {
      const g = makeMesh(`chest_hoard_gem_${gi + 1}`, gemGeo, matGem, false);
      g.position.set(gx, velvetFloorY + gy, gz);
      g.rotation.set(0.35 * (gi + 1), 0.72 * (gi + 1), 0.22 * (gi + 1));
      animGroup.add(g);
    }
    gemGeo.dispose();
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
    hollow: true, wallThickness: L.lidWallThick
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072, 0.076, L.lidH + 0.018, L.baseD + 0.028, L.baseD + 0.032, L.archH + 0.015,
    { hollow: true, wallThickness: 0.028 }
  ));
  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rvIdx, rz] of [[1, 0.09], [2, L.baseD - 0.09]]) {
      const lidRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${rvIdx}`, rivetGeo, matIron);
      lidRivet.position.set(bx, L.lidH + L.archH * 0.62, rz);
      lidOffset.add(lidRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const endTrimGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.036, 0.038, L.lidH + 0.010, L.baseD + 0.016, L.baseD + 0.018, L.archH + 0.008,
    { hollow: true, wallThickness: 0.022 }
  ));
  for (const sx of [-1, 1]) {
    const endTrim = makeMesh(`chest_lid_endtrim_${sx > 0 ? 'l' : 'r'}`, endTrimGeo, matIron);
    endTrim.position.set(sx * (L.baseW * 0.5 - 0.008), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(endTrim);
  }
  endTrimGeo.dispose();

  if (bandCount === 3) {
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.052, 0.044], [0.052, 0.044], [0.064, 0], [0.052, -0.044], [-0.052, -0.044], [-0.064, 0]],
      0.018, 0.005, { axis: 'y', cornerRadius: 0.008, bevelSegments: 1 }
    ));
    const crest = markNamedPart(makeMesh('chest_lid_top_crest', crestGeo, matTrim));
    crest.position.set(0, L.lidH + L.archH + 0.016, L.baseD * 0.5);
    lidOffset.add(crest);
    crestGeo.dispose();
  }

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060, 0.105, 0.026, 0.008, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.012, L.baseD + 0.018);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.26, L.footH + L.baseH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.26, L.footH + L.baseH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_chest_base',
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