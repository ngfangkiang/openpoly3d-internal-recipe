// Asset: carved_wooden_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'carved_wooden_chest',
  name: 'Carved Wooden Chest',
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
  sceneTags: ['dungeon', 'chest', 'carved', 'wood', 'treasure', 'fantasy', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined chest cavity for primary loot or relic pickups',
    slot_1: 'Left interior cavity slot for secondary small props or consumables',
    slot_2: 'Right interior cavity slot for secondary small props or consumables',
    top_stack: 'Top crown of the vaulted lid for stacking lanterns, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_walnut',
      options: ['aged_walnut', 'heartwood_oak', 'ebony_gilt']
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
      max: 1.18,
      step: 0.02
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasInteriorRelics: {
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
      label: 'Aged Walnut Heirloom',
      values: { colorway: 'aged_walnut', accentColor: '', chestWidth: 0.94, bandCount: 2, hasInteriorRelics: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Coffer',
      values: { colorway: 'heartwood_oak', accentColor: '', chestWidth: 0.72, bandCount: 2, hasInteriorRelics: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Reliquary',
      values: { colorway: 'ebony_gilt', accentColor: '', chestWidth: 1.18, bandCount: 3, hasInteriorRelics: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Vault Chest',
      values: { colorway: 'ebony_gilt', accentColor: '#00E5FF', chestWidth: 0.98, bandCount: 3, hasInteriorRelics: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Oak Strongbox',
      values: { colorway: 'heartwood_oak', accentColor: '#FF9E2C', chestWidth: 1.08, bandCount: 2, hasInteriorRelics: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'ornate_brass_key',
    'carved_wooden_crate',
    'velvet_relic_cushion',
    'wrought_iron_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_walnut', 'heartwood_oak', 'ebony_gilt'], 'aged_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.18, 0.94);
  const bandCount = clampInt(options.bandCount, 2, 3, 2);
  const hasInteriorRelics = options.hasInteriorRelics !== undefined ? Boolean(options.hasInteriorRelics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, bandCount, hasInteriorRelics, openAmount, nightMode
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
    aged_walnut:   { wood: '#7D4F2D', carved: '#A67346', velvet: '#6E1E2B', brass: '#D4A24C', iron: '#3A414A', gold: '#F0BC42', parchment: '#EFE3C8', gem: '#FF9E2C' },
    heartwood_oak: { wood: '#9C6B3F', carved: '#C4935E', velvet: '#245940', brass: '#C9963E', iron: '#434A54', gold: '#E8B339', parchment: '#F5EBD6', gem: '#FF3B6B' },
    ebony_gilt:    { wood: '#3E322B', carved: '#695344', velvet: '#27366B', brass: '#E6BA55', iron: '#2C323B', gold: '#FFD154', parchment: '#EBE0CA', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const footH = 0.044;
  const plinthH = 0.046;
  const baseW = chestWidth;
  const baseH = 0.36;
  const baseD = 0.56;
  const wallT = 0.054;
  const cavityDepth = baseH * 0.76;
  const bodyBotY = footH + plinthH;
  const cavityFloorY = bodyBotY + (baseH - cavityDepth);
  const lidH = 0.135;
  const archH = 0.125;
  const lidHingeY = bodyBotY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.011;
  const rHandle = 0.052;
  const rHinge = 0.014;

  const L = strictLayout({
    footH, plinthH, baseW, baseH, baseD, wallT, cavityDepth,
    bodyBotY, cavityFloorY, lidH, archH, lidHingeY, lidHingeZ,
    rRivet, rHandle, rHinge, bandCount, hasInteriorRelics
  });

  const matWood = makeMat('mat_wood_primary', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matCarved = makeMat('mat_wood_carved', 'secondary_trim', {
    color: pal.carved, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_velvet_lining', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matGold = makeMat('mat_relic_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_parchment', 'primary_surface', {
    color: pal.parchment, roughness: 0.84, metalness: 0.0
  });
  const matGem = makeMat('mat_relic_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_wood_primary) matByName.mat_wood_primary.color.set(p.wood);
    if (matByName.mat_wood_carved) matByName.mat_wood_carved.color.set(p.carved);
    if (matByName.mat_velvet_lining) matByName.mat_velvet_lining.color.set(p.velvet);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_relic_gold) matByName.mat_relic_gold.color.set(p.gold);
    if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.parchment);
    if (matByName.mat_relic_gem) {
      matByName.mat_relic_gem.color.set(gHex);
      setDayEmissive(matByName.mat_relic_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_relic_gem, gHex, 1.35);
    }
  });

  // Molded timber plinth & 4 carved feet with iron shoes
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.044, L.plinthH, L.baseD + 0.044, 0.012,
    { segments: 2, smoothness: 2.35, taper: 0.96 }
  ));
  const plinthMesh = markNamedPart(makeMesh('chest_plinth', plinthGeo, matCarved));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footWoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, L.footH * 0.72, 0.115, 0.014, { segments: 2, smoothness: 2.3, taper: 0.88 }));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.122, L.footH * 0.34, 0.122, 0.008, { segments: 1, smoothness: 2.6 }));
  const cornerPilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.baseH + 0.008, 0.056, 0.012, { segments: 2, smoothness: 2.4 }));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.058, 0.066, 0.009, { segments: 1, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.048);
      const fz = sz * (L.baseD * 0.5 - 0.048);

      const shoe = makeMesh(`chest_foot_shoe_${tag}`, footShoeGeo, matIron);
      shoe.position.set(fx, L.footH * 0.17, fz);
      animGroup.add(shoe);

      const footWood = makeMesh(`chest_foot_wood_${tag}`, footWoodGeo, matWood);
      footWood.position.set(fx, L.footH * 0.66, fz);
      animGroup.add(footWood);

      const pilaster = makeMesh(`chest_corner_pilaster_${tag}`, cornerPilasterGeo, matCarved);
      pilaster.position.set(sx * (L.baseW * 0.5 - 0.014), L.bodyBotY + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014));
      animGroup.add(pilaster);

      for (const [bIdx, by] of [[1, L.bodyBotY + 0.045], [2, L.lidHingeY - 0.045]]) {
        const bracket = makeMesh(`chest_corner_bracket_${tag}_${bIdx}`, cornerBracketGeo, matBrass);
        bracket.position.set(sx * (L.baseW * 0.5 - 0.012), by, sz * (L.baseD * 0.5 - 0.012));
        animGroup.add(bracket);

        const rivet = makeMesh(`chest_corner_rivet_${tag}_${bIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.010), by, sz * (L.baseD * 0.5 + 0.022));
        animGroup.add(rivet);
      }
    }
  }
  footWoodGeo.dispose();
  footShoeGeo.dispose();
  cornerPilasterGeo.dispose();
  cornerBracketGeo.dispose();

  // Hollow chest body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.bodyBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Velvet floor lining inside hollow cavity
  const innerW = L.baseW - L.wallT * 2 - 0.016;
  const innerD = L.baseD - L.wallT * 2 - 0.016;
  const velvetGeo = makeRoundedBox(innerW, 0.018, innerD, 0.005, { segments: 1, smoothness: 2.2 });
  const velvetMesh = markNamedPart(makeMesh('chest_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.cavityFloorY + 0.009, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Carved wood horizontal trim moldings (front, back, sides)
  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.07, 0.032, 0.020, 0.006, { segments: 1, smoothness: 2.3 }));
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.032, L.baseD - 0.07, 0.006, { segments: 1, smoothness: 2.3 }));
  for (const [rIdx, ry] of [[1, L.bodyBotY + 0.048], [2, L.lidHingeY - 0.042]]) {
    for (const sz of [-1, 1]) {
      const fRail = makeMesh(`chest_carved_rail_${sz > 0 ? 'f' : 'b'}_${rIdx}`, frontRailGeo, matCarved);
      fRail.position.set(0, ry, sz * (L.baseD * 0.5 + 0.004));
      animGroup.add(fRail);
    }
    for (const sx of [-1, 1]) {
      const sRail = makeMesh(`chest_carved_side_rail_${sx > 0 ? 'l' : 'r'}_${rIdx}`, sideRailGeo, matCarved);
      sRail.position.set(sx * (L.baseW * 0.5 + 0.004), ry, 0);
      animGroup.add(sRail);
    }
  }
  frontRailGeo.dispose();
  sideRailGeo.dispose();

  // Carved diamond relief medallions on front & back panels
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.056], [0.068, 0], [0, -0.056], [-0.068, 0]],
    0.018, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }
  ));
  const rosetteXPositions = L.baseW >= 0.90 ? [-L.baseW * 0.25, L.baseW * 0.25] : [-L.baseW * 0.22, L.baseW * 0.22];
  for (const [rxIdx, rx] of rosetteXPositions.entries()) {
    for (const sz of [-1, 1]) {
      const ros = makeMesh(`chest_carved_rosette_${sz > 0 ? 'f' : 'b'}_${rxIdx + 1}`, rosetteGeo, matCarved);
      ros.position.set(rx, L.bodyBotY + L.baseH * 0.48, sz * (L.baseD * 0.5 + 0.005));
      animGroup.add(ros);
    }
  }
  rosetteGeo.dispose();

  // Carved knotwork wood relief decals (front & back 4-view detail)
  const matCarvingDecal = makeCanvasDecal('mat_carved_frieze_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C99862';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    for (let i = 0; i < 4; i++) {
      const cx = w * (0.2 + i * 0.2);
      const cy = h * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, h * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, h * 0.08, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('chest_front_carving', baseMesh, matCarvingDecal, [L.baseW * 0.68, L.baseH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.015],
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('chest_back_carving', baseMesh, matCarvingDecal, [L.baseW * 0.68, L.baseH * 0.46], {
    face: '-z',
    offsetUV: [0, -0.015],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Side carved backplates & forged ring handles
  const handlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055, 0.048], [0.055, 0.048], [0.072, 0], [0.055, -0.048], [-0.055, -0.048], [-0.072, 0]],
    0.016, 0.005, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const handleStapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.032, 0.032, 0.006, { segments: 1, smoothness: 2.4 }));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.011, 8, 16);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`chest_handle_plate_${side}`, handlePlateGeo, matIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006), L.bodyBotY + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const staple = makeMesh(`chest_handle_staple_${side}`, handleStapleGeo, matBrass);
    staple.position.set(sx * (L.baseW * 0.5 + 0.014), L.bodyBotY + L.baseH * 0.58, 0);
    animGroup.add(staple);

    const ring = markNamedPart(makeMesh(`chest_handle_ring_${side}`, handleRingGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.14;
    ring.position.set(sx * (L.baseW * 0.5 + 0.022), L.bodyBotY + L.baseH * 0.50, 0);
    animGroup.add(ring);
  }
  handlePlateGeo.dispose();
  handleStapleGeo.dispose();
  handleRingGeo.dispose();

  // Rear forged hinges (aligned with bandCount)
  const bandXList = L.bandCount === 3
    ? [-L.baseW * 0.32, 0, L.baseW * 0.32]
    : [-L.baseW * 0.28, L.baseW * 0.28];

  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068, 8);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.13, 0.016, 0.005, { segments: 1, smoothness: 2.4 }));
  for (const [hIdx, hx] of bandXList.entries()) {
    const knuckle = makeMesh(`chest_rear_hinge_knuckle_${hIdx + 1}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008);
    animGroup.add(knuckle);

    const strap = makeMesh(`chest_rear_hinge_strap_${hIdx + 1}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidHingeY - 0.075, L.lidHingeZ - 0.006);
    animGroup.add(strap);
  }
  hingeKnuckleGeo.dispose();
  hingeStrapGeo.dispose();

  // Front ornate brass lock escutcheon + focal glowing gem
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078, 0.058], [0.078, 0.058], [0.062, -0.058], [0, -0.102], [-0.062, -0.058]],
    0.022, 0.006, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.052, L.baseD * 0.5 + 0.010);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.016, 0.036, 0.008, 0.003, { segments: 1, smoothness: 2.2 });
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.095, L.baseD * 0.5 + 0.022);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.042, L.baseD * 0.5 + 0.028);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Interior relics & treasures (structure knob)
  if (L.hasInteriorRelics) {
    const moundGeo = makeSmoothBlob(Math.min(innerW * 0.30, 0.24), {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.35, scaleY: 0.36, scaleZ: 0.72, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_hoard', moundGeo, matGold));
    mound.position.set(-innerW * 0.14, L.cavityFloorY + 0.052, 0.02);
    animGroup.add(mound);
    moundGeo.dispose();

    const scrollGeo = makeLatheProfile(
      [[0, -0.11], [0.028, -0.11], [0.032, -0.09], [0.029, 0.09], [0.032, 0.11], [0, 0.11]],
      12
    );
    const scrollBandGeo = new THREE.CylinderGeometry(0.033, 0.033, 0.024, 10);
    for (const [sIdx, sx, sy, sz, ry] of [
      [1, innerW * 0.20, L.cavityFloorY + 0.046, 0.04, 0.25 + (rand() - 0.5) * 0.08],
      [2, innerW * 0.18, L.cavityFloorY + 0.088, -0.02, -0.18 + (rand() - 0.5) * 0.08]
    ]) {
      const scroll = makeMesh(`chest_scroll_${sIdx}`, scrollGeo, matParchment);
      scroll.rotation.set(Math.PI * 0.5, ry, 0.08);
      scroll.position.set(sx, sy, sz);
      animGroup.add(scroll);

      const band = makeMesh(`chest_scroll_ribbon_${sIdx}`, scrollBandGeo, matVelvet);
      band.rotation.copy(scroll.rotation);
      band.position.copy(scroll.position);
      animGroup.add(band);
    }
    scrollGeo.dispose();
    scrollBandGeo.dispose();

    const chaliceGeo = makeLatheProfile(
      [[0, 0], [0.042, 0], [0.038, 0.016], [0.014, 0.038], [0.012, 0.085], [0.048, 0.12], [0.052, 0.165], [0.042, 0.168], [0, 0.135]],
      14
    );
    const chalice = markNamedPart(makeMesh('chest_relic_chalice', chaliceGeo, matGold));
    chalice.position.set(-innerW * 0.26, L.cavityFloorY + 0.018, -0.06);
    chalice.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044, 0)));
    const relicGem = markNamedPart(makeMesh('chest_interior_gem', relicGemGeo, matGem, false));
    relicGem.position.set(-innerW * 0.04, L.cavityFloorY + 0.115, 0.01);
    relicGem.rotation.set(0.35, 0.65, 0.25);
    animGroup.add(relicGem);
    relicGemGeo.dispose();
  }

  // Zeroed hinge pivot + preview open offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Hollow vaulted wooden lid
  const lidGeo = makeVaultedChestBox(L.baseW + 0.012, L.baseW * 1.02, L.lidH, L.baseD + 0.012, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Carved wooden crown ridge beam on top of lid (top-down polish)
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, 0.032, 0.068, 0.010, { segments: 2, smoothness: 2.3 }));
  const ridgeMesh = markNamedPart(makeMesh('chest_lid_ridge', ridgeGeo, matCarved));
  ridgeMesh.position.set(0, L.lidH + L.archH + 0.008, L.baseD * 0.5);
  lidOffset.add(ridgeMesh);
  ridgeGeo.dispose();

  // Carved lid end-cap moldings (left & right)
  const lidTrimGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.034, 0.036, L.lidH + 0.008, L.baseD + 0.022, L.baseD + 0.026, L.archH + 0.008, {
    hollow: true, wallThickness: 0.020
  }));
  for (const sx of [-1, 1]) {
    const endTrim = makeMesh(`chest_lid_end_carving_${sx > 0 ? 'l' : 'r'}`, lidTrimGeo, matCarved);
    endTrim.position.set(sx * (L.baseW * 0.5 - 0.006), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(endTrim);
  }
  lidTrimGeo.dispose();

  // Hollow vaulted brass straps + chunky 1.5x domed rivets
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.066, 0.070, L.lidH + 0.018, L.baseD + 0.032, L.baseD + 0.036, L.archH + 0.018, {
    hollow: true, wallThickness: 0.024
  }));
  for (const [bIdx, bx] of bandXList.entries()) {
    const band = makeMesh(`chest_lid_band_${bIdx + 1}`, bandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [rvIdx, ry, rz] of [
      [1, L.lidH * 0.52, L.baseD + 0.020],
      [2, L.lidH + L.archH + 0.016, L.baseD * 0.5],
      [3, L.lidH * 0.52, -0.020]
    ]) {
      const rv = makeMesh(`chest_lid_rivet_${bIdx + 1}_${rvIdx}`, rivetGeo, matBrass);
      rv.position.set(bx, ry, rz);
      lidOffset.add(rv);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Front brass hasp on lid
  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.065], [0.032, 0.065], [0.028, -0.042], [0, -0.062], [-0.028, -0.042]],
    0.020, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.012, L.baseD + 0.020);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.24, L.cavityFloorY + 0.03, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.24, L.cavityFloorY + 0.03, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.024, L.baseD * 0.5], [0, 0, 0], {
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