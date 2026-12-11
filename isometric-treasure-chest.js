// Asset: isometric_treasure_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Isometric stylized vaulted treasure chest with hollow cavity, gilded bands, rear hinges & overflowing hoard.
// Rig: hinge_mechanism (zeroed lid_pivot at upper-rear rim) | 5-tier PBR | Day/Night emissive lock & gems.

export const meta = {
  id: 'isometric_treasure_chest',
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
  sceneTags: ['isometric', 'dungeon', 'chest', 'treasure', 'prop', 'fantasy', 'loot', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of chest cavity for hero relic pickups or glowing loot VFX',
    slot_1: 'Left interior hoard bay for secondary potions, scrolls, or coin stacks',
    slot_2: 'Right interior hoard bay for secondary keys, gems, or small props',
    top_stack: 'Apex of the vaulted lid for stacking candles, maps, or small diorama props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'obsidian_vault', 'emerald_pirate']
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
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
      step: 0.05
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
      values: { colorway: 'royal_oak', chestWidth: 0.94, scale: 1.0, bandCount: 2, hasTreasureHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'obsidian_vault', chestWidth: 0.72, scale: 0.75, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Pirate Coffer',
      values: { colorway: 'emerald_pirate', chestWidth: 1.22, scale: 1.25, bandCount: 3, hasTreasureHoard: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Vault Open',
      values: { colorway: 'obsidian_vault', chestWidth: 0.96, scale: 1.0, bandCount: 3, hasTreasureHoard: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Triple-Band Reliquary',
      values: { colorway: 'emerald_pirate', chestWidth: 1.12, scale: 1.05, bandCount: 3, hasTreasureHoard: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'gold_coin_pouch',
    'wall_mounted_torch',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'obsidian_vault', 'emerald_pirate'], 'royal_oak');
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, chestWidth, scale: scaleVal, bandCount, hasTreasureHoard, openAmount, nightMode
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
      wood: '#946036', woodDark: '#694021', velvet: '#8C2332',
      brass: '#D8A74A', iron: '#3C434F', gold: '#F5C242', gem: '#FF3B6B'
    },
    obsidian_vault: {
      wood: '#4B444E', woodDark: '#302C34', velvet: '#2E234E',
      brass: '#A5B2C4', iron: '#282E38', gold: '#E2B44F', gem: '#00E5FF'
    },
    emerald_pirate: {
      wood: '#724227', woodDark: '#4D2B18', velvet: '#1F5C4A',
      brass: '#E6B84C', iron: '#433830', gold: '#FFCC38', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.044 * S;
  const wallT = 0.054 * S;
  const recessD = baseH * 0.76;
  const cavityFloorY = footH + baseH - recessD;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHandleRing = 0.052 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHandleRing,
    bandCount, hasTreasureHoard
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.10, metalness: 0.18,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_wood_dark) matByName.mat_chest_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_chest_gem, p.gem, 0.22);
      setNightEmissive(matByName.mat_chest_gem, p.gem, 1.45);
    }
  });

  // 1. Hollow Base Chest Cavity + Stepped Diorama Plinth + Velvet Liner
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.028 * S, 0.036 * S, L.baseD + 0.028 * S, 0.010 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('chest_plinth_rim', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const linerW = L.baseW - L.wallT * 2 - 0.018 * S;
  const linerD = L.baseD - L.wallT * 2 - 0.018 * S;
  const linerGeo = makeRoundedBox(linerW, 0.028 * S, linerD, 0.008 * S, 2, 2.2);
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + 0.014 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Corner Feet, Forged Corner Brackets, Rivets & Side Carry Rings
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.014 * S, 2, 2.6, 0.84));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.014 * S, 0.058 * S, 0.012 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.105 * S, 0.125 * S, 0.007 * S, 1, 2.6));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandleRing, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${sideTag}_${fbTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sideTag}_${fbTag}`, cornerPostGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(post);

      for (const ryFrac of [0.22, 0.80]) {
        const rivet = makeMesh(`chest_rivet_${sideTag}_${fbTag}_${ryFrac > 0.5 ? 'top' : 'bot'}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }

    const hPlate = makeMesh(`chest_handle_plate_${sideTag}`, handlePlateGeo, matBrass);
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(hPlate);

    const hRing = makeMesh(`chest_handle_ring_${sideTag}`, handleRingGeo, matIron);
    hRing.rotation.set(0, Math.PI * 0.5, sx * -0.18);
    hRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(hRing);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); handlePlateGeo.dispose(); handleRingGeo.dispose();

  // 3. Structural Vertical Bands (2 or 3) + Rear Mechanical Strap Hinges
  const bandPositionsX = L.bandCount === 3
    ? [-L.baseW * 0.32, 0, L.baseW * 0.32]
    : [-L.baseW * 0.29, L.baseW * 0.29];

  const baseBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH - 0.016 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.115 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.088 * S, 10);

  for (const [bIdx, bx] of bandPositionsX.entries()) {
    const isCenter = Math.abs(bx) < 0.001;
    if (!isCenter) {
      const fBand = makeMesh(`chest_base_band_f_${bIdx + 1}`, baseBandGeo, matBrass);
      fBand.position.set(bx, L.footH + L.baseH * 0.51, L.baseD * 0.5 + 0.008 * S);
      animGroup.add(fBand);
    }
    const bBand = makeMesh(`chest_base_band_b_${bIdx + 1}`, baseBandGeo, matBrass);
    bBand.position.set(bx, L.footH + L.baseH * 0.51, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(bBand);

    if (!isCenter) {
      const rHinge = makeMesh(`chest_rear_hinge_${bIdx + 1}`, rearHingeGeo, matIron);
      rHinge.position.set(bx, L.lidHingeY - 0.058 * S, -L.baseD * 0.5 - 0.014 * S);
      animGroup.add(rHinge);

      const knuckle = makeMesh(`chest_rear_knuckle_${bIdx + 1}`, knuckleGeo, matIron);
      knuckle.rotation.z = Math.PI * 0.5;
      knuckle.position.set(bx, L.lidHingeY, -L.baseD * 0.5 - 0.012 * S);
      animGroup.add(knuckle);
    }
  }
  baseBandGeo.dispose(); rearHingeGeo.dispose(); knuckleGeo.dispose();

  // 4. Hero Front Lock Escutcheon, Faceted Emissive Gem & Heraldic Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082 * S, 0.062 * S], [0.082 * S, 0.062 * S], [0.064 * S, -0.072 * S], [0, -0.106 * S], [-0.064 * S, -0.072 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.066 * S, 0.022 * S, 0.010 * S, 1, 2.4));
  const lockBezel = makeMesh('chest_lock_bezel', lockBezelGeo, matIron);
  lockBezel.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.020 * S);
  lockBezel.rotation.z = Math.PI * 0.25;
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2412';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F5C242';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.5 + 22, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.lineTo(w * 0.5 - 22, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFE89E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.24 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.115 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Treasure Hoard (Overflowing Gold, Ingots, Chalice & Faceted Gems)
  if (L.hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 10, amp: 0.085, freq: 3.2, scaleX: 1.32, scaleY: 0.44, scaleZ: 0.76, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.64, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.056 * S, 0.008 * S, 1, 2.6, 0.76));
    const ingotSpecs = [
      [-0.16, 0.048, 0.04, 0.14, 0.35, -0.12],
      [0.14, 0.052, -0.05, -0.10, -0.42, 0.15],
      [-0.03, 0.072, -0.02, 0.08, 0.18, 0.10]
    ];
    for (const [idx, spec] of ingotSpecs.entries()) {
      const [ix, iy, iz, rx, ry, rz] = spec;
      const ingot = makeMesh(`chest_gold_ingot_${idx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix * S, L.footH + L.baseH * 0.70 + iy * S, iz * S);
      ingot.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.032 * S, 0.014 * S],
      [0.012 * S, 0.024 * S],
      [0.010 * S, 0.068 * S],
      [0.022 * S, 0.078 * S],
      [0.044 * S, 0.118 * S],
      [0.048 * S, 0.142 * S],
      [0.040 * S, 0.142 * S],
      [0.032 * S, 0.102 * S],
      [0, 0.088 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_gold_chalice', chaliceGeo, matGold));
    chalice.position.set(0.17 * S, L.footH + L.baseH * 0.68, 0.05 * S);
    chalice.rotation.set(0.28, -0.35, -0.48);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const gemSpots = [
      [-0.18, 0.068, -0.04],
      [0.05, 0.095, 0.04],
      [-0.06, 0.082, 0.07],
      [0.12, 0.072, -0.07]
    ];
    for (const [gi, spot] of gemSpots.entries()) {
      const [gx, gy, gz] = spot;
      const g = makeMesh(`chest_hoard_gem_${gi + 1}`, hoardGemGeo, matGem, false);
      g.position.set(gx * S, L.footH + L.baseH * 0.71 + gy * S, gz * S);
      g.rotation.set(0.35 * (gi + 1), 0.72 * (gi + 1), 0.25 * (gi + 1));
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  // 6. Zeroed Hinged Vaulted Lid (Hollow Shell + Hollow Gilded Bands + Top Medallion)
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
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.070 * S, 0.074 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of bandPositionsX.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}`, rivetGeo, matGold);
    topRivet.position.set(bx, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  // Top-down focal medallion on lid crown
  const crownMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0], [0, 0.056 * S], [0.085 * S, 0], [0, -0.056 * S]],
    0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const crownMedallion = markNamedPart(makeMesh('chest_lid_crown_medallion', crownMedallionGeo, matBrass));
  crownMedallion.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crownMedallion);
  crownMedallionGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.102 * S, 0.026 * S, 0.009 * S, 2, 2.6));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.footH + L.baseH * 0.68, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.footH + L.baseH * 0.68, 0], [0, 0, 0], {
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