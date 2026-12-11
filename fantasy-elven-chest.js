// Asset: fantasy_elven_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted elven reliquary chest with hollow vaulted lid, filigree bands, and arcane crystal lock.

export const meta = {
  id: 'fantasy_elven_chest',
  name: 'Fantasy Elven Chest',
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
  sceneTags: ['fantasy', 'elven', 'chest', 'reliquary', 'dungeon', 'treasure', 'magic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined elven cavity for relic pickups or glowing loot',
    top_stack: 'Top crown of vaulted elven lid for lanterns, scrolls, or small props',
    slot_1: 'Left interior cavity slot for elven potion vials or crystals',
    slot_2: 'Right interior cavity slot for spell scrolls or rings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moonwood_silver',
      options: ['moonwood_silver', 'sunleaf_gold', 'starlight_ebony']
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
    hasRelicHoard: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Moonwood Silver Reliquary',
      values: { colorway: 'moonwood_silver', accentColor: '', chestWidth: 0.94, hasRelicHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Starlight Coffer',
      values: { colorway: 'starlight_ebony', accentColor: '', chestWidth: 0.72, hasRelicHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sunleaf Treasury',
      values: { colorway: 'sunleaf_gold', accentColor: '', chestWidth: 1.22, hasRelicHoard: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlit Arcane Vault',
      values: { colorway: 'starlight_ebony', accentColor: '#00E5FF', chestWidth: 0.98, hasRelicHoard: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Sunleaf Chest',
      values: { colorway: 'sunleaf_gold', accentColor: '#FF9E2C', chestWidth: 1.12, hasRelicHoard: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'elven_moonstone_lantern',
    'elven_arcane_scroll_case',
    'elven_crystal_chalice',
    'elven_silver_key'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moonwood_silver', 'sunleaf_gold', 'starlight_ebony'], 'moonwood_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const hasRelicHoard = options.hasRelicHoard !== undefined ? Boolean(options.hasRelicHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasRelicHoard, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    moonwood_silver: { wood: '#C4B199', trim: '#C6D2DF', darkMetal: '#4A5568', velvet: '#245A48', gold: '#F0C04A', scroll: '#F5E9CE', gem: '#00E5FF', motifBg: '#3A4654' },
    sunleaf_gold:    { wood: '#9B6C3E', trim: '#E2B44F', darkMetal: '#4C3B2A', velvet: '#2E5E3E', gold: '#FFD154', scroll: '#FFF3D6', gem: '#FF9E2C', motifBg: '#4A311B' },
    starlight_ebony: { wood: '#4E4354', trim: '#B8C6DC', darkMetal: '#2D323E', velvet: '#522E5A', gold: '#E8C468', scroll: '#EFE6D8', gem: '#FF3B6B', motifBg: '#272030' }
  };
  const pal = PALETTES[colorway] || PALETTES.moonwood_silver;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.39 * S;
  const baseD = 0.56 * S;
  const footH = 0.044 * S;
  const wallThick = 0.052 * S;
  const cavityDepth = baseH * 0.72;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityDepth;
  const linerH = 0.018 * S;
  const linerTopY = cavityFloorY + linerH + 0.002 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, innerW, innerD,
    lidH, archH, lidHingeY, lidHingeZ, cavityFloorY, linerH, linerTopY, smooth
  });

  const matWood = makeMat('mat_elven_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_elven_filigree', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_elven_iron', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
  });
  const matVelvet = makeMat('mat_elven_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matScroll = makeMat('mat_elven_parchment', 'secondary_trim', {
    color: pal.scroll, roughness: 0.78, metalness: 0.02
  });
  const matGem = makeMat('mat_elven_crystal', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moonwood_silver;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
    if (matByName.mat_elven_filigree) matByName.mat_elven_filigree.color.set(p.trim);
    if (matByName.mat_elven_iron) matByName.mat_elven_iron.color.set(p.darkMetal);
    if (matByName.mat_elven_velvet) matByName.mat_elven_velvet.color.set(p.velvet);
    if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
    if (matByName.mat_elven_parchment) matByName.mat_elven_parchment.color.set(p.scroll);
    if (matByName.mat_elven_crystal) {
      matByName.mat_elven_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_elven_crystal, gHex, 0.22);
      setNightEmissive(matByName.mat_elven_crystal, gHex, 1.45);
    }
  });

  // Primary hollow chest base + interior velvet cushion
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('elven_chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.012 * S, L.linerH, L.innerD - 0.012 * S, 0.006 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('elven_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5 + 0.002 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Molded lower plinth trim & upper rim collar (stepped proud to prevent coplanar Z-fighting)
  const lowerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, 0.036 * S, L.baseD + 0.022 * S, 0.010 * S, 2, L.smooth));
  const lowerTrim = markNamedPart(makeMesh('elven_base_plinth', lowerTrimGeo, matDarkMetal));
  lowerTrim.position.set(0, L.footH + 0.016 * S, 0);
  animGroup.add(lowerTrim);
  lowerTrimGeo.dispose();

  const rimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  for (const [rTag, sz] of [['front', 1], ['back', -1]]) {
    const rim = makeMesh(`elven_rim_rail_${rTag}`, rimRailGeo, matTrim);
    rim.position.set(0, L.lidHingeY - 0.016 * S, sz * (L.baseD * 0.5 + 0.005 * S));
    animGroup.add(rim);
  }
  rimRailGeo.dispose();

  // Sculpted corner scroll feet, tapered pilasters, leaf brackets, and 1.5x domed rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.015 * S, 2, L.smooth, 0.84));
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.008 * S, 0.056 * S, 0.012 * S, 2, 2.6, 1.06));
  const cornerLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.022 * S, 0.048 * S], [0, 0.072 * S], [-0.022 * S, 0.048 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`elven_foot_${xTag}_${zTag}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const pilaster = makeMesh(`elven_pilaster_${xTag}_${zTag}`, pilasterGeo, matTrim);
      pilaster.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(pilaster);

      const leaf = makeMesh(`elven_corner_leaf_${xTag}_${zTag}`, cornerLeafGeo, matTrim);
      leaf.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + 0.024 * S, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(leaf);

      for (const [ryIdx, ryFrac] of [[1, 0.34], [2, 0.78]]) {
        const rivet = makeMesh(`elven_rivet_${xTag}_${zTag}_${ryIdx}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }

    // Side leaf escutcheon + carry ring handle
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.068 * S, 0], [-0.036 * S, 0.048 * S], [0, 0.068 * S], [0.036 * S, 0.048 * S], [0.068 * S, 0], [0.036 * S, -0.048 * S], [0, -0.068 * S], [-0.036 * S, -0.048 * S]],
      0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const sidePlate = makeMesh(`elven_side_plate_${xTag}`, sidePlateGeo, matTrim);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const rHandle = 0.056 * S;
    const handleRing = makeMesh(`elven_handle_${xTag}`, new THREE.TorusGeometry(rHandle, 0.011 * S, 8, 16), matDarkMetal);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); pilasterGeo.dispose(); cornerLeafGeo.dispose(); rivetGeo.dispose();

  // Rear sculpted elven strap hinges + hinge barrels (back_34 detail)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.baseH * 0.62, 0.018 * S, 0.006 * S, 1, 2.6));
  const rBarrel = 0.018 * S;
  const barrelGeo = new THREE.CylinderGeometry(rBarrel, rBarrel, 0.078 * S, 10);
  barrelGeo.rotateZ(Math.PI / 2);
  for (const [hTag, sx] of [['l', 1], ['r', -1]]) {
    const hx = sx * L.baseW * 0.28;
    const strap = makeMesh(`elven_rear_hinge_strap_${hTag}`, rearStrapGeo, matTrim);
    strap.position.set(hx, L.lidHingeY - L.baseH * 0.34, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);

    const barrel = makeMesh(`elven_hinge_barrel_${hTag}`, barrelGeo, matDarkMetal);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);
  }
  rearStrapGeo.dispose(); barrelGeo.dispose();

  // Front leaf-shield lock escutcheon + faceted arcane crystal lock gem
  const lockBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.052 * S], [0, 0.072 * S], [0.088 * S, 0.052 * S], [0.068 * S, -0.058 * S], [0, -0.105 * S], [-0.068 * S, -0.058 * S]],
    0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('elven_lock_escutcheon', lockBackGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockPlate);
  lockBackGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0], [0, 0.046 * S], [0.042 * S, 0], [0, -0.046 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockBezel = makeMesh('elven_lock_bezel', lockBezelGeo, matGold);
  lockBezel.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockGem = markNamedPart(makeMesh('elven_lock_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGem, false));
  lockGem.scale.set(0.88, 1.18, 0.72);
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(lockGem);

  // Elven filigree decals on front lower panel & rear center panel
  const matFiligreeDecal = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.motifBg,
      primaryColor: pal.trim,
      accentColor: gemHex
    });
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('elven_front_filigree', baseMesh, matFiligreeDecal, [L.baseW * 0.32, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('elven_rear_filigree', baseMesh, matFiligreeDecal, [L.baseW * 0.36, 0.145 * S], {
    face: '-z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional interior elven relic hoard (coins, sculpted goblet, scroll, mana crystals)
  if (hasRelicHoard) {
    const rMoundBase = 0.16 * S;
    const moundGeo = makeSmoothBlob(rMoundBase, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2,
      scaleX: (L.innerW * 0.39) / rMoundBase,
      scaleY: 0.38,
      scaleZ: (L.innerD * 0.35) / rMoundBase,
      seed: 11
    });
    const mound = markNamedPart(makeMesh('elven_coin_hoard', moundGeo, matGold));
    mound.position.set(0, L.linerTopY + 0.042 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.030 * S, 0.012 * S], [0.011 * S, 0.022 * S],
      [0.010 * S, 0.056 * S], [0.018 * S, 0.068 * S], [0.038 * S, 0.102 * S],
      [0.042 * S, 0.128 * S], [0.034 * S, 0.128 * S], [0.026 * S, 0.088 * S], [0, 0.084 * S]
    ], 14);
    const chalice = markNamedPart(makeMesh('elven_relic_chalice', chaliceGeo, matGold));
    chalice.position.set(-L.innerW * 0.22, L.linerTopY + 0.062 * S, -L.innerD * 0.08);
    chalice.rotation.set(0.18 + (rand() - 0.5) * 0.06, 0.4, -0.22);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const rScroll = 0.024 * S;
    const scrollGeo = new THREE.CylinderGeometry(rScroll, rScroll, Math.min(L.innerW * 0.34, 0.24 * S), 10);
    scrollGeo.rotateZ(Math.PI / 2);
    const scrollMesh = markNamedPart(makeMesh('elven_spell_scroll', scrollGeo, matScroll));
    scrollMesh.position.set(L.innerW * 0.15, L.linerTopY + 0.072 * S, L.innerD * 0.14);
    scrollMesh.rotation.set(0.06, -0.28 + (rand() - 0.5) * 0.06, 0.08);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const scrollBandGeo = new THREE.TorusGeometry(rScroll + 0.002 * S, 0.004 * S, 6, 12);
    scrollBandGeo.rotateY(Math.PI / 2);
    const scrollBand = makeMesh('elven_scroll_ribbon', scrollBandGeo, matVelvet);
    scrollBand.position.copy(scrollMesh.position);
    scrollBand.rotation.copy(scrollMesh.rotation);
    animGroup.add(scrollBand);
    scrollBandGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [ci, cx, cy, cz, sy] of [
      [1, -0.02, 0.095, 0.04, 1.35],
      [2, 0.11, 0.082, -0.07, 1.15],
      [3, -0.12, 0.078, 0.09, 1.05]
    ]) {
      const crystal = makeMesh(`elven_hoard_crystal_${ci}`, crystalGeo, matGem, false);
      crystal.scale.set(0.76, sy, 0.76);
      crystal.position.set(cx * S, L.linerTopY + cy * S, cz * S);
      crystal.rotation.set(0.22 * ci, 0.8 * ci, -0.18 * ci);
      animGroup.add(crystal);
    }
    crystalGeo.dispose();
  }

  // Zeroed hinge pivot -> preview offset -> hollow vaulted elven lid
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
  const lidMesh = markNamedPart(makeMesh('elven_chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted mithril/gold filigree bands (outer pair + slender center arch)
  const sideBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.074 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bTag, bx] of [['l', L.baseW * 0.30], ['r', -L.baseW * 0.30]]) {
    const band = makeMesh(`elven_lid_band_${bTag}`, sideBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  sideBandGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.048 * S, L.lidH + 0.020 * S, L.baseD + 0.028 * S, L.baseD + 0.032 * S, L.archH + 0.019 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  const centerBand = makeMesh('elven_lid_band_center', centerBandGeo, matGold);
  centerBand.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(centerBand);
  centerBandGeo.dispose();

  // Sculpted crown spine crest & leaf-tip lid finials (top_down focal silhouette)
  const spineCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.026 * S, 0.042 * S, 0.009 * S, 2, 2.4, 0.82));
  const spineCrest = markNamedPart(makeMesh('elven_lid_spine_crest', spineCrestGeo, matTrim));
  spineCrest.position.set(0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5);
  lidOffset.add(spineCrest);
  spineCrestGeo.dispose();

  const crownGem = makeMesh('elven_lid_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGem, false);
  crownGem.scale.set(1.25, 0.65, 0.95);
  crownGem.position.set(0, L.lidH + L.archH + 0.025 * S, L.baseD * 0.5);
  lidOffset.add(crownGem);

  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.030 * S, 0.055 * S], [0.030 * S, 0.055 * S], [0.024 * S, -0.028 * S], [0, -0.055 * S], [-0.024 * S, -0.028 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const hasp = markNamedPart(makeMesh('elven_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.004 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.linerTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.24, L.linerTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.innerW * 0.24, L.linerTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.026 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_elven_chest_body',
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