// Asset: wooden_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow-cavity oak chest with forged iron corner brackets, rear hinge barrels,
// vaulted hollow lid, optional velvet-lined treasure hoard, and glowing lock gem affordance.

export const meta = {
  id: 'wooden_chest',
  name: 'Wooden Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['wooden', 'chest', 'storage', 'dungeon', 'coffer', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside velvet-lined chest cavity for loot drops or glowing relic pickups',
    top_stack: 'Top center of closed lid for stacking candles, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'dark_walnut', 'aged_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.70,
      max: 1.20,
      step: 0.05
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasInteriorLoot: {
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
      label: 'Warm Oak Chest',
      values: { colorway: 'warm_oak', accentColor: '', chestWidth: 0.90, bandCount: 2, hasInteriorLoot: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Strongbox',
      values: { colorway: 'dark_walnut', accentColor: '', chestWidth: 0.70, bandCount: 2, hasInteriorLoot: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ironbound Coffer',
      values: { colorway: 'aged_pine', accentColor: '', chestWidth: 1.20, bandCount: 3, hasInteriorLoot: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Relic Chest',
      values: { colorway: 'dark_walnut', accentColor: '#00E5FF', chestWidth: 0.95, bandCount: 3, hasInteriorLoot: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Chest',
      values: { colorway: 'aged_pine', accentColor: '#FF9E2C', chestWidth: 1.05, bandCount: 2, hasInteriorLoot: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'iron_padlock_key',
    'wooden_dungeon_crate',
    'gold_coin_pouch',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'aged_pine'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.70, 1.20, 0.90);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasInteriorLoot = options.hasInteriorLoot !== undefined ? Boolean(options.hasInteriorLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, bandCount, hasInteriorLoot, openAmount, nightMode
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
    warm_oak:    { wood: '#9C6B3F', woodDark: '#6E4726', velvet: '#8B2635', iron: '#3A414A', brass: '#D4A24C', gold: '#F2B83B', gem: '#FF9E2C', scroll: '#F2E5C9' },
    dark_walnut: { wood: '#5E3D26', woodDark: '#3E2718', velvet: '#2E3B6E', iron: '#2F3540', brass: '#C79B50', gold: '#E0AE42', gem: '#00E5FF', scroll: '#E8DAC0' },
    aged_pine:   { wood: '#B08454', woodDark: '#7C5835', velvet: '#2E6146', iron: '#48505C', brass: '#DFB158', gold: '#FFCA3A', gem: '#FF3B6B', scroll: '#F5EBD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const gemHex = resolveHex(accentColor, pal.gem);
  const weatherMode = roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle';
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const baseW = chestWidth;
  const baseH = 0.39;
  const baseD = 0.56;
  const footH = 0.038;
  const wallT = 0.054;
  const cavityD = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityD;
  const lidH = 0.135;
  const archH = 0.125;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.0115;
  const rHinge = 0.016;
  const rHandle = 0.052;

  const L = strictLayout({
    baseW, baseH, baseD, footH, wallT, cavityD, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHinge, rHandle,
    bandCount, hasInteriorLoot
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherMode
  });
  const matWoodDark = makeMat('mat_chest_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weatherMode
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: weatherMode
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matScroll = makeMat('mat_chest_scroll', 'cloth_accent', {
    color: pal.scroll, roughness: 0.82, metalness: 0.0
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_wood_dark) matByName.mat_chest_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_scroll) matByName.mat_chest_scroll.color.set(p.scroll);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  // Primary hollow wooden chest base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.016, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Horizontal lower skirting rail stepped proud of base walls (zero Z-fighting)
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.020, 0.044, L.baseD + 0.020, 0.010, 2, smooth));
  const skirtMesh = markNamedPart(makeMesh('chest_base_skirt', skirtGeo, matWoodDark));
  skirtMesh.position.set(0, L.footH + 0.026, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // Velvet interior floor lining
  const velvetGeo = makeRoundedBox(L.baseW - L.wallT * 2 - 0.014, 0.024, L.baseD - L.wallT * 2 - 0.014, 0.008, 1, 2.4);
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_lining', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.012, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Feet, corner brackets, rivets, and side carry handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH, 0.115, 0.012, 2, smooth));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH + 0.014, 0.056, 0.010, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.072, 0.072, 0.008, 1, 2.6));
  const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.0115, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chest_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${tag}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.014), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.80]]) {
        const rivet = makeMesh(`chest_corner_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.012));
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const hBracket = makeMesh(`chest_handle_plate_${sideTag}`, bracketGeo, matIron);
    hBracket.position.set(sx * (L.baseW * 0.5 + 0.004), L.footH + L.baseH * 0.56, 0);
    animGroup.add(hBracket);

    const handleRing = markNamedPart(makeMesh(`chest_handle_${sideTag}`, handleGeo, matBrass));
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose();
  cornerPostGeo.dispose();
  bracketGeo.dispose();
  handleGeo.dispose();

  // Band X positions (2 or 3 bands driven by bandCount)
  const bandXs = L.bandCount === 3
    ? [-L.baseW * 0.31, 0, L.baseW * 0.31]
    : [-L.baseW * 0.28, L.baseW * 0.28];

  // Vertical front/back base strap bands + rear hinge knuckles
  const vStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, L.baseH - 0.016, 0.020, 0.006, 1, 2.8));
  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.044], [L.rHinge, -0.044], [L.rHinge, 0.044], [0, 0.044]],
    12
  );
  for (let i = 0; i < bandXs.length; i++) {
    const bx = bandXs[i];
    if (Math.abs(bx) > 0.02) {
      const fStrap = makeMesh(`chest_front_strap_${i + 1}`, vStrapGeo, matIron);
      fStrap.position.set(bx, L.footH + L.baseH * 0.5 + 0.004, L.baseD * 0.5 + 0.006);
      animGroup.add(fStrap);
    }

    const bStrap = makeMesh(`chest_back_strap_${i + 1}`, vStrapGeo, matIron);
    bStrap.position.set(bx, L.footH + L.baseH * 0.5 + 0.004, -L.baseD * 0.5 - 0.006);
    animGroup.add(bStrap);

    const barrel = makeMesh(`chest_hinge_barrel_${i + 1}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.006);
    animGroup.add(barrel);
  }
  vStrapGeo.dispose();
  hingeBarrelGeo.dispose();

  // Front shield lock plate & glowing faceted lock gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072, 0.056], [0.072, 0.056], [0.056, -0.068], [0, -0.098], [-0.056, -0.068]],
    0.020, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.052, L.baseD * 0.5 + 0.010);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.068, L.baseD * 0.5 + 0.026);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Front wood-carved heraldic crest decal (below lock plate, unobstructed)
  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2312';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8B5A32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.5 + 24, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.lineTo(w * 0.5 - 24, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22, 0.088], {
    face: '+z',
    offsetUV: [0, -0.108],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Optional interior treasure hoard (coins, gems, rolled parchment scroll)
  if (L.hasInteriorLoot) {
    const moundGeo = makeSmoothBlob(Math.min(L.baseW * 0.26, 0.25), {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.1, scaleX: 1.38, scaleY: 0.40, scaleZ: 0.78, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(-0.02, L.cavityFloorY + 0.115, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    const gemCoords = [
      [-0.14, 0.085, 0.05],
      [0.10, 0.095, -0.04],
      [-0.01, 0.112, 0.02]
    ];
    for (let gi = 0; gi < gemCoords.length; gi++) {
      const [gx, gy, gz] = gemCoords[gi];
      const gMesh = makeMesh(`chest_hoard_gem_${gi + 1}`, hoardGemGeo, matGem, false);
      gMesh.position.set(gx, L.cavityFloorY + 0.115 + gy, gz);
      gMesh.rotation.set(0.35 * (gi + 1), 0.72 * (gi + 1), 0.22 * (gi + 1));
      animGroup.add(gMesh);
    }
    hoardGemGeo.dispose();

    const scrollGeo = makeLatheProfile(
      [[0, -0.13], [0.028, -0.13], [0.025, -0.115], [0.026, 0.115], [0.028, 0.13], [0, 0.13]],
      12
    );
    const scrollMesh = markNamedPart(makeMesh('chest_treasure_scroll', scrollGeo, matScroll));
    scrollMesh.rotation.set(0.12, 0.25 + (rand() - 0.5) * 0.06, Math.PI / 2 - 0.16);
    scrollMesh.position.set(L.baseW * 0.22, L.cavityFloorY + 0.135, 0.06);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const ribbonGeo = makeLatheProfile(
      [[0, -0.016], [0.030, -0.016], [0.030, 0.016], [0, 0.016]],
      12
    );
    const ribbonMesh = makeMesh('chest_scroll_ribbon', ribbonGeo, matVelvet);
    ribbonMesh.rotation.copy(scrollMesh.rotation);
    ribbonMesh.position.copy(scrollMesh.position);
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();
  }

  // Zeroed rear hinge pivot + preview open offset group
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Vaulted hollow wooden lid
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted iron bands + chunky brass crown/front/back rivets
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068, 0.072, L.lidH + 0.016, L.baseD + 0.024, L.baseD + 0.028, L.archH + 0.014,
    { hollow: true, wallThickness: 0.026 }
  ));
  for (let bi = 0; bi < bandXs.length; bi++) {
    const bx = bandXs[bi];
    const band = makeMesh(`chest_lid_band_${bi + 1}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const rTop = makeMesh(`chest_band_rivet_top_${bi + 1}`, rivetGeo, matBrass);
    rTop.position.set(bx, L.lidH + L.archH + 0.012, L.baseD * 0.5);
    lidOffset.add(rTop);

    const rFront = makeMesh(`chest_band_rivet_front_${bi + 1}`, rivetGeo, matBrass);
    rFront.position.set(bx, L.lidH * 0.55, L.baseD + 0.014);
    lidOffset.add(rFront);

    const rBack = makeMesh(`chest_band_rivet_back_${bi + 1}`, rivetGeo, matBrass);
    rBack.position.set(bx, L.lidH * 0.55, -0.014);
    lidOffset.add(rBack);
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Front brass hasp clasp mounted on lidOffset (clears lock plate & gem cleanly)
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.078, 0.018, 0.007, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  haspMesh.position.set(0, 0.006, L.baseD + 0.024);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Strongly-bound sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.014, L.baseD * 0.5], [0, 0, 0], {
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