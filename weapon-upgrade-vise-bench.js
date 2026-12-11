// Asset: weapon_upgrade_vise_bench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: hinge_mechanism
// Heavy gunsmith weapon upgrade workbench with prismatic vise jaw, rotary lead-screw, sliding drawer, pegboard & articulated lamp

export const meta = {
  id: 'weapon_upgrade_vise_bench',
  name: 'Weapon Upgrade Vise Bench',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'weapon_upgrade_vise', 'sliding_drawer', 'customizable_colorway'],
  sceneTags: ['workshop', 'workbench', 'vise', 'weapon_upgrade', 'crafting', 'gunsmith', 'industrial', 'armory'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Between heavy bench vise jaws for clamping weapons or receivers during modification',
    tabletop_center: 'Center of rubberized gunsmith mat for inspecting weapons, optics, or tools',
    interior_socket: 'Inside sliding steel tool drawer for spare upgrade parts or pickups',
    top_stack: 'Upper canopy shelf or rear bench deck for stacking ammo tins, manuals, or lamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gunsmith_oak',
      options: ['gunsmith_oak', 'tactical_slate', 'foundry_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.05,
      max: 1.70,
      step: 0.05
    },
    benchSetup: {
      type: 'select',
      group: 'structure',
      default: 'full_armory',
      options: ['full_armory', 'pegboard_only', 'compact_field']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Gunsmith Armory Bench',
      values: { colorway: 'gunsmith_oak', accentColor: '', benchWidth: 1.36, benchSetup: 'full_armory', openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Vise Bench',
      values: { colorway: 'tactical_slate', accentColor: '', benchWidth: 1.05, benchSetup: 'compact_field', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Foundry Upgrade Rig',
      values: { colorway: 'foundry_crimson', accentColor: '', benchWidth: 1.70, benchSetup: 'full_armory', openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Calibration Bench',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', benchWidth: 1.40, benchSetup: 'full_armory', openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Workshop Pegboard Bench',
      values: { colorway: 'gunsmith_oak', accentColor: '#FF9E2C', benchWidth: 1.25, benchSetup: 'pegboard_only', openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'gunsmith_tool_chest',
    'hydraulic_armor_stand',
    'industrial_welding_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gunsmith_oak', 'tactical_slate', 'foundry_crimson'], 'gunsmith_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.05, 1.70, 1.36);
  const benchSetup = pick(options.benchSetup, ['full_armory', 'pegboard_only', 'compact_field'], 'full_armory');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, benchSetup, openAmount, nightMode, scale: scaleVal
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
    gunsmith_oak:    { wood: '#8E5B32', frame: '#3C4652', vise: '#2E5B78', steel: '#B4C0CC', brass: '#D6A44B', rubber: '#262B32', glow: '#FF9E2C', bin: '#4D5C49' },
    tactical_slate:  { wood: '#5A4A3D', frame: '#2E343D', vise: '#465260', steel: '#A8B6C4', brass: '#CFA355', rubber: '#1F2329', glow: '#00E5FF', bin: '#3A4A5B' },
    foundry_crimson: { wood: '#744228', frame: '#453B3B', vise: '#9E3138', steel: '#BCC5CE', brass: '#E0AE4E', rubber: '#282528', glow: '#FF8C2A', bin: '#7A3B2E' }
  };
  const pal = PALETTES[colorway] || PALETTES.gunsmith_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hasPegboard = benchSetup === 'full_armory' || benchSetup === 'pegboard_only';
  const hasDiagConsole = benchSetup === 'full_armory';

  const benchW = benchWidth * S;
  const benchD = 0.68 * S;
  const benchTopH = 0.074 * S;
  const benchTopY = 0.86 * S;
  const legW = 0.068 * S;
  const footH = 0.032 * S;
  const legH = benchTopY - benchTopH - footH;
  const legInsetX = benchW * 0.5 - 0.085 * S;
  const legInsetZ = benchD * 0.5 - 0.075 * S;
  const shelfY = 0.24 * S;
  const shelfH = 0.036 * S;

  const apronH = 0.16 * S;
  const drawerW = Math.min(0.48 * S, benchW * 0.38);
  const drawerH = 0.135 * S;
  const drawerD = benchD - 0.14 * S;
  const drawerX = benchW * 0.5 - drawerW * 0.5 - 0.12 * S;
  const drawerY = benchTopY - benchTopH - drawerH * 0.5 - 0.018 * S;
  const drawerMaxSlide = 0.26 * S;
  const drawerSlide = openAmount * drawerMaxSlide;

  const viseX = -benchW * 0.27;
  const viseZ = benchD * 0.15;
  const viseBaseH = 0.044 * S;
  const viseBodyH = 0.145 * S;
  const viseJawW = 0.175 * S;
  const viseMaxOpen = 0.14 * S;
  const viseOpenDist = openAmount * viseMaxOpen;
  const viseJawCenterY = benchTopY + viseBaseH + viseBodyH * 0.72;
  const viseClampZ = viseZ + 0.045 * S + viseOpenDist * 0.5;

  const pegH = 0.74 * S;
  const pegD = 0.036 * S;
  const pegZ = -benchD * 0.5 + 0.048 * S;
  const canopyD = 0.22 * S;
  const canopyY = benchTopY + pegH;

  const matW = Math.min(0.56 * S, benchW * 0.42);
  const matD = 0.36 * S;
  const matX = benchW * 0.14;
  const matZ = benchD * 0.08;

  const L = strictLayout({
    S, benchW, benchD, benchTopH, benchTopY, legW, footH, legH, legInsetX, legInsetZ,
    shelfY, shelfH, apronH, drawerW, drawerH, drawerD, drawerX, drawerY, drawerMaxSlide, drawerSlide,
    viseX, viseZ, viseBaseH, viseBodyH, viseJawW, viseMaxOpen, viseOpenDist, viseJawCenterY, viseClampZ,
    pegH, pegD, pegZ, canopyD, canopyY, matW, matD, matX, matZ
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.64,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matVise = makeMat('mat_vise_iron', 'secondary_trim', {
    color: pal.vise, roughness: 0.50, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bench_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_bench_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBin = makeMat('mat_parts_bin', 'secondary_trim', {
    color: pal.bin, roughness: 0.56, metalness: 0.16, hdrMetalness: 0.36
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gunsmith_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
    if (matByName.mat_vise_iron) matByName.mat_vise_iron.color.set(p.vise);
    if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.steel);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
    if (matByName.mat_parts_bin) matByName.mat_parts_bin.color.set(p.bin);
    if (matByName.mat_bench_glow) {
      matByName.mat_bench_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bench_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_bench_glow, gHex, 1.55);
    }
  });

  // ---- 1. Heavy Workbench Tabletop, Frame Legs & Lower Shelf ----
  const benchBaseGroup = makeGroup('bench_base_group');
  animGroup.add(benchBaseGroup);

  const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchTopH, L.benchD, 0.014 * S, 2, smooth));
  const benchTopMesh = markNamedPart(makeMesh('bench_top', topGeo, matWood));
  benchTopMesh.position.set(0, L.benchTopY - L.benchTopH * 0.5, 0);
  benchBaseGroup.add(benchTopMesh);
  topGeo.dispose();

  const edgeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.016 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [sideTag, sz] of [['front', 1], ['rear', -1]]) {
    const rail = makeMesh(`bench_edge_rail_${sideTag}`, edgeRailGeo, matSteel);
    rail.position.set(0, L.benchTopY - L.benchTopH * 0.52, sz * (L.benchD * 0.5 + 0.004 * S));
    benchBaseGroup.add(rail);
  }
  edgeRailGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.benchTopH + 0.010 * S, 0.088 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.018 * S, L.legW, 0.010 * S, 1, 2.6));
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, L.footH * 0.55], [0.044 * S, L.footH], [0, L.footH]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`top_corner_bracket_${tag}`, cornerBracketGeo, matSteel);
      bracket.position.set(sx * (L.benchW * 0.5 - 0.036 * S), L.benchTopY - L.benchTopH * 0.5, sz * (L.benchD * 0.5 - 0.036 * S));
      benchBaseGroup.add(bracket);

      const rivet = makeMesh(`top_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.benchW * 0.5 - 0.022 * S), L.benchTopY - L.benchTopH * 0.5, sz * (L.benchD * 0.5 + 0.012 * S));
      benchBaseGroup.add(rivet);

      const leg = makeMesh(`bench_leg_${tag}`, legGeo, matFrame);
      leg.position.set(sx * L.legInsetX, L.footH + L.legH * 0.5, sz * L.legInsetZ);
      benchBaseGroup.add(leg);

      const foot = makeMesh(`bench_foot_${tag}`, footPadGeo, matRubber);
      foot.position.set(sx * L.legInsetX, 0, sz * L.legInsetZ);
      benchBaseGroup.add(foot);
    }

    const sideBrace = makeMesh(`side_brace_${sx > 0 ? 'r' : 'l'}`,
      makeRoundedBox(0.036 * S, 0.044 * S, L.legInsetZ * 2.0, 0.006 * S, 1, 2.8), matFrame);
    sideBrace.position.set(sx * L.legInsetX, L.shelfY, 0);
    benchBaseGroup.add(sideBrace);

    const upperSideApron = makeMesh(`upper_apron_${sx > 0 ? 'r' : 'l'}`,
      makeRoundedBox(0.036 * S, 0.064 * S, L.legInsetZ * 2.0, 0.006 * S, 1, 2.8), matFrame);
    upperSideApron.position.set(sx * L.legInsetX, L.benchTopY - L.benchTopH - 0.036 * S, 0);
    benchBaseGroup.add(upperSideApron);
  }
  cornerBracketGeo.dispose(); legGeo.dispose(); footPadGeo.dispose();

  const rearApronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legInsetX * 2.0, L.apronH, 0.034 * S, 0.006 * S, 1, 2.8));
  const rearApron = markNamedPart(makeMesh('bench_rear_apron', rearApronGeo, matFrame));
  rearApron.position.set(0, L.benchTopY - L.benchTopH - L.apronH * 0.5, -L.legInsetZ);
  benchBaseGroup.add(rearApron);
  rearApronGeo.dispose();

  // Rear diagonal cross-struts for back-3/4 silhouette & structural rigidity
  makeStrutBetween('rear_cross_strut_1', [-L.legInsetX, L.shelfY + 0.02 * S, -L.legInsetZ], [L.legInsetX, L.benchTopY - L.benchTopH - 0.04 * S, -L.legInsetZ], 0.014 * S, matSteel, { embed: 0.015 * S, parent: benchBaseGroup });
  makeStrutBetween('rear_cross_strut_2', [L.legInsetX, L.shelfY + 0.02 * S, -L.legInsetZ], [-L.legInsetX, L.benchTopY - L.benchTopH - 0.04 * S, -L.legInsetZ], 0.014 * S, matSteel, { embed: 0.015 * S, parent: benchBaseGroup });

  // Rear power junction box & hazard plate (back_34 detail)
  const junctionBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.13 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const junctionBox = makeMesh('rear_power_box', junctionBoxGeo, matVise);
  junctionBox.position.set(L.benchW * 0.22, L.benchTopY - L.benchTopH - 0.095 * S, -L.legInsetZ - 0.038 * S);
  benchBaseGroup.add(junctionBox);
  junctionBoxGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_rear_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY RIG 240V', w * 0.5, h * 0.5, w * 0.58);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('rear_apron_hazard', rearApron, matHazardDecal, [0.34 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [-0.18 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: benchBaseGroup
  });

  // Lower storage shelf + lower props (ammo/parts bin & heavy oil canister)
  const shelfW = L.legInsetX * 2.0 - 0.024 * S;
  const shelfD = L.legInsetZ * 2.0 - 0.024 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfH, shelfD, 0.008 * S, 1, 2.8));
  const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', shelfGeo, matFrame));
  lowerShelf.position.set(0, L.shelfY, 0);
  benchBaseGroup.add(lowerShelf);
  shelfGeo.dispose();

  const shelfTopY = L.shelfY + L.shelfH * 0.5;
  const binW = 0.34 * S;
  const binH = 0.19 * S;
  const binD = 0.28 * S;
  const binGeo = makeRecessedPanel(binW, binH, binD, 0.028 * S, binH * 0.62, 0.010 * S, { upAxis: '+y' });
  const partsBin = markNamedPart(makeMesh('lower_parts_bin', binGeo, matBin));
  partsBin.position.set(-L.benchW * 0.22, shelfTopY + binH * 0.5 - 0.005 * S, 0.02 * S);
  partsBin.rotation.y = (rand() - 0.5) * 0.08;
  benchBaseGroup.add(partsBin);
  binGeo.dispose();

  const binHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const binHandle = makeMesh('parts_bin_handle', binHandleGeo, matSteel);
  binHandle.position.set(0, 0.02 * S, binD * 0.5 + 0.008 * S);
  partsBin.add(binHandle);
  binHandleGeo.dispose();

  const rCan = 0.072 * S;
  const canH = 0.21 * S;
  const oilCanGeo = makeLatheProfile([
    [0, 0], [rCan, 0], [rCan, canH * 0.78], [rCan * 0.72, canH * 0.90],
    [rCan * 0.32, canH * 0.92], [rCan * 0.32, canH], [0, canH]
  ], 14);
  const oilCan = markNamedPart(makeMesh('lower_oil_canister', oilCanGeo, matVise));
  oilCan.position.set(L.benchW * 0.16, shelfTopY - 0.005 * S, -0.02 * S);
  benchBaseGroup.add(oilCan);
  oilCanGeo.dispose();

  const canCap = makeMesh('oil_can_cap', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0, 0.024 * S]], 10), matBrass);
  canCap.position.set(L.benchW * 0.16, shelfTopY + canH - 0.008 * S, -0.02 * S);
  benchBaseGroup.add(canCap);

  // ---- 2. Under-Bench Recessed Cabinet & Prismatic Sliding Tool Drawer ----
  const cabWall = 0.024 * S;
  const cabW = L.drawerW + cabWall * 2.0 + 0.016 * S;
  const cabH = L.drawerH + cabWall * 2.0 + 0.012 * S;
  const cabD = L.drawerD + 0.025 * S;
  const cabGeo = makeRecessedPanel(cabW, cabH, cabD, cabWall, cabD * 0.86, 0.008 * S, { upAxis: '+z' });
  const drawerCab = markNamedPart(makeMesh('tool_drawer_cabinet', cabGeo, matFrame));
  drawerCab.position.set(L.drawerX, L.drawerY, 0.01 * S);
  benchBaseGroup.add(drawerCab);
  cabGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [L.drawerX, L.drawerY, 0.025 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_offset', { pos: [0, 0, L.drawerSlide] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('tool_drawer_box', drawerBoxGeo, matVise));
  drawerBox.position.set(0, 0, 0);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const drawerFace = makeMesh('tool_drawer_face', drawerFaceGeo, matFrame);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const pullBar = makeMesh('drawer_pull_bar', pullBarGeo, matSteel);
  pullBar.position.set(0, 0.006 * S, L.drawerD * 0.5 + 0.036 * S);
  drawerOffset.add(pullBar);
  pullBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`drawer_pull_post_${sx > 0 ? 'r' : 'l'}`,
      [sx * 0.056 * S, 0.006 * S, L.drawerD * 0.5 + 0.014 * S],
      [sx * 0.056 * S, 0.006 * S, L.drawerD * 0.5 + 0.036 * S],
      0.008 * S, matBrass, { embed: 0.006 * S, parent: drawerOffset });
  }

  // Interior drawer contents: brass upgrade cog & glowing calibration core cells
  const cogPts = makeCogPoints(10, 0.048 * S, 0.034 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.018 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
  const drawerCog = makeMesh('drawer_upgrade_cog', cogGeo, matBrass);
  drawerCog.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, L.drawerD * 0.12);
  drawerOffset.add(drawerCog);
  cogGeo.dispose();

  const cellGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.072 * S], [0, 0.072 * S]], 10);
  for (const [ci, cx] of [[1, 0.06], [2, 0.11]]) {
    const cell = makeMesh(`drawer_power_cell_${ci}`, cellGeo, matGlow, false);
    cell.rotation.x = Math.PI * 0.5;
    cell.position.set(cx * S, -L.drawerH * 0.16, L.drawerD * 0.02);
    drawerOffset.add(cell);
  }
  cellGeo.dispose();

  // ---- 3. Hero Heavy-Duty Articulated Weapon Upgrade Bench Vise ----
  const viseSwivelGeo = makeLatheProfile([
    [0, 0], [0.118 * S, 0], [0.118 * S, L.viseBaseH * 0.55], [0.104 * S, L.viseBaseH], [0, L.viseBaseH]
  ], 18);
  const viseBase = markNamedPart(makeMesh('vise_swivel_base', viseSwivelGeo, matVise));
  viseBase.position.set(L.viseX, L.benchTopY - 0.006 * S, L.viseZ);
  animGroup.add(viseBase);
  viseSwivelGeo.dispose();

  for (const ang of [0.55, 2.59, -0.55, -2.59]) {
    const bolt = makeMesh(`vise_base_bolt_${Math.round((ang + 4) * 10)}`, rivetGeo, matSteel);
    bolt.position.set(L.viseX + Math.cos(ang) * 0.098 * S, L.benchTopY + L.viseBaseH * 0.65, L.viseZ + Math.sin(ang) * 0.098 * S);
    animGroup.add(bolt);
  }

  // Fixed rear jaw housing + rear anvil horn
  const fixedJawProfile = [
    [-0.125 * S, 0], [0.045 * S, 0], [0.045 * S, L.viseBodyH], [-0.025 * S, L.viseBodyH],
    [-0.045 * S, L.viseBodyH * 0.64], [-0.135 * S, L.viseBodyH * 0.54], [-0.145 * S, L.viseBodyH * 0.28]
  ];
  const fixedJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fixedJawProfile, L.viseJawW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const fixedJaw = markNamedPart(makeMesh('vise_fixed_jaw', fixedJawGeo, matVise));
  fixedJaw.position.set(L.viseX, L.benchTopY + L.viseBaseH - 0.008 * S, L.viseZ);
  animGroup.add(fixedJaw);
  fixedJawGeo.dispose();

  const anvilPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.viseJawW * 0.72, 0.020 * S, 0.072 * S, 0.005 * S, 1, 2.8));
  const anvilPad = makeMesh('vise_anvil_pad', anvilPadGeo, matSteel);
  anvilPad.position.set(L.viseX, L.benchTopY + L.viseBaseH + L.viseBodyH * 0.58, L.viseZ - 0.088 * S);
  animGroup.add(anvilPad);
  anvilPadGeo.dispose();

  const jawPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.viseJawW + 0.012 * S, 0.056 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const fixedJawPad = makeMesh('vise_fixed_jaw_pad', jawPadGeo, matBrass);
  fixedJawPad.position.set(L.viseX, L.viseJawCenterY, L.viseZ + 0.052 * S);
  animGroup.add(fixedJawPad);

  // Sliding front jaw (prismatic_slide)
  const viseJawPivot = markNamedPart(mountPivotAtLocal('vise_jaw_pivot', animGroup, [L.viseX, L.benchTopY + L.viseBaseH, L.viseZ + 0.068 * S], {
    role: 'vise_jaw_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.viseMaxOpen] },
    defaultOpenRatio: openAmount
  }));
  const viseJawOffset = makeOffsetGroup(viseJawPivot, 'vise_jaw_offset', { pos: [0, 0, L.viseOpenDist] });

  const slideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.28 * S, 0.008 * S, 1, 2.8));
  const slideBar = makeMesh('vise_slide_bar', slideBarGeo, matSteel);
  slideBar.position.set(0, L.viseBodyH * 0.34, -0.095 * S);
  viseJawOffset.add(slideBar);
  slideBarGeo.dispose();

  const movingJawProfile = [
    [0, 0], [0.068 * S, 0], [0.082 * S, L.viseBodyH * 0.45], [0.052 * S, L.viseBodyH], [0, L.viseBodyH]
  ];
  const movingJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(movingJawProfile, L.viseJawW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const movingJaw = markNamedPart(makeMesh('vise_moving_jaw', movingJawGeo, matVise));
  movingJaw.position.set(0, -0.008 * S, 0.012 * S);
  viseJawOffset.add(movingJaw);
  movingJawGeo.dispose();

  const movingJawPad = makeMesh('vise_moving_jaw_pad', jawPadGeo, matBrass);
  movingJawPad.position.set(0, L.viseBodyH * 0.72, 0.008 * S);
  viseJawOffset.add(movingJawPad);
  jawPadGeo.dispose();

  // Rotary lead-screw T-bar handle parented under moving jaw offset
  const viseHandlePivot = markNamedPart(mountPivotAtLocal('vise_handle_pivot', viseJawOffset, [0, L.viseBodyH * 0.34, 0.095 * S], {
    role: 'vise_lead_screw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const viseHandleOffset = makeOffsetGroup(viseHandlePivot, 'vise_handle_offset', { rot: [0, 0, openAmount * Math.PI * 2.5] });

  const screwHubGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.042 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const screwHub = makeMesh('vise_screw_hub', screwHubGeo, matSteel);
  screwHub.rotation.x = Math.PI * 0.5;
  screwHub.position.set(0, 0, -0.014 * S);
  viseHandleOffset.add(screwHub);
  screwHubGeo.dispose();

  const tBarHalf = 0.135 * S;
  const tBarGeo = makeLatheProfile([
    [0, -tBarHalf], [0.011 * S, -tBarHalf], [0.011 * S, tBarHalf], [0, tBarHalf]
  ], 10);
  const tBar = markNamedPart(makeMesh('vise_handle_bar', tBarGeo, matSteel));
  tBar.rotation.z = Math.PI * 0.5;
  tBar.position.set(0, 0, 0.026 * S);
  viseHandleOffset.add(tBar);
  tBarGeo.dispose();

  const rKnob = 0.020 * S;
  const knobGeo = new THREE.SphereGeometry(rKnob, 10, 8);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`vise_handle_knob_${sx > 0 ? 'r' : 'l'}`, knobGeo, matBrass);
    knob.position.set(sx * tBarHalf, 0, 0.026 * S);
    viseHandleOffset.add(knob);
  }
  knobGeo.dispose();

  // ---- 4. Gunsmith Rubber Cutting Mat & Tabletop Props ----
  const matGeo = makeRoundedBox(L.matW, 0.014 * S, L.matD, 0.004 * S, 1, 2.8);
  const benchMat = markNamedPart(makeMesh('gunsmith_cutting_mat', matGeo, matRubber));
  benchMat.position.set(L.matX, L.benchTopY + 0.004 * S, L.matZ);
  animGroup.add(benchMat);
  matGeo.dispose();

  const matGridDecal = makeCanvasDecal('mat_cutting_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22332C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 215, 175, 0.45)';
    ctx2d.lineWidth = 2;
    for (let x = 24; x < w; x += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 12); ctx2d.lineTo(x, h - 12); ctx2d.stroke();
    }
    for (let y = 24; y < h; y += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(12, y); ctx2d.lineTo(w - 12, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#8FE3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B8F2D6';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ZEROING & RECEIVER MAT · MM', 22, h - 24, w - 44);
  }, { width: 512, height: 320, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('cutting_mat_grid', benchMat, matGridDecal, [L.matW * 0.92, L.matD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Magnetic stainless parts dish with brass bolts
  const rDish = 0.068 * S;
  const dishGeo = makeLatheProfile([
    [0, 0], [rDish * 0.78, 0], [rDish, 0.026 * S], [rDish * 0.90, 0.028 * S], [rDish * 0.70, 0.008 * S], [0, 0.008 * S]
  ], 16);
  const magDish = makeMesh('magnetic_parts_dish', dishGeo, matSteel);
  magDish.position.set(L.benchW * 0.38, L.benchTopY - 0.003 * S, L.benchD * 0.22);
  animGroup.add(magDish);
  dishGeo.dispose();

  for (const [bi, bx, bz] of [[1, -0.022, 0.012], [2, 0.018, -0.014], [3, 0.004, 0.020]]) {
    const nut = makeMesh(`dish_brass_bolt_${bi}`, rivetGeo, matBrass);
    nut.position.set(L.benchW * 0.38 + bx * S, L.benchTopY + 0.012 * S, L.benchD * 0.22 + bz * S);
    animGroup.add(nut);
  }
  rivetGeo.dispose();

  // ---- 5. Conditional Tool Pegboard, Overhead Canopy Shelf & Hanging Tools ----
  let pegboardGroup = null;
  if (hasPegboard) {
    pegboardGroup = makeGroup('pegboard_assembly');
    animGroup.add(pegboardGroup);

    const postX = L.benchW * 0.5 - 0.062 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.pegH + 0.03 * S, 0.048 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const post = makeMesh(`pegboard_post_${sx > 0 ? 'r' : 'l'}`, postGeo, matFrame);
      post.position.set(sx * postX, L.benchTopY + L.pegH * 0.5 - 0.010 * S, L.pegZ);
      pegboardGroup.add(post);
    }
    postGeo.dispose();

    const boardW = L.benchW - 0.14 * S;
    const boardH = L.pegH - 0.12 * S;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, L.pegD, 0.008 * S, 1, 2.8));
    const pegBoard = markNamedPart(makeMesh('tool_pegboard', boardGeo, matFrame));
    pegBoard.position.set(0, L.benchTopY + L.pegH * 0.50, L.pegZ);
    pegboardGroup.add(pegBoard);
    boardGeo.dispose();

    const matPegDecal = makeCanvasDecal('mat_pegboard_blueprint', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A333D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#171C22';
      for (let y = 18; y < h - 14; y += 22) {
        for (let x = 18; x < w - 14; x += 22) {
          ctx2d.beginPath();
          ctx2d.arc(x, y, 3.2, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      ctx2d.fillStyle = '#1D4266';
      ctx2d.fillRect(w * 0.06, h * 0.12, w * 0.42, h * 0.72);
      ctx2d.strokeStyle = '#7ED6FF';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(w * 0.08, h * 0.16, w * 0.38, h * 0.64);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.12, h * 0.52);
      ctx2d.lineTo(w * 0.41, h * 0.52);
      ctx2d.lineTo(w * 0.41, h * 0.42);
      ctx2d.lineTo(w * 0.25, h * 0.42);
      ctx2d.lineTo(w * 0.20, h * 0.66);
      ctx2d.lineTo(w * 0.12, h * 0.66);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#D6F3FF';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('MK-IV RECEIVER SPEC', w * 0.10, h * 0.28, w * 0.34);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.14 });
    mountSurfaceDecal('pegboard_grid_blueprint', pegBoard, matPegDecal, [boardW * 0.94, boardH * 0.90], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: pegboardGroup
    });

    // Overhead canopy storage shelf
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.02 * S, 0.036 * S, L.canopyD, 0.008 * S, 1, 2.8));
    const canopyShelf = markNamedPart(makeMesh('overhead_canopy_shelf', canopyGeo, matWood));
    canopyShelf.position.set(0, L.canopyY, L.pegZ + L.canopyD * 0.5 - 0.032 * S);
    pegboardGroup.add(canopyShelf);
    canopyGeo.dispose();

    // Hanging tools on right side of pegboard: wrench + mallet + brass calipers
    const toolZ = L.pegZ + L.pegD * 0.5 + 0.022 * S;
    const wrenchX = L.benchW * 0.10;
    const wrenchY = L.benchTopY + L.pegH * 0.52;
    const wrenchShaft = makeMesh('hanging_wrench_shaft', makeRoundedBox(0.024 * S, 0.22 * S, 0.012 * S, 0.004 * S, 1, 2.8), matSteel);
    wrenchShaft.position.set(wrenchX, wrenchY, toolZ);
    pegboardGroup.add(wrenchShaft);
    for (const sy of [-1, 1]) {
      const jaw = makeMesh(`hanging_wrench_head_${sy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.056 * S, 0.042 * S, 0.014 * S, 0.005 * S, 1, 2.8), matSteel);
      jaw.position.set(wrenchX, wrenchY + sy * 0.11 * S, toolZ);
      pegboardGroup.add(jaw);
    }
    makeStrutBetween('wrench_peg', [wrenchX, wrenchY + 0.095 * S, L.pegZ], [wrenchX, wrenchY + 0.095 * S, toolZ + 0.012 * S], 0.006 * S, matBrass, { embed: 0.006 * S, parent: pegboardGroup });

    const hammerX = L.benchW * 0.24;
    const hammerY = L.benchTopY + L.pegH * 0.50;
    const hammerHandle = makeMesh('hanging_hammer_handle', makeRoundedBox(0.024 * S, 0.24 * S, 0.022 * S, 0.006 * S, 1, 2.6), matWood);
    hammerHandle.position.set(hammerX, hammerY, toolZ);
    pegboardGroup.add(hammerHandle);
    const hammerHead = makeMesh('hanging_hammer_head', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.042 * S, 0.040 * S, 0.008 * S, 1, 2.6)), matVise);
    hammerHead.position.set(hammerX, hammerY + 0.115 * S, toolZ);
    pegboardGroup.add(hammerHead);
    makeStrutBetween('hammer_peg', [hammerX, hammerY + 0.082 * S, L.pegZ], [hammerX, hammerY + 0.082 * S, toolZ + 0.018 * S], 0.006 * S, matBrass, { embed: 0.006 * S, parent: pegboardGroup });

    const caliperX = L.benchW * 0.36;
    const caliperY = L.benchTopY + L.pegH * 0.52;
    const caliperBar = makeMesh('hanging_caliper_bar', makeRoundedBox(0.018 * S, 0.20 * S, 0.008 * S, 0.003 * S, 1, 2.8), matBrass);
    caliperBar.position.set(caliperX, caliperY, toolZ);
    pegboardGroup.add(caliperBar);
    for (const cy of [0.06, 0.01]) {
      const prong = makeMesh(`caliper_prong_${Math.round(cy * 100)}`, makeRoundedBox(0.056 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.8), matBrass);
      prong.position.set(caliperX - 0.024 * S, caliperY + cy * S, toolZ);
      pegboardGroup.add(prong);
    }
    makeStrutBetween('caliper_peg', [caliperX, caliperY + 0.085 * S, L.pegZ], [caliperX, caliperY + 0.085 * S, toolZ + 0.012 * S], 0.006 * S, matSteel, { embed: 0.006 * S, parent: pegboardGroup });
  }

  // ---- 6. Conditional Tactical Diagnostics & Calibration Console ----
  if (hasDiagConsole) {
    const conW = 0.28 * S;
    const conH = 0.22 * S;
    const conD = 0.18 * S;
    const conX = L.benchW * 0.33;
    const conZ = -L.benchD * 0.18;

    const conGeo = makeRecessedPanel(conW, conH, conD, 0.024 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' });
    const diagConsole = markNamedPart(makeMesh('diagnostics_console', conGeo, matFrame));
    diagConsole.position.set(conX, L.benchTopY + conH * 0.5 - 0.006 * S, conZ);
    diagConsole.rotation.y = -0.26;
    animGroup.add(diagConsole);
    conGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_diag_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1620';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E465E';
      ctx2d.lineWidth = 2;
      for (let i = 1; i < 6; i++) {
        ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * i); ctx2d.lineTo(w, (h / 6) * i); ctx2d.stroke();
      }
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let x = 18; x < w - 18; x += 12) {
        const y = h * 0.48 + Math.sin(x * 0.07) * 28 + Math.cos(x * 0.17) * 12;
        if (x === 18) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
      ctx2d.fillStyle = '#D8F6FF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CALIBRATION OK', 20, 38, w - 40);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(20, h - 38, w * 0.62, 16);
    }, {
      width: 384, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
      emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
      nightUseAccent: true
    });
    mountSurfaceDecal('diag_console_screen', diagConsole, matScreenDecal, [conW - 0.056 * S, conH - 0.064 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.022 * S,
      surfaceOffset: 0.004 * S,
      parent: diagConsole
    });

    const screenGlass = makeMesh('diag_screen_glass', makeRoundedBox(conW - 0.052 * S, conH - 0.060 * S, 0.006 * S, 0.002 * S, 1, 2.8), matGlass, false);
    screenGlass.position.set(0, 0, conD * 0.5 - 0.008 * S);
    diagConsole.add(screenGlass);

    const statusLed = makeMesh('diag_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    statusLed.position.set(conW * 0.36, conH * 0.38, conD * 0.5 + 0.004 * S);
    diagConsole.add(statusLed);

    // Armored conduit linking diagnostics console to rear power box
    const cablePts = [
      [conX + 0.04 * S, L.benchTopY + 0.04 * S, conZ - conD * 0.42],
      [conX + 0.02 * S, L.benchTopY + 0.02 * S, -L.benchD * 0.48],
      [L.benchW * 0.24, L.benchTopY - 0.08 * S, -L.legInsetZ - 0.055 * S],
      [L.benchW * 0.22, L.benchTopY - L.benchTopH - 0.09 * S, -L.legInsetZ - 0.038 * S]
    ];
    const powerConduit = makeMesh('console_power_conduit', makeTaperedTube(cablePts, 0.012 * S, 16, 8), matRubber);
    animGroup.add(powerConduit);
  }

  // ---- 7. Articulated Overhead Task Work Lamp (Hinged Pivot) ----
  const lampMountX = -L.benchW * 0.40;
  const lampMountY = hasPegboard ? L.canopyY - 0.04 * S : L.benchTopY + 0.02 * S;
  const lampMountZ = hasPegboard ? L.pegZ + 0.06 * S : -L.benchD * 0.38;

  const lampClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const lampClamp = makeMesh('work_lamp_clamp', lampClampGeo, matVise);
  lampClamp.position.set(lampMountX, lampMountY - 0.014 * S, lampMountZ);
  animGroup.add(lampClamp);
  lampClampGeo.dispose();

  const lampPivot = markNamedPart(mountPivotAtLocal('lamp_arm_pivot', animGroup, [lampMountX, lampMountY, lampMountZ], {
    role: 'work_lamp_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 30] },
    defaultOpenRatio: openAmount
  }));
  const lampOffset = makeOffsetGroup(lampPivot, 'lamp_arm_offset', { rot: [-openAmount * 0.20, 0, 0] });

  const armElbow = hasPegboard ? [0.06 * S, 0.08 * S, 0.14 * S] : [0.04 * S, 0.34 * S, 0.08 * S];
  const armTip = hasPegboard ? [0.16 * S, -0.02 * S, 0.32 * S] : [0.14 * S, 0.46 * S, 0.30 * S];

  makeStrutBetween('lamp_lower_arm', [0, 0, 0], armElbow, 0.012 * S, matSteel, { embed: 0.010 * S, parent: lampOffset });
  makeStrutBetween('lamp_upper_arm', armElbow, armTip, 0.010 * S, matSteel, { embed: 0.010 * S, parent: lampOffset });

  const elbowKnob = makeMesh('lamp_elbow_joint', new THREE.SphereGeometry(0.020 * S, 10, 8), matBrass);
  elbowKnob.position.set(armElbow[0], armElbow[1], armElbow[2]);
  lampOffset.add(elbowKnob);

  const shadeGeo = makeLatheProfile([
    [0, 0.095 * S], [0.032 * S, 0.095 * S], [0.044 * S, 0.068 * S],
    [0.096 * S, 0], [0.086 * S, 0], [0.036 * S, 0.064 * S], [0, 0.064 * S]
  ], 16);
  const lampShade = markNamedPart(makeMesh('work_lamp_shade', shadeGeo, matVise));
  lampShade.position.set(armTip[0], armTip[1] - 0.085 * S, armTip[2]);
  lampShade.rotation.x = 0.18;
  lampOffset.add(lampShade);
  shadeGeo.dispose();

  const rBulb = 0.036 * S;
  const lampBulb = markNamedPart(makeMesh('work_lamp_bulb', new THREE.SphereGeometry(rBulb, 12, 8), matGlow, false));
  lampBulb.position.set(armTip[0], armTip[1] - 0.062 * S, armTip[2] + 0.004 * S);
  lampOffset.add(lampBulb);

  // ---- 8. Standard Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [L.viseX, L.viseJawCenterY + 0.015 * S, L.viseClampZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'weapon_ranged', 'tool']
  });
  addSocket('tabletop_center', animGroup, [L.matX, L.benchTopY + 0.012 * S, L.matZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'weapon_ranged', 'tool', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [
    hasPegboard ? 0 : L.benchW * 0.28,
    hasPegboard ? L.canopyY + 0.018 * S : L.benchTopY,
    hasPegboard ? L.pegZ + L.canopyD * 0.5 - 0.032 * S : -L.benchD * 0.20
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(benchBaseGroup, {
    name: 'col_bench_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (pegboardGroup) {
    addAutoCollider(pegboardGroup, {
      name: 'col_pegboard_back',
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