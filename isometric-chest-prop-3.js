// Asset: isometric_chest_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Isometric-readable hollow treasure chest with vaulted lid hinge, 2-3 forged straps,
// rear hinge knuckles, heraldic front decal, glowing lock gem, and toggleable velvet-lined treasure hoard.

export const meta = {
  id: 'isometric_chest_prop',
  name: 'Isometric Treasure Chest Prop',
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
    interior_socket: 'Center cavity anchor for hero loot drops or glowing relic pickups',
    slot_1: 'Left interior cavity slot for secondary small pickups',
    slot_2: 'Right interior cavity slot for secondary small pickups',
    top_stack: 'Top crown of lid for stacking candles, scrolls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'obsidian_vault', 'emerald_relic']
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Chest',
      values: { colorway: 'royal_oak', chestWidth: 0.94, bandCount: 2, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'obsidian_vault', chestWidth: 0.72, bandCount: 2, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Emerald Coffer',
      values: { colorway: 'emerald_relic', chestWidth: 1.22, bandCount: 3, hasTreasureHoard: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Vault',
      values: { colorway: 'obsidian_vault', chestWidth: 0.98, bandCount: 3, hasTreasureHoard: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Triple-Band Reliquary',
      values: { colorway: 'emerald_relic', chestWidth: 1.12, bandCount: 3, hasTreasureHoard: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'gold_coin_pouch',
    'wooden_dungeon_crate',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'obsidian_vault', 'emerald_relic'], 'royal_oak');
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, chestWidth, bandCount, hasTreasureHoard, openAmount, nightMode, scale: scaleVal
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
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      trim: '#D4A24C',
      iron: '#3A414A',
      velvet: '#9E2A3B',
      gold: '#F2B83B',
      gem: '#FF3B6B',
      crestBg: '#3B2314'
    },
    obsidian_vault: {
      wood: '#4E5461',
      woodDark: '#333842',
      trim: '#A8B6C8',
      iron: '#262B33',
      velvet: '#2B3E78',
      gold: '#E3B958',
      gem: '#00E5FF',
      crestBg: '#1F242E'
    },
    emerald_relic: {
      wood: '#7A5434',
      woodDark: '#52361F',
      trim: '#E0B24C',
      iron: '#2F463B',
      velvet: '#1F6B4E',
      gold: '#FFCA3A',
      gem: '#38E58D',
      crestBg: '#1B3A2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const wallT = 0.056 * S;
  const footH = 0.042 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2.15;
  const innerD = baseD - wallT * 2.15;
  const cavityFloorY = footH + baseH * 0.27;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH, lidH, archH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, smooth, bandCount
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: pal.gem,
    roughness: 0.12,
    metalness: 0.14,
    emissive: pal.gem,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.gem,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.gem,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_wood_dark) matByName.mat_chest_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_chest_gem, p.gem, 0.22);
      setNightEmissive(matByName.mat_chest_gem, p.gem, 1.45);
    }
  });

  // 1. Primary Hollow Chest Base & Plinth
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.73, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.96, L.footH * 0.72, L.baseD * 0.94, 0.012 * S, 2, L.smooth));
  const plinthMesh = makeMesh('chest_plinth_skirt', plinthGeo, matWoodDark);
  plinthMesh.position.set(0, L.footH * 0.62, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW * 0.96, 0.028 * S, L.innerD * 0.96, 0.010 * S, 2, 2.2);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // 2. Chunky Corner Feet, Armored Corner Posts, Side Ring Handles & Base Straps
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH + 0.008 * S, 0.12 * S, 0.014 * S, 2, L.smooth, 0.92));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.014 * S, 0.062 * S, 0.012 * S, 2, L.smooth));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.80]]) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${ryIdx}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.16 * S, 0.008 * S, 1, L.smooth));
    const handlePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matIron);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const rHandle = 0.058 * S;
    const ringGeo = new THREE.TorusGeometry(rHandle, 0.013 * S, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matTrim));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
    ringGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const bandXs = L.bandCount === 3 ? [-L.baseW * 0.33, 0, L.baseW * 0.33] : [-L.baseW * 0.30, L.baseW * 0.30];
  const baseBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.012 * S, 0.022 * S, 0.006 * S, 1, L.smooth));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.082 * S, 10);

  for (const [idx, bx] of bandXs.entries()) {
    const bNum = idx + 1;
    if (Math.abs(bx) > 0.05 * S) {
      const fBand = makeMesh(`chest_base_band_f_${bNum}`, baseBandGeo, matIron);
      fBand.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.006 * S);
      animGroup.add(fBand);
    }
    const bBand = makeMesh(`chest_base_band_b_${bNum}`, baseBandGeo, matIron);
    bBand.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(bBand);

    const knuckle = makeMesh(`chest_hinge_knuckle_${bNum}`, hingeKnuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  baseBandGeo.dispose();
  hingeKnuckleGeo.dispose();

  // 3. Front Lock Escutcheon, Glowing Gem Affordance & Heraldic Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.082 * S, 0.068 * S],
      [0.082 * S, 0.068 * S],
      [0.068 * S, -0.062 * S],
      [0, -0.105 * S],
      [-0.068 * S, -0.062 * S]
    ],
    0.026 * S,
    0.007 * S,
    { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.022 * S, 0.046 * S, 0.012 * S, 0.005 * S, 1, 2.2);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.095 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.029 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = pal.gold;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 26);
    ctx2d.lineTo(w * 0.5 + 28, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 26);
    ctx2d.lineTo(w * 0.5 - 28, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.gem;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Interior Treasure Hoard (Coins, Ingots, Chalice & Gems)
  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.31, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.32, scaleY: 0.36, scaleZ: 0.72, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.075 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.056 * S, 0.007 * S, 1, 2.5, 0.80));
    const ingotLayout = [
      [-0.18 * S, 0.015 * S, 0.05 * S, 0.12],
      [-0.06 * S, 0.015 * S, -0.06 * S, -0.18],
      [-0.12 * S, 0.051 * S, -0.01 * S, 0.06]
    ];
    for (const [iIdx, [ix, iy, iz, iry]] of ingotLayout.entries()) {
      const ingot = makeMesh(`chest_gold_ingot_${iIdx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, L.cavityFloorY + 0.095 * S + iy, iz);
      ingot.rotation.y = iry + (rand() - 0.5) * 0.08;
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.036 * S, 0.012 * S],
      [0.012 * S, 0.024 * S],
      [0.011 * S, 0.068 * S],
      [0.044 * S, 0.092 * S],
      [0.050 * S, 0.135 * S],
      [0.042 * S, 0.135 * S],
      [0.035 * S, 0.098 * S],
      [0, 0.092 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_royal_chalice', chaliceGeo, matTrim));
    chalice.position.set(L.innerW * 0.24, L.cavityFloorY + 0.088 * S, -0.02 * S);
    chalice.rotation.set(0.14, 0.4, -0.18);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const gemSpots = [
      [-0.08 * S, 0.155 * S, 0.07 * S],
      [0.10 * S, 0.165 * S, 0.05 * S],
      [0.01 * S, 0.180 * S, -0.03 * S]
    ];
    for (const [gIdx, [gx, gy, gz]] of gemSpots.entries()) {
      const gMesh = makeMesh(`chest_hoard_gem_${gIdx + 1}`, hoardGemGeo, matGem, false);
      gMesh.position.set(gx, L.cavityFloorY + gy, gz);
      gMesh.rotation.set(0.35 * (gIdx + 1), 0.72 * (gIdx + 1), 0.22 * (gIdx + 1));
      animGroup.add(gMesh);
    }
    hoardGemGeo.dispose();
  }

  // 5. Zeroed Hinged Vaulted Hollow Lid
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
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S,
    0.076 * S,
    L.lidH + 0.016 * S,
    L.baseD + 0.026 * S,
    L.baseD + 0.030 * S,
    L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));

  for (const [idx, bx] of bandXs.entries()) {
    const bNum = idx + 1;
    const band = makeMesh(`chest_lid_band_${bNum}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const crownRivet = makeMesh(`chest_lid_rivet_top_${bNum}`, rivetGeo, matGold);
    crownRivet.position.set(bx, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
    lidOffset.add(crownRivet);

    const frontRivet = makeMesh(`chest_lid_rivet_f_${bNum}`, rivetGeo, matGold);
    frontRivet.position.set(bx, L.lidH * 0.62, L.baseD + 0.016 * S);
    lidOffset.add(frontRivet);

    const backRivet = makeMesh(`chest_lid_rivet_b_${bNum}`, rivetGeo, matGold);
    backRivet.position.set(bx, L.lidH * 0.62, -0.016 * S);
    lidOffset.add(backRivet);
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  const crownMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, L.smooth));
  const crownMedallion = markNamedPart(makeMesh('chest_lid_crown_plate', crownMedallionGeo, matIron));
  crownMedallion.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crownMedallion);
  crownMedallionGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.105 * S, 0.026 * S, 0.009 * S, 2, L.smooth));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.cavityFloorY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.cavityFloorY + 0.10 * S, 0], [0, 0, 0], {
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
  addAutoCollider(lidOffset, {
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