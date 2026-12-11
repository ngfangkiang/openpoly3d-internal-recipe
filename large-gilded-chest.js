// Asset: large_gilded_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Role: royal_curator_gilded
// Features: hollow recessed base, velvet liner, vaulted hollow lid, gilded ribs, rear hinges, hoard

export const meta = {
  id: 'large_gilded_chest',
  name: 'Large Gilded Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'royal', 'chest', 'gilded', 'treasure', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined chest cavity for hero relics or loot VFX',
    top_stack: 'Crown center of closed gilded lid for stacking candelabra, maps, or props',
    slot_1: 'Left interior compartment for gems, scrolls, or coin pouches',
    slot_2: 'Right interior compartment for chalices, potions, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_gold',
      options: ['imperial_gold', 'obsidian_gilt', 'velvet_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.95,
      max: 1.55,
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
      label: 'Imperial Gilded Chest',
      values: {
        colorway: 'imperial_gold',
        accentColor: '',
        chestWidth: 1.24,
        bandCount: 3,
        hasTreasureHoard: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Coffer',
      values: {
        colorway: 'obsidian_gilt',
        accentColor: '',
        chestWidth: 0.95,
        bandCount: 2,
        hasTreasureHoard: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Sovereign Vault',
      values: {
        colorway: 'imperial_gold',
        accentColor: '#FFCA3A',
        chestWidth: 1.55,
        bandCount: 4,
        hasTreasureHoard: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Enchanted Night Vault',
      values: {
        colorway: 'obsidian_gilt',
        accentColor: '#00E5FF',
        chestWidth: 1.28,
        bandCount: 3,
        hasTreasureHoard: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Royal Reliquary Trunk',
      values: {
        colorway: 'velvet_cobalt',
        accentColor: '#FF9E2C',
        chestWidth: 1.40,
        bandCount: 4,
        hasTreasureHoard: false,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'gilded_skeleton_key',
    'royal_gold_chalice',
    'ornate_dungeon_candelabra',
    'treasure_coin_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_gilt', 'velvet_cobalt'], 'imperial_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.95, 1.55, 1.24);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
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
    imperial_gold: {
      wood: '#6B3E22',
      gilt: '#E2B144',
      iron: '#3B404A',
      velvet: '#8E1F32',
      gold: '#F7C948',
      gem: '#FF3B6B'
    },
    obsidian_gilt: {
      wood: '#3D373D',
      gilt: '#D9A74A',
      iron: '#2A2E38',
      velvet: '#4B2158',
      gold: '#F2BE42',
      gem: '#00E5FF'
    },
    velvet_cobalt: {
      wood: '#4B3A2C',
      gilt: '#E8BC52',
      iron: '#344156',
      velvet: '#234C8F',
      gold: '#FFCA3A',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.48 * S;
  const baseD = 0.68 * S;
  const footH = 0.056 * S;
  const plinthH = 0.044 * S;
  const bodyBotY = footH + plinthH - 0.008 * S;
  const wallT = 0.064 * S;
  const cavityD = baseH * 0.74;
  const cavityFloorY = bodyBotY + (baseH - cavityD);
  const lidH = 0.17 * S;
  const archH = 0.16 * S;
  const lidHingeY = bodyBotY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.014 * S;
  const rHandle = 0.064 * S;
  const rGem = 0.032 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthH, bodyBotY, wallT, cavityD,
    cavityFloorY, lidH, archH, lidHingeY, lidHingeZ, bandCount,
    rRivet, rHandle, rGem, smoothness
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matGilt = makeMat('mat_chest_gilt', 'metal_hardware', {
    color: pal.gilt,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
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
    hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_gilt) matByName.mat_chest_gilt.color.set(p.gilt);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.45);
    }
  });

  // Base hollow cavity & stepped gilded plinth
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.bodyBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.068 * S, L.plinthH, L.baseD + 0.068 * S, 0.014 * S, { segments: 2, smoothness: L.smoothness, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('chest_plinth', plinthGeo, matGilt));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetGeo = makeRoundedBox(L.baseW - L.wallT * 2 - 0.016 * S, 0.018 * S, L.baseD - L.wallT * 2 - 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.4 });
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Four lion-paw corner feet, gilded corner pilasters & chunky rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.016 * S, 0.16 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.014 * S, 0.068 * S, 0.012 * S, { segments: 2, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, lodSeg(8, 6), lodSeg(6, 5));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.055 * S);
      const fz = sz * (L.baseD * 0.5 - 0.055 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matGilt);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const pad = makeMesh(`chest_foot_pad_${tag}`, footPadGeo, matIron);
      pad.position.set(fx, 0.008 * S, fz);
      animGroup.add(pad);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matGilt);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.bodyBotY + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rivetF = makeMesh(`chest_corner_rivet_${tag}_${ryIdx}`, rivetGeo, matGold);
        rivetF.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.bodyBotY + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(rivetF);
      }
    }

    // Side forged carry handles with backplate & twin mount knuckles
    const sideTag = sx > 0 ? 'l' : 'r';
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.13 * S, 0.20 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
    const plate = markNamedPart(makeMesh(`chest_handle_plate_${sideTag}`, plateGeo, matGilt));
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.bodyBotY + L.baseH * 0.56, 0);
    animGroup.add(plate);
    plateGeo.dispose();

    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.030 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
    for (const [kIdx, kz] of [[1, -0.045 * S], [2, 0.045 * S]]) {
      const knuckle = makeMesh(`chest_handle_knuckle_${sideTag}_${kIdx}`, knuckleGeo, matIron);
      knuckle.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.bodyBotY + L.baseH * 0.60, kz);
      animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    const handleRing = markNamedPart(makeMesh(`chest_handle_${sideTag}`, new THREE.TorusGeometry(L.rHandle, 0.014 * S, lodSeg(8, 6), lodSeg(16, 10)), matIron));
    handleRing.rotation.y = Math.PI / 2;
    handleRing.rotation.z = sx * 0.18;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.028 * S), L.bodyBotY + L.baseH * 0.51, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); footPadGeo.dispose(); cornerPostGeo.dispose();

  // Parametric vertical gilded bands on front & back of base (driven by bandCount)
  const bandXs = [];
  if (L.bandCount === 2) {
    bandXs.push(-L.baseW * 0.27, L.baseW * 0.27);
  } else if (L.bandCount === 3) {
    bandXs.push(-L.baseW * 0.31, 0, L.baseW * 0.31);
  } else {
    bandXs.push(-L.baseW * 0.33, -L.baseW * 0.12, L.baseW * 0.12, L.baseW * 0.33);
  }

  const baseRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.008 * S, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }));
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    // Back face gets all bands; front face skips center band when bandCount === 3 to frame the royal lock
    if (!(L.bandCount === 3 && Math.abs(bx) < 0.01)) {
      const fRib = makeMesh(`chest_front_band_${i + 1}`, baseRibGeo, matGilt);
      fRib.position.set(bx, L.bodyBotY + L.baseH * 0.5, L.baseD * 0.5 + 0.006 * S);
      animGroup.add(fRib);

      const fRivet = makeMesh(`chest_front_band_rivet_${i + 1}`, rivetGeo, matGold);
      fRivet.position.set(bx, L.bodyBotY + L.baseH * 0.20, L.baseD * 0.5 + 0.018 * S);
      animGroup.add(fRivet);
    }

    const bRib = makeMesh(`chest_back_band_${i + 1}`, baseRibGeo, matGilt);
    bRib.position.set(bx, L.bodyBotY + L.baseH * 0.5, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(bRib);

    const bRivet = makeMesh(`chest_back_band_rivet_${i + 1}`, rivetGeo, matGold);
    bRivet.position.set(bx, L.bodyBotY + L.baseH * 0.22, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(bRivet);
  }
  baseRibGeo.dispose();

  // Ornate royal lock escutcheon & glowing faceted gem on front (+Z)
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.095 * S, 0.072 * S], [0.095 * S, 0.072 * S],
      [0.082 * S, -0.055 * S], [0, -0.118 * S], [-0.082 * S, -0.055 * S]
    ],
    0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matGilt));
  lockPlate.position.set(0, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.018 * S, 0.010 * S, { segments: 2, smoothness: 2.4 }));
  const lockBezel = makeMesh('chest_lock_bezel', lockBezelGeo, matIron);
  lockBezel.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.026 * S);
  lockBezel.rotation.z = Math.PI / 4;
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockGem = markNamedPart(makeMesh('chest_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))), matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.038 * S);
  animGroup.add(lockGem);

  // Front & back heraldic filigree decals via mountSurfaceDecal
  const matFrontCrest = makeCanvasDecal('mat_chest_front_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B1B0F',
      primaryColor: '#E2B144',
      accentColor: '#FFF2C6',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('chest_front_crest_decal', baseMesh, matFrontCrest, [0.24 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.135 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackSeal = makeCanvasDecal('mat_chest_back_seal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: '#2B1B0F',
      primaryColor: '#D9A74A',
      accentColor: '#F7C948',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('chest_back_seal_decal', baseMesh, matBackSeal, [0.26 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior overflowing treasure hoard (coins, tilted royal chalice, faceted gems)
  if (hasTreasureHoard) {
    const innerW = L.baseW - L.wallT * 2 - 0.04 * S;
    const innerD = L.baseD - L.wallT * 2 - 0.04 * S;
    const moundGeo = makeSmoothBlob(innerW * 0.34, {
      wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 7),
      amp: 0.085, freq: 3.2, scaleX: 1.28, scaleY: 0.42, scaleZ: (innerD / innerW) * 1.18, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + L.cavityD * 0.52, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const coinStackGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.075 * S, lodSeg(12, 8));
    const stackCoords = [
      [-innerW * 0.30, 0.055 * S, 0.08 * S],
      [innerW * 0.28, 0.062 * S, 0.06 * S],
      [-innerW * 0.16, 0.072 * S, -0.10 * S],
      [innerW * 0.14, 0.068 * S, -0.09 * S]
    ];
    for (let si = 0; si < stackCoords.length; si++) {
      const [sx, sy, sz] = stackCoords[si];
      const stack = makeMesh(`chest_coin_stack_${si + 1}`, coinStackGeo, matGold);
      stack.position.set(sx, L.cavityFloorY + L.cavityD * 0.62 + sy, sz);
      stack.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
      animGroup.add(stack);
    }
    coinStackGeo.dispose();

    // Sculpted asymmetric gilded chalice nestled in right hoard
    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.040 * S, 0.014 * S],
      [0.014 * S, 0.026 * S],
      [0.012 * S, 0.082 * S],
      [0.024 * S, 0.094 * S],
      [0.058 * S, 0.125 * S],
      [0.066 * S, 0.185 * S],
      [0.056 * S, 0.185 * S],
      [0.044 * S, 0.126 * S],
      [0, 0.118 * S]
    ], lodSeg(14, 10));
    const chalice = markNamedPart(makeMesh('chest_hoard_chalice', chaliceGeo, matGilt));
    chalice.position.set(innerW * 0.24, L.cavityFloorY + L.cavityD * 0.66, -0.02 * S);
    chalice.rotation.set(0.24, 0.55, -0.62);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Faceted glowing hoard gems
    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const gemCoords = [
      [-innerW * 0.22, 0.085 * S, 0.04 * S],
      [0.02 * S, 0.115 * S, 0.05 * S],
      [-0.08 * S, 0.095 * S, -0.07 * S],
      [innerW * 0.12, 0.092 * S, 0.09 * S]
    ];
    for (let gi = 0; gi < gemCoords.length; gi++) {
      const [gx, gy, gz] = gemCoords[gi];
      const g = makeMesh(`chest_hoard_gem_${gi + 1}`, hoardGemGeo, matGem, false);
      g.position.set(gx, L.cavityFloorY + L.cavityD * 0.68 + gy, gz);
      g.rotation.set(0.35 * (gi + 1), 0.72 * (gi + 1), 0.22 * (gi + 1));
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  // Zeroed Rest Pose lid_pivot at upper-rear rim -> lid_open_offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow vaulted wooden lid
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true,
    wallThickness: 0.042 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Gilded end-cap collars on left/right edges of vaulted lid
  const endCapBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.078 * S, L.lidH + 0.018 * S,
    L.baseD + 0.028 * S, L.baseD + 0.032 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.032 * S }
  ));
  for (const sx of [-1, 1]) {
    const capBand = makeMesh(`chest_lid_endcap_${sx > 0 ? 'l' : 'r'}`, endCapBandGeo, matGilt);
    capBand.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(capBand);
  }
  endCapBandGeo.dispose();

  // Parametric hollow vaulted gilded ribs across lid (bandCount) + rear forged hinge knuckles
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.022 * S,
    L.baseD + 0.032 * S, L.baseD + 0.036 * S, L.archH + 0.020 * S,
    { hollow: true, wallThickness: 0.032 * S }
  ));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.088 * S, lodSeg(10, 8));
  hingeBarrelGeo.rotateZ(Math.PI / 2);

  for (let bi = 0; bi < bandXs.length; bi++) {
    const bx = bandXs[bi];
    const band = makeMesh(`chest_lid_band_${bi + 1}`, lidBandGeo, matGilt);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    // Top crown rivet on each rib
    const crownRivet = makeMesh(`chest_lid_rivet_${bi + 1}`, rivetGeo, matGold);
    crownRivet.position.set(bx, L.lidH + L.archH + 0.020 * S, L.baseD * 0.5);
    lidOffset.add(crownRivet);

    // Rear forged hinge barrel bridging lid_pivot axis (back_34 mechanical detail)
    const hingeBarrel = makeMesh(`chest_rear_hinge_${bi + 1}`, hingeBarrelGeo, matIron);
    hingeBarrel.position.set(bx, 0, -0.010 * S);
    lidPivot.add(hingeBarrel);
  }
  lidBandGeo.dispose(); hingeBarrelGeo.dispose(); rivetGeo.dispose();

  // Top-down hero detail: gilded ridge spine & center crown medallion
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.04 * S, 0.024 * S, 0.056 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
  const spineMesh = markNamedPart(makeMesh('chest_lid_spine', spineGeo, matGilt));
  spineMesh.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const crownMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.085 * S, 0], [0, 0.068 * S], [0.085 * S, 0], [0, -0.068 * S]
    ],
    0.024 * S, 0.007 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const crownMedallion = markNamedPart(makeMesh('chest_lid_medallion', crownMedallionGeo, matGold));
  crownMedallion.position.set(0, L.lidH + L.archH + 0.022 * S, L.baseD * 0.5);
  lidOffset.add(crownMedallion);
  crownMedallionGeo.dispose();

  // Front gilded lid hasp overlapping lock plate
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.115 * S, 0.028 * S, 0.009 * S, { segments: 2, smoothness: 2.5 }));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matGilt));
  hasp.position.set(0, -0.014 * S, L.baseD + 0.022 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityD * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.cavityFloorY + L.cavityD * 0.60, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.cavityFloorY + L.cavityD * 0.60, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.032 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_large_gilded_chest',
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