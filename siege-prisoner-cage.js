// Asset: siege_prisoner_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval timber-and-iron siege prisoner cage with hinged barred gate, interior bench, and toggleable siege rigging/lantern.

export const meta = {
  id: 'siege_prisoner_cage',
  name: 'Siege Prisoner Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'prisoner', 'cage', 'medieval', 'iron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cage floor for placing a prisoner, loot crate, or status VFX',
    top_stack: 'Top center roof cap for crane hook attachment or small stacked props',
    slot_1: 'Exterior side bracket for mounting an extra torch or camp pennant'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_oak',
      options: ['iron_oak', 'bastion_steel', 'scorched_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.68,
      step: 0.06
    },
    hasSiegeRigging: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Iron Oak Siege Cage',
      values: { colorway: 'iron_oak', accentColor: '', cageWidth: 1.36, hasSiegeRigging: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Holding Cell',
      values: { colorway: 'bastion_steel', accentColor: '', cageWidth: 1.10, hasSiegeRigging: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Warlord Siege Stockade',
      values: { colorway: 'scorched_siege', accentColor: '', cageWidth: 1.68, hasSiegeRigging: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Cage',
      values: { colorway: 'iron_oak', accentColor: '#FF9E2C', cageWidth: 1.42, hasSiegeRigging: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bastion Cage',
      values: { colorway: 'bastion_steel', accentColor: '#00E5FF', cageWidth: 1.54, hasSiegeRigging: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'siege_camp_brazier',
    'wooden_dungeon_crate',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeVaultedChestBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_oak', 'bastion_steel', 'scorched_siege'], 'iron_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageWidth = clamp(options.cageWidth, 1.10, 1.68, 1.36);
  const hasSiegeRigging = options.hasSiegeRigging !== undefined ? Boolean(options.hasSiegeRigging) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageWidth, hasSiegeRigging, openAmount, nightMode, scale: scaleVal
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
    iron_oak:       { wood: '#8B5E38', woodDark: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', straw: '#D8B46E', glow: '#FF9E2C' },
    bastion_steel:  { wood: '#6E5643', woodDark: '#47362A', iron: '#4D5766', brass: '#C4CCD6', straw: '#C8AE78', glow: '#00E5FF' },
    scorched_siege: { wood: '#5C3B28', woodDark: '#3A2418', iron: '#2C3138', brass: '#D98E3A', straw: '#B89458', glow: '#FF5A2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cageW = cageWidth * S;
  const cageD = 1.28 * S;
  const skidH = 0.095 * S;
  const skidW = 0.115 * S;
  const skidLen = cageD + 0.36 * S;
  const deckH = 0.11 * S;
  const deckTopY = skidH + deckH;
  const cageH = 1.84 * S;
  const postW = 0.115 * S;
  const headerH = 0.13 * S;
  const roofBaseY = deckTopY + cageH;
  const roofH = 0.14 * S;
  const roofArchH = 0.13 * S;
  const rBar = 0.022 * S;
  const rRivet = 0.013 * S;
  const barClearH = cageH - headerH;
  const doorW = cageW - postW * 2 - 0.04 * S;
  const doorH = barClearH - 0.04 * S;
  const doorHingeX = -doorW * 0.5;
  const doorZ = cageD * 0.5 - 0.032 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, cageW, cageD, skidH, skidW, skidLen, deckH, deckTopY, cageH,
    postW, headerH, roofBaseY, roofH, roofArchH, rBar, rRivet,
    barClearH, doorW, doorH, doorHingeX, doorZ, smoothVal, hasSiegeRigging
  });

  const matWood = makeMat('mat_cage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cage_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cage_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStraw = makeMat('mat_cage_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
    if (matByName.mat_cage_wood_dark) matByName.mat_cage_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
    if (matByName.mat_cage_straw) matByName.mat_cage_straw.color.set(p.straw);
    if (matByName.mat_cage_glow) {
      matByName.mat_cage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cage_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_cage_glow, gHex, 1.65);
    }
  });

  // 1. Sledge Skids & Heavy Planked Floor Deck
  const halfSkid = L.skidLen * 0.5;
  const skidPts = [
    [-halfSkid + 0.08 * S, 0],
    [halfSkid - 0.08 * S, 0],
    [halfSkid, L.skidH * 0.55],
    [halfSkid - 0.03 * S, L.skidH + 0.012 * S],
    [-halfSkid + 0.03 * S, L.skidH + 0.012 * S],
    [-halfSkid, L.skidH * 0.55]
  ];
  const skidGeo = makeBeveledExtrude(skidPts, L.skidW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const skidShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, 0.048 * S, 0.14 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.cageW * 0.5 - L.skidW * 0.72);
    const skid = markNamedPart(makeMesh(`cage_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(skidX, 0, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`skid_iron_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, skidShoeGeo, matIron);
      shoe.position.set(skidX, L.skidH * 0.62, sz * (halfSkid - 0.11 * S));
      animGroup.add(shoe);
    }
  }
  skidGeo.dispose();
  skidShoeGeo.dispose();

  const deckGeo = makeRoundedBox(L.cageW + 0.04 * S, L.deckH, L.cageD + 0.04 * S, 0.016 * S, 2, L.smoothVal);
  const deckMesh = markNamedPart(makeMesh('cage_floor_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.skidH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ironCurbFbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.068 * S, L.deckH * 0.58, 0.026 * S, 0.006 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const curb = makeMesh(`deck_curb_${sz > 0 ? 'f' : 'b'}`, ironCurbFbGeo, matIron);
    curb.position.set(0, L.skidH + L.deckH * 0.52, sz * (L.cageD * 0.5 + 0.022 * S));
    animGroup.add(curb);
  }
  ironCurbFbGeo.dispose();

  const ironCurbLrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.deckH * 0.58, L.cageD + 0.018 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const curb = makeMesh(`deck_curb_${sx > 0 ? 'l' : 'r'}`, ironCurbLrGeo, matIron);
    curb.position.set(sx * (L.cageW * 0.5 + 0.022 * S), L.skidH + L.deckH * 0.52, 0);
    animGroup.add(curb);
  }
  ironCurbLrGeo.dispose();

  // 2. Corner Timber Posts, Iron Corner Brackets & Upper Header Frame
  const postGeo = makeRoundedBox(L.postW, L.cageH + 0.02 * S, L.postW, 0.016 * S, 2, L.smoothVal, 0.96);
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.13 * S, L.postW + 0.024 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.cageW * 0.5 - L.postW * 0.5);
      const pz = sz * (L.cageD * 0.5 - L.postW * 0.5);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const post = markNamedPart(makeMesh(`cage_post_${tag}`, postGeo, matWood));
      post.position.set(px, L.deckTopY + L.cageH * 0.5 - 0.008 * S, pz);
      animGroup.add(post);

      const botCollar = makeMesh(`post_collar_bot_${tag}`, postCollarGeo, matIron);
      botCollar.position.set(px, L.deckTopY + 0.055 * S, pz);
      animGroup.add(botCollar);

      const topCollar = makeMesh(`post_collar_top_${tag}`, postCollarGeo, matIron);
      topCollar.position.set(px, L.roofBaseY - L.headerH * 0.5, pz);
      animGroup.add(topCollar);

      const rBot = makeMesh(`post_rivet_bot_${tag}`, rivetGeo, matBrass);
      rBot.position.set(px + sx * (L.postW * 0.5 + 0.012 * S), L.deckTopY + 0.055 * S, pz + sz * 0.018 * S);
      animGroup.add(rBot);

      const rTop = makeMesh(`post_rivet_top_${tag}`, rivetGeo, matBrass);
      rTop.position.set(px, L.roofBaseY - L.headerH * 0.5, pz + sz * (L.postW * 0.5 + 0.012 * S));
      animGroup.add(rTop);
    }
  }
  postGeo.dispose();
  postCollarGeo.dispose();

  const headerY = L.roofBaseY - L.headerH * 0.5;
  const headerFbGeo = makeRoundedBox(L.cageW - L.postW * 2 + 0.03 * S, L.headerH, L.postW * 0.88, 0.012 * S, 2, L.smoothVal);
  const frontHeader = markNamedPart(makeMesh('cage_header_front', headerFbGeo, matWoodDark));
  frontHeader.position.set(0, headerY, L.cageD * 0.5 - L.postW * 0.5);
  animGroup.add(frontHeader);

  const backHeader = makeMesh('cage_header_back', headerFbGeo, matWoodDark);
  backHeader.position.set(0, headerY, -L.cageD * 0.5 + L.postW * 0.5);
  animGroup.add(backHeader);
  headerFbGeo.dispose();

  const headerLrGeo = makeRoundedBox(L.postW * 0.88, L.headerH, L.cageD - L.postW * 2 + 0.03 * S, 0.012 * S, 2, L.smoothVal);
  for (const sx of [-1, 1]) {
    const hSide = makeMesh(`cage_header_${sx > 0 ? 'l' : 'r'}`, headerLrGeo, matWoodDark);
    hSide.position.set(sx * (L.cageW * 0.5 - L.postW * 0.5), headerY, 0);
    animGroup.add(hSide);
  }
  headerLrGeo.dispose();

  // Front Heraldic Siege Number Placard via mountSurfaceDecal
  const matPlacardDecal = makeCanvasDecal('mat_cage_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C070';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL IV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });
  mountSurfaceDecal('cage_header_placard', frontHeader, matPlacardDecal, [0.34 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Vertical Forged Iron Cage Bars (Sides + Back) & Mid Tie-Bands
  const barLen = L.barClearH + 0.04 * S;
  const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar * 1.06, barLen, 10);
  const barMidY = L.deckTopY + L.barClearH * 0.5;
  const sideBarCount = 5;
  const sideSpan = L.cageD - L.postW * 2 - 0.10 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.cageW * 0.5 - L.postW * 0.5);
    for (let i = 0; i < sideBarCount; i++) {
      const t = sideBarCount === 1 ? 0 : (i / (sideBarCount - 1)) - 0.5;
      const bar = makeMesh(`cage_bar_${tag}_${i + 1}`, barGeo, matIron);
      bar.position.set(wallX, barMidY, t * sideSpan);
      animGroup.add(bar);
    }
    const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.068 * S, L.cageD - L.postW * 1.6, 0.008 * S, 1, 2.8));
    const sideBand = makeMesh(`cage_tieband_${tag}`, sideBandGeo, matIron);
    sideBand.position.set(wallX + sx * (L.rBar + 0.012 * S), L.deckTopY + L.barClearH * 0.48, 0);
    animGroup.add(sideBand);
    sideBandGeo.dispose();
  }

  const backBarCount = Math.max(4, Math.round(cageWidth * 4));
  const backSpan = L.cageW - L.postW * 2 - 0.10 * S;
  const backZ = -L.cageD * 0.5 + L.postW * 0.5;
  for (let i = 0; i < backBarCount; i++) {
    const t = backBarCount === 1 ? 0 : (i / (backBarCount - 1)) - 0.5;
    const bar = makeMesh(`cage_bar_back_${i + 1}`, barGeo, matIron);
    bar.position.set(t * backSpan, barMidY, backZ);
    animGroup.add(bar);
  }
  barGeo.dispose();

  // Back-3/4 Polish: Exterior Iron Tie-Band, X-Bracing Struts & Reinforced Plate
  const backBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - L.postW * 1.6, 0.072 * S, 0.030 * S, 0.008 * S, 1, 2.8));
  const backBand = makeMesh('cage_tieband_back', backBandGeo, matIron);
  backBand.position.set(0, L.deckTopY + L.barClearH * 0.48, backZ - (L.rBar + 0.012 * S));
  animGroup.add(backBand);
  backBandGeo.dispose();

  const braceZ = backZ - (L.rBar + 0.034 * S);
  const bxSpan = L.cageW * 0.5 - L.postW * 0.6;
  const byBot = L.deckTopY + 0.14 * S;
  const byTop = L.roofBaseY - L.headerH - 0.10 * S;
  makeStrutBetween('cage_back_brace_a', [-bxSpan, byBot, braceZ], [bxSpan, byTop, braceZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('cage_back_brace_b', [bxSpan, byBot, braceZ - 0.014 * S], [-bxSpan, byTop, braceZ - 0.014 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

  const backShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.024 * S, 0.010 * S, 1, 2.8));
  const backShield = makeMesh('cage_back_boss_plate', backShieldGeo, matBrass);
  backShield.position.set(0, (byBot + byTop) * 0.5, braceZ - 0.018 * S);
  backShield.rotation.z = Math.PI * 0.25;
  animGroup.add(backShield);
  backShieldGeo.dispose();

  // 4. Vaulted Timber-Iron Roof Cap & Top Hoist Ring (Top-Down Polish)
  const roofGeo = makeVaultedChestBox(L.cageW + 0.06 * S, L.cageW * 0.86, L.roofH, L.cageD + 0.06 * S, L.cageD * 0.86, L.roofArchH);
  const roofMesh = markNamedPart(makeMesh('cage_roof_cap', roofGeo, matWoodDark));
  roofMesh.position.set(0, L.roofBaseY + L.roofH * 0.5 - 0.01 * S, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const roofStrapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.085 * S, 0.075 * S, L.roofH + 0.018 * S, L.cageD + 0.085 * S, L.cageD * 0.86 + 0.024 * S, L.roofArchH + 0.016 * S));
  for (const [bIdx, bx] of [[1, -L.cageW * 0.28], [2, L.cageW * 0.28]]) {
    const strap = makeMesh(`cage_roof_strap_${bIdx}`, roofStrapGeo, matIron);
    strap.position.set(bx, L.roofBaseY + L.roofH * 0.5 - 0.01 * S, 0);
    animGroup.add(strap);
  }
  roofStrapGeo.dispose();

  const hoistBaseY = L.roofBaseY + L.roofH + L.roofArchH - 0.015 * S;
  const hoistCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.055 * S, 0.22 * S, 0.012 * S, 1, 2.8));
  const hoistCollar = markNamedPart(makeMesh('cage_hoist_collar', hoistCollarGeo, matIron));
  hoistCollar.position.set(0, hoistBaseY, 0);
  animGroup.add(hoistCollar);
  hoistCollarGeo.dispose();

  const hoistLug = makeMesh('cage_hoist_lug', new THREE.CylinderGeometry(0.036 * S, 0.044 * S, 0.075 * S, 10), matBrass);
  hoistLug.position.set(0, hoistBaseY + 0.055 * S, 0);
  animGroup.add(hoistLug);

  const hoistRing = markNamedPart(makeMesh('cage_hoist_ring', new THREE.TorusGeometry(0.095 * S, 0.022 * S, 10, 18), matIron));
  hoistRing.position.set(0, hoistBaseY + 0.145 * S, 0);
  animGroup.add(hoistRing);

  // 5. Hinged Front Barred Gate (`door_l_pivot` -> `door_open_offset`)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.deckTopY + 0.02 * S, L.doorZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const railThick = 0.044 * S;
  const railDepth = 0.048 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.doorH, railDepth, 0.008 * S, 1, 2.8));
  const stileL = markNamedPart(makeMesh('gate_stile_hinge', stileGeo, matIron));
  stileL.position.set(railThick * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileL);

  const stileR = makeMesh('gate_stile_latch', stileGeo, matIron);
  stileR.position.set(L.doorW - railThick * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const railSpanW = L.doorW - railThick * 2 + 0.016 * S;
  const horizRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.062 * S, railDepth - 0.008 * S, 0.008 * S, 1, 2.8));
  for (const [rName, ry] of [['top', L.doorH - 0.032 * S], ['mid', L.doorH * 0.48], ['bot', 0.032 * S]]) {
    const rail = makeMesh(`gate_rail_${rName}`, horizRailGeo, matIron);
    rail.position.set(L.doorW * 0.5, ry, 0);
    doorOffset.add(rail);
  }
  horizRailGeo.dispose();

  const gateBarCount = Math.max(3, Math.round(cageWidth * 3));
  const gateBarGeo = new THREE.CylinderGeometry(L.rBar * 0.92, L.rBar * 0.96, L.doorH - 0.04 * S, 10);
  for (let i = 0; i < gateBarCount; i++) {
    const frac = (i + 1) / (gateBarCount + 1);
    const gBar = makeMesh(`gate_bar_${i + 1}`, gateBarGeo, matIron);
    gBar.position.set(railThick + frac * (L.doorW - railThick * 2), L.doorH * 0.5, 0);
    doorOffset.add(gBar);
  }
  gateBarGeo.dispose();

  // Hinge Knuckles on -X Jamb
  const knuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.11 * S, 10);
  for (const [hIdx, hy] of [[1, L.doorH * 0.22], [2, L.doorH * 0.78]]) {
    const knuckle = makeMesh(`gate_hinge_knuckle_${hIdx}`, knuckleGeo, matBrass);
    knuckle.position.set(0, hy, 0.012 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // High-Contrast Padlock & Rune Affordance on +X Latch Side
  const lockX = L.doorW - 0.045 * S;
  const lockY = L.doorH * 0.48;
  const lockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058 * S, 0.055 * S], [0.058 * S, 0.055 * S], [0.052 * S, -0.068 * S], [0, -0.090 * S], [-0.052 * S, -0.068 * S]],
    0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockBody = markNamedPart(makeMesh('gate_padlock_body', lockBodyGeo, matBrass));
  lockBody.position.set(lockX, lockY - 0.05 * S, 0.036 * S);
  doorOffset.add(lockBody);
  lockBodyGeo.dispose();

  const shackle = makeMesh('gate_padlock_shackle', new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 14, Math.PI), matIron);
  shackle.position.set(lockX, lockY + 0.004 * S, 0.036 * S);
  doorOffset.add(shackle);

  const lockGem = makeMesh('gate_padlock_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  lockGem.position.set(lockX, lockY - 0.046 * S, 0.064 * S);
  doorOffset.add(lockGem);

  // 6. Interior Prisoner Bench, Straw Pallet & Wall Shackle Chain
  const benchW = L.cageW - L.postW * 2 - 0.16 * S;
  const benchD = 0.30 * S;
  const benchH = 0.42 * S;
  const benchZ = -L.cageD * 0.5 + L.postW + benchD * 0.5 + 0.03 * S;
  const benchPlankGeo = makeRoundedBox(benchW, 0.052 * S, benchD, 0.010 * S, 2, L.smoothVal);
  const benchPlank = markNamedPart(makeMesh('cage_interior_bench', benchPlankGeo, matWood));
  benchPlank.position.set(0, L.deckTopY + benchH, benchZ);
  benchPlank.rotation.z = (rand() - 0.5) * 0.025;
  animGroup.add(benchPlank);
  benchPlankGeo.dispose();

  const benchLegGeo = makeRoundedBox(0.068 * S, benchH, benchD * 0.82, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const leg = makeMesh(`bench_leg_${sx > 0 ? 'l' : 'r'}`, benchLegGeo, matWoodDark);
    leg.position.set(sx * (benchW * 0.38), L.deckTopY + benchH * 0.5 - 0.008 * S, benchZ);
    animGroup.add(leg);
  }
  benchLegGeo.dispose();

  const strawGeo = makeSmoothBlob(0.26 * S, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.35, scaleY: 0.24, scaleZ: 1.05, seed: 19
  });
  const strawPallet = markNamedPart(makeMesh('cage_straw_pallet', strawGeo, matStraw));
  strawPallet.position.set(-L.cageW * 0.16, L.deckTopY + 0.042 * S, 0.10 * S);
  strawPallet.rotation.y = 0.35;
  animGroup.add(strawPallet);
  strawGeo.dispose();

  const shackleRing = makeMesh('cage_wall_shackle_ring', new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 14), matIron);
  shackleRing.rotation.y = Math.PI * 0.5;
  shackleRing.position.set(L.cageW * 0.5 - L.postW - 0.02 * S, L.deckTopY + 0.92 * S, -0.05 * S);
  animGroup.add(shackleRing);

  const cuff = makeMesh('cage_shackle_cuff', new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 14), matIron);
  cuff.position.set(L.cageW * 0.5 - L.postW - 0.03 * S, L.deckTopY + 0.62 * S, -0.05 * S);
  cuff.rotation.x = 0.25;
  animGroup.add(cuff);
  makeStrutBetween('cage_shackle_chain', [L.cageW * 0.5 - L.postW - 0.02 * S, L.deckTopY + 0.89 * S, -0.05 * S], [L.cageW * 0.5 - L.postW - 0.03 * S, L.deckTopY + 0.66 * S, -0.05 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });

  // 7. Toggleable Siege Rigging: Side Gallows Lantern, Carrying Poles & Roof Crown Spikes
  if (hasSiegeRigging) {
    // Hero Asymmetry: Left (+X) Upper Gallows Bracket + Hanging Iron Lantern
    const postX = L.cageW * 0.5 - L.postW * 0.5;
    const armZ = L.cageD * 0.5 - L.postW * 0.5;
    const armY = L.roofBaseY - L.headerH * 0.55;
    const lanternX = postX + 0.34 * S;
    makeStrutBetween('lantern_arm_top', [postX, armY, armZ], [lanternX + 0.03 * S, armY, armZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_arm_brace', [postX, armY - 0.28 * S, armZ], [lanternX - 0.06 * S, armY, armZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.022 * S });
    makeStrutBetween('lantern_chain', [lanternX, armY, armZ], [lanternX, armY - 0.14 * S, armZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.014 * S });

    const lanY = armY - 0.26 * S;
    const lanCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.115 * S, 0.085 * S, 6)));
    const lanCap = markNamedPart(makeMesh('siege_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanternX, lanY + 0.11 * S, armZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.095 * S, 0.075 * S, 0.045 * S, 6)));
    const lanBase = makeMesh('siege_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lanternX, lanY - 0.105 * S, armZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlass = makeMesh('siege_lantern_glass', new THREE.CylinderGeometry(0.082 * S, 0.070 * S, 0.16 * S, 6), matGlass, false);
    lanGlass.position.set(lanternX, lanY, armZ);
    animGroup.add(lanGlass);

    const lanFlame = markNamedPart(makeMesh('siege_lantern_flame', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))), matGlow, false));
    lanFlame.scale.set(0.85, 1.45, 0.85);
    lanFlame.position.set(lanternX, lanY - 0.005 * S, armZ);
    animGroup.add(lanFlame);

    // Side Siege Transport Carrying Poles + Iron Loop Brackets
    const poleLen = L.cageD + 0.96 * S;
    const poleGeo = new THREE.CylinderGeometry(0.034 * S, 0.036 * S, poleLen, 10);
    const loopGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 14);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const poleX = sx * (L.cageW * 0.5 + 0.055 * S);
      const poleY = L.deckTopY + 0.24 * S;
      const pole = markNamedPart(makeMesh(`siege_carry_pole_${tag}`, poleGeo, matWoodDark));
      pole.rotation.x = Math.PI * 0.5;
      pole.position.set(poleX, poleY, 0);
      animGroup.add(pole);

      for (const sz of [-1, 1]) {
        const loop = makeMesh(`pole_bracket_${tag}_${sz > 0 ? 'f' : 'b'}`, loopGeo, matIron);
        loop.position.set(poleX, poleY, sz * (L.cageD * 0.5 - L.postW * 0.5));
        animGroup.add(loop);
      }
    }
    poleGeo.dispose();
    loopGeo.dispose();

    // Forged Iron Roof Eave Spikes (4 corners)
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.036 * S, 0.16 * S, 4)));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sp = makeMesh(`roof_corner_spike_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spikeGeo, matIron);
        sp.position.set(sx * (L.cageW * 0.5 - 0.02 * S), L.roofBaseY + L.roofH + 0.05 * S, sz * (L.cageD * 0.5 - 0.02 * S));
        sp.rotation.set(sz * 0.18, Math.PI * 0.25, -sx * 0.18);
        animGroup.add(sp);
      }
    }
    spikeGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hoistBaseY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cageW * 0.5 + 0.02 * S, L.deckTopY + L.cageH * 0.68, -0.18 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([deckMesh, roofMesh, frontHeader, backHeader], {
    name: 'col_cage_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_cage_gate',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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