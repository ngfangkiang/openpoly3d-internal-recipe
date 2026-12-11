// Asset: weapon_repair_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'weapon_repair_rack',
  name: 'Weapon Repair Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'weapon_storage', 'customizable_colorway'],
  sceneTags: ['armory', 'weapon', 'repair', 'rack', 'workbench', 'crafting', 'blacksmith', 'forge'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary weapon cradle slot on the vertical armory rack',
    slot_2: 'Secondary weapon cradle slot on the vertical armory rack',
    slot_3: 'Tertiary weapon cradle slot on the vertical armory rack',
    slot_4: 'Quaternary weapon cradle slot on the wide armory rack',
    interior_socket: 'Inside sliding workbench tool drawer for repair kits or small pickups',
    top_stack: 'Center workbench surface for placing weapons, blueprints, or repair tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forge_oak',
      options: ['forge_oak', 'tactical_steel', 'royal_armory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasMountedWeapons: {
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
      label: 'Forge Oak Armory Rack',
      values: { colorway: 'forge_oak', accentColor: '', rackWidth: 1.28, slotCount: 3, hasMountedWeapons: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Bench',
      values: { colorway: 'tactical_steel', accentColor: '', rackWidth: 0.95, slotCount: 2, hasMountedWeapons: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Armory',
      values: { colorway: 'royal_armory', accentColor: '', rackWidth: 1.65, slotCount: 4, hasMountedWeapons: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night-Shift Forge Bay',
      values: { colorway: 'tactical_steel', accentColor: '#00E5FF', rackWidth: 1.35, slotCount: 3, hasMountedWeapons: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Empty Display Rack',
      values: { colorway: 'royal_armory', accentColor: '#FF9E2C', rackWidth: 1.45, slotCount: 4, hasMountedWeapons: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'blacksmith_quenching_trough',
    'armory_tool_chest',
    'heavy_grinding_wheel',
    'forged_anvil_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forge_oak', 'tactical_steel', 'royal_armory'], 'forge_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.95, 1.65, 1.28);
  const slotCount = clampInt(options.slotCount, 2, 4, 3);
  const hasMountedWeapons = options.hasMountedWeapons !== undefined ? Boolean(options.hasMountedWeapons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, slotCount, hasMountedWeapons, openAmount, nightMode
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
    forge_oak:      { wood: '#8E5E36', darkWood: '#5D3B20', steel: '#B4C0CC', iron: '#3A414B', brass: '#D4A24C', leather: '#5A3822', stone: '#7C838E', glow: '#FF9E2C' },
    tactical_steel: { wood: '#5A616B', darkWood: '#3B4149', steel: '#BCC8D4', iron: '#2A3038', brass: '#C79B44', leather: '#42362C', stone: '#6E7580', glow: '#00E5FF' },
    royal_armory:   { wood: '#6E3E26', darkWood: '#492718', steel: '#C4CED8', iron: '#343844', brass: '#E2B44F', leather: '#7A2834', stone: '#868C96', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forge_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);
  const bevSeg = clampInt(roleProfile.bevelSegments, 2, 3, 2);

  const benchW = rackWidth;
  const benchD = 0.62;
  const footH = 0.044;
  const benchTopH = 0.068;
  const benchTopY = 0.78;
  const legW = 0.072;
  const legX = benchW * 0.5 - 0.088;
  const legZ = benchD * 0.5 - 0.084;
  const shelfY = 0.22;
  const shelfH = 0.036;
  const apronH = 0.175;
  const apronW = benchW - 0.20;
  const apronD = benchD - 0.14;
  const apronY = benchTopY - benchTopH - apronH * 0.5;
  const rackH = 1.66;
  const postW = 0.068;
  const postX = benchW * 0.5 - 0.086;
  const postZ = -benchD * 0.5 + 0.068;
  const pegW = benchW - 0.23;
  const pegH = rackH - benchTopY - 0.24;
  const pegY = benchTopY + 0.12 + pegH * 0.5;
  const boxW = 0.24;
  const boxH = 0.092;
  const boxD = 0.18;
  const boxX = -benchW * 0.30;
  const boxZ = 0.06;
  const viseX = benchW * 0.29;
  const viseZ = 0.11;

  const L = strictLayout({
    benchW, benchD, footH, benchTopH, benchTopY, legW, legX, legZ,
    shelfY, shelfH, apronH, apronW, apronD, apronY,
    rackH, postW, postX, postZ, pegW, pegH, pegY,
    boxW, boxH, boxD, boxX, boxZ, viseX, viseZ,
    slotCount, hasMountedWeapons
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02 });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
  const matStone = makeMat('mat_rack_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_rack_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#363E4A';
    ctx2d.fillRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY REPAIR BAY', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('INSPECT · SHARPEN · CALIBRATE', w * 0.5, h * 0.72, w - 80);
  }, {
    width: 512, height: 160, roughness: 0.38, metalness: 0.18,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_rack_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#1E242C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#FF5252' : '#E5EDF5';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forge_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.55);
    }
    if (matByName.mat_rack_sign_decal) {
      setDayEmissive(matByName.mat_rack_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_rack_sign_decal, gHex, 0.28);
    }
    if (matByName.mat_rack_gauge_decal) {
      setDayEmissive(matByName.mat_rack_gauge_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_rack_gauge_decal, gHex, 0.45);
    }
  });

  // 1. Primary Structure: Workbench Legs, Feet, Stretchers, Lower Shelf & Butcher-Block Top
  const legH = L.benchTopY - L.benchTopH - L.footH + 0.018;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098, L.footH, 0.098, 0.012, bevSeg, smooth, 0.92));
  const legGeo = makeRoundedBox(L.legW, legH, L.legW, 0.012, bevSeg, smooth, 1.04);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.016, 0.028, L.legW + 0.016, 0.006, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bench_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * L.legX, L.footH * 0.5, sz * L.legZ);
      animGroup.add(foot);

      const leg = makeMesh(`bench_leg_${tag}`, legGeo, matDarkWood);
      leg.position.set(sx * L.legX, L.footH - 0.008 + legH * 0.5, sz * L.legZ);
      animGroup.add(leg);

      const collar = makeMesh(`bench_leg_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(sx * L.legX, L.footH + 0.012, sz * L.legZ);
      animGroup.add(collar);
    }
  }
  footGeo.dispose(); legGeo.dispose(); collarGeo.dispose();

  const sideStretcherGeo = makeRoundedBox(0.044, 0.048, L.legZ * 2 - 0.02, 0.008, 1, smooth);
  for (const sx of [-1, 1]) {
    const stretcher = makeMesh(`bench_side_stretcher_${sx > 0 ? 'l' : 'r'}`, sideStretcherGeo, matIron);
    stretcher.position.set(sx * L.legX, L.shelfY - 0.014, 0);
    animGroup.add(stretcher);
  }
  sideStretcherGeo.dispose();

  const shelfGeo = makeRoundedBox(L.benchW - 0.13, L.shelfH, L.benchD - 0.13, 0.010, bevSeg, smooth);
  const lowerShelf = markNamedPart(makeMesh('bench_lower_shelf', shelfGeo, matWood));
  lowerShelf.position.set(0, L.shelfY + L.shelfH * 0.5, 0);
  animGroup.add(lowerShelf);
  shelfGeo.dispose();

  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.044, L.apronD * 0.72, 0.010, { upAxis: '+z' });
  const apronMesh = markNamedPart(makeMesh('bench_apron_bay', apronGeo, matDarkWood));
  apronMesh.position.set(0, L.apronY, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const benchTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchTopH, L.benchD, 0.016, bevSeg, smooth));
  const benchTop = markNamedPart(makeMesh('bench_top_slab', benchTopGeo, matWood));
  benchTop.position.set(0, L.benchTopY - L.benchTopH * 0.5, 0);
  animGroup.add(benchTop);
  benchTopGeo.dispose();

  const edgeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.024, L.benchTopH - 0.016, 0.016, 0.005, 1, 2.8));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`bench_edge_rail_${sz > 0 ? 'f' : 'b'}`, edgeRailGeo, matIron);
    rail.position.set(0, L.benchTopY - L.benchTopH * 0.5, sz * (L.benchD * 0.5 + 0.004));
    animGroup.add(rail);
  }
  edgeRailGeo.dispose();

  const rRivet = 0.010;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rivetSteps = 5;
  for (let i = 0; i < rivetSteps; i++) {
    const rx = -L.benchW * 0.42 + (i / (rivetSteps - 1)) * (L.benchW * 0.84);
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`bench_rivet_${sz > 0 ? 'f' : 'b'}_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(rx, L.benchTopY - L.benchTopH * 0.5, sz * (L.benchD * 0.5 + 0.013));
      animGroup.add(rv);
    }
  }

  // 2. Articulated Prismatic Tool Drawer (drawer_tools_pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tools_pivot', animGroup, [0, L.apronY, L.apronD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.28] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tools_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.26] });

  const drwW = L.apronW - 0.104;
  const drwH = L.apronH - 0.096;
  const drwD = L.apronD * 0.66;
  const drawerBoxGeo = makeRecessedPanel(drwW, drwH, drwD, 0.018, drwH * 0.72, 0.005, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_tools_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -drwD * 0.5 - 0.006);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drwW + 0.026, drwH + 0.020, 0.024, 0.007, bevSeg, smooth));
  const drawerFace = makeMesh('drawer_tools_face', drawerFaceGeo, matDarkWood);
  drawerFace.position.set(0, 0, 0.014);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, 0.028, 0.006, 1, 2.8));
  const drawerPull = makeMesh('drawer_tools_pull', pullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.036);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const fileGeo = makeRoundedBox(0.18, 0.012, 0.026, 0.004, 1, 2.6);
  const drawerFile = makeMesh('drawer_interior_file', fileGeo, matSteel);
  drawerFile.position.set(-drwW * 0.18, -drwH * 0.14, -drwD * 0.45);
  drawerFile.rotation.y = 0.12;
  drawerOffset.add(drawerFile);
  fileGeo.dispose();

  const wrenchGeo = makeRoundedBox(0.16, 0.014, 0.022, 0.004, 1, 2.6);
  const drawerWrench = makeMesh('drawer_interior_wrench', wrenchGeo, matBrass);
  drawerWrench.position.set(drwW * 0.16, -drwH * 0.14, -drwD * 0.42);
  drawerWrench.rotation.y = -0.18;
  drawerOffset.add(drawerWrench);
  wrenchGeo.dispose();

  // 3. Rear Weapon Rack Uprights, Recessed Pegboard, Canopy & Back-3/4 Bracing
  const uprightH = L.rackH - L.benchTopY + 0.014;
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, uprightH, L.postW, 0.012, bevSeg, smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matIron));
    post.position.set(sx * L.postX, L.benchTopY - 0.014 + uprightH * 0.5, L.postZ);
    animGroup.add(post);

    makeStrutBetween(
      `rack_rear_brace_${tag}`,
      [sx * L.postX, L.benchTopY + 0.04, L.postZ - 0.02],
      [sx * L.postX, L.benchTopY + uprightH * 0.56, L.postZ - 0.01],
      0.014, matSteel, { parent: animGroup, embed: 0.012 }
    );
    makeStrutBetween(
      `rack_side_gusset_${tag}`,
      [sx * L.postX, L.benchTopY - 0.01, L.postZ + 0.22],
      [sx * L.postX, L.benchTopY + 0.30, L.postZ + 0.01],
      0.015, matIron, { parent: animGroup, embed: 0.014 }
    );
  }
  uprightGeo.dispose();

  const pegGeo = makeRecessedPanel(L.pegW, L.pegH, 0.044, 0.042, 0.018, 0.008, { upAxis: '+z' });
  const pegboard = markNamedPart(makeMesh('rack_pegboard_panel', pegGeo, matDarkWood));
  pegboard.position.set(0, L.pegY, L.postZ - 0.008);
  animGroup.add(pegboard);
  pegGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pegW - 0.06, 0.085, 0.016, 0.005, 1, 2.8));
  for (const [ri, ry] of [[1, L.benchTopY + 0.26], [2, L.rackH - 0.30]]) {
    const rPlate = makeMesh(`rack_rear_tie_bar_${ri}`, rearPlateGeo, matIron);
    rPlate.position.set(0, ry, L.postZ - 0.036);
    animGroup.add(rPlate);
  }
  rearPlateGeo.dispose();

  const canopyBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.04, 0.082, 0.16, 0.014, bevSeg, smooth));
  const canopyBeam = markNamedPart(makeMesh('rack_canopy_header', canopyBeamGeo, matWood));
  canopyBeam.position.set(0, L.rackH - 0.041, L.postZ + 0.055);
  animGroup.add(canopyBeam);
  canopyBeamGeo.dispose();

  mountSurfaceDecal('rack_header_sign_decal', canopyBeam, matSignDecal, [Math.min(L.benchW * 0.68, 0.86), 0.064], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Twin Overhanging Armory Work Lanterns
  const rLantern = 0.046;
  const lanternCapGeo = makeLatheProfile([[0, 0], [rLantern * 1.18, 0.008], [rLantern * 0.72, 0.044], [0, 0.054]], 14);
  const lanternGlassGeo = makeLatheProfile([[0, 0], [rLantern * 0.78, 0.008], [rLantern * 0.86, 0.055], [rLantern * 0.74, 0.105], [0, 0.112]], 14);
  const lanternCoreGeo = new THREE.OctahedronGeometry(0.022, 0);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.benchW * 0.36);
    const lz = L.postZ + 0.24;
    const ly = L.rackH - 0.05;

    makeStrutBetween(`lantern_arm_${tag}`, [lx, ly, L.postZ + 0.08], [lx, ly + 0.015, lz], 0.012, matIron, { parent: animGroup, embed: 0.012 });

    const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
    cap.position.set(lx, ly - 0.048, lz);
    animGroup.add(cap);

    const globe = makeMesh(`lantern_globe_${tag}`, lanternGlassGeo, matGlass, false);
    globe.position.set(lx, ly - 0.155, lz);
    animGroup.add(globe);

    const core = makeMesh(`lantern_core_${tag}`, bakeConvexEdgeHighlight(makeFaceted(lanternCoreGeo)), matGlow, false);
    core.position.set(lx, ly - 0.102, lz);
    animGroup.add(core);
  }
  lanternCapGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();

  // 4. Weapon Rack Cradles (slotCount = 2..4) & Sockets
  const cradleYTop = L.rackH - 0.25;
  const cradleYBot = L.benchTopY + 0.13;
  const cradleSpan = L.pegW * 0.76;
  const cradleProfile = [
    [-0.044, 0.036], [-0.024, 0.036], [-0.018, -0.008],
    [0.018, -0.008], [0.024, 0.036], [0.044, 0.036],
    [0.044, -0.032], [-0.044, -0.032]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradleProfile, 0.068, 0.005, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }));
  const padGeo = makeRoundedBox(0.034, 0.012, 0.062, 0.004, 1, 2.4);
  const lowerCupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.032, 0.088, 0.008, 1, 2.6));

  const slotXs = [];
  for (let i = 0; i < L.slotCount; i++) {
    const frac = L.slotCount === 1 ? 0.5 : i / (L.slotCount - 1);
    const sx = -cradleSpan * 0.5 + frac * cradleSpan;
    slotXs.push(sx);

    const cradle = makeMesh(`weapon_cradle_top_${i + 1}`, cradleGeo, matSteel);
    cradle.position.set(sx, cradleYTop, L.postZ + 0.042);
    animGroup.add(cradle);

    const cushion = makeMesh(`weapon_cradle_pad_${i + 1}`, padGeo, matLeather);
    cushion.position.set(sx, cradleYTop - 0.002, L.postZ + 0.044);
    animGroup.add(cushion);

    const cup = makeMesh(`weapon_cradle_bot_${i + 1}`, lowerCupGeo, matBrass);
    cup.position.set(sx, cradleYBot, L.postZ + 0.048);
    animGroup.add(cup);

    addSocket(`slot_${i + 1}`, animGroup, [sx, cradleYBot + 0.025, L.postZ + 0.055], [0, 0, 0], {
      accepts: ['weapon_melee', 'weapon_ranged', 'tool']
    });
  }
  cradleGeo.dispose(); padGeo.dispose(); lowerCupGeo.dispose();

  // 5. Hinged Parts Coffer on Benchtop Left (lid_pivot)
  const partsBaseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.020, L.boxH * 0.72, 0.006, { upAxis: '+y' });
  const partsBase = markNamedPart(makeMesh('parts_coffer_base', partsBaseGeo, matDarkWood));
  partsBase.position.set(L.boxX, L.benchTopY + L.boxH * 0.5 - 0.006, L.boxZ);
  animGroup.add(partsBase);
  partsBaseGeo.dispose();

  const cofferGem = makeMesh('parts_coffer_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016, 0))), matGlow, false);
  cofferGem.position.set(L.boxX, L.benchTopY + L.boxH * 0.52, L.boxZ + L.boxD * 0.5 + 0.010);
  animGroup.add(cofferGem);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.boxX, L.benchTopY + L.boxH - 0.006, L.boxZ - L.boxD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const cofferLidGeo = makeVaultedChestBox(L.boxW, L.boxW * 1.02, 0.032, L.boxD, L.boxD * 1.02, 0.028, {
    hollow: true, wallThickness: 0.014
  });
  const cofferLid = markNamedPart(makeMesh('parts_coffer_lid', cofferLidGeo, matWood));
  cofferLid.position.set(0, 0.016, L.boxD * 0.5);
  lidOffset.add(cofferLid);
  cofferLidGeo.dispose();

  const cofferBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.026, 0.028, 0.036, L.boxD + 0.012, L.boxD + 0.014, 0.032, {
    hollow: true, wallThickness: 0.010
  }));
  for (const bx of [-L.boxW * 0.28, L.boxW * 0.28]) {
    const band = makeMesh(`parts_coffer_band_${bx < 0 ? 'r' : 'l'}`, cofferBandGeo, matBrass);
    band.position.set(bx, 0.016, L.boxD * 0.5);
    lidOffset.add(band);
  }
  cofferBandGeo.dispose();

  // 6. Forged Bench Vise with Articulated Locking Lever (lever_pivot) & Circular Temper Gauge
  const viseBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.065, 0.14, 0.010, bevSeg, smooth));
  const viseBase = markNamedPart(makeMesh('bench_vise_body', viseBaseGeo, matIron));
  viseBase.position.set(L.viseX, L.benchTopY + 0.028, L.viseZ);
  animGroup.add(viseBase);
  viseBaseGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.058, 0.032, 0.007, 1, 2.8));
  const jawRear = makeMesh('bench_vise_jaw_rear', jawGeo, matSteel);
  jawRear.position.set(L.viseX, L.benchTopY + 0.076, L.viseZ - 0.042);
  animGroup.add(jawRear);

  const jawFront = makeMesh('bench_vise_jaw_front', jawGeo, matSteel);
  jawFront.position.set(L.viseX, L.benchTopY + 0.076, L.viseZ + 0.042);
  animGroup.add(jawFront);
  jawGeo.dispose();

  const rGauge = 0.036;
  const gaugeHousingGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.022], [rGauge * 0.88, 0.026], [0, 0.026]], 16);
  const gaugeHousing = makeMesh('bench_temper_gauge', gaugeHousingGeo, matBrass);
  gaugeHousing.rotation.x = Math.PI * 0.5;
  gaugeHousing.position.set(L.viseX, L.benchTopY + 0.034, L.viseZ + 0.068);
  animGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  mountSurfaceDecal('bench_temper_gauge_face', gaugeHousing, matGaugeDecal, [rGauge * 1.74, rGauge * 1.74], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.viseX + 0.088, L.benchTopY + 0.042, L.viseZ], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const leverStemGeo = makeRoundedBox(0.018, 0.14, 0.018, 0.005, 1, 2.6);
  const leverStem = makeMesh('vise_lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0.008, 0.068, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.022, 10, 8);
  const leverKnob = makeMesh('vise_lever_knob', leverKnobGeo, matBrass);
  leverKnob.position.set(0.008, 0.142, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Lower Shelf Repair Equipment: Whetstone Trough, Oil Can & Ingot Stack
  const troughW = 0.30;
  const troughH = 0.11;
  const troughD = 0.22;
  const troughX = -L.benchW * 0.22;
  const troughGeo = makeRecessedPanel(troughW, troughH, troughD, 0.026, troughH * 0.68, 0.008, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('whetstone_trough', troughGeo, matStone));
  troughMesh.position.set(troughX, L.shelfY + L.shelfH + troughH * 0.5 - 0.006, 0.02);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const rWheel = 0.088;
  const wheelGeo = makeLatheProfile([[0, -0.024], [rWheel, -0.024], [rWheel, 0.024], [0, 0.024]], 18);
  const grindWheel = makeMesh('whetstone_wheel', wheelGeo, matStone);
  grindWheel.rotation.z = Math.PI * 0.5;
  grindWheel.position.set(troughX, L.shelfY + L.shelfH + troughH + 0.036, 0.02);
  animGroup.add(grindWheel);
  wheelGeo.dispose();

  const rOil = 0.056;
  const oilCanGeo = makeLatheProfile([
    [0, 0], [rOil, 0], [rOil * 1.04, 0.08], [rOil * 0.72, 0.14],
    [rOil * 0.26, 0.18], [rOil * 0.20, 0.24], [0, 0.245]
  ], 14);
  const oilCan = makeMesh('shelf_oil_can', oilCanGeo, matBrass);
  oilCan.position.set(L.benchW * 0.16, L.shelfY + L.shelfH - 0.005, 0.06);
  animGroup.add(oilCan);
  oilCanGeo.dispose();

  // 8. Optional Mounted Hero Weapon & Pegboard Tools (hasMountedWeapons structure toggle)
  if (L.hasMountedWeapons) {
    const heroX = slotXs[0];
    const swordGroup = new THREE.Group();
    swordGroup.name = 'mounted_hero_sword';
    swordGroup.position.set(heroX, cradleYBot + 0.24, L.postZ + 0.058);
    swordGroup.rotation.z = (rand() - 0.5) * 0.04;

    const gripRes = buildSculptedWeaponGrip(
      { grip: matLeather, metal: matBrass, gem: matGlow },
      { scale: 0.72, length: 0.22, radius: 0.022, wrapStyle: 'leather_spiral', name: 'rack_sword_grip' }
    );
    swordGroup.add(gripRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.028, 0.034, 0.007, 1, 2.8));
    const guard = makeMesh('rack_sword_guard', guardGeo, matBrass);
    guard.position.set(0, gripRes.topY + 0.010, 0);
    swordGroup.add(guard);
    guardGeo.dispose();

    const bladeRes = buildHeroBlade(
      { blade: matSteel, core: matGlow, frame: matBrass },
      { scale: 0.72, length: 0.62, widthBase: 0.058, widthShoulder: 0.068, thickX: 0.014, hasFuller: true, hasRunes: false, name: 'rack_sword_blade' }
    );
    bladeRes.group.position.set(0, gripRes.topY + 0.022, 0);
    swordGroup.add(bladeRes.group);
    animGroup.add(swordGroup);

    const malletX = slotXs[slotXs.length - 1];
    const malletHandleGeo = makeRoundedBox(0.028, 0.36, 0.028, 0.008, 1, 2.6);
    const malletHandle = makeMesh('rack_forging_mallet_handle', malletHandleGeo, matWood);
    malletHandle.position.set(malletX, cradleYBot + 0.22, L.postZ + 0.054);
    malletHandle.rotation.z = 0.05;
    animGroup.add(malletHandle);
    malletHandleGeo.dispose();

    const malletHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.072, 0.068, 0.012, bevSeg, smooth));
    const malletHead = makeMesh('rack_forging_mallet_head', malletHeadGeo, matIron);
    malletHead.position.set(malletX - 0.010, cradleYBot + 0.40, L.postZ + 0.054);
    malletHead.rotation.z = 0.05;
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.036, 0.062, 0.007, 1, 2.8, 0.84));
    for (const [idx, ix, iy, iz] of [[1, -0.045, 0.018, -0.03], [2, 0.095, 0.018, -0.03], [3, 0.025, 0.052, -0.03]]) {
      const ing = makeMesh(`shelf_steel_ingot_${idx}`, ingotGeo, matSteel);
      ing.position.set(L.benchW * 0.26 + ix, L.shelfY + L.shelfH + iy - 0.005, iz);
      ing.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(ing);
    }
    ingotGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, -drwH * 0.05, -drwD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.benchTopY, 0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee']
  });

  addCollider({
    name: 'col_bench_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.benchTopY * 0.5, 0],
    halfExtents: [L.benchW * 0.5, L.benchTopY * 0.5, L.benchD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rack_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.benchTopY + (L.rackH - L.benchTopY) * 0.5, L.postZ + 0.04],
    halfExtents: [L.benchW * 0.5, (L.rackH - L.benchTopY) * 0.5, 0.14],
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