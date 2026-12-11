// Asset: dungeon_potion_shelf | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized alchemy potion rack with hollow lower cabinet, twin hinged doors, sliding reagent drawer, and tiered glowing elixirs.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_reagent_pivot, core_pivot) | alignMode: bottom-only

export const meta = {
  id: 'dungeon_potion_shelf',
  name: 'Dungeon Potion Shelf',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'potion', 'shelf', 'alchemy', 'prop', 'fantasy', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Upper shelf potion display slot',
    slot_2: 'Middle shelf alchemy flask slot',
    slot_3: 'Lower shelf reagent jar slot',
    interior_socket: 'Inside lower alchemical cabinet for hidden vials or scrolls',
    top_stack: 'Top cornice ledge for stacking lanterns, skulls, or grimoires'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alchemist_oak',
      options: ['alchemist_oak', 'crypt_ebony', 'gilded_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shelfWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.86,
      max: 1.42,
      step: 0.04
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      label: 'Alchemist Oak Rack',
      values: { colorway: 'alchemist_oak', accentColor: '', shelfWidth: 1.12, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Apothecary',
      values: { colorway: 'crypt_ebony', accentColor: '', shelfWidth: 0.86, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arcane Dispensary',
      values: { colorway: 'gilded_arcane', accentColor: '', shelfWidth: 1.40, shelfTiers: 4, openAmount: 0.65, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Glowing Midnight Vault',
      values: { colorway: 'crypt_ebony', accentColor: '#00E5FF', shelfWidth: 1.16, shelfTiers: 3, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low Potion Counter',
      values: { colorway: 'gilded_arcane', accentColor: '#FF3B6B', shelfWidth: 1.32, shelfTiers: 2, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bubbling_alchemy_cauldron',
    'alchemist_workbench_desk',
    'wall_mounted_potion_rack',
    'glowing_elixir_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alchemist_oak', 'crypt_ebony', 'gilded_arcane'], 'alchemist_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelfWidth = clamp(options.shelfWidth, 0.86, 1.42, 1.12);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shelfWidth, shelfTiers, openAmount, nightMode, scale: scaleVal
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
    alchemist_oak: {
      wood: '#8B5A32', darkWood: '#5D3B1F', iron: '#3A414A', brass: '#D4A24C',
      leather: '#6B342A', paper: '#EFE4CC', cork: '#B88C5A',
      ruby: '#E63956', mana: '#2AA8FF', emerald: '#35C76A', amber: '#FF9E2C', core: '#00E5FF'
    },
    crypt_ebony: {
      wood: '#4B4440', darkWood: '#312C2A', iron: '#2D343E', brass: '#98A4B3',
      leather: '#4B2E3F', paper: '#DCD3BE', cork: '#9A7852',
      ruby: '#FF3B6B', mana: '#00E5FF', emerald: '#43D98C', amber: '#F4A236', core: '#00E5FF'
    },
    gilded_arcane: {
      wood: '#6A3F2B', darkWood: '#46261B', iron: '#3D3744', brass: '#E5B84B',
      leather: '#2F4D8A', paper: '#F6ECD4', cork: '#C09462',
      ruby: '#FF3B6B', mana: '#7C5CFF', emerald: '#2FD49B', amber: '#FFB43B', core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alchemist_oak;
  const coreHex = resolveHex(accentColor, pal.core);
  const manaHex = resolveHex(accentColor, pal.mana);

  const S = scaleVal;
  const shelfW = shelfWidth * S;
  const shelfD = 0.44 * S;
  const footH = 0.062 * S;
  const plinthH = 0.056 * S;
  const cabBodyH = 0.42 * S;
  const drawerBayH = 0.145 * S;
  const counterThick = 0.042 * S;
  const cabTopY = footH + plinthH + cabBodyH + drawerBayH + counterThick;
  const tierH = 0.34 * S;
  const upperH = shelfTiers * tierH;
  const postW = 0.068 * S;
  const postD = shelfD - 0.036 * S;
  const backThick = 0.030 * S;
  const plankThick = 0.034 * S;
  const corniceH = 0.078 * S;
  const crownTopY = cabTopY + upperH + corniceH;
  const innerW = shelfW - postW * 2 - 0.024 * S;
  const innerBackZ = -shelfD * 0.5 + backThick + 0.012 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, shelfW, shelfD, footH, plinthH, cabBodyH, drawerBayH, counterThick,
    cabTopY, tierH, upperH, postW, postD, backThick, plankThick,
    corniceH, crownTopY, innerW, innerBackZ, shelfTiers, smooth
  });

  const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkWood = makeMat('mat_shelf_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_shelf_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_shelf_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matLeather = makeMat('mat_shelf_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matPaper = makeMat('mat_shelf_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
    color: '#CBEBFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matRuby = makeMat('mat_potion_ruby', 'emissive_core', {
    color: pal.ruby, roughness: 0.14, metalness: 0.10,
    emissive: pal.ruby, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: pal.ruby, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.ruby, nightEmissiveIntensity: 1.25
  });
  const matMana = makeMat('mat_potion_mana', 'emissive_core', {
    color: manaHex, roughness: 0.14, metalness: 0.10,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.20,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matEmerald = makeMat('mat_potion_emerald', 'emissive_core', {
    color: pal.emerald, roughness: 0.14, metalness: 0.10,
    emissive: pal.emerald, emissiveIntensity: nightMode ? 1.20 : 0.16,
    dayEmissive: pal.emerald, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.emerald, nightEmissiveIntensity: 1.20
  });
  const matAmber = makeMat('mat_potion_amber', 'emissive_core', {
    color: pal.amber, roughness: 0.14, metalness: 0.10,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.25
  });
  const matCoreGem = makeMat('mat_shelf_core_gem', 'emissive_core', {
    color: coreHex, roughness: 0.10, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alchemist_oak;
    const cHex = rHex(applied.accentColor, p.core);
    const mHex = rHex(applied.accentColor, p.mana);
    if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
    if (matByName.mat_shelf_dark_wood) matByName.mat_shelf_dark_wood.color.set(p.darkWood);
    if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
    if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
    if (matByName.mat_shelf_leather) matByName.mat_shelf_leather.color.set(p.leather);
    if (matByName.mat_shelf_paper) matByName.mat_shelf_paper.color.set(p.paper);
    if (matByName.mat_shelf_cork) matByName.mat_shelf_cork.color.set(p.cork);
    if (matByName.mat_potion_ruby) {
      matByName.mat_potion_ruby.color.set(p.ruby);
      setDayEmissive(matByName.mat_potion_ruby, p.ruby, 0.16);
      setNightEmissive(matByName.mat_potion_ruby, p.ruby, 1.25);
    }
    if (matByName.mat_potion_mana) {
      matByName.mat_potion_mana.color.set(mHex);
      setDayEmissive(matByName.mat_potion_mana, mHex, 0.20);
      setNightEmissive(matByName.mat_potion_mana, mHex, 1.40);
    }
    if (matByName.mat_potion_emerald) {
      matByName.mat_potion_emerald.color.set(p.emerald);
      setDayEmissive(matByName.mat_potion_emerald, p.emerald, 0.16);
      setNightEmissive(matByName.mat_potion_emerald, p.emerald, 1.20);
    }
    if (matByName.mat_potion_amber) {
      matByName.mat_potion_amber.color.set(p.amber);
      setDayEmissive(matByName.mat_potion_amber, p.amber, 0.16);
      setNightEmissive(matByName.mat_potion_amber, p.amber, 1.25);
    }
    if (matByName.mat_shelf_core_gem) {
      matByName.mat_shelf_core_gem.color.set(cHex);
      setDayEmissive(matByName.mat_shelf_core_gem, cHex, 0.24);
      setNightEmissive(matByName.mat_shelf_core_gem, cHex, 1.55);
    }
  });

  // 1. Feet & Stepped Plinth Base
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 1, 2.5, 0.88));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shelf_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.shelfW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.shelfD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.shelfW + 0.036 * S, L.plinthH, L.shelfD + 0.032 * S, 0.012 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('shelf_plinth', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow Lower Alchemical Cabinet (Doors Cavity) & Drawer Bay Cavity
  const cabCenterY = L.footH + L.plinthH + L.cabBodyH * 0.5;
  const cabGeo = makeRecessedPanel(L.shelfW, L.cabBodyH, L.shelfD, 0.046 * S, L.shelfD * 0.78, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_base', cabGeo, matWood));
  cabMesh.position.set(0, cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Interior cabinet loot (visible when doors open)
  const innerFloorY = L.footH + L.plinthH + 0.048 * S;
  const cabScrollGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.004 * S], [0.026 * S, 0.22 * S], [0, 0.224 * S]], lodSeg(10, 8));
  const cabScroll = makeMesh('cabinet_interior_scroll', cabScrollGeo, matPaper);
  cabScroll.rotation.z = Math.PI * 0.5;
  cabScroll.rotation.y = 0.22;
  cabScroll.position.set(-L.shelfW * 0.16, innerFloorY + 0.025 * S, -0.02 * S);
  animGroup.add(cabScroll);
  cabScrollGeo.dispose();

  const cabRibbonGeo = new THREE.TorusGeometry(0.028 * S, 0.006 * S, 6, 12);
  const cabRibbon = makeMesh('cabinet_scroll_seal', cabRibbonGeo, matLeather);
  cabRibbon.rotation.y = Math.PI * 0.5 + 0.22;
  cabRibbon.position.set(-L.shelfW * 0.16 - 0.11 * S * Math.cos(0.22), innerFloorY + 0.025 * S, -0.02 * S + 0.11 * S * Math.sin(0.22));
  animGroup.add(cabRibbon);
  cabRibbonGeo.dispose();

  const drawerBayY = L.footH + L.plinthH + L.cabBodyH + L.drawerBayH * 0.5;
  const drawerBayGeo = makeRecessedPanel(L.shelfW - 0.014 * S, L.drawerBayH, L.shelfD - 0.010 * S, 0.028 * S, L.shelfD * 0.74, 0.008 * S, { upAxis: '+z' });
  const drawerBayMesh = markNamedPart(makeMesh('drawer_bay_housing', drawerBayGeo, matDarkWood));
  drawerBayMesh.position.set(0, drawerBayY, 0);
  animGroup.add(drawerBayMesh);
  drawerBayGeo.dispose();

  // Countertop Ledge separating lower cabinet from upper shelves
  const counterGeo = makeRoundedBox(L.shelfW + 0.048 * S, L.counterThick, L.shelfD + 0.044 * S, 0.012 * S, 2, L.smooth);
  const counterMesh = markNamedPart(makeMesh('shelf_counter_ledge', counterGeo, matDarkWood));
  counterMesh.position.set(0, L.cabTopY - L.counterThick * 0.5, 0.006 * S);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  // Corner Iron Straps on Lower Cabinet
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cabBodyH - 0.024 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`cabinet_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.shelfW * 0.5 - 0.012 * S), cabCenterY, sz * (L.shelfD * 0.5 - 0.012 * S));
      animGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  // 3. Articulated Twin Lower Cabinet Doors (door_l_pivot, door_r_pivot)
  const doorGap = 0.016 * S;
  const doorW = (L.shelfW - 0.096 * S - doorGap) * 0.5;
  const doorH = L.cabBodyH - 0.072 * S;
  const doorThick = 0.028 * S;
  const doorFrontZ = L.shelfD * 0.5 + 0.006 * S;
  const doorGeo = makeRecessedPanel(doorW, doorH, doorThick, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const strapHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.44, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const pullRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const hingeX = sgn * (L.shelfW * 0.5 - 0.048 * S);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [hingeX, cabCenterY, doorFrontZ], {
      role: 'cabinet_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 110] } : { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_offset`, {
      rot: [0, sgn * openAmount * 1.55, 0]
    });

    const doorPanel = markNamedPart(makeMesh(`cabinet_door_${sideTag}`, doorGeo, matWood));
    doorPanel.position.set(-sgn * (doorW * 0.5), 0, doorThick * 0.5);
    doorOffset.add(doorPanel);

    for (const [hIdx, hy] of [[1, doorH * 0.28], [2, -doorH * 0.28]]) {
      const strap = makeMesh(`door_${sideTag}_hinge_strap_${hIdx}`, strapHingeGeo, matIron);
      strap.position.set(-sgn * (doorW * 0.22), hy, doorThick + 0.005 * S);
      doorOffset.add(strap);
    }

    const pullPlate = makeMesh(`door_${sideTag}_pull_plate`, pullPlateGeo, matBrass);
    pullPlate.position.set(-sgn * (doorW - 0.042 * S), 0.02 * S, doorThick + 0.004 * S);
    doorOffset.add(pullPlate);

    const pullRing = makeMesh(`door_${sideTag}_pull_ring`, pullRingGeo, matBrass);
    pullRing.position.set(-sgn * (doorW - 0.042 * S), 0.002 * S, doorThick + 0.018 * S);
    doorOffset.add(pullRing);
  }
  doorGeo.dispose();
  strapHingeGeo.dispose();
  pullPlateGeo.dispose();
  pullRingGeo.dispose();

  // 4. Sliding Central Reagent Drawer (drawer_reagent_pivot, prismatic_slide)
  const drawerW = L.shelfW - 0.088 * S;
  const drawerH = L.drawerBayH - 0.036 * S;
  const drawerD = L.shelfD * 0.68;
  const maxSlide = 0.22 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_reagent_pivot', animGroup, [0, drawerBayY, L.shelfD * 0.5 - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, maxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_reagent_offset', {
    pos: [0, 0, openAmount * maxSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.022 * S, drawerH * 0.74, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('reagent_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -drawerD * 0.5 + 0.012 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(drawerW + 0.018 * S, drawerH + 0.012 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const drawerFace = makeMesh('reagent_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.014 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const drawerPull = makeMesh('reagent_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, -0.006 * S, 0.032 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // Glowing crystal shards inside the sliding drawer
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [si, sx, sz, smat] of [
    [1, -0.14 * S, -0.09 * S, matMana],
    [2, 0.02 * S, -0.12 * S, matRuby],
    [3, 0.16 * S, -0.08 * S, matEmerald]
  ]) {
    const shard = makeMesh(`drawer_reagent_shard_${si}`, shardGeo, smat, false);
    shard.position.set(sx, -drawerH * 0.12, sz);
    shard.rotation.set(0.35 * si, 0.8 * si, 0.25);
    drawerOffset.add(shard);
  }
  shardGeo.dispose();

  // 5. Upper Shelving Frame: Side Uprights, Backboard, X-Bracing, Planks & Iron Corbels
  const postGeo = makeRoundedBox(L.postW, L.upperH, L.postD, 0.012 * S, 2, L.smooth);
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const post = markNamedPart(makeMesh(`shelf_upright_${sideTag}`, postGeo, matWood));
    post.position.set(sgn * (L.shelfW * 0.5 - L.postW * 0.5 - 0.008 * S), L.cabTopY + L.upperH * 0.5, -0.006 * S);
    animGroup.add(post);
  }
  postGeo.dispose();

  const backBoardGeo = makeRoundedBox(L.innerW + 0.024 * S, L.upperH - 0.010 * S, L.backThick, 0.006 * S, 1, 2.4);
  const backBoard = markNamedPart(makeMesh('shelf_backboard', backBoardGeo, matDarkWood));
  backBoard.position.set(0, L.cabTopY + L.upperH * 0.5, -L.shelfD * 0.5 + L.backThick * 0.5 + 0.008 * S);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  // Back-3/4 craftsmanship: forged iron X-bracing & vertical plank ribs on rear face
  const rearZ = -L.shelfD * 0.5 + 0.002 * S;
  const braceHalfX = L.shelfW * 0.5 - L.postW * 0.6;
  const braceBotY = L.cabTopY + 0.08 * S;
  const braceTopY = L.cabTopY + L.upperH - 0.08 * S;
  makeStrutBetween('shelf_back_brace_1', [-braceHalfX, braceBotY, rearZ], [braceHalfX, braceTopY, rearZ], 0.013 * S, matIron, {
    embed: 0.01 * S, radialSeg: 6, parent: animGroup
  });
  makeStrutBetween('shelf_back_brace_2', [braceHalfX, braceBotY, rearZ], [-braceHalfX, braceTopY, rearZ], 0.013 * S, matIron, {
    embed: 0.01 * S, radialSeg: 6, parent: animGroup
  });
  const backCenterBoss = makeMesh('shelf_back_brace_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, 0.022 * S, 0.008 * S, 1, 2.8)), matBrass);
  backCenterBoss.position.set(0, (braceBotY + braceTopY) * 0.5, rearZ - 0.006 * S);
  animGroup.add(backCenterBoss);

  // Horizontal Shelf Planks + Under-Shelf Iron Corbels
  const plankGeo = makeRoundedBox(L.innerW + 0.020 * S, L.plankThick, L.postD - L.backThick - 0.012 * S, 0.008 * S, 2, L.smooth);
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.065 * S, 0], [0.065 * S, -0.024 * S], [0.022 * S, -0.085 * S], [0, -0.085 * S]],
    0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  const tierSurfaceYs = [L.cabTopY];
  for (let t = 1; t < L.shelfTiers; t++) {
    const plankTopY = L.cabTopY + t * L.tierH;
    tierSurfaceYs.push(plankTopY);
    const plank = markNamedPart(makeMesh(`shelf_plank_${t}`, plankGeo, matWood));
    plank.position.set(0, plankTopY - L.plankThick * 0.5, L.backThick * 0.45);
    animGroup.add(plank);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const corbel = makeMesh(`shelf_corbel_${t}_${sideTag}`, corbelGeo, matIron);
      corbel.position.set(sgn * (L.innerW * 0.5 - 0.004 * S), plankTopY - L.plankThick + 0.004 * S, L.postD * 0.22);
      if (sgn > 0) corbel.rotation.y = Math.PI;
      animGroup.add(corbel);
    }
  }
  plankGeo.dispose();
  corbelGeo.dispose();

  // 6. Gothic Dungeon Cornice, Pediment Crest, Core Rune Pivot & Corner Finials
  const corniceGeo = makeRoundedBox(L.shelfW + 0.085 * S, L.corniceH, L.shelfD + 0.072 * S, 0.016 * S, 2, L.smooth, 1.04);
  const corniceMesh = markNamedPart(makeMesh('shelf_cornice', corniceGeo, matDarkWood));
  corniceMesh.position.set(0, L.crownTopY - L.corniceH * 0.5, 0.008 * S);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const pedW = Math.min(L.shelfW * 0.56, 0.62 * S);
  const pedH = 0.165 * S;
  const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-pedW * 0.5, 0],
      [pedW * 0.5, 0],
      [pedW * 0.38, pedH * 0.65],
      [0, pedH],
      [-pedW * 0.38, pedH * 0.65]
    ],
    0.078 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const pediment = markNamedPart(makeMesh('shelf_pediment_crest', pedGeo, matWood));
  pediment.position.set(0, L.crownTopY - 0.008 * S, 0.024 * S);
  animGroup.add(pediment);
  pedGeo.dispose();

  const pedTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.075 * S, -0.055 * S], [0.075 * S, -0.055 * S],
      [0.058 * S, 0.048 * S], [0, 0.088 * S], [-0.058 * S, 0.048 * S]
    ],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const pedTrim = makeMesh('shelf_pediment_frame', pedTrimGeo, matBrass);
  pedTrim.position.set(0, L.crownTopY + pedH * 0.44, 0.068 * S);
  animGroup.add(pedTrim);
  pedTrimGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY + pedH * 0.46, 0.084 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreGem = markNamedPart(makeMesh('shelf_arcane_core_gem', coreGemGeo, matCoreGem, false));
  coreGem.scale.set(0.85, 1.25, 0.65);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Corner Brass Finials on Top Cornice
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, 0.022 * S], [0.016 * S, 0.044 * S],
    [0.026 * S, 0.068 * S], [0.012 * S, 0.102 * S], [0, 0.125 * S]
  ], lodSeg(12, 8)));
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const finial = makeMesh(`shelf_finial_${sideTag}`, finialGeo, matBrass);
    finial.position.set(sgn * (L.shelfW * 0.5 - 0.024 * S), L.crownTopY - 0.006 * S, L.shelfD * 0.34);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Asymmetric Side Lantern Hook & Hanging Mini Vial on +X Upright
  const hookArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const hookX = L.shelfW * 0.5 - 0.008 * S;
  const hookY = L.cabTopY + L.upperH - 0.16 * S;
  const hookArm = markNamedPart(makeMesh('side_lantern_hook', hookArmGeo, matIron));
  hookArm.position.set(hookX + 0.048 * S, hookY, 0.04 * S);
  animGroup.add(hookArm);
  hookArmGeo.dispose();

  makeStrutBetween('side_lantern_chain', [hookX + 0.088 * S, hookY - 0.006 * S, 0.04 * S], [hookX + 0.088 * S, hookY - 0.088 * S, 0.04 * S], 0.006 * S, matBrass, {
    embed: 0.008 * S, radialSeg: 6, parent: animGroup
  });
  const miniLanternBody = makeMesh('side_lantern_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matAmber, false);
  miniLanternBody.scale.set(0.85, 1.35, 0.85);
  miniLanternBody.position.set(hookX + 0.088 * S, hookY - 0.118 * S, 0.04 * S);
  animGroup.add(miniLanternBody);
  const miniLanternCap = makeMesh('side_lantern_cap', bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.036 * S, 0], [0.024 * S, 0.026 * S], [0, 0.036 * S]], 8)), matIron);
  miniLanternCap.position.set(hookX + 0.088 * S, hookY - 0.092 * S, 0.04 * S);
  animGroup.add(miniLanternCap);

  // 7. Procedural Watertight Potion Bottles, Flasks, Vials & Stacked Grimoires
  const latheSegs = lodSeg(12, 8);
  const roundGlassGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.062 * S, 0.048 * S], [0.056 * S, 0.105 * S],
    [0.022 * S, 0.138 * S], [0.022 * S, 0.172 * S], [0.028 * S, 0.184 * S], [0, 0.184 * S]
  ], latheSegs);
  const roundLiquidGeo = makeLatheProfile([
    [0, 0.006 * S], [0.038 * S, 0.006 * S], [0.053 * S, 0.046 * S], [0.046 * S, 0.092 * S], [0, 0.092 * S]
  ], latheSegs);
  const conicalGlassGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.054 * S, 0.028 * S], [0.024 * S, 0.128 * S],
    [0.022 * S, 0.176 * S], [0.028 * S, 0.190 * S], [0, 0.190 * S]
  ], latheSegs);
  const conicalLiquidGeo = makeLatheProfile([
    [0, 0.006 * S], [0.050 * S, 0.006 * S], [0.046 * S, 0.026 * S], [0.026 * S, 0.096 * S], [0, 0.096 * S]
  ], latheSegs);
  const tallGlassGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.036 * S], [0.036 * S, 0.142 * S],
    [0.018 * S, 0.168 * S], [0.022 * S, 0.198 * S], [0, 0.198 * S]
  ], latheSegs);
  const tallLiquidGeo = makeLatheProfile([
    [0, 0.006 * S], [0.028 * S, 0.006 * S], [0.031 * S, 0.034 * S], [0.029 * S, 0.122 * S], [0, 0.122 * S]
  ], latheSegs);
  const corkGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.021 * S, 0.034 * S], [0, 0.034 * S]
  ], 8);
  const collarGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 10);

  const potionMats = [matRuby, matMana, matEmerald, matAmber];
  const spawnPotion = (tag, kind, xPos, yBase, zPos, liquidMat, bScale = 1.0) => {
    const gGlass = kind === 'conical' ? conicalGlassGeo : (kind === 'tall' ? tallGlassGeo : roundGlassGeo);
    const gLiq = kind === 'conical' ? conicalLiquidGeo : (kind === 'tall' ? tallLiquidGeo : roundLiquidGeo);
    const corkY = (kind === 'conical' ? 0.184 : (kind === 'tall' ? 0.192 : 0.178)) * S * bScale;
    const collarY = (kind === 'conical' ? 0.155 : (kind === 'tall' ? 0.165 : 0.150)) * S * bScale;
    const tiltZ = (rand() - 0.5) * 0.04;
    const yawY = rand() * Math.PI * 2;

    const liq = makeMesh(`potion_${tag}_liquid`, gLiq, liquidMat, false);
    liq.position.set(xPos, yBase - 0.002 * S, zPos);
    liq.scale.setScalar(bScale);
    liq.rotation.set(0, yawY, tiltZ);
    animGroup.add(liq);

    const glass = makeMesh(`potion_${tag}_glass`, gGlass, matGlass, false);
    glass.position.set(xPos, yBase - 0.002 * S, zPos);
    glass.scale.setScalar(bScale);
    glass.rotation.set(0, yawY, tiltZ);
    animGroup.add(glass);

    const cork = makeMesh(`potion_${tag}_cork`, corkGeo, matCork);
    cork.position.set(xPos, yBase + corkY - 0.006 * S, zPos);
    cork.scale.setScalar(bScale);
    cork.rotation.set(0, yawY, tiltZ);
    animGroup.add(cork);

    const collar = makeMesh(`potion_${tag}_collar`, collarGeo, matBrass);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(xPos, yBase + collarY, zPos);
    collar.scale.setScalar(bScale);
    animGroup.add(collar);
  };

  // Place 1 bottle inside lower cabinet so open doors show loot
  spawnPotion('cab_1', 'round', L.shelfW * 0.16, innerFloorY, 0.01 * S, matMana, 0.92);

  // Populate every open shelf tier with well-spaced potions + stacked grimoires
  const bookCoverGeo = makeRoundedBox(0.16 * S, 0.038 * S, 0.22 * S, 0.006 * S, 1, 2.5);
  const bookPagesGeo = makeRoundedBox(0.146 * S, 0.028 * S, 0.204 * S, 0.003 * S, 1, 2.2);
  const kinds = ['round', 'conical', 'tall'];

  for (let t = 0; t < tierSurfaceYs.length; t++) {
    const yTop = tierSurfaceYs[t];
    const isBookTier = t === 0;
    const usableSpan = L.innerW - 0.14 * S;
    const bottleSlots = Math.max(3, Math.floor(usableSpan / (0.165 * S)));
    const startX = -usableSpan * 0.5 + (isBookTier ? 0.20 * S : 0.04 * S);
    const endX = usableSpan * 0.5 - 0.04 * S;
    const count = isBookTier ? Math.max(2, bottleSlots - 1) : bottleSlots;

    if (isBookTier) {
      const stackX = -L.innerW * 0.5 + 0.115 * S;
      for (let b = 0; b < 2; b++) {
        const by = yTop + 0.019 * S + b * 0.038 * S - 0.002 * S;
        const yaw = b === 0 ? 0.08 : -0.14;
        const cover = makeMesh(`grimoire_cover_${b + 1}`, bookCoverGeo, matLeather);
        cover.position.set(stackX, by, 0.02 * S);
        cover.rotation.y = yaw;
        animGroup.add(cover);

        const pages = makeMesh(`grimoire_pages_${b + 1}`, bookPagesGeo, matPaper);
        pages.position.set(stackX + 0.008 * S, by, 0.02 * S);
        pages.rotation.y = yaw;
        animGroup.add(pages);
      }
    }

    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0.5 : i / (count - 1);
      const bx = startX + frac * (endX - startX);
      const bz = ((i + t) % 2 === 0 ? 0.036 : -0.028) * S;
      const bKind = kinds[(i + t) % kinds.length];
      const bMat = potionMats[(i * 2 + t) % potionMats.length];
      const bScale = 0.86 + ((i + t) % 3) * 0.09;
      spawnPotion(`t${t}_b${i}`, bKind, bx, yTop, bz, bMat, bScale);
    }
  }

  // Asymmetric top-cornice alchemy flask on -X side
  spawnPotion('crown_hero', 'conical', -L.shelfW * 0.34, L.crownTopY, 0.02 * S, matRuby, 1.05);

  roundGlassGeo.dispose();
  roundLiquidGeo.dispose();
  conicalGlassGeo.dispose();
  conicalLiquidGeo.dispose();
  tallGlassGeo.dispose();
  tallLiquidGeo.dispose();
  corkGeo.dispose();
  collarGeo.dispose();
  bookCoverGeo.dispose();
  bookPagesGeo.dispose();

  // 8. Canvas Decals: Front Cornice Apothecary Plaque & Drawer Label
  const matPlaqueDecal = makeCanvasDecal('mat_shelf_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CF78';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ELIXIR ARCHIVE', w * 0.5, h * 0.52, w - 40);
  }, { width: 320, height: 80, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('shelf_cornice_plaque', corniceMesh, matPlaqueDecal, [Math.min(0.46 * S, L.shelfW * 0.44), 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matDrawerDecal = makeCanvasDecal('mat_drawer_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F4DFB0';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REAGENTS', w * 0.5, h * 0.52, w - 28);
  }, { width: 224, height: 64, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('reagent_drawer_label', drawerFace, matDrawerDecal, [0.18 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  // 9. Standard Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [0, tierSurfaceYs[tierSurfaceYs.length - 1], 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, tierSurfaceYs[Math.max(0, tierSurfaceYs.length - 2)], 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [0, tierSurfaceYs[0], 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('interior_socket', animGroup, [0, innerFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.shelfW * 0.28, L.crownTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_potion_shelf_body',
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