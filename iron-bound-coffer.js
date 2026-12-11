// Asset: iron_bound_coffer | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi iron-bound dungeon coffer with hollow vaulted lid, riveted forged straps, rear barrel hinges, velvet interior, and optional bullion hoard.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, -X upward opening, Zeroed Rest Pose via lid_open_offset).

export const meta = {
  id: 'iron_bound_coffer',
  name: 'Iron Bound Coffer',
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
  sceneTags: ['dungeon', 'coffer', 'chest', 'ironbound', 'treasure', 'medieval', 'strongbox', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined cavity for hero relics or glowing loot drops',
    top_stack: 'Top crown of vaulted lid for stacking candles, scrolls, or small props',
    slot_1: 'Left interior compartment for coins or key pickups',
    slot_2: 'Right interior compartment for gems or potion vials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_obsidian',
      options: ['forged_obsidian', 'antique_oak', 'gilded_treasury']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cofferWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.18,
      step: 0.05
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHoardLoot: {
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
      label: 'Forged Obsidian Coffer',
      values: { colorway: 'forged_obsidian', accentColor: '', cofferWidth: 0.88, bandCount: 3, hasHoardLoot: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'antique_oak', accentColor: '', cofferWidth: 0.68, bandCount: 2, hasHoardLoot: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Treasury Coffer',
      values: { colorway: 'gilded_treasury', accentColor: '', cofferWidth: 1.18, bandCount: 4, hasHoardLoot: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Runelock Coffer',
      values: { colorway: 'forged_obsidian', accentColor: '#00E5FF', cofferWidth: 0.94, bandCount: 3, hasHoardLoot: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Reliquary Case',
      values: { colorway: 'antique_oak', accentColor: '#FF9E2C', cofferWidth: 1.08, bandCount: 4, hasHoardLoot: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wrought_iron_key',
    'velvet_coin_pouch',
    'dungeon_brazier_stand',
    'reinforced_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_obsidian', 'antique_oak', 'gilded_treasury'], 'forged_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cofferWidth = clamp(options.cofferWidth, 0.68, 1.18, 0.88);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasHoardLoot = options.hasHoardLoot !== undefined ? Boolean(options.hasHoardLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cofferWidth, bandCount, hasHoardLoot, openAmount, nightMode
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
    forged_obsidian: { wood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', velvet: '#8B2635', gold: '#F2B83B', parchment: '#E8D5B0', gem: '#FF9E2C' },
    antique_oak:     { wood: '#9C6B3F', iron: '#4A525D', brass: '#C89B4B', velvet: '#2E5B47', gold: '#E8B342', parchment: '#F0E2C4', gem: '#3FB950' },
    gilded_treasury: { wood: '#5B3422', iron: '#2F3540', brass: '#E8BC52', velvet: '#6B245C', gold: '#FFD046', parchment: '#FFF1D6', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_obsidian;
  const gemHex = resolveHex(accentColor, pal.gem);

  const baseW = cofferWidth;
  const baseH = 0.36;
  const baseD = 0.54;
  const footH = 0.044;
  const wallT = 0.052;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.135;
  const archH = 0.125;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.011;
  const rHinge = 0.018;
  const rHandle = 0.052;
  const L = strictLayout({
    baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHinge, rHandle, bandCount
  });

  const matWood = makeMat('mat_coffer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_coffer_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_coffer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_coffer_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_coffer_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_coffer_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.82, metalness: 0.0
  });
  const matGem = makeMat('mat_coffer_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_obsidian;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffer_wood) matByName.mat_coffer_wood.color.set(p.wood);
    if (matByName.mat_coffer_iron) matByName.mat_coffer_iron.color.set(p.iron);
    if (matByName.mat_coffer_brass) matByName.mat_coffer_brass.color.set(p.brass);
    if (matByName.mat_coffer_velvet) matByName.mat_coffer_velvet.color.set(p.velvet);
    if (matByName.mat_coffer_gold) matByName.mat_coffer_gold.color.set(p.gold);
    if (matByName.mat_coffer_parchment) matByName.mat_coffer_parchment.color.set(p.parchment);
    if (matByName.mat_coffer_gem) {
      matByName.mat_coffer_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffer_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_coffer_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('coffer_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const innerW = L.baseW - L.wallT * 2 - 0.014;
  const innerD = L.baseD - L.wallT * 2 - 0.014;
  const velvetGeo = makeRoundedBox(innerW, 0.022, innerD, 0.006, 1, 2.5);
  const velvetFloor = markNamedPart(makeMesh('coffer_velvet_lining', velvetGeo, matVelvet));
  velvetFloor.position.set(0, L.cavityFloorY + 0.008, 0);
  animGroup.add(velvetFloor);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH + 0.012, 0.115, 0.014, 2, 2.4, 0.88));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.footH * 0.62, L.baseD - 0.12, 0.010, 1, 2.6));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, L.baseH + 0.016, 0.062, 0.012, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.11, 0.15, 0.008, 1, 2.6));
  const handleStapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.032, 0.044, 0.006, 1, 2.5));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012, 8, 16);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const skid = makeMesh(`coffer_skid_${sideTag}`, skidGeo, matIron);
    skid.position.set(sx * (L.baseW * 0.5 - 0.072), L.footH * 0.55, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`coffer_foot_${sideTag}_${fbTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056), (L.footH + 0.012) * 0.5, sz * (L.baseD * 0.5 - 0.056));
      animGroup.add(foot);

      const post = makeMesh(`coffer_corner_${sideTag}_${fbTag}`, cornerGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.018), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.18], [2, 0.82]]) {
        const cornerRivet = makeMesh(`coffer_corner_rivet_${sideTag}_${fbTag}_${ryIdx}`, rivetGeo, matBrass);
        cornerRivet.position.set(
          sx * (L.baseW * 0.5 - 0.012),
          L.footH + L.baseH * ryFrac,
          sz * (L.baseD * 0.5 + 0.013)
        );
        animGroup.add(cornerRivet);
      }
    }

    const plate = makeMesh(`coffer_handle_plate_${sideTag}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006), L.footH + L.baseH * 0.56, 0);
    animGroup.add(plate);

    const staple = makeMesh(`coffer_handle_staple_${sideTag}`, handleStapleGeo, matBrass);
    staple.position.set(sx * (L.baseW * 0.5 + 0.018), L.footH + L.baseH * 0.60, 0);
    animGroup.add(staple);

    const ring = markNamedPart(makeMesh(`coffer_handle_ring_${sideTag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.18;
    ring.position.set(sx * (L.baseW * 0.5 + 0.028), L.footH + L.baseH * 0.50, 0);
    animGroup.add(ring);
  }
  footGeo.dispose();
  skidGeo.dispose();
  cornerGeo.dispose();
  handlePlateGeo.dispose();
  handleStapleGeo.dispose();
  handleRingGeo.dispose();

  const lowerRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08, 0.044, 0.018, 0.005, 1, 2.6));
  const lowerRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.044, L.baseD - 0.08, 0.005, 1, 2.6));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`coffer_lower_band_${sz > 0 ? 'f' : 'b'}`, lowerRailZGeo, matIron);
    rail.position.set(0, L.footH + 0.048, sz * (L.baseD * 0.5 + 0.005));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`coffer_lower_band_${sx > 0 ? 'l' : 'r'}`, lowerRailXGeo, matIron);
    rail.position.set(sx * (L.baseW * 0.5 + 0.005), L.footH + 0.048, 0);
    animGroup.add(rail);
  }
  lowerRailZGeo.dispose();
  lowerRailXGeo.dispose();

  const bandXs = [];
  const bandSpan = L.baseW * 0.68;
  for (let i = 0; i < L.bandCount; i++) {
    const t = L.bandCount === 1 ? 0.5 : i / (L.bandCount - 1);
    bandXs.push(-bandSpan * 0.5 + t * bandSpan);
  }

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH - 0.016, 0.022, 0.006, 1, 2.6));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068, 10);
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const isCenter = Math.abs(bx) < 0.03;
    if (!isCenter) {
      const fStrap = makeMesh(`coffer_front_strap_${i + 1}`, baseStrapGeo, matIron);
      fStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.007);
      animGroup.add(fStrap);

      const fRiv = makeMesh(`coffer_front_strap_rivet_${i + 1}`, rivetGeo, matBrass);
      fRiv.position.set(bx, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.018);
      animGroup.add(fRiv);
    }

    const bStrap = makeMesh(`coffer_back_strap_${i + 1}`, baseStrapGeo, matIron);
    bStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.007);
    animGroup.add(bStrap);

    const bRiv = makeMesh(`coffer_back_strap_rivet_${i + 1}`, rivetGeo, matBrass);
    bRiv.position.set(bx, L.footH + L.baseH * 0.25, -L.baseD * 0.5 - 0.018);
    animGroup.add(bRiv);

    const knuckle = makeMesh(`coffer_rear_hinge_${i + 1}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.012);
    animGroup.add(knuckle);
  }
  baseStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078, 0.062], [0.078, 0.062], [0.062, -0.068], [0, -0.104], [-0.062, -0.068]],
    0.024, 0.007, { axis: 'z', cornerRadius: 0.009, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffer_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.062, L.baseD * 0.5 + 0.010);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.016, 0.042, 0.010, 0.004, 1, 2.5);
  const keyhole = makeMesh('coffer_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.112, L.baseD * 0.5 + 0.022);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
  const lockGem = markNamedPart(makeMesh('coffer_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.050, L.baseD * 0.5 + 0.028);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_coffer_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT IX', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('coffer_front_plaque', baseMesh, matCrestDecal, [0.22, 0.072], {
    face: '+z',
    offsetUV: [0, -0.108],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  if (hasHoardLoot) {
    const moundGeo = makeSmoothBlob(innerW * 0.36, {
      wSeg: 14, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.18, scaleY: 0.32, scaleZ: 0.72, seed: 11
    });
    const mound = markNamedPart(makeMesh('coffer_coin_hoard', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.088, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.036, 0.056, 0.006, 1, 2.5, 0.82));
    const ingotPos = [
      [-innerW * 0.24, L.cavityFloorY + 0.105, 0.03, 0.14],
      [-innerW * 0.22, L.cavityFloorY + 0.105, -0.04, -0.10],
      [-innerW * 0.23, L.cavityFloorY + 0.140, -0.005, 0.06]
    ];
    for (let idx = 0; idx < ingotPos.length; idx++) {
      const [ix, iy, iz, iry] = ingotPos[idx];
      const ingot = makeMesh(`coffer_gold_ingot_${idx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.y = iry;
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const scrollGeo = new THREE.CylinderGeometry(0.024, 0.024, Math.min(0.22, innerD * 0.56), 12);
    const scroll = makeMesh('coffer_relic_scroll', scrollGeo, matParchment);
    scroll.rotation.x = Math.PI * 0.5;
    scroll.rotation.z = -0.26;
    scroll.position.set(innerW * 0.22, L.cavityFloorY + 0.122, 0.01);
    animGroup.add(scroll);
    scrollGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.028, 12);
    const seal = makeMesh('coffer_scroll_ribbon', sealGeo, matVelvet);
    seal.rotation.x = Math.PI * 0.5;
    seal.rotation.z = -0.26;
    seal.position.set(innerW * 0.22, L.cavityFloorY + 0.122, 0.01);
    animGroup.add(seal);
    sealGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.04, 0.148, 0.04], [2, 0.07, 0.156, -0.03], [3, 0.01, 0.168, 0.01]]) {
      const g = makeMesh(`coffer_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      g.position.set(gx, L.cavityFloorY + gy, gz);
      g.rotation.set(0.35 * gi, 0.8 * gi, 0.25 * gi);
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
    hollow: true, wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('coffer_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056, 0.060, L.lidH + 0.016, L.baseD + 0.024, L.baseD + 0.028, L.archH + 0.014,
    { hollow: true, wallThickness: 0.026 }
  ));
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    const band = makeMesh(`coffer_lid_band_${i + 1}`, lidRimBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRiv = makeMesh(`coffer_lid_rivet_top_${i + 1}`, rivetGeo, matBrass);
    topRiv.position.set(bx, L.lidH + L.archH + 0.018, L.baseD * 0.5);
    lidOffset.add(topRiv);

    const fRiv = makeMesh(`coffer_lid_rivet_front_${i + 1}`, rivetGeo, matBrass);
    fRiv.position.set(bx, L.lidH * 0.55, L.baseD + 0.016);
    lidOffset.add(fRiv);

    const bRiv = makeMesh(`coffer_lid_rivet_back_${i + 1}`, rivetGeo, matBrass);
    bRiv.position.set(bx, L.lidH * 0.55, -0.016);
    lidOffset.add(bRiv);
  }
  lidRimBandGeo.dispose();
  rivetGeo.dispose();

  const lidEndCapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.036, 0.038, L.lidH + 0.012, L.baseD + 0.020, L.baseD + 0.022, L.archH + 0.010,
    { hollow: true, wallThickness: 0.022 }
  ));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`coffer_lid_end_band_${sx > 0 ? 'l' : 'r'}`, lidEndCapGeo, matBrass);
    cap.position.set(sx * (L.baseW * 0.5 - 0.012), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(cap);
  }
  lidEndCapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.105, 0.022, 0.007, 1, 2.8));
  const hasp = markNamedPart(makeMesh('coffer_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.012, L.baseD + 0.018);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspLoopGeo = new THREE.TorusGeometry(0.016, 0.005, 8, 12);
  const haspLoop = makeMesh('coffer_hasp_loop', haspLoopGeo, matIron);
  haspLoop.position.set(0, -0.058, L.baseD + 0.028);
  lidOffset.add(haspLoop);
  haspLoopGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.12, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.24, L.cavityFloorY + 0.10, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.24, L.cavityFloorY + 0.10, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coffer_body',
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