// Asset: iron_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'iron_chest',
  name: 'Iron Chest',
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
  sceneTags: ['dungeon', 'iron', 'chest', 'strongbox', 'vault', 'loot', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined iron cavity for primary loot drops or glowing relics',
    slot_1: 'Left interior cavity slot for secondary pickups or bullion',
    slot_2: 'Right interior cavity slot for secondary pickups or bullion',
    top_stack: 'Top ridge of vaulted lid for stacking lanterns, keys, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gilded_vault', 'obsidian_crypt']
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
      max: 1.20,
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
      label: 'Forged Iron Chest',
      values: { colorway: 'forged_iron', accentColor: '', chestWidth: 0.94, bandCount: 3, hasLootHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'forged_iron', accentColor: '', chestWidth: 0.72, bandCount: 2, hasLootHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Vault Chest',
      values: { colorway: 'gilded_vault', accentColor: '', chestWidth: 1.20, bandCount: 4, hasLootHoard: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Obsidian Coffer',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', chestWidth: 0.96, bandCount: 3, hasLootHoard: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Armored Reliquary',
      values: { colorway: 'gilded_vault', accentColor: '#FF9E2C', chestWidth: 1.08, bandCount: 4, hasLootHoard: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'iron_padlock_heavy',
    'silver_ingot_stack',
    'ironbound_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gilded_vault', 'obsidian_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.20, 0.94);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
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
    forged_iron:    { body: '#4A525E', band: '#2F3540', trim: '#B8C4D0', velvet: '#7A2432', loot: '#E6B84C', gem: '#FF9E2C' },
    gilded_vault:   { body: '#3B424E', band: '#262C36', trim: '#D4A24C', velvet: '#5E1E38', loot: '#FFCA3A', gem: '#FF3B6B' },
    obsidian_crypt: { body: '#2C313C', band: '#1D2129', trim: '#8E99A8', velvet: '#273452', loot: '#C9D4E0', gem: '#00E5FF' }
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
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.145;
  const archH = 0.125;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const L = strictLayout({
    baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ,
    bandCount, hasLootHoard
  });

  const matIronBody = makeMat('mat_iron_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIronBand = makeMat('mat_iron_band', 'metal_hardware', {
    color: pal.band,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_iron_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_velvet_lining', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLoot = makeMat('mat_loot_metal', 'metal_hardware', {
    color: pal.loot,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_rune_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.body);
    if (matByName.mat_iron_band) matByName.mat_iron_band.color.set(p.band);
    if (matByName.mat_iron_trim) matByName.mat_iron_trim.color.set(p.trim);
    if (matByName.mat_velvet_lining) matByName.mat_velvet_lining.color.set(p.velvet);
    if (matByName.mat_loot_metal) matByName.mat_loot_metal.color.set(p.loot);
    if (matByName.mat_rune_gem) {
      matByName.mat_rune_gem.color.set(gHex);
      setDayEmissive(matByName.mat_rune_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_rune_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('iron_chest_base', baseGeo, matIronBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.014, 0.022, L.innerD - 0.014, 0.006, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_pad', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.011, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH + 0.012, 0.115, 0.012, 1, 2.6, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, L.baseH + 0.012, 0.062, 0.010, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIronBand);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058), (L.footH + 0.012) * 0.5, sz * (L.baseD * 0.5 - 0.058));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matIronBand);
      post.position.set(sx * (L.baseW * 0.5 - 0.016), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${rIdx}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014));
        animGroup.add(rivet);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.11, 0.15, 0.008, 1, 2.5));
    const sidePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matIronBand);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.004), L.footH + L.baseH * 0.56, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const lugGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.036, 8);
    const lug = makeMesh(`chest_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matTrim);
    lug.rotation.z = Math.PI * 0.5;
    lug.position.set(sx * (L.baseW * 0.5 + 0.016), L.footH + L.baseH * 0.59, 0);
    animGroup.add(lug);
    lugGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.054, 0.012, 8, 16);
    const ring = markNamedPart(makeMesh(`chest_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matTrim));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (L.baseW * 0.5 + 0.024), L.footH + L.baseH * 0.51, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const bandXs = L.bandCount === 2
    ? [-L.baseW * 0.28, L.baseW * 0.28]
    : L.bandCount === 3
      ? [-L.baseW * 0.31, 0, L.baseW * 0.31]
      : [-L.baseW * 0.34, -L.baseW * 0.13, L.baseW * 0.13, L.baseW * 0.34];

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, L.baseH - 0.012, 0.020, 0.006, 1, 2.6));
  for (const [bIdx, bx] of bandXs.entries()) {
    const frontStrap = makeMesh(`chest_base_band_f_${bIdx + 1}`, baseStrapGeo, matIronBand);
    frontStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.002);
    animGroup.add(frontStrap);

    const backStrap = makeMesh(`chest_base_band_b_${bIdx + 1}`, baseStrapGeo, matIronBand);
    backStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.002);
    animGroup.add(backStrap);

    const backRivet = makeMesh(`chest_back_rivet_${bIdx + 1}`, rivetGeo, matTrim);
    backRivet.position.set(bx, L.footH + L.baseH * 0.25, -L.baseD * 0.5 - 0.012);
    animGroup.add(backRivet);
  }
  baseStrapGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.088, 10);
  const hingePinGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.104, 8);
  for (const [hIdx, hx] of [[-L.baseW * 0.29], [L.baseW * 0.29]].map((v, i) => [i + 1, v[0]])) {
    const barrel = markNamedPart(makeMesh(`chest_hinge_barrel_${hIdx}`, hingeBarrelGeo, matIronBand));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010);
    animGroup.add(barrel);

    const pin = makeMesh(`chest_hinge_pin_${hIdx}`, hingePinGeo, matTrim);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010);
    animGroup.add(pin);
  }
  hingeBarrelGeo.dispose();
  hingePinGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078, 0.060], [0.078, 0.060], [0.062, -0.068], [0, -0.102], [-0.062, -0.068]],
    0.026, 0.007, { axis: 'z', cornerRadius: 0.009, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.048, L.baseD * 0.5 + 0.016);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.018, 0.044, 0.010, 0.004, 1, 2.4);
  const keyhole = makeMesh('chest_keyhole_slot', keyholeGeo, matIronBand);
  keyhole.position.set(0, L.lidHingeY - 0.096, L.baseD * 0.5 + 0.028);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.042, L.baseD * 0.5 + 0.032);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_iron_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON VAULT', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.35 });
  mountSurfaceDecal('chest_foundry_plaque', baseMesh, matCrestDecal, [0.22, 0.088], {
    face: '+z',
    offsetUV: [0, -0.105],
    surfaceOffset: 0.014,
    parent: animGroup
  });

  if (L.hasLootHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.28, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.38, scaleY: 0.38, scaleZ: 0.72, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matLoot));
    mound.position.set(0, L.cavityFloorY + 0.095, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.046, 0.068, 0.008, 1, 2.4, 0.84));
    const ingotSpecs = [
      [-0.12, L.cavityFloorY + 0.145, -0.04, 0.22],
      [0.11, L.cavityFloorY + 0.145, 0.03, -0.35],
      [0.0, L.cavityFloorY + 0.188, -0.01, 0.12]
    ];
    for (const [iIdx, [ix, iy, iz, iry]] of ingotSpecs.entries()) {
      const ingot = makeMesh(`chest_ingot_${iIdx + 1}`, ingotGeo, matLoot);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.06, iry, (rand() - 0.5) * 0.06);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    for (const [gIdx, [gx, gy, gz]] of [[-0.15, 0.175, 0.06], [0.14, 0.180, -0.05], [0.02, 0.225, 0.04]].entries()) {
      const g = makeMesh(`chest_hoard_gem_${gIdx + 1}`, hoardGemGeo, matGem, false);
      g.position.set(gx, L.cavityFloorY + gy, gz);
      g.rotation.set(0.35 * (gIdx + 1), 0.72 * (gIdx + 1), 0.24 * (gIdx + 1));
      animGroup.add(g);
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

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true,
    wallThickness: 0.038
  });
  const lidMesh = markNamedPart(makeMesh('iron_chest_lid', lidGeo, matIronBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.062, 0.066, L.lidH + 0.014, L.baseD + 0.022, L.baseD + 0.026, L.archH + 0.014,
    { hollow: true, wallThickness: 0.026 }
  ));
  for (const [bIdx, bx] of bandXs.entries()) {
    const lidBand = makeMesh(`chest_lid_band_${bIdx + 1}`, lidBandGeo, matIronBand);
    lidBand.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(lidBand);

    for (const [rIdx, [rz, ry]] of [[1, [0.10, L.lidH + L.archH * 0.62]], [2, [L.baseD * 0.5, L.lidH + L.archH + 0.016]], [3, [L.baseD - 0.10, L.lidH + L.archH * 0.62]]]) {
      const lidRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${rIdx}`, rivetGeo, matTrim);
      lidRivet.position.set(bx, ry, rz);
      lidOffset.add(lidRivet);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  const ridgeSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06, 0.024, 0.048, 0.008, 1, 2.5));
  const ridgeSpine = markNamedPart(makeMesh('chest_lid_spine', ridgeSpineGeo, matTrim));
  ridgeSpine.position.set(0, L.lidH + L.archH + 0.006, L.baseD * 0.5);
  lidOffset.add(ridgeSpine);
  ridgeSpineGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.105, 0.022, 0.007, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matIronBand));
  hasp.position.set(0, -0.018, L.baseD + 0.024);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.26, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.26, L.cavityFloorY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_iron_chest_body',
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