// Asset: iron_bound_coffer_box | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'iron_bound_coffer_box',
  name: 'Iron-Bound Coffer Box',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'coffer', 'chest', 'strongbox', 'ironbound', 'treasure', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the velvet-lined coffer cavity for relics or loot drops',
    slot_1: 'Front-left interior tray slot for keys, potions, or gemstones',
    top_stack: 'Top center of the vaulted lid for stacking candles, ledgers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'vault_bronze', 'runic_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cofferWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.14,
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
    hasInteriorLoot: {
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
      label: 'Forged Iron Coffer',
      values: { colorway: 'forged_iron', accentColor: '', cofferWidth: 0.86, bandCount: 3, hasInteriorLoot: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'forged_iron', accentColor: '', cofferWidth: 0.66, bandCount: 2, hasInteriorLoot: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vault Treasury Coffer',
      values: { colorway: 'vault_bronze', accentColor: '', cofferWidth: 1.14, bandCount: 4, hasInteriorLoot: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Runic Arcane Strongbox',
      values: { colorway: 'runic_obsidian', accentColor: '#00E5FF', cofferWidth: 0.90, bandCount: 3, hasInteriorLoot: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Reinforced Reliquary',
      values: { colorway: 'vault_bronze', accentColor: '#FF9E2C', cofferWidth: 1.06, bandCount: 4, hasInteriorLoot: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'wax_sealed_ledger',
    'gold_bullion_stack',
    'iron_candelabra_stand'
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

  const colorway = pick(options.colorway, ['forged_iron', 'vault_bronze', 'runic_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cofferWidth = clamp(options.cofferWidth, 0.66, 1.14, 0.86);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasInteriorLoot = options.hasInteriorLoot !== undefined ? Boolean(options.hasInteriorLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cofferWidth, bandCount, hasInteriorLoot, openAmount, nightMode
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
    forged_iron:    { wood: '#7A4E2D', iron: '#343B46', brass: '#D4A24C', velvet: '#8C2332', gold: '#F2BC3D', gem: '#FF9E2C' },
    vault_bronze:   { wood: '#6B3E22', iron: '#4B3E34', brass: '#E2B44B', velvet: '#2C4A7A', gold: '#FFCA3A', gem: '#3FB950' },
    runic_obsidian: { wood: '#483D3B', iron: '#2A303B', brass: '#9AA6B8', velvet: '#4A265E', gold: '#E0B248', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const gemHex = resolveHex(accentColor, pal.gem);

  const baseW = cofferWidth;
  const baseH = 0.36;
  const baseD = 0.54;
  const wallT = 0.052;
  const footH = 0.044;
  const lidH = 0.125;
  const archH = 0.115;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const bandW = 0.056;
  const bandT = 0.014;
  const rRivet = 0.011;
  const rRing = 0.054;
  const rHinge = 0.016;
  const rGem = 0.024;
  const L = strictLayout({
    baseW, baseH, baseD, wallT, footH, lidH, archH,
    lidHingeY, lidHingeZ, bandW, bandT, rRivet, rRing, rHinge, rGem,
    bandCount, hasInteriorLoot
  });

  const matWood = makeMat('mat_coffer_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_coffer_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_coffer_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_coffer_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_coffer_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matParchment = makeMat('mat_coffer_parchment', 'secondary_trim', {
    color: '#EFE2C6',
    roughness: 0.82,
    metalness: 0.0
  });
  const matGem = makeMat('mat_coffer_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffer_wood) matByName.mat_coffer_wood.color.set(p.wood);
    if (matByName.mat_coffer_iron) matByName.mat_coffer_iron.color.set(p.iron);
    if (matByName.mat_coffer_brass) matByName.mat_coffer_brass.color.set(p.brass);
    if (matByName.mat_coffer_velvet) matByName.mat_coffer_velvet.color.set(p.velvet);
    if (matByName.mat_coffer_gold) matByName.mat_coffer_gold.color.set(p.gold);
    if (matByName.mat_coffer_gem) {
      matByName.mat_coffer_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffer_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_coffer_gem, gHex, 1.40);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.015, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('coffer_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024, 0.032, L.baseD + 0.024, 0.008, 2, 2.5));
  const lowerRim = markNamedPart(makeMesh('coffer_lower_rim', lowerRimGeo, matIron));
  lowerRim.position.set(0, L.footH + 0.016, 0);
  animGroup.add(lowerRim);
  lowerRimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH, 0.115, 0.012, 2, 2.6, 0.92));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH + 0.010, 0.056, 0.010, 2, 2.6));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.028, 0.068, 0.008, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`coffer_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062));
      animGroup.add(foot);

      const post = makeMesh(`coffer_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.016), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016));
      animGroup.add(post);

      const cap = makeMesh(`coffer_corner_cap_${tag}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.baseW * 0.5 - 0.016), L.footH + L.baseH - 0.016, sz * (L.baseD * 0.5 - 0.016));
      animGroup.add(cap);

      for (const ry of [0.24, 0.78]) {
        const rvFront = makeMesh(`coffer_corner_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rvFront.position.set(sx * (L.baseW * 0.5 - 0.016), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012));
        animGroup.add(rvFront);
      }
    }

    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.12, 0.18, 0.006, 1, 2.6));
    const sidePlate = makeMesh(`coffer_handle_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matIron);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.006), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.026, 0.044, 0.006, 1, 2.5));
    const staple = makeMesh(`coffer_handle_staple_${sx > 0 ? 'l' : 'r'}`, stapleGeo, matBrass);
    staple.position.set(sx * (L.baseW * 0.5 + 0.018), L.footH + L.baseH * 0.58, 0);
    animGroup.add(staple);
    stapleGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012, 8, 14);
    const ring = markNamedPart(makeMesh(`coffer_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron));
    ring.rotation.set(0, Math.PI * 0.5, sx * 0.16);
    ring.position.set(sx * (L.baseW * 0.5 + 0.024), L.footH + L.baseH * 0.58 - L.rRing * 0.78, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  cornerCapGeo.dispose();

  const bandOffsets = [];
  const bandSpan = L.baseW * 0.58;
  for (let i = 0; i < L.bandCount; i++) {
    const t = L.bandCount === 1 ? 0.5 : i / (L.bandCount - 1);
    bandOffsets.push(-bandSpan * 0.5 + t * bandSpan);
  }

  const vertStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandW, L.baseH + 0.004, L.bandT, 0.004, 1, 2.5));
  for (let i = 0; i < bandOffsets.length; i++) {
    const bx = bandOffsets[i];
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`coffer_strap_${i + 1}_${sz > 0 ? 'f' : 'b'}`, vertStrapGeo, matIron);
      strap.position.set(bx, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + L.bandT * 0.38));
      animGroup.add(strap);

      const rvLow = makeMesh(`coffer_strap_rivet_${i + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rvLow.position.set(bx, L.footH + L.baseH * 0.22, sz * (L.baseD * 0.5 + L.bandT * 0.92));
      animGroup.add(rvLow);
    }
  }
  vertStrapGeo.dispose();

  const backRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.07, 0.028, 0.012, 0.004, 1, 2.5));
  const backRail = makeMesh('coffer_back_rail', backRailGeo, matIron);
  backRail.position.set(0, L.footH + L.baseH * 0.52, -(L.baseD * 0.5 + 0.004));
  animGroup.add(backRail);
  backRailGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.076, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.11, 0.014, 0.004, 1, 2.5));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const barrel = markNamedPart(makeMesh(`coffer_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass));
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010);
    animGroup.add(barrel);

    const hStrap = makeMesh(`coffer_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    hStrap.position.set(hx, L.lidHingeY - 0.062, L.lidHingeZ - 0.009);
    animGroup.add(hStrap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.074, 0.056], [0.074, 0.056], [0.058, -0.068], [0, -0.102], [-0.058, -0.068]],
    0.022, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffer_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.050, L.baseD * 0.5 + 0.016);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.052, 0.014, 0.005, 1, 2.5));
  const keyBezel = makeMesh('coffer_key_bezel', keyBezelGeo, matIron);
  keyBezel.position.set(0, L.lidHingeY - 0.095, L.baseD * 0.5 + 0.026);
  animGroup.add(keyBezel);
  keyBezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const lockGem = markNamedPart(makeMesh('coffer_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.036, L.baseD * 0.5 + 0.034);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_coffer_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2BC3D';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON VAULT', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('coffer_front_badge', baseMesh, matMakerDecal, [0.20, 0.072], {
    face: '+z',
    offsetUV: [0, -0.108],
    surfaceOffset: 0.016,
    parent: animGroup
  });

  const innerW = L.baseW - L.wallT * 2 - 0.016;
  const innerD = L.baseD - L.wallT * 2 - 0.016;
  const linerGeo = makeRoundedBox(innerW, 0.034, innerD, 0.008, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('coffer_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.footH + L.baseH * 0.25 + 0.017, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  if (L.hasInteriorLoot) {
    const moundGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.36, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2,
      scaleX: (innerW * 0.44) / (Math.min(innerW, innerD) * 0.36),
      scaleY: 0.44,
      scaleZ: (innerD * 0.42) / (Math.min(innerW, innerD) * 0.36),
      seed: 19
    });
    const mound = markNamedPart(makeMesh('coffer_coin_hoard', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.58, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.038, 0.056, 0.007, 1, 2.6, 0.86));
    const ingotSpots = [
      [1, 0.14, 0.042, 0.04, 0.18],
      [2, 0.12, 0.042, -0.05, -0.24],
      [3, 0.13, 0.076, -0.005, 0.08]
    ];
    for (const [idx, ix, iy, iz, yaw] of ingotSpots) {
      const ing = makeMesh(`coffer_gold_ingot_${idx}`, ingotGeo, matGold);
      ing.position.set(ix, L.footH + L.baseH * 0.62 + iy, iz);
      ing.rotation.set((rand() - 0.5) * 0.05, yaw, (rand() - 0.5) * 0.05);
      animGroup.add(ing);
    }
    ingotGeo.dispose();

    const scrollGeo = new THREE.CylinderGeometry(0.026, 0.026, Math.min(0.22, innerD * 0.68), 10);
    scrollGeo.rotateX(Math.PI * 0.5);
    const scroll = markNamedPart(makeMesh('coffer_relic_scroll', scrollGeo, matParchment));
    scroll.position.set(-innerW * 0.28, L.footH + L.baseH * 0.68, 0.01);
    scroll.rotation.y = 0.22;
    animGroup.add(scroll);
    scrollGeo.dispose();

    const scrollBandGeo = new THREE.CylinderGeometry(0.0285, 0.0285, 0.024, 10);
    scrollBandGeo.rotateX(Math.PI * 0.5);
    const scrollBand = makeMesh('coffer_scroll_band', scrollBandGeo, matBrass);
    scrollBand.position.copy(scroll.position);
    scrollBand.rotation.copy(scroll.rotation);
    animGroup.add(scrollBand);
    scrollBandGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.05, 0.06, 0.05], [2, 0.03, 0.08, -0.03], [3, -0.10, 0.05, -0.06]]) {
      const hg = makeMesh(`coffer_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      hg.position.set(gx, L.footH + L.baseH * 0.68 + gy, gz);
      hg.rotation.set(0.35 * gi, 0.8 * gi, 0.25 * gi);
      animGroup.add(hg);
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
    wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('coffer_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidEdgeBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044, 0.048, L.lidH + 0.014, L.baseD + 0.022, L.baseD + 0.026, L.archH + 0.012,
    { hollow: true, wallThickness: 0.024 }
  ));
  for (const sx of [-1, 1]) {
    const edgeBand = makeMesh(`coffer_lid_edge_${sx > 0 ? 'l' : 'r'}`, lidEdgeBandGeo, matIron);
    edgeBand.position.set(sx * (L.baseW * 0.5 - 0.014), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(edgeBand);
  }
  lidEdgeBandGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.bandW + 0.008, L.bandW + 0.012, L.lidH + 0.018, L.baseD + 0.026, L.baseD + 0.030, L.archH + 0.016,
    { hollow: true, wallThickness: 0.024 }
  ));
  for (let i = 0; i < bandOffsets.length; i++) {
    const bx = bandOffsets[i];
    const band = makeMesh(`coffer_lid_band_${i + 1}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rIdx, rzFrac, ryLift] of [[1, 0.14, 0.52], [2, 0.50, 1.0], [3, 0.86, 0.52]]) {
      const rvTop = makeMesh(`coffer_lid_rivet_${i + 1}_${rIdx}`, rivetGeo, matBrass);
      rvTop.position.set(bx, L.lidH + L.archH * ryLift + 0.014, L.baseD * rzFrac);
      lidOffset.add(rvTop);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.098, 0.022, 0.007, 1, 2.6));
  const hasp = markNamedPart(makeMesh('coffer_lid_hasp', haspGeo, matIron));
  hasp.position.set(0, -0.014, L.baseD + 0.022);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.028, 0.014, 0.005, 1, 2.5));
  const haspStud = makeMesh('coffer_hasp_stud', haspStudGeo, matBrass);
  haspStud.position.set(0, -0.032, L.baseD + 0.032);
  lidOffset.add(haspStud);
  haspStudGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.60, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.28, L.footH + L.baseH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_coffer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_coffer_lid',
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