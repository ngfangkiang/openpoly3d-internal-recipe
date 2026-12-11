// Asset: royal_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: royal_curator_gilded
// Features: hollow recessed oak body, velvet lining, twin/triple hollow vaulted gilded bands, crown finial, hoard & night glow

export const meta = {
  id: 'royal_chest',
  name: 'Royal Treasure Chest',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'royal', 'chest', 'treasure', 'gold', 'fantasy', 'loot', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined royal chest cavity for loot drops or glowing relic pickups',
    slot_1: 'Left interior loot slot inside chest cavity',
    slot_2: 'Right interior loot slot inside chest cavity',
    top_stack: 'Top center of vaulted royal lid for stacking crowns, candles, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sovereign_crimson',
      options: ['sovereign_crimson', 'imperial_sapphire', 'obsidian_gilded']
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
    hasRoyalHoard: {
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
      label: 'Sovereign Royal Chest',
      values: { colorway: 'sovereign_crimson', accentColor: '', chestWidth: 0.98, hasRoyalHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Coffer',
      values: { colorway: 'imperial_sapphire', accentColor: '', chestWidth: 0.76, hasRoyalHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Treasury Vault',
      values: { colorway: 'sovereign_crimson', accentColor: '', chestWidth: 1.24, hasRoyalHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Obsidian Vault',
      values: { colorway: 'obsidian_gilded', accentColor: '#00E5FF', chestWidth: 1.02, hasRoyalHoard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Reliquary Strongbox',
      values: { colorway: 'imperial_sapphire', accentColor: '#FF9E2C', chestWidth: 1.16, hasRoyalHoard: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'royal_golden_key',
    'jeweled_goblet_chalice',
    'dungeon_velvet_banner',
    'ornate_treasure_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sovereign_crimson', 'imperial_sapphire', 'obsidian_gilded'], 'sovereign_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.76, 1.24, 0.98);
  const hasRoyalHoard = options.hasRoyalHoard !== undefined ? Boolean(options.hasRoyalHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasRoyalHoard, openAmount, nightMode, scale: scaleVal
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
    sovereign_crimson: {
      wood: '#6A3424',
      velvet: '#9E1F34',
      gold: '#DFA942',
      iron: '#3A404B',
      hoard: '#F6C445',
      gem: '#FF3B6B'
    },
    imperial_sapphire: {
      wood: '#5C3D28',
      velvet: '#234C9E',
      gold: '#E2B44F',
      iron: '#3C4656',
      hoard: '#F5C74C',
      gem: '#2FA8FF'
    },
    obsidian_gilded: {
      wood: '#33363F',
      velvet: '#5B2A6E',
      gold: '#D8A33E',
      iron: '#242933',
      hoard: '#F2BC3B',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sovereign_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.048 * S;
  const plinthH = 0.032 * S;
  const wallT = 0.054 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const strapX = baseW * 0.31;
  const rRivet = 0.0115 * S;
  const rHandleRing = 0.056 * S;
  const rHingePin = 0.018 * S;
  const smoothK = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, strapX, rRivet, rHandleRing, rHingePin, smoothK
  });

  const matWood = makeMat('mat_royal_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matVelvet = makeMat('mat_royal_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_royal_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_royal_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matHoard = makeMat('mat_hoard_gold', 'metal_hardware', {
    color: pal.hoard,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_royal_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sovereign_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_royal_wood) matByName.mat_royal_wood.color.set(p.wood);
    if (matByName.mat_royal_velvet) matByName.mat_royal_velvet.color.set(p.velvet);
    if (matByName.mat_royal_gold) matByName.mat_royal_gold.color.set(p.gold);
    if (matByName.mat_royal_iron) matByName.mat_royal_iron.color.set(p.iron);
    if (matByName.mat_hoard_gold) matByName.mat_hoard_gold.color.set(p.hoard);
    if (matByName.mat_royal_gem) {
      matByName.mat_royal_gem.color.set(gHex);
      setDayEmissive(matByName.mat_royal_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_royal_gem, gHex, 1.35);
    }
  });

  // 1. Hollow Recessed Base Body & Velvet Interior Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const innerW = L.baseW - L.wallT * 2 - 0.012 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.012 * S;
  const linerH = 0.022 * S;
  const linerGeo = makeRoundedBox(innerW, linerH, innerD, 0.008 * S, 1, 2.6);
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Lower Stepped Gilded Plinth Skirt (non-coplanar with base walls)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, L.plinthH, L.baseD + 0.024 * S, 0.010 * S, 2, L.smoothK));
  const plinthMesh = markNamedPart(makeMesh('chest_plinth_skirt', plinthGeo, matGold));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Perimeter Upper Rim Collar (4 separate bars around cavity opening, never covering opening)
  const rimBarH = 0.024 * S;
  const rimBarT = 0.024 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, rimBarH, rimBarT, 0.006 * S, 1, 2.8));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimBarT, rimBarH, L.baseD - rimBarT * 1.2, 0.006 * S, 1, 2.8));
  for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
    const rimFB = makeMesh(`chest_rim_${szTag}`, rimFBGeo, matGold);
    rimFB.position.set(0, L.lidHingeY - rimBarH * 0.45, sz * (L.baseD * 0.5 - rimBarT * 0.15));
    animGroup.add(rimFB);
  }
  for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
    const rimLR = makeMesh(`chest_rim_${sxTag}`, rimLRGeo, matGold);
    rimLR.position.set(sx * (L.baseW * 0.5 - rimBarT * 0.15), L.lidHingeY - rimBarH * 0.45, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // 2. Sculpted Royal Corner Feet, Pilaster Guards, Rivets & Side Drop-Ring Handles
  const footLatheGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.056 * S, L.footH * 0.35],
    [0.046 * S, L.footH * 0.72],
    [0.058 * S, L.footH],
    [0, L.footH]
  ], 10);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH - 0.012 * S, 0.056 * S, 0.011 * S, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${sTag}`, footLatheGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), 0, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}`, cornerPostGeo, matGold);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.28], [2, 0.74]]) {
        const rivet = makeMesh(`chest_corner_rivet_${sTag}_${ryIdx}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }

    // Ornate Side Rosette Backplate + Knuckle Loop + Forged Iron Drop-Ring Handle
    const sideTag = sx > 0 ? 'l' : 'r';
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.12 * S, 0.14 * S, 0.008 * S, 2, 2.5));
    const handlePlate = markNamedPart(makeMesh(`chest_handle_plate_${sideTag}`, plateGeo, matGold));
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.018 * S, 0.007 * S, 8, 12);
    const handleLoop = makeMesh(`chest_handle_loop_${sideTag}`, loopGeo, matGold);
    handleLoop.position.set(sx * (L.baseW * 0.5 + 0.020 * S), L.footH + L.baseH * 0.58, 0);
    animGroup.add(handleLoop);
    loopGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rHandleRing, 0.012 * S, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_ring_${sideTag}`, ringGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.rotation.z = sx * 0.16;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
    ringGeo.dispose();
  }
  footLatheGeo.dispose();
  cornerPostGeo.dispose();

  // Vertical Gilded Base Straps (front & back) + Rear Sculpted Hinges (Back-3/4 Polish)
  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.088 * S, 10);
  for (const [bIdx, bx] of [[1, -L.strapX], [2, L.strapX]]) {
    for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
      const strap = makeMesh(`chest_base_strap_${szTag}_${bIdx}`, baseStrapGeo, matGold);
      strap.position.set(bx, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.005 * S));
      animGroup.add(strap);

      for (const [ri, rFrac] of [[1, 0.25], [2, 0.72]]) {
        const sRivet = makeMesh(`chest_strap_rivet_${szTag}_${bIdx}_${ri}`, rivetGeo, matGold);
        sRivet.position.set(bx, L.footH + L.baseH * rFrac, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(sRivet);
      }
    }

    const knuckle = markNamedPart(makeMesh(`chest_rear_hinge_${bIdx}`, hingeKnuckleGeo, matIron));
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  baseStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  // Rear Royal Medallion Plaque (back_34 focal interest)
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.055 * S], [0.085 * S, 0.055 * S], [0.065 * S, -0.055 * S], [0, -0.085 * S], [-0.065 * S, -0.055 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearPlaque = markNamedPart(makeMesh('chest_rear_emblem', rearPlaqueGeo, matGold));
  rearPlaque.position.set(0, L.footH + L.baseH * 0.54, -(L.baseD * 0.5 + 0.007 * S));
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  // 3. Hero Front Lock Escutcheon, Bezel, Sovereign Gem & Royal Heraldry Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082 * S, 0.062 * S], [0.082 * S, 0.062 * S], [0.064 * S, -0.072 * S], [0, -0.108 * S], [-0.064 * S, -0.072 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matGold));
  lockPlate.position.set(0, L.lidHingeY - 0.055 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 12);
  const lockBezel = makeMesh('chest_lock_bezel', bezelGeo, matGold);
  lockBezel.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockBezel);
  bezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.scale.set(0.95, 1.15, 0.72);
  lockGem.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_royal_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A1E16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFA942';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F6C445';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F6C445';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.72);
    ctx2d.lineTo(w * 0.34, h * 0.34);
    ctx2d.lineTo(w * 0.44, h * 0.54);
    ctx2d.lineTo(w * 0.50, h * 0.26);
    ctx2d.lineTo(w * 0.56, h * 0.54);
    ctx2d.lineTo(w * 0.66, h * 0.34);
    ctx2d.lineTo(w * 0.70, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.56, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.24 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Royal Treasure Hoard (Coins, Ingots, Lathe Chalice & Faceted Jewels)
  if (hasRoyalHoard) {
    const moundGeo = makeSmoothBlob(Math.min(innerW * 0.34, innerD * 0.42), {
      wSeg: 14, hSeg: 9, amp: 0.075, freq: 3.2, scaleX: (innerW * 0.44) / Math.min(innerW * 0.34, innerD * 0.42), scaleY: 0.42, scaleZ: 0.82, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matHoard));
    mound.position.set(0, L.cavityFloorY + L.cavityDepth * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.056 * S, 0.007 * S, 1, 2.5, 0.84));
    for (const [ii, ix, iy, iz, iry] of [
      [1, -innerW * 0.20, 0.045 * S, -0.05 * S, 0.32],
      [2, innerW * 0.18, 0.052 * S, 0.04 * S, -0.45]
    ]) {
      const ingot = makeMesh(`chest_gold_ingot_${ii}`, ingotGeo, matHoard);
      ingot.position.set(ix, L.cavityFloorY + L.cavityDepth * 0.72 + iy, iz);
      ingot.rotation.set(0.12 * ii, iry, -0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.036 * S, 0.014 * S],
      [0.014 * S, 0.026 * S],
      [0.016 * S, 0.072 * S],
      [0.052 * S, 0.105 * S],
      [0.056 * S, 0.155 * S],
      [0.046 * S, 0.155 * S],
      [0.040 * S, 0.112 * S],
      [0, 0.095 * S]
    ], 12);
    const chalice = markNamedPart(makeMesh('chest_royal_chalice', chaliceGeo, matGold));
    chalice.position.set(-innerW * 0.16, L.cavityFloorY + L.cavityDepth * 0.78, 0.04 * S);
    chalice.rotation.set(0.28, 0.42, -0.58);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [gi, gx, gy, gz] of [
      [1, -innerW * 0.26, 0.055 * S, -0.04 * S],
      [2, innerW * 0.22, 0.062 * S, -0.05 * S],
      [3, 0.02 * S, 0.088 * S, 0.03 * S],
      [4, innerW * 0.09, 0.068 * S, 0.08 * S]
    ]) {
      const gem = makeMesh(`chest_hoard_gem_${gi}`, gemGeo, matGem, false);
      gem.position.set(gx, L.cavityFloorY + L.cavityDepth * 0.74 + gy, gz);
      gem.rotation.set(0.35 * gi, 0.65 * gi, 0.22 * gi);
      animGroup.add(gem);
    }
    gemGeo.dispose();
  }

  // 5. Articulated Hollow Vaulted Lid (Zeroed Rest Pose + Hollow Bands + Crown Finial)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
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

  const outerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.strapX], [2, L.strapX]]) {
    const band = markNamedPart(makeMesh(`chest_lid_band_${bIdx}`, outerBandGeo, matGold));
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rzFrac] of [[1, 0.14], [2, 0.86]]) {
      const bRivet = makeMesh(`chest_lid_rivet_${bIdx}_${ri}`, rivetGeo, matGold);
      bRivet.position.set(bx, L.lidH + L.archH * 0.58, L.baseD * rzFrac);
      lidOffset.add(bRivet);
    }
  }
  outerBandGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.054 * S, 0.058 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.017 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  const centerBand = markNamedPart(makeMesh('chest_lid_center_band', centerBandGeo, matGold));
  centerBand.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(centerBand);
  centerBandGeo.dispose();
  rivetGeo.dispose();

  // Top-Down Royal Crown Finial Ornament seated on center vaulted band apex
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.075 * S, 0],
      [-0.088 * S, 0.052 * S],
      [-0.038 * S, 0.028 * S],
      [0, 0.076 * S],
      [0.038 * S, 0.028 * S],
      [0.088 * S, 0.052 * S],
      [0.075 * S, 0]
    ],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const crownFinial = markNamedPart(makeMesh('chest_crown_finial', crownGeo, matGold));
  crownFinial.position.set(0, L.lidH + L.archH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(crownFinial);
  crownGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const crownGem = makeMesh('chest_crown_gem', crownGemGeo, matGem, false);
  crownGem.position.set(0, L.lidH + L.archH + 0.034 * S, L.baseD * 0.5 + 0.014 * S);
  lidOffset.add(crownGem);
  crownGemGeo.dispose();

  // Front Locking Hasp Tongue
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.105 * S, 0.024 * S, 0.008 * S, 2, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matGold));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.24, L.cavityFloorY + L.cavityDepth * 0.65, 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.24, L.cavityFloorY + L.cavityDepth * 0.65, 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.078 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_royal_chest',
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