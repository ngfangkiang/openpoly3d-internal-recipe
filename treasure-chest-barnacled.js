// Asset: treasure_chest_barnacled | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sunken barnacled pirate treasure chest with hollow vaulted lid, kelp fronds, starfish, and hoard.

export const meta = {
  id: 'treasure_chest_barnacled',
  name: 'Barnacled Treasure Chest',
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
  sceneTags: ['pirate', 'sunken', 'barnacled', 'chest', 'treasure', 'nautical', 'ocean', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chest cavity for sunken relics, pearl clusters, or glowing loot drops',
    top_stack: 'Top center of vaulted lid for stacking lanterns, nautical charts, or sea props',
    slot_1: 'Front-left floor anchor beside base for companion keys, shells, or sea props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunken_oak',
      options: ['sunken_oak', 'verdigris_galleon', 'abyssal_coral']
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    barnacleLevel: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['light', 'heavy', 'overgrown']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunken Galleon Chest',
      values: { colorway: 'sunken_oak', chestWidth: 0.94, barnacleLevel: 'heavy', hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Sea Strongbox',
      values: { colorway: 'verdigris_galleon', chestWidth: 0.72, barnacleLevel: 'light', hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overgrown Captain Coffer',
      values: { colorway: 'abyssal_coral', chestWidth: 1.22, barnacleLevel: 'overgrown', hasTreasureHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyss Chest',
      values: { colorway: 'abyssal_coral', chestWidth: 0.98, barnacleLevel: 'heavy', hasTreasureHoard: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Tidepool Reliquary',
      values: { colorway: 'verdigris_galleon', chestWidth: 1.14, barnacleLevel: 'overgrown', hasTreasureHoard: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'sunken_ship_anchor',
    'barnacle_rum_barrel',
    'brass_nautical_lantern',
    'pirate_gold_doubloon_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunken_oak', 'verdigris_galleon', 'abyssal_coral'], 'sunken_oak');
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const barnacleLevel = pick(options.barnacleLevel, ['light', 'heavy', 'overgrown'], 'heavy');
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, chestWidth, barnacleLevel, hasTreasureHoard, openAmount, nightMode, scale: scaleVal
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
    sunken_oak: {
      wood: '#5E4532',
      velvet: '#22464F',
      bronze: '#B8924C',
      iron: '#364149',
      barnacle: '#E5DEC9',
      barnacleCore: '#4B5560',
      kelp: '#356E4C',
      coral: '#E86A4A',
      gold: '#F5BE3F',
      gem: '#00E5FF'
    },
    verdigris_galleon: {
      wood: '#4B443B',
      velvet: '#4E2430',
      bronze: '#5A9B85',
      iron: '#2F3840',
      barnacle: '#DCD8C8',
      barnacleCore: '#3B4852',
      kelp: '#2E5E4B',
      coral: '#F08A4B',
      gold: '#EBB442',
      gem: '#FF9E2C'
    },
    abyssal_coral: {
      wood: '#3E3A47',
      velvet: '#2A2246',
      bronze: '#C99B4E',
      iron: '#2A303B',
      barnacle: '#EAE0D5',
      barnacleCore: '#3C3952',
      kelp: '#2A7868',
      coral: '#F25C78',
      gold: '#FFCA45',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunken_oak;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.38 * S;
  const baseD = 0.58 * S;
  const footH = 0.038 * S;
  const lidH = 0.145 * S;
  const archH = 0.125 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.28;
  const bandX = baseW * 0.32;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, lidHingeY, lidHingeZ, cavityFloorY, bandX,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBronze = makeMat('mat_chest_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.88, metalness: 0.02, microKind: 'horn_bone'
  });
  const matBarnacleCore = makeMat('mat_barnacle_core', 'organic_skin', {
    color: pal.barnacleCore, roughness: 0.62, metalness: 0.04
  });
  const matKelp = makeMat('mat_sea_kelp', 'cloth_accent', {
    color: pal.kelp, roughness: 0.44, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matCoral = makeMat('mat_coral_accent', 'organic_skin', {
    color: pal.coral, roughness: 0.46, metalness: 0.04
  });
  const matGold = makeMat('mat_treasure_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_pearl_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.14,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunken_oak;
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_bronze) matByName.mat_chest_bronze.color.set(p.bronze);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_barnacle_core) matByName.mat_barnacle_core.color.set(p.barnacleCore);
    if (matByName.mat_sea_kelp) matByName.mat_sea_kelp.color.set(p.kelp);
    if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
    if (matByName.mat_treasure_gold) matByName.mat_treasure_gold.color.set(p.gold);
    if (matByName.mat_pearl_gem) {
      matByName.mat_pearl_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_pearl_gem, p.gem, 0.18);
      setNightEmissive(matByName.mat_pearl_gem, p.gem, 1.35);
    }
  });

  // 1. Hollow Recessed Base & Interior Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.056 * S, L.baseH * 0.72, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.baseW - 0.13 * S, 0.022 * S, L.baseD - 0.13 * S, 0.006 * S, 1, 2.4);
  const liningMesh = makeMesh('chest_velvet_lining', liningGeo, matVelvet);
  liningMesh.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // 2. Forged Feet, Corner Brackets, Lower Rim Trim, Side Handles & Rear Hinges
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.014 * S, 1, 2.8));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.012 * S, 1, 2.8));
  const strapVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.010 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matBronze);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [ri, ry] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${ri}`, rivetGeo, matBronze);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.015 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }

      const strap = makeMesh(`chest_base_strap_${tag}`, strapVertGeo, matBronze);
      strap.position.set(sx * L.bandX, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(strap);
    }

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.092 * S, 0.007 * S, 1, 2.6));
    const handlePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matBronze);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const rHandle = 0.054 * S;
    const handleRing = makeMesh(`chest_handle_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 16), matIron);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.076 * S, 10);
    const hingeKnuckle = makeMesh(`chest_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matIron);
    hingeKnuckle.rotation.z = Math.PI / 2;
    hingeKnuckle.position.set(sx * L.bandX, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();
  }
  footGeo.dispose(); cornerPostGeo.dispose(); strapVertGeo.dispose();

  // 3. Front Lock Escutcheon, Bioluminescent Gem & Maritime Anchor Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.074 * S, 0.056 * S], [0.074 * S, 0.056 * S], [0.058 * S, -0.064 * S], [0, -0.098 * S], [-0.058 * S, -0.064 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBronze));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = markNamedPart(makeMesh('chest_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0))), matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);

  const matCrestDecal = makeCanvasDecal('mat_chest_anchor_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2B2219',
      primaryColor: '#D4A24C',
      accentColor: '#76B59C'
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.098 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Sunken Treasure Hoard
  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.32, scaleY: 0.40, scaleZ: 0.74, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const coinStackGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.030 * S, 0.048 * S], [0.026 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    for (const [ci, cx, cy, cz, rx, rz] of [
      [1, -0.22 * S, L.footH + L.baseH * 0.68, 0.08 * S, 0.14, -0.18],
      [2, 0.21 * S, L.footH + L.baseH * 0.70, -0.06 * S, -0.12, 0.16],
      [3, 0.06 * S, L.footH + L.baseH * 0.74, 0.09 * S, 0.10, 0.12]
    ]) {
      const stack = makeMesh(`chest_coin_stack_${ci}`, coinStackGeo, matGold);
      stack.position.set(cx, cy, cz);
      stack.rotation.set(rx, 0.4 * ci, rz);
      animGroup.add(stack);
    }
    coinStackGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.032 * S, 0.012 * S], [0.011 * S, 0.024 * S],
      [0.012 * S, 0.062 * S], [0.042 * S, 0.088 * S], [0.046 * S, 0.124 * S],
      [0.036 * S, 0.124 * S], [0.028 * S, 0.086 * S], [0, 0.080 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_golden_chalice', chaliceGeo, matGold));
    chalice.position.set(-0.14 * S, L.footH + L.baseH * 0.72, -0.04 * S);
    chalice.rotation.set(0.24, 0.35, -0.46);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const pearlGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, seed: 5 });
    for (const [gi, gx, gy, gz] of [
      [1, -0.02, 0.085, 0.02],
      [2, 0.15, 0.065, 0.05],
      [3, -0.18, 0.052, -0.09]
    ]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, gemGeo, matGem, false);
      g.position.set(gx * S, L.footH + L.baseH * 0.72 + gy * S, gz * S);
      g.rotation.set(0.35 * gi, 0.65 * gi, 0.22 * gi);
      animGroup.add(g);
    }
    for (const [pi, px, py, pz] of [
      [1, 0.09, 0.062, -0.08],
      [2, -0.09, 0.058, 0.10]
    ]) {
      const pearl = makeMesh(`chest_hoard_pearl_${pi}`, pearlGeo, matBarnacle);
      pearl.position.set(px * S, L.footH + L.baseH * 0.72 + py * S, pz * S);
      animGroup.add(pearl);
    }
    gemGeo.dispose(); pearlGeo.dispose();
  }

  // 5. Hinged Hollow Vaulted Lid & Straps (Zeroed Rest Pose)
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
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.074 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[-L.bandX], [L.bandX]].entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matBronze);
    band.position.set(bx[0], L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rz] of [0.16 * L.baseD, 0.84 * L.baseD].entries()) {
      const lidRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${ri}`, rivetGeo, matBronze);
      lidRivet.position.set(bx[0], L.lidH + L.archH * 0.72, rz);
      lidOffset.add(lidRivet);
    }
  }
  bandGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.052 * S, 0.056 * S, L.lidH + 0.020 * S, L.baseD + 0.030 * S, L.baseD + 0.034 * S, L.archH + 0.020 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  const centerBand = makeMesh('chest_lid_center_band', centerBandGeo, matBronze);
  centerBand.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(centerBand);
  centerBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBronze));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();
  rivetGeo.dispose();

  // 6. Sculpted Barnacle Clusters (Closed Cratered Volcanoes + Dark Aperture Plugs)
  const barnacleUnitGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.041 * S, 0.016 * S],
    [0.027 * S, 0.042 * S],
    [0.018 * S, 0.042 * S],
    [0.013 * S, 0.026 * S],
    [0, 0.025 * S]
  ], 10);
  const barnaclePlugGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleY: 0.65, seed: 3 });

  const addBarnacle = (parentNode, name, pos, rot, sc) => {
    const grp = new THREE.Group();
    grp.position.set(pos[0], pos[1], pos[2]);
    grp.rotation.set(rot[0], rot[1], rot[2]);
    const shell = makeMesh(name, barnacleUnitGeo, matBarnacle);
    shell.scale.set(sc, sc * (0.9 + rand() * 0.25), sc);
    grp.add(shell);
    const plug = makeMesh(`${name}_core`, barnaclePlugGeo, matBarnacleCore, false);
    plug.position.set(0, 0.028 * S * sc, 0);
    plug.scale.set(sc, sc, sc);
    grp.add(plug);
    parentNode.add(grp);
  };

  const baseBarnacles = [
    [[-L.baseW * 0.40, L.footH + L.baseH * 0.24, L.baseD * 0.5 - 0.006 * S], [Math.PI * 0.5, 0, 0.18], 1.12],
    [[-L.baseW * 0.34, L.footH + L.baseH * 0.16, L.baseD * 0.5 - 0.006 * S], [Math.PI * 0.48, 0.12, -0.1], 0.78],
    [[L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.28, L.baseD * 0.28], [0.1, 0, -Math.PI * 0.5], 1.05],
    [[-L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.70, -L.baseD * 0.24], [-0.1, 0, Math.PI * 0.5], 0.96],
    // heavy tier
    [[L.baseW * 0.39, L.footH + L.baseH * 0.76, L.baseD * 0.5 - 0.006 * S], [Math.PI * 0.52, -0.1, 0.15], 0.92],
    [[L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.20, L.baseD * 0.19], [-0.08, 0.15, -Math.PI * 0.5], 0.74],
    [[-L.baseW * 0.36, L.footH + L.baseH * 0.34, -L.baseD * 0.5 + 0.006 * S], [-Math.PI * 0.5, 0.08, 0.1], 1.08],
    [[L.baseW * 0.24, L.footH + L.baseH * 0.22, -L.baseD * 0.5 + 0.006 * S], [-Math.PI * 0.48, -0.1, -0.14], 0.88],
    // overgrown tier
    [[-L.baseW * 0.43, L.footH + L.baseH * 0.36, L.baseD * 0.5 - 0.006 * S], [Math.PI * 0.46, -0.12, 0.22], 0.68],
    [[L.baseW * 0.33, L.footH + L.baseH * 0.68, L.baseD * 0.5 - 0.006 * S], [Math.PI * 0.5, 0.14, -0.1], 0.66],
    [[-L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.22, L.baseD * 0.24], [0.12, -0.1, Math.PI * 0.5], 0.98],
    [[L.baseW * 0.40, L.footH + L.baseH * 0.66, -L.baseD * 0.5 + 0.006 * S], [-Math.PI * 0.52, 0.12, 0.16], 0.84]
  ];

  const evalLidArchY = (zFrac) => {
    const dz = (zFrac - 0.5) * 2.0;
    const archFactor = Math.max(0, 1.0 - dz * dz);
    return L.lidH + L.archH * archFactor - 0.010 * S;
  };
  const lidBarnacles = [
    [[-L.baseW * 0.38, evalLidArchY(0.62), L.baseD * 0.62], [0.22, 0.1, 0.12], 1.15],
    [[-L.baseW * 0.29, evalLidArchY(0.55), L.baseD * 0.55], [0.10, -0.15, 0.08], 0.82],
    [[L.baseW * 0.36, evalLidArchY(0.32), L.baseD * 0.32], [-0.34, 0.12, -0.12], 1.02],
    // heavy tier
    [[-L.baseW * 0.42, evalLidArchY(0.52), L.baseD * 0.52], [0.06, 0.2, 0.16], 0.72],
    [[L.baseW * 0.26, evalLidArchY(0.24), L.baseD * 0.24], [-0.46, -0.1, -0.08], 0.86],
    [[L.baseW * 0.40, evalLidArchY(0.76), L.baseD * 0.76], [0.46, 0.14, -0.14], 0.90],
    [[-L.baseW * 0.16, evalLidArchY(0.26), L.baseD * 0.26], [-0.42, 0.08, 0.1], 0.78],
    // overgrown tier
    [[-L.baseW * 0.34, evalLidArchY(0.74), L.baseD * 0.74], [0.42, -0.12, 0.14], 0.84],
    [[L.baseW * 0.18, evalLidArchY(0.68), L.baseD * 0.68], [0.32, 0.16, -0.10], 0.74],
    [[L.baseW * 0.42, evalLidArchY(0.42), L.baseD * 0.42], [-0.18, -0.14, -0.18], 0.68]
  ];

  const baseCount = barnacleLevel === 'light' ? 4 : (barnacleLevel === 'heavy' ? 8 : baseBarnacles.length);
  const lidCount = barnacleLevel === 'light' ? 3 : (barnacleLevel === 'heavy' ? 7 : lidBarnacles.length);

  for (let i = 0; i < baseCount; i++) {
    const [pos, rot, sc] = baseBarnacles[i];
    addBarnacle(animGroup, `barnacle_base_${i + 1}`, pos, rot, sc);
  }
  for (let i = 0; i < lidCount; i++) {
    const [pos, rot, sc] = lidBarnacles[i];
    addBarnacle(lidOffset, `barnacle_lid_${i + 1}`, pos, rot, sc);
  }
  barnacleUnitGeo.dispose();
  barnaclePlugGeo.dispose();

  // 7. Asymmetric Sea-Star, Draped Wet Kelp Fronds & Overgrown Coral Horns
  if (barnacleLevel !== 'light') {
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const rStar = (i % 2 === 0 ? 0.078 : 0.030) * S;
      starPts.push([Math.cos(ang) * rStar, Math.sin(ang) * rStar]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.018 * S, 0.007 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2
    });
    const starfish = markNamedPart(makeMesh('chest_lid_starfish', starGeo, matCoral));
    starfish.position.set(L.baseW * 0.24, evalLidArchY(0.70) + 0.008 * S, L.baseD * 0.70);
    starfish.rotation.set(0.36, 0.42, -0.14);
    lidOffset.add(starfish);
    starGeo.dispose();

    const kelp1Geo = makeTaperedTube([
      [-L.baseW * 0.22, evalLidArchY(0.56) + 0.006 * S, L.baseD * 0.56],
      [-L.baseW * 0.25, evalLidArchY(0.84) + 0.014 * S, L.baseD * 0.84],
      [-L.baseW * 0.28, L.lidH * 0.52, L.baseD + 0.022 * S],
      [-L.baseW * 0.30, -0.05 * S, L.baseD + 0.026 * S]
    ], [0.024 * S, 0.028 * S, 0.022 * S, 0.009 * S], 14, 6, {
      profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1]
    });
    const kelp1 = markNamedPart(makeMesh('chest_kelp_front_drape', kelp1Geo, matKelp));
    lidOffset.add(kelp1);
    kelp1Geo.dispose();

    const kelp2Geo = makeTaperedTube([
      [L.baseW * 0.46, L.footH + L.baseH * 0.88, -L.baseD * 0.16],
      [L.baseW * 0.5 + 0.024 * S, L.footH + L.baseH * 0.62, -L.baseD * 0.10],
      [L.baseW * 0.5 + 0.028 * S, L.footH + L.baseH * 0.34, -L.baseD * 0.02],
      [L.baseW * 0.5 + 0.018 * S, L.footH + 0.03 * S, L.baseD * 0.06]
    ], [0.020 * S, 0.024 * S, 0.020 * S, 0.008 * S], 12, 6, {
      profile: 'ribbon', aspect: 0.28, normalHint: [1, 0, 0]
    });
    const kelp2 = makeMesh('chest_kelp_side_drape', kelp2Geo, matKelp);
    animGroup.add(kelp2);
    kelp2Geo.dispose();
  }

  if (barnacleLevel === 'overgrown') {
    const coralBranch1Geo = makeTaperedTube([
      [-L.baseW * 0.35, evalLidArchY(0.46) - 0.008 * S, L.baseD * 0.46],
      [-L.baseW * 0.39, evalLidArchY(0.46) + 0.065 * S, L.baseD * 0.44],
      [-L.baseW * 0.43, evalLidArchY(0.46) + 0.125 * S, L.baseD * 0.41]
    ], [0.020 * S, 0.016 * S, 0.011 * S], 10, 8, { capEnds: true });
    const coralBranch2Geo = makeTaperedTube([
      [-L.baseW * 0.38, evalLidArchY(0.46) + 0.048 * S, L.baseD * 0.44],
      [-L.baseW * 0.33, evalLidArchY(0.46) + 0.092 * S, L.baseD * 0.48],
      [-L.baseW * 0.31, evalLidArchY(0.46) + 0.132 * S, L.baseD * 0.50]
    ], [0.015 * S, 0.012 * S, 0.009 * S], 8, 8, { capEnds: true });
    const coral1 = markNamedPart(makeMesh('chest_coral_branch_main', coralBranch1Geo, matCoral));
    const coral2 = makeMesh('chest_coral_branch_sub', coralBranch2Geo, matCoral);
    lidOffset.add(coral1);
    lidOffset.add(coral2);
    coralBranch1Geo.dispose();
    coralBranch2Geo.dispose();

    const kelp3Geo = makeTaperedTube([
      [L.baseW * 0.24, evalLidArchY(0.28) + 0.004 * S, L.baseD * 0.28],
      [L.baseW * 0.26, evalLidArchY(0.08) + 0.012 * S, L.baseD * 0.08],
      [L.baseW * 0.28, L.lidH * 0.45, -0.022 * S],
      [L.baseW * 0.25, -0.06 * S, -0.026 * S]
    ], [0.022 * S, 0.026 * S, 0.020 * S, 0.008 * S], 12, 6, {
      profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, -1]
    });
    const kelp3 = makeMesh('chest_kelp_rear_drape', kelp3Geo, matKelp);
    lidOffset.add(kelp3);
    kelp3Geo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.58, 0.02 * S, L.baseD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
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