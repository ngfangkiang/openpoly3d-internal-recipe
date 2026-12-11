// Asset: infernal_treasure_trove | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'infernal_treasure_trove',
  name: 'Infernal Treasure Trove',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'infernal', 'treasure', 'trove', 'chest', 'obsidian', 'loot', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the velvet-lined infernal cavity for cursed relics or glowing pickups',
    top_stack: 'Crown center of the vaulted lid for candles, skulls, or small props',
    slot_1: 'Front-left floor spill anchor beside the trove base for loose loot',
    slot_2: 'Front-right floor spill anchor beside the trove base for loose loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_brimstone',
      options: ['obsidian_brimstone', 'blood_iron', 'ashen_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troveWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasHoardOverflow: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Brimstone Trove',
      values: { colorway: 'obsidian_brimstone', accentColor: '', troveWidth: 1.04, hasHoardOverflow: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Blood-Iron Coffer',
      values: { colorway: 'blood_iron', accentColor: '', troveWidth: 0.78, hasHoardOverflow: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ashen Overlord Hoard',
      values: { colorway: 'ashen_gold', accentColor: '', troveWidth: 1.32, hasHoardOverflow: true, openAmount: 0.80, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Molten Hellfire Vault',
      values: { colorway: 'obsidian_brimstone', accentColor: '#FF4D1A', troveWidth: 1.08, hasHoardOverflow: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'blood_iron', accentColor: '#FF3B6B', troveWidth: 1.18, hasHoardOverflow: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'infernal_soul_chalice',
    'obsidian_dungeon_brazier',
    'cursed_gold_bullion_stack',
    'hellfire_iron_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_brimstone', 'blood_iron', 'ashen_gold'], 'obsidian_brimstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troveWidth = clamp(options.troveWidth, 0.78, 1.32, 1.04);
  const hasHoardOverflow = options.hasHoardOverflow !== undefined ? Boolean(options.hasHoardOverflow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troveWidth, hasHoardOverflow, openAmount, nightMode, scale: scaleVal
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
    obsidian_brimstone: {
      body: '#2C2830',
      velvet: '#5C1824',
      iron: '#22262E',
      brass: '#C98A3A',
      gold: '#F4BC3C',
      horn: '#4A3F3A',
      ember: '#FF5E1A'
    },
    blood_iron: {
      body: '#3B2328',
      velvet: '#3D121E',
      iron: '#2A252B',
      brass: '#B85D3B',
      gold: '#E8A838',
      horn: '#5E4942',
      ember: '#FF2E54'
    },
    ashen_gold: {
      body: '#3A3E46',
      velvet: '#4B1F3A',
      iron: '#282C34',
      brass: '#DFAA4A',
      gold: '#FFD046',
      horn: '#7A6E62',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_brimstone;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const baseW = troveWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.62 * S;
  const footH = 0.052 * S;
  const wallT = 0.058 * S;
  const cavityD = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.15 * S;
  const archH = 0.14 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.013 * S;
  const rHandle = 0.058 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityD, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ, rRivet, rHandle
  });

  const matBody = makeMat('mat_trove_obsidian', 'stone_mineral', {
    color: pal.body, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matVelvet = makeMat('mat_trove_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_trove_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trove_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_trove_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHorn = makeMat('mat_trove_horn', 'organic_skin', {
    color: pal.horn, roughness: 0.48, metalness: 0.06,
    microTexture: true, microKind: 'horn_bone'
  });
  const matEmber = makeMat('mat_trove_ember', 'emissive_core', {
    color: emberHex, roughness: 0.12, metalness: 0.15,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_brimstone;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_trove_obsidian) matByName.mat_trove_obsidian.color.set(p.body);
    if (matByName.mat_trove_velvet) matByName.mat_trove_velvet.color.set(p.velvet);
    if (matByName.mat_trove_iron) matByName.mat_trove_iron.color.set(p.iron);
    if (matByName.mat_trove_brass) matByName.mat_trove_brass.color.set(p.brass);
    if (matByName.mat_trove_gold) matByName.mat_trove_gold.color.set(p.gold);
    if (matByName.mat_trove_horn) matByName.mat_trove_horn.color.set(p.horn);
    if (matByName.mat_trove_ember) {
      matByName.mat_trove_ember.color.set(eHex);
      setDayEmissive(matByName.mat_trove_ember, eHex, 0.24);
      setNightEmissive(matByName.mat_trove_ember, eHex, 1.45);
    }
  });

  // 1. Hollow Coffer Base + Velvet Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('trove_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.022 * S, L.innerD - 0.014 * S, 0.006 * S, 1, 2.4);
  const velvetMesh = makeMesh('trove_velvet_lining', velvetGeo, matVelvet);
  velvetMesh.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Lower iron plinth trim band
  const plinthBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.044 * S, L.baseD + 0.024 * S, 0.010 * S, 2, 2.5));
  const plinthBand = makeMesh('trove_plinth_band', plinthBandGeo, matIron);
  plinthBand.position.set(0, L.footH + 0.026 * S, 0);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  // 2. Sculpted Claw Feet, Corner Iron Buttresses, Rivets & Side Handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.014 * S, 2, 2.6, 0.84));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.016 * S, 0.062 * S, 0.012 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`trove_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const post = makeMesh(`trove_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const ry of [0.22, 0.52, 0.82]) {
        const rivet = makeMesh(`trove_rivet_${tag}_${Math.round(ry * 10)}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`trove_handle_mount_${sideTag}`, handleMountGeo, matBrass);
    mount.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(mount);

    const ring = makeMesh(`trove_handle_ring_${sideTag}`, handleRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.16;
    ring.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(ring);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); handleMountGeo.dispose(); handleRingGeo.dispose();

  // Front & Rear Brass Structural Straps + Rear Heavy Hinge Knuckles
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH - 0.02 * S, 0.020 * S, 0.007 * S, 1, 2.8));
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const hingePinGeo = makeLatheProfile([[0, -0.044 * S], [0.016 * S, -0.044 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]], 10);

  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    for (const sz of [1, -1]) {
      const strap = makeMesh(`trove_body_strap_${bIdx}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
      strap.position.set(bx, L.footH + L.baseH * 0.52, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(strap);
    }

    const knuckle = makeMesh(`trove_hinge_knuckle_${bIdx}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(bx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`trove_hinge_pin_${bIdx}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.018 * S);
    animGroup.add(pin);
  }
  strapGeo.dispose(); hingeKnuckleGeo.dispose(); hingePinGeo.dispose();

  // 3. Infernal Lock Escutcheon + core_pivot Energy Gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.088 * S, 0.068 * S],
    [-0.038 * S, 0.086 * S],
    [0.038 * S, 0.086 * S],
    [0.088 * S, 0.068 * S],
    [0.072 * S, -0.056 * S],
    [0, -0.115 * S],
    [-0.072 * S, -0.056 * S]
  ], 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const lockPlate = markNamedPart(makeMesh('trove_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.065 * S, L.baseD * 0.5 + 0.028 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-25, 25], z: [-180, 180] }
  }));
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lockGem = markNamedPart(makeMesh('trove_soul_gem', lockGemGeo, matEmber, false));
  lockGem.scale.set(0.85, 1.25, 0.72);
  corePivot.add(lockGem);
  lockGemGeo.dispose();

  // 4. Front & Rear Infernal Runic Crest Decals
  const matRuneDecal = makeCanvasDecal('mat_trove_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D48A3B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FF5E1A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.36, metalness: 0.25,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.14,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('trove_front_sigil', baseMesh, matRuneDecal, [0.24 * S, 0.10 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('trove_rear_sigil', baseMesh, matRuneDecal, [0.28 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Overflowing Infernal Treasure Hoard (Interior + Floor-Spilled Accents)
  if (hasHoardOverflow) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.32, scaleY: 0.44, scaleZ: 0.74, seed: 13
    });
    const mound = markNamedPart(makeMesh('trove_gold_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + L.cavityD * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    // Sculpted Infernal Chalice (watertight lathe)
    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.042 * S, 0.016 * S],
      [0.015 * S, 0.032 * S],
      [0.018 * S, 0.072 * S],
      [0.056 * S, 0.108 * S],
      [0.064 * S, 0.155 * S],
      [0.054 * S, 0.162 * S],
      [0.045 * S, 0.122 * S],
      [0, 0.110 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('trove_infernal_chalice', chaliceGeo, matBrass));
    chalice.position.set(-L.innerW * 0.24, L.cavityFloorY + L.cavityD * 0.72, 0.02 * S);
    chalice.rotation.set(0.24, 0.45, -0.32);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Cursed Crown Ring nestled on right side of hoard
    const crownRingGeo = new THREE.TorusGeometry(0.062 * S, 0.014 * S, 8, 16);
    const crownRing = markNamedPart(makeMesh('trove_cursed_crown', crownRingGeo, matGold));
    crownRing.position.set(L.innerW * 0.22, L.cavityFloorY + L.cavityD * 0.86, -0.02 * S);
    crownRing.rotation.set(Math.PI * 0.42, 0.28, 0.35);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    // Stacked Gold Bullion Ingots inside hoard
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.038 * S, 0.052 * S, 0.007 * S, 1, 2.8, 0.80));
    for (const [idx, ix, iy, iz, ry] of [
      [1, 0.04 * S, 0.04 * S, 0.05 * S, 0.22],
      [2, -0.06 * S, 0.05 * S, -0.06 * S, -0.38]
    ]) {
      const ingot = makeMesh(`trove_ingot_${idx}`, ingotGeo, matGold);
      ingot.position.set(ix, L.cavityFloorY + L.cavityD * 0.82 + iy, iz);
      ingot.rotation.set(0.12 * (idx === 1 ? 1 : -1), ry, 0.08);
      animGroup.add(ingot);
    }

    // Faceted Soul-Ember Crystals nestled in the hoard
    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    for (const [gi, gx, gy, gz, sc] of [
      [1, -0.14 * S, 0.06 * S, 0.06 * S, 1.0],
      [2, 0.14 * S, 0.07 * S, 0.04 * S, 0.92],
      [3, 0.01 * S, 0.095 * S, -0.02 * S, 1.18],
      [4, -0.04 * S, 0.055 * S, 0.09 * S, 0.82]
    ]) {
      const g = makeMesh(`trove_hoard_crystal_${gi}`, hoardGemGeo, matEmber, false);
      g.position.set(gx, L.cavityFloorY + L.cavityD * 0.80 + gy, gz);
      g.scale.set(0.75 * sc, 1.32 * sc, 0.75 * sc);
      g.rotation.set(0.28 * gi, 0.65 * gi, 0.18 * gi);
      animGroup.add(g);
    }

    // Floor-Spilled Treasure Accents (strictly outside chest footprint, flat on y = 0)
    const spillXRight = L.baseW * 0.34;
    const spillZFront = L.baseD * 0.5 + 0.14 * S;
    const coinStackGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const coinStackShortGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);

    const spillStack1 = makeMesh('trove_spill_coins_1', coinStackGeo, matGold);
    spillStack1.position.set(spillXRight, 0, spillZFront);
    animGroup.add(spillStack1);

    const spillStack2 = makeMesh('trove_spill_coins_2', coinStackShortGeo, matGold);
    spillStack2.position.set(spillXRight + 0.078 * S, 0, spillZFront - 0.035 * S);
    animGroup.add(spillStack2);

    const spillGem = makeMesh('trove_spill_crystal', hoardGemGeo, matEmber, false);
    spillGem.scale.set(0.85, 1.15, 0.85);
    spillGem.position.set(spillXRight - 0.075 * S, 0.036 * S, spillZFront + 0.032 * S);
    spillGem.rotation.set(0.18, 0.55, 0.22);
    animGroup.add(spillGem);

    const spillIngot = makeMesh('trove_spill_ingot', ingotGeo, matGold);
    spillIngot.position.set(-L.baseW * 0.32, 0.019 * S, spillZFront + 0.015 * S);
    spillIngot.rotation.y = 0.36 + (rand() - 0.5) * 0.08;
    animGroup.add(spillIngot);

    ingotGeo.dispose(); hoardGemGeo.dispose(); coinStackGeo.dispose(); coinStackShortGeo.dispose();
  }

  // 6. Articulated Vaulted Hollow Lid + Infernal Swept Horns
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
  const lidMesh = markNamedPart(makeMesh('trove_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.078 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.028 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`trove_lid_band_${bIdx}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const bandRivet = makeMesh(`trove_lid_rivet_${bIdx}`, rivetGeo, matIron);
    bandRivet.position.set(bx, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
    lidOffset.add(bandRivet);
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Central Vaulted Spine Ridge Crest
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.038 * S, 0.056 * S, 0.010 * S, 2, 2.6, 0.86));
  const spineCrest = makeMesh('trove_lid_spine_crest', spineGeo, matIron);
  spineCrest.position.set(0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5);
  lidOffset.add(spineCrest);
  spineGeo.dispose();

  // Swept Infernal Horns + Brass Collars mounted on upper-front lid shoulders
  const hornCollarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.026 * S], [0.036 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.44);
    const hy = L.lidH + L.archH * 0.36;
    const hz = L.baseD * 0.72;

    const collar = makeMesh(`trove_horn_collar_${tag}`, hornCollarGeo, matBrass);
    collar.position.set(hx, hy, hz);
    collar.rotation.set(0.32, 0, -sx * 0.68);
    lidOffset.add(collar);

    const hornPts = [
      [hx - sx * 0.018 * S, hy - 0.012 * S, hz - 0.010 * S],
      [hx + sx * 0.065 * S, hy + 0.032 * S, hz + 0.028 * S],
      [hx + sx * 0.135 * S, hy + 0.115 * S, hz + 0.048 * S],
      [hx + sx * 0.105 * S, hy + 0.215 * S, hz + 0.018 * S],
      [hx + sx * 0.055 * S, hy + 0.265 * S, hz - 0.012 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.028 * S, 0.020 * S, 0.011 * S, 0.003 * S], 14, 10);
    const horn = markNamedPart(makeMesh(`trove_lid_horn_${tag}`, hornGeo, matHorn));
    lidOffset.add(horn);
    hornGeo.dispose();
  }
  hornCollarGeo.dispose();

  // Front Fang Clasp Hasp
  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.034 * S, 0.045 * S],
    [0.034 * S, 0.045 * S],
    [0.028 * S, -0.048 * S],
    [0, -0.088 * S],
    [-0.028 * S, -0.048 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const hasp = makeMesh('trove_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityD * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.028 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.32, 0.0, L.baseD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.34, 0.0, L.baseD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_trove_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_trove_lid',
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