// Asset: dungeon_treasure_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_treasure_chest',
  name: 'Dungeon Treasure Chest',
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
  sceneTags: ['dungeon', 'chest', 'treasure', 'prop', 'fantasy', 'loot', 'vault'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of chest cavity for main loot drops or glowing relic pickups',
    slot_1: 'Left interior velvet slot for keys, potions, or coin pouches',
    slot_2: 'Right interior velvet slot for goblets, gems, or relics',
    top_stack: 'Top crown of vaulted lid for stacking candles, scrolls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'gilded_pirate']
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
      max: 1.22,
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
      label: 'Royal Oak Vault Chest',
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.94, bandCount: 2, hasTreasureHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'ironbound_crypt', accentColor: '', chestWidth: 0.72, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Pirate Coffer',
      values: { colorway: 'gilded_pirate', accentColor: '', chestWidth: 1.22, bandCount: 3, hasTreasureHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Crypt Chest',
      values: { colorway: 'ironbound_crypt', accentColor: '#00E5FF', chestWidth: 0.96, bandCount: 3, hasTreasureHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'gilded_pirate', accentColor: '#FF9E2C', chestWidth: 1.12, bandCount: 3, hasTreasureHoard: false, openAmount: 0.3, nightMode: false }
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
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'gilded_pirate'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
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
    royal_oak:       { wood: '#8E5B32', trim: '#D4A24C', iron: '#3A414A', velvet: '#7C2032', gold: '#F2B83B', gem: '#FF3B6B' },
    ironbound_crypt: { wood: '#584436', trim: '#98A4B3', iron: '#2D333D', velvet: '#2C3A5E', gold: '#DDA94B', gem: '#00E5FF' },
    gilded_pirate:   { wood: '#6E3E22', trim: '#E5B649', iron: '#46372C', velvet: '#245B43', gold: '#FFCA3A', gem: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.38 * S;
  const baseD = 0.56 * S;
  const footH = 0.040 * S;
  const wallThick = 0.056 * S;
  const lidH = 0.14 * S;
  const archH = 0.125 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHinge = 0.018 * S;
  const rHandle = 0.054 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, lidH, archH,
    lidHingeY, lidHingeZ, rRivet, rHinge, rHandle, bandCount, hasTreasureHoard
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8B6224';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.5 + 26, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.lineTo(w * 0.5 - 26, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + sx * 70, h * 0.5, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  // Primary: Hollow upward-opening chest base + velvet cavity liner
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.74, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(
    L.baseW - L.wallThick * 2 - 0.016 * S,
    0.024 * S,
    L.baseD - L.wallThick * 2 - 0.016 * S,
    0.008 * S, 1, 2.4
  );
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.footH + L.baseH * 0.26 + 0.012 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Secondary: Feet, corner brackets, skirt rails, and side carry handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.014 * S, 2, 2.45, 0.92));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.016 * S, 0.056 * S, 0.011 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const [ri, ry] of [L.footH + L.baseH * 0.18, L.footH + L.baseH * 0.82].entries()) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${ri + 1}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.13 * S, 0.008 * S, 1, 2.6));
    const sidePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matTrim);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const handleRing = makeMesh(`chest_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16), matIron);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const skirtFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.11 * S, 0.036 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  for (const [si, sz] of [-1, 1].entries()) {
    const skirt = makeMesh(`chest_skirt_fb_${si + 1}`, skirtFBGeo, matIron);
    skirt.position.set(0, L.footH + 0.022 * S, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(skirt);
  }
  skirtFBGeo.dispose();

  const bandXs = L.bandCount === 3
    ? [-L.baseW * 0.34, 0, L.baseW * 0.34]
    : [-L.baseW * 0.30, L.baseW * 0.30];

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.008 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.088 * S, 12);

  for (const [bIdx, bx] of bandXs.entries()) {
    // Back strap + rear hinge knuckle (back_34 mechanical detail)
    const backStrap = makeMesh(`chest_back_strap_${bIdx + 1}`, baseStrapGeo, matTrim);
    backStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(backStrap);

    const knuckle = makeMesh(`chest_hinge_knuckle_${bIdx + 1}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const backRivet = makeMesh(`chest_back_rivet_${bIdx + 1}`, rivetGeo, matGold);
    backRivet.position.set(bx, L.footH + L.baseH * 0.30, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(backRivet);

    // Front vertical straps on outer bands (center front reserved for lock plate & crest decal)
    if (Math.abs(bx) > 0.01) {
      const frontStrap = makeMesh(`chest_front_strap_${bIdx + 1}`, baseStrapGeo, matTrim);
      frontStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.008 * S);
      animGroup.add(frontStrap);

      const frontRivet = makeMesh(`chest_front_rivet_${bIdx + 1}`, rivetGeo, matGold);
      frontRivet.position.set(bx, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.018 * S);
      animGroup.add(frontRivet);
    }
  }
  baseStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  // Front lock escutcheon, glowing gem focal affordance & crest decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078 * S, 0.060 * S], [0.078 * S, 0.060 * S], [0.062 * S, -0.068 * S], [0, -0.102 * S], [-0.062 * S, -0.068 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const gemBezel = makeMesh('chest_lock_bezel', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 16), matGold);
  gemBezel.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(gemBezel);

  const lockGem = markNamedPart(makeMesh('chest_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0))), matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(lockGem);

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior treasure hoard (structure toggle)
  if (L.hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.32, scaleY: 0.40, scaleZ: 0.74, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.56, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.038 * S, 0.056 * S, 0.007 * S, 1, 2.8, 0.84));
    for (const [ii, ix, iy, iz, ry] of [
      [1, -L.baseW * 0.20, L.footH + L.baseH * 0.68, 0.05 * S, 0.35],
      [2, -L.baseW * 0.14, L.footH + L.baseH * 0.71, -0.04 * S, -0.42]
    ]) {
      const ingot = makeMesh(`chest_gold_ingot_${ii}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.034 * S, 0.012 * S], [0.011 * S, 0.026 * S],
      [0.010 * S, 0.058 * S], [0.042 * S, 0.072 * S], [0.046 * S, 0.105 * S],
      [0.036 * S, 0.105 * S], [0.028 * S, 0.078 * S], [0, 0.076 * S]
    ], 16);
    const chalice = markNamedPart(makeMesh('chest_golden_chalice', chaliceGeo, matGold));
    chalice.position.set(L.baseW * 0.18, L.footH + L.baseH * 0.65, -0.02 * S);
    chalice.rotation.set(0.22, 0.4, -0.35);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
    for (const [gi, gx, gy, gz] of [
      [1, -0.10, 0.06, 0.06],
      [2, 0.09, 0.07, 0.04],
      [3, -0.01, 0.09, -0.05]
    ]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, gemGeo, matGem, false);
      g.position.set(gx * S, L.footH + L.baseH * 0.68 + gy * S, gz * S);
      g.rotation.set(0.35 * gi, 0.65 * gi, 0.25 * gi);
      animGroup.add(g);
    }
    gemGeo.dispose();
  }

  // Zeroed hinge lid hierarchy (openAmount sunk into lid_open_offset)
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
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S,
    L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));

  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    // Top-down polish: domed crown rivets on each vaulted band
    for (const [ri, rz] of [-0.14 * S, 0, 0.14 * S].entries()) {
      const topRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${ri + 1}`, rivetGeo, matGold);
      const yLift = rz === 0 ? 0.018 * S : -0.012 * S;
      topRivet.position.set(bx, L.lidH + L.archH + yLift, L.baseD * 0.5 + rz);
      lidOffset.add(topRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Top-down spine ridge bar spanning across the lid crown
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, 0.022 * S, 0.034 * S, 0.007 * S, 1, 2.6));
  const spineBar = makeMesh('chest_lid_spine', spineGeo, matIron);
  spineBar.position.set(0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
  lidOffset.add(spineBar);
  spineGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.102 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.footH + L.baseH * 0.58, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.footH + L.baseH * 0.58, -0.02 * S], [0, 0, 0], {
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