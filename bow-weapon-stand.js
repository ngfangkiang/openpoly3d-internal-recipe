// Asset: bow_weapon_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Armory bow weapon stand with recessed sliding supply drawer, recurve bows, and side quiver.
// Rig: hinge_mechanism (prismatic_slide supply drawer) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'bow_weapon_stand',
  name: 'Bow Weapon Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_storage', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'bow', 'weapon_rack', 'archery', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary bow cradle rest for ranged or melee weapons',
    slot_2: 'Center bow cradle rest for ranged or melee weapons',
    slot_3: 'Right bow cradle rest for ranged or melee weapons',
    quiver_slot: 'Side upright bracket for mounting an arrow quiver or utility pouch',
    interior_socket: 'Inside lower sliding supply drawer for bowstrings, wax, or small pickups',
    top_stack: 'Top center of the arched armory header for lanterns or small status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_oak',
      options: ['ranger_oak', 'royal_armory', 'ironwood_crypt']
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.42,
      step: 0.05
    },
    bowCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasQuiver: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drawerOpen: {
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
      label: 'Ranger Oak Bow Stand',
      values: { colorway: 'ranger_oak', standWidth: 1.12, bowCount: 3, hasQuiver: true, drawerOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Bow Field Stand',
      values: { colorway: 'ironwood_crypt', standWidth: 0.88, bowCount: 1, hasQuiver: false, drawerOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Armory Rack',
      values: { colorway: 'royal_armory', standWidth: 1.42, bowCount: 3, hasQuiver: true, drawerOpen: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Sentinel Night Rack',
      values: { colorway: 'ironwood_crypt', standWidth: 1.15, bowCount: 2, hasQuiver: true, drawerOpen: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Bow Display Frame',
      values: { colorway: 'royal_armory', standWidth: 1.05, bowCount: 2, hasQuiver: false, drawerOpen: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'elven_recurve_bow',
    'leather_arrow_quiver',
    'armory_sword_rack',
    'archery_straw_target'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_oak', 'royal_armory', 'ironwood_crypt'], 'ranger_oak');
  const standWidth = clamp(options.standWidth, 0.88, 1.42, 1.12);
  const bowCount = clampInt(options.bowCount, 1, 3, 3);
  const hasQuiver = options.hasQuiver !== undefined ? Boolean(options.hasQuiver) : true;
  const drawerOpen = clamp(options.drawerOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, standWidth, bowCount, hasQuiver, drawerOpen, nightMode, scale: scaleVal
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
    ranger_oak: {
      wood: '#8E5C34',
      woodDark: '#5B381E',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      bowWood: '#B87B44',
      fletch: '#3B8C5A',
      string: '#E8DEC8',
      gem: '#FF9E2C'
    },
    royal_armory: {
      wood: '#6E4224',
      woodDark: '#472916',
      iron: '#3E4452',
      brass: '#E4B64E',
      leather: '#7C2D36',
      bowWood: '#C48A47',
      fletch: '#C93B4B',
      string: '#F2E7D3',
      gem: '#FF3B6B'
    },
    ironwood_crypt: {
      wood: '#4D3D34',
      woodDark: '#332824',
      iron: '#2B303A',
      brass: '#9BA6B8',
      leather: '#3A3330',
      bowWood: '#7E6C5E',
      fletch: '#2F6FD6',
      string: '#D4DAE3',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_oak;

  const S = scaleVal;
  const baseW = standWidth * S;
  const baseH = 0.25 * S;
  const baseD = 0.44 * S;
  const footH = 0.042 * S;
  const plinthTopY = footH + baseH;

  const pillarW = 0.095 * S;
  const pillarD = 0.095 * S;
  const pillarH = 1.24 * S;
  const pillarX = baseW * 0.41;
  const pillarZ = -0.04 * S;
  const topBarY = plinthTopY + pillarH - 0.04 * S;
  const upperRailY = plinthTopY + pillarH * 0.72;
  const midBraceY = plinthTopY + pillarH * 0.44;
  const lowerRailY = plinthTopY + pillarH * 0.16;
  const innerSpanW = pillarX * 2 - pillarW * 0.72;

  const bayBorder = 0.042 * S;
  const bayRecessD = baseD * 0.64;
  const drawerW = baseW - bayBorder * 2 - 0.022 * S;
  const drawerH = baseH - bayBorder * 2 - 0.020 * S;
  const drawerD = bayRecessD - 0.018 * S;
  const drawerSlideMax = drawerD * 0.72;
  const drawerCenterY = footH + baseH * 0.5;
  const drawerFrontZ = baseD * 0.5 - 0.006 * S;

  const rQuiver = 0.068 * S;
  const quiverH = 0.52 * S;
  const quiverX = pillarX + pillarW * 0.5 + rQuiver + 0.026 * S;
  const quiverBaseY = plinthTopY + 0.18 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthTopY,
    pillarW, pillarD, pillarH, pillarX, pillarZ,
    topBarY, upperRailY, midBraceY, lowerRailY, innerSpanW,
    bayBorder, bayRecessD, drawerW, drawerH, drawerD, drawerSlideMax, drawerCenterY, drawerFrontZ,
    rQuiver, quiverH, quiverX, quiverBaseY,
    bowCount, hasQuiver: hasQuiver ? 1 : 0,
    smooth: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_stand_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matBowWood = makeMat('mat_bow_wood', 'primary_surface', {
    color: pal.bowWood, roughness: 0.52, metalness: 0.04, microKind: 'wood'
  });
  const matFletch = makeMat('mat_fletching', 'cloth_accent', {
    color: pal.fletch, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matString = makeMat('mat_bowstring', 'secondary_trim', {
    color: pal.string, roughness: 0.82, metalness: 0.0
  });
  const matGem = makeMat('mat_crest_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.15,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_oak;
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_leather) matByName.mat_stand_leather.color.set(p.leather);
    if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.bowWood);
    if (matByName.mat_fletching) matByName.mat_fletching.color.set(p.fletch);
    if (matByName.mat_bowstring) matByName.mat_bowstring.color.set(p.string);
    if (matByName.mat_crest_gem) {
      matByName.mat_crest_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_crest_gem, p.gem, 0.18);
      setNightEmissive(matByName.mat_crest_gem, p.gem, 1.45);
    }
  });

  // 1. Base plinth with hollow front drawer bay + iron feet & corner brackets
  const plinthGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.bayBorder, L.bayRecessD, 0.014 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036 * S, 0.032 * S, L.baseD + 0.036 * S, 0.010 * S, { segments: 2, smoothness: L.smooth }));
  const plinthCap = markNamedPart(makeMesh('stand_plinth_cap', plinthCapGeo, matWoodDark));
  plinthCap.position.set(0, L.plinthTopY + 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.014 * S, { segments: 2, smoothness: 2.6, taper: 0.84 }));
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH - 0.016 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const strap = makeMesh(`stand_corner_strap_${tag}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(strap);

      const rivet = makeMesh(`stand_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerStrapGeo.dispose();

  // 2. Sliding Supply Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerCenterY, L.drawerFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: drawerOpen
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, drawerOpen * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.007 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('supply_drawer_box', drawerBoxGeo, matWoodDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.026 * S, 0.008 * S, { segments: 2, smoothness: L.smooth }));
  const drawerFace = makeMesh('supply_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.004 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullBackplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.012 * S, 0.005 * S, 1, 2.8));
  const pullBackplate = makeMesh('drawer_pull_plate', pullBackplateGeo, matBrass);
  pullBackplate.position.set(0, 0, 0.019 * S);
  drawerOffset.add(pullBackplate);
  pullBackplateGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 14);
  const pullRing = makeMesh('drawer_pull_ring', pullRingGeo, matBrass);
  pullRing.rotation.x = Math.PI * 0.18;
  pullRing.position.set(0, -0.012 * S, 0.032 * S);
  drawerOffset.add(pullRing);
  pullRingGeo.dispose();

  // Interior drawer storytelling items (spare coiled string + wax block + 2 broadheads)
  const coilGeo = new THREE.TorusGeometry(0.052 * S, 0.010 * S, 8, 14);
  const spareCoil = makeMesh('drawer_spare_bowstring', coilGeo, matString);
  spareCoil.rotation.x = Math.PI * 0.5;
  spareCoil.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, -L.drawerD * 0.48);
  drawerOffset.add(spareCoil);
  coilGeo.dispose();

  const waxGeo = makeRoundedBox(0.075 * S, 0.034 * S, 0.052 * S, 0.009 * S, 2, 2.2);
  const waxBlock = makeMesh('drawer_wax_block', waxGeo, matBrass);
  waxBlock.rotation.y = 0.24;
  waxBlock.position.set(L.drawerW * 0.20, -L.drawerH * 0.14, -L.drawerD * 0.44);
  drawerOffset.add(waxBlock);
  waxGeo.dispose();

  const broadheadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (const [bi, bx, bz] of [[1, 0.02, -0.36], [2, 0.07, -0.56]]) {
    const bh = makeMesh(`drawer_broadhead_${bi}`, broadheadGeo, matIron);
    bh.scale.set(0.65, 0.38, 1.55);
    bh.rotation.y = 0.4 * bi;
    bh.position.set(bx * S, -L.drawerH * 0.18, L.drawerD * bz);
    drawerOffset.add(bh);
  }
  broadheadGeo.dispose();

  // 3. Twin Upright Pillars, Collars, Finials & Rear Buttress Struts
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 0.86 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.032 * S, 0.055 * S, L.pillarD + 0.032 * S, 0.010 * S, { segments: 2, smoothness: 2.4 }));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.018 * S, 0.044 * S, L.pillarD + 0.018 * S, 0.008 * S, 1, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.052 * S, 0.022 * S],
    [0.028 * S, 0.042 * S],
    [0.042 * S, 0.078 * S],
    [0.018 * S, 0.118 * S],
    [0, 0.132 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;

    const pillar = markNamedPart(makeMesh(`stand_pillar_${tag}`, pillarGeo, matWood));
    pillar.position.set(px, L.plinthTopY + L.pillarH * 0.5 - 0.012 * S, L.pillarZ);
    animGroup.add(pillar);

    const baseCollar = makeMesh(`pillar_base_collar_${tag}`, collarGeo, matWoodDark);
    baseCollar.position.set(px, L.plinthTopY + 0.038 * S, L.pillarZ);
    animGroup.add(baseCollar);

    const midBand = makeMesh(`pillar_iron_band_${tag}`, bandGeo, matIron);
    midBand.position.set(px, L.upperRailY, L.pillarZ);
    animGroup.add(midBand);

    const finial = makeMesh(`pillar_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.plinthTopY + L.pillarH - 0.018 * S, L.pillarZ);
    animGroup.add(finial);

    // Rear angled buttress strut for back-3/4 visual strength
    makeStrutBetween(
      `pillar_buttress_${tag}`,
      [px, L.plinthTopY + 0.02 * S, -L.baseD * 0.39],
      [px, L.midBraceY + 0.06 * S, L.pillarZ - L.pillarD * 0.22],
      [0.024 * S, 0.018 * S],
      matWoodDark,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    // Front iron Gusset bracket
    makeStrutBetween(
      `pillar_front_gusset_${tag}`,
      [px, L.plinthTopY + 0.02 * S, L.baseD * 0.32],
      [px, L.lowerRailY - 0.02 * S, L.pillarZ + L.pillarD * 0.25],
      [0.016 * S, 0.013 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pillarGeo.dispose(); collarGeo.dispose(); bandGeo.dispose(); finialGeo.dispose();

  // 4. Arched Header Beam, Crest Shield, Gem & Archery Plaque Decal
  const archHalfW = L.pillarX + L.pillarW * 0.16;
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-archHalfW, -0.045 * S],
    [-archHalfW * 0.55, 0.020 * S],
    [0, 0.092 * S],
    [archHalfW * 0.55, 0.020 * S],
    [archHalfW, -0.045 * S],
    [archHalfW, -0.105 * S],
    [archHalfW * 0.52, -0.045 * S],
    [0, -0.012 * S],
    [-archHalfW * 0.52, -0.045 * S],
    [-archHalfW, -0.105 * S]
  ], 0.068 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const archMesh = markNamedPart(makeMesh('stand_top_arch', archGeo, matWoodDark));
  archMesh.position.set(0, L.topBarY, L.pillarZ);
  animGroup.add(archMesh);
  archGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0.075 * S],
    [0.085 * S, 0.075 * S],
    [0.072 * S, -0.045 * S],
    [0, -0.102 * S],
    [-0.072 * S, -0.045 * S]
  ], 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const crestMesh = markNamedPart(makeMesh('stand_armory_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.topBarY + 0.022 * S, L.pillarZ + 0.042 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const crestGem = markNamedPart(makeMesh('stand_crest_gem', gemGeo, matGem, false));
  crestGem.scale.set(0.88, 1.25, 0.65);
  crestGem.position.set(0, L.topBarY + 0.018 * S, L.pillarZ + 0.062 * S);
  animGroup.add(crestGem);
  gemGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.082 * S, 0.022 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
  const plaqueMesh = makeMesh('stand_back_plaque', plaqueGeo, matWood);
  plaqueMesh.position.set(0, L.topBarY + 0.022 * S, L.pillarZ - 0.040 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matArmoryDecal = makeCanvasDecal('mat_armory_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3C2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(46, h - 26);
    ctx2d.lineTo(w - 46, 26);
    ctx2d.moveTo(w - 46, h - 26);
    ctx2d.lineTo(46, 26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHERY', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('stand_armory_emblem', plaqueMesh, matArmoryDecal, [0.28 * S, 0.066 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Horizontal Cradle Rails & Rear Cross-Brace
  const upperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.05 * S, 0.064 * S, 0.054 * S, 0.010 * S, { segments: 2, smoothness: L.smooth }));
  const upperRail = markNamedPart(makeMesh('stand_upper_rail', upperRailGeo, matWood));
  upperRail.position.set(0, L.upperRailY, L.pillarZ + 0.012 * S);
  animGroup.add(upperRail);
  upperRailGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.05 * S, 0.068 * S, 0.062 * S, 0.010 * S, { segments: 2, smoothness: L.smooth }));
  const lowerRail = markNamedPart(makeMesh('stand_lower_rail', lowerRailGeo, matWood));
  lowerRail.position.set(0, L.lowerRailY, L.pillarZ + 0.018 * S);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const midBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.04 * S, 0.052 * S, 0.036 * S, 0.008 * S, { segments: 2, smoothness: L.smooth }));
  const midBrace = makeMesh('stand_rear_mid_brace', midBraceGeo, matWoodDark);
  midBrace.position.set(0, L.midBraceY, L.pillarZ - 0.022 * S);
  animGroup.add(midBrace);
  midBraceGeo.dispose();

  // Rear brass bolts on the mid-brace
  for (const bx of [-L.pillarX * 0.85, 0, L.pillarX * 0.85]) {
    const bolt = makeMesh(`mid_brace_bolt_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    bolt.position.set(bx, L.midBraceY, L.pillarZ - 0.042 * S);
    animGroup.add(bolt);
  }
  rivetGeo.dispose();

  // 6. Bow Cradle Hooks + Mounted Stylized Recurve Bows
  const slotXs = [];
  if (bowCount === 1) {
    slotXs.push(0);
  } else {
    const usableSpan = L.innerSpanW * 0.72;
    for (let i = 0; i < bowCount; i++) {
      const t = i / (bowCount - 1);
      slotXs.push((t - 0.5) * usableSpan);
    }
  }

  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [0, 0, -0.016 * S],
    [0, -0.004 * S, 0.035 * S],
    [0, -0.018 * S, 0.072 * S],
    [0, 0.004 * S, 0.098 * S],
    [0, 0.032 * S, 0.106 * S]
  ], [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 10, 8));

  const lowerCupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.088 * S, 0.009 * S, { segments: 2, smoothness: 2.4 }));
  const saddlePadGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.036 * S, 0.006 * S, 1, 2.2);

  // Recurve bow shared geometry (vertical along Y, belly curves toward +Z)
  const bowHalfH = 0.54 * S;
  const bowCurvePts = [
    [0, -bowHalfH, -0.062 * S],
    [0, -bowHalfH * 0.82, 0.010 * S],
    [0, -bowHalfH * 0.56, 0.068 * S],
    [0, -bowHalfH * 0.28, 0.092 * S],
    [0, 0, 0.072 * S],
    [0, bowHalfH * 0.28, 0.092 * S],
    [0, bowHalfH * 0.56, 0.068 * S],
    [0, bowHalfH * 0.82, 0.010 * S],
    [0, bowHalfH, -0.062 * S]
  ];
  const bowRadii = [
    0.009 * S, 0.013 * S, 0.017 * S, 0.020 * S,
    0.023 * S,
    0.020 * S, 0.017 * S, 0.013 * S, 0.009 * S
  ];
  const bowStaveGeo = makeTaperedTube(bowCurvePts, bowRadii, 22, 10, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1]
  });
  const bowGripGeo = makeRoundedBox(0.038 * S, 0.16 * S, 0.044 * S, 0.012 * S, { segments: 2, smoothness: 2.4 });
  const bowCollarGeo = new THREE.TorusGeometry(0.021 * S, 0.006 * S, 8, 12);

  const bowCenterY = (L.upperRailY + L.lowerRailY) * 0.5 + 0.04 * S;
  const bowBaseZ = L.pillarZ + 0.105 * S;

  for (let i = 0; i < slotXs.length; i++) {
    const sx = slotXs[i];
    const slotNum = i + 1;

    // Upper forged hook + leather pad
    const hook = makeMesh(`bow_upper_hook_${slotNum}`, hookGeo, matIron);
    hook.position.set(sx, L.upperRailY + 0.004 * S, L.pillarZ + 0.028 * S);
    animGroup.add(hook);

    const pad = makeMesh(`bow_hook_pad_${slotNum}`, saddlePadGeo, matLeather);
    pad.position.set(sx, L.upperRailY - 0.004 * S, L.pillarZ + 0.095 * S);
    animGroup.add(pad);

    // Lower wooden rest bracket
    const lowerCup = makeMesh(`bow_lower_rest_${slotNum}`, lowerCupGeo, matWoodDark);
    lowerCup.position.set(sx, L.lowerRailY + 0.006 * S, L.pillarZ + 0.068 * S);
    animGroup.add(lowerCup);

    // Mounted recurve bow
    const bowGroup = new THREE.Group();
    bowGroup.name = `recurve_bow_${slotNum}`;
    const microYaw = (rand() - 0.5) * 0.06;
    bowGroup.position.set(sx, bowCenterY, bowBaseZ);
    bowGroup.rotation.set(-0.04, microYaw, 0);
    animGroup.add(bowGroup);

    const stave = markNamedPart(makeMesh(`bow_stave_${slotNum}`, bowStaveGeo, matBowWood));
    bowGroup.add(stave);

    const grip = makeMesh(`bow_grip_${slotNum}`, bowGripGeo, matLeather);
    grip.position.set(0, 0, 0.072 * S);
    bowGroup.add(grip);

    for (const cy of [-0.088 * S, 0.088 * S]) {
      const cTag = cy > 0 ? 'top' : 'bot';
      const collar = makeMesh(`bow_collar_${slotNum}_${cTag}`, bowCollarGeo, matBrass);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(0, cy, 0.079 * S);
      bowGroup.add(collar);
    }

    // Taut bowstring bridging upper and lower nocks
    makeStrutBetween(
      `bow_string_${slotNum}`,
      [0, -bowHalfH + 0.012 * S, -0.056 * S],
      [0, bowHalfH - 0.012 * S, -0.056 * S],
      [0.0032 * S, 0.0032 * S],
      matString,
      { embed: 0.006 * S, radialSeg: 6, shadow: false, parent: bowGroup }
    );

    addSocket(`slot_${slotNum}`, animGroup, [sx, bowCenterY, bowBaseZ + 0.072 * S], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee']
    });
  }

  hookGeo.dispose(); lowerCupGeo.dispose(); saddlePadGeo.dispose();
  bowStaveGeo.dispose(); bowGripGeo.dispose(); bowCollarGeo.dispose();

  // 7. Optional Side Leather Quiver & 5 Fletched Arrows
  if (hasQuiver) {
    const quiverGeo = makeLatheProfile([
      [0, 0],
      [L.rQuiver * 0.72, 0],
      [L.rQuiver * 0.80, 0.04 * S],
      [L.rQuiver * 0.92, L.quiverH * 0.55],
      [L.rQuiver * 1.04, L.quiverH * 0.92],
      [L.rQuiver * 1.12, L.quiverH],
      [L.rQuiver * 0.94, L.quiverH],
      [L.rQuiver * 0.82, L.quiverH * 0.82],
      [0, L.quiverH * 0.82]
    ], 16);
    const quiverMesh = markNamedPart(makeMesh('side_arrow_quiver', quiverGeo, matLeather));
    quiverMesh.position.set(L.quiverX, L.quiverBaseY, L.pillarZ + 0.012 * S);
    animGroup.add(quiverMesh);
    quiverGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(L.rQuiver * 0.98, 0.009 * S, 8, 16);
    for (const [bi, byFrac] of [[1, 0.22], [2, 0.84]]) {
      const by = L.quiverBaseY + L.quiverH * byFrac;
      const band = makeMesh(`quiver_brass_band_${bi}`, qBandGeo, matBrass);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(L.quiverX, by, L.pillarZ + 0.012 * S);
      animGroup.add(band);

      // Solid iron mounting bracket bridging upright pillar to quiver
      makeStrutBetween(
        `quiver_mount_bracket_${bi}`,
        [L.pillarX + L.pillarW * 0.25, by, L.pillarZ + 0.012 * S],
        [L.quiverX - L.rQuiver * 0.65, by, L.pillarZ + 0.012 * S],
        [0.015 * S, 0.014 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
    qBandGeo.dispose();

    // 5 Fletched arrows nested cleanly inside quiver opening
    const fletchGeo = makeBeveledExtrude([
      [0, 0],
      [0.022 * S, 0.014 * S],
      [0.020 * S, 0.082 * S],
      [0, 0.095 * S]
    ], 0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });

    const arrowSeeds = [
      [0.0, 0.0, 0.0, 0.0],
      [0.026, 0.016, 0.06, -0.05],
      [-0.024, 0.020, -0.05, -0.04],
      [0.018, -0.024, 0.05, 0.06],
      [-0.022, -0.018, -0.06, 0.05]
    ];
    for (let ai = 0; ai < arrowSeeds.length; ai++) {
      const [ox, oz, tiltX, tiltZ] = arrowSeeds[ai];
      const aNum = ai + 1;
      const basePt = [L.quiverX + ox * S * 0.65, L.quiverBaseY + L.quiverH * 0.70, L.pillarZ + 0.012 * S + oz * S * 0.65];
      const topPt = [
        L.quiverX + ox * S + Math.sin(tiltZ) * 0.24 * S,
        L.quiverBaseY + L.quiverH + (0.20 + (ai % 2) * 0.035) * S,
        L.pillarZ + 0.012 * S + oz * S + Math.sin(tiltX) * 0.24 * S
      ];

      makeStrutBetween(`quiver_arrow_shaft_${aNum}`, basePt, topPt, [0.006 * S, 0.0055 * S], matBowWood, {
        embed: 0.004 * S, radialSeg: 6, parent: animGroup
      });

      for (let fi = 0; fi < 2; fi++) {
        const vane = makeMesh(`quiver_arrow_fletch_${aNum}_${fi + 1}`, fletchGeo, matFletch, false);
        vane.position.set(topPt[0], topPt[1] - 0.105 * S, topPt[2]);
        vane.rotation.set(tiltX, fi * Math.PI * 0.5 + ai * 0.6, tiltZ);
        animGroup.add(vane);
      }
    }
    fletchGeo.dispose();
  }

  // 8. Additional Semantic Sockets & Analytical Colliders
  addSocket('quiver_slot', animGroup, [L.quiverX, L.quiverBaseY + L.quiverH * 0.5, L.pillarZ + 0.012 * S], [0, 0, 0], {
    accepts: ['ammo_quiver', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.12, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topBarY + 0.10 * S, L.pillarZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_supply_drawer',
    type: 'box',
    parentNode: drawerPivot,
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