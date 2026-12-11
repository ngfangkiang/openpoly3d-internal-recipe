// Asset: arena_scroll_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized arena scroll storage rack with twin lower doors, tiered cubbies, crest gem & sconces

export const meta = {
  id: 'arena_scroll_rack',
  name: 'Arena Scroll Rack',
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
  affordances: ['placeable_floor', 'openable_container', 'storage_rack', 'customizable_colorway', 'night_light_source'],
  sceneTags: ['arena', 'dungeon', 'scroll', 'rack', 'library', 'tournament', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower locked cabinet alcove for sealed arena decrees or relics',
    top_stack: 'Top center of upper deck for trophies, lanterns, or stacked props',
    slot_1: 'Left waist ledge slot for inkwell, wax seal stamp, or open scroll',
    slot_2: 'Right waist ledge slot for small arena prop or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'imperial_marble', 'obsidian_arena']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasLanternSconces: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gladiator Oak Scroll Rack',
      values: { colorway: 'gladiator_oak', rackWidth: 1.04, shelfTiers: 3, hasLanternSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Alcove Rack',
      values: { colorway: 'imperial_marble', rackWidth: 0.78, shelfTiers: 2, hasLanternSconces: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arena Archive Rack',
      values: { colorway: 'gladiator_oak', rackWidth: 1.32, shelfTiers: 3, hasLanternSconces: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Night Torch Rack',
      values: { colorway: 'obsidian_arena', rackWidth: 1.08, shelfTiers: 3, hasLanternSconces: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Two-Tier Roster Stand',
      values: { colorway: 'imperial_marble', rackWidth: 1.18, shelfTiers: 2, hasLanternSconces: true, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_weapon_stand',
    'wax_sealed_battle_scroll',
    'gladiator_brazier_stand',
    'arena_champion_podium'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'imperial_marble', 'obsidian_arena'], 'gladiator_oak');
  const rackWidth = clamp(options.rackWidth, 0.78, 1.32, 1.04);
  const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
  const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, rackWidth, shelfTiers, hasLanternSconces, openAmount, nightMode, scale: scaleVal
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
    gladiator_oak: {
      wood: '#8C5932',
      woodDark: '#5E391E',
      brass: '#D4A24C',
      iron: '#3A414A',
      parchment: '#EFE2C6',
      ribbon: '#C93B4B',
      ribbonAlt: '#2F6FD6',
      glow: '#FF9E2C',
      decalBg: '#4A2E19',
      decalInk: '#F4D58D'
    },
    imperial_marble: {
      wood: '#D8D2C5',
      woodDark: '#9A9284',
      brass: '#DFB356',
      iron: '#525964',
      parchment: '#F7EFE0',
      ribbon: '#B83244',
      ribbonAlt: '#3B8C5A',
      glow: '#FFAE42',
      decalBg: '#3D3832',
      decalInk: '#F2C96B'
    },
    obsidian_arena: {
      wood: '#3E434D',
      woodDark: '#272B33',
      brass: '#C49A45',
      iron: '#242830',
      parchment: '#DFD2B5',
      ribbon: '#8E2B4E',
      ribbonAlt: '#296E85',
      glow: '#00E5FF',
      decalBg: '#1D222B',
      decalInk: '#7CE8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const rackW = rackWidth * S;
  const rackD = 0.44 * S;
  const footH = 0.056 * S;
  const plinthH = 0.074 * S;
  const cabH = 0.42 * S;
  const cabBotY = footH + plinthH;
  const cabTopY = cabBotY + cabH;
  const waistH = 0.044 * S;
  const waistTopY = cabTopY + waistH;
  const tierH = 0.265 * S;
  const shelfThick = 0.028 * S;
  const upperH = shelfTiers * tierH + 0.036 * S;
  const topDeckY = waistTopY + upperH;
  const topCorniceH = 0.046 * S;
  const crownH = 0.175 * S;
  const pillarW = 0.078 * S;
  const pillarD = rackD + 0.024 * S;
  const innerW = rackW - pillarW * 2;
  const divThick = 0.026 * S;
  const bayW = (innerW - divThick) * 0.5;
  const doorHingeX = innerW * 0.5 - 0.016 * S;
  const doorW = (innerW - 0.036 * S) * 0.5 - 0.006 * S;
  const doorH = cabH - 0.032 * S;
  const doorThick = 0.026 * S;
  const rScroll = 0.031 * S;
  const scrollLen = rackD * 0.84;

  const L = strictLayout({
    S, smooth, rackW, rackD, footH, plinthH, cabH, cabBotY, cabTopY,
    waistH, waistTopY, tierH, shelfThick, upperH, topDeckY, topCorniceH,
    crownH, pillarW, pillarD, innerW, divThick, bayW, doorHingeX,
    doorW, doorH, doorThick, rScroll, scrollLen, shelfTiers, hasLanternSconces
  });

  const isStoneLook = colorway === 'imperial_marble';
  const matWood = makeMat('mat_rack_wood', isStoneLook ? 'stone_mineral' : 'wood_natural', {
    color: pal.wood,
    roughness: isStoneLook ? 0.82 : 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: isStoneLook ? 'stone' : 'wood'
  });
  const matWoodDark = makeMat('mat_rack_trim_wood', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: isStoneLook ? 'stone' : 'wood'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matParchment = makeMat('mat_scroll_parchment', 'primary_surface', {
    color: pal.parchment,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.80,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matRibbonAlt = makeMat('mat_scroll_ribbon_alt', 'cloth_accent', {
    color: pal.ribbonAlt,
    roughness: 0.80,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.15,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_trim_wood) matByName.mat_rack_trim_wood.color.set(p.woodDark);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_scroll_parchment) matByName.mat_scroll_parchment.color.set(p.parchment);
    if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(p.ribbon);
    if (matByName.mat_scroll_ribbon_alt) matByName.mat_scroll_ribbon_alt.color.set(p.ribbonAlt);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_arena_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_arena_glow, p.glow, 1.45);
    }
  });

  // 1. Base Plinth & Bracket Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rackW + 0.052 * S, L.plinthH, L.rackD + 0.056 * S, 0.014 * S, 2, L.smooth, 0.96
  ));
  const plinthMesh = markNamedPart(makeMesh('rack_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.014 * S, 2, 2.5, 0.88));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.018 * S, 0.118 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.rackW * 0.5 - 0.042 * S);
      const fz = sz * (L.rackD * 0.5 - 0.036 * S);
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(fx, (L.footH + 0.012 * S) * 0.5, fz);
      animGroup.add(foot);

      const shoe = makeMesh(`rack_foot_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matBrass);
      shoe.position.set(fx, 0.009 * S, fz);
      animGroup.add(shoe);
    }
  }
  footGeo.dispose();
  footShoeGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.rackW - 0.12 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5);
  const stretcher = makeMesh('rack_under_stretcher', stretcherGeo, matIron);
  stretcher.position.set(0, L.footH * 0.55, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // 2. Twin Side Pillars with Brass Collars & Rivets
  const totalBodyH = L.topDeckY - L.cabBotY;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pillarW, totalBodyH + 0.016 * S, L.pillarD, 0.014 * S, 2, L.smooth, 0.96
  ));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pillarW + 0.018 * S, 0.036 * S, L.pillarD + 0.018 * S, 0.008 * S, 1, 2.8
  ));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const px = sx * (L.rackW * 0.5 - L.pillarW * 0.5);
    const sideTag = sx > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`rack_pillar_${sideTag}`, pillarGeo, matWood));
    pillar.position.set(px, L.cabBotY + totalBodyH * 0.5, 0);
    animGroup.add(pillar);

    for (const [ci, cy] of [[1, L.cabBotY + 0.024 * S], [2, L.waistTopY - 0.016 * S], [3, L.topDeckY - 0.022 * S]]) {
      const collar = makeMesh(`pillar_collar_${sideTag}_${ci}`, collarGeo, matBrass);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }

    for (const [ri, ry] of [[1, L.cabBotY + L.cabH * 0.5], [2, L.waistTopY + L.upperH * 0.5]]) {
      const rivetF = makeMesh(`pillar_rivet_f_${sideTag}_${ri}`, rivetGeo, matBrass);
      rivetF.position.set(px, ry, L.pillarD * 0.5 + 0.004 * S);
      animGroup.add(rivetF);

      const rivetB = makeMesh(`pillar_rivet_b_${sideTag}_${ri}`, rivetGeo, matBrass);
      rivetB.position.set(px, ry, -L.pillarD * 0.5 - 0.004 * S);
      animGroup.add(rivetB);
    }
  }
  pillarGeo.dispose();
  collarGeo.dispose();

  // 3. Lower Recessed Cabinet (True Hollow Alcove) + Interior Sealed Scrolls
  const cabGeo = makeRecessedPanel(
    L.innerW + 0.016 * S, L.cabH, L.rackD, 0.036 * S, L.rackD * 0.76, 0.010 * S, { face: '+z' }
  );
  const cabMesh = markNamedPart(makeMesh('lower_cabinet_box', cabGeo, matWood));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rackW + 0.044 * S, L.waistH, L.rackD + 0.052 * S, 0.012 * S, 2, L.smooth
  ));
  const waistLedge = markNamedPart(makeMesh('waist_counter_ledge', waistGeo, matWoodDark));
  waistLedge.position.set(0, L.cabTopY + L.waistH * 0.5, 0.006 * S);
  animGroup.add(waistLedge);
  waistGeo.dispose();

  // Interior cabinet loot: sealed royal scroll case + wax seal stamp
  const tubeSegs = lodSeg(12, 8);
  const caseGeo = makeLatheProfile([
    [0, -0.14 * S], [0.036 * S, -0.14 * S], [0.042 * S, -0.125 * S],
    [0.038 * S, -0.11 * S], [0.038 * S, 0.11 * S], [0.042 * S, 0.125 * S],
    [0.036 * S, 0.14 * S], [0, 0.14 * S]
  ], tubeSegs);
  for (const [ti, tx, tz, ry] of [[1, -0.09 * S, -0.02 * S, 0.18], [2, 0.08 * S, 0.01 * S, -0.24]]) {
    const scrollCase = makeMesh(`interior_scroll_case_${ti}`, caseGeo, matBrass);
    scrollCase.rotation.set(0, ry, Math.PI * 0.5);
    scrollCase.position.set(tx, L.cabBotY + 0.036 * S + 0.038 * S, tz);
    animGroup.add(scrollCase);
  }
  caseGeo.dispose();

  // 4. Twin Articulated Lower Cabinet Doors (hinge_mechanism)
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.doorW, L.doorH, L.doorThick, 0.008 * S, 2, L.smooth
  ));
  const doorInsetGeo = makeRoundedBox(
    L.doorW - 0.056 * S, L.doorH - 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.6
  );
  const doorStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.doorW * 0.46, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.8
  ));
  const doorPullGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);

  for (const sx of [-1, 1]) {
    const isLeft = sx > 0;
    const sideTag = isLeft ? 'l' : 'r';
    const pivotName = `door_${sideTag}_pivot`;
    const limitsY = isLeft ? [0, 105] : [-105, 0];
    const previewAngle = (isLeft ? 1 : -1) * openAmount * 1.55;

    const doorPivot = markNamedPart(mountPivotAtLocal(
      pivotName, animGroup, [sx * L.doorHingeX, L.cabBotY + L.cabH * 0.5, L.rackD * 0.5 + 0.008 * S], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: limitsY },
        defaultOpenRatio: openAmount
      }
    ));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_open_offset`, { rot: [0, previewAngle, 0] });

    const leafCenterX = -sx * (L.doorW * 0.5);
    const doorMesh = makeMesh(`cabinet_door_${sideTag}`, doorPanelGeo, matWood);
    doorMesh.position.set(leafCenterX, 0, L.doorThick * 0.5);
    doorOffset.add(doorMesh);

    const inset = makeMesh(`cabinet_door_inset_${sideTag}`, doorInsetGeo, matWoodDark);
    inset.position.set(leafCenterX, 0, L.doorThick + 0.004 * S);
    doorOffset.add(inset);

    for (const [si, sy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
      const strap = makeMesh(`door_hinge_strap_${sideTag}_${si}`, doorStrapGeo, matIron);
      strap.position.set(-sx * (L.doorW * 0.23), sy, L.doorThick + 0.006 * S);
      doorOffset.add(strap);
    }

    const pull = makeMesh(`door_pull_ring_${sideTag}`, doorPullGeo, matBrass);
    pull.position.set(-sx * (L.doorW - 0.042 * S), 0.012 * S, L.doorThick + 0.018 * S);
    doorOffset.add(pull);
  }
  doorPanelGeo.dispose();
  doorInsetGeo.dispose();
  doorStrapGeo.dispose();
  doorPullGeo.dispose();

  // 5. Recessed Rear Panel & Forged Iron X-Braces (Back-3/4 Polish)
  const backPanelGeo = makeRecessedPanel(
    L.innerW + 0.016 * S, L.upperH, 0.046 * S, 0.036 * S, 0.020 * S, 0.008 * S, { face: '-z' }
  );
  const backPanel = markNamedPart(makeMesh('rack_back_panel', backPanelGeo, matWoodDark));
  backPanel.position.set(0, L.waistTopY + L.upperH * 0.5, -L.rackD * 0.5 + 0.023 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const rearZ = -L.rackD * 0.5 - 0.002 * S;
  const xSpan = L.innerW * 0.44;
  makeStrutBetween(
    'rear_iron_brace_1',
    [-xSpan, L.waistTopY + 0.05 * S, rearZ],
    [xSpan, L.topDeckY - 0.05 * S, rearZ],
    0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_iron_brace_2',
    [xSpan, L.waistTopY + 0.05 * S, rearZ - 0.010 * S],
    [-xSpan, L.topDeckY - 0.05 * S, rearZ - 0.010 * S],
    0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // 6. Upper Scroll Shelves, Central Divider & Rolled Arena Scrolls
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.innerW + 0.016 * S, L.shelfThick, L.rackD - 0.042 * S, 0.007 * S, 1, 2.6
  ));
  const lipRailGeo = makeRoundedBox(
    L.innerW - 0.008 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.8
  );

  for (let ti = 1; ti < L.shelfTiers; ti++) {
    const sy = L.waistTopY + ti * L.tierH;
    const shelf = markNamedPart(makeMesh(`scroll_shelf_${ti}`, shelfGeo, matWood));
    shelf.position.set(0, sy, 0.022 * S);
    animGroup.add(shelf);

    const lip = makeMesh(`shelf_front_lip_${ti}`, lipRailGeo, matBrass);
    lip.position.set(0, sy + L.shelfThick * 0.5 + 0.006 * S, L.rackD * 0.5 - 0.012 * S);
    animGroup.add(lip);
  }
  const bottomLip = makeMesh('shelf_front_lip_0', lipRailGeo, matBrass);
  bottomLip.position.set(0, L.waistTopY + 0.010 * S, L.rackD * 0.5 - 0.012 * S);
  animGroup.add(bottomLip);

  shelfGeo.dispose();
  lipRailGeo.dispose();

  const divGeo = makeRoundedBox(L.divThick, L.upperH + 0.012 * S, L.rackD - 0.056 * S, 0.006 * S, 1, 2.6);
  const centerDivider = markNamedPart(makeMesh('cubby_center_divider', divGeo, matWoodDark));
  centerDivider.position.set(0, L.waistTopY + L.upperH * 0.5, 0.016 * S);
  animGroup.add(centerDivider);
  divGeo.dispose();

  // Watertight sculpted scroll geometry (parchment roll + tapered wooden end-knobs)
  const scrollSegs = lodSeg(10, 8);
  const halfLen = L.scrollLen * 0.5;
  const rKnob = L.rScroll * 0.42;
  const scrollGeo = makeLatheProfile([
    [0, -halfLen - 0.024 * S],
    [rKnob * 1.15, -halfLen - 0.018 * S],
    [rKnob * 0.72, -halfLen - 0.004 * S],
    [L.rScroll * 0.94, -halfLen],
    [L.rScroll, -halfLen + 0.03 * S],
    [L.rScroll * 0.96, 0],
    [L.rScroll, halfLen - 0.03 * S],
    [L.rScroll * 0.94, halfLen],
    [rKnob * 0.72, halfLen + 0.004 * S],
    [rKnob * 1.15, halfLen + 0.018 * S],
    [0, halfLen + 0.024 * S]
  ], scrollSegs);
  const ribbonGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rScroll + 0.005 * S, -0.018 * S],
    [L.rScroll + 0.007 * S, 0],
    [L.rScroll + 0.005 * S, 0.018 * S],
    [0, 0.018 * S]
  ], scrollSegs);

  const nBotPerBay = Math.min(4, Math.max(2, Math.floor((L.bayW - 0.036 * S) / (L.rScroll * 2.18))));
  const scrollStepX = L.rScroll * 2.12;
  let scrollIdx = 0;

  for (let ti = 0; ti < L.shelfTiers; ti++) {
    const floorY = ti === 0 ? L.waistTopY : (L.waistTopY + ti * L.tierH + L.shelfThick * 0.5);
    for (const baySgn of [-1, 1]) {
      const bayCenterX = baySgn * (L.divThick * 0.5 + L.bayW * 0.5);
      const rowConfigs = [
        { count: nBotPerBay, y: floorY + L.rScroll },
        { count: Math.max(1, nBotPerBay - 1), y: floorY + L.rScroll + L.rScroll * Math.sqrt(3) }
      ];
      for (const row of rowConfigs) {
        const startX = bayCenterX - ((row.count - 1) * scrollStepX) * 0.5;
        for (let ci = 0; ci < row.count; ci++) {
          scrollIdx += 1;
          const sx = startX + ci * scrollStepX;
          const zJitter = (rand() - 0.5) * 0.032 * S;
          const yawJitter = (rand() - 0.5) * 0.05;
          const sz = 0.042 * S + zJitter;

          const sMesh = makeMesh(`arena_scroll_${scrollIdx}`, scrollGeo, matParchment);
          sMesh.rotation.set(Math.PI * 0.5, yawJitter, 0);
          sMesh.position.set(sx, row.y, sz);
          animGroup.add(sMesh);

          const rMat = (scrollIdx % 3 === 0) ? matRibbonAlt : matRibbon;
          const rMesh = makeMesh(`arena_scroll_ribbon_${scrollIdx}`, ribbonGeo, rMat);
          rMesh.rotation.set(Math.PI * 0.5, yawJitter, 0);
          rMesh.position.set(sx, row.y, sz);
          animGroup.add(rMesh);
        }
      }
    }
  }
  scrollGeo.dispose();
  ribbonGeo.dispose();

  // 7. Upper Cornice, Arched Arena Pediment Crest, Plaque Decal & Core Gem
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rackW + 0.056 * S, L.topCorniceH, L.rackD + 0.058 * S, 0.014 * S, 2, L.smooth
  ));
  const topDeck = markNamedPart(makeMesh('rack_top_cornice', topDeckGeo, matWoodDark));
  topDeck.position.set(0, L.topDeckY + L.topCorniceH * 0.5, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const crestY = L.topDeckY + L.topCorniceH;
  const crestHalfW = L.rackW * 0.44;
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-crestHalfW, 0],
    [crestHalfW, 0],
    [crestHalfW * 0.88, L.crownH * 0.42],
    [crestHalfW * 0.48, L.crownH * 0.86],
    [0, L.crownH],
    [-crestHalfW * 0.48, L.crownH * 0.86],
    [-crestHalfW * 0.88, L.crownH * 0.42]
  ], 0.068 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
  const crestMesh = markNamedPart(makeMesh('arena_crest_pediment', crestGeo, matWood));
  crestMesh.position.set(0, crestY - 0.008 * S, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const plaqueW = Math.min(L.rackW * 0.54, 0.52 * S);
  const plaqueH = L.crownH * 0.46;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('arena_header_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, crestY + L.crownH * 0.34, 0.042 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA SCROLLS', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('arena_header_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top Spinning Energy Core Gem inside Crest Medallion
  const medallionGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 8, 16);
  const medallion = makeMesh('crest_medallion_ring', medallionGeo, matBrass);
  medallion.position.set(0, crestY + L.crownH * 0.84, 0.036 * S);
  animGroup.add(medallion);
  medallionGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crestY + L.crownH * 0.84, 0.036 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004, bobHz: 0.8 }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const crestGem = makeMesh('arena_crest_gem', gemGeo, matGlow, false);
  corePivot.add(crestGem);
  gemGeo.dispose();

  // Twin Sculpted Brass Crown Finials
  const finialGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, 0.024 * S], [0.016 * S, 0.042 * S],
    [0.030 * S, 0.072 * S], [0.014 * S, 0.115 * S], [0.006 * S, 0.145 * S], [0, 0.155 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`crown_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.position.set(sx * (L.rackW * 0.5 - L.pillarW * 0.5), crestY - 0.006 * S, 0);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // 8. Hero Asymmetry: Side Hanging Unrolled Arena Roster Scroll (-X side)
  const sideHookX = -L.rackW * 0.5 - 0.028 * S;
  const sideHookY = L.waistTopY + L.upperH * 0.72;
  makeStrutBetween(
    'roster_hook_arm',
    [-L.rackW * 0.5 + 0.015 * S, sideHookY, 0],
    [sideHookX - 0.024 * S, sideHookY, 0],
    0.010 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const rosterW = 0.24 * S;
  const rosterH = 0.34 * S;
  const rosterSheetGeo = makeSubdividedSheet(rosterW, rosterH, 0.008 * S, {
    segX: 6, segY: 8, curveZ: 0.016 * S, centered: false
  });
  const rosterSheet = markNamedPart(makeMesh('side_arena_roster', rosterSheetGeo, matParchment));
  rosterSheet.rotation.y = -Math.PI * 0.5;
  rosterSheet.position.set(sideHookX - 0.010 * S, sideHookY - 0.010 * S, 0);
  animGroup.add(rosterSheet);
  rosterSheetGeo.dispose();

  const dowelGeo = makeLatheProfile([
    [0, -rosterW * 0.58], [0.014 * S, -rosterW * 0.56], [0.011 * S, -rosterW * 0.52],
    [0.011 * S, rosterW * 0.52], [0.014 * S, rosterW * 0.56], [0, rosterW * 0.58]
  ], 8);
  for (const [di, dy] of [[1, sideHookY - 0.006 * S], [2, sideHookY - rosterH - 0.010 * S]]) {
    const dowel = makeMesh(`roster_dowel_${di}`, dowelGeo, matBrass);
    dowel.rotation.x = Math.PI * 0.5;
    dowel.position.set(sideHookX - 0.012 * S, dy, 0);
    animGroup.add(dowel);
  }
  dowelGeo.dispose();

  // 9. Optional Twin Side Lantern Sconces (hasLanternSconces structure knob)
  if (L.hasLanternSconces) {
    const sconceY = L.topDeckY - 0.14 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.048 * S, 0.032 * S], [0.018 * S, 0.064 * S], [0, 0.072 * S]
    ], 6);
    const lanternBaseGeo = makeLatheProfile([
      [0, -0.028 * S], [0.022 * S, -0.022 * S], [0.052 * S, 0], [0, 0]
    ], 6);
    const glassGeo = new THREE.CylinderGeometry(0.044 * S, 0.038 * S, 0.095 * S, 6);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.rackW * 0.5 + 0.088 * S);

      makeStrutBetween(
        `sconce_arm_${sideTag}`,
        [sx * (L.rackW * 0.5 - 0.016 * S), sconceY + 0.065 * S, 0.04 * S],
        [lx, sconceY + 0.065 * S, 0.04 * S],
        0.011 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `sconce_brace_${sideTag}`,
        [sx * (L.rackW * 0.5 - 0.016 * S), sconceY - 0.045 * S, 0.04 * S],
        [lx - sx * 0.018 * S, sconceY + 0.055 * S, 0.04 * S],
        0.008 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );

      const cap = makeMesh(`sconce_cap_${sideTag}`, lanternCapGeo, matBrass);
      cap.position.set(lx, sconceY + 0.016 * S, 0.04 * S);
      animGroup.add(cap);

      const base = makeMesh(`sconce_base_${sideTag}`, lanternBaseGeo, matBrass);
      base.position.set(lx, sconceY - 0.080 * S, 0.04 * S);
      animGroup.add(base);

      const glass = makeMesh(`sconce_glass_${sideTag}`, glassGeo, matGlass, false);
      glass.position.set(lx, sconceY - 0.032 * S, 0.04 * S);
      animGroup.add(glass);

      const flame = makeMesh(`sconce_flame_${sideTag}`, flameGeo, matGlow, false);
      flame.scale.set(0.85, 1.35, 0.85);
      flame.position.set(lx, sconceY - 0.036 * S, 0.04 * S);
      animGroup.add(flame);
    }

    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    glassGeo.dispose();
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cabBotY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, crestY + L.crownH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.waistTopY + 0.004 * S, L.rackD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.waistTopY + 0.004 * S, L.rackD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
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