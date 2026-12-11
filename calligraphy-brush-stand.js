// Asset: calligraphy_brush_stand | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional carved scholar's calligraphy brush stand with prismatic ink-seal drawer, graduated hanging brushes, and optional inkstone set.
// Rig: hinge_mechanism (drawer_base_pivot prismatic_slide) | Align: bottom-only

export const meta = {
  id: 'calligraphy_brush_stand',
  name: 'Calligraphy Brush Stand',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_drawer', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['calligraphy', 'brush', 'stand', 'scholar', 'east_asian', 'crafting', 'inkstone', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding scholar drawer for seal boxes, inksticks, or small relics',
    slot_1: 'Front tabletop deck slot for inkstone, scroll, or teacup placement',
    top_stack: 'Top crest finial anchor for spirit lantern VFX or small ornament'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rosewood_gold',
      options: ['rosewood_gold', 'ebony_jade', 'bamboo_vermilion']
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    brushCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasInkstoneSet: {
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
      label: 'Rosewood Scholar Stand',
      values: { colorway: 'rosewood_gold', standWidth: 0.62, brushCount: 4, hasInkstoneSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Rack',
      values: { colorway: 'bamboo_vermilion', standWidth: 0.48, brushCount: 3, hasInkstoneSet: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ebony Master Stand',
      values: { colorway: 'ebony_jade', standWidth: 0.80, brushCount: 5, hasInkstoneSet: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Jade Study Stand',
      values: { colorway: 'ebony_jade', standWidth: 0.64, brushCount: 4, hasInkstoneSet: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Five-Brush Display',
      values: { colorway: 'bamboo_vermilion', standWidth: 0.72, brushCount: 5, hasInkstoneSet: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scholar_inkstone_set',
    'bamboo_scroll_rack',
    'ceramic_tea_caddy',
    'jade_seal_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rosewood_gold', 'ebony_jade', 'bamboo_vermilion'], 'rosewood_gold');
  const standWidth = clamp(options.standWidth, 0.48, 0.80, 0.62);
  const brushCount = clampInt(options.brushCount, 3, 5, 4);
  const hasInkstoneSet = options.hasInkstoneSet !== undefined ? Boolean(options.hasInkstoneSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, standWidth, brushCount, hasInkstoneSet, openAmount, nightMode, scale: scaleVal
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
    rosewood_gold:    { wood: '#6E3826', darkWood: '#4A2318', brass: '#D4A24C', shaft: '#B6844E', bristle: '#F2E7D3', ink: '#1E2228', slate: '#4B525C', accent: '#C93B4B', jade: '#3FB984', glow: '#FF9E2C' },
    ebony_jade:       { wood: '#34363E', darkWood: '#23252C', brass: '#C8A85A', shaft: '#7E6448', bristle: '#EDE4D6', ink: '#171A20', slate: '#3E4550', accent: '#B83242', jade: '#36D1A6', glow: '#36E5C0' },
    bamboo_vermilion: { wood: '#B07D42', darkWood: '#8A5A2B', brass: '#D89E3C', shaft: '#C99B58', bristle: '#FFF6E5', ink: '#22262E', slate: '#555C66', accent: '#D63838', jade: '#52C478', glow: '#FFAD33' }
  };
  const pal = PALETTES[colorway] || PALETTES.rosewood_gold;

  const S = scaleVal;
  const baseW = standWidth * S;
  const baseD = 0.28 * S;
  const footH = 0.028 * S;
  const plinthH = 0.108 * S;
  const deckY = footH + plinthH;
  const deckTopY = deckY + 0.018 * S;
  const drawerW = baseW - 0.068 * S;
  const drawerH = plinthH - 0.060 * S;
  const drawerD = baseD * 0.70;
  const drawerSlideMax = drawerD * 0.72;
  const pillarX = baseW * 0.405;
  const pillarZ = -baseD * 0.18;
  const pillarH = 0.44 * S;
  const crossbarY = deckTopY + pillarH;
  const crossbarHalfW = pillarX + 0.095 * S;
  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, deckY, deckTopY,
    drawerW, drawerH, drawerD, drawerSlideMax,
    pillarX, pillarZ, pillarH, crossbarY, crossbarHalfW,
    brushCount, hasInkstoneSet
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood' });
  const matDarkWood = makeMat('mat_stand_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'wood' });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matShaft = makeMat('mat_brush_shaft', 'primary_surface', { color: pal.shaft, roughness: 0.46, metalness: 0.04 });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', { color: pal.bristle, roughness: 0.82, metalness: 0.0 });
  const matInk = makeMat('mat_ink_gloss', 'glass_clear', { color: pal.ink, roughness: 0.10, metalness: 0.14 });
  const matSlate = makeMat('mat_inkstone_slate', 'stone_mineral', { color: pal.slate, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone' });
  const matCinnabar = makeMat('mat_cinnabar_accent', 'cloth_accent', { color: pal.accent, roughness: 0.44, metalness: 0.05 });
  const matJade = makeMat('mat_jade_glow', 'emissive_core', {
    color: pal.jade, roughness: 0.16, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rosewood_gold;
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_brush_shaft) matByName.mat_brush_shaft.color.set(p.shaft);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_ink_gloss) matByName.mat_ink_gloss.color.set(p.ink);
    if (matByName.mat_inkstone_slate) matByName.mat_inkstone_slate.color.set(p.slate);
    if (matByName.mat_cinnabar_accent) matByName.mat_cinnabar_accent.color.set(p.accent);
    if (matByName.mat_jade_glow) {
      matByName.mat_jade_glow.color.set(p.jade);
      setDayEmissive(matByName.mat_jade_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_jade_glow, p.glow, 1.35);
    }
  });

  // 1. Plinth Base with Recessed Front Drawer Bay & Stepped Deck
  const plinthGeo = makeRecessedPanel(L.baseW, L.plinthH, L.baseD, 0.026 * S, L.baseD * 0.76, 0.008 * S, { face: '+z' });
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.020 * S, L.baseD + 0.024 * S, 0.007 * S, 2, smooth));
  const deckMesh = markNamedPart(makeMesh('stand_top_deck', deckGeo, matDarkWood));
  deckMesh.position.set(0, L.deckY + 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.footH + 0.008 * S, 0.056 * S, 0.009 * S, 2, smooth, 0.88));
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.plinthH - 0.014 * S, 0.032 * S, 0.006 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkWood);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.040 * S));
      animGroup.add(foot);

      const trim = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      trim.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.plinthH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(trim);
    }
  }
  footGeo.dispose();
  cornerTrimGeo.dispose();

  // Back decorative brass nameplate on plinth rear face for back_34 polish
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, L.plinthH * 0.50, 0.010 * S, 0.004 * S, 1, 2.8));
  const backPlate = makeMesh('plinth_back_plaque', backPlateGeo, matBrass);
  backPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // 2. Articulated Prismatic Scholar's Drawer (drawer_base_pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.baseD * 0.5 - L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.010 * S, L.drawerH * 0.72, 0.003 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('scholar_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.016 * S, 0.005 * S, 2, smooth));
  const fasciaMesh = markNamedPart(makeMesh('scholar_drawer_front', fasciaGeo, matDarkWood));
  fasciaMesh.position.set(0, 0, L.drawerD * 0.5 + 0.004 * S);
  drawerOffset.add(fasciaMesh);
  fasciaGeo.dispose();

  const pullBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const pullBack = makeMesh('drawer_pull_plate', pullBackGeo, matBrass);
  pullBack.position.set(0, 0, L.drawerD * 0.5 + 0.013 * S);
  drawerOffset.add(pullBack);
  pullBackGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 8, 16), matBrass);
  pullRing.position.set(0, -0.006 * S, L.drawerD * 0.5 + 0.020 * S);
  pullRing.rotation.x = 0.25;
  drawerOffset.add(pullRing);

  // Drawer interior contents: cinnabar seal paste box, jade chop seal, spare inkstick
  const rSeal = 0.024 * S;
  const sealBoxGeo = makeLatheProfile([
    [0, 0], [rSeal * 0.88, 0], [rSeal, 0.005 * S], [rSeal, 0.016 * S],
    [rSeal * 0.94, 0.022 * S], [0, 0.024 * S]
  ], 16);
  const sealBox = makeMesh('drawer_cinnabar_box', sealBoxGeo, matCinnabar);
  sealBox.position.set(-L.drawerW * 0.26, -L.drawerH * 0.34, L.drawerD * 0.10);
  drawerOffset.add(sealBox);
  sealBoxGeo.dispose();

  const chopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  const chopSeal = makeMesh('drawer_jade_seal', chopGeo, matJade);
  chopSeal.position.set(0, -L.drawerH * 0.14, L.drawerD * 0.14);
  drawerOffset.add(chopSeal);
  chopGeo.dispose();

  const spareInkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.011 * S, 0.022 * S, 0.003 * S, 1, 2.8));
  const spareInk = makeMesh('drawer_spare_inkstick', spareInkGeo, matInk);
  spareInk.position.set(L.drawerW * 0.25, -L.drawerH * 0.24, L.drawerD * 0.06);
  spareInk.rotation.y = 0.14;
  drawerOffset.add(spareInk);
  spareInkGeo.dispose();

  // 3. Turned Upright Pillars, Buttress Braces & Lower Stabilizer Rail
  const rColBase = 0.023 * S;
  const rColMid = 0.016 * S;
  const rColTop = 0.020 * S;
  const pillarGeo = makeLatheProfile([
    [0, 0], [rColBase, 0], [rColBase, 0.028 * S], [rColMid * 1.15, 0.048 * S],
    [rColMid, 0.075 * S], [rColMid * 0.95, L.pillarH * 0.52],
    [rColMid * 1.18, L.pillarH * 0.84], [rColMid * 0.98, L.pillarH * 0.90],
    [rColTop, L.pillarH * 0.95], [rColTop, L.pillarH + 0.016 * S], [0, L.pillarH + 0.016 * S]
  ], 16);
  const colPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.028 * S, 0.072 * S, 0.007 * S, 2, smooth, 0.90));
  const ferruleGeo = makeLatheProfile([
    [0, 0], [rColBase * 1.06, 0], [rColBase * 1.06, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, 0], [0.068 * S, 0], [0.062 * S, 0.020 * S],
    [0.028 * S, 0.042 * S], [0.014 * S, 0.088 * S], [-0.016 * S, 0.088 * S]
  ], 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;

    const colPlinth = makeMesh(`pillar_plinth_${tag}`, colPlinthGeo, matDarkWood);
    colPlinth.position.set(px, L.deckTopY + 0.010 * S, L.pillarZ);
    animGroup.add(colPlinth);

    const pillar = markNamedPart(makeMesh(`stand_pillar_${tag}`, pillarGeo, matWood));
    pillar.position.set(px, L.deckTopY + 0.016 * S, L.pillarZ);
    animGroup.add(pillar);

    const botFerrule = makeMesh(`pillar_ferrule_bot_${tag}`, ferruleGeo, matBrass);
    botFerrule.position.set(px, L.deckTopY + 0.022 * S, L.pillarZ);
    animGroup.add(botFerrule);

    const topFerrule = makeMesh(`pillar_ferrule_top_${tag}`, ferruleGeo, matBrass);
    topFerrule.position.set(px, L.crossbarY - 0.032 * S, L.pillarZ);
    animGroup.add(topFerrule);

    const braceF = makeMesh(`pillar_brace_f_${tag}`, braceGeo, matDarkWood);
    braceF.position.set(px, L.deckTopY - 0.004 * S, L.pillarZ + 0.008 * S);
    animGroup.add(braceF);

    const braceB = makeMesh(`pillar_brace_b_${tag}`, braceGeo, matDarkWood);
    braceB.rotation.y = Math.PI;
    braceB.position.set(px, L.deckTopY - 0.004 * S, L.pillarZ - 0.008 * S);
    animGroup.add(braceB);
  }
  pillarGeo.dispose();
  colPlinthGeo.dispose();
  ferruleGeo.dispose();
  braceGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarX * 2.0, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const lowerRail = makeMesh('stand_lower_rail', lowerRailGeo, matDarkWood);
  lowerRail.position.set(0, L.deckTopY + 0.048 * S, L.pillarZ);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const railBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.030 * S, 0.007 * S, 2, 2.4));
  const railBoss = makeMesh('lower_rail_medallion', railBossGeo, matBrass);
  railBoss.position.set(0, L.deckTopY + 0.048 * S, L.pillarZ);
  animGroup.add(railBoss);
  railBossGeo.dispose();

  // 4. Swept Cloud-Scroll Crossbar & Top Medallion Crest
  const cW = L.crossbarHalfW;
  const crossbarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-cW, 0.028 * S], [-cW + 0.035 * S, 0.044 * S], [-cW + 0.072 * S, 0.022 * S],
    [cW - 0.072 * S, 0.022 * S], [cW - 0.035 * S, 0.044 * S], [cW, 0.028 * S],
    [cW - 0.012 * S, -0.006 * S], [cW - 0.068 * S, -0.018 * S],
    [-cW + 0.068 * S, -0.018 * S], [-cW + 0.012 * S, -0.006 * S]
  ], 0.038 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }));
  const crossbarMesh = markNamedPart(makeMesh('stand_crossbar_beam', crossbarGeo, matDarkWood));
  crossbarMesh.position.set(0, L.crossbarY, L.pillarZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const kneeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.056 * S, 0], [0.050 * S, -0.016 * S], [0.016 * S, -0.048 * S], [0, -0.054 * S]
  ], 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const knee = makeMesh(`crossbar_knee_${sx > 0 ? 'l' : 'r'}`, kneeGeo, matBrass);
    knee.position.set(sx * (L.pillarX - 0.010 * S), L.crossbarY - 0.012 * S, L.pillarZ);
    if (sx > 0) knee.rotation.y = Math.PI;
    animGroup.add(knee);
  }
  kneeGeo.dispose();

  // Top Crest Medallion + Front & Back Civilizational Motif Decals + Jade Spirit Orb
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, -0.006 * S], [-0.062 * S, 0.032 * S], [-0.038 * S, 0.068 * S],
    [0.038 * S, 0.068 * S], [0.062 * S, 0.032 * S], [0.048 * S, -0.006 * S]
  ], 0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crestMesh = markNamedPart(makeMesh('stand_top_crest', crestGeo, matDarkWood));
  crestMesh.position.set(0, L.crossbarY + 0.018 * S, L.pillarZ);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_crest_motif_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3A1F14',
      primaryColor: '#D4A24C',
      accentColor: '#FFF3D6'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('crest_decal_front', crestMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.002 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('crest_decal_back', crestMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
    face: '-z', shape: 'circle', offsetUV: [0, 0.002 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cupGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.024 * S, 0.010 * S], [0.016 * S, 0.016 * S], [0, 0.014 * S]
  ], 14);
  const lotusCup = makeMesh('crest_lotus_cup', cupGeo, matBrass);
  lotusCup.position.set(0, L.crossbarY + 0.082 * S, L.pillarZ);
  animGroup.add(lotusCup);
  cupGeo.dispose();

  const rOrb = 0.020 * S;
  const orbGeo = new THREE.SphereGeometry(rOrb, 16, 12);
  const crestOrb = markNamedPart(makeMesh('crest_jade_orb', orbGeo, matJade, false));
  crestOrb.position.set(0, L.crossbarY + 0.106 * S, L.pillarZ);
  animGroup.add(crestOrb);
  orbGeo.dispose();

  // 5. Graduated Hanging Calligraphy Brushes (Structure Knob: brushCount 3..5)
  const brushSpanHalf = L.pillarX - 0.082 * S;
  const pegGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.005 * S, 0.016 * S], [0.009 * S, 0.022 * S], [0, 0.024 * S]
  ], 10);

  for (let i = 0; i < L.brushCount; i++) {
    const t = L.brushCount === 1 ? 0.5 : i / (L.brushCount - 1);
    const bx = -brushSpanHalf + t * brushSpanHalf * 2.0;
    const sizeFactor = 1.08 - t * 0.34;
    const shaftLen = (0.215 * sizeFactor) * S;
    const bristleLen = (0.068 * sizeFactor) * S;
    const rShaft = (0.0095 * sizeFactor) * S;
    const rBristleMax = (0.0135 * sizeFactor) * S;
    const pegY = L.crossbarY - 0.012 * S;

    const peg = makeMesh(`brush_peg_${i + 1}`, pegGeo, matBrass);
    peg.rotation.x = Math.PI;
    peg.position.set(bx, pegY + 0.008 * S, L.pillarZ);
    animGroup.add(peg);

    const brushGroup = markNamedPart(new THREE.Group());
    brushGroup.name = `calligraphy_brush_${i + 1}`;
    brushGroup.position.set(bx, pegY - 0.014 * S, L.pillarZ);
    brushGroup.rotation.z = (rand() - 0.5) * 0.055;
    animGroup.add(brushGroup);

    const loopMesh = makeMesh(`brush_loop_${i + 1}`, new THREE.TorusGeometry(0.0085 * S, 0.0022 * S, 6, 12), matCinnabar);
    loopMesh.position.set(0, -0.005 * S, 0);
    brushGroup.add(loopMesh);

    const shaftGeo = makeLatheProfile([
      [0, 0], [rShaft * 0.72, 0], [rShaft * 0.88, -0.012 * S],
      [rShaft * 0.85, -shaftLen * 0.35], [rShaft * 0.98, -shaftLen * 0.38], [rShaft * 0.86, -shaftLen * 0.41],
      [rShaft * 0.92, -shaftLen * 0.72], [rShaft * 1.04, -shaftLen * 0.75], [rShaft * 0.96, -shaftLen * 0.78],
      [rShaft * 1.12, -shaftLen], [0, -shaftLen]
    ], 12);
    const shaftMesh = makeMesh(`brush_shaft_${i + 1}`, shaftGeo, matShaft);
    shaftMesh.position.set(0, -0.010 * S, 0);
    brushGroup.add(shaftMesh);
    shaftGeo.dispose();

    const capFerruleGeo = makeLatheProfile([
      [0, 0], [rShaft * 1.18, 0], [rShaft * 1.24, -0.018 * S], [rShaft * 1.16, -0.022 * S], [0, -0.022 * S]
    ], 12);
    const ferruleMesh = makeMesh(`brush_ferrule_${i + 1}`, capFerruleGeo, matBrass);
    ferruleMesh.position.set(0, -0.010 * S - shaftLen + 0.004 * S, 0);
    brushGroup.add(ferruleMesh);
    capFerruleGeo.dispose();

    const bristleTopY = -0.010 * S - shaftLen - 0.014 * S;
    const bristleGeo = makeLatheProfile([
      [0, 0], [rShaft * 1.05, 0], [rBristleMax, -bristleLen * 0.28],
      [rBristleMax * 0.82, -bristleLen * 0.58], [rBristleMax * 0.34, -bristleLen * 0.86],
      [0, -bristleLen]
    ], 12);
    const bristleMesh = makeMesh(`brush_bristle_${i + 1}`, bristleGeo, i % 2 === 0 ? matBristle : matInk);
    bristleMesh.position.set(0, bristleTopY, 0);
    brushGroup.add(bristleMesh);
    bristleGeo.dispose();

    if (i % 2 === 0) {
      const inkTipGeo = makeLatheProfile([
        [0, -bristleLen * 0.52], [rBristleMax * 0.86, -bristleLen * 0.54],
        [rBristleMax * 0.38, -bristleLen * 0.85], [0, -bristleLen - 0.002 * S]
      ], 10);
      const inkTip = makeMesh(`brush_ink_tip_${i + 1}`, inkTipGeo, matInk);
      inkTip.position.set(0, bristleTopY, 0);
      brushGroup.add(inkTip);
      inkTipGeo.dispose();
    }
  }
  pegGeo.dispose();

  // 6. Optional Tabletop Scholar's Inkstone Set (Structure Knob: hasInkstoneSet)
  if (L.hasInkstoneSet) {
    const inkX = L.baseW * 0.19;
    const inkZ = L.baseD * 0.21;
    const inkW = 0.145 * S;
    const inkH = 0.026 * S;
    const inkD = 0.102 * S;

    const inkstoneGeo = makeRecessedPanel(inkW, inkH, inkD, 0.016 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' });
    const inkstone = markNamedPart(makeMesh('scholar_inkstone', inkstoneGeo, matSlate));
    inkstone.position.set(inkX, L.deckTopY + inkH * 0.5 - 0.003 * S, inkZ);
    animGroup.add(inkstone);
    inkstoneGeo.dispose();

    const poolGeo = makeRoundedBox(inkW - 0.036 * S, 0.006 * S, inkD - 0.036 * S, 0.002 * S, 1, 2.2);
    const inkPool = makeMesh('inkstone_liquid_pool', poolGeo, matInk);
    inkPool.position.set(inkX, L.deckTopY + 0.012 * S, inkZ);
    animGroup.add(inkPool);
    poolGeo.dispose();

    const stickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.8));
    const inkstick = makeMesh('scholar_inkstick', stickGeo, matInk);
    inkstick.position.set(inkX + 0.022 * S, L.deckTopY + inkH + 0.001 * S, inkZ - 0.026 * S);
    inkstick.rotation.set(0, -0.32, -0.10);
    animGroup.add(inkstick);
    stickGeo.dispose();

    // 3-Peak Jade Mountain Brush Rest on front-left deck
    const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.056 * S, 0], [0.056 * S, 0], [0.048 * S, 0.024 * S], [0.034 * S, 0.036 * S],
      [0.018 * S, 0.020 * S], [0, 0.046 * S], [-0.018 * S, 0.020 * S],
      [-0.034 * S, 0.034 * S], [-0.048 * S, 0.022 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const brushRest = markNamedPart(makeMesh('jade_mountain_rest', restGeo, matJade));
    brushRest.position.set(-L.baseW * 0.22, L.deckTopY - 0.003 * S, L.baseD * 0.22);
    animGroup.add(brushRest);
    restGeo.dispose();

    // Miniature Brass Water Dropper (Shuicheng) with Jade Bead Stopper
    const rDropper = 0.024 * S;
    const dropperGeo = makeLatheProfile([
      [0, 0], [rDropper * 0.78, 0], [rDropper, 0.014 * S], [rDropper * 0.92, 0.028 * S],
      [rDropper * 0.42, 0.036 * S], [rDropper * 0.48, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const dropperX = -L.baseW * 0.03;
    const dropperZ = L.baseD * 0.24;
    const dropper = markNamedPart(makeMesh('brass_water_dropper', dropperGeo, matBrass));
    dropper.position.set(dropperX, L.deckTopY - 0.003 * S, dropperZ);
    animGroup.add(dropper);
    dropperGeo.dispose();

    makeStrutBetween('water_dropper_spout', [dropperX + rDropper * 0.72, L.deckTopY + 0.020 * S, dropperZ], [dropperX + rDropper * 1.48, L.deckTopY + 0.034 * S, dropperZ], [0.0045 * S, 0.0030 * S], matBrass, {
      embed: 0.004 * S, radialSeg: 8, parent: animGroup
    });

    const rBead = 0.009 * S;
    const stopper = makeMesh('water_dropper_stopper', new THREE.SphereGeometry(rBead, 10, 8), matJade, false);
    stopper.position.set(dropperX, L.deckTopY + 0.043 * S, dropperZ);
    animGroup.add(stopper);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crossbarY + 0.126 * S, L.pillarZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY * 0.5, 0],
    halfExtents: [L.baseW * 0.52, L.deckTopY * 0.5, L.baseD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckTopY + (L.pillarH + 0.09 * S) * 0.5, L.pillarZ],
    halfExtents: [L.crossbarHalfW, (L.pillarH + 0.09 * S) * 0.5, 0.048 * S],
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