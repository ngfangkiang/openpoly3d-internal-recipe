// Asset: iron_banded_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'iron_banded_chest',
  name: 'Iron Banded Chest',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'lockable_hardware', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chest', 'iron', 'banded', 'strongbox', 'medieval', 'loot', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for loot drops, relics, or glowing status effects',
    top_stack: 'Crown of vaulted lid for stacking lanterns, maps, or small props',
    slot_1: 'Front-left interior slot for keys, potions, or coin pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_oak',
      options: ['forged_oak', 'crypt_ash', 'crimson_vault']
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
      max: 1.24,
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
      label: 'Forged Oak Strongbox',
      values: { colorway: 'forged_oak', accentColor: '', chestWidth: 0.94, bandCount: 3, hasLootHoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Coffer',
      values: { colorway: 'crypt_ash', accentColor: '', chestWidth: 0.72, bandCount: 2, hasLootHoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vault Chest',
      values: { colorway: 'crimson_vault', accentColor: '', chestWidth: 1.24, bandCount: 4, hasLootHoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Runed Crypt Chest',
      values: { colorway: 'crypt_ash', accentColor: '#00E5FF', chestWidth: 0.98, bandCount: 3, hasLootHoard: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Twin-Band Trunk',
      values: { colorway: 'forged_oak', accentColor: '#FF9E2C', chestWidth: 1.12, bandCount: 2, hasLootHoard: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'iron_bound_barrel',
    'wall_mounted_torch',
    'gold_coin_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_oak', 'crypt_ash', 'crimson_vault'], 'forged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.24, 0.94);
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
    forged_oak:    { wood: '#8C5B34', woodDark: '#633E22', velvet: '#7D2430', iron: '#3A414C', steel: '#8B96A4', brass: '#D4A24C', gold: '#F2BC3D', gem: '#FF9E2C' },
    crypt_ash:     { wood: '#5B4B3E', woodDark: '#3E332B', velvet: '#2E3B56', iron: '#2C323B', steel: '#7D8A99', brass: '#B89B5E', gold: '#DFB149', gem: '#00E5FF' },
    crimson_vault: { wood: '#6E3524', woodDark: '#4D2216', velvet: '#9C2736', iron: '#34363D', steel: '#9AA4B2', brass: '#E2B24C', gold: '#FFCA3A', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const L = strictLayout({
    baseW: chestWidth,
    baseH: 0.39,
    baseD: 0.56,
    footH: 0.044,
    wallT: 0.048,
    lidH: 0.13,
    archH: 0.135,
    bandW: 0.068,
    bandThick: 0.018,
    cornerW: 0.056,
    rRivet: 0.011,
    rHandle: 0.054,
    rHingePin: 0.015,
    lidHingeY: 0.044 + 0.39,
    lidHingeZ: -0.56 * 0.5,
    bandCount,
    hasLootHoard
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_chest_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_wood_dark) matByName.mat_chest_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_steel) matByName.mat_chest_steel.color.set(p.steel);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.4);
    }
  });

  // --- Primary Base Cavity ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.014, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bottom timber plinth trim & horizontal plank grooves
  const plinthGeo = makeRoundedBox(L.baseW + 0.024, 0.036, L.baseD + 0.024, 0.008, 2, 2.4);
  const plinthMesh = makeMesh('chest_base_plinth', plinthGeo, matWoodDark);
  plinthMesh.position.set(0, L.footH + 0.016, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const fbPlankGeo = makeRoundedBox(L.baseW - 0.06, 0.012, 0.012, 0.004, 1, 2.5);
  const sidePlankGeo = makeRoundedBox(0.012, 0.012, L.baseD - 0.06, 0.004, 1, 2.5);
  for (const [rowIdx, frac] of [0.34, 0.64].entries()) {
    const py = L.footH + L.baseH * frac;
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`chest_plank_fb_${rowIdx}_${sz > 0 ? 'f' : 'b'}`, fbPlankGeo, matWoodDark);
      rib.position.set(0, py, sz * (L.baseD * 0.5 + 0.003));
      animGroup.add(rib);
    }
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`chest_plank_side_${rowIdx}_${sx > 0 ? 'l' : 'r'}`, sidePlankGeo, matWoodDark);
      rib.position.set(sx * (L.baseW * 0.5 + 0.003), py, 0);
      animGroup.add(rib);
    }
  }
  fbPlankGeo.dispose();
  sidePlankGeo.dispose();

  // --- Corner Feet, Heavy Iron Corner Brackets & Rim Trim ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH + 0.012, 0.115, 0.014, 2, 2.6, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW, L.baseH + 0.016, L.cornerW, 0.010, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052), L.footH * 0.5 + 0.004, sz * (L.baseD * 0.5 - 0.052));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_bracket_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.014), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014));
      animGroup.add(post);

      for (const [rvIdx, rvFrac] of [0.20, 0.50, 0.82].entries()) {
        const rvF = makeMesh(`chest_corner_rivet_z_${tag}_${rvIdx}`, rivetGeo, matSteel);
        rvF.position.set(sx * (L.baseW * 0.5 - 0.012), L.footH + L.baseH * rvFrac, sz * (L.baseD * 0.5 + 0.015));
        animGroup.add(rvF);

        const rvX = makeMesh(`chest_corner_rivet_x_${tag}_${rvIdx}`, rivetGeo, matSteel);
        rvX.position.set(sx * (L.baseW * 0.5 + 0.015), L.footH + L.baseH * rvFrac, sz * (L.baseD * 0.5 - 0.012));
        animGroup.add(rvX);
      }
    }
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Horizontal upper & lower iron rim rails on front/back/sides
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022, 0.032, 0.018, 0.005, 1, 2.8));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.032, L.baseD + 0.022, 0.005, 1, 2.8));
  for (const sz of [-1, 1]) {
    const rimTop = makeMesh(`chest_rim_top_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matIron);
    rimTop.position.set(0, L.lidHingeY - 0.020, sz * (L.baseD * 0.5 + 0.009));
    animGroup.add(rimTop);
  }
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`chest_rim_side_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matIron);
    rimSide.position.set(sx * (L.baseW * 0.5 + 0.009), L.lidHingeY - 0.020, 0);
    animGroup.add(rimSide);
  }
  rimFBGeo.dispose();
  rimSideGeo.dispose();

  // --- Parametric Vertical Iron Bands (2, 3, or 4) + Rear Hinge Straps ---
  const bandXs = [];
  const halfSpan = L.baseW * 0.34;
  for (let i = 0; i < L.bandCount; i++) {
    const t = L.bandCount === 1 ? 0.5 : i / (L.bandCount - 1);
    bandXs.push(-halfSpan + t * (halfSpan * 2));
  }

  const baseBandVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandW, L.baseH + 0.018, L.bandThick, 0.005, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, L.bandW * 1.18, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);

  for (const [bIdx, bx] of bandXs.entries()) {
    for (const sz of [-1, 1]) {
      const band = makeMesh(`chest_base_band_${bIdx}_${sz > 0 ? 'f' : 'b'}`, baseBandVertGeo, matIron);
      band.position.set(bx, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.011));
      animGroup.add(band);

      for (const [rIdx, rFrac] of [0.18, 0.48, 0.78].entries()) {
        const stud = makeMesh(`chest_band_stud_${bIdx}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
        stud.position.set(bx, L.footH + L.baseH * rFrac, sz * (L.baseD * 0.5 + 0.021));
        animGroup.add(stud);
      }
    }

    const knuckle = makeMesh(`chest_rear_hinge_${bIdx}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.014);
    animGroup.add(knuckle);
  }
  baseBandVertGeo.dispose();
  hingeKnuckleGeo.dispose();

  // --- Side Forged Carry Handles ---
  const handlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055, 0.048], [0.055, 0.048], [0.068, 0], [0.042, -0.052], [-0.042, -0.052], [-0.068, 0]],
    0.018, 0.005, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012, 8, 16);
  const stapleGeo = new THREE.TorusGeometry(0.018, 0.006, 6, 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`chest_handle_plate_${tag}`, handlePlateGeo, matIron));
    plate.position.set(sx * (L.baseW * 0.5 + 0.010), L.footH + L.baseH * 0.56, 0);
    animGroup.add(plate);

    const staple = makeMesh(`chest_handle_staple_${tag}`, stapleGeo, matSteel);
    staple.position.set(sx * (L.baseW * 0.5 + 0.022), L.footH + L.baseH * 0.56, 0);
    animGroup.add(staple);

    const ring = markNamedPart(makeMesh(`chest_handle_ring_${tag}`, handleRingGeo, matIron));
    ring.rotation.set(0, Math.PI / 2, sx * 0.14);
    ring.position.set(sx * (L.baseW * 0.5 + 0.032), L.footH + L.baseH * 0.56 - L.rHandle * 0.78, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleRingGeo.dispose();
  stapleGeo.dispose();

  // --- Front Lock Escutcheon, Padlock & Rune Gem Affordance ---
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078, 0.058], [0.078, 0.058], [0.064, -0.062], [0, -0.105], [-0.064, -0.062]],
    0.024, 0.006, { axis: 'z', cornerRadius: 0.009, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.048, L.baseD * 0.5 + 0.016);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const bezelGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.016, 8);
  bezelGeo.rotateX(Math.PI / 2);
  const lockBezel = makeMesh('chest_lock_bezel', bezelGeo, matBrass);
  lockBezel.position.set(0, L.lidHingeY - 0.038, L.baseD * 0.5 + 0.028);
  animGroup.add(lockBezel);
  bezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.038, L.baseD * 0.5 + 0.039);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Heavy forged padlock hanging from front staple
  if (L.hasLootHoard) {
    const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.082, 0.034, 0.012, 2, 2.5));
    const padlockBody = markNamedPart(makeMesh('chest_padlock_body', padlockBodyGeo, matIron));
    padlockBody.position.set(0, L.lidHingeY - 0.132, L.baseD * 0.5 + 0.038);
    padlockBody.rotation.z = openAmount > 0.05 ? 0.12 : 0.0;
    animGroup.add(padlockBody);
    padlockBodyGeo.dispose();

    const shackleGeo = makeTaperedTube(
      [[-0.022, 0.032, 0], [-0.022, 0.068, 0], [0, 0.082, 0], [0.022, 0.068, 0], [0.022, 0.032, 0]],
      0.008, 12, 8
    );
    const shackle = makeMesh('chest_padlock_shackle', shackleGeo, matSteel);
    shackle.position.set(0, L.lidHingeY - 0.132, L.baseD * 0.5 + 0.038);
    shackle.rotation.z = openAmount > 0.05 ? 0.12 : 0.0;
    animGroup.add(shackle);
    shackleGeo.dispose();

    const keyholeGeo = makeRoundedBox(0.012, 0.026, 0.008, 0.003, 1, 2.4);
    const keyhole = makeMesh('chest_padlock_keyhole', keyholeGeo, matBrass);
    keyhole.position.set(0, L.lidHingeY - 0.134, L.baseD * 0.5 + 0.056);
    animGroup.add(keyhole);
    keyholeGeo.dispose();
  }

  // Front Guild Nameplate Plaque + Crisp Canvas Decal (proud of bands so zero occlusion)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.078, 0.016, 0.005, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('chest_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.022);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_chest_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT IV', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('chest_plaque_emblem', plaqueMesh, matPlaqueDecal, [0.195, 0.062], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- Interior Velvet Lining & Treasure Hoard ---
  const liningGeo = makeRoundedBox(L.baseW - L.wallT * 2.15, 0.036, L.baseD - L.wallT * 2.15, 0.010, 2, 2.2);
  const liningMesh = markNamedPart(makeMesh('chest_velvet_lining', liningGeo, matVelvet));
  liningMesh.position.set(0, L.footH + L.baseH * 0.24, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  if (L.hasLootHoard) {
    const moundGeo = makeSmoothBlob(Math.min(L.baseW * 0.27, 0.26), {
      wSeg: 14, hSeg: 9, amp: 0.085, freq: 3.2, scaleX: (L.baseW * 0.37) / Math.min(L.baseW * 0.27, 0.26), scaleY: 0.44, scaleZ: 0.72, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.038, 0.052, 0.007, 1, 2.6, 0.84));
    for (const [idx, ix, iy, iz, ry] of [
      [1, -L.baseW * 0.22, 0.052, 0.05, 0.24],
      [2, L.baseW * 0.20, 0.058, -0.04, -0.32],
      [3, -0.02, 0.072, -0.06, 0.12]
    ]) {
      const ingot = makeMesh(`chest_gold_ingot_${idx}`, ingotGeo, matBrass);
      ingot.position.set(ix, L.footH + L.baseH * 0.66 + iy, iz);
      ingot.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.032, 0.012], [0.012, 0.026], [0.014, 0.064],
      [0.044, 0.095], [0.048, 0.132], [0.038, 0.132], [0.032, 0.098], [0, 0.088]
    ], 14);
    const goblet = makeMesh('chest_goblet', gobletGeo, matBrass);
    goblet.position.set(L.baseW * 0.26, L.footH + L.baseH * 0.68, 0.07);
    goblet.rotation.set(0.28, 0.5, -0.42);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.15, 0.06, 0.08], [2, 0.11, 0.07, 0.03], [3, -0.01, 0.09, 0.01]]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, matGem, false);
      g.position.set(gx, L.footH + L.baseH * 0.72 + gy, gz);
      g.rotation.set(0.35 * gi, 0.8 * gi, 0.25 * gi);
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  // --- Articulated Hollow Vaulted Lid (`lid_pivot` Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Vaulted Iron End Caps (Hollow) + Parametric Vaulted Iron Bands (Hollow)
  const endCapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056, 0.060, L.lidH + 0.012, L.baseD + 0.022, L.baseD + 0.026, L.archH + 0.012,
    { hollow: true, wallThickness: 0.024 }
  ));
  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`chest_lid_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    endCap.position.set(sx * (L.baseW * 0.5 - 0.018), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(endCap);
  }
  endCapGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.bandW, L.bandW + 0.004, L.lidH + 0.016, L.baseD + 0.028, L.baseD + 0.032, L.archH + 0.016,
    { hollow: true, wallThickness: 0.026 }
  ));
  for (const [bIdx, bx] of bandXs.entries()) {
    const lBand = makeMesh(`chest_lid_band_${bIdx}`, lidBandGeo, matIron);
    lBand.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(lBand);

    for (const [sIdx, angDeg] of [-58, -28, 0, 28, 58].entries()) {
      const rad = (angDeg * Math.PI) / 180;
      const rz = L.baseD * 0.5 + Math.sin(rad) * (L.baseD * 0.50 + 0.014);
      const ry = L.lidH + Math.cos(rad) * (L.archH + 0.018);
      const lidStud = makeMesh(`chest_lid_stud_${bIdx}_${sIdx}`, rivetGeo, matBrass);
      lidStud.position.set(bx, ry, rz);
      lidOffset.add(lidStud);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  // Top Ridge Spine Rail (for Top-Down Silhouette Polish)
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012, 0.024, 0.044, 0.007, 1, 2.8));
  const ridgeMesh = markNamedPart(makeMesh('chest_lid_ridge', ridgeGeo, matIron));
  ridgeMesh.position.set(0, L.lidH + L.archH + 0.014, L.baseD * 0.5);
  lidOffset.add(ridgeMesh);
  ridgeGeo.dispose();

  // Front Hinged Iron Hasp Strap on Lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.108, 0.022, 0.007, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matSteel));
  hasp.position.set(0, -0.016, L.baseD + 0.022);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // --- Strongly-Bound Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.026, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.footH + L.baseH * 0.42, L.baseD * 0.12], [0, 0, 0], {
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