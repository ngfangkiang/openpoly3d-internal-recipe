// Asset: dwarven_runic_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Dwarven Runic Chest: hollow stepped-stone & forged-bronze vault with articulated vaulted lid,
// geometric rune decals, anvil-shield keystone clasp, and optional stacked dwarven gold hoard.

export const meta = {
  id: 'dwarven_runic_chest',
  name: 'Dwarven Runic Chest',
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
  sceneTags: ['dungeon', 'dwarven', 'chest', 'runic', 'treasure', 'forge', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow vault cavity for primary relic or loot drop',
    slot_1: 'Left interior vault slot for ingots, flasks, or runestones',
    slot_2: 'Right interior vault slot for keys, chalices, or pouches',
    top_stack: 'Top crown of vaulted dwarven lid for lanterns, tomes, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mountain_bronze',
      options: ['mountain_bronze', 'mithril_vault', 'obsidian_forge']
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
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
    hasDwarvenHoard: {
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
      label: 'Mountain Bronze Vault',
      values: { colorway: 'mountain_bronze', chestWidth: 0.96, bandCount: 3, hasDwarvenHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mithril Coffer',
      values: { colorway: 'mithril_vault', chestWidth: 0.76, bandCount: 2, hasDwarvenHoard: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Forge Treasury',
      values: { colorway: 'obsidian_forge', chestWidth: 1.24, bandCount: 4, hasDwarvenHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Ember Vault (Night)',
      values: { colorway: 'obsidian_forge', chestWidth: 1.00, bandCount: 3, hasDwarvenHoard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'mithril_vault', chestWidth: 1.12, bandCount: 4, hasDwarvenHoard: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dwarven_vault_key',
    'dwarven_gold_ingot_stack',
    'dwarven_wall_brazier',
    'runic_anvil_pedestal'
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

  const colorway = pick(options.colorway, ['mountain_bronze', 'mithril_vault', 'obsidian_forge'], 'mountain_bronze');
  const chestWidth = clamp(options.chestWidth, 0.76, 1.24, 0.96);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasDwarvenHoard = options.hasDwarvenHoard !== undefined ? Boolean(options.hasDwarvenHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, chestWidth, bandCount, hasDwarvenHoard, openAmount, nightMode, scale: scaleVal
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
    mountain_bronze: {
      body: '#5E5852',
      bronze: '#C99242',
      iron: '#343A44',
      velvet: '#6E2230',
      gold: '#F0B93A',
      rune: '#FF9E2C'
    },
    mithril_vault: {
      body: '#5C6674',
      bronze: '#B8C4D0',
      iron: '#323B48',
      velvet: '#263C6B',
      gold: '#E5B94C',
      rune: '#00E5FF'
    },
    obsidian_forge: {
      body: '#3B3D44',
      bronze: '#B87638',
      iron: '#242830',
      velvet: '#5A1E28',
      gold: '#F2AE30',
      rune: '#FF5722'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mountain_bronze;

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.052 * S;
  const wallT = 0.058 * S;
  const cavityDepth = baseH * 0.76;
  const lidH = 0.145 * S;
  const archH = 0.125 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth,
    lidH, archH, lidHingeY, lidHingeZ, innerW, innerD, smoothK, bandCount
  });

  const matBody = makeMat('mat_dwarven_body', 'stone_mineral', {
    color: pal.body,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBronze = makeMat('mat_dwarven_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_dwarven_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_dwarven_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_dwarven_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRuneGem = makeMat('mat_dwarven_rune_gem', 'emissive_core', {
    color: pal.rune,
    roughness: 0.12,
    metalness: 0.16,
    emissive: pal.rune,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.rune,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.rune,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawDwarvenRunePlate = (ctx2d, w, h, strokeHex, glowHex) => {
    ctx2d.fillStyle = '#262930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = strokeHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    const cy = h * 0.5;
    for (let i = 0; i < 3; i++) {
      const cx = w * (0.25 + i * 0.25);
      ctx2d.moveTo(cx, cy - 26);
      ctx2d.lineTo(cx + 18, cy);
      ctx2d.lineTo(cx, cy + 26);
      ctx2d.lineTo(cx - 18, cy);
      ctx2d.closePath();
      ctx2d.moveTo(cx - 10, cy);
      ctx2d.lineTo(cx + 10, cy);
    }
    ctx2d.stroke();
  };

  const matRuneDecal = makeCanvasDecal('mat_dwarven_rune_decal', (ctx2d, w, h) => {
    drawDwarvenRunePlate(ctx2d, w, h, pal.bronze, pal.rune);
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.28,
    emissive: pal.rune,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: pal.rune,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.rune,
    nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mountain_bronze;
    if (matByName.mat_dwarven_body) matByName.mat_dwarven_body.color.set(p.body);
    if (matByName.mat_dwarven_bronze) matByName.mat_dwarven_bronze.color.set(p.bronze);
    if (matByName.mat_dwarven_iron) matByName.mat_dwarven_iron.color.set(p.iron);
    if (matByName.mat_dwarven_velvet) matByName.mat_dwarven_velvet.color.set(p.velvet);
    if (matByName.mat_dwarven_gold) matByName.mat_dwarven_gold.color.set(p.gold);
    if (matByName.mat_dwarven_rune_gem) {
      matByName.mat_dwarven_rune_gem.color.set(p.rune);
      setDayEmissive(matByName.mat_dwarven_rune_gem, p.rune, 0.22);
      setNightEmissive(matByName.mat_dwarven_rune_gem, p.rune, 1.45);
    }
    if (matByName.mat_dwarven_rune_decal) {
      setDayEmissive(matByName.mat_dwarven_rune_decal, p.rune, 0.12);
      setNightEmissive(matByName.mat_dwarven_rune_decal, p.rune, 0.85);
    }
  });

  // --- Primary Base: Hollow Dwarven Vault Body & Stepped Plinth ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, L.footH * 0.72, L.baseD - 0.06 * S, 0.010 * S, 2, L.smoothK));
  const plinthMesh = makeMesh('chest_base_plinth', plinthGeo, matIron);
  plinthMesh.position.set(0, L.footH * 0.64, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.018 * S, L.innerD - 0.016 * S, 0.006 * S, 1, 2.4);
  const velvetMesh = makeMesh('chest_velvet_liner', velvetGeo, matVelvet);
  velvetMesh.position.set(0, L.footH + L.baseH - L.cavityDepth + 0.010 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // --- Secondary Base: Stepped Dwarven Feet, Corner Pillars, Bands & Side Handles ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.012 * S, 2, L.smoothK, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.014 * S, 0.064 * S, 0.010 * S, 2, L.smoothK));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.036 * S, 0.076 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${sTag}_${zTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}_${zTag}`, cornerPostGeo, matBronze);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      const capBot = makeMesh(`chest_corner_cap_${sTag}_${zTag}`, cornerCapGeo, matIron);
      capBot.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + 0.022 * S, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(capBot);

      for (const [ryIdx, ryFrac] of [0.24, 0.78].entries()) {
        const rivet = makeMesh(`chest_corner_rivet_${sTag}_${zTag}_${ryIdx + 1}`, rivetGeo, matBronze);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }

    // Dwarven octagonal side handle plate + forged iron ring
    const platePts = [
      [-0.075 * S, 0.045 * S], [0.075 * S, 0.045 * S], [0.105 * S, 0],
      [0.075 * S, -0.045 * S], [-0.075 * S, -0.045 * S], [-0.105 * S, 0]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
    const handlePlate = makeMesh(`chest_handle_plate_${sTag}`, plateGeo, matBronze);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const bracket = makeMesh(`chest_handle_bracket_${sTag}`, bracketGeo, matIron);
    bracket.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const rHandle = 0.058 * S;
    const handleRingGeo = new THREE.TorusGeometry(rHandle, 0.013 * S, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_ring_${sTag}`, handleRingGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.footH + L.baseH * 0.44, 0);
    animGroup.add(handleRing);
    handleRingGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  cornerCapGeo.dispose();

  // Dynamic bandCount vertical forged armor straps on front & rear of base
  const bandXs = [];
  if (L.bandCount === 2) {
    bandXs.push(-L.baseW * 0.28, L.baseW * 0.28);
  } else if (L.bandCount === 3) {
    bandXs.push(-L.baseW * 0.32, 0, L.baseW * 0.32);
  } else {
    bandXs.push(-L.baseW * 0.34, -L.baseW * 0.12, L.baseW * 0.12, L.baseW * 0.34);
  }

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH - 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  for (const [bIdx, bx] of bandXs.entries()) {
    const isCenter = Math.abs(bx) < 0.01 * S;
    if (!isCenter) {
      const strapF = makeMesh(`chest_base_band_f_${bIdx + 1}`, baseStrapGeo, matBronze);
      strapF.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.006 * S);
      animGroup.add(strapF);

      const rivF = makeMesh(`chest_base_band_rivet_f_${bIdx + 1}`, rivetGeo, matIron);
      rivF.position.set(bx, L.footH + L.baseH * 0.24, L.baseD * 0.5 + 0.018 * S);
      animGroup.add(rivF);
    }

    const strapB = makeMesh(`chest_base_band_b_${bIdx + 1}`, baseStrapGeo, matBronze);
    strapB.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(strapB);

    const hingeKnuckle = makeMesh(`chest_hinge_knuckle_${bIdx + 1}`, hingeKnuckleGeo, matIron);
    hingeKnuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hingeKnuckle);
  }
  baseStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  // Horizontal forged lower trim rail on front & back
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, 0.034 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  for (const [rzIdx, rz] of [L.baseD * 0.5 + 0.004 * S, -L.baseD * 0.5 - 0.004 * S].entries()) {
    const rail = makeMesh(`chest_trim_rail_${rzIdx + 1}`, railGeo, matIron);
    rail.position.set(0, L.footH + 0.036 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // --- Front Focal Affordance: Dwarven Anvil-Shield Lock Escutcheon & Glowing Rune Keystone ---
  const lockPts = [
    [-0.088 * S, 0.068 * S], [0.088 * S, 0.068 * S],
    [0.098 * S, 0.010 * S], [0.062 * S, -0.072 * S],
    [0, -0.105 * S], [-0.062 * S, -0.072 * S], [-0.098 * S, 0.010 * S]
  ];
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBronze));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const lockBezel = makeMesh('chest_lock_bezel', lockBezelGeo, matIron);
  lockBezel.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const rLockGem = 0.028 * S;
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLockGem, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matRuneGem, false));
  lockGem.scale.set(0.88, 1.18, 0.65);
  lockGem.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Front & Rear Runic Plaque Decals
  mountSurfaceDecal('chest_front_rune_plaque', baseMesh, matRuneDecal, [0.22 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('chest_back_rune_plaque', baseMesh, matRuneDecal, [0.24 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // --- Interior Dwarven Hoard (Structure Knob) ---
  if (hasDwarvenHoard) {
    const hoardFloorY = L.footH + L.baseH - L.cavityDepth + 0.018 * S;
    const moundGeo = makeSmoothBlob(L.innerW * 0.27, {
      wSeg: 14, hSeg: 9, amp: 0.08, freq: 3.2, scaleX: 1.42, scaleY: 0.38, scaleZ: 0.78, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, hoardFloorY + 0.068 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    // Analytically stacked trapezoidal Dwarven Gold Ingots (3 bottom + 2 top)
    const ingotW = 0.072 * S;
    const ingotH = 0.036 * S;
    const ingotL = 0.165 * S;
    const ingotPts = [
      [-ingotW * 0.5, 0], [ingotW * 0.5, 0],
      [ingotW * 0.36, ingotH], [-ingotW * 0.36, ingotH]
    ];
    const ingotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ingotPts, ingotL, 0.004 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const stackCenterX = -L.innerW * 0.18;
    const stackBaseY = hoardFloorY + 0.074 * S;
    const ingotCoords = [
      [stackCenterX - ingotW * 0.96, stackBaseY, 0.012 * S],
      [stackCenterX, stackBaseY, -0.008 * S],
      [stackCenterX + ingotW * 0.96, stackBaseY, 0.010 * S],
      [stackCenterX - ingotW * 0.48, stackBaseY + ingotH + 0.003 * S, 0.0],
      [stackCenterX + ingotW * 0.48, stackBaseY + ingotH + 0.003 * S, -0.006 * S]
    ];
    for (const [iIdx, [ix, iy, iz]] of ingotCoords.entries()) {
      const ingot = makeMesh(`chest_gold_ingot_${iIdx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.y = (rand() - 0.5) * 0.09;
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    // Watertight dwarven forged goblet nestled on the right side
    const gobletPts = [
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.014 * S, 0.022 * S],
      [0.012 * S, 0.062 * S], [0.044 * S, 0.088 * S], [0.048 * S, 0.128 * S],
      [0.038 * S, 0.128 * S], [0.032 * S, 0.092 * S], [0, 0.086 * S]
    ];
    const gobletGeo = makeLatheProfile(gobletPts, 14);
    const goblet = makeMesh('chest_dwarven_goblet', gobletGeo, matBronze);
    goblet.position.set(L.innerW * 0.24, hoardFloorY + 0.072 * S, -0.02 * S);
    goblet.rotation.z = -0.22;
    goblet.rotation.x = 0.14;
    animGroup.add(goblet);
    gobletGeo.dispose();

    // Faceted glowing runestones
    const rHoardGem = 0.036 * S;
    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rHoardGem, 0)));
    const gemSpots = [
      [0.08 * S, hoardFloorY + 0.118 * S, 0.07 * S],
      [-0.04 * S, hoardFloorY + 0.126 * S, -0.08 * S],
      [0.16 * S, hoardFloorY + 0.112 * S, 0.05 * S]
    ];
    for (const [gIdx, [gx, gy, gz]] of gemSpots.entries()) {
      const g = makeMesh(`chest_hoard_rune_${gIdx + 1}`, hoardGemGeo, matRuneGem, false);
      g.position.set(gx, gy, gz);
      g.rotation.set(0.35 * (gIdx + 1), 0.72 * (gIdx + 1), 0.25 * (gIdx + 1));
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  // --- Articulated Hinged Vaulted Lid (Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true,
    wallThickness: 0.038 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted dwarven bronze armor bands matching bandCount
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.070 * S, L.lidH + 0.016 * S,
    L.baseD + 0.024 * S, L.baseD * 0.94 + 0.024 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.028 * S }
  ));
  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, lidBandGeo, matBronze);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rvIdx, rvZ] of [L.baseD * 0.16, L.baseD * 0.84].entries()) {
      const lidRivet = makeMesh(`chest_lid_rivet_${bIdx + 1}_${rvIdx + 1}`, rivetGeo, matIron);
      lidRivet.position.set(bx, L.lidH + L.archH * 0.62, rvZ);
      lidOffset.add(lidRivet);
    }
  }
  lidBandGeo.dispose();
  rivetGeo.dispose();

  // Top-Down Detail: Dwarven Crown Ridge Spine & Center Medallion
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.028 * S, 0.076 * S, 0.008 * S, 2, L.smoothK));
  const ridgeMesh = markNamedPart(makeMesh('chest_lid_ridge_spine', ridgeGeo, matIron));
  ridgeMesh.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(ridgeMesh);
  ridgeGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.12 * S, 0.010 * S, 2, L.smoothK));
  const crestMesh = makeMesh('chest_lid_crown_crest', crestGeo, matBronze);
  crestMesh.position.set(0, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5);
  lidOffset.add(crestMesh);
  crestGeo.dispose();

  // Front Lid Tongue Hasp
  const haspPts = [
    [-0.036 * S, 0.062 * S], [0.036 * S, 0.062 * S],
    [0.028 * S, -0.044 * S], [0, -0.064 * S], [-0.028 * S, -0.044 * S]
  ];
  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(haspPts, 0.022 * S, 0.005 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBronze));
  hasp.position.set(0, -0.006 * S, L.baseD + 0.020 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // --- Standard Hardware Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.030 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dwarven_chest_body',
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