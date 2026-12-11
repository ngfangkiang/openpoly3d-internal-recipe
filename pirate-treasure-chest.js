// Asset: pirate_treasure_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pirate_treasure_chest',
  name: 'Pirate Treasure Chest',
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
  sceneTags: ['pirate', 'chest', 'treasure', 'nautical', 'dungeon', 'prop', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined chest cavity for primary loot drops or glowing relics',
    top_stack: 'Top center of vaulted lid for stacking lanterns, maps, or small props',
    slot_1: 'Secondary interior treasure slot for extra coins or small artifacts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'buccaneer_oak',
      options: ['buccaneer_oak', 'cursed_blackpearl', 'royal_galleon']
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
      label: 'Buccaneer Oak Coffer',
      values: { colorway: 'buccaneer_oak', accentColor: '', chestWidth: 0.94, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Deck Strongbox',
      values: { colorway: 'cursed_blackpearl', accentColor: '', chestWidth: 0.72, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Galleon Hoard',
      values: { colorway: 'royal_galleon', accentColor: '', chestWidth: 1.22, hasTreasureHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Ghost Treasure',
      values: { colorway: 'cursed_blackpearl', accentColor: '#00E5FF', chestWidth: 0.98, hasTreasureHoard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Sea Chest',
      values: { colorway: 'royal_galleon', accentColor: '#FF9E2C', chestWidth: 1.12, hasTreasureHoard: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pirate_cutlass_blade',
    'gold_doubloon_pouch',
    'brass_ship_lantern',
    'rum_powder_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['buccaneer_oak', 'cursed_blackpearl', 'royal_galleon'], 'buccaneer_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasTreasureHoard, openAmount, nightMode, scale: scaleVal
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
    buccaneer_oak: {
      wood: '#7C4D2B', woodDark: '#56331B', brass: '#D8A448', iron: '#3A414A',
      velvet: '#8F2433', gold: '#F4BE3C', gem: '#FF3B6B', jewelSec: '#2FA866'
    },
    cursed_blackpearl: {
      wood: '#3E3630', woodDark: '#292420', brass: '#8E99A8', iron: '#2A3038',
      velvet: '#2C3D5E', gold: '#D8AD48', gem: '#00E5FF', jewelSec: '#7B4CE2'
    },
    royal_galleon: {
      wood: '#6B3420', woodDark: '#4B2214', brass: '#E8BC52', iron: '#433830',
      velvet: '#9E1E2B', gold: '#FFCC3D', gem: '#FF9E2C', jewelSec: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.buccaneer_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const wallT = 0.056 * S;
  const recessDepth = baseH * 0.72;
  const footH = 0.044 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - recessDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const bandOffX = baseW * 0.28;
  const rRivet = 0.012 * S;
  const rHandle = 0.056 * S;
  const rCoin = 0.022 * S;
  const rPearl = 0.013 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, recessDepth, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, bandOffX,
    rRivet, rHandle, rCoin, rPearl, smoothK
  });

  const matWood = makeMat('mat_pirate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle', microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_pirate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle', microKind: 'wood'
  });
  const matBrass = makeMat('mat_pirate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_pirate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_pirate_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_pirate_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matPearl = makeMat('mat_pirate_pearl', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.10
  });
  const matJewelSec = makeMat('mat_pirate_jewel_sec', 'secondary_trim', {
    color: pal.jewelSec, roughness: 0.12, metalness: 0.22
  });
  const matGem = makeMat('mat_pirate_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.buccaneer_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pirate_wood) matByName.mat_pirate_wood.color.set(p.wood);
    if (matByName.mat_pirate_wood_dark) matByName.mat_pirate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pirate_brass) matByName.mat_pirate_brass.color.set(p.brass);
    if (matByName.mat_pirate_iron) matByName.mat_pirate_iron.color.set(p.iron);
    if (matByName.mat_pirate_velvet) matByName.mat_pirate_velvet.color.set(p.velvet);
    if (matByName.mat_pirate_gold) matByName.mat_pirate_gold.color.set(p.gold);
    if (matByName.mat_pirate_jewel_sec) matByName.mat_pirate_jewel_sec.color.set(p.jewelSec);
    if (matByName.mat_pirate_gem) {
      matByName.mat_pirate_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pirate_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_pirate_gem, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW + 0.028 * S, 0.044 * S, L.baseD + 0.028 * S, 0.012 * S, 2, L.smoothK);
  const plinthMesh = markNamedPart(makeMesh('chest_base_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + 0.022 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.018 * S, L.innerD - 0.014 * S, 0.006 * S, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.014 * S, { segments: 2, smoothness: L.smoothK, taper: 0.88 }));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.011 * S, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const ry of [0.24, 0.78]) {
        const rivetF = makeMesh(`chest_corner_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matGold);
        rivetF.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivetF);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.12 * S, 0.14 * S, 0.008 * S, 1, 2.5));
    const handlePlate = makeMesh(`chest_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matIron);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handlePlate);
    plateGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass));
    handleRing.rotation.set(0, Math.PI / 2, sx * -0.18);
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
    ringGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const vStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.008 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  const hBattenGeo = makeRoundedBox(L.baseW - 0.09 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.072 * S, 10);

  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    const batten = makeMesh(`chest_plank_batten_${faceTag}`, hBattenGeo, matWoodDark);
    batten.position.set(0, L.footH + L.baseH * 0.52, sz * (L.baseD * 0.5 + 0.004 * S));
    batten.rotation.z = (rand() - 0.5) * 0.018;
    animGroup.add(batten);

    for (const [bIdx, bx] of [[1, -L.bandOffX], [2, L.bandOffX]]) {
      const strap = makeMesh(`chest_strap_${faceTag}_${bIdx}`, vStrapGeo, matIron);
      strap.position.set(bx, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(strap);

      for (const ry of [0.22, 0.78]) {
        const sRivet = makeMesh(`chest_strap_rivet_${faceTag}_${bIdx}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        sRivet.position.set(bx, L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.021 * S));
        animGroup.add(sRivet);
      }

      if (sz < 0) {
        const knuckle = makeMesh(`chest_hinge_knuckle_${bIdx}`, hingeKnuckleGeo, matBrass);
        knuckle.rotation.z = Math.PI / 2;
        knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
        animGroup.add(knuckle);
      }
    }
  }
  vStrapGeo.dispose();
  hBattenGeo.dispose();
  hingeKnuckleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082 * S, 0.062 * S], [0.082 * S, 0.062 * S], [0.066 * S, -0.072 * S], [0, -0.105 * S], [-0.066 * S, -0.072 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.074 * S, 0.032 * S, 0.010 * S, 2, 2.4));
  const padlockBody = markNamedPart(makeMesh('chest_padlock_body', padlockBodyGeo, matIron));
  padlockBody.position.set(0, L.lidHingeY - 0.145 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0075 * S, 8, 14, Math.PI);
  const shackle = makeMesh('chest_padlock_shackle', shackleGeo, matBrass);
  shackle.position.set(0, L.lidHingeY - 0.112 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(shackle);
  shackleGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pirate_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#331E11';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A448';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F4BE3C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.25, h * 0.26);
    ctx2d.lineTo(w * 0.75, h * 0.74);
    ctx2d.moveTo(w * 0.75, h * 0.26);
    ctx2d.lineTo(w * 0.25, h * 0.74);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.5 - 12, h * 0.56, 24, 14);
    ctx2d.fillStyle = '#2B180E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 8, h * 0.44, 5, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 8, h * 0.44, 5, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('chest_front_pirate_crest', baseMesh, matCrestDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearPlateDecal = makeCanvasDecal('mat_pirate_manifest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2D2016';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4923E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4D48C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAPT. FLINT', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NO. 1715', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('chest_rear_manifest_plate', baseMesh, matRearPlateDecal, [0.24 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.24, scaleY: 0.38, scaleZ: 0.72, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + L.recessDepth * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const coinGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, 0.008 * S, 8);
    const coinCoords = [
      [-0.22, 0.04, 0.08], [-0.14, 0.08, -0.06], [-0.04, 0.11, 0.09],
      [0.08, 0.10, -0.05], [0.18, 0.07, 0.07], [0.24, 0.04, -0.08],
      [-0.09, 0.09, -0.10], [0.14, 0.08, 0.11]
    ];
    for (const [idx, [cx, cy, cz]] of coinCoords.entries()) {
      const coin = makeMesh(`chest_doubloon_${idx + 1}`, coinGeo, matGold);
      coin.position.set(cx * (L.innerW / 0.80), L.cavityFloorY + L.recessDepth * 0.64 + cy * S, cz * (L.innerD / 0.46));
      coin.rotation.set((rand() - 0.5) * 0.7, rand() * Math.PI, (rand() - 0.5) * 0.7);
      animGroup.add(coin);
    }
    coinGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.034 * S, 0.012 * S], [0.012 * S, 0.022 * S],
      [0.010 * S, 0.068 * S], [0.018 * S, 0.076 * S], [0.042 * S, 0.102 * S],
      [0.046 * S, 0.145 * S], [0.038 * S, 0.145 * S], [0.030 * S, 0.106 * S], [0, 0.098 * S]
    ], 14);
    const goblet = markNamedPart(makeMesh('chest_gold_goblet', gobletGeo, matGold));
    goblet.position.set(-L.innerW * 0.24, L.cavityFloorY + L.recessDepth * 0.68, -0.02 * S);
    goblet.rotation.set(0.35, 0.4, -0.48);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const pearl = makeMesh(`chest_pearl_${i + 1}`, pearlGeo, matPearl);
      pearl.position.set(
        (0.06 + t * 0.18) * S,
        L.cavityFloorY + L.recessDepth * 0.74 + Math.sin(t * Math.PI) * 0.028 * S,
        (0.08 - t * 0.12) * S
      );
      animGroup.add(pearl);
    }
    pearlGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const gemLayout = [
      [1, -0.06, 0.08, 0.04, matGem],
      [2, 0.11, 0.09, -0.04, matGem],
      [3, 0.02, 0.11, -0.01, matJewelSec],
      [4, -0.16, 0.06, 0.07, matJewelSec]
    ];
    for (const [gi, gx, gy, gz, gMat] of gemLayout) {
      const gem = makeMesh(`chest_hoard_gem_${gi}`, hoardGemGeo, gMat, false);
      gem.position.set(gx * (L.innerW / 0.80), L.cavityFloorY + L.recessDepth * 0.68 + gy * S, gz * (L.innerD / 0.46));
      gem.rotation.set(0.35 * gi, 0.8 * gi, 0.25 * gi);
      animGroup.add(gem);
    }
    hoardGemGeo.dispose();
  }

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
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const innerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.070 * S, 0.074 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.bandOffX], [2, L.bandOffX]]) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, innerBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_rivet_top_${bIdx}`, rivetGeo, matGold);
    topRivet.position.set(bx, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);

    const rearRivet = makeMesh(`chest_lid_rivet_rear_${bIdx}`, rivetGeo, matGold);
    rearRivet.position.set(bx, L.lidH * 0.55, -0.015 * S);
    lidOffset.add(rearRivet);
  }
  innerBandGeo.dispose();

  const endBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.048 * S, 0.052 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD + 0.026 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [eIdx, ex] of [[1, -(L.baseW * 0.5 - 0.022 * S)], [2, L.baseW * 0.5 - 0.022 * S]]) {
    const endBand = makeMesh(`chest_lid_end_band_${eIdx}`, endBandGeo, matIron);
    endBand.position.set(ex, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(endBand);
  }
  endBandGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, 0.022 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  const spineMesh = markNamedPart(makeMesh('chest_lid_crown_spine', spineGeo, matBrass));
  spineMesh.position.set(0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.105 * S, 0.024 * S, 0.008 * S, 2, 2.6));
  const haspMesh = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.12 * S, 0.04 * S], [0, 0, 0], {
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