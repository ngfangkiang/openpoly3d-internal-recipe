// Asset: alchemist_potion_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'alchemist_potion_rack',
  name: 'Alchemist Potion Rack',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'alchemy', 'potion', 'apothecary', 'shelf', 'rack', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding lower reagent drawer for pickups or glowing relics',
    top_stack: 'Top cornice ledge for stacking grimoires, candles, or small props',
    slot_1: 'Lower display shelf center slot for featured elixir bottles',
    slot_2: 'Upper display shelf center slot for featured elixir bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_apothecary',
      options: ['royal_apothecary', 'arcane_obsidian', 'herbalist_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasHangingLantern: {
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
      label: 'Royal Apothecary Rack',
      values: { colorway: 'royal_apothecary', accentColor: '', rackWidth: 1.04, shelfTiers: 3, hasHangingLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Cabinet',
      values: { colorway: 'herbalist_oak', accentColor: '', rackWidth: 0.80, shelfTiers: 2, hasHangingLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Dispensary',
      values: { colorway: 'royal_apothecary', accentColor: '', rackWidth: 1.32, shelfTiers: 3, hasHangingLantern: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Arcane Rack',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', rackWidth: 1.08, shelfTiers: 3, hasHangingLantern: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Low Herbalist Stand',
      values: { colorway: 'herbalist_oak', accentColor: '#FF9E2C', rackWidth: 1.16, shelfTiers: 2, hasHangingLantern: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'alchemy_brewing_table',
    'glowing_health_potion',
    'apothecary_herb_crate',
    'hanging_brass_lantern'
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
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_apothecary', 'arcane_obsidian', 'herbalist_oak'], 'royal_apothecary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.80, 1.32, 1.04);
  const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, shelfTiers, hasHangingLantern, openAmount, nightMode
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
    royal_apothecary: {
      wood: '#8A5834', woodDark: '#5B371E', brass: '#D4A24C', iron: '#3C434E',
      leather: '#6A2E35', cork: '#C8A476', ruby: '#E63956', cyan: '#18B8E8',
      emerald: '#2ECC71', amber: '#FF9E2C', signBg: '#2C1B12'
    },
    arcane_obsidian: {
      wood: '#4B3E4D', woodDark: '#2E2633', brass: '#B8C4D0', iron: '#2A303A',
      leather: '#3A2854', cork: '#B59B78', ruby: '#FF3B6B', cyan: '#00E5FF',
      emerald: '#36E2A0', amber: '#FFB347', signBg: '#1D1826'
    },
    herbalist_oak: {
      wood: '#A27143', woodDark: '#734B28', brass: '#C99644', iron: '#444A52',
      leather: '#3B6E4C', cork: '#D2B080', ruby: '#D94B43', cyan: '#28A8D8',
      emerald: '#45B859', amber: '#F59E2D', signBg: '#362618'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_apothecary;
  const cyanHex = resolveHex(accentColor, pal.cyan);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const rackW = rackWidth;
  const rackD = 0.42;
  const footH = 0.072;
  const baseCabH = 0.36;
  const counterH = 0.042;
  const counterW = rackW + 0.064;
  const counterD = rackD + 0.052;
  const counterTopY = footH + baseCabH + counterH;
  const uprightW = 0.058;
  const uprightD = rackD - 0.05;
  const backThick = 0.024;
  const tierSpacing = 0.33;
  const shelfThick = 0.030;
  const shelfBayH = shelfTiers * tierSpacing;
  const topCorniceH = 0.046;
  const topCorniceY = counterTopY + shelfBayH;
  const topCorniceTopY = topCorniceY + topCorniceH;
  const pedimentH = 0.19;
  const drawerW = rackW - 0.116;
  const drawerH = baseCabH - 0.116;
  const drawerD = rackD * 0.64;
  const drawerMaxSlide = 0.24;
  const shelfInnerW = rackW - uprightW * 2;
  const shelfD = uprightD - backThick - 0.018;
  const shelfCenterZ = backThick * 0.5 + 0.008;

  const L = strictLayout({
    rackW, rackD, footH, baseCabH, counterH, counterW, counterD, counterTopY,
    uprightW, uprightD, backThick, tierSpacing, shelfThick, shelfBayH,
    topCorniceH, topCorniceY, topCorniceTopY, pedimentH,
    drawerW, drawerH, drawerD, drawerMaxSlide, shelfInnerW, shelfD, shelfCenterZ,
    shelfTiers, hasHangingLantern: hasHangingLantern ? 1 : 0
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matCork = makeMat('mat_rack_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer'
  });
  const matLiquidRuby = makeMat('mat_liquid_ruby', 'emissive_core', {
    color: pal.ruby, roughness: 0.14, metalness: 0.10,
    emissive: pal.ruby, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: pal.ruby, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.ruby, nightEmissiveIntensity: 1.15
  });
  const matLiquidCyan = makeMat('mat_liquid_cyan', 'emissive_core', {
    color: cyanHex, roughness: 0.14, metalness: 0.10,
    emissive: cyanHex, emissiveIntensity: nightMode ? 1.30 : 0.18,
    dayEmissive: cyanHex, dayEmissiveIntensity: 0.18,
    nightEmissive: cyanHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matLiquidEmerald = makeMat('mat_liquid_emerald', 'emissive_core', {
    color: pal.emerald, roughness: 0.14, metalness: 0.10,
    emissive: pal.emerald, emissiveIntensity: nightMode ? 1.10 : 0.14,
    dayEmissive: pal.emerald, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.emerald, nightEmissiveIntensity: 1.10
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.amber, roughness: 0.12, metalness: 0.05,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_apothecary;
    const cHex = rHex(applied.accentColor, p.cyan);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_cork) matByName.mat_rack_cork.color.set(p.cork);
    if (matByName.mat_liquid_ruby) {
      matByName.mat_liquid_ruby.color.set(p.ruby);
      setDayEmissive(matByName.mat_liquid_ruby, p.ruby, 0.16);
      setNightEmissive(matByName.mat_liquid_ruby, p.ruby, 1.15);
    }
    if (matByName.mat_liquid_cyan) {
      matByName.mat_liquid_cyan.color.set(cHex);
      setDayEmissive(matByName.mat_liquid_cyan, cHex, 0.18);
      setNightEmissive(matByName.mat_liquid_cyan, cHex, 1.30);
    }
    if (matByName.mat_liquid_emerald) {
      matByName.mat_liquid_emerald.color.set(p.emerald);
      setDayEmissive(matByName.mat_liquid_emerald, p.emerald, 0.14);
      setNightEmissive(matByName.mat_liquid_emerald, p.emerald, 1.10);
    }
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.amber);
      setDayEmissive(matByName.mat_lantern_core, p.amber, 0.32);
      setNightEmissive(matByName.mat_lantern_core, p.amber, 1.65);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.044, 0], [0.052, 0.018], [0.046, 0.044], [0.036, 0.062], [0.048, L.footH + 0.012], [0, L.footH + 0.012]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.rackW * 0.5 - 0.068), 0, sz * (L.rackD * 0.5 - 0.068));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseCabGeo = makeRecessedPanel(L.rackW, L.baseCabH, L.rackD, 0.048, L.rackD * 0.72, 0.012, { upAxis: '+z' });
  const baseCabMesh = markNamedPart(makeMesh('rack_base_cabinet', baseCabGeo, matWood));
  baseCabMesh.position.set(0, L.footH + L.baseCabH * 0.5, 0);
  animGroup.add(baseCabMesh);
  baseCabGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.baseCabH + 0.008, 0.044, 0.009, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.009, 7, 5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`base_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.rackW * 0.5 - 0.010), L.footH + L.baseCabH * 0.5, sz * (L.rackD * 0.5 - 0.010));
      animGroup.add(brk);

      const riv = makeMesh(`base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rackW * 0.5 - 0.010), L.footH + L.baseCabH * 0.80, sz * (L.rackD * 0.5 + 0.011));
      animGroup.add(riv);
    }
  }
  cornerBracketGeo.dispose();

  const counterGeo = makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.014, 2, smoothVal);
  const counterMesh = markNamedPart(makeMesh('rack_counter_ledge', counterGeo, matWoodDark));
  counterMesh.position.set(0, L.footH + L.baseCabH + L.counterH * 0.5, 0.006);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const drawerRestZ = L.rackD * 0.5 - L.drawerD * 0.5 - 0.010;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bottom_pivot', animGroup, [0, L.footH + L.baseCabH * 0.5, drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerMaxSlide] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020, L.drawerH * 0.78, 0.007, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('reagent_drawer_box', drawerBoxGeo, matWoodDark));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerLinerGeo = makeRoundedBox(L.drawerW - 0.048, 0.012, L.drawerD - 0.048, 0.004, 1, 2.4);
  const drawerLiner = makeMesh('reagent_drawer_liner', drawerLinerGeo, matLeather);
  drawerLiner.position.set(0, -L.drawerH * 0.5 + 0.056, 0);
  drawerOffset.add(drawerLiner);
  drawerLinerGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.032, L.drawerH + 0.022, 0.026, 0.009, 2, smoothVal);
  const drawerFace = markNamedPart(makeMesh('reagent_drawer_face', drawerFaceGeo, matWood));
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.010);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.044, 0.014, 0.006, 1, 2.5));
  const handlePlate = makeMesh('drawer_handle_plate', handlePlateGeo, matBrass);
  handlePlate.position.set(0, -0.016, L.drawerD * 0.5 + 0.024);
  drawerOffset.add(handlePlate);
  handlePlateGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [[-0.052, -0.016, L.drawerD * 0.5 + 0.028], [-0.046, -0.016, L.drawerD * 0.5 + 0.058], [0.046, -0.016, L.drawerD * 0.5 + 0.058], [0.052, -0.016, L.drawerD * 0.5 + 0.028]],
    0.009, 12, 8
  );
  const handleBar = makeMesh('drawer_handle_pull', handleBarGeo, matBrass);
  drawerOffset.add(handleBar);
  handleBarGeo.dispose();

  const matDrawerDecal = makeCanvasDecal('mat_drawer_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REAGENTS', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('drawer_label_plaque', drawerFace, matDrawerDecal, [0.16, 0.046], {
    face: '+z',
    offsetUV: [0, 0.048],
    surfaceOffset: 0.0045,
    parent: drawerOffset
  });

  const scrollGeo = makeLatheProfile([
    [0, -0.085], [0.019, -0.085], [0.021, -0.075], [0.018, 0], [0.021, 0.075], [0.019, 0.085], [0, 0.085]
  ], 8);
  const miniVialGeo = makeLatheProfile([
    [0, 0], [0.018, 0], [0.022, 0.018], [0.021, 0.068], [0.011, 0.082], [0.013, 0.095], [0, 0.095]
  ], 8);
  for (let si = 0; si < 2; si++) {
    const scr = makeMesh(`drawer_scroll_${si + 1}`, scrollGeo, matCork);
    scr.rotation.set(0, 0.15 * (si === 0 ? 1 : -1), Math.PI * 0.5);
    scr.position.set(-L.drawerW * 0.24, -L.drawerH * 0.5 + 0.080, -0.035 + si * 0.056);
    drawerOffset.add(scr);
  }
  const drawerMats = [matLiquidRuby, matLiquidCyan, matLiquidEmerald];
  for (let vi = 0; vi < 3; vi++) {
    const vial = makeMesh(`drawer_vial_${vi + 1}`, miniVialGeo, drawerMats[vi]);
    vial.rotation.set(Math.PI * 0.5, 0.08 * (vi - 1), 0);
    vial.position.set(L.drawerW * 0.14 + (vi - 1) * 0.056, -L.drawerH * 0.5 + 0.082, -0.042);
    drawerOffset.add(vial);
  }
  scrollGeo.dispose();
  miniVialGeo.dispose();

  const uprightH = L.shelfBayH + 0.024;
  const uprightPts = [
    [-L.uprightD * 0.5, 0],
    [L.uprightD * 0.5, 0],
    [L.uprightD * 0.5, uprightH * 0.18],
    [L.uprightD * 0.44, uprightH * 0.52],
    [L.uprightD * 0.48, uprightH * 0.86],
    [L.uprightD * 0.5, uprightH],
    [-L.uprightD * 0.5, uprightH]
  ];
  const uprightGeo = makeBeveledExtrude(uprightPts, L.uprightW, 0.008, {
    axis: 'x', cornerRadius: 0.012, bevelSegments: 2
  });
  for (const sx of [-1, 1]) {
    const up = markNamedPart(makeMesh(`rack_upright_${sx > 0 ? 'l' : 'r'}`, uprightGeo, matWood));
    up.position.set(sx * (L.rackW * 0.5 - L.uprightW * 0.5), L.counterTopY - 0.012, 0);
    animGroup.add(up);
  }
  uprightGeo.dispose();

  const backBoardGeo = makeRoundedBox(L.shelfInnerW + 0.018, L.shelfBayH + 0.024, L.backThick, 0.006, 1, 2.4);
  const backBoard = markNamedPart(makeMesh('rack_backboard', backBoardGeo, matWoodDark));
  backBoard.position.set(0, L.counterTopY + L.shelfBayH * 0.5, -L.uprightD * 0.5 + L.backThick * 0.5);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  const backZ = -L.uprightD * 0.5 - 0.006;
  const braceHalfX = L.rackW * 0.5 - L.uprightW * 0.6;
  makeStrutBetween('back_xbrace_1', [-braceHalfX, L.counterTopY + 0.05, backZ], [braceHalfX, L.topCorniceY - 0.04, backZ], 0.013, matIron, { embed: 0.012, parent: animGroup });
  makeStrutBetween('back_xbrace_2', [braceHalfX, L.counterTopY + 0.05, backZ], [-braceHalfX, L.topCorniceY - 0.04, backZ], 0.013, matIron, { embed: 0.012, parent: animGroup });

  const backBattenGeo = makeRoundedBox(L.rackW - 0.06, 0.042, 0.018, 0.006, 1, 2.4);
  for (let bi = 0; bi < 2; bi++) {
    const batten = makeMesh(`back_batten_${bi + 1}`, backBattenGeo, matWood);
    batten.position.set(0, L.counterTopY + (bi === 0 ? 0.14 : L.shelfBayH - 0.14), backZ - 0.005);
    animGroup.add(batten);
  }
  backBattenGeo.dispose();

  const shelfGeo = makeRoundedBox(L.shelfInnerW + 0.018, L.shelfThick, L.shelfD, 0.009, 2, smoothVal);
  for (let t = 1; t < L.shelfTiers; t++) {
    const sy = L.counterTopY + t * L.tierSpacing;
    const shelf = markNamedPart(makeMesh(`rack_shelf_${t}`, shelfGeo, matWood));
    shelf.position.set(0, sy - L.shelfThick * 0.5, L.shelfCenterZ);
    animGroup.add(shelf);

    const railY = sy + 0.044;
    const railZ = L.shelfCenterZ + L.shelfD * 0.5 - 0.018;
    const railHalfX = L.shelfInnerW * 0.5 + 0.006;
    makeStrutBetween(`shelf_rail_${t}`, [-railHalfX, railY, railZ], [railHalfX, railY, railZ], 0.007, matBrass, { embed: 0.012, parent: animGroup });
    for (const px of [-L.shelfInnerW * 0.34, 0, L.shelfInnerW * 0.34]) {
      makeStrutBetween(`shelf_post_${t}_${Math.round((px + 1) * 100)}`, [px, sy - 0.006, railZ], [px, railY + 0.004, railZ], 0.006, matBrass, { embed: 0.006, parent: animGroup });
    }
  }
  shelfGeo.dispose();

  const makeBottleGeos = (kind) => {
    if (kind === 0) {
      return {
        rOuter: 0.056,
        neckY: 0.125,
        glass: makeLatheProfile([[0, 0], [0.036, 0], [0.056, 0.038], [0.054, 0.082], [0.022, 0.112], [0.020, 0.148], [0.027, 0.156], [0, 0.156]], 10),
        liquid: makeLatheProfile([[0, 0.008], [0.028, 0.008], [0.046, 0.038], [0.044, 0.078], [0.026, 0.096], [0, 0.096]], 8),
        cork: makeLatheProfile([[0, 0.142], [0.015, 0.142], [0.019, 0.180], [0, 0.180]], 8),
        rCollar: 0.023
      };
    }
    if (kind === 1) {
      return {
        rOuter: 0.044,
        neckY: 0.168,
        glass: makeLatheProfile([[0, 0], [0.034, 0], [0.044, 0.035], [0.040, 0.118], [0.022, 0.152], [0.018, 0.194], [0.025, 0.204], [0, 0.204]], 10),
        liquid: makeLatheProfile([[0, 0.008], [0.026, 0.008], [0.035, 0.035], [0.032, 0.114], [0.020, 0.136], [0, 0.136]], 8),
        cork: makeLatheProfile([[0, 0.188], [0.014, 0.188], [0.018, 0.228], [0, 0.228]], 8),
        rCollar: 0.021
      };
    }
    if (kind === 2) {
      return {
        rOuter: 0.058,
        neckY: 0.118,
        glass: makeLatheProfile([[0, 0], [0.058, 0], [0.054, 0.036], [0.038, 0.088], [0.019, 0.114], [0.018, 0.148], [0.025, 0.156], [0, 0.156]], 10),
        liquid: makeLatheProfile([[0, 0.008], [0.046, 0.008], [0.043, 0.034], [0.031, 0.078], [0, 0.078]], 8),
        cork: makeLatheProfile([[0, 0.142], [0.014, 0.142], [0.018, 0.178], [0, 0.178]], 8),
        rCollar: 0.020
      };
    }
    return {
      rOuter: 0.048,
      neckY: 0.142,
      glass: makeLatheProfile([[0, 0], [0.040, 0], [0.048, 0.042], [0.046, 0.106], [0.034, 0.128], [0.019, 0.146], [0.026, 0.174], [0, 0.174]], 10),
      liquid: makeLatheProfile([[0, 0.008], [0.032, 0.008], [0.039, 0.042], [0.037, 0.102], [0, 0.102]], 8),
      cork: makeLatheProfile([[0, 0.160], [0.015, 0.160], [0.020, 0.198], [0, 0.198]], 8),
      rCollar: 0.022
    };
  };

  const bottleTemplates = [0, 1, 2, 3].map(makeBottleGeos);
  const liquidPool = [matLiquidRuby, matLiquidCyan, matLiquidEmerald, matLanternCore];
  const usableW = L.shelfInnerW - 0.06;
  const bottlesPerTier = Math.max(4, Math.min(7, Math.floor(usableW / 0.152)));
  const slotStep = usableW / bottlesPerTier;

  for (let t = 0; t < L.shelfTiers; t++) {
    const surfaceY = L.counterTopY + t * L.tierSpacing - 0.003;
    for (let bi = 0; bi < bottlesPerTier; bi++) {
      const kind = (t * 3 + bi) % 4;
      const tpl = bottleTemplates[kind];
      const lMat = liquidPool[(t * 2 + bi) % liquidPool.length];
      const maxJitterX = Math.max(0, slotStep * 0.5 - tpl.rOuter - 0.012);
      const bx = -usableW * 0.5 + (bi + 0.5) * slotStep + (rand() - 0.5) * 2 * Math.min(0.008, maxJitterX);
      const bz = L.shelfCenterZ + (rand() - 0.5) * 0.055;
      const yaw = (rand() - 0.5) * 0.5;

      const liqMesh = makeMesh(`potion_liq_t${t}_${bi}`, tpl.liquid, lMat, false);
      liqMesh.position.set(bx, surfaceY, bz);
      liqMesh.rotation.y = yaw;
      animGroup.add(liqMesh);

      const glassMesh = makeMesh(`potion_glass_t${t}_${bi}`, tpl.glass, matGlass, false);
      glassMesh.position.set(bx, surfaceY, bz);
      glassMesh.rotation.y = yaw;
      animGroup.add(glassMesh);

      const corkMesh = makeMesh(`potion_cork_t${t}_${bi}`, tpl.cork, matCork);
      corkMesh.position.set(bx, surfaceY, bz);
      corkMesh.rotation.y = yaw;
      animGroup.add(corkMesh);

      if ((t + bi) % 2 === 0) {
        const collar = makeMesh(`potion_collar_t${t}_${bi}`, new THREE.TorusGeometry(tpl.rCollar, 0.0045, 6, 10), matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(bx, surfaceY + tpl.neckY, bz);
        animGroup.add(collar);
      }
    }
  }
  for (const tpl of bottleTemplates) {
    tpl.glass.dispose();
    tpl.liquid.dispose();
    tpl.cork.dispose();
  }

  const corniceGeo = makeRoundedBox(L.rackW + 0.088, L.topCorniceH, L.uprightD + 0.068, 0.013, 2, smoothVal);
  const corniceMesh = markNamedPart(makeMesh('rack_top_cornice', corniceGeo, matWoodDark));
  corniceMesh.position.set(0, L.topCorniceY + L.topCorniceH * 0.5, 0.008);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const pedW = L.rackW * 0.72;
  const pedPts = [
    [-pedW * 0.5, 0],
    [pedW * 0.5, 0],
    [pedW * 0.44, L.pedimentH * 0.58],
    [pedW * 0.22, L.pedimentH * 0.92],
    [0, L.pedimentH],
    [-pedW * 0.22, L.pedimentH * 0.92],
    [-pedW * 0.44, L.pedimentH * 0.58]
  ];
  const pedimentGeo = makeBeveledExtrude(pedPts, 0.044, 0.009, {
    axis: 'z', cornerRadius: 0.016, bevelSegments: 2
  });
  const pedimentMesh = markNamedPart(makeMesh('rack_pediment_crest', pedimentGeo, matWood));
  pedimentMesh.position.set(0, L.topCorniceTopY - 0.006, 0.048);
  animGroup.add(pedimentMesh);
  pedimentGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_apothecary_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APOTHECARY', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 144, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('rack_pediment_sign', pedimentMesh, matSignDecal, [pedW * 0.74, L.pedimentH * 0.54], {
    face: '+z',
    offsetUV: [0, -0.012],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
  const finial = makeMesh('rack_pediment_finial', finialGeo, matBrass);
  finial.position.set(0, L.topCorniceTopY + L.pedimentH + 0.012, 0.048);
  animGroup.add(finial);
  finialGeo.dispose();

  const bookGeo = makeRoundedBox(0.17, 0.042, 0.22, 0.008, 1, 2.4);
  const book1 = makeMesh('top_grimoire_1', bookGeo, matLeather);
  book1.position.set(-L.rackW * 0.34, L.topCorniceTopY + 0.018, -0.02);
  book1.rotation.y = 0.22;
  animGroup.add(book1);
  const book2 = makeMesh('top_grimoire_2', bookGeo, matWood);
  book2.position.set(-L.rackW * 0.33, L.topCorniceTopY + 0.058, -0.015);
  book2.rotation.y = -0.18;
  animGroup.add(book2);
  bookGeo.dispose();

  const mortarGeo = makeLatheProfile([
    [0, 0], [0.038, 0], [0.056, 0.032], [0.062, 0.072], [0.052, 0.074], [0.044, 0.024], [0, 0.022]
  ], 10);
  const mortar = makeMesh('top_mortar_bowl', mortarGeo, matIron);
  mortar.position.set(L.rackW * 0.34, L.topCorniceTopY - 0.003, -0.01);
  animGroup.add(mortar);
  mortarGeo.dispose();

  makeStrutBetween(
    'top_pestle',
    [L.rackW * 0.34 - 0.012, L.topCorniceTopY + 0.024, -0.012],
    [L.rackW * 0.34 + 0.044, L.topCorniceTopY + 0.115, 0.016],
    [0.013, 0.009], matCork, { embed: 0.004, parent: animGroup }
  );

  if (hasHangingLantern) {
    const armRootX = L.rackW * 0.5 - 0.018;
    const armY = L.topCorniceY - 0.06;
    const hookX = L.rackW * 0.5 + 0.19;
    const armGeo = makeTaperedTube([
      [armRootX, armY - 0.08, 0.02],
      [armRootX + 0.05, armY, 0.02],
      [hookX - 0.03, armY + 0.03, 0.02],
      [hookX, armY - 0.01, 0.02]
    ], [0.014, 0.013, 0.011, 0.009], 14, 8);
    const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [hookX, armY - 0.01, 0.02], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-20, 20] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
    }));

    makeStrutBetween('lantern_chain', [0, 0.004, 0], [0, -0.068, 0], 0.006, matIron, { embed: 0.006, parent: lanternPivot });

    const lanternCapGeo = makeLatheProfile([
      [0, -0.062], [0.022, -0.068], [0.064, -0.098], [0.076, -0.106], [0, -0.106]
    ], 8);
    lanternPivot.add(makeMesh('lantern_cap', lanternCapGeo, matBrass));
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.228], [0.066, -0.228], [0.056, -0.244], [0.024, -0.256], [0, -0.256]
    ], 8);
    lanternPivot.add(makeMesh('lantern_base', lanternBaseGeo, matBrass));
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.104], [0.052, -0.104], [0.058, -0.165], [0.048, -0.228], [0, -0.228]
    ], 8);
    lanternPivot.add(makeMesh('lantern_glass', lanternGlassGeo, matGlass, false));
    lanternGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.205], [0.024, -0.192], [0.028, -0.168], [0.016, -0.138], [0, -0.122]
    ], 8);
    lanternPivot.add(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
    flameGeo.dispose();

    for (let li = 0; li < 4; li++) {
      const ang = (li * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * 0.058;
      const cz = Math.sin(ang) * 0.058;
      makeStrutBetween(`lantern_rib_${li + 1}`, [cx, -0.102, cz], [cx * 0.92, -0.230, cz * 0.92], 0.005, matBrass, { embed: 0.005, parent: lanternPivot });
    }
  }

  rivetGeo.dispose();

  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.5 + 0.08, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topCorniceTopY, -0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.counterTopY, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.counterTopY + L.tierSpacing, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_potion_rack_body',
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