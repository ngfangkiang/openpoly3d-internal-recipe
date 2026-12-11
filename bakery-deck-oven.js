// Asset: bakery_deck_oven | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan commercial multi-deck bakery hearth oven with counterweighted glass doors,
// sliding proofer drawer, digital thermostat column, baking stones, loaves, and steam exhaust hood.

export const meta = {
  id: 'bakery_deck_oven',
  name: 'Artisan Bakery Deck Oven',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['bakery', 'oven', 'deck_oven', 'kitchen', 'retail', 'shop', 'artisan', 'bread', 'cooking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower hearth stone baking deck for sourdough loaves, baguettes, or sheet pans',
    slot_1: 'Upper hearth stone deck (or secondary tray slot) for artisan pastries and boules',
    top_stack: 'Top crown shelf or hood top for proofing baskets and bakery tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_cream',
      options: ['artisan_cream', 'brushed_steel', 'heritage_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    deckCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasExhaustHood: {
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
      label: 'Artisan Dual-Deck Oven',
      values: { colorway: 'artisan_cream', accentColor: '', ovenWidth: 1.48, deckCount: 2, hasExhaustHood: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single-Deck Steel',
      values: { colorway: 'brushed_steel', accentColor: '', ovenWidth: 1.15, deckCount: 1, hasExhaustHood: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Triple-Deck Copper',
      values: { colorway: 'heritage_copper', accentColor: '', ovenWidth: 1.80, deckCount: 3, hasExhaustHood: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Pre-Dawn Hearth Bake',
      values: { colorway: 'artisan_cream', accentColor: '#FF9E2C', ovenWidth: 1.55, deckCount: 2, hasExhaustHood: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Hoodless Steel Bakery Unit',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', ovenWidth: 1.35, deckCount: 2, hasExhaustHood: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'bakery_display_case',
    'wooden_bread_rack',
    'dough_prep_workbench',
    'espresso_counter_bar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_cream', 'brushed_steel', 'heritage_copper'], 'artisan_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 1.15, 1.85, 1.48);
  const deckCount = clampInt(options.deckCount, 1, 3, 2);
  const hasExhaustHood = options.hasExhaustHood !== undefined ? Boolean(options.hasExhaustHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ovenWidth, deckCount, hasExhaustHood, openAmount, nightMode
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
    artisan_cream:   { body: '#EFE5D2', steel: '#B8C4D0', trim: '#D4A24C', dark: '#363C45', stone: '#B9AE9A', wood: '#9C6B3F', bread: '#C87D3A', glow: '#FF9E2C' },
    brushed_steel:   { body: '#9BA6B2', steel: '#C8D2DC', trim: '#525A66', dark: '#2E343D', stone: '#ABA396', wood: '#8A5D35', bread: '#C9803E', glow: '#FF8A2B' },
    heritage_copper: { body: '#4A362E', steel: '#B4BEC8', trim: '#CE7D4A', dark: '#2B292C', stone: '#B6A993', wood: '#7E502B', bread: '#C47734', glow: '#FF9A2E' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const ctrlW = 0.28 * S;
  const ovenD = 0.94 * S;
  const standH = 0.56 * S;
  const legH = 0.50 * S;
  const deckH = 0.38 * S;
  const deckGap = 0.012 * S;
  const crownH = 0.065 * S;
  const hoodH = 0.24 * S;
  const hoodOverhangZ = 0.22 * S;
  const chamberW = ovenWidth - ctrlW - 0.06 * S;
  const chamberCenterX = -ctrlW * 0.5;
  const ctrlCenterX = ovenWidth * 0.5 - ctrlW * 0.5 - 0.015 * S;
  const stackBaseY = standH;
  const stackTopY = stackBaseY + deckCount * deckH;
  const crownTopY = stackTopY + crownH;
  const prooferH = 0.14 * S;
  const prooferD = ovenD - 0.14 * S;
  const prooferStroke = 0.30 * S;

  const L = strictLayout({
    S, ovenWidth, ovenD, ctrlW, standH, legH, deckH, deckGap, crownH,
    hoodH, hoodOverhangZ, chamberW, chamberCenterX, ctrlCenterX,
    stackBaseY, stackTopY, crownTopY, prooferH, prooferD, prooferStroke,
    deckCount, hasExhaustHood
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const segBevel = lodSeg(2, 1);

  const matBody = makeMat('mat_oven_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: colorway === 'brushed_steel' ? 0.52 : 0.14,
    hdrMetalness: colorway === 'brushed_steel' ? 0.86 : 0.22,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_oven_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_oven_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_oven_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.08, microKind: 'rubber'
  });
  const matStone = makeMat('mat_oven_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_oven_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matBread = makeMat('mat_oven_bread', 'organic_skin', {
    color: pal.bread, roughness: 0.82, metalness: 0.01, microKind: 'cork'
  });
  const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_oven_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSteamBtn = makeMat('mat_oven_steam_btn', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.38, metalness: 0.08
  });

  const matCtrlDecal = makeCanvasDecal('mat_oven_ctrl_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384656';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1E2730';
    ctx2d.fillRect(14, 14, w * 0.52, h - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('235C', 14 + w * 0.26, h * 0.44, w * 0.48);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DECK HEARTH', 14 + w * 0.26, h * 0.78, w * 0.48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.78, h * 0.34, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4E0EC';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('STEAM', w * 0.78, h * 0.64, w * 0.28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.67, h * 0.76, w * 0.22, 8);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_oven_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6E8CC';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oven_body) {
      matByName.mat_oven_body.color.set(p.body);
      setBasePbr(matByName.mat_oven_body, {
        metalness: applied.colorway === 'brushed_steel' ? 0.52 : 0.14,
        hdrMetalness: applied.colorway === 'brushed_steel' ? 0.86 : 0.22
      });
    }
    if (matByName.mat_oven_steel) matByName.mat_oven_steel.color.set(p.steel);
    if (matByName.mat_oven_trim) matByName.mat_oven_trim.color.set(p.trim);
    if (matByName.mat_oven_dark) matByName.mat_oven_dark.color.set(p.dark);
    if (matByName.mat_oven_stone) matByName.mat_oven_stone.color.set(p.stone);
    if (matByName.mat_oven_wood) matByName.mat_oven_wood.color.set(p.wood);
    if (matByName.mat_oven_bread) matByName.mat_oven_bread.color.set(p.bread);
    if (matByName.mat_oven_glow) {
      matByName.mat_oven_glow.color.set(gHex);
      setDayEmissive(matByName.mat_oven_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_oven_glow, gHex, 1.45);
    }
    if (matByName.mat_oven_ctrl_decal) {
      setDayEmissive(matByName.mat_oven_ctrl_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_oven_ctrl_decal, gHex, 1.15);
    }
  });

  // ---- 1. Base Stand, Leveling Legs, Sheet-Pan Rack & Sliding Proofer Drawer ----
  const standPlinth = markNamedPart(makeMesh(
    'oven_stand_plinth',
    makeRoundedBox(L.ovenWidth, 0.068 * S, L.ovenD, 0.014 * S, segBevel, smooth),
    matSteel
  ));
  standPlinth.position.set(0, L.standH - 0.034 * S, 0);
  animGroup.add(standPlinth);

  const legX = L.ovenWidth * 0.5 - 0.08 * S;
  const legZ = L.ovenD * 0.5 - 0.08 * S;
  const legGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.035 * S],
    [0.028 * S, 0.045 * S], [0.030 * S, L.legH], [0, L.legH]
  ], lodSeg(12, 8));
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.040 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = markNamedPart(makeMesh(`oven_stand_leg_${tag}`, legGeo, matSteel));
      leg.position.set(sx * legX, 0.018 * S, sz * legZ);
      const pad = makeMesh(`oven_foot_pad_${tag}`, footPadGeo, matDark);
      pad.position.set(sx * legX, 0, sz * legZ);
      animGroup.add(leg, pad);
    }
    makeStrutBetween(
      `oven_stand_side_rail_${sx > 0 ? 'l' : 'r'}`,
      [sx * legX, 0.16 * S, -legZ],
      [sx * legX, 0.16 * S, legZ],
      0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
    );
  }
  legGeo.dispose();
  footPadGeo.dispose();

  makeStrutBetween('oven_stand_front_rail', [-legX, 0.16 * S, legZ], [legX, 0.16 * S, legZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('oven_stand_rear_rail', [-legX, 0.16 * S, -legZ], [legX, 0.16 * S, -legZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

  const lowerShelf = markNamedPart(makeMesh(
    'oven_lower_sheet_shelf',
    makeRoundedBox(L.ovenWidth - 0.18 * S, 0.026 * S, L.ovenD - 0.18 * S, 0.008 * S, 1, smooth),
    matSteel
  ));
  lowerShelf.position.set(0, 0.175 * S, 0);
  animGroup.add(lowerShelf);

  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.018 * S, 0.62 * S, 0.006 * S, 1, 2.6));
  for (let ti = 0; ti < 3; ti++) {
    const tray = makeMesh(`oven_sheet_pan_${ti + 1}`, trayGeo, matTrim);
    tray.position.set(-L.ovenWidth * 0.18, 0.197 * S + ti * 0.022 * S, 0.01 * S);
    tray.rotation.y = (ti - 1) * 0.025;
    animGroup.add(tray);
  }
  trayGeo.dispose();

  const prooferW = L.ovenWidth - 0.24 * S;
  const prooferY = L.standH - 0.068 * S - L.prooferH * 0.5 - 0.012 * S;
  const prooferSlide = openAmount * 0.45 * L.prooferStroke;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_proofer_pivot', animGroup, [0, prooferY, L.ovenD * 0.5 - 0.04 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.prooferStroke] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_proofer_offset', { pos: [0, 0, prooferSlide] });
  const drawerBox = markNamedPart(makeMesh(
    'oven_proofer_box',
    makeRecessedPanel(prooferW, L.prooferH, L.prooferD, 0.024 * S, L.prooferH * 0.76, 0.008 * S, { upAxis: '+y' }),
    matSteel
  ));
  drawerBox.position.set(0, 0, -L.prooferD * 0.5);
  const drawerFront = makeMesh(
    'oven_proofer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(prooferW + 0.02 * S, L.prooferH + 0.012 * S, 0.028 * S, 0.009 * S, segBevel, smooth)),
    matBody
  );
  drawerFront.position.set(0, 0, 0.012 * S);
  const drawerHandle = makeMesh(
    'oven_proofer_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(prooferW * 0.38, 0.022 * S, 0.028 * S, 0.008 * S, 1, 2.6)),
    matTrim
  );
  drawerHandle.position.set(0, 0.01 * S, 0.040 * S);
  drawerOff.add(drawerBox, drawerFront, drawerHandle);

  // ---- 2. Stacked Hearth Baking Decks + Hinged Glass Doors + Control Column ----
  const dialGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  const hingeKnuckleGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(10, 6));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);

  const deckHearthYs = [];
  for (let d = 0; d < L.deckCount; d++) {
    const deckIdx = d + 1;
    const deckBotY = L.stackBaseY + d * L.deckH;
    const deckMidY = deckBotY + L.deckH * 0.5;
    const tierH = L.deckH - L.deckGap;
    const cavityDepth = L.ovenD - 0.14 * S;

    const chamberShell = markNamedPart(makeMesh(
      `oven_deck_${deckIdx}_shell`,
      makeRecessedPanel(L.chamberW, tierH, L.ovenD, 0.046 * S, cavityDepth, 0.014 * S, { upAxis: '+z' }),
      matBody
    ));
    chamberShell.position.set(L.chamberCenterX, deckMidY, 0);
    animGroup.add(chamberShell);

    const stoneThick = 0.032 * S;
    const stoneY = deckBotY + 0.046 * S + stoneThick * 0.5;
    deckHearthYs.push(stoneY + stoneThick * 0.5);
    const stoneMesh = markNamedPart(makeMesh(
      `oven_deck_${deckIdx}_stone`,
      makeRoundedBox(L.chamberW - 0.105 * S, stoneThick, cavityDepth - 0.03 * S, 0.006 * S, 1, 2.5),
      matStone
    ));
    stoneMesh.position.set(L.chamberCenterX, stoneY, 0.04 * S);
    animGroup.add(stoneMesh);

    const coilY = deckBotY + tierH - 0.058 * S;
    for (const cz of [-0.14 * S, 0.14 * S]) {
      makeStrutBetween(
        `oven_deck_${deckIdx}_coil_${cz > 0 ? 'f' : 'b'}`,
        [L.chamberCenterX - L.chamberW * 0.36, coilY, cz],
        [L.chamberCenterX + L.chamberW * 0.36, coilY, cz],
        0.009 * S, matGlow, { parent: animGroup, embed: 0.004 * S, shadow: false }
      );
    }

    const loafCount = L.ovenWidth >= 1.55 ? 3 : 2;
    const loafSpan = (L.chamberW - 0.28 * S) / loafCount;
    for (let li = 0; li < loafCount; li++) {
      const lx = L.chamberCenterX - (L.chamberW - 0.28 * S) * 0.5 + loafSpan * (li + 0.5);
      const lz = 0.08 * S + (rand() - 0.5) * 0.06 * S;
      const loafGeo = makeSmoothBlob(0.085 * S, {
        wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.6,
        scaleX: 1.25, scaleY: 0.62, scaleZ: 0.92, seed: deckIdx * 17 + li * 7
      });
      const loaf = makeMesh(`oven_deck_${deckIdx}_loaf_${li + 1}`, loafGeo, matBread);
      loaf.position.set(lx, stoneY + stoneThick * 0.5 + 0.042 * S, lz);
      loaf.rotation.y = (rand() - 0.5) * 0.35;
      animGroup.add(loaf);
      loafGeo.dispose();
    }

    // Bottom-hinged counterweighted glass oven door
    const doorW = L.chamberW - 0.036 * S;
    const doorH = tierH - 0.048 * S;
    const doorThick = 0.038 * S;
    const doorHingeY = deckBotY + 0.026 * S;
    const doorHingeZ = L.ovenD * 0.5 + 0.008 * S;
    const doorOpenAngle = d === 0 ? openAmount * 1.18 : openAmount * 0.55;

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_deck_${deckIdx}_pivot`, animGroup, [L.chamberCenterX, doorHingeY, doorHingeZ], {
      role: 'oven_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 88] },
      defaultOpenRatio: d === 0 ? openAmount : openAmount * 0.45
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_deck_${deckIdx}_offset`, { rot: [doorOpenAngle, 0, 0] });

    const frameBarT = 0.044 * S;
    const winW = doorW - frameBarT * 2;
    const winH = doorH - frameBarT * 2;

    const topBar = makeMesh(`oven_door_${deckIdx}_top`, bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameBarT, doorThick, 0.008 * S, 1, smooth)), matSteel);
    topBar.position.set(0, doorH - frameBarT * 0.5, doorThick * 0.5);
    const botBar = makeMesh(`oven_door_${deckIdx}_bot`, bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameBarT, doorThick, 0.008 * S, 1, smooth)), matSteel);
    botBar.position.set(0, frameBarT * 0.5, doorThick * 0.5);
    const leftBar = makeMesh(`oven_door_${deckIdx}_l`, makeRoundedBox(frameBarT, winH + 0.008 * S, doorThick, 0.008 * S, 1, smooth), matSteel);
    leftBar.position.set(doorW * 0.5 - frameBarT * 0.5, doorH * 0.5, doorThick * 0.5);
    const rightBar = makeMesh(`oven_door_${deckIdx}_r`, makeRoundedBox(frameBarT, winH + 0.008 * S, doorThick, 0.008 * S, 1, smooth), matSteel);
    rightBar.position.set(-doorW * 0.5 + frameBarT * 0.5, doorH * 0.5, doorThick * 0.5);

    const doorGlass = makeMesh(`oven_door_${deckIdx}_glass`, makeRoundedBox(winW + 0.012 * S, winH + 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.2), matGlass, false);
    doorGlass.position.set(0, doorH * 0.5, doorThick * 0.5);

    const handleZ = doorThick + 0.048 * S;
    const handleY = doorH - frameBarT * 0.45;
    const handleHalfW = doorW * 0.36;
    const gripBar = makeMesh(`oven_door_${deckIdx}_grip`, makeRoundedBox(handleHalfW * 2, 0.024 * S, 0.024 * S, 0.010 * S, 1, 2.4), matWood);
    gripBar.position.set(0, handleY, handleZ);
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `oven_door_${deckIdx}_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * (handleHalfW - 0.03 * S), handleY, doorThick - 0.008 * S],
        [sx * (handleHalfW - 0.03 * S), handleY, handleZ],
        0.010 * S, matTrim, { parent: doorOff, embed: 0.006 * S }
      );
      const knuckle = makeMesh(`oven_door_${deckIdx}_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matDark);
      knuckle.rotation.z = Math.PI * 0.5;
      knuckle.position.set(sx * (doorW * 0.42), 0.008 * S, 0.004 * S);
      doorOff.add(knuckle);
    }
    doorOff.add(topBar, botBar, leftBar, rightBar, doorGlass, gripBar);

    // Right-side (+X) vertical control panel module per deck
    const ctrlBox = markNamedPart(makeMesh(
      `oven_ctrl_${deckIdx}_housing`,
      makeRecessedPanel(L.ctrlW, tierH, L.ovenD - 0.016 * S, 0.022 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' }),
      matDark
    ));
    ctrlBox.position.set(L.ctrlCenterX, deckMidY, -0.008 * S);
    animGroup.add(ctrlBox);

    const screenPlaque = makeMesh(
      `oven_ctrl_${deckIdx}_screen`,
      makeRoundedBox(L.ctrlW - 0.056 * S, 0.095 * S, 0.012 * S, 0.004 * S, 1, 2.4),
      matDark
    );
    screenPlaque.position.set(L.ctrlCenterX, deckMidY + 0.072 * S, L.ovenD * 0.5 - 0.024 * S);
    animGroup.add(screenPlaque);

    mountSurfaceDecal(`oven_ctrl_${deckIdx}_decal`, screenPlaque, matCtrlDecal, [L.ctrlW - 0.068 * S, 0.082 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [ki, kx] of [[1, -0.058 * S], [2, 0.012 * S]]) {
      const dial = makeMesh(`oven_ctrl_${deckIdx}_dial_${ki}`, dialGeo, matTrim);
      dial.rotation.x = Math.PI * 0.5;
      dial.position.set(L.ctrlCenterX + kx, deckMidY - 0.048 * S, L.ovenD * 0.5 - 0.022 * S);
      animGroup.add(dial);
    }

    const steamBtn = makeMesh(`oven_ctrl_${deckIdx}_steam_btn`, makeRoundedBox(0.036 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteamBtn);
    steamBtn.position.set(L.ctrlCenterX + 0.074 * S, deckMidY - 0.048 * S, L.ovenD * 0.5 - 0.018 * S);
    const statusLed = makeMesh(`oven_ctrl_${deckIdx}_led`, new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    statusLed.position.set(L.ctrlCenterX + 0.074 * S, deckMidY - 0.098 * S, L.ovenD * 0.5 - 0.022 * S);
    animGroup.add(steamBtn, statusLed);
  }
  dialGeo.dispose();
  hingeKnuckleGeo.dispose();

  // ---- 3. Crown Cap, Brand Plaque & Optional Steam Exhaust Hood ----
  const crownCap = markNamedPart(makeMesh(
    'oven_crown_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.ovenWidth + 0.024 * S, L.crownH, L.ovenD + 0.024 * S, 0.014 * S, segBevel, smooth)),
    matSteel
  ));
  crownCap.position.set(0, L.stackTopY + L.crownH * 0.5, 0);
  animGroup.add(crownCap);

  const badgeHost = makeMesh(
    'oven_brand_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.046 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
    matTrim
  );
  badgeHost.position.set(L.chamberCenterX, L.stackTopY + L.crownH * 0.5, L.ovenD * 0.5 + 0.016 * S);
  animGroup.add(badgeHost);
  mountSurfaceDecal('oven_brand_decal', badgeHost, matBadgeDecal, [0.35 * S, 0.038 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  let topSocketY = L.crownTopY;
  if (L.hasExhaustHood) {
    const hoodPts = [
      [-L.ovenD * 0.5, 0],
      [L.ovenD * 0.5 + L.hoodOverhangZ, 0],
      [L.ovenD * 0.5 + L.hoodOverhangZ, L.hoodH * 0.36],
      [L.ovenD * 0.5 - 0.06 * S, L.hoodH],
      [-L.ovenD * 0.5, L.hoodH]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.ovenWidth + 0.03 * S, 0.012 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: segBevel
    }));
    const hoodMesh = markNamedPart(makeMesh('oven_exhaust_hood', hoodGeo, matSteel));
    hoodMesh.position.set(0, L.crownTopY - 0.008 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const baffleBay = makeMesh(
      'oven_hood_baffle',
      makeRecessedPanel(L.ovenWidth - 0.16 * S, 0.034 * S, 0.20 * S, 0.022 * S, 0.022 * S, 0.005 * S, { upAxis: '-y' }),
      matDark
    );
    baffleBay.position.set(0, L.crownTopY + 0.012 * S, L.ovenD * 0.5 + L.hoodOverhangZ * 0.45);
    animGroup.add(baffleBay);

    for (const sx of [-1, 1]) {
      const hoodLight = makeMesh(`oven_hood_light_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.014 * S, 0.048 * S, 0.005 * S, 1, 2.4), matGlow, false);
      hoodLight.position.set(sx * (L.ovenWidth * 0.24), L.crownTopY - 0.002 * S, L.ovenD * 0.5 + L.hoodOverhangZ * 0.48);
      animGroup.add(hoodLight);
    }

    const flueGeo = makeLatheProfile([
      [0, 0], [0.135 * S, 0], [0.135 * S, 0.028 * S],
      [0.105 * S, 0.034 * S], [0.102 * S, 0.34 * S],
      [0.118 * S, 0.35 * S], [0.118 * S, 0.38 * S], [0, 0.38 * S]
    ], lodSeg(16, 10));
    const flueMesh = markNamedPart(makeMesh('oven_exhaust_flue', flueGeo, matSteel));
    flueMesh.position.set(L.chamberCenterX, L.crownTopY + L.hoodH - 0.016 * S, -0.06 * S);
    animGroup.add(flueMesh);
    flueGeo.dispose();

    const damperRing = makeMesh('oven_flue_damper', new THREE.TorusGeometry(0.108 * S, 0.012 * S, 8, lodSeg(16, 10)), matTrim);
    damperRing.rotation.x = Math.PI * 0.5;
    damperRing.position.set(L.chamberCenterX, L.crownTopY + L.hoodH + 0.14 * S, -0.06 * S);
    animGroup.add(damperRing);

    topSocketY = L.crownTopY + L.hoodH;
  }

  // ---- 4. Side Baker's Bread Peel (Asymmetric Story Prop on -X Wall) ----
  const peelX = -L.ovenWidth * 0.5 - 0.034 * S;
  const peelH = Math.min(L.stackTopY - 0.12 * S, 1.42 * S);
  const peelBladeGeo = makeBeveledExtrude([
    [-0.14 * S, 0], [0.14 * S, 0], [0.13 * S, 0.24 * S],
    [0.05 * S, 0.32 * S], [-0.05 * S, 0.32 * S], [-0.13 * S, 0.24 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1 });
  const peelBlade = markNamedPart(makeMesh('oven_bread_peel_blade', peelBladeGeo, matWood));
  peelBlade.position.set(peelX, 0.22 * S, 0.06 * S);
  animGroup.add(peelBlade);
  peelBladeGeo.dispose();

  makeStrutBetween('oven_bread_peel_handle', [peelX, 0.50 * S, 0.06 * S], [peelX, peelH, 0.06 * S], 0.015 * S, matWood, { parent: animGroup, embed: 0.015 * S });
  for (const hy of [0.68 * S, Math.min(peelH - 0.16 * S, 1.15 * S)]) {
    makeStrutBetween(`oven_peel_hook_${Math.round(hy * 100)}`, [-L.ovenWidth * 0.5 + 0.01 * S, hy, 0.06 * S], [peelX - 0.012 * S, hy, 0.06 * S], 0.010 * S, matTrim, { parent: animGroup, embed: 0.006 * S });
  }

  // ---- 5. Rear (-Z) Thermal Service Panel, Louvers & Copper Steam Manifold ----
  const rearMidY = L.stackBaseY + (L.deckCount * L.deckH) * 0.5;
  const rearPanel = markNamedPart(makeMesh(
    'oven_rear_service_panel',
    makeRecessedPanel(L.ovenWidth - 0.22 * S, L.deckCount * L.deckH - 0.12 * S, 0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }),
    matDark
  ));
  rearPanel.position.set(0, rearMidY, -L.ovenD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.ovenWidth * 0.42, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const louverCount = 3 + L.deckCount;
  for (let vi = 0; vi < louverCount; vi++) {
    const vy = L.stackBaseY + 0.09 * S + vi * ((L.deckCount * L.deckH - 0.18 * S) / Math.max(1, louverCount - 1));
    const louver = makeMesh(`oven_rear_louver_${vi + 1}`, louverGeo, matSteel);
    louver.position.set(-L.ovenWidth * 0.12, vy, -L.ovenD * 0.5 - 0.020 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const pipeX = L.ovenWidth * 0.34;
  const steamPipeGeo = makeTaperedTube([
    [pipeX, L.standH - 0.06 * S, -L.ovenD * 0.5 - 0.055 * S],
    [pipeX, L.stackTopY - 0.08 * S, -L.ovenD * 0.5 - 0.055 * S],
    [pipeX - 0.08 * S, L.stackTopY - 0.06 * S, -L.ovenD * 0.5 - 0.010 * S]
  ], 0.018 * S, lodSeg(14, 8), lodSeg(8, 6));
  const steamPipe = markNamedPart(makeMesh('oven_rear_steam_pipe', steamPipeGeo, matTrim));
  animGroup.add(steamPipe);
  steamPipeGeo.dispose();

  const junctionBox = makeMesh('oven_rear_junction_box', makeRoundedBox(0.18 * S, 0.20 * S, 0.075 * S, 0.010 * S, 1, 2.5), matDark);
  junctionBox.position.set(pipeX, L.standH - 0.14 * S, -L.ovenD * 0.5 - 0.028 * S);
  animGroup.add(junctionBox);

  for (const sx of [-1, 1]) {
    const r = makeMesh(`oven_crown_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
    r.position.set(sx * (L.ovenWidth * 0.45), L.stackTopY + L.crownH * 0.5, L.ovenD * 0.5 + 0.014 * S);
    animGroup.add(r);
  }
  rivetGeo.dispose();

  // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [L.chamberCenterX, deckHearthYs[0], 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  if (deckHearthYs.length >= 2) {
    addSocket('slot_1', animGroup, [L.chamberCenterX, deckHearthYs[1], 0.06 * S], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }
  addSocket('top_stack', animGroup, [L.ctrlCenterX, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_oven_body',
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