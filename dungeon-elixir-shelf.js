// Asset: dungeon_elixir_shelf | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing alchemist elixir shelf with hinged lower cabinet doors, sliding apothecary drawer, and glowing vials.
export const meta = {
  id: 'dungeon_elixir_shelf',
  name: 'Dungeon Elixir Shelf',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'alchemy', 'elixir', 'potion', 'shelf', 'apothecary', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside lower apothecary cabinet cavity for reserve casks or hidden loot',
    slot_1: 'Waist apothecary counter ledge for placing a mortar, tome, or potion bottle',
    slot_2: 'Middle display shelf open alcove for custom elixir flasks or relics',
    slot_3: 'Upper display shelf open alcove for prized potions or scrolls',
    top_stack: 'Top center of cornice crown for stacking candles, skulls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_oak',
      options: ['ancient_oak', 'obsidian_crypt', 'gilded_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shelfWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasAlchemistLantern: {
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
      label: 'Ancient Oak Apothecary',
      values: { colorway: 'ancient_oak', accentColor: '', shelfWidth: 1.16, shelfTiers: 3, hasAlchemistLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Rack',
      values: { colorway: 'obsidian_crypt', accentColor: '', shelfWidth: 0.90, shelfTiers: 2, hasAlchemistLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Apothecary',
      values: { colorway: 'gilded_apothecary', accentColor: '', shelfWidth: 1.45, shelfTiers: 3, hasAlchemistLantern: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Midnight Shelf',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', shelfWidth: 1.20, shelfTiers: 3, hasAlchemistLantern: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low Alchemist Sideboard',
      values: { colorway: 'gilded_apothecary', accentColor: '#3FB950', shelfWidth: 1.05, shelfTiers: 2, hasAlchemistLantern: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_alchemy_table',
    'glowing_elixir_flask',
    'wrought_iron_brazier',
    'apothecary_herb_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_oak', 'obsidian_crypt', 'gilded_apothecary'], 'ancient_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelfWidth = clamp(options.shelfWidth, 0.90, 1.45, 1.16);
  const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
  const hasAlchemistLantern = options.hasAlchemistLantern !== undefined ? Boolean(options.hasAlchemistLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, shelfWidth, shelfTiers, hasAlchemistLantern, openAmount, nightMode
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
    ancient_oak:       { wood: '#8B5A32', woodDark: '#5E3B1E', iron: '#3A414A', brass: '#D4A24C', leather: '#6B3626', elixirA: '#FF3B6B', elixirB: '#00E5FF', amber: '#FF9E2C' },
    obsidian_crypt:    { wood: '#4A434A', woodDark: '#302B32', iron: '#2A3038', brass: '#9CA8B8', leather: '#3F2B38', elixirA: '#00E5FF', elixirB: '#A855F7', amber: '#FFB347' },
    gilded_apothecary: { wood: '#6E3F24', woodDark: '#4B2A17', iron: '#3E3630', brass: '#E6B84C', leather: '#7A2E3A', elixirA: '#3FB950', elixirB: '#FF9E2C', amber: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_oak;
  const elixirAHex = resolveHex(accentColor, pal.elixirA);

  const W = shelfWidth;
  const D = 0.44;
  const footH = 0.06;
  const cabH = 0.54;
  const cabW = W;
  const cabD = D;
  const waistH = 0.17;
  const counterThick = 0.036;
  const tierH = 0.34;
  const upperH = shelfTiers * tierH;
  const stileW = 0.066;
  const innerW = W - stileW * 2;
  const upperD = D - 0.05;
  const backThick = 0.024;
  const crownH = 0.135;

  const cabBotY = footH;
  const cabTopY = cabBotY + cabH;
  const waistBotY = cabTopY;
  const waistTopY = waistBotY + waistH;
  const counterTopY = waistTopY + counterThick;
  const upperBotY = counterTopY;
  const upperTopY = upperBotY + upperH;
  const crownTopY = upperTopY + crownH;

  const cabFrontZ = cabD * 0.5;
  const doorBayHalfW = cabW * 0.5 - 0.054;
  const doorW = doorBayHalfW - 0.006;
  const doorH = cabH - 0.096;
  const doorCenterY = cabBotY + cabH * 0.5;
  const doorThick = 0.026;

  const drawerW = cabW * 0.62;
  const drawerH = waistH - 0.044;
  const drawerD = cabD * 0.70;
  const drawerCenterY = waistBotY + waistH * 0.5;
  const drawerSlideMax = 0.22;

  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    W, D, footH, cabH, cabW, cabD, waistH, counterThick,
    tierH, upperH, stileW, innerW, upperD, backThick, crownH,
    cabBotY, cabTopY, waistBotY, waistTopY, counterTopY, upperBotY, upperTopY, crownTopY,
    cabFrontZ, doorBayHalfW, doorW, doorH, doorCenterY, doorThick,
    drawerW, drawerH, drawerD, drawerCenterY, drawerSlideMax,
    shelfTiers, smooth
  });

  const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_shelf_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_shelf_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_shelf_cork', 'primary_surface', {
    color: '#B68A5A', roughness: 0.86, metalness: 0.01, microKind: 'cork'
  });
  const matLeather = makeMat('mat_shelf_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matParchment = makeMat('mat_shelf_parchment', 'primary_surface', {
    color: '#EBDCC0', roughness: 0.82, metalness: 0.01
  });
  const matGlass = makeMat('mat_elixir_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matElixirA = makeMat('mat_elixir_primary', 'emissive_core', {
    color: elixirAHex, roughness: 0.14, metalness: 0.10,
    emissive: elixirAHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: elixirAHex, dayEmissiveIntensity: 0.22,
    nightEmissive: elixirAHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matElixirB = makeMat('mat_elixir_secondary', 'emissive_core', {
    color: pal.elixirB, roughness: 0.14, metalness: 0.10,
    emissive: pal.elixirB, emissiveIntensity: nightMode ? 1.20 : 0.18,
    dayEmissive: pal.elixirB, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.elixirB, nightEmissiveIntensity: 1.20
  });
  const matAmber = makeMat('mat_elixir_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.14, metalness: 0.10,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
    const eAHex = rHex(applied.accentColor, p.elixirA);
    if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
    if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
    if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
    if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
    if (matByName.mat_shelf_leather) matByName.mat_shelf_leather.color.set(p.leather);
    if (matByName.mat_elixir_primary) {
      matByName.mat_elixir_primary.color.set(eAHex);
      setDayEmissive(matByName.mat_elixir_primary, eAHex, 0.22);
      setNightEmissive(matByName.mat_elixir_primary, eAHex, 1.35);
    }
    if (matByName.mat_elixir_secondary) {
      matByName.mat_elixir_secondary.color.set(p.elixirB);
      setDayEmissive(matByName.mat_elixir_secondary, p.elixirB, 0.18);
      setNightEmissive(matByName.mat_elixir_secondary, p.elixirB, 1.20);
    }
    if (matByName.mat_elixir_amber) {
      matByName.mat_elixir_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_elixir_amber, p.amber, 0.26);
      setNightEmissive(matByName.mat_elixir_amber, p.amber, 1.45);
    }
  });

  // 1. Iron-shod corner feet & plinth apron
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, L.footH + 0.01, 0.10, 0.014, 2, L.smooth, 0.88));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shelf_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.cabW * 0.5 - 0.056), L.footH * 0.5, sz * (L.cabD * 0.5 - 0.056));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW - 0.024, 0.034, L.cabD - 0.024, 0.008, 2, L.smooth);
  const plinthMesh = makeMesh('shelf_plinth_apron', plinthGeo, matWoodDark);
  plinthMesh.position.set(0, L.footH + 0.008, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower apothecary cabinet (true hollow +Z cavity via makeRecessedPanel)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.052, L.cabD * 0.72, 0.014, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('lower_cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Interior reserve casks inside lower cabinet cavity (visible when doors open)
  const rCask = 0.088;
  const caskGeo = makeLatheProfile([
    [0, 0], [rCask * 0.82, 0], [rCask, 0.11], [rCask, 0.21], [rCask * 0.82, 0.32], [0, 0.32]
  ], 12);
  const caskHoopGeo = new THREE.TorusGeometry(rCask * 0.99, 0.008, 6, 14);
  for (const [ci, cx] of [[1, -L.cabW * 0.20], [2, L.cabW * 0.18]]) {
    const cask = makeMesh(`interior_elixir_cask_${ci}`, caskGeo, matWoodDark);
    cask.position.set(cx, L.cabBotY + 0.050, -0.02);
    animGroup.add(cask);
    for (const hy of [0.09, 0.23]) {
      const hoop = makeMesh(`interior_cask_hoop_${ci}_${hy > 0.15 ? 't' : 'b'}`, caskHoopGeo, matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(cx, L.cabBotY + 0.050 + hy, -0.02);
      animGroup.add(hoop);
    }
  }
  caskGeo.dispose();
  caskHoopGeo.dispose();

  // Corner iron brackets on lower cabinet
  const cabBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.cabH - 0.02, 0.036, 0.008, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`cab_corner_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cabBracketGeo, matIron);
      brk.position.set(sx * (L.cabW * 0.5 - 0.008), L.cabBotY + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.008));
      animGroup.add(brk);
    }
  }
  cabBracketGeo.dispose();

  // 3. Twin hinged lower cabinet doors (Zeroed Rest Pose + makeOffsetGroup preview)
  const doorPanelGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.036, 0.011, 0.006, { face: '+z' });
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.026, 0.012, 0.004, 1, 2.8));
  const doorHandleGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 12);
  const rivetGeo = new THREE.SphereGeometry(0.007, 6, 6);

  const doorL_Pivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorBayHalfW, L.doorCenterY, L.cabFrontZ + 0.008], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorL_Offset = makeOffsetGroup(doorL_Pivot, 'door_l_open_offset', { rot: [0, openAmount * 1.48, 0] });

  const doorR_Pivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorBayHalfW, L.doorCenterY, L.cabFrontZ + 0.008], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorR_Offset = makeOffsetGroup(doorR_Pivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  for (const [sideTag, sgn, host] of [['l', -1, doorL_Offset], ['r', 1, doorR_Offset]]) {
    const doorMesh = markNamedPart(makeMesh(`cabinet_door_${sideTag}`, doorPanelGeo, matWoodDark));
    doorMesh.position.set(sgn * L.doorW * 0.5, 0, L.doorThick * 0.5);
    host.add(doorMesh);

    for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
      const strap = makeMesh(`door_${sideTag}_hinge_${hi}`, hingeStrapGeo, matIron);
      strap.position.set(sgn * 0.044, hy, L.doorThick + 0.004);
      host.add(strap);
    }

    const handle = makeMesh(`door_${sideTag}_handle`, doorHandleGeo, matBrass);
    handle.position.set(sgn * (L.doorW - 0.045), 0.02, L.doorThick + 0.014);
    host.add(handle);

    const stud = makeMesh(`door_${sideTag}_stud`, rivetGeo, matBrass);
    stud.position.set(sgn * (L.doorW - 0.045), 0.040, L.doorThick + 0.006);
    host.add(stud);
  }
  doorPanelGeo.dispose();
  hingeStrapGeo.dispose();
  doorHandleGeo.dispose();

  // 4. Waist apothecary band with hollow recessed drawer bay + counter ledge
  const waistGeo = makeRecessedPanel(L.cabW, L.waistH, L.cabD, 0.030, L.cabD * 0.74, 0.010, { face: '+z' });
  const waistMesh = makeMesh('waist_drawer_housing', waistGeo, matWood);
  waistMesh.position.set(0, L.waistBotY + L.waistH * 0.5, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // Prismatic sliding apothecary drawer
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, L.drawerCenterY, L.cabFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.74, 0.006, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('apothecary_drawer_tray', drawerBoxGeo, matWoodDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 + 0.006);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028, L.drawerH + 0.018, 0.024, 0.006, 2, L.smooth));
  const drawerFace = makeMesh('apothecary_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.014);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.020, 0.024, 0.005, 1, 2.8));
  const drawerPull = makeMesh('apothecary_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, -0.006, 0.032);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // Small reagent vials nestled inside the sliding drawer
  const rMiniVial = 0.022;
  const miniVialGeo = makeLatheProfile([
    [0, 0], [rMiniVial, 0], [rMiniVial, 0.055], [rMiniVial * 0.55, 0.072], [rMiniVial * 0.55, 0.088], [0, 0.088]
  ], 8);
  const miniMats = [matElixirA, matElixirB, matAmber];
  for (let mv = 0; mv < 3; mv++) {
    const vial = makeMesh(`drawer_reagent_vial_${mv + 1}`, miniVialGeo, miniMats[mv]);
    vial.position.set((mv - 1) * 0.095, -L.drawerH * 0.30, -0.10);
    drawerOffset.add(vial);
  }
  miniVialGeo.dispose();

  // Overhanging waist counter ledge
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.044, L.counterThick, L.D + 0.032, 0.010, 2, L.smooth));
  const counterMesh = markNamedPart(makeMesh('apothecary_counter_ledge', counterGeo, matWoodDark));
  counterMesh.position.set(0, L.waistTopY + L.counterThick * 0.5, 0.008);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  // 5. Upper open elixir display frame (stiles, backboard, X-braces, shelf planks)
  const upperZCenter = -(L.D - L.upperD) * 0.5;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.upperH + 0.016, L.upperD, 0.012, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const stile = markNamedPart(makeMesh(`upper_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood));
    stile.position.set(sx * (L.W * 0.5 - L.stileW * 0.5), L.upperBotY + L.upperH * 0.5, upperZCenter);
    animGroup.add(stile);
  }
  stileGeo.dispose();

  // Recessed wooden backboard with rear iron X-braces for 360-degree back_34 polish
  const backZ = upperZCenter - L.upperD * 0.5 + L.backThick * 0.5 + 0.010;
  const backGeo = makeRoundedBox(L.innerW + 0.016, L.upperH + 0.012, L.backThick, 0.006, 1, 2.5);
  const backMesh = markNamedPart(makeMesh('upper_backboard', backGeo, matWoodDark));
  backMesh.position.set(0, L.upperBotY + L.upperH * 0.5, backZ);
  animGroup.add(backMesh);
  backGeo.dispose();

  const rearBraceZ = backZ - L.backThick * 0.5 - 0.008;
  const braceHalfX = L.innerW * 0.44;
  makeStrutBetween('rear_iron_xbrace_1', [-braceHalfX, L.upperBotY + 0.08, rearBraceZ], [braceHalfX, L.upperTopY - 0.08, rearBraceZ], 0.011, matIron, { parent: animGroup, embed: 0.01 });
  makeStrutBetween('rear_iron_xbrace_2', [braceHalfX, L.upperBotY + 0.08, rearBraceZ], [-braceHalfX, L.upperTopY - 0.08, rearBraceZ], 0.011, matIron, { parent: animGroup, embed: 0.01 });

  const rearMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.085, 0.016, 0.012, 1, 2.6));
  const rearMedallion = makeMesh('rear_brace_medallion', rearMedallionGeo, matBrass);
  rearMedallion.rotation.z = Math.PI * 0.25;
  rearMedallion.position.set(0, L.upperBotY + L.upperH * 0.5, rearBraceZ - 0.006);
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  // Horizontal display shelf planks + front brass retaining rails + iron corbel brackets
  const plankThick = 0.028;
  const plankD = L.upperD - L.backThick - 0.024;
  const plankZ = upperZCenter + L.backThick * 0.5 + 0.006;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008, plankThick, plankD, 0.007, 2, L.smooth));
  const railBarGeo = new THREE.CylinderGeometry(0.006, 0.006, L.innerW + 0.004, 8);
  const railPostGeo = new THREE.CylinderGeometry(0.006, 0.007, 0.036, 8);
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.065, 0], [0.065, -0.022], [0.022, -0.072], [0, -0.072]],
    0.020, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));

  const shelfTopYs = [L.counterTopY];
  for (let t = 1; t < L.shelfTiers; t++) {
    const plankY = L.upperBotY + t * L.tierH;
    const plank = markNamedPart(makeMesh(`display_shelf_tier_${t}`, plankGeo, matWood));
    plank.position.set(0, plankY, plankZ);
    animGroup.add(plank);
    shelfTopYs.push(plankY + plankThick * 0.5);

    // Thin brass retainer bar along front edge of shelf
    const railZ = plankZ + plankD * 0.5 - 0.016;
    const rail = makeMesh(`shelf_rail_tier_${t}`, railBarGeo, matBrass);
    rail.rotation.z = Math.PI * 0.5;
    rail.position.set(0, plankY + plankThick * 0.5 + 0.030, railZ);
    animGroup.add(rail);

    for (const sx of [-1, 1]) {
      const post = makeMesh(`shelf_rail_post_${t}_${sx > 0 ? 'l' : 'r'}`, railPostGeo, matBrass);
      post.position.set(sx * (L.innerW * 0.44), plankY + plankThick * 0.5 + 0.015, railZ);
      animGroup.add(post);

      const corbel = makeMesh(`shelf_corbel_${t}_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matIron);
      corbel.position.set(sx * (L.innerW * 0.5 - 0.002), plankY - plankThick * 0.5 + 0.004, plankZ + 0.04);
      if (sx > 0) corbel.rotation.y = Math.PI;
      animGroup.add(corbel);
    }
  }
  plankGeo.dispose();
  railBarGeo.dispose();
  railPostGeo.dispose();
  corbelGeo.dispose();

  // 6. Sculpted gothic/apothecary cornice crown + carved alchemical crest + rune gem
  const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.068, L.crownH * 0.62, L.upperD + 0.056, 0.014, 2, L.smooth));
  const crownBase = markNamedPart(makeMesh('cornice_crown_frieze', crownBaseGeo, matWoodDark));
  crownBase.position.set(0, L.upperTopY + L.crownH * 0.31, upperZCenter + 0.008);
  animGroup.add(crownBase);
  crownBaseGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.105, L.crownH * 0.38, L.upperD + 0.088, 0.012, 2, L.smooth));
  const crownCap = makeMesh('cornice_crown_cap', crownCapGeo, matWood);
  crownCap.position.set(0, L.upperTopY + L.crownH * 0.81, upperZCenter + 0.010);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  // Central carved crest shield + glowing arcane rune gem on cornice front
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085, 0.068], [0.085, 0.068], [0.068, -0.042], [0, -0.082], [-0.068, -0.042]],
    0.024, 0.006, { axis: 'z', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  const crestMesh = markNamedPart(makeMesh('crown_alchemical_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.upperTopY + L.crownH * 0.56, upperZCenter + L.upperD * 0.5 + 0.038);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const crownGem = makeMesh('crown_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0))), matElixirA, false);
  crownGem.position.set(0, L.upperTopY + L.crownH * 0.56, upperZCenter + L.upperD * 0.5 + 0.056);
  animGroup.add(crownGem);

  // Twin wrought-iron corner finials on crown top
  const rFinial = 0.026;
  const finialGeo = makeLatheProfile([
    [0, 0], [rFinial, 0], [rFinial * 0.72, 0.024], [rFinial * 0.95, 0.056], [rFinial * 0.42, 0.095], [0, 0.135]
  ], 10);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`crown_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
    finial.position.set(sx * (L.W * 0.5 - 0.02), L.crownTopY - 0.008, upperZCenter + 0.012);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Apothecary parchment & crest decals (explicit maxWidth on fillText)
  const matDrawerLabel = makeCanvasDecal('mat_apothecary_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE1C4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2514';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ELIXIRS', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.65, metalness: 0.04 });
  mountSurfaceDecal('drawer_apothecary_label', drawerFace, matDrawerLabel, [0.16, 0.048], {
    face: '+z',
    offsetUV: [0, 0.032],
    surfaceOffset: 0.0045,
    parent: drawerOffset
  });

  // 7. Sculpted Elixir Flasks, Tall Vials & Faceted Decanters across every shelf tier
  const rFlask = 0.056;
  const flaskGlassGeo = makeLatheProfile([
    [0, 0], [rFlask * 0.68, 0], [rFlask, 0.052], [rFlask * 0.94, 0.102],
    [rFlask * 0.36, 0.140], [rFlask * 0.36, 0.178], [rFlask * 0.48, 0.190], [0, 0.190]
  ], 12);
  const flaskLiqGeo = makeLatheProfile([
    [0, 0.008], [rFlask * 0.58, 0.008], [rFlask * 0.85, 0.052], [rFlask * 0.78, 0.092], [0, 0.096]
  ], 10);

  const rVial = 0.036;
  const vialGlassGeo = makeLatheProfile([
    [0, 0], [rVial, 0], [rVial, 0.155], [rVial * 0.54, 0.185], [rVial * 0.54, 0.215], [rVial * 0.70, 0.226], [0, 0.226]
  ], 10);
  const vialLiqGeo = makeLatheProfile([
    [0, 0.008], [rVial * 0.82, 0.008], [rVial * 0.82, 0.132], [0, 0.136]
  ], 10);

  const rDecanter = 0.050;
  const decanterGlassGeo = makeLatheProfile([
    [0, 0], [rDecanter * 0.85, 0], [rDecanter, 0.068], [rDecanter * 0.62, 0.138],
    [rDecanter * 0.34, 0.165], [rDecanter * 0.34, 0.198], [rDecanter * 0.48, 0.208], [0, 0.208]
  ], 8);
  const decanterLiqGeo = makeLatheProfile([
    [0, 0.008], [rDecanter * 0.74, 0.008], [rDecanter * 0.84, 0.068], [rDecanter * 0.56, 0.118], [0, 0.120]
  ], 8);

  const corkGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.020, 0.030], [0, 0.030]
  ], 8);
  const collarGeo = new THREE.TorusGeometry(0.020, 0.0045, 6, 10);

  const bottleSpecs = [
    { kind: 'flask', glassGeo: flaskGlassGeo, liqGeo: flaskLiqGeo, corkY: 0.184, collarY: 0.168, radius: rFlask },
    { kind: 'vial', glassGeo: vialGlassGeo, liqGeo: vialLiqGeo, corkY: 0.220, collarY: 0.202, radius: rVial },
    { kind: 'decanter', glassGeo: decanterGlassGeo, liqGeo: decanterLiqGeo, corkY: 0.202, collarY: 0.186, radius: rDecanter }
  ];
  const elixirMats = [matElixirA, matElixirB, matAmber];

  let bottleIdx = 0;
  for (let ti = 0; ti < shelfTopYs.length; ti++) {
    const baseY = shelfTopYs[ti];
    const rowZ = ti === 0 ? plankZ + 0.018 : plankZ + 0.006;
    const usableSpan = L.innerW - 0.16;
    const countOnTier = ti === 0 ? Math.max(3, Math.floor(usableSpan / 0.22)) : Math.max(4, Math.floor(usableSpan / 0.18));
    const startX = ti === 0 ? -usableSpan * 0.48 : -usableSpan * 0.46;
    const endX = ti === 0 ? usableSpan * 0.16 : usableSpan * 0.46;

    for (let bi = 0; bi < countOnTier; bi++) {
      // Leave one curated open slot on top tier for socket_slot_3
      if (ti === shelfTopYs.length - 1 && bi === Math.floor(countOnTier * 0.5)) continue;
      bottleIdx += 1;
      const u = countOnTier > 1 ? bi / (countOnTier - 1) : 0.5;
      const bx = startX + u * (endX - startX);
      const bz = rowZ + ((bi % 2 === 0 ? 1 : -1) * 0.024);
      const spec = bottleSpecs[(ti * 2 + bi) % bottleSpecs.length];
      const liqMat = elixirMats[(ti + bi) % elixirMats.length];
      const yawJitter = (rand() - 0.5) * 0.6;

      const liqMesh = makeMesh(`elixir_liquid_${bottleIdx}`, spec.liqGeo, liqMat, false);
      liqMesh.position.set(bx, baseY - 0.002, bz);
      liqMesh.rotation.y = yawJitter;
      animGroup.add(liqMesh);

      const glassMesh = makeMesh(`elixir_glass_${bottleIdx}`, spec.glassGeo, matGlass, false);
      glassMesh.position.set(bx, baseY - 0.002, bz);
      glassMesh.rotation.y = yawJitter;
      animGroup.add(glassMesh);

      const cork = makeMesh(`elixir_cork_${bottleIdx}`, corkGeo, matCork);
      cork.position.set(bx, baseY + spec.corkY, bz);
      animGroup.add(cork);

      if (bi % 2 === 0) {
        const collar = makeMesh(`elixir_collar_${bottleIdx}`, collarGeo, matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(bx, baseY + spec.collarY, bz);
        animGroup.add(collar);
      }
    }
  }
  flaskGlassGeo.dispose();
  flaskLiqGeo.dispose();
  vialGlassGeo.dispose();
  vialLiqGeo.dispose();
  decanterGlassGeo.dispose();
  decanterLiqGeo.dispose();
  corkGeo.dispose();
  collarGeo.dispose();

  // 8. Asymmetric focal accent: Stacked leather grimoire + stone mortar on right side of waist ledge
  const bookX = L.innerW * 0.34;
  const bookZ = plankZ + 0.025;
  const bookCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.036, 0.22, 0.006, 1, 2.8));
  const bookPagesGeo = makeRoundedBox(0.164, 0.026, 0.204, 0.004, 1, 2.4);
  const book1 = markNamedPart(makeMesh('grimoire_bottom', bookCoverGeo, matLeather));
  book1.position.set(bookX, L.counterTopY + 0.016, bookZ);
  book1.rotation.y = -0.14;
  animGroup.add(book1);

  const pages1 = makeMesh('grimoire_pages_bottom', bookPagesGeo, matParchment);
  pages1.position.set(bookX + 0.004, L.counterTopY + 0.016, bookZ + 0.004);
  pages1.rotation.y = -0.14;
  animGroup.add(pages1);

  const book2 = makeMesh('grimoire_top', bookCoverGeo, matWoodDark);
  book2.position.set(bookX - 0.008, L.counterTopY + 0.050, bookZ - 0.006);
  book2.rotation.y = 0.22;
  animGroup.add(book2);
  bookCoverGeo.dispose();
  bookPagesGeo.dispose();

  // 9. Optional Hanging Alchemist Lantern on upper-left stile (+X)
  if (hasAlchemistLantern) {
    const bracketX = L.W * 0.5;
    const bracketY = L.upperTopY - 0.14;
    const bracketTipX = bracketX + 0.21;
    const bracketZ = upperZCenter + 0.04;

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.16, 0.052, 0.006, 1, 2.6));
    const wallPlate = makeMesh('lantern_wall_plate', plateGeo, matIron);
    wallPlate.position.set(bracketX + 0.004, bracketY - 0.04, bracketZ);
    animGroup.add(wallPlate);
    plateGeo.dispose();

    makeStrutBetween('lantern_arm_top', [bracketX - 0.015, bracketY, bracketZ], [bracketTipX, bracketY, bracketZ], 0.011, matIron, { parent: animGroup, embed: 0.008 });
    makeStrutBetween('lantern_arm_brace', [bracketX - 0.015, bracketY - 0.11, bracketZ], [bracketTipX - 0.04, bracketY, bracketZ], 0.009, matIron, { parent: animGroup, embed: 0.008 });

    const lanternTopY = bracketY - 0.065;
    const lanternH = 0.19;
    const rLantern = 0.062;
    makeStrutBetween('lantern_hanger_link', [bracketTipX, bracketY + 0.004, bracketZ], [bracketTipX, lanternTopY - 0.01, bracketZ], 0.007, matBrass, { parent: animGroup, embed: 0.006 });

    const capGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.15, 0], [rLantern * 0.72, 0.036], [rLantern * 0.35, 0.058], [0, 0.068]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('alchemist_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(bracketTipX, lanternTopY - 0.056, bracketZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseLanternGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.35, 0.018], [rLantern * 1.05, 0.044], [0, 0.044]
    ], 8);
    const lanternBase = makeMesh('alchemist_lantern_base', baseLanternGeo, matBrass);
    lanternBase.position.set(bracketTipX, lanternTopY - 0.056 - lanternH, bracketZ);
    animGroup.add(lanternBase);
    baseLanternGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.80, 0], [rLantern * 0.92, lanternH * 0.5], [rLantern * 0.80, lanternH], [0, lanternH]
    ], 10);
    const lanternGlass = makeMesh('alchemist_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(bracketTipX, lanternTopY - 0.056 - lanternH + 0.036, bracketZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
    const flameCore = makeMesh('alchemist_lantern_flame', flameGeo, matAmber, false);
    flameCore.position.set(bracketTipX, lanternTopY - 0.056 - lanternH * 0.45, bracketZ);
    animGroup.add(flameCore);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = bracketTipX + Math.cos(ang) * rLantern * 0.94;
      const cz = bracketZ + Math.sin(ang) * rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_rib_${ci + 1}`,
        [cx, lanternTopY - 0.054, cz],
        [cx, lanternTopY - 0.056 - lanternH + 0.040, cz],
        0.0055, matIron, { parent: animGroup, embed: 0.008 }
      );
    }
  }

  rivetGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cabBotY + 0.06, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.14, L.counterTopY, plankZ + 0.03], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_2', animGroup, [0, shelfTopYs[Math.min(1, shelfTopYs.length - 1)], plankZ + 0.01], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [0, shelfTopYs[shelfTopYs.length - 1], plankZ + 0.01], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, upperZCenter + 0.01], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_elixir_shelf_body',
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