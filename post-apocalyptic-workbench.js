// Asset: post_apocalyptic_workbench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Post-Apocalyptic Scrap Workbench with sliding tool drawer, hinged cabinet door, cast-iron vise,
// optional rear pegboard tool gantry, jury-rigged battery pack, and articulating clamp work lamp.

export const meta = {
  id: 'post_apocalyptic_workbench',
  name: 'Post-Apocalyptic Scrap Workbench',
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
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'customizable_colorway'],
  sceneTags: ['post_apocalyptic', 'workbench', 'crafting', 'wasteland', 'scrap', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Main tabletop crafting area for weapons, tools, or scrap assemblies',
    interior_socket: 'Inside sliding steel tool drawer for small pickups or spare parts',
    slot_1: 'Lower slatted storage shelf for fuel cans, crates, or battery packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wasteland_rust',
      options: ['wasteland_rust', 'bunker_olive', 'raider_hazard']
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
      max: 1.80,
      step: 0.06
    },
    hasToolRack: {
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
      label: 'Wasteland Scrap Bench',
      values: { colorway: 'wasteland_rust', accentColor: '', benchWidth: 1.56, hasToolRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bunker Table',
      values: { colorway: 'bunker_olive', accentColor: '', benchWidth: 1.30, hasToolRack: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Raider Workshop',
      values: { colorway: 'raider_hazard', accentColor: '', benchWidth: 1.80, hasToolRack: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Shift Bunker Bench',
      values: { colorway: 'bunker_olive', accentColor: '#00E5FF', benchWidth: 1.62, hasToolRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Field Bench',
      values: { colorway: 'raider_hazard', accentColor: '#FF9E2C', benchWidth: 1.44, hasToolRack: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scrap_metal_tool_chest',
    'wasteland_welding_cart',
    'jerrycan_fuel_cluster',
    'salvaged_floodlight_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wasteland_rust', 'bunker_olive', 'raider_hazard'], 'wasteland_rust');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.30, 1.80, 1.56);
  const hasToolRack = options.hasToolRack !== undefined ? Boolean(options.hasToolRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasToolRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    wasteland_rust: {
      wood: '#7E5739', steel: '#5B4942', iron: '#3A4048', brass: '#C89242',
      hazard: '#C94732', rubber: '#2C2F34', glow: '#FF9E2C'
    },
    bunker_olive: {
      wood: '#6E533B', steel: '#4D5B49', iron: '#343C42', brass: '#BFA054',
      hazard: '#D49A2A', rubber: '#272C2B', glow: '#00E5FF'
    },
    raider_hazard: {
      wood: '#66432B', steel: '#484D56', iron: '#2F333A', brass: '#D6A23E',
      hazard: '#E0A82E', rubber: '#25262A', glow: '#FF5E2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.wasteland_rust;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const benchW = benchWidth * S;
  const benchD = 0.78 * S;
  const footH = 0.036 * S;
  const tableThick = 0.082 * S;
  const tableTopY = 0.86 * S;
  const tableBotY = tableTopY - tableThick;
  const legW = 0.076 * S;
  const legX = benchW * 0.5 - 0.075 * S;
  const legZ = benchD * 0.5 - 0.075 * S;
  const legH = tableBotY - footH + 0.015 * S;
  const shelfY = 0.22 * S;
  const shelfThick = 0.036 * S;
  const shelfTopY = shelfY + shelfThick * 0.5;

  const cabW = Math.min(0.56 * S, benchW * 0.38);
  const cabD = benchD - 0.14 * S;
  const cabX = legX - legW * 0.5 - cabW * 0.5 - 0.010 * S;
  const cabZ = 0.0;
  const cabFrontZ = cabZ + cabD * 0.5;
  const cabBorder = 0.032 * S;
  const upperBayH = 0.175 * S;
  const lowerBayH = tableBotY - shelfTopY - upperBayH - 0.014 * S;
  const lowerBayY = shelfTopY + 0.006 * S + lowerBayH * 0.5;
  const upperBayY = shelfTopY + 0.006 * S + lowerBayH + upperBayH * 0.5;
  const drawerW = cabW - cabBorder * 2 - 0.014 * S;
  const drawerH = upperBayH - cabBorder * 2 - 0.012 * S;
  const drawerD = cabD * 0.76;
  const drawerSlideMax = 0.30 * S;
  const doorW = cabW - cabBorder * 2 - 0.010 * S;
  const doorH = lowerBayH - cabBorder * 2 - 0.010 * S;
  const doorThick = 0.026 * S;

  const shelfLeftX = -benchW * 0.24;
  const shelfSpanW = (cabX - cabW * 0.5) - (-legX + legW * 0.5);
  const rackH = 0.72 * S;
  const rackZ = -benchD * 0.5 + 0.046 * S;
  const lampBaseX = -benchW * 0.42;
  const lampBaseZ = -benchD * 0.5 + 0.095 * S;
  const lampHeadX = lampBaseX + 0.16 * S;
  const lampHeadY = tableTopY + (hasToolRack ? 0.62 * S : 0.48 * S);
  const lampHeadZ = lampBaseZ + 0.22 * S;

  const L = strictLayout({
    S, benchW, benchD, footH, tableThick, tableTopY, tableBotY,
    legW, legX, legZ, legH, shelfY, shelfThick, shelfTopY,
    cabW, cabD, cabX, cabZ, cabFrontZ, cabBorder,
    upperBayH, lowerBayH, lowerBayY, upperBayY,
    drawerW, drawerH, drawerD, drawerSlideMax, doorW, doorH, doorThick,
    shelfLeftX, shelfSpanW, rackH, rackZ,
    lampBaseX, lampBaseZ, lampHeadX, lampHeadY, lampHeadZ, hasToolRack
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bench_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.78,
    weathering: 'subtle', microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bench_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_bench_hazard', 'primary_surface', {
    color: pal.hazard, roughness: 0.44, metalness: 0.16, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_bench_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: '#9FD8F0', roughness: 0.12, metalness: 0.18,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wasteland_rust;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_hazard) matByName.mat_bench_hazard.color.set(p.hazard);
    if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
    if (matByName.mat_bench_glow) {
      matByName.mat_bench_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bench_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bench_glow, gHex, 1.45);
    }
  });

  const benchFrameGroup = makeGroup('bench_frame_group');
  animGroup.add(benchFrameGroup);

  // --- Primary Tabletop & Bolted Steel Frame ---
  const topSlabGeo = makeRoundedBox(L.benchW, L.tableThick, L.benchD, 0.016 * S, 2, smooth);
  const topSlab = markNamedPart(makeMesh('workbench_tabletop', topSlabGeo, matWood));
  topSlab.position.set(0, L.tableTopY - L.tableThick * 0.5, 0);
  benchFrameGroup.add(topSlab);
  topSlabGeo.dispose();

  const edgeRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.022 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rim = makeMesh(`tabletop_rim_${tag}`, edgeRimGeo, matIron);
    rim.position.set(0, L.tableTopY - L.tableThick * 0.52, sz * (L.benchD * 0.5 + 0.004 * S));
    benchFrameGroup.add(rim);
  }
  edgeRimGeo.dispose();

  const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, L.benchD + 0.016 * S, 0.006 * S, 1, 2.8));
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const sRim = makeMesh(`tabletop_side_rim_${tag}`, sideRimGeo, matIron);
    sRim.position.set(sx * (L.benchW * 0.5 + 0.004 * S), L.tableTopY - L.tableThick * 0.52, 0);
    benchFrameGroup.add(sRim);
  }
  sideRimGeo.dispose();

  // Welded steel work-plate patch on left half of tabletop
  const plateW = L.benchW * 0.42;
  const plateD = L.benchD * 0.72;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.014 * S, plateD, 0.004 * S, 1, 2.8));
  const steelPatch = markNamedPart(makeMesh('tabletop_steel_patch', plateGeo, matSteel));
  steelPatch.position.set(-L.benchW * 0.22, L.tableTopY + 0.004 * S, 0.02 * S);
  benchFrameGroup.add(steelPatch);
  plateGeo.dispose();

  // Blueprint / schematic decal on right tabletop surface
  const matBlueprintDecal = makeCanvasDecal('mat_blueprint_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#203E58';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(180,225,255,0.28)';
    ctx2d.lineWidth = 2;
    for (let x = 24; x < w; x += 28) { ctx2d.beginPath(); ctx2d.moveTo(x, 12); ctx2d.lineTo(x, h - 12); ctx2d.stroke(); }
    for (let y = 24; y < h; y += 28) { ctx2d.beginPath(); ctx2d.moveTo(12, y); ctx2d.lineTo(w - 12, y); ctx2d.stroke(); }
    ctx2d.strokeStyle = '#DDF2FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.54, 48, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeRect(w * 0.56, h * 0.30, w * 0.30, h * 0.44);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MOD-07 SPEC', 26, 48, w - 52);
  }, { width: 384, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('tabletop_blueprint_decal', topSlab, matBlueprintDecal, [0.42 * S, 0.28 * S], {
    face: '+y',
    offsetUV: [L.benchW * 0.16, -0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: benchFrameGroup
  });

  // --- 4 Heavy Legs, Rubber Feet, Stretchers & Rear X-Bracing ---
  const footGeo = makeRoundedBox(0.112 * S, L.footH, 0.112 * S, 0.010 * S, 1, 2.6);
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH, L.legW, 0.010 * S, 1, 2.8));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [sxTag, sx] of [['l', -1], ['r', 1]]) {
    for (const [szTag, sz] of [['b', -1], ['f', 1]]) {
      const foot = makeMesh(`bench_foot_${sxTag}_${szTag}`, footGeo, matRubber);
      foot.position.set(sx * L.legX, L.footH * 0.5, sz * L.legZ);
      benchFrameGroup.add(foot);

      const leg = makeMesh(`bench_leg_${sxTag}_${szTag}`, legGeo, matIron);
      leg.position.set(sx * L.legX, L.footH + L.legH * 0.5 - 0.006 * S, sz * L.legZ);
      benchFrameGroup.add(leg);

      const gusset = makeMesh(`bench_gusset_${sxTag}_${szTag}`, gussetGeo, matSteel);
      gusset.position.set(sx * (L.legX - 0.036 * S), L.tableBotY - 0.042 * S, sz * L.legZ);
      benchFrameGroup.add(gusset);

      const bolt = makeMesh(`bench_rim_bolt_${sxTag}_${szTag}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.legX - 0.01 * S), L.tableTopY - L.tableThick * 0.52, sz * (L.benchD * 0.5 + 0.016 * S));
      benchFrameGroup.add(bolt);
    }

    // Side stretcher bars
    const sideStrut = makeMesh(`side_stretcher_${sxTag}`, makeRoundedBox(0.042 * S, 0.046 * S, L.legZ * 2, 0.006 * S, 1, 2.6), matIron);
    sideStrut.position.set(sx * L.legX, L.shelfY, 0);
    benchFrameGroup.add(sideStrut);
  }
  footGeo.dispose(); legGeo.dispose(); gussetGeo.dispose();

  // Front & rear lower cross-bars + rear X-bracing for strong back_34 silhouette
  const crossGeo = makeRoundedBox(L.legX * 2, 0.046 * S, 0.042 * S, 0.006 * S, 1, 2.6);
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const bar = makeMesh(`lower_crossbar_${tag}`, crossGeo, matIron);
    bar.position.set(0, L.shelfY, sz * L.legZ);
    benchFrameGroup.add(bar);
  }
  crossGeo.dispose();

  makeStrutBetween('rear_x_brace_1', [-L.legX, L.shelfY, -L.legZ], [L.legX, L.tableBotY - 0.04 * S, -L.legZ], [0.018 * S, 0.018 * S], matIron, {
    embed: 0.02 * S, parent: benchFrameGroup
  });
  makeStrutBetween('rear_x_brace_2', [L.legX, L.shelfY, -L.legZ], [-L.legX, L.tableBotY - 0.04 * S, -L.legZ], [0.018 * S, 0.018 * S], matIron, {
    embed: 0.02 * S, parent: benchFrameGroup
  });

  // Lower wooden slatted shelf
  const shelfSlabGeo = makeRoundedBox(L.benchW - 0.16 * S, L.shelfThick, L.benchD - 0.16 * S, 0.010 * S, 1, smooth);
  const lowerShelf = markNamedPart(makeMesh('lower_storage_shelf', shelfSlabGeo, matWood));
  lowerShelf.position.set(0, L.shelfY + 0.008 * S, 0);
  benchFrameGroup.add(lowerShelf);
  shelfSlabGeo.dispose();

  // --- Right-Side Two-Bay Hollow Tool Cabinet (Zero Blind Sealed Door!) ---
  const lowerBayGeo = makeRecessedPanel(L.cabW, L.lowerBayH, L.cabD, L.cabBorder, L.cabD * 0.82, 0.008 * S, { face: '+z' });
  const lowerBayMesh = markNamedPart(makeMesh('cabinet_lower_bay', lowerBayGeo, matSteel));
  lowerBayMesh.position.set(L.cabX, L.lowerBayY, L.cabZ);
  benchFrameGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  const upperBayGeo = makeRecessedPanel(L.cabW, L.upperBayH, L.cabD, L.cabBorder, L.cabD * 0.82, 0.008 * S, { face: '+z' });
  const upperBayMesh = markNamedPart(makeMesh('cabinet_upper_bay', upperBayGeo, matSteel));
  upperBayMesh.position.set(L.cabX, L.upperBayY, L.cabZ);
  benchFrameGroup.add(upperBayMesh);
  upperBayGeo.dispose();

  // Interior loot inside lower cabinet bay (visible when door_r_pivot opens)
  const innerCanGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.102 * S, 0.02 * S], [0.102 * S, 0.24 * S],
    [0.088 * S, 0.26 * S], [0.036 * S, 0.26 * S], [0.036 * S, 0.29 * S], [0, 0.29 * S]
  ], 14);
  const innerCan = makeMesh('cabinet_inner_oil_drum', innerCanGeo, matHazard);
  innerCan.position.set(L.cabX - 0.08 * S, L.lowerBayY - L.lowerBayH * 0.5 + L.cabBorder, L.cabZ - 0.02 * S);
  benchFrameGroup.add(innerCan);
  innerCanGeo.dispose();

  const innerPlates = makeMesh('cabinet_inner_scrap_plates', makeRoundedBox(0.16 * S, 0.075 * S, 0.22 * S, 0.008 * S, 1, 2.6), matIron);
  innerPlates.position.set(L.cabX + 0.10 * S, L.lowerBayY - L.lowerBayH * 0.5 + L.cabBorder + 0.036 * S, L.cabZ + 0.02 * S);
  benchFrameGroup.add(innerPlates);

  // --- Articulated Prismatic Sliding Tool Drawer (`drawer_top_pivot`) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.cabX, L.upperBayY, L.cabFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax * 0.85]
  });

  const drawerTrayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('tool_drawer_tray', drawerTrayGeo, matIron));
  drawerTray.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.024 * S, L.upperBayH - 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const drawerFace = makeMesh('tool_drawer_face', drawerFaceGeo, matHazard);
  drawerFace.position.set(0, 0, 0.010 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const handleBar = makeMesh('tool_drawer_handle', makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6), matBrass);
  handleBar.position.set(0, 0, 0.036 * S);
  drawerOffset.add(handleBar);
  for (const sx of [-1, 1]) {
    const hPost = makeMesh(`tool_drawer_hpost_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.4), matIron);
    hPost.position.set(sx * 0.056 * S, 0, 0.024 * S);
    drawerOffset.add(hPost);
  }

  // Interior drawer items (power cell + spare gear)
  const rCell = 0.026 * S;
  const cellGeo = makeLatheProfile([[0, 0], [rCell, 0], [rCell, 0.11 * S], [0, 0.11 * S]], 10);
  const drawerCell = makeMesh('drawer_power_cell', cellGeo, matGlow, false);
  drawerCell.rotation.z = Math.PI * 0.5;
  drawerCell.position.set(0.06 * S, -L.drawerH * 0.18, -L.drawerD * 0.35);
  drawerOffset.add(drawerCell);
  cellGeo.dispose();

  const gearPts = makeCogPoints(8, 0.044 * S, 0.032 * S, 0.45);
  const drawerGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.016 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
  const drawerGear = makeMesh('drawer_spare_gear', drawerGearGeo, matBrass);
  drawerGear.position.set(-0.07 * S, -L.drawerH * 0.28, -L.drawerD * 0.42);
  drawerOffset.add(drawerGear);
  drawerGearGeo.dispose();

  // --- Articulated Hinged Lower Cabinet Door (`door_r_pivot`) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.cabX + L.doorW * 0.5, L.lowerBayY, L.cabFrontZ + 0.006 * S], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.15, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.006 * S, 1, 2.8));
  const doorPanel = markNamedPart(makeMesh('cabinet_door_panel', doorPanelGeo, matSteel));
  doorPanel.position.set(-L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Louver vents + brass handle on cabinet door
  const louverGeo = makeRoundedBox(L.doorW * 0.62, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`cabinet_door_louver_${i + 1}`, louverGeo, matIron);
    lv.position.set(-L.doorW * 0.5, L.doorH * 0.22 - i * 0.036 * S, L.doorThick + 0.004 * S);
    lv.rotation.x = 0.24;
    doorOffset.add(lv);
  }
  louverGeo.dispose();

  const doorHandle = makeMesh('cabinet_door_handle', makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.6), matBrass);
  doorHandle.position.set(-L.doorW + 0.048 * S, 0.02 * S, L.doorThick + 0.014 * S);
  doorOffset.add(doorHandle);

  // Hazard warning decal on lower cabinet door
  const matHazardDecal = makeCanvasDecal('mat_hazard_door_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26292E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A82E';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0); ctx2d.lineTo(x + 24 - h, h); ctx2d.lineTo(x - h, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#202226';
    ctx2d.fillRect(28, 22, w - 56, h - 44);
    ctx2d.fillStyle = '#F5C445';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SCRAP BAY 04', w * 0.5, h * 0.5 + 10, w - 72);
  }, { width: 256, height: 96, roughness: 0.52, metalness: 0.14 });
  mountSurfaceDecal('cabinet_door_hazard_decal', doorPanel, matHazardDecal, [L.doorW * 0.72, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // --- Lower Shelf Salvaged Props (Fuel Jerrycan + Bolted Scrap Crate) ---
  const jerryGroup = makeGroup('shelf_jerrycan_group');
  const jerryW = 0.16 * S;
  const jerryH = 0.34 * S;
  const jerryD = 0.28 * S;
  const jerryBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(jerryW, jerryH, jerryD, 0.020 * S, 2, 2.3));
  const jerryBody = makeMesh('shelf_jerrycan_body', jerryBodyGeo, matHazard);
  jerryBody.position.set(0, jerryH * 0.5, 0);
  jerryGroup.add(jerryBody);
  jerryBodyGeo.dispose();

  const jerryHandle = makeMesh('shelf_jerrycan_handle', makeRoundedBox(0.036 * S, 0.042 * S, 0.15 * S, 0.010 * S, 1, 2.4), matHazard);
  jerryHandle.position.set(0, jerryH + 0.016 * S, -0.02 * S);
  jerryGroup.add(jerryHandle);

  const jerryCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 10);
  const jerryCap = makeMesh('shelf_jerrycan_cap', jerryCapGeo, matBrass);
  jerryCap.position.set(0, jerryH - 0.006 * S, 0.085 * S);
  jerryCap.rotation.x = 0.25;
  jerryGroup.add(jerryCap);
  jerryCapGeo.dispose();

  jerryGroup.position.set(-L.legX + 0.20 * S, L.shelfTopY + 0.004 * S, 0.06 * S);
  jerryGroup.rotation.y = 0.18 + (rand() - 0.5) * 0.08;
  benchFrameGroup.add(jerryGroup);

  const crateW = 0.34 * S;
  const crateH = 0.24 * S;
  const crateD = 0.30 * S;
  const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.012 * S, 1, 2.6));
  const scrapCrate = makeMesh('shelf_scrap_crate', crateGeo, matSteel);
  scrapCrate.position.set(-L.legX + 0.52 * S, L.shelfTopY + crateH * 0.5 + 0.004 * S, -0.04 * S);
  scrapCrate.rotation.y = -0.09 + (rand() - 0.5) * 0.06;
  benchFrameGroup.add(scrapCrate);
  crateGeo.dispose();

  // --- Cast-Iron Bench Vise (Front-Left Hero Focal Point) ---
  const viseGroup = markNamedPart(makeGroup('bench_vise_group'));
  viseGroup.position.set(-L.benchW * 0.36, L.tableTopY, L.benchD * 0.5 - 0.075 * S);
  benchFrameGroup.add(viseGroup);

  const viseBase = makeMesh('vise_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.16 * S, 0.008 * S, 1, 2.8)), matIron);
  viseBase.position.set(0, 0.010 * S, 0);
  viseGroup.add(viseBase);

  const viseRearJaw = makeMesh('vise_rear_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.115 * S, 0.056 * S, 0.010 * S, 1, 2.6)), matHazard);
  viseRearJaw.position.set(0, 0.076 * S, -0.026 * S);
  viseGroup.add(viseRearJaw);

  const viseFrontJaw = makeMesh('vise_front_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.105 * S, 0.046 * S, 0.010 * S, 1, 2.6)), matHazard);
  viseFrontJaw.position.set(0, 0.072 * S, 0.064 * S);
  viseGroup.add(viseFrontJaw);

  const viseSlide = makeMesh('vise_slide_rail', makeRoundedBox(0.058 * S, 0.044 * S, 0.16 * S, 0.006 * S, 1, 2.6), matIron);
  viseSlide.position.set(0, 0.052 * S, 0.012 * S);
  viseGroup.add(viseSlide);

  const rSpindle = 0.016 * S;
  const spindleGeo = makeLatheProfile([[0, 0], [rSpindle, 0], [rSpindle, 0.08 * S], [rSpindle * 1.4, 0.085 * S], [rSpindle * 1.4, 0.11 * S], [0, 0.11 * S]], 10);
  const viseSpindle = makeMesh('vise_screw_spindle', spindleGeo, matBrass);
  viseSpindle.rotation.x = Math.PI * 0.5;
  viseSpindle.position.set(0, 0.056 * S, 0.082 * S);
  viseGroup.add(viseSpindle);
  spindleGeo.dispose();

  const viseHandle = makeMesh('vise_t_handle', makeLatheProfile([[0, -0.095 * S], [0.010 * S, -0.095 * S], [0.010 * S, 0.095 * S], [0, 0.095 * S]], 8), matIron);
  viseHandle.rotation.z = Math.PI * 0.5;
  viseHandle.rotation.y = 0.25;
  viseHandle.position.set(0, 0.056 * S, 0.175 * S);
  viseGroup.add(viseHandle);

  // --- Jury-Rigged Battery / Fusion Power Pack (Rear-Right Tabletop) ---
  const batteryGroup = markNamedPart(makeGroup('power_pack_group'));
  batteryGroup.position.set(L.benchW * 0.34, L.tableTopY, -L.benchD * 0.20);
  benchFrameGroup.add(batteryGroup);

  const batW = 0.26 * S;
  const batH = 0.20 * S;
  const batD = 0.18 * S;
  const batBody = makeMesh('power_pack_casing', bakeConvexEdgeHighlight(makeRoundedBox(batW, batH, batD, 0.014 * S, 2, 2.5)), matSteel);
  batBody.position.set(0, batH * 0.5 - 0.004 * S, 0);
  batteryGroup.add(batBody);

  const batCap = makeMesh('power_pack_top_cap', makeRoundedBox(batW + 0.012 * S, 0.028 * S, batD + 0.012 * S, 0.008 * S, 1, 2.6), matRubber);
  batCap.position.set(0, batH - 0.008 * S, 0);
  batteryGroup.add(batCap);

  // Glowing power cell core embedded in battery front
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.11 * S, 8)));
  const batCore = makeMesh('power_pack_glow_core', coreGeo, matGlow, false);
  batCore.position.set(-0.068 * S, batH * 0.48, batD * 0.5 - 0.004 * S);
  batteryGroup.add(batCore);
  coreGeo.dispose();

  // Analog round voltmeter gauge with circular canvas decal
  const rGauge = 0.044 * S;
  const gaugeBezelGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.026 * S], [0, 0.026 * S]], 16);
  const gaugeBezel = makeMesh('power_pack_gauge_bezel', gaugeBezelGeo, matBrass);
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0.052 * S, batH * 0.52, batD * 0.5 - 0.004 * S);
  batteryGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_voltmeter_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#EFE6CE';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2B2F36';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B3B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.25, Math.PI * 0.10); ctx2d.stroke();
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22); ctx2d.stroke();
    ctx2d.fillStyle = '#222';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('12V', cx, cy + h * 0.26, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });
  mountSurfaceDecal('power_pack_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.76, rGauge * 1.76], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeBezel
  });

  // Twin copper terminals + power cable running toward the lamp
  for (const [tTag, tx] of [['l', -0.065 * S], ['r', 0.065 * S]]) {
    const term = makeMesh(`battery_terminal_${tTag}`, makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 10), matBrass);
    term.position.set(tx, batH + 0.004 * S, 0);
    batteryGroup.add(term);
  }
  const cableGeo = makeTaperedTube([
    [L.benchW * 0.34 - 0.065 * S, L.tableTopY + batH + 0.026 * S, -L.benchD * 0.20],
    [L.benchW * 0.16, L.tableTopY + 0.05 * S, -L.benchD * 0.40],
    [-L.benchW * 0.12, L.tableTopY + 0.04 * S, -L.benchD * 0.44],
    [L.lampBaseX, L.tableTopY + 0.06 * S, L.lampBaseZ]
  ], 0.012 * S, 18, 8);
  const powerCable = makeMesh('bench_power_cable', cableGeo, matRubber);
  benchFrameGroup.add(powerCable);
  cableGeo.dispose();

  // --- Articulated Salvaged Goose-Neck Clamp Work Lamp (`lamp_head_pivot`) ---
  const lampBaseMesh = makeMesh('work_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.088 * S, 0.010 * S, 1, 2.6)), matIron);
  lampBaseMesh.position.set(L.lampBaseX, L.tableTopY + 0.026 * S, L.lampBaseZ);
  benchFrameGroup.add(lampBaseMesh);

  const lampArmGeo = makeTaperedTube([
    [L.lampBaseX, L.tableTopY + 0.045 * S, L.lampBaseZ],
    [L.lampBaseX - 0.04 * S, L.tableTopY + 0.32 * S, L.lampBaseZ - 0.03 * S],
    [L.lampHeadX - 0.05 * S, L.lampHeadY + 0.08 * S, L.lampHeadZ - 0.08 * S],
    [L.lampHeadX, L.lampHeadY, L.lampHeadZ]
  ], [0.015 * S, 0.013 * S, 0.012 * S, 0.014 * S], 18, 8);
  const lampArm = makeMesh('work_lamp_gooseneck', lampArmGeo, matBrass);
  benchFrameGroup.add(lampArm);
  lampArmGeo.dispose();

  const lampPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [L.lampHeadX, L.lampHeadY, L.lampHeadZ], {
    role: 'lamp_aim',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const lampOffset = makeOffsetGroup(lampPivot, 'lamp_head_offset', { rot: [0.35, 0.22, -0.18] });

  const shadeGeo = makeLatheProfile([
    [0, 0.065 * S], [0.032 * S, 0.065 * S], [0.048 * S, 0.042 * S],
    [0.105 * S, -0.038 * S], [0.112 * S, -0.055 * S], [0.098 * S, -0.055 * S],
    [0.088 * S, -0.034 * S], [0.034 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const lampShade = markNamedPart(makeMesh('work_lamp_shade', shadeGeo, matHazard));
  lampOffset.add(lampShade);
  shadeGeo.dispose();

  const rBulb = 0.036 * S;
  const lampBulb = makeMesh('work_lamp_bulb', new THREE.SphereGeometry(rBulb, 12, 10), matGlow, false);
  lampBulb.position.set(0, -0.012 * S, 0);
  lampOffset.add(lampBulb);

  const lampLens = makeMesh('work_lamp_lens', new THREE.CylinderGeometry(0.088 * S, 0.094 * S, 0.012 * S, 14), matGlass, false);
  lampLens.position.set(0, -0.044 * S, 0);
  lampOffset.add(lampLens);

  // --- Optional Rear Pegboard Gantry & Hanging Tools (`hasToolRack` Structure Knob) ---
  let rackGroup = null;
  if (L.hasToolRack) {
    rackGroup = markNamedPart(makeGroup('tool_rack_gantry_group'));
    animGroup.add(rackGroup);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.rackH + 0.06 * S, 0.056 * S, 0.008 * S, 1, 2.8));
    for (const [pTag, sx] of [['l', -1], ['r', 1]]) {
      const post = makeMesh(`rack_upright_${pTag}`, postGeo, matIron);
      post.position.set(sx * (L.benchW * 0.5 - 0.075 * S), L.tableTopY + L.rackH * 0.5 - 0.02 * S, L.rackZ);
      rackGroup.add(post);
    }
    postGeo.dispose();

    const pegW = L.benchW - 0.19 * S;
    const pegH = L.rackH * 0.72;
    const pegY = L.tableTopY + L.rackH * 0.52;
    const pegGeo = makeRecessedPanel(pegW, pegH, 0.042 * S, 0.038 * S, 0.018 * S, 0.006 * S, { face: '+z' });
    const pegBoard = markNamedPart(makeMesh('pegboard_backpanel', pegGeo, matSteel));
    pegBoard.position.set(0, pegY, L.rackZ);
    rackGroup.add(pegBoard);
    pegGeo.dispose();

    // Rear structural ribs & warning stencil on back of pegboard (back_34 detail!)
    const ribGeo = makeRoundedBox(0.032 * S, pegH - 0.04 * S, 0.020 * S, 0.004 * S, 1, 2.6);
    for (const [rIdx, rx] of [[1, -pegW * 0.25], [2, 0], [3, pegW * 0.25]]) {
      const rib = makeMesh(`pegboard_rear_rib_${rIdx}`, ribGeo, matIron);
      rib.position.set(rx, pegY, L.rackZ - 0.024 * S);
      rackGroup.add(rib);
    }
    ribGeo.dispose();

    // Top overhang shelf on tool rack + ammo tin
    const topRackShelf = makeMesh('rack_top_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.06 * S, 0.034 * S, 0.22 * S, 0.008 * S, 1, 2.6)), matWood);
    topRackShelf.position.set(0, L.tableTopY + L.rackH + 0.012 * S, L.rackZ + 0.065 * S);
    rackGroup.add(topRackShelf);

    const ammoTin = makeMesh('rack_top_ammo_tin', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 0.14 * S, 0.010 * S, 1, 2.6)), matHazard);
    ammoTin.position.set(L.benchW * 0.24, L.tableTopY + L.rackH + 0.095 * S, L.rackZ + 0.065 * S);
    ammoTin.rotation.y = -0.14;
    rackGroup.add(ammoTin);

    // Hanging Salvaged Circular Saw Blade
    const rSaw = 0.095 * S;
    const sawPts = makeCogPoints(14, rSaw, rSaw * 0.78, 0.42);
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
    const sawBlade = makeMesh('rack_hanging_sawblade', sawGeo, matIron);
    sawBlade.position.set(-pegW * 0.26, pegY + 0.03 * S, L.rackZ + 0.028 * S);
    rackGroup.add(sawBlade);
    sawGeo.dispose();

    const sawPeg = makeMesh('rack_saw_peg', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.042 * S, 8), matBrass);
    sawPeg.rotation.x = Math.PI * 0.5;
    sawPeg.position.set(-pegW * 0.26, pegY + 0.03 * S, L.rackZ + 0.022 * S);
    rackGroup.add(sawPeg);

    // Hanging Heavy Wrench
    const wrenchBar = makeMesh('rack_hanging_wrench', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matIron);
    wrenchBar.position.set(0.04 * S, pegY + 0.01 * S, L.rackZ + 0.026 * S);
    wrenchBar.rotation.z = 0.08;
    rackGroup.add(wrenchBar);

    const wrenchJaw = makeMesh('rack_wrench_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.018 * S, 0.008 * S, 1, 2.6)), matIron);
    wrenchJaw.position.set(0.03 * S, pegY + 0.125 * S, L.rackZ + 0.026 * S);
    wrenchJaw.rotation.z = 0.08;
    rackGroup.add(wrenchJaw);

    // Hanging Sledge Hammer
    const hammerHandle = makeMesh('rack_hammer_handle', makeRoundedBox(0.024 * S, 0.26 * S, 0.022 * S, 0.006 * S, 1, 2.4), matWood);
    hammerHandle.position.set(pegW * 0.24, pegY - 0.02 * S, L.rackZ + 0.028 * S);
    hammerHandle.rotation.z = -0.06;
    rackGroup.add(hammerHandle);

    const hammerHead = makeMesh('rack_hammer_head', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.046 * S, 0.008 * S, 1, 2.6)), matIron);
    hammerHead.position.set(pegW * 0.232, pegY + 0.105 * S, L.rackZ + 0.030 * S);
    hammerHead.rotation.z = -0.06;
    rackGroup.add(hammerHead);

    // Front workshop stencil plaque on pegboard
    const matBannerDecal = makeCanvasDecal('mat_workshop_banner_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2C2A27';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D49A2A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SECTOR 7 ARMORY', w * 0.5, h * 0.5 + 12, w - 40);
    }, { width: 384, height: 96, roughness: 0.54, metalness: 0.12 });
    mountSurfaceDecal('rack_front_banner_decal', pegBoard, matBannerDecal, [0.44 * S, 0.095 * S], {
      face: '+z',
      offsetUV: [0, -pegH * 0.28],
      surfaceOffset: 0.0045 * S,
      insideRecess: true,
      recessDepth: 0.018 * S,
      parent: rackGroup
    });
  }

  rivetGeo.dispose();

  // --- Strongly-Bound Hardware Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.tableTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOffset, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_1', animGroup, [L.shelfLeftX, L.shelfTopY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(benchFrameGroup, {
    name: 'col_bench_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_tool_rack',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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