// Asset: dungeon_potion_shelf | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Apothecary dungeon potion shelf with recessed twin-door cabinet, modular shelves, sculpted glass flasks, and hanging lantern.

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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'potion', 'shelf', 'alchemy', 'apothecary', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower recessed apothecary cabinet for reserve flasks or grimoires',
    top_stack: 'Top center of crown cornice for stacking cauldrons, skulls, or candles',
    slot_1: 'Counter ledge center for hero potion bottle or mortar',
    slot_2: 'First upper shelf center for featured elixir',
    slot_3: 'Second upper shelf center for featured elixir'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'crypt_iron', 'alchemist_gilded']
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
      min: 0.88,
      max: 1.48,
      step: 0.06
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPotionStock: {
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
      label: 'Apothecary Oak Shelf',
      values: { colorway: 'aged_oak', accentColor: '', shelfWidth: 1.16, shelfTiers: 3, hasPotionStock: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Empty Crypt Rack',
      values: { colorway: 'crypt_iron', accentColor: '', shelfWidth: 0.88, shelfTiers: 2, hasPotionStock: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Apothecary',
      values: { colorway: 'alchemist_gilded', accentColor: '', shelfWidth: 1.48, shelfTiers: 4, hasPotionStock: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Luminous Arcane Archive',
      values: { colorway: 'crypt_iron', accentColor: '#00E5FF', shelfWidth: 1.22, shelfTiers: 3, hasPotionStock: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Empty Gilded Hutch',
      values: { colorway: 'alchemist_gilded', accentColor: '#FF9E2C', shelfWidth: 1.34, shelfTiers: 4, hasPotionStock: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'alchemist_brewing_table',
    'ruby_health_potion',
    'dungeon_hanging_lantern',
    'leather_spellbook_stack'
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
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'crypt_iron', 'alchemist_gilded'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelfWidth = clamp(options.shelfWidth, 0.88, 1.48, 1.16);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const hasPotionStock = options.hasPotionStock !== undefined ? Boolean(options.hasPotionStock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, shelfWidth, shelfTiers, hasPotionStock, openAmount, nightMode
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
    aged_oak: {
      wood: '#8B5A34', woodDark: '#5E3A1E', iron: '#3A414A', brass: '#D4A24C',
      leather: '#6A2E35', cork: '#C49A6C', glass: '#AEE4F8',
      ruby: '#FF3B6B', mana: '#00E5FF', elixir: '#4CE062', lantern: '#FF9E2C'
    },
    crypt_iron: {
      wood: '#56473E', woodDark: '#39302B', iron: '#2C323B', brass: '#9AA6B5',
      leather: '#3E2F4A', cork: '#A68663', glass: '#9AD4F5',
      ruby: '#E84393', mana: '#00E5FF', elixir: '#8E44AD', lantern: '#00E5FF'
    },
    alchemist_gilded: {
      wood: '#6E3F24', woodDark: '#472615', iron: '#3E332B', brass: '#E6B84C',
      leather: '#8C2D3B', cork: '#CCA272', glass: '#BCEBFF',
      ruby: '#FF4757', mana: '#2ED5FF', elixir: '#FFA502', lantern: '#FFB830'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const manaHex = resolveHex(accentColor, pal.mana);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = 1.0;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const footH = 0.068;
  const cabW = shelfWidth;
  const cabH = 0.54;
  const cabD = 0.44;
  const cabWall = 0.044;
  const ledgeH = 0.046;
  const ledgeW = cabW + 0.056;
  const ledgeD = cabD + 0.042;
  const ledgeY = footH + cabH + ledgeH * 0.5;
  const ledgeTopY = footH + cabH + ledgeH;
  const sideW = 0.054;
  const hutchW = cabW - 0.024;
  const hutchD = cabD - 0.052;
  const hutchBackD = 0.026;
  const tierH = 0.33;
  const plankH = 0.030;
  const hutchH = shelfTiers * tierH + 0.045;
  const crownH = 0.082;
  const crownTopY = ledgeTopY + hutchH + crownH;
  const doorGap = 0.010;
  const cabInnerW = cabW - cabWall * 2;
  const cabInnerH = cabH - cabWall * 2;
  const doorW = cabInnerW * 0.5 - doorGap * 0.75;
  const doorH = cabInnerH - 0.012;
  const doorThick = 0.032;
  const doorMidY = footH + cabH * 0.5;
  const doorHingeZ = cabD * 0.5 - 0.008;

  const L = strictLayout({
    S, smooth, footH, cabW, cabH, cabD, cabWall,
    ledgeH, ledgeW, ledgeD, ledgeY, ledgeTopY,
    sideW, hutchW, hutchD, hutchBackD, tierH, plankH, hutchH,
    crownH, crownTopY, doorGap, cabInnerW, cabInnerH,
    doorW, doorH, doorThick, doorMidY, doorHingeZ,
    shelfTiers
  });

  const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_shelf_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_book_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matParchment = makeMat('mat_scroll_parchment', 'cloth_accent', {
    color: '#EAD8B4', roughness: 0.84, metalness: 0.01
  });
  const matCork = makeMat('mat_potion_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matRuby = makeMat('mat_potion_ruby', 'emissive_core', {
    color: pal.ruby, roughness: 0.14, metalness: 0.12,
    emissive: pal.ruby, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.ruby, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ruby, nightEmissiveIntensity: 1.25
  });
  const matMana = makeMat('mat_potion_mana', 'emissive_core', {
    color: manaHex, roughness: 0.14, metalness: 0.12,
    emissive: manaHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: manaHex, dayEmissiveIntensity: 0.24,
    nightEmissive: manaHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matElixir = makeMat('mat_potion_elixir', 'emissive_core', {
    color: pal.elixir, roughness: 0.14, metalness: 0.12,
    emissive: pal.elixir, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: pal.elixir, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.elixir, nightEmissiveIntensity: 1.15
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: lanternHex, roughness: 0.12, metalness: 0.10,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.32,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const mHex = rHex(applied.accentColor, p.mana);
    const lHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
    if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
    if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
    if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.leather);
    if (matByName.mat_potion_cork) matByName.mat_potion_cork.color.set(p.cork);
    if (matByName.mat_potion_glass) matByName.mat_potion_glass.color.set(p.glass);
    if (matByName.mat_potion_ruby) {
      matByName.mat_potion_ruby.color.set(p.ruby);
      setDayEmissive(matByName.mat_potion_ruby, p.ruby, 0.22);
      setNightEmissive(matByName.mat_potion_ruby, p.ruby, 1.25);
    }
    if (matByName.mat_potion_mana) {
      matByName.mat_potion_mana.color.set(mHex);
      setDayEmissive(matByName.mat_potion_mana, mHex, 0.24);
      setNightEmissive(matByName.mat_potion_mana, mHex, 1.35);
    }
    if (matByName.mat_potion_elixir) {
      matByName.mat_potion_elixir.color.set(p.elixir);
      setDayEmissive(matByName.mat_potion_elixir, p.elixir, 0.20);
      setNightEmissive(matByName.mat_potion_elixir, p.elixir, 1.15);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_glow, lHex, 0.32);
      setNightEmissive(matByName.mat_lantern_glow, lHex, 1.45);
    }
  });

  // 1. Lower Recessed Apothecary Cabinet & Iron Feet
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.cabWall, L.cabD * 0.78, 0.012, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, L.footH + 0.012, 0.092, 0.014, 2, L.smooth, 0.88));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.cabH - 0.02, 0.036, 0.008, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cabinet_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.cabW * 0.5 - 0.062), L.footH * 0.5, sz * (L.cabD * 0.5 - 0.062));
      animGroup.add(foot);

      const strap = makeMesh(`cabinet_corner_${tag}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.cabW * 0.5 - 0.008), L.footH + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.008));
      animGroup.add(strap);

      const rivet = makeMesh(`cabinet_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.cabW * 0.5 + 0.004), L.footH + L.cabH * 0.82, sz * (L.cabD * 0.5 + 0.004));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerStrapGeo.dispose();

  // Mid Counter Ledge
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.012, 2, L.smooth));
  const ledgeMesh = markNamedPart(makeMesh('counter_ledge', ledgeGeo, matWoodDark));
  ledgeMesh.position.set(0, L.ledgeY, 0.008);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  // 2. Hinged Twin Cabinet Doors (Zeroed Rest Pose + Offset Sink)
  const doorPanelGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.034, 0.012, 0.006, { upAxis: '+z' });
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.44, 0.028, 0.010, 0.004, 1, 2.5));
  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.068, 0.012, 0.005, 1, 2.5));
  const pullRingGeo = new THREE.TorusGeometry(0.022, 0.0055, 8, 12);

  const buildDoor = (side) => {
    const isLeftViewer = side === 'l';
    const pivotName = isLeftViewer ? 'door_l_pivot' : 'door_r_pivot';
    const hingeX = isLeftViewer ? -L.cabInnerW * 0.5 + 0.004 : L.cabInnerW * 0.5 - 0.004;
    const dirX = isLeftViewer ? 1 : -1;
    const maxAngle = 1.48;
    const previewRotY = isLeftViewer ? -openAmount * maxAngle : openAmount * maxAngle;

    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.doorMidY, L.doorHingeZ], {
      role: 'cabinet_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isLeftViewer ? { y: [-105, 0] } : { y: [0, 105] },
      defaultOpenRatio: openAmount
    }));
    const offset = makeOffsetGroup(pivot, `${side}_door_open_offset`, { rot: [0, previewRotY, 0] });

    const panel = makeMesh(`cabinet_door_${side}`, doorPanelGeo, matWoodDark);
    panel.position.set(dirX * (L.doorW * 0.5 + 0.002), 0, L.doorThick * 0.5);
    offset.add(panel);

    for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
      const hStrap = makeMesh(`door_${side}_hinge_${hi}`, hingeStrapGeo, matIron);
      hStrap.position.set(dirX * (L.doorW * 0.24), hy, L.doorThick + 0.004);
      offset.add(hStrap);

      const hRivet = makeMesh(`door_${side}_rivet_${hi}`, rivetGeo, matBrass);
      hRivet.position.set(dirX * (L.doorW * 0.38), hy, L.doorThick + 0.009);
      offset.add(hRivet);
    }

    const plate = makeMesh(`door_${side}_pull_plate`, pullPlateGeo, matBrass);
    plate.position.set(dirX * (L.doorW - 0.044), 0.015, L.doorThick + 0.005);
    offset.add(plate);

    const ring = makeMesh(`door_${side}_pull_ring`, pullRingGeo, matBrass);
    ring.position.set(dirX * (L.doorW - 0.044), -0.006, L.doorThick + 0.016);
    offset.add(ring);
  };
  buildDoor('l');
  buildDoor('r');
  doorPanelGeo.dispose();
  hingeStrapGeo.dispose();
  pullPlateGeo.dispose();
  pullRingGeo.dispose();

  // Interior Reserve Shelf Contents (visible when doors open)
  const cabFloorY = L.footH + L.cabWall;
  const bookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.042, 0.22, 0.006, 1, 2.5));
  const bookSpineGeo = makeRoundedBox(0.024, 0.044, 0.224, 0.005, 1, 2.5);
  for (let bi = 0; bi < 2; bi++) {
    const bx = -L.cabInnerW * 0.24 + bi * 0.012;
    const by = cabFloorY + 0.021 + bi * 0.043;
    const book = makeMesh(`cabinet_grimoire_${bi + 1}`, bookGeo, matLeather);
    book.position.set(bx, by, -0.02);
    book.rotation.y = (bi === 0 ? 0.08 : -0.12);
    animGroup.add(book);
  }
  bookGeo.dispose();
  bookSpineGeo.dispose();

  // 3. Upper Open Shelving Hutch (Sides, Back Panel, Rear Braces, Shelves, Crown)
  const sideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideW, L.hutchH, L.hutchD, 0.010, 2, L.smooth));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.042, 0.032, 0.006, 1, 2.5));
  const sideZ = -0.014;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideMesh = markNamedPart(makeMesh(`hutch_side_${tag}`, sideGeo, matWood));
    sideMesh.position.set(sx * (L.hutchW * 0.5 - L.sideW * 0.5), L.ledgeTopY + L.hutchH * 0.5 - 0.004, sideZ);
    animGroup.add(sideMesh);

    const bBot = makeMesh(`hutch_bracket_${tag}_bot`, bracketGeo, matIron);
    bBot.position.set(sx * (L.hutchW * 0.5 + 0.004), L.ledgeTopY + 0.026, sideZ + L.hutchD * 0.36);
    animGroup.add(bBot);

    const bTop = makeMesh(`hutch_bracket_${tag}_top`, bracketGeo, matIron);
    bTop.position.set(sx * (L.hutchW * 0.5 + 0.004), L.ledgeTopY + L.hutchH - 0.028, sideZ + L.hutchD * 0.36);
    animGroup.add(bTop);
  }
  sideGeo.dispose();
  bracketGeo.dispose();

  // Back Panel & Rear Cross-Braces (Back-3/4 Polish)
  const innerSpanW = L.hutchW - L.sideW * 2 + 0.012;
  const backZ = sideZ - L.hutchD * 0.5 + L.hutchBackD * 0.5;
  const backGeo = makeRoundedBox(innerSpanW, L.hutchH - 0.012, L.hutchBackD, 0.006, 1, 2.5);
  const backMesh = markNamedPart(makeMesh('hutch_back_panel', backGeo, matWoodDark));
  backMesh.position.set(0, L.ledgeTopY + L.hutchH * 0.5, backZ);
  animGroup.add(backMesh);
  backGeo.dispose();

  const rearBraceZ = backZ - L.hutchBackD * 0.5 - 0.008;
  const braceX = L.hutchW * 0.5 - L.sideW * 0.65;
  const braceYBot = L.ledgeTopY + 0.08;
  const braceYTop = L.ledgeTopY + L.hutchH - 0.08;
  animGroup.add(makeStrutBetween('hutch_rear_brace_1', [-braceX, braceYBot, rearBraceZ], [braceX, braceYTop, rearBraceZ], 0.012, matIron, { embed: 0.012, radialSeg: 8 }));
  animGroup.add(makeStrutBetween('hutch_rear_brace_2', [braceX, braceYBot, rearBraceZ], [-braceX, braceYTop, rearBraceZ], 0.012, matIron, { embed: 0.012, radialSeg: 8 }));

  // Horizontal Shelf Planks + Front Guard Rails
  const shelfD = L.hutchD - L.hutchBackD - 0.014;
  const shelfZ = sideZ + L.hutchBackD * 0.5;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.plankH, shelfD, 0.007, 1, L.smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW - 0.016, 0.016, 0.014, 0.004, 1, 2.4));
  const shelfTopYs = [L.ledgeTopY];

  for (let ti = 1; ti < L.shelfTiers; ti++) {
    const sy = L.ledgeTopY + ti * L.tierH;
    const plank = markNamedPart(makeMesh(`shelf_plank_${ti}`, plankGeo, matWood));
    plank.position.set(0, sy - L.plankH * 0.5, shelfZ);
    animGroup.add(plank);

    const rail = makeMesh(`shelf_guard_rail_${ti}`, railGeo, matBrass);
    rail.position.set(0, sy + 0.010, shelfZ + shelfD * 0.5 - 0.014);
    animGroup.add(rail);

    shelfTopYs.push(sy);
  }
  plankGeo.dispose();
  railGeo.dispose();

  // Crown Cornice & Gothic Crest Pediment
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW + 0.012, L.crownH, L.hutchD + 0.056, 0.014, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('hutch_crown_cornice', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.ledgeTopY + L.hutchH + L.crownH * 0.5 - 0.006, sideZ + 0.012);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crestW = Math.min(L.hutchW * 0.44, 0.46);
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-crestW * 0.5, 0],
      [crestW * 0.5, 0],
      [crestW * 0.36, 0.095],
      [0, 0.145],
      [-crestW * 0.36, 0.095]
    ],
    0.044, 0.008, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
  ));
  const crestMesh = markNamedPart(makeMesh('hutch_gothic_crest', crestGeo, matWood));
  crestMesh.position.set(0, L.crownTopY - 0.010, sideZ + L.hutchD * 0.5 - 0.006);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const crestTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(crestW * 0.68, 0.022, 0.018, 0.005, 1, 2.4));
  const crestTrim = makeMesh('hutch_crest_trim', crestTrimGeo, matBrass);
  crestTrim.position.set(0, L.crownTopY + 0.036, sideZ + L.hutchD * 0.5 + 0.020);
  animGroup.add(crestTrim);
  crestTrimGeo.dispose();

  // Apothecary Plaque Decal on Crown Fascia
  const matPlaqueDecal = makeCanvasDecal('mat_apothecary_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APOTHECARY', w * 0.5, h * 0.52, w - 44);
  }, { width: 384, height: 96, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('crown_apothecary_plaque', crownMesh, matPlaqueDecal, [Math.min(L.hutchW * 0.42, 0.44), 0.056], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Asymmetric Side Hanging Lantern (Hero Asymmetry + Night Glow)
  const lanternMountX = L.hutchW * 0.5;
  const lanternMountY = L.ledgeTopY + L.hutchH - 0.14;
  const lanternArmTipX = lanternMountX + 0.145;
  const lanternZ = sideZ + L.hutchD * 0.24;

  animGroup.add(makeStrutBetween(
    'lantern_bracket_top',
    [lanternMountX - 0.015, lanternMountY, lanternZ],
    [lanternArmTipX, lanternMountY + 0.015, lanternZ],
    0.010, matIron, { embed: 0.010, radialSeg: 8 }
  ));
  animGroup.add(makeStrutBetween(
    'lantern_bracket_strut',
    [lanternMountX - 0.015, lanternMountY - 0.11, lanternZ],
    [lanternArmTipX - 0.035, lanternMountY + 0.008, lanternZ],
    0.008, matIron, { embed: 0.010, radialSeg: 8 }
  ));
  animGroup.add(makeStrutBetween(
    'lantern_hang_link',
    [lanternArmTipX, lanternMountY + 0.015, lanternZ],
    [lanternArmTipX, lanternMountY - 0.048, lanternZ],
    0.006, matBrass, { embed: 0.006, radialSeg: 6 }
  ));

  const lanternCapGeo = makeLatheProfile([
    [0, 0.0], [0.058, 0.0], [0.052, 0.020], [0.022, 0.052], [0, 0.058]
  ], 10);
  const lanternCap = markNamedPart(makeMesh('side_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternArmTipX, lanternMountY - 0.098, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = makeLatheProfile([
    [0, 0.0], [0.034, 0.008], [0.042, 0.048], [0.036, 0.090], [0, 0.098]
  ], 10);
  const lanternCore = makeMesh('side_lantern_core', lanternCoreGeo, matLanternGlow, false);
  lanternCore.position.set(lanternArmTipX, lanternMountY - 0.194, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0.0], [0.022, 0.006], [0.052, 0.024], [0.048, 0.034], [0, 0.034]
  ], 10);
  const lanternBase = makeMesh('side_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternArmTipX, lanternMountY - 0.224, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // 5. Sculpted Potion Bottles & Alchemical Stock (Structure Knob)
  if (hasPotionStock) {
    const roundFlaskGeo = makeLatheProfile([
      [0, 0], [0.034, 0], [0.052, 0.024], [0.054, 0.062], [0.036, 0.096],
      [0.017, 0.114], [0.017, 0.146], [0.024, 0.152], [0.022, 0.160], [0, 0.160]
    ], 12);
    const roundLiqGeo = makeLatheProfile([
      [0, 0.006], [0.030, 0.008], [0.046, 0.028], [0.047, 0.060], [0.034, 0.084], [0, 0.086]
    ], 10);

    const tallVialGeo = makeLatheProfile([
      [0, 0], [0.028, 0], [0.032, 0.018], [0.032, 0.132], [0.015, 0.152],
      [0.015, 0.186], [0.021, 0.192], [0.019, 0.200], [0, 0.200]
    ], 12);
    const tallLiqGeo = makeLatheProfile([
      [0, 0.006], [0.024, 0.008], [0.027, 0.020], [0.027, 0.122], [0, 0.124]
    ], 10);

    const conicalGeo = makeLatheProfile([
      [0, 0], [0.048, 0], [0.052, 0.016], [0.036, 0.082], [0.016, 0.132],
      [0.016, 0.162], [0.023, 0.168], [0.021, 0.176], [0, 0.176]
    ], 12);
    const conicalLiqGeo = makeLatheProfile([
      [0, 0.006], [0.043, 0.008], [0.046, 0.018], [0.033, 0.072], [0, 0.074]
    ], 10);

    const corkGeo = makeLatheProfile([
      [0, 0], [0.013, 0], [0.017, 0.026], [0.015, 0.030], [0, 0.030]
    ], 8);

    const scrollGeo = makeLatheProfile([
      [0, 0], [0.020, 0], [0.021, 0.15], [0.020, 0.16], [0, 0.16]
    ], 8);

    const liquidMats = [matRuby, matMana, matElixir];
    const flaskDefs = [
      { geo: roundFlaskGeo, liq: roundLiqGeo, corkY: 0.154, rFoot: 0.056 },
      { geo: tallVialGeo, liq: tallLiqGeo, corkY: 0.194, rFoot: 0.035 },
      { geo: conicalGeo, liq: conicalLiqGeo, corkY: 0.170, rFoot: 0.054 }
    ];

    const usableW = innerSpanW - 0.12;
    const colsPerTier = Math.max(4, Math.min(6, Math.floor(usableW / 0.175)));
    let bottleIdx = 0;

    for (let ti = 0; ti < shelfTopYs.length; ti++) {
      const baseY = shelfTopYs[ti] - 0.003;
      const stepX = usableW / Math.max(1, colsPerTier - 1);
      for (let ci = 0; ci < colsPerTier; ci++) {
        bottleIdx++;
        const bx = -usableW * 0.5 + ci * stepX + (rand() - 0.5) * 0.016;
        const bz = shelfZ + (ci % 2 === 0 ? 0.028 : -0.022) + (rand() - 0.5) * 0.012;

        // Place a rolled alchemy scroll on one slot for visual variety
        if (ti === 0 && ci === colsPerTier - 1) {
          const scroll = makeMesh(`alchemy_scroll_${bottleIdx}`, scrollGeo, matParchment);
          scroll.position.set(bx - 0.06, baseY + 0.020, bz + 0.02);
          scroll.rotation.set(0, 0.35, -Math.PI * 0.5);
          animGroup.add(scroll);
          continue;
        }

        const def = flaskDefs[(ti + ci) % flaskDefs.length];
        const liqMat = liquidMats[(ti * 2 + ci) % liquidMats.length];
        const bScale = 0.88 + (ci % 3) * 0.11;

        const liqMesh = makeMesh(`potion_liquid_${bottleIdx}`, def.liq, liqMat, false);
        liqMesh.position.set(bx, baseY, bz);
        liqMesh.scale.setScalar(bScale);
        animGroup.add(liqMesh);

        const glassMesh = makeMesh(`potion_glass_${bottleIdx}`, def.geo, matGlass, false);
        glassMesh.position.set(bx, baseY, bz);
        glassMesh.scale.setScalar(bScale);
        animGroup.add(glassMesh);

        const corkMesh = makeMesh(`potion_cork_${bottleIdx}`, corkGeo, matCork);
        corkMesh.position.set(bx, baseY + def.corkY * bScale, bz);
        corkMesh.scale.setScalar(bScale);
        animGroup.add(corkMesh);
      }
    }

    // Reserve Elixir inside lower cabinet
    const cabLiq = makeMesh('cabinet_reserve_liquid', roundLiqGeo, matMana, false);
    cabLiq.position.set(L.cabInnerW * 0.22, cabFloorY - 0.002, -0.02);
    cabLiq.scale.setScalar(1.12);
    animGroup.add(cabLiq);

    const cabGlass = makeMesh('cabinet_reserve_glass', roundFlaskGeo, matGlass, false);
    cabGlass.position.set(L.cabInnerW * 0.22, cabFloorY - 0.002, -0.02);
    cabGlass.scale.setScalar(1.12);
    animGroup.add(cabGlass);

    const cabCork = makeMesh('cabinet_reserve_cork', corkGeo, matCork);
    cabCork.position.set(L.cabInnerW * 0.22, cabFloorY + 0.154 * 1.12, -0.02);
    cabCork.scale.setScalar(1.12);
    animGroup.add(cabCork);

    roundFlaskGeo.dispose();
    roundLiqGeo.dispose();
    tallVialGeo.dispose();
    tallLiqGeo.dispose();
    conicalGeo.dispose();
    conicalLiqGeo.dispose();
    corkGeo.dispose();
    scrollGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, cabFloorY + 0.02, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, sideZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, shelfTopYs[0], shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (shelfTopYs.length > 1) {
    addSocket('slot_2', animGroup, [0, shelfTopYs[1], shelfZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  if (shelfTopYs.length > 2) {
    addSocket('slot_3', animGroup, [0, shelfTopYs[2], shelfZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider([cabMesh, ledgeMesh], {
    name: 'col_shelf_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_shelf_hutch',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.ledgeTopY + (L.hutchH + L.crownH) * 0.5, sideZ],
    halfExtents: [L.hutchW * 0.5, (L.hutchH + L.crownH) * 0.5, L.hutchD * 0.5],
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