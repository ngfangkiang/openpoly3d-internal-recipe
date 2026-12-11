// Asset: mimic_ironbound_treasure_vault_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow Vaulted Mimic Chest + Skinned Tongue

export const meta = {
  id: 'mimic_ironbound_treasure_vault_chest',
  name: 'Mimic Ironbound Treasure Vault Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'trap_mimic', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mimic', 'chest', 'vault', 'ironbound', 'treasure', 'trap', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chest cavity for cursed relics, treasure pickups, or status VFX',
    top_stack: 'Top center of vaulted lid for stacking candles, keys, or small props',
    mouth_fx: 'Front jaw opening for mimic breath, drool, or ambush VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_crypt',
      options: ['ironbound_crypt', 'cursed_obsidian', 'gilded_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    mimicAwakened: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Awakened Ironbound Mimic',
      values: { colorway: 'ironbound_crypt', accentColor: '', chestWidth: 0.98, mimicAwakened: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Crypt Strongbox',
      values: { colorway: 'cursed_obsidian', accentColor: '', chestWidth: 0.76, mimicAwakened: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Roaring Vault Mimic',
      values: { colorway: 'gilded_vault', accentColor: '', chestWidth: 1.24, mimicAwakened: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Night Ambush Mimic',
      values: { colorway: 'cursed_obsidian', accentColor: '#FF3B6B', chestWidth: 1.02, mimicAwakened: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dormant Gilded Treasure Vault',
      values: { colorway: 'gilded_vault', accentColor: '#00E5FF', chestWidth: 1.12, mimicAwakened: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_vault_key',
    'cursed_gold_coin_pile',
    'wall_mounted_iron_torch',
    'spiked_dungeon_floor_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_crypt', 'cursed_obsidian', 'gilded_vault'], 'ironbound_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.76, 1.24, 0.98);
  const mimicAwakened = options.mimicAwakened !== undefined ? Boolean(options.mimicAwakened) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, mimicAwakened, openAmount, nightMode, scale: scaleVal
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
    ironbound_crypt: {
      wood: '#5E422E',
      iron: '#343B46',
      brass: '#C99848',
      gum: '#6E2232',
      tongue: '#C43A5E',
      fang: '#EDE3CF',
      gold: '#EBB63E',
      glow: '#FF9E2C'
    },
    cursed_obsidian: {
      wood: '#3E3642',
      iron: '#262B35',
      brass: '#8A95A6',
      gum: '#521C3A',
      tongue: '#A83268',
      fang: '#E2DDD5',
      gold: '#D6A64A',
      glow: '#FF3B6B'
    },
    gilded_vault: {
      wood: '#7A4929',
      iron: '#3A3E48',
      brass: '#E0AE4B',
      gum: '#782430',
      tongue: '#D44260',
      fang: '#F2EAD9',
      gold: '#F5C43B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_crypt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.60 * S;
  const wallT = 0.058 * S;
  const cavityDepth = baseH * 0.74;
  const footH = 0.044 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidWallT = 0.036 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, cavityDepth, footH, lidH, archH,
    lidWallT, lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_vault_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_velvet_gum', 'cloth_accent', {
    color: pal.gum, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTongue = makeMat('mat_mimic_tongue', 'organic_skin', {
    color: pal.tongue, roughness: 0.38, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.22
  });
  const matFang = makeMat('mat_mimic_fang', 'organic_skin', {
    color: pal.fang, roughness: 0.42, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone'
  });
  const matGold = makeMat('mat_gold_hoard', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matSclera = makeMat('mat_eye_sclera', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.06
  });
  const matPupil = makeMat('mat_eye_pupil', 'secondary_trim', {
    color: '#14161D', roughness: 0.14, metalness: 0.10
  });
  const matGlow = makeMat('mat_rune_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_crypt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vault_wood) matByName.mat_vault_wood.color.set(p.wood);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_velvet_gum) matByName.mat_velvet_gum.color.set(p.gum);
    if (matByName.mat_mimic_tongue) matByName.mat_mimic_tongue.color.set(p.tongue);
    if (matByName.mat_mimic_fang) matByName.mat_mimic_fang.color.set(p.fang);
    if (matByName.mat_gold_hoard) matByName.mat_gold_hoard.color.set(p.gold);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, 0.24);
      setNightEmissive(matByName.mat_rune_core, gHex, 1.45);
    }
  });

  // 1. Hollow Recessed Vault Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('vault_chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior velvet floor lining (doubles as mimic lower gum bed)
  const liningGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.022 * S, L.innerD - 0.016 * S, 0.008 * S, 1, 2.4);
  const liningMesh = makeMesh('vault_interior_lining', liningGeo, matVelvet);
  liningMesh.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // 2. Heavy Iron Plinth Feet, Corner Brackets, Belly Straps & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.footH, 0.125 * S, 0.012 * S, 2, 2.4, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.016 * S, 0.062 * S, 0.011 * S, 2, 2.6));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const clawGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.024 * S, 0.006 * S], [0.018 * S, 0.036 * S], [0.008 * S, 0.068 * S], [0, 0.082 * S]],
    7
  ));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.056 * S);
      const fz = sz * (L.baseD * 0.5 - 0.056 * S);

      const foot = makeMesh(`vault_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const post = makeMesh(`vault_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(post);

      for (const [ri, ryFrac] of [0.22, 0.80].entries()) {
        const rivet = makeMesh(`vault_corner_rivet_${tag}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }

      if (mimicAwakened) {
        const claw = makeMesh(`mimic_foot_claw_${tag}`, clawGeo, matIron);
        claw.position.set(fx + sx * 0.032 * S, L.footH * 0.42, fz + sz * 0.038 * S);
        claw.rotation.set(sz * 1.18, 0, -sx * 0.55);
        animGroup.add(claw);
      }
    }
  }
  footGeo.dispose(); cornerPostGeo.dispose(); clawGeo.dispose();

  // Lower iron plinth trim bands (front & back, plus vertical reinforcement ribs)
  const frontBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.09 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [si, sz] of [-1, 1].entries()) {
    const band = makeMesh(`vault_lower_band_${si}`, frontBandGeo, matIron);
    band.position.set(0, L.footH + 0.036 * S, sz * (L.baseD * 0.5 + 0.008 * S));
    animGroup.add(band);
  }
  frontBandGeo.dispose();

  // Rear heavy vault reinforcement plate & 3 forged barrel hinges (back_34 polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, L.baseH * 0.54, 0.022 * S, 0.007 * S, 1, 2.6));
  const backPlate = makeMesh('vault_back_reinforce_plate', backPlateGeo, matIron);
  backPlate.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.072 * S, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const [hi, hx] of [-L.baseW * 0.30, 0, L.baseW * 0.30].entries()) {
    const barrel = makeMesh(`vault_hinge_barrel_${hi}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);

    const strap = makeMesh(`vault_hinge_strap_${hi}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.078 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(strap);

    const hRivet = makeMesh(`vault_hinge_rivet_${hi}`, rivetGeo, matBrass);
    hRivet.position.set(hx, L.lidHingeY - 0.115 * S, L.lidHingeZ - 0.022 * S);
    animGroup.add(hRivet);
  }
  hingeBarrelGeo.dispose(); hingeStrapGeo.dispose();

  // Side forged iron escutcheons & pull rings
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.14 * S, 0.16 * S, 0.008 * S, 1, 2.6));
  const rHandle = 0.056 * S;
  const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`vault_side_plate_${sTag}`, sidePlateGeo, matIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const ring = makeMesh(`vault_side_handle_${sTag}`, handleRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(ring);
  }
  sidePlateGeo.dispose(); handleRingGeo.dispose();

  // 3. Front Vault Lock Escutcheon, Glowing Rune Gem & Stenciled Seal Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.088 * S, 0.064 * S],
      [0.088 * S, 0.064 * S],
      [0.072 * S, -0.068 * S],
      [0, -0.106 * S],
      [-0.072 * S, -0.068 * S]
    ],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('vault_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.016 * S, 8));
  const lockBezel = makeMesh('vault_lock_bezel', lockBezelGeo, matBrass);
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(0, L.lidHingeY - 0.050 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('vault_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, L.lidHingeY - 0.050 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matVaultSealDecal = makeCanvasDecal('mat_vault_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A201A';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#EBB63E';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT IX', w * 0.5, h * 0.52, w - 52);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('vault_front_seal_decal', baseMesh, matVaultSealDecal, [0.24 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.098 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Treasure Hoard (Coins, Bullion Bars & Faceted Gems)
  const moundGeo = makeSmoothBlob(L.innerW * 0.30, {
    wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.2, scaleX: 1.28, scaleY: 0.38, scaleZ: 0.72, seed: 11
  });
  const mound = markNamedPart(makeMesh('vault_coin_hoard', moundGeo, matGold));
  mound.position.set(0, L.cavityFloorY + 0.068 * S, -0.02 * S);
  animGroup.add(mound);
  moundGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.052 * S, 0.006 * S, 1, 2.8, 0.84));
  for (const [bi, bx, bz, rotY] of [
    [1, -L.innerW * 0.24, -0.06 * S, 0.35],
    [2, L.innerW * 0.22, -0.05 * S, -0.42]
  ]) {
    const bar = makeMesh(`vault_gold_bar_${bi}`, barGeo, matGold);
    bar.position.set(bx, L.cavityFloorY + 0.095 * S, bz);
    bar.rotation.set(0.06, rotY, 0.04);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  for (const [gi, gx, gy, gz] of [
    [1, -0.15 * S, 0.105 * S, 0.04 * S],
    [2, 0.14 * S, 0.112 * S, -0.04 * S],
    [3, 0.02 * S, 0.125 * S, 0.01 * S]
  ]) {
    const gem = makeMesh(`vault_hoard_gem_${gi}`, hoardGemGeo, matGlow, false);
    gem.position.set(gx, L.cavityFloorY + gy, gz);
    gem.rotation.set(0.35 * gi, 0.8 * gi, 0.22 * gi);
    animGroup.add(gem);
  }
  hoardGemGeo.dispose();

  // 5. Hinged Hollow Vaulted Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true,
    wallThickness: L.lidWallT
  });
  const lidMesh = markNamedPart(makeMesh('vault_chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // 3 Hollow Vaulted Iron Bands (left, center, right) + Top Spine Rivets
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [-L.baseW * 0.34, 0, L.baseW * 0.34].entries()) {
    const band = makeMesh(`vault_lid_band_${bi}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rzFrac] of [0.20, 0.50, 0.80].entries()) {
      const archFactor = Math.sin(rzFrac * Math.PI);
      const ry = L.lidH + archFactor * (L.archH + 0.016 * S);
      const rz = rzFrac * L.baseD;
      const topRivet = makeMesh(`vault_lid_rivet_${bi}_${ri}`, rivetGeo, matBrass);
      topRivet.position.set(bx, ry, rz);
      lidOffset.add(topRivet);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  // Front Iron Hasp Latch on Lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.098 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('vault_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 6. Mimic Awakened Organic Anatomy (Fangs, Peering Eyes, Skinned Curled Tongue)
  if (mimicAwakened) {
    const fangGeo = makeLatheProfile(
      [[0, 0], [0.024 * S, 0.008 * S], [0.020 * S, 0.042 * S], [0.011 * S, 0.088 * S], [0, 0.118 * S]],
      8
    );

    const fangCount = Math.max(5, Math.round(chestWidth * 6));
    const fangSpanW = L.innerW - 0.06 * S;
    for (let i = 0; i < fangCount; i++) {
      const u = fangCount === 1 ? 0.5 : i / (fangCount - 1);
      const fx = (u - 0.5) * fangSpanW;
      const jitter = 0.86 + rand() * 0.28;
      const tiltZ = (rand() - 0.5) * 0.14;

      // Lower jaw fangs (pointing +Y from front inner rim)
      const lowerFang = makeMesh(`mimic_fang_lower_${i}`, fangGeo, matFang);
      lowerFang.position.set(fx, L.lidHingeY - 0.018 * S, L.baseD * 0.5 - L.wallT * 0.65);
      lowerFang.scale.set(0.88, jitter, 0.88);
      lowerFang.rotation.set(0.10, 0, tiltZ);
      animGroup.add(lowerFang);

      // Upper jaw fangs (pointing -Y from lid front inner rim, staggered X)
      const upperFang = makeMesh(`mimic_fang_upper_${i}`, fangGeo, matFang);
      const ux = fx + (i % 2 === 0 ? 0.014 * S : -0.014 * S);
      upperFang.position.set(ux, 0.016 * S, L.baseD - L.lidWallT * 0.85);
      upperFang.scale.set(0.94, jitter * 1.08, 0.94);
      upperFang.rotation.set(Math.PI - 0.12, 0, -tiltZ);
      lidOffset.add(upperFang);
    }

    // Side molar fangs along left/right inner rims
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      for (const [si, fz] of [0.10 * S, -0.06 * S].entries()) {
        const sideFang = makeMesh(`mimic_fang_side_${sTag}_${si}`, fangGeo, matFang);
        sideFang.position.set(sx * (L.baseW * 0.5 - L.wallT * 0.65), L.lidHingeY - 0.016 * S, fz);
        sideFang.scale.set(0.82, 0.86, 0.82);
        sideFang.rotation.set(0, 0, -sx * 0.12);
        animGroup.add(sideFang);
      }
    }
    fangGeo.dispose();

    // Asymmetric Peering Mimic Eyes embedded on Front Vaulted Lid Brow
    const eyeSpecs = [
      { tag: 'hero', x: -0.14 * S, y: L.lidH * 0.58, z: L.baseD + 0.008 * S, rEye: 0.052 * S },
      { tag: 'mid', x: 0.15 * S, y: L.lidH * 0.52, z: L.baseD + 0.006 * S, rEye: 0.042 * S },
      { tag: 'small', x: 0.27 * S, y: L.lidH * 0.72, z: L.baseD - 0.010 * S, rEye: 0.028 * S }
    ];
    for (const es of eyeSpecs) {
      const socketGeo = new THREE.TorusGeometry(es.rEye * 1.06, es.rEye * 0.24, 8, 16);
      const socketRing = makeMesh(`mimic_eye_socket_${es.tag}`, socketGeo, matVelvet);
      socketRing.position.set(es.x, es.y, es.z);
      lidOffset.add(socketRing);
      socketGeo.dispose();

      const scleraGeo = new THREE.SphereGeometry(es.rEye, 12, 10);
      const sclera = makeMesh(`mimic_eye_sclera_${es.tag}`, scleraGeo, matSclera);
      sclera.position.set(es.x, es.y, es.z + es.rEye * 0.10);
      sclera.scale.set(1.0, 0.92, 0.72);
      lidOffset.add(sclera);
      scleraGeo.dispose();

      const irisGeo = new THREE.SphereGeometry(es.rEye * 0.62, 10, 8);
      const iris = makeMesh(`mimic_eye_iris_${es.tag}`, irisGeo, matGlow, false);
      iris.position.set(es.x, es.y, es.z + es.rEye * 0.42);
      iris.scale.set(1.0, 0.92, 0.55);
      lidOffset.add(iris);
      irisGeo.dispose();

      const pupilGeo = new THREE.BoxGeometry(es.rEye * 0.22, es.rEye * 0.72, es.rEye * 0.20);
      const pupil = makeMesh(`mimic_eye_pupil_${es.tag}`, pupilGeo, matPupil, false);
      pupil.position.set(es.x, es.y, es.z + es.rEye * 0.72);
      lidOffset.add(pupil);
      pupilGeo.dispose();
    }

    // Skinned Curled Mimic Tongue (tucks cleanly inside cavity when lid closed, lolls out when open)
    const reach = openAmount >= 0.22 ? clamp((openAmount - 0.15) / 0.85, 0.25, 1.0, 0.5) : 0.0;
    const tBaseY = L.cavityFloorY + 0.115 * S;
    const tonguePts = reach > 0
      ? [
          [0, tBaseY, -0.06 * S],
          [0.02 * S, tBaseY + 0.055 * S, L.baseD * 0.24],
          [-0.03 * S, L.lidHingeY + 0.025 * S, L.baseD * 0.5 + 0.12 * S * reach],
          [0.05 * S, L.lidHingeY - 0.075 * S * reach, L.baseD * 0.5 + 0.26 * S * reach],
          [0.09 * S, L.lidHingeY - 0.035 * S * reach, L.baseD * 0.5 + 0.34 * S * reach]
        ]
      : [
          [0, tBaseY, -0.08 * S],
          [0.03 * S, tBaseY + 0.035 * S, 0.04 * S],
          [-0.02 * S, tBaseY + 0.045 * S, 0.14 * S],
          [-0.06 * S, tBaseY + 0.025 * S, 0.08 * S]
        ];
    const tongueRadii = reach > 0
      ? [0.068 * S, 0.062 * S, 0.052 * S, 0.036 * S, 0.016 * S]
      : [0.062 * S, 0.054 * S, 0.042 * S, 0.018 * S];

    const tongueRig = makeSkinnedTube('mimic_tongue', tonguePts, tongueRadii, matTongue, {
      boneCount: 3,
      bonePrefix: 'tongue',
      parent: animGroup,
      profile: 'ribbon',
      aspect: 0.44,
      normalHint: [0, 1, 0],
      tubularSeg: 18,
      radialSeg: 10
    });
    if (tongueRig && tongueRig.bones) {
      tongueRig.bones.forEach((b, idx) => {
        if (idx === 0) markNamedPart(b);
        registerJoint(b, {
          role: 'mimic_tongue',
          kind: 'skinned_bone',
          order: 'XYZ',
          axes: ['x', 'y', 'z'],
          limitsDeg: { x: [-35, 35], y: [-40, 40], z: [-25, 25] }
        });
      });
    }
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('mouth_fx', animGroup, [0, L.lidHingeY + 0.02 * S, L.baseD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_mimic_chest_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_mimic_chest_lid',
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