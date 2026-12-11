// Asset: gunsmith_workbench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial-grade gunsmithing crafting bench with sliding tool drawers, cast-iron vise, hinged parts case, and optional pegboard tool rack.

export const meta = {
  id: 'gunsmith_workbench',
  name: 'Gunsmith Workbench',
  pack: 'crafting_resource',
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
  affordances: ['crafting_station', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['workbench', 'gunsmith', 'crafting', 'armory', 'tools', 'industrial', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary rubberized assembly mat center for weapons, tools, or craftable items',
    interior_socket: 'Inside top sliding tool drawer for small parts, kits, or pickups',
    slot_1: 'Lower timber storage shelf bay for crates, cases, or resource bundles',
    top_stack: 'Upper canopy shelf or side tabletop surface for extra props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'armory_oak',
      options: ['armory_oak', 'tactical_steel', 'frontier_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.30,
      max: 1.86,
      step: 0.14
    },
    hasPegboardRack: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Armory Oak Workbench',
      values: { colorway: 'armory_oak', accentColor: '', benchWidth: 1.56, hasPegboardRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Frontier Bench',
      values: { colorway: 'frontier_walnut', accentColor: '', benchWidth: 1.30, hasPegboardRack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tactical Master Armory',
      values: { colorway: 'tactical_steel', accentColor: '', benchWidth: 1.86, hasPegboardRack: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Workshop',
      values: { colorway: 'armory_oak', accentColor: '#FF9E2C', benchWidth: 1.60, hasPegboardRack: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Steel Bench',
      values: { colorway: 'tactical_steel', accentColor: '#00E5FF', benchWidth: 1.56, hasPegboardRack: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'armory_ammo_crate',
    'workshop_tool_chest',
    'portable_anvil_stand',
    'industrial_work_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['armory_oak', 'tactical_steel', 'frontier_walnut'], 'armory_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.30, 1.86, 1.56);
  const hasPegboardRack = options.hasPegboardRack !== undefined ? Boolean(options.hasPegboardRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasPegboardRack, openAmount, nightMode, scale: S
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
    armory_oak:      { wood: '#9C6B3F', iron: '#383F48', steel: '#B8C4D0', brass: '#D4A24C', paint: '#485B4C', mat: '#323A36', leather: '#5A3A22', glow: '#FF9E2C' },
    tactical_steel:  { wood: '#525A66', iron: '#2A2F38', steel: '#C2CDD8', brass: '#C87D4B', paint: '#364454', mat: '#242830', leather: '#3C3634', glow: '#00E5FF' },
    frontier_walnut: { wood: '#6E4726', iron: '#33363C', steel: '#A5AEB8', brass: '#DCA84A', paint: '#6B3A2E', mat: '#3A322C', leather: '#6C4226', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.armory_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const benchW = benchWidth * S;
  const benchH = 0.84 * S;
  const benchD = 0.78 * S;
  const topThick = 0.068 * S;
  const footH = 0.044 * S;
  const legW = 0.064 * S;
  const legInsetX = 0.082 * S;
  const legInsetZ = 0.078 * S;
  const legH = benchH - topThick - footH + 0.016 * S;
  const apronH = 0.088 * S;
  const cabW = Math.max(0.42 * S, benchW * 0.34);
  const cabH = benchH - topThick - footH - 0.08 * S;
  const cabD = benchD - legInsetZ * 2 - 0.02 * S;
  const cabX = -(benchW * 0.5 - legInsetX - cabW * 0.5 - 0.028 * S);
  const cabBotY = footH + 0.06 * S;
  const drawerW = cabW - 0.064 * S;
  const drawerTopH = cabH * 0.36;
  const drawerBotH = cabH * 0.44;
  const drawerD = cabD - 0.05 * S;
  const drawerStroke = 0.28 * S;
  const shelfY = footH + 0.16 * S;
  const shelfThick = 0.034 * S;
  const shelfLeftX = benchW * 0.5 - legInsetX;
  const shelfRightX = cabX + cabW * 0.5 + 0.01 * S;
  const shelfW = Math.max(0.45 * S, shelfLeftX - shelfRightX);
  const shelfCenterX = (shelfLeftX + shelfRightX) * 0.5;
  const viseX = benchW * 0.5 - 0.17 * S;
  const viseZ = benchD * 0.5 - 0.10 * S;
  const viseStroke = 0.085 * S;
  const rackH = 0.78 * S;
  const rackZ = -benchD * 0.5 + 0.048 * S;

  const L = strictLayout({
    S, benchW, benchH, benchD, topThick, footH, legW, legInsetX, legInsetZ, legH, apronH,
    cabW, cabH, cabD, cabX, cabBotY, drawerW, drawerTopH, drawerBotH, drawerD, drawerStroke,
    shelfY, shelfThick, shelfW, shelfCenterX, viseX, viseZ, viseStroke, rackH, rackZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: weather });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weather });
  const matSteel = makeMat('mat_bench_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
  const matPaint = makeMat('mat_bench_paint', 'primary_surface', { color: pal.paint, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36, weathering: weather });
  const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', { color: pal.mat, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matLeather = makeMat('mat_bench_leather', 'cloth_accent', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
  const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.armory_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_paint) matByName.mat_bench_paint.color.set(p.paint);
    if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.mat);
    if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
    if (matByName.mat_bench_glow) {
      matByName.mat_bench_glow.color.set(g);
      setDayEmissive(matByName.mat_bench_glow, g, 0.22);
      setNightEmissive(matByName.mat_bench_glow, g, 1.55);
    }
  });

  // --- PRIMARY: Butcher-block tabletop, steel edge guards, 4-leg frame & apron ---
  const topSlabGeo = makeRoundedBox(L.benchW, L.topThick, L.benchD, 0.018 * S, 2, smooth);
  const topSlab = markNamedPart(makeMesh('bench_tabletop', topSlabGeo, matWood));
  topSlab.position.set(0, L.benchH - L.topThick * 0.5, 0);
  animGroup.add(topSlab);
  topSlabGeo.dispose();

  const edgeFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.014 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const edgeFront = makeMesh('bench_edge_guard_front', edgeFrontGeo, matIron);
  edgeFront.position.set(0, L.benchH - L.topThick * 0.5, L.benchD * 0.5 + 0.002 * S);
  const edgeBack = makeMesh('bench_edge_guard_back', edgeFrontGeo, matIron);
  edgeBack.position.set(0, L.benchH - L.topThick * 0.5, -L.benchD * 0.5 - 0.002 * S);
  animGroup.add(edgeFront, edgeBack);
  edgeFrontGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  for (const [bi, bx] of [-0.44, -0.18, 0.18, 0.44].entries()) {
    const bF = makeMesh(`bench_edge_bolt_f_${bi + 1}`, boltGeo, matBrass);
    bF.rotation.x = Math.PI * 0.5;
    bF.position.set(bx * L.benchW, L.benchH - L.topThick * 0.5, L.benchD * 0.5 + 0.011 * S);
    const bB = makeMesh(`bench_edge_bolt_b_${bi + 1}`, boltGeo, matBrass);
    bB.rotation.x = Math.PI * 0.5;
    bB.position.set(bx * L.benchW, L.benchH - L.topThick * 0.5, -L.benchD * 0.5 - 0.011 * S);
    animGroup.add(bF, bB);
  }
  boltGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, L.legW, 0.010 * S, 2, 2.5));
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.018 * S], [0.036 * S, 0.024 * S],
    [0.036 * S, L.footH], [0, L.footH]
  ], 10);
  const legPosX = L.benchW * 0.5 - L.legInsetX;
  const legPosZ = L.benchD * 0.5 - L.legInsetZ;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legPosX;
      const lz = sz * legPosZ;
      const leg = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matIron));
      leg.position.set(lx, L.footH + L.legH * 0.5 - 0.004 * S, lz);
      const foot = makeMesh(`bench_foot_${tag}`, footPadGeo, matRubber);
      foot.position.set(lx, 0, lz);
      animGroup.add(leg, foot);
    }
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideTopY = L.benchH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const sideApron = makeMesh(`bench_apron_side_${sideTag}`, makeRoundedBox(0.034 * S, L.apronH, L.benchD - L.legInsetZ * 2, 0.006 * S, 1, 2.5), matIron);
    sideApron.position.set(sx * legPosX, sideTopY, 0);
    animGroup.add(sideApron);

    makeStrutBetween(
      `bench_stretcher_side_${sideTag}`,
      [sx * legPosX, L.shelfY, -legPosZ],
      [sx * legPosX, L.shelfY, legPosZ],
      0.018 * S, matIron, { parent: animGroup, embed: 0.016 * S }
    );
  }
  legGeo.dispose();
  footPadGeo.dispose();

  const apronY = L.benchH - L.topThick - L.apronH * 0.5 + 0.006 * S;
  const frontApron = makeMesh('bench_apron_front', makeRoundedBox(L.benchW - L.legInsetX * 2, L.apronH * 0.72, 0.032 * S, 0.006 * S, 1, 2.5), matIron);
  frontApron.position.set(0, apronY + L.apronH * 0.14, legPosZ);
  animGroup.add(frontApron);

  // Rear structural panel & diagonal X-braces (rich BACK 3/4 view)
  const rearPanelH = L.benchH - L.topThick - L.shelfY - 0.02 * S;
  const rearPanel = markNamedPart(makeMesh(
    'bench_rear_service_panel',
    makeRecessedPanel(L.benchW - L.legInsetX * 2 - 0.03 * S, rearPanelH, 0.038 * S, 0.042 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
    matIron
  ));
  rearPanel.position.set(0, L.shelfY + rearPanelH * 0.5, -legPosZ + 0.006 * S);
  animGroup.add(rearPanel);

  makeStrutBetween('bench_rear_brace_a', [-legPosX + 0.02 * S, L.shelfY + 0.03 * S, -legPosZ - 0.012 * S], [legPosX - 0.02 * S, apronY - 0.02 * S, -legPosZ - 0.012 * S], 0.013 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('bench_rear_brace_b', [legPosX - 0.02 * S, L.shelfY + 0.03 * S, -legPosZ - 0.012 * S], [-legPosX + 0.02 * S, apronY - 0.02 * S, -legPosZ - 0.012 * S], 0.013 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

  // Lower timber storage shelf (+X bay)
  const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', makeRoundedBox(L.shelfW, L.shelfThick, L.benchD - L.legInsetZ * 2 - 0.03 * S, 0.009 * S, 2, 2.5), matWood));
  lowerShelf.position.set(L.shelfCenterX, L.shelfY, 0);
  animGroup.add(lowerShelf);
  makeStrutBetween('bench_lower_rail_front', [L.cabX + L.cabW * 0.5, L.shelfY - 0.012 * S, legPosZ], [legPosX, L.shelfY - 0.012 * S, legPosZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.016 * S });

  // --- SECONDARY: Recessed 2-Drawer Steel Tool Cabinet (-X side) + Prismatic Slide Drawers ---
  const cabBodyGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.028 * S, L.cabD * 0.84, 0.010 * S, { upAxis: '+z' });
  const cabBody = markNamedPart(makeMesh('bench_tool_cabinet', cabBodyGeo, matPaint));
  cabBody.position.set(L.cabX, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabBody);
  cabBodyGeo.dispose();

  const cabPlinth = makeMesh('bench_cabinet_plinth', makeRoundedBox(L.cabW - 0.016 * S, 0.056 * S, L.cabD - 0.016 * S, 0.008 * S, 1, 2.5), matIron);
  cabPlinth.position.set(L.cabX, L.cabBotY - 0.024 * S, 0);
  animGroup.add(cabPlinth);

  const drawerTopY = L.cabBotY + L.cabH - L.drawerTopH * 0.5 - 0.044 * S;
  const drawerBotY = L.cabBotY + L.drawerBotH * 0.5 + 0.042 * S;
  const drawerFrontZ = L.cabD * 0.5;

  // Top sliding drawer (with interior tools)
  const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.cabX, drawerTopY, drawerFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', [0, 0, 0], [0, 0, openAmount * L.drawerStroke]);
  const drawerTopBox = markNamedPart(makeMesh('drawer_top_box', makeRecessedPanel(L.drawerW, L.drawerTopH, L.drawerD, 0.016 * S, L.drawerTopH * 0.78, 0.005 * S, { upAxis: '+y' }), matIron));
  drawerTopBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerTopFace = makeMesh('drawer_top_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerTopH + 0.016 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matPaint);
  drawerTopFace.position.set(0, 0, 0.006 * S);
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.42, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const drawerTopPull = makeMesh('drawer_top_pull', pullGeo, matBrass);
  drawerTopPull.position.set(0, 0.008 * S, 0.026 * S);
  drawerTopOff.add(drawerTopBox, drawerTopFace, drawerTopPull);

  // Organized tools resting inside top drawer cavity
  const rodGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.drawerW * 0.74, 8);
  for (const [ri, rz] of [-0.10, -0.15, -0.20].entries()) {
    const rod = makeMesh(`drawer_cleaning_rod_${ri + 1}`, rodGeo, ri === 1 ? matBrass : matSteel);
    rod.rotation.z = Math.PI * 0.5;
    rod.position.set(0, -L.drawerTopH * 0.28, rz * S);
    drawerTopOff.add(rod);
  }
  rodGeo.dispose();

  const oilBottleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.048 * S], [0.010 * S, 0.062 * S], [0.010 * S, 0.082 * S], [0, 0.082 * S]
  ], 10);
  const drawerOil = makeMesh('drawer_oil_bottle', oilBottleGeo, matBrass);
  drawerOil.position.set(L.drawerW * 0.24, -L.drawerTopH * 0.34, -0.34 * S);
  drawerTopOff.add(drawerOil);
  oilBottleGeo.dispose();

  // Bottom sliding drawer
  const drawerBotPivot = markNamedPart(mountPivotAtLocal('drawer_bot_pivot', animGroup, [L.cabX, drawerBotY, drawerFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke * 0.75] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bot_offset', [0, 0, 0], [0, 0, openAmount * L.drawerStroke * 0.38]);
  const drawerBotBox = markNamedPart(makeMesh('drawer_bot_box', makeRecessedPanel(L.drawerW, L.drawerBotH, L.drawerD, 0.018 * S, L.drawerBotH * 0.78, 0.005 * S, { upAxis: '+y' }), matIron));
  drawerBotBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerBotFace = makeMesh('drawer_bot_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerBotH + 0.016 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matPaint);
  drawerBotFace.position.set(0, 0, 0.006 * S);
  const drawerBotPull = makeMesh('drawer_bot_pull', pullGeo, matBrass);
  drawerBotPull.position.set(0, 0.012 * S, 0.026 * S);
  drawerBotOff.add(drawerBotBox, drawerBotFace, drawerBotPull);
  pullGeo.dispose();

  // --- SECONDARY: Heavy Cast-Iron Bench Vise (Front-Left +X, +Z) ---
  const viseBase = markNamedPart(makeMesh('bench_vise_base', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.20 * S, 0.010 * S, 2, 2.5)), matPaint));
  viseBase.position.set(L.viseX, L.benchH + 0.016 * S, L.viseZ - 0.03 * S);
  const viseFixedJaw = makeMesh('bench_vise_fixed_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.115 * S, 0.072 * S, 0.012 * S, 2, 2.4)), matPaint);
  viseFixedJaw.position.set(L.viseX, L.benchH + 0.082 * S, L.viseZ - 0.068 * S);
  const viseAnvil = makeMesh('bench_vise_anvil', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.064 * S, 0.008 * S, 2, 2.5)), matSteel);
  viseAnvil.position.set(L.viseX, L.benchH + 0.088 * S, L.viseZ - 0.118 * S);
  const visePadFixed = makeMesh('bench_vise_pad_fixed', makeRoundedBox(0.142 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
  visePadFixed.position.set(L.viseX, L.benchH + 0.116 * S, L.viseZ - 0.028 * S);
  animGroup.add(viseBase, viseFixedJaw, viseAnvil, visePadFixed);

  const viseJawPivot = markNamedPart(mountPivotAtLocal('vise_jaw_pivot', animGroup, [L.viseX, L.benchH + 0.082 * S, L.viseZ + 0.012 * S], {
    role: 'vise_clamp',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.viseStroke] },
    defaultOpenRatio: openAmount
  }));
  const viseJawOff = makeOffsetGroup(viseJawPivot, 'vise_jaw_offset', [0, 0, 0], [0, 0, openAmount * L.viseStroke]);
  const viseSlideBeam = makeMesh('bench_vise_slide_beam', makeRoundedBox(0.056 * S, 0.042 * S, 0.18 * S, 0.008 * S, 1, 2.5), matSteel);
  viseSlideBeam.position.set(0, -0.022 * S, -0.065 * S);
  const viseFrontJaw = markNamedPart(makeMesh('bench_vise_front_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.115 * S, 0.054 * S, 0.012 * S, 2, 2.4)), matPaint));
  viseFrontJaw.position.set(0, 0, 0.012 * S);
  const visePadFront = makeMesh('bench_vise_pad_front', makeRoundedBox(0.142 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
  visePadFront.position.set(0, 0.034 * S, -0.016 * S);
  const screwBossGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.048 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]], 10);
  const viseScrewBoss = makeMesh('bench_vise_screw_boss', screwBossGeo, matSteel);
  viseScrewBoss.rotation.x = Math.PI * 0.5;
  viseScrewBoss.position.set(0, -0.014 * S, 0.034 * S);
  screwBossGeo.dispose();
  const viseHandleBar = makeMesh('bench_vise_handle_bar', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.19 * S, 8), matSteel);
  viseHandleBar.rotation.z = Math.PI * 0.5;
  viseHandleBar.position.set(0, -0.014 * S, 0.072 * S);
  const knobGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const [ki, kx] of [-0.095, 0.095].entries()) {
    const k = makeMesh(`bench_vise_knob_${ki + 1}`, knobGeo, matBrass);
    k.position.set(kx * S, -0.014 * S, 0.072 * S);
    viseJawOff.add(k);
  }
  knobGeo.dispose();
  viseJawOff.add(viseSlideBeam, viseFrontJaw, visePadFront, viseScrewBoss, viseHandleBar);

  // --- SECONDARY: Rubberized Assembly Mat + Blueprint Schematic Decal + Maintenance Cradle ---
  const matW = L.benchW * 0.46;
  const matD = L.benchD * 0.56;
  const workMat = markNamedPart(makeMesh('bench_assembly_mat', makeRoundedBox(matW, 0.012 * S, matD, 0.005 * S, 1, 2.6), matRubber));
  workMat.position.set(0.02 * S, L.benchH + 0.005 * S, 0.04 * S);
  animGroup.add(workMat);

  const matSchematicDecal = makeCanvasDecal('mat_bench_schematic_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.45)';
    ctx2d.lineWidth = 2;
    for (let x = 24; x < w - 24; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 20); ctx2d.lineTo(x, h - 20); ctx2d.stroke();
    }
    for (let y = 24; y < h - 24; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(20, y); ctx2d.lineTo(w - 20, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CAL. BENCH // SPEC 04', 28, 46, w - 56);
    ctx2d.strokeStyle = '#98C1D9';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(42, 72, w * 0.52, h * 0.42);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.78, h * 0.52, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.78 - 44, h * 0.52); ctx2d.lineTo(w * 0.78 + 44, h * 0.52);
    ctx2d.moveTo(w * 0.78, h * 0.52 - 44); ctx2d.lineTo(w * 0.78, h * 0.52 + 44);
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.04, transparent: false });

  mountSurfaceDecal('bench_mat_schematic', workMat, matSchematicDecal, [matW * 0.88, matD * 0.82], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Twin V-block wooden maintenance cradle on work mat
  const cradleGroup = makeGroup('bench_cradle_group');
  cradleGroup.position.set(0.02 * S, L.benchH + 0.011 * S, -0.02 * S);
  cradleGroup.rotation.y = (rand() - 0.5) * 0.06;
  const cradleRail = makeMesh('bench_cradle_rail', makeRoundedBox(0.42 * S, 0.024 * S, 0.092 * S, 0.007 * S, 2, 2.5), matWood);
  cradleRail.position.set(0, 0.012 * S, 0);
  cradleGroup.add(cradleRail);

  const vBlockPts = [
    [-0.042 * S, 0], [0.042 * S, 0], [0.042 * S, 0.088 * S],
    [0.022 * S, 0.088 * S], [0, 0.046 * S], [-0.022 * S, 0.088 * S], [-0.042 * S, 0.088 * S]
  ];
  const vBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vBlockPts, 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const [vi, vx] of [-0.145, 0.145].entries()) {
    const vBlock = makeMesh(`bench_cradle_vblock_${vi + 1}`, vBlockGeo, matLeather);
    vBlock.position.set(vx * S, 0.022 * S, 0);
    cradleGroup.add(vBlock);
  }
  vBlockGeo.dispose();
  animGroup.add(cradleGroup);

  // --- SECONDARY: Hinged Metal Parts & Cleaning Case (Right Tabletop -X) ---
  const caseW = 0.24 * S;
  const caseH = 0.072 * S;
  const caseD = 0.16 * S;
  const caseX = -(L.benchW * 0.5 - 0.22 * S);
  const caseZ = 0.08 * S;
  const caseBase = markNamedPart(makeMesh('parts_case_base', makeRecessedPanel(caseW, caseH, caseD, 0.016 * S, caseH * 0.72, 0.006 * S, { upAxis: '+y' }), matIron));
  caseBase.position.set(caseX, L.benchH + caseH * 0.5 - 0.004 * S, caseZ);
  animGroup.add(caseBase);

  const vialGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.046 * S, 8);
  for (const [vi, vx] of [-0.055, 0, 0.055].entries()) {
    const vial = makeMesh(`parts_case_vial_${vi + 1}`, vialGeo, vi === 1 ? matSteel : matBrass);
    vial.position.set(caseX + vx * S, L.benchH + 0.032 * S, caseZ);
    animGroup.add(vial);
  }
  vialGeo.dispose();

  const ammoLidPivot = markNamedPart(mountPivotAtLocal('ammo_lid_pivot', animGroup, [caseX, L.benchH + caseH - 0.004 * S, caseZ - caseD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const ammoLidOff = makeOffsetGroup(ammoLidPivot, 'ammo_lid_offset', { rot: [-openAmount * 1.35, 0, 0] });
  const caseLidMesh = makeMesh('parts_case_lid', bakeConvexEdgeHighlight(makeRoundedBox(caseW + 0.008 * S, 0.022 * S, caseD + 0.008 * S, 0.007 * S, 2, 2.5)), matPaint);
  caseLidMesh.position.set(0, 0.010 * S, caseD * 0.5);
  const caseClasp = makeMesh('parts_case_clasp', makeRoundedBox(0.038 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.6), matBrass);
  caseClasp.position.set(0, -0.006 * S, caseD + 0.006 * S);
  ammoLidOff.add(caseLidMesh, caseClasp);

  // --- TERTIARY: Lower Shelf Supply Crate & Solvent Can (Sum-of-Radii Spaced) ---
  const shelfTopY = L.shelfY + L.shelfThick * 0.5;
  const crateW = Math.min(0.36 * S, L.shelfW * 0.50);
  const crateH = 0.22 * S;
  const crateD = 0.28 * S;
  const crateX = L.shelfCenterX - L.shelfW * 0.16;
  const supplyCrate = markNamedPart(makeMesh('bench_supply_crate', makeRecessedPanel(crateW, crateH, crateD, 0.028 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }), matWood));
  supplyCrate.position.set(crateX, shelfTopY + crateH * 0.5 - 0.004 * S, 0.02 * S);
  supplyCrate.rotation.y = 0.04;
  animGroup.add(supplyCrate);

  const canR = 0.068 * S;
  const canX = crateX + crateW * 0.5 + canR + 0.045 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [canR, 0], [canR, 0.19 * S], [canR * 0.88, 0.21 * S],
    [0.020 * S, 0.21 * S], [0.020 * S, 0.24 * S], [0, 0.24 * S]
  ], 12);
  const solventCan = makeMesh('bench_solvent_can', canGeo, matPaint);
  solventCan.position.set(canX, shelfTopY - 0.004 * S, -0.04 * S);
  animGroup.add(solventCan);
  canGeo.dispose();

  // --- CONDITIONAL STRUCTURE: Upper Pegboard Tool Rack, Hanging Tools & Work Lamp ---
  let rackShelfTopY = L.benchH;
  if (hasPegboardRack) {
    const rackGroup = makeGroup('bench_pegboard_assembly');
    const postH = L.rackH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, postH, 0.048 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const post = markNamedPart(makeMesh(`rack_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matIron));
      post.position.set(sx * (L.benchW * 0.5 - 0.068 * S), L.benchH + postH * 0.5 - 0.012 * S, L.rackZ);
      rackGroup.add(post);
    }
    postGeo.dispose();

    const pegW = L.benchW - 0.16 * S;
    const pegH = L.rackH * 0.72;
    const pegY = L.benchH + pegH * 0.5 + 0.08 * S;
    const pegBoard = markNamedPart(makeMesh(
      'rack_pegboard_panel',
      makeRecessedPanel(pegW, pegH, 0.036 * S, 0.034 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
      matIron
    ));
    pegBoard.position.set(0, pegY, L.rackZ);
    rackGroup.add(pegBoard);

    const matPegDecal = makeCanvasDecal('mat_rack_pegboard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A3038';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#12161B';
      for (let y = 52; y < h - 18; y += 22) {
        for (let x = 22; x < w - 22; x += 22) {
          ctx2d.beginPath();
          ctx2d.arc(x, y, 3.6, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(16, 12, w - 32, 26);
      ctx2d.fillStyle = '#1B2026';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARMORY WORKSTATION // TOOL RACK', w * 0.5, 31, w - 48);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.25, transparent: false });

    mountSurfaceDecal('rack_pegboard_grid', pegBoard, matPegDecal, [pegW - 0.08 * S, pegH - 0.08 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.016 * S,
      surfaceOffset: 0.0035 * S,
      parent: rackGroup
    });

    // Overhead canopy shelf & recessed LED task light bar
    const canopyW = L.benchW - 0.04 * S;
    const canopyD = 0.24 * S;
    const canopyY = L.benchH + postH - 0.018 * S;
    rackShelfTopY = canopyY + 0.020 * S;
    const canopyShelf = markNamedPart(makeMesh('rack_canopy_shelf', makeRoundedBox(canopyW, 0.040 * S, canopyD, 0.010 * S, 2, 2.5), matWood));
    canopyShelf.position.set(0, canopyY, L.rackZ + canopyD * 0.34);
    rackGroup.add(canopyShelf);

    const lightHousing = makeMesh('rack_light_housing', makeRoundedBox(canopyW * 0.68, 0.024 * S, 0.054 * S, 0.006 * S, 1, 2.5), matIron);
    lightHousing.position.set(0, canopyY - 0.026 * S, L.rackZ + canopyD * 0.54);
    const lightTube = markNamedPart(makeMesh('rack_light_tube', makeRoundedBox(canopyW * 0.62, 0.014 * S, 0.028 * S, 0.006 * S, 1, 2.6), matGlow, false));
    lightTube.position.set(0, canopyY - 0.036 * S, L.rackZ + canopyD * 0.54);
    rackGroup.add(lightHousing, lightTube);

    // Hanging tools mounted flush against pegboard (+Z face)
    const toolZ = L.rackZ + 0.026 * S;
    // 1. Open-end wrenches (left side)
    for (const [wi, wx] of [-0.36, -0.27].entries()) {
      const wLen = (0.24 - wi * 0.04) * S;
      const shaft = makeMesh(`rack_wrench_${wi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, wLen, 0.012 * S, 0.004 * S, 1, 2.5)), matSteel);
      shaft.position.set(wx * pegW, pegY + 0.02 * S, toolZ);
      const head = makeMesh(`rack_wrench_head_${wi + 1}`, new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 10, Math.PI * 1.45), matSteel);
      head.position.set(wx * pegW, pegY + 0.02 * S + wLen * 0.52, toolZ);
      head.rotation.z = Math.PI * 0.25;
      rackGroup.add(shaft, head);
    }

    // 2. Rubber-head gunsmith mallet (center-left)
    const malletX = -0.06 * pegW;
    const malletHandle = makeMesh('rack_mallet_handle', makeRoundedBox(0.022 * S, 0.24 * S, 0.022 * S, 0.007 * S, 1, 2.5), matWood);
    malletHandle.position.set(malletX, pegY - 0.02 * S, toolZ + 0.008 * S);
    const malletHead = makeMesh('rack_mallet_head', makeRoundedBox(0.11 * S, 0.056 * S, 0.052 * S, 0.012 * S, 2, 2.4), matRubber);
    malletHead.position.set(malletX, pegY + 0.10 * S, toolZ + 0.012 * S);
    rackGroup.add(malletHandle, malletHead);

    // 3. Brass caliper / carpenter square (center-right)
    const sqX = 0.16 * pegW;
    const sqVert = makeMesh('rack_square_vert', makeRoundedBox(0.026 * S, 0.22 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    sqVert.position.set(sqX, pegY - 0.01 * S, toolZ);
    const sqHorz = makeMesh('rack_square_horz', makeRoundedBox(0.14 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    sqHorz.position.set(sqX + 0.058 * S, pegY + 0.088 * S, toolZ);
    rackGroup.add(sqVert, sqHorz);

    // 4. Precision screwdriver rack (right side)
    const sdBarX = 0.34 * pegW;
    const sdBar = makeMesh('rack_screwdriver_bar', makeRoundedBox(0.18 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.5), matIron);
    sdBar.position.set(sdBarX, pegY + 0.03 * S, toolZ + 0.006 * S);
    rackGroup.add(sdBar);
    const sdBladeGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.12 * S, 6);
    const sdGripGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.5);
    for (const [si, sx] of [-0.055, 0, 0.055].entries()) {
      const grip = makeMesh(`rack_sd_grip_${si + 1}`, sdGripGeo, si === 1 ? matBrass : matPaint);
      grip.position.set(sdBarX + sx * S, pegY + 0.072 * S, toolZ + 0.012 * S);
      const blade = makeMesh(`rack_sd_blade_${si + 1}`, sdBladeGeo, matSteel);
      blade.position.set(sdBarX + sx * S, pegY - 0.024 * S, toolZ + 0.012 * S);
      rackGroup.add(grip, blade);
    }
    sdBladeGeo.dispose();
    sdGripGeo.dispose();

    // Articulated side task lamp mounted to upper-left post
    const lampX = L.benchW * 0.5 - 0.08 * S;
    const lampBaseY = L.benchH + postH * 0.62;
    makeStrutBetween('rack_lamp_arm_low', [lampX, lampBaseY, L.rackZ + 0.01 * S], [lampX + 0.05 * S, lampBaseY + 0.16 * S, L.rackZ + 0.14 * S], 0.010 * S, matBrass, { parent: rackGroup });
    makeStrutBetween('rack_lamp_arm_up', [lampX + 0.05 * S, lampBaseY + 0.16 * S, L.rackZ + 0.14 * S], [lampX - 0.09 * S, lampBaseY + 0.12 * S, L.rackZ + 0.29 * S], 0.009 * S, matBrass, { parent: rackGroup });
    const shadeGeo = makeLatheProfile([
      [0, 0.085 * S], [0.028 * S, 0.085 * S], [0.078 * S, 0], [0.068 * S, 0], [0.022 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const lampShade = makeMesh('rack_lamp_shade', shadeGeo, matPaint);
    lampShade.position.set(lampX - 0.10 * S, lampBaseY + 0.045 * S, L.rackZ + 0.30 * S);
    lampShade.rotation.set(0.28, 0, 0.24);
    const lampBulb = makeMesh('rack_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    lampBulb.position.set(lampX - 0.10 * S, lampBaseY + 0.068 * S, L.rackZ + 0.30 * S);
    rackGroup.add(lampShade, lampBulb);
    shadeGeo.dispose();

    // Top shelf caliper box prop
    const topBox = makeMesh('rack_top_caliper_box', makeRoundedBox(0.24 * S, 0.052 * S, 0.14 * S, 0.008 * S, 2, 2.5), matLeather);
    topBox.position.set(-L.benchW * 0.24, rackShelfTopY + 0.024 * S, L.rackZ + canopyD * 0.34);
    topBox.rotation.y = 0.08;
    rackGroup.add(topBox);

    animGroup.add(rackGroup);
    addAutoCollider(rackGroup, { name: 'col_bench_pegboard', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

  // --- SOCKETS & PRIMARY COLLIDER ---
  addSocket('tabletop_center', animGroup, [0.02 * S, L.benchH + 0.011 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'tool', 'prop_small']
  });
  addSocket('interior_socket', drawerTopOff, [0, -L.drawerTopH * 0.22, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.shelfCenterX, shelfTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [
    hasPegboardRack ? L.benchW * 0.18 : -(L.benchW * 0.32),
    hasPegboardRack ? rackShelfTopY : L.benchH,
    hasPegboardRack ? L.rackZ + 0.08 * S : -0.14 * S
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([topSlab, cabBody, lowerShelf], {
    name: 'col_bench_base',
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