// Asset: underwater_sunken_chest | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Waterlogged vaulted treasure chest with hollow base/lid, verdigris brass bands,
// zeroed rear lid_pivot, sunken doubloon & pearl hoard, and asymmetric reef coral/barnacle/kelp growth.

export const meta = {
  id: 'underwater_sunken_chest',
  name: 'Underwater Sunken Chest',
  pack: 'underwater',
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
  sceneTags: ['underwater', 'sunken', 'chest', 'treasure', 'pirate', 'coral', 'reef', 'ocean', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow chest cavity for hero relics or glowing sea artifacts',
    slot_1: 'Left interior cavity slot for small pickups or potions',
    slot_2: 'Right interior cavity slot for small pickups or coins',
    top_stack: 'Top center of vaulted lid for stacking lanterns, shells, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'barnacle_oak',
      options: ['barnacle_oak', 'abyssal_bronze', 'coral_gilded']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasTreasureHoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoralGrowth: {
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
      label: 'Barnacle Oak Chest',
      values: {
        colorway: 'barnacle_oak',
        accentColor: '',
        chestWidth: 0.96,
        hasTreasureHoard: true,
        hasCoralGrowth: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Coffer',
      values: {
        colorway: 'abyssal_bronze',
        accentColor: '',
        chestWidth: 0.72,
        hasTreasureHoard: false,
        hasCoralGrowth: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Reef Hoard',
      values: {
        colorway: 'coral_gilded',
        accentColor: '',
        chestWidth: 1.24,
        hasTreasureHoard: true,
        hasCoralGrowth: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Bioluminescent Abyssal Vault',
      values: {
        colorway: 'abyssal_bronze',
        accentColor: '#00E5FF',
        chestWidth: 1.00,
        hasTreasureHoard: true,
        hasCoralGrowth: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Overgrown Empty Reliquary',
      values: {
        colorway: 'coral_gilded',
        accentColor: '#FF9E2C',
        chestWidth: 1.12,
        hasTreasureHoard: false,
        hasCoralGrowth: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'sunken_ship_anchor',
    'glowing_giant_clam',
    'coral_reef_cluster',
    'brass_diving_helmet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['barnacle_oak', 'abyssal_bronze', 'coral_gilded'], 'barnacle_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.24, 0.96);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const hasCoralGrowth = options.hasCoralGrowth !== undefined ? Boolean(options.hasCoralGrowth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasTreasureHoard, hasCoralGrowth, openAmount, nightMode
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
    barnacle_oak: {
      wood: '#5E4B3C',
      trim: '#5F8D7B',
      iron: '#343D46',
      velvet: '#1E4658',
      gold: '#E8B63E',
      coral: '#E86A58',
      barnacle: '#D4CFC0',
      kelp: '#2E6F52',
      pearl: '#F4F1E8',
      gem: '#00E5FF'
    },
    abyssal_bronze: {
      wood: '#3D474D',
      trim: '#9A7D4E',
      iron: '#283038',
      velvet: '#1B3048',
      gold: '#D9A74A',
      coral: '#C9567A',
      barnacle: '#BFC8CC',
      kelp: '#23594A',
      pearl: '#E6F2F5',
      gem: '#00E5FF'
    },
    coral_gilded: {
      wood: '#7A5438',
      trim: '#D4A24C',
      iron: '#3D424B',
      velvet: '#2A4E5C',
      gold: '#F5C242',
      coral: '#FF7D54',
      barnacle: '#E5DCC8',
      kelp: '#3A825E',
      pearl: '#FFF6E8',
      gem: '#38F2B0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.barnacle_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const wallT = 0.056 * S;
  const footH = 0.040 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH * 0.28;
  const rRivet = 0.012 * S;
  const rHandle = 0.056 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, rRivet, rHandle
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCoral = makeMat('mat_chest_coral', 'organic_skin', {
    color: pal.coral, roughness: 0.62, metalness: 0.02, microKind: 'stone'
  });
  const matBarnacle = makeMat('mat_chest_barnacle', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.88, metalness: 0.01, weathering: 'subtle'
  });
  const matKelp = makeMat('mat_chest_kelp', 'cloth_accent', {
    color: pal.kelp, roughness: 0.52, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPearl = makeMat('mat_chest_pearl', 'glass_clear', {
    color: pal.pearl, roughness: 0.12, metalness: 0.18, clearcoat: 0.6
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.barnacle_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_coral) matByName.mat_chest_coral.color.set(p.coral);
    if (matByName.mat_chest_barnacle) matByName.mat_chest_barnacle.color.set(p.barnacle);
    if (matByName.mat_chest_kelp) matByName.mat_chest_kelp.color.set(p.kelp);
    if (matByName.mat_chest_pearl) matByName.mat_chest_pearl.color.set(p.pearl);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  // 1. Hollow Recessed Base + Interior Velvet Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.72, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const liningGeo = makeRoundedBox(L.baseW - L.wallT * 2.25, 0.032 * S, L.baseD - L.wallT * 2.25, 0.008 * S, 2, smoothVal);
  const liningMesh = makeMesh('chest_interior_lining', liningGeo, matVelvet);
  liningMesh.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // 2. Corner Feet, Brackets, Side Rings, Rear Straps & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 2, smoothVal, 0.90));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.014 * S, 0.058 * S, 0.011 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.11 * S, 0.007 * S, 2, smoothVal));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const fbTag = sz > 0 ? 'f' : 'b';

      const foot = makeMesh(`chest_foot_${sideTag}_${fbTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sideTag}_${fbTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const rivet = makeMesh(`chest_rivet_${sideTag}_${fbTag}_${ryIdx}`, rivetGeo, matIron);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.012 * S),
          L.footH + L.baseH * ryFrac,
          sz * (L.baseD * 0.5 + 0.014 * S)
        );
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`chest_handle_plate_${sideTag}`, handlePlateGeo, matTrim);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`chest_handle_${sideTag}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = 0.14;
    ring.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(ring);
  }

  // Lower horizontal hull iron strap (inset cleanly between corner posts to avoid Z-fighting)
  const lowerStrapFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.092 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, smoothVal));
  for (const sz of [-1, 1]) {
    const strap = makeMesh(`chest_lower_strap_${sz > 0 ? 'f' : 'b'}`, lowerStrapFrontGeo, matIron);
    strap.position.set(0, L.footH + 0.052 * S, sz * (L.baseD * 0.5 + 0.005 * S));
    animGroup.add(strap);
  }
  lowerStrapFrontGeo.dispose();

  // Rear vertical hinge straps + hinge knuckle barrels (Back-3/4 Polish)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.055 * S, 0.022 * S, 0.007 * S, 2, smoothVal));
  const knuckleGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.082 * S, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const rStrap = makeMesh(`chest_rear_strap_${hIdx}`, rearStrapGeo, matTrim);
    rStrap.position.set(hx, L.footH + L.baseH * 0.53, L.lidHingeZ - 0.006 * S);
    animGroup.add(rStrap);

    const knuckle = makeMesh(`chest_hinge_knuckle_${hIdx}`, knuckleGeo, matIron);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const rRiv = makeMesh(`chest_rear_rivet_${hIdx}`, rivetGeo, matIron);
    rRiv.position.set(hx, L.footH + L.baseH * 0.34, L.lidHingeZ - 0.017 * S);
    animGroup.add(rRiv);
  }
  rearStrapGeo.dispose(); knuckleGeo.dispose();
  footGeo.dispose(); cornerPostGeo.dispose(); handlePlateGeo.dispose(); handleRingGeo.dispose();

  // 3. Front Anchor-Shield Lock Plate, Glowing Abyssal Gem & Nautical Crest Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.078 * S, 0.058 * S],
      [0.078 * S, 0.058 * S],
      [0.064 * S, -0.052 * S],
      [0, -0.098 * S],
      [-0.064 * S, -0.052 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const gemBezelGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 12);
  const gemBezel = makeMesh('chest_lock_bezel', gemBezelGeo, matIron);
  gemBezel.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(gemBezel);
  gemBezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_nautical_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#253942',
      primaryColor: '#5F8D7B',
      accentColor: '#E8B63E',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sunken Treasure Hoard (Structure Toggle #1)
  if (hasTreasureHoard) {
    const moundW = Math.min(L.baseW * 0.30, (L.baseW - L.wallT * 2.6) * 0.42);
    const moundGeo = makeSmoothBlob(moundW, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.18, scaleY: 0.42, scaleZ: 0.72, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.088 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0.0, 0.0],
      [0.036 * S, 0.0],
      [0.032 * S, 0.014 * S],
      [0.012 * S, 0.028 * S],
      [0.011 * S, 0.068 * S],
      [0.044 * S, 0.092 * S],
      [0.048 * S, 0.138 * S],
      [0.036 * S, 0.138 * S],
      [0.030 * S, 0.102 * S],
      [0.0, 0.094 * S]
    ], 12);
    const chalice = markNamedPart(makeMesh('chest_sunken_chalice', chaliceGeo, matGold));
    chalice.position.set(L.baseW * 0.16, L.cavityFloorY + 0.115 * S, -0.02 * S);
    chalice.rotation.set(0.28, 0.4, -0.62);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const crystalSpots = [
      [1, -L.baseW * 0.16, 0.055 * S, 0.05 * S, 1.0],
      [2, 0.02 * S, 0.082 * S, -0.03 * S, 1.15],
      [3, L.baseW * 0.10, 0.045 * S, 0.07 * S, 0.85]
    ];
    for (const [ci, cx, cy, cz, cScale] of crystalSpots) {
      const crys = makeMesh(`chest_hoard_crystal_${ci}`, crystalGeo, matGem, false);
      crys.position.set(cx, L.cavityFloorY + 0.10 * S + cy, cz);
      crys.rotation.set(0.35 * ci, 0.8 * ci, 0.25 * ci);
      crys.scale.set(cScale, cScale * 1.35, cScale);
      animGroup.add(crys);
    }
    crystalGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const pearlSpots = [
      [1, -L.baseW * 0.08, 0.068 * S, 0.08 * S],
      [2, -L.baseW * 0.21, 0.042 * S, -0.06 * S],
      [3, L.baseW * 0.19, 0.046 * S, 0.06 * S],
      [4, 0.05 * S, 0.074 * S, 0.06 * S]
    ];
    for (const [pi, px, py, pz] of pearlSpots) {
      const pearl = makeMesh(`chest_hoard_pearl_${pi}`, pearlGeo, matPearl);
      pearl.position.set(px, L.cavityFloorY + 0.10 * S + py, pz);
      animGroup.add(pearl);
    }
    pearlGeo.dispose();
  }

  // 5. Zeroed Rear Hinge Pivot -> Open Offset -> Hollow Vaulted Lid & Bands
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.070 * S, 0.074 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRiv = makeMesh(`chest_lid_rivet_${bIdx}`, rivetGeo, matIron);
    topRiv.position.set(bx, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5);
    lidOffset.add(topRiv);
  }
  bandGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.10 * S, 0.018 * S, 0.042 * S, 0.006 * S, 2, smoothVal));
  const spineBar = makeMesh('chest_lid_spine', spineGeo, matIron);
  spineBar.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(spineBar);
  spineGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.096 * S, 0.024 * S, 0.008 * S, 2, smoothVal));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.012 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();
  rivetGeo.dispose();

  // 6. Asymmetric Marine Coral, Barnacles & Kelp Encrustation (Structure Toggle #2)
  if (hasCoralGrowth) {
    const coralBranchSpecs = [
      {
        name: 'chest_coral_main',
        pts: [
          [L.baseW * 0.44, L.footH + 0.08 * S, L.baseD * 0.42],
          [L.baseW * 0.50, L.footH + 0.18 * S, L.baseD * 0.48],
          [L.baseW * 0.56, L.footH + 0.30 * S, L.baseD * 0.44],
          [L.baseW * 0.59, L.footH + 0.41 * S, L.baseD * 0.40]
        ],
        radii: [0.036 * S, 0.028 * S, 0.020 * S, 0.010 * S]
      },
      {
        name: 'chest_coral_fork_a',
        pts: [
          [L.baseW * 0.50, L.footH + 0.18 * S, L.baseD * 0.48],
          [L.baseW * 0.55, L.footH + 0.24 * S, L.baseD * 0.56],
          [L.baseW * 0.52, L.footH + 0.34 * S, L.baseD * 0.59]
        ],
        radii: [0.024 * S, 0.018 * S, 0.009 * S]
      },
      {
        name: 'chest_coral_fork_b',
        pts: [
          [L.baseW * 0.46, L.footH + 0.10 * S, L.baseD * 0.40],
          [L.baseW * 0.53, L.footH + 0.14 * S, L.baseD * 0.32],
          [L.baseW * 0.58, L.footH + 0.22 * S, L.baseD * 0.28]
        ],
        radii: [0.022 * S, 0.016 * S, 0.008 * S]
      }
    ];
    for (const cSpec of coralBranchSpecs) {
      const cGeo = makeTaperedTube(cSpec.pts, cSpec.radii, 10, 7);
      const cMesh = markNamedPart(makeMesh(cSpec.name, cGeo, matCoral));
      animGroup.add(cMesh);
      cGeo.dispose();
    }

    const lidCoralGeo = makeTaperedTube([
      [-L.baseW * 0.36, L.lidH + L.archH * 0.52, L.baseD * 0.28],
      [-L.baseW * 0.42, L.lidH + L.archH * 0.95, L.baseD * 0.22],
      [-L.baseW * 0.45, L.lidH + L.archH * 1.38, L.baseD * 0.18]
    ], [0.028 * S, 0.020 * S, 0.009 * S], 9, 7);
    const lidCoral = markNamedPart(makeMesh('chest_lid_coral', lidCoralGeo, matCoral));
    lidOffset.add(lidCoral);
    lidCoralGeo.dispose();

    const barnacleGeo = makeLatheProfile([
      [0.0, 0.0],
      [0.028 * S, 0.0],
      [0.024 * S, 0.014 * S],
      [0.015 * S, 0.028 * S],
      [0.009 * S, 0.026 * S],
      [0.0, 0.018 * S]
    ], 8);
    const baseBarnacles = [
      [1, -L.baseW * 0.38, L.footH + 0.12 * S, L.baseD * 0.50, Math.PI * 0.5, 0, 0, 1.1],
      [2, -L.baseW * 0.33, L.footH + 0.16 * S, L.baseD * 0.50, Math.PI * 0.5, 0, 0, 0.78],
      [3, L.baseW * 0.26, L.footH + 0.09 * S, -L.baseD * 0.50, -Math.PI * 0.5, 0, 0, 1.0],
      [4, -L.baseW * 0.50, L.footH + 0.15 * S, -L.baseD * 0.16, 0, 0, Math.PI * 0.5, 0.95]
    ];
    for (const [bi, bx, by, bz, rx, ry, rz, bScale] of baseBarnacles) {
      const bMesh = makeMesh(`chest_barnacle_${bi}`, barnacleGeo, matBarnacle);
      bMesh.position.set(bx, by, bz);
      bMesh.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
      bMesh.scale.setScalar(bScale);
      animGroup.add(bMesh);
    }

    const lidBarnacles = [
      [1, L.baseW * 0.16, L.lidH + L.archH * 0.88, L.baseD * 0.64, 0.35, 0, -0.1, 1.05],
      [2, L.baseW * 0.22, L.lidH + L.archH * 0.80, L.baseD * 0.69, 0.42, 0, -0.14, 0.76],
      [3, -L.baseW * 0.14, L.lidH + L.archH * 0.86, L.baseD * 0.34, -0.32, 0, 0.12, 0.90]
    ];
    for (const [bi, bx, by, bz, rx, ry, rz, bScale] of lidBarnacles) {
      const lbMesh = makeMesh(`chest_lid_barnacle_${bi}`, barnacleGeo, matBarnacle);
      lbMesh.position.set(bx, by, bz);
      lbMesh.rotation.set(rx, ry, rz);
      lbMesh.scale.setScalar(bScale);
      lidOffset.add(lbMesh);
    }
    barnacleGeo.dispose();

    const kelpSpecs = [
      {
        name: 'chest_kelp_left',
        pts: [
          [-L.baseW * 0.46, L.footH + 0.04 * S, L.baseD * 0.26],
          [-L.baseW * 0.54, L.footH + 0.16 * S, L.baseD * 0.30],
          [-L.baseW * 0.52, L.footH + 0.30 * S, L.baseD * 0.22],
          [-L.baseW * 0.57, L.footH + 0.44 * S, L.baseD * 0.26]
        ]
      },
      {
        name: 'chest_kelp_rear',
        pts: [
          [L.baseW * 0.34, L.footH + 0.05 * S, -L.baseD * 0.46],
          [L.baseW * 0.39, L.footH + 0.18 * S, -L.baseD * 0.55],
          [L.baseW * 0.33, L.footH + 0.32 * S, -L.baseD * 0.52],
          [L.baseW * 0.37, L.footH + 0.43 * S, -L.baseD * 0.58]
        ]
      }
    ];
    for (const kSpec of kelpSpecs) {
      const kGeo = makeTaperedTube(kSpec.pts, [0.026 * S, 0.032 * S, 0.024 * S, 0.008 * S], 10, 6, {
        profile: 'ribbon',
        aspect: 0.28,
        normalHint: [0, 0, 1]
      });
      const kMesh = markNamedPart(makeMesh(kSpec.name, kGeo, matKelp));
      animGroup.add(kMesh);
      kGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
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