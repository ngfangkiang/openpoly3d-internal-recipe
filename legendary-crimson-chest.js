// Asset: legendary_crimson_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'legendary_crimson_chest',
  name: 'Legendary Crimson Chest',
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
  sceneTags: ['dungeon', 'chest', 'legendary', 'crimson', 'treasure', 'royal', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined crimson cavity for legendary relics or loot drops',
    slot_1: 'Front-left interior velvet tray slot for small artifact or key',
    slot_2: 'Front-right interior velvet tray slot for potion or gem',
    top_stack: 'Top center of vaulted lid for stacking candles, crowns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_crimson',
      options: ['imperial_crimson', 'obsidian_blood', 'royal_gilded']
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
      label: 'Imperial Crimson Chest',
      values: {
        colorway: 'imperial_crimson',
        accentColor: '',
        chestWidth: 0.98,
        bandCount: 3,
        hasTreasureHoard: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Obsidian Vault Strongbox',
      values: {
        colorway: 'obsidian_blood',
        accentColor: '',
        chestWidth: 0.76,
        bandCount: 2,
        hasTreasureHoard: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Sovereign Coffer',
      values: {
        colorway: 'royal_gilded',
        accentColor: '',
        chestWidth: 1.24,
        bandCount: 4,
        hasTreasureHoard: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Awakened Ruby Reliquary',
      values: {
        colorway: 'obsidian_blood',
        accentColor: '#FF3B6B',
        chestWidth: 1.02,
        bandCount: 3,
        hasTreasureHoard: true,
        openAmount: 0.55,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Empty Royal Coffer',
      values: {
        colorway: 'imperial_crimson',
        accentColor: '#FF9E2C',
        chestWidth: 1.12,
        bandCount: 4,
        hasTreasureHoard: false,
        openAmount: 0.35,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'crimson_skeleton_key',
    'royal_ruby_chalice',
    'gilded_dungeon_brazier',
    'crimson_velvet_coin_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_crimson', 'obsidian_blood', 'royal_gilded'], 'imperial_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.76, 1.24, 0.98);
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
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    imperial_crimson: {
      wood: '#7E1D28',
      trim: '#D9A441',
      bronze: '#2E262B',
      velvet: '#4B0E1A',
      gold: '#F4C142',
      gem: '#FF3B6B'
    },
    obsidian_blood: {
      wood: '#36272E',
      trim: '#C89648',
      bronze: '#22252E',
      velvet: '#5C1220',
      gold: '#E6B54C',
      gem: '#FF2A55'
    },
    royal_gilded: {
      wood: '#8E2726',
      trim: '#EAB949',
      bronze: '#463228',
      velvet: '#3F142C',
      gold: '#FFD154',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = 1.0;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.048 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const wallT = 0.058 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothK = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, wallT, lidHingeY, lidHingeZ,
    bandCount, hasTreasureHoard, smoothK
  });

  const matWood = makeMat('mat_crimson_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.64,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matVelvet = makeMat('mat_crimson_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_gilded_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_forged_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGold = makeMat('mat_hoard_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_legendary_ruby', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_crimson_wood) matByName.mat_crimson_wood.color.set(p.wood);
    if (matByName.mat_crimson_velvet) matByName.mat_crimson_velvet.color.set(p.velvet);
    if (matByName.mat_gilded_trim) matByName.mat_gilded_trim.color.set(p.trim);
    if (matByName.mat_forged_bronze) matByName.mat_forged_bronze.color.set(p.bronze);
    if (matByName.mat_hoard_gold) matByName.mat_hoard_gold.color.set(p.gold);
    if (matByName.mat_legendary_ruby) {
      matByName.mat_legendary_ruby.color.set(gHex);
      setDayEmissive(matByName.mat_legendary_ruby, gHex, 0.22);
      setNightEmissive(matByName.mat_legendary_ruby, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.74, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.baseW - L.wallT * 2.18, 0.032 * S, L.baseD - L.wallT * 2.18, 0.010 * S, 2, 2.3);
  const velvetPad = markNamedPart(makeMesh('chest_velvet_liner', velvetPadGeo, matVelvet));
  velvetPad.position.set(0, L.footH + L.baseH * 0.28, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.030 * S, 0.040 * S, L.baseD + 0.030 * S, 0.012 * S, 2, 2.8));
  const plinthMesh = markNamedPart(makeMesh('chest_base_plinth', plinthGeo, matBronze));
  plinthMesh.position.set(0, L.footH + 0.022 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.020 * S, 0.028 * S, L.baseD + 0.020 * S, 0.009 * S, 2, 2.8));
  const rimBand = markNamedPart(makeMesh('chest_upper_rim', rimBandGeo, matTrim));
  rimBand.position.set(0, L.lidHingeY - 0.016 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.014 * S, 2, 2.6, 0.86));
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH - 0.034 * S, 0.058 * S, 0.012 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideX = sx > 0 ? 'l' : 'r';
      const sideZ = sz > 0 ? 'f' : 'b';
      const fx = sx * (L.baseW * 0.5 - 0.048 * S);
      const fz = sz * (L.baseD * 0.5 - 0.048 * S);

      const foot = makeMesh(`chest_foot_${sideX}_${sideZ}`, footGeo, matBronze);
      foot.position.set(fx, (L.footH + 0.008 * S) * 0.5, fz);
      animGroup.add(foot);

      const footCap = makeMesh(`chest_foot_cap_${sideX}_${sideZ}`, footCapGeo, matTrim);
      footCap.position.set(fx, 0.012 * S, fz);
      animGroup.add(footCap);

      const post = makeMesh(`chest_corner_${sideX}_${sideZ}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, 0.24], [2, 0.52], [3, 0.78]]) {
        const rivet = makeMesh(`chest_corner_rivet_${sideX}_${sideZ}_${rIdx}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }

    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.068 * S, 0.044 * S], [0.068 * S, 0.044 * S], [0.052 * S, -0.044 * S], [-0.052 * S, -0.044 * S]],
      0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const sidePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matBronze);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const handleRing = makeMesh(`chest_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.058 * S, 0.013 * S, 8, 16), matTrim);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  footCapGeo.dispose();
  cornerPostGeo.dispose();

  const bandOffsetsX = [];
  if (L.bandCount === 2) {
    bandOffsetsX.push(-L.baseW * 0.28, L.baseW * 0.28);
  } else if (L.bandCount === 3) {
    bandOffsetsX.push(-L.baseW * 0.31, 0, L.baseW * 0.31);
  } else {
    bandOffsetsX.push(-L.baseW * 0.33, -L.baseW * 0.12, L.baseW * 0.12, L.baseW * 0.33);
  }

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.baseH - 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (let i = 0; i < bandOffsetsX.length; i++) {
    const bx = bandOffsetsX[i];
    if (Math.abs(bx) > 0.05 * S) {
      const fStrap = makeMesh(`chest_front_strap_${i + 1}`, baseStrapGeo, matTrim);
      fStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.006 * S);
      animGroup.add(fStrap);
    }
    const bStrap = makeMesh(`chest_back_strap_${i + 1}`, baseStrapGeo, matTrim);
    bStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(bStrap);
  }
  baseStrapGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.11 * S, 8);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.26], [2, L.baseW * 0.26]]) {
    const barrel = makeMesh(`chest_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBronze);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`chest_hinge_leaf_${hIdx}`, hingeLeafGeo, matTrim);
    leaf.position.set(hx, L.lidHingeY - 0.046 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.082 * S, 0.068 * S],
      [0.082 * S, 0.068 * S],
      [0.092 * S, 0.012 * S],
      [0.064 * S, -0.072 * S],
      [0, -0.112 * S],
      [-0.064 * S, -0.072 * S],
      [-0.092 * S, 0.012 * S]
    ],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.016 * S, 6)));
  lockBezelGeo.rotateX(Math.PI / 2);
  const lockBezel = makeMesh('chest_lock_bezel', lockBezelGeo, matBronze);
  lockBezel.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.029 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.scale.set(0.95, 1.18, 0.72);
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.034 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_crimson_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B0D16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EAB949';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B8822E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F4C142';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.62, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.lineTo(w * 0.38, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.27, {
      wSeg: 14, hSeg: 9, amp: 0.09, freq: 3.2, scaleX: 1.32, scaleY: 0.36, scaleZ: 0.76, seed: 19
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.56, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.038 * S, 0.012 * S],
      [0.014 * S, 0.022 * S],
      [0.011 * S, 0.068 * S],
      [0.022 * S, 0.076 * S],
      [0.048 * S, 0.118 * S],
      [0.052 * S, 0.145 * S],
      [0.042 * S, 0.145 * S],
      [0.036 * S, 0.102 * S],
      [0, 0.094 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('chest_royal_chalice', chaliceGeo, matGold));
    chalice.position.set(-L.baseW * 0.16, L.footH + L.baseH * 0.64, -0.02 * S);
    chalice.rotation.set(0.28, 0.45, -0.52);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.052 * S, 0.006 * S, 1, 2.8, 0.78));
    const ingotSpecs = [
      [1, L.baseW * 0.16, 0.02, 0.04, 0.22],
      [2, L.baseW * 0.18, 0.02, -0.04, -0.18],
      [3, L.baseW * 0.17, 0.054, 0.0, 0.08]
    ];
    for (const [idx, ix, iy, iz, ry] of ingotSpecs) {
      const ingot = makeMesh(`chest_gold_ingot_${idx}`, ingotGeo, matGold);
      ingot.position.set(ix, L.footH + L.baseH * 0.66 + iy * S, iz * S);
      ingot.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const gemCoords = [
      [1, -L.baseW * 0.08, 0.06, 0.06, 1.05],
      [2, L.baseW * 0.06, 0.07, -0.05, 0.92],
      [3, 0.0, 0.09, 0.02, 1.18],
      [4, -L.baseW * 0.22, 0.04, 0.05, 0.85],
      [5, L.baseW * 0.24, 0.04, 0.02, 0.82]
    ];
    for (const [gi, gx, gy, gz, gs] of gemCoords) {
      const g = makeMesh(`chest_hoard_ruby_${gi}`, hoardGemGeo, matGem, false);
      g.scale.set(gs, gs * 1.15, gs);
      g.position.set(gx, L.footH + L.baseH * 0.66 + gy * S, gz * S);
      g.rotation.set(0.32 * gi, 0.68 * gi, 0.21 * gi);
      animGroup.add(g);
    }
    hoardGemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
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

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.018 * S,
    L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (let i = 0; i < bandOffsetsX.length; i++) {
    const bx = bandOffsetsX[i];
    const band = makeMesh(`chest_lid_band_${i + 1}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rSide, rz] of [['f', L.baseD + 0.015 * S], ['b', -0.015 * S]]) {
      const bRivet = makeMesh(`chest_lid_rivet_${i + 1}_${rSide}`, rivetGeo, matGold);
      bRivet.position.set(bx, L.lidH * 0.48, rz);
      lidOffset.add(bRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const crestBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.026 * S, 0.048 * S, 0.008 * S, 2, 2.6));
  const crestBar = markNamedPart(makeMesh('chest_lid_crest_bar', crestBarGeo, matTrim));
  crestBar.position.set(0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
  lidOffset.add(crestBar);
  crestBarGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const crestGem = makeMesh('chest_lid_crest_gem', crestGemGeo, matGem, false);
  crestGem.scale.set(1.25, 0.72, 0.92);
  crestGem.position.set(0, L.lidH + L.archH + 0.024 * S, L.baseD * 0.5);
  lidOffset.add(crestGem);
  crestGemGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.034 * S, 0.056 * S],
      [0.034 * S, 0.056 * S],
      [0.026 * S, -0.054 * S],
      [0, -0.072 * S],
      [-0.026 * S, -0.054 * S]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, 0.004 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.footH + L.baseH * 0.52, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.footH + L.baseH * 0.52, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.026 * S, L.baseD * 0.5], [0, 0, 0], {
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