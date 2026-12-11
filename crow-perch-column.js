// Asset: crow_perch_column | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian Gothic fluted stone perch column with wrought-iron lantern, creeping ivy, and sculpted perched crow.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'crow_perch_column',
  name: 'Crow Perch Column',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_beacon', 'scenic_landmark', 'customizable_colorway'],
  sceneTags: ['victorian', 'gothic', 'column', 'pillar', 'crow', 'raven', 'lantern', 'graveyard', 'ruin', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level focal anchor in front of the column plinth',
    roof_mount: 'Top center of the stone capital abacus for banners, braziers, or statues',
    familiar_perch: 'Upper wrought-iron perch bar for perched familiars or status VFX',
    wall_mount: 'Front recessed dado face for plaques, sconces, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gothic',
      options: ['obsidian_gothic', 'mossy_cathedral', 'ashen_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columnHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.0,
      max: 3.6,
      step: 0.2
    },
    hasLanternAndIvy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPerchedCrow: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crow Column',
      values: { colorway: 'obsidian_gothic', accentColor: '', columnHeight: 2.8, hasLanternAndIvy: true, hasPerchedCrow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Ruin Pillar',
      values: { colorway: 'ashen_crypt', accentColor: '', columnHeight: 2.0, hasLanternAndIvy: false, hasPerchedCrow: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cathedral Perch',
      values: { colorway: 'mossy_cathedral', accentColor: '', columnHeight: 3.6, hasLanternAndIvy: true, hasPerchedCrow: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Moonlit Raven Beacon',
      values: { colorway: 'obsidian_gothic', accentColor: '#00E5FF', columnHeight: 3.0, hasLanternAndIvy: true, hasPerchedCrow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Perch With Crow',
      values: { colorway: 'mossy_cathedral', accentColor: '#FF9E2C', columnHeight: 2.6, hasLanternAndIvy: false, hasPerchedCrow: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_iron_fence_gate',
    'weathered_graveyard_lantern',
    'victorian_stone_gargoyle',
    'wrought_iron_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFeatherGeo, makeStrutBetween,
    wrapRibbonOnSurface, makeFaceted, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gothic', 'mossy_cathedral', 'ashen_crypt'], 'obsidian_gothic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const columnHeight = clamp(options.columnHeight, 2.0, 3.6, 2.8);
  const hasLanternAndIvy = options.hasLanternAndIvy !== undefined ? Boolean(options.hasLanternAndIvy) : true;
  const hasPerchedCrow = options.hasPerchedCrow !== undefined ? Boolean(options.hasPerchedCrow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, columnHeight, hasLanternAndIvy, hasPerchedCrow, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_gothic: {
      stone: '#5E6572', trim: '#434A56', iron: '#2C313A', brass: '#C99A49',
      moss: '#3E6B48', crow: '#232733', crowAccent: '#383F54', beak: '#4B5260', glow: '#FF9E2C', eye: '#FF9E2C'
    },
    mossy_cathedral: {
      stone: '#77807E', trim: '#56605D', iron: '#343A40', brass: '#D4A24C',
      moss: '#4E8A4B', crow: '#1F242E', crowAccent: '#323C4A', beak: '#525965', glow: '#FFB84D', eye: '#FFB84D'
    },
    ashen_crypt: {
      stone: '#6B6A74', trim: '#4B4A54', iron: '#282A33', brass: '#A99268',
      moss: '#4A5F52', crow: '#262430', crowAccent: '#3F3A52', beak: '#585366', glow: '#00E5FF', eye: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gothic;
  const glowHex = resolveHex(accentColor, pal.glow);
  const eyeHex = resolveHex(accentColor, pal.eye);

  const S = scaleVal;
  const totalStoneH = columnHeight * S;
  const plinth1W = 0.96 * S;
  const plinth1H = 0.14 * S;
  const plinth2W = 0.80 * S;
  const plinth2H = 0.12 * S;
  const dadoW = 0.62 * S;
  const dadoH = 0.56 * S;
  const dadoBaseY = plinth1H + plinth2H - 0.01 * S;
  const dadoCapH = 0.10 * S;
  const dadoCapW = 0.72 * S;
  const shaftBotY = dadoBaseY + dadoH + dadoCapH - 0.015 * S;
  const capitalH = 0.34 * S;
  const abacusH = 0.11 * S;
  const abacusW = 0.74 * S;
  const shaftH = Math.max(0.75 * S, totalStoneH - shaftBotY - capitalH - abacusH + 0.02 * S);
  const shaftTopY = shaftBotY + shaftH;
  const capitalTopY = shaftTopY + capitalH;
  const abacusY = capitalTopY + abacusH * 0.5 - 0.01 * S;
  const abacusTopY = abacusY + abacusH * 0.5;
  const rShaft = 0.205 * S;
  const rRib = 0.036 * S;
  const rPerch = 0.019 * S;
  const perchBarY = abacusTopY + 0.25 * S;
  const collarY = shaftBotY + shaftH * 0.76;
  const lanternX = rShaft + 0.42 * S;
  const lanternZ = 0.05 * S;
  const lanternHookY = collarY + 0.15 * S;
  const lanternBodyY = lanternHookY - 0.26 * S;
  const rLantern = 0.105 * S;

  const L = strictLayout({
    S, totalStoneH, plinth1W, plinth1H, plinth2W, plinth2H,
    dadoW, dadoH, dadoBaseY, dadoCapH, dadoCapW,
    shaftBotY, shaftH, shaftTopY, capitalH, capitalTopY,
    abacusH, abacusW, abacusY, abacusTopY,
    rShaft, rRib, rPerch, perchBarY,
    collarY, lanternX, lanternZ, lanternHookY, lanternBodyY, rLantern,
    hasLanternAndIvy, hasPerchedCrow
  });

  const weatherMode = roleProfile.weatheringPreset || 'subtle';
  const matStone = makeMat('mat_col_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherMode
  });
  const matTrim = makeMat('mat_col_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.04, weathering: weatherMode
  });
  const matIron = makeMat('mat_col_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_col_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_col_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matCrow = makeMat('mat_crow_feather', 'organic_skin', {
    color: pal.crow, roughness: 0.42, metalness: 0.08
  });
  const matCrowAccent = makeMat('mat_crow_covert', 'cloth_accent', {
    color: pal.crowAccent, roughness: 0.46, metalness: 0.10
  });
  const matBeak = makeMat('mat_crow_beak', 'secondary_trim', {
    color: pal.beak, roughness: 0.36, metalness: 0.14
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D4EEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gothic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_col_stone) matByName.mat_col_stone.color.set(p.stone);
    if (matByName.mat_col_trim) matByName.mat_col_trim.color.set(p.trim);
    if (matByName.mat_col_iron) matByName.mat_col_iron.color.set(p.iron);
    if (matByName.mat_col_brass) matByName.mat_col_brass.color.set(p.brass);
    if (matByName.mat_col_moss) matByName.mat_col_moss.color.set(p.moss);
    if (matByName.mat_crow_feather) matByName.mat_crow_feather.color.set(p.crow);
    if (matByName.mat_crow_covert) matByName.mat_crow_covert.color.set(p.crowAccent);
    if (matByName.mat_crow_beak) matByName.mat_crow_beak.color.set(p.beak);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
    }
  });

  // 1. Stepped Gothic Stone Plinth & Carved Pedestal Dado
  const plinth1 = markNamedPart(makeMesh(
    'column_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1W, 0.028 * S, 2, 2.4, 0.96)),
    matStone
  ));
  plinth1.position.set(0, L.plinth1H * 0.5, 0);
  animGroup.add(plinth1);

  const plinth2 = markNamedPart(makeMesh(
    'column_plinth_step',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2W, 0.024 * S, 2, 2.45, 0.95)),
    matTrim
  ));
  plinth2.position.set(0, L.plinth1H + L.plinth2H * 0.5 - 0.006 * S, 0);
  animGroup.add(plinth2);

  const dadoMesh = markNamedPart(makeMesh(
    'column_pedestal_dado',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.022 * S, 2, 2.45, 0.96)),
    matStone
  ));
  dadoMesh.position.set(0, L.dadoBaseY + L.dadoH * 0.5, 0);
  animGroup.add(dadoMesh);

  const dadoCap = markNamedPart(makeMesh(
    'column_dado_cornice',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dadoCapW, L.dadoCapH, L.dadoCapW, 0.024 * S, 2, 2.4, 1.06)),
    matTrim
  ));
  dadoCap.position.set(0, L.dadoBaseY + L.dadoH + L.dadoCapH * 0.5 - 0.01 * S, 0);
  animGroup.add(dadoCap);

  // 4-sided Gothic recessed panels on pedestal dado (proud of tapered walls, zero Z-fighting)
  const nicheGeo = makeRecessedPanel(0.36 * S, 0.36 * S, 0.055 * S, 0.045 * S, 0.028 * S, 0.008 * S);
  const dadoMidY = L.dadoBaseY + L.dadoH * 0.5;
  const nicheOffset = L.dadoW * 0.5 + 0.012 * S;
  let frontNicheMesh = null;
  let backNicheMesh = null;
  for (const [ni, nx, nz, ry] of [
    ['front', 0, nicheOffset, 0],
    ['back', 0, -nicheOffset, Math.PI],
    ['left', nicheOffset, 0, Math.PI * 0.5],
    ['right', -nicheOffset, 0, -Math.PI * 0.5]
  ]) {
    const nm = makeMesh(`dado_niche_${ni}`, nicheGeo, matTrim);
    nm.position.set(nx, dadoMidY, nz);
    nm.rotation.y = ry;
    animGroup.add(nm);
    if (ni === 'front') frontNicheMesh = nm;
    if (ni === 'back') backNicheMesh = nm;
  }
  nicheGeo.dispose();

  // 512px Gothic heraldic plaque mounted cleanly inside front & back dado niches
  const matCrest = makeCanvasDecal('mat_gothic_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.trim,
      primaryColor: pal.brass,
      accentColor: pal.iron
    });
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.22 });

  if (frontNicheMesh) {
    mountSurfaceDecal('dado_crest_front', frontNicheMesh, matCrest, [0.22 * S, 0.22 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });
  }
  if (backNicheMesh) {
    mountSurfaceDecal('dado_crest_back', backNicheMesh, matCrest, [0.22 * S, 0.22 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // Corner stone quoins on pedestal base
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.016 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const q = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matTrim);
      q.position.set(sx * (L.plinth2W * 0.5 - 0.025 * S), L.plinth1H + 0.065 * S, sz * (L.plinth2W * 0.5 - 0.025 * S));
      animGroup.add(q);
    }
  }
  quoinGeo.dispose();

  // 2. Sculpted Fluted Column Shaft + Engaged Gothic Colonnettes
  const shaftProfile = [
    [0, 0],
    [L.rShaft * 1.38, 0],
    [L.rShaft * 1.42, 0.055 * S],
    [L.rShaft * 1.24, 0.105 * S],
    [L.rShaft * 1.12, 0.155 * S],
    [L.rShaft * 1.04, L.shaftH * 0.30],
    [L.rShaft * 1.00, L.shaftH * 0.65],
    [L.rShaft * 0.94, L.shaftH - 0.09 * S],
    [L.rShaft * 1.10, L.shaftH - 0.04 * S],
    [L.rShaft * 1.08, L.shaftH],
    [0, L.shaftH]
  ];
  const shaftMesh = markNamedPart(makeMesh(
    'column_main_shaft',
    bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, 16)),
    matStone
  ));
  shaftMesh.position.set(0, L.shaftBotY, 0);
  animGroup.add(shaftMesh);

  // 8 vertical Gothic colonnette ribs embedded around the shaft perimeter
  const ribH = L.shaftH - 0.26 * S;
  const ribGeo = makeTaperedTube(
    [[0, 0, 0], [0, ribH * 0.5, 0], [0, ribH, 0]],
    [L.rRib * 1.08, L.rRib, L.rRib * 0.92],
    8, 7, { capEnds: true }
  );
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rDist = L.rShaft * 0.96;
    const rib = makeMesh(`column_flute_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(ang) * rDist, L.shaftBotY + 0.14 * S, Math.sin(ang) * rDist);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Wrought-iron clamping collar band + chunky rivets around upper shaft
  const collarProfile = [
    [0, -0.055 * S],
    [L.rShaft * 1.18, -0.055 * S],
    [L.rShaft * 1.24, -0.032 * S],
    [L.rShaft * 1.24, 0.032 * S],
    [L.rShaft * 1.18, 0.055 * S],
    [0, 0.055 * S]
  ];
  const ironCollar = markNamedPart(makeMesh(
    'column_iron_collar',
    bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 16)),
    matIron
  ));
  ironCollar.position.set(0, L.collarY, 0);
  animGroup.add(ironCollar);

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rShaft * 1.24), L.collarY, Math.sin(ang) * (L.rShaft * 1.24));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 3. Sculpted Gothic Bell Capital, Corner Crockets & Abacus Slab
  const capProfile = [
    [0, 0],
    [L.rShaft * 1.05, 0],
    [L.rShaft * 1.16, L.capitalH * 0.16],
    [L.rShaft * 1.22, L.capitalH * 0.42],
    [L.rShaft * 1.52, L.capitalH * 0.78],
    [L.rShaft * 1.66, L.capitalH],
    [0, L.capitalH]
  ];
  const capitalMesh = markNamedPart(makeMesh(
    'column_gothic_capital',
    bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 16)),
    matStone
  ));
  capitalMesh.position.set(0, L.shaftTopY - 0.01 * S, 0);
  animGroup.add(capitalMesh);

  // 4 diagonal Gothic volute crockets embracing the bell capital
  const crocketGeo = makeTaperedTube(
    [
      [0, 0.02 * S, 0],
      [0.055 * S, L.capitalH * 0.45, 0],
      [0.115 * S, L.capitalH * 0.85, 0],
      [0.085 * S, L.capitalH * 0.96, 0]
    ],
    [0.042 * S, 0.052 * S, 0.044 * S, 0.028 * S],
    10, 7, { capEnds: true }
  );
  for (let c = 0; c < 4; c++) {
    const ang = (c / 4) * Math.PI * 2 + Math.PI / 4;
    const ck = makeMesh(`capital_crocket_${c + 1}`, crocketGeo, matTrim);
    ck.position.set(Math.cos(ang) * (L.rShaft * 1.02), L.shaftTopY, Math.sin(ang) * (L.rShaft * 1.02));
    ck.rotation.y = -ang;
    animGroup.add(ck);
  }
  crocketGeo.dispose();

  const abacusMesh = markNamedPart(makeMesh(
    'column_abacus_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.026 * S, 2, 2.35, 1.06)),
    matTrim
  ));
  abacusMesh.position.set(0, L.abacusY, 0);
  animGroup.add(abacusMesh);

  // 4. Wrought-Iron Crow Perch Cradle on Top of Abacus
  const perchPlinth = markNamedPart(makeMesh(
    'perch_stone_boss',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.058 * S, 0.24 * S, 0.018 * S, 2, 2.4, 0.90)),
    matStone
  ));
  perchPlinth.position.set(0, L.abacusTopY + 0.022 * S, 0);
  animGroup.add(perchPlinth);

  // Twin arched wrought-iron uprights rising from abacus to perch crossbar
  for (const sx of [-1, 1]) {
    const uprightGeo = makeTaperedTube(
      [
        [sx * 0.14 * S, L.abacusTopY - 0.015 * S, 0],
        [sx * 0.21 * S, L.abacusTopY + 0.09 * S, 0],
        [sx * 0.19 * S, L.perchBarY + 0.005 * S, 0]
      ],
      [0.020 * S, 0.018 * S, 0.017 * S],
      10, 7, { capEnds: true }
    );
    const upright = makeMesh(`perch_upright_${sx > 0 ? 'l' : 'r'}`, uprightGeo, matIron);
    animGroup.add(upright);
    uprightGeo.dispose();
  }

  // Central ornamental gothic ring beneath perch bar
  const centerScroll = makeMesh('perch_center_ring', new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 16), matIron);
  centerScroll.position.set(0, L.abacusTopY + 0.115 * S, 0);
  animGroup.add(centerScroll);
  makeStrutBetween('perch_center_stem', [0, L.abacusTopY + 0.03 * S, 0], [0, L.perchBarY, 0], 0.013 * S, matIron, { parent: animGroup, embed: 0.012 * S });

  // Horizontal forged iron perch crossbar with tapered spear finials
  const perchBarGeo = makeTaperedTube(
    [[-0.31 * S, L.perchBarY, 0], [-0.24 * S, L.perchBarY, 0], [0, L.perchBarY, 0], [0.24 * S, L.perchBarY, 0], [0.31 * S, L.perchBarY, 0]],
    [0.006 * S, L.rPerch * 1.15, L.rPerch, L.rPerch * 1.15, 0.006 * S],
    12, 8, { capEnds: true }
  );
  const perchBar = markNamedPart(makeMesh('perch_crossbar', perchBarGeo, matIron));
  animGroup.add(perchBar);
  perchBarGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const fr = makeMesh(`perch_finial_collar_${sx > 0 ? 'l' : 'r'}`, finialRingGeo, matBrass);
    fr.rotation.y = Math.PI * 0.5;
    fr.position.set(sx * 0.235 * S, L.perchBarY, 0);
    animGroup.add(fr);
  }
  finialRingGeo.dispose();

  // 5. Optional Asymmetric Wrought-Iron Hanging Lantern & Creeping Ivy/Moss
  if (L.hasLanternAndIvy) {
    // Forged iron wall scroll bracket extending toward +X
    const bracketGeo = makeTaperedTube(
      [
        [L.rShaft * 0.92, L.collarY, L.lanternZ],
        [L.rShaft + 0.16 * S, L.collarY + 0.11 * S, L.lanternZ],
        [L.lanternX - 0.04 * S, L.lanternHookY + 0.03 * S, L.lanternZ],
        [L.lanternX, L.lanternHookY, L.lanternZ]
      ],
      [0.022 * S, 0.018 * S, 0.015 * S, 0.013 * S],
      12, 7, { capEnds: true }
    );
    const bracketMesh = markNamedPart(makeMesh('lantern_scroll_bracket', bracketGeo, matIron));
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [L.rShaft * 0.96, L.collarY - 0.14 * S, L.lanternZ],
      [L.rShaft + 0.24 * S, L.collarY + 0.12 * S, L.lanternZ],
      0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S }
    );

    // Bridge hook to lantern top with chain strut
    const lanternCapTopY = L.lanternBodyY + 0.165 * S;
    makeStrutBetween(
      'lantern_chain',
      [L.lanternX, L.lanternHookY, L.lanternZ],
      [L.lanternX, lanternCapTopY, L.lanternZ],
      0.010 * S, matIron, { parent: animGroup, embed: 0.014 * S }
    );

    // Lantern peaked hood cap (watertight lathe)
    const capLanternGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.01 * S],
      [L.rLantern * 1.24, -0.01 * S],
      [L.rLantern * 1.18, 0.022 * S],
      [L.rLantern * 0.56, 0.095 * S],
      [0.022 * S, 0.125 * S],
      [0, 0.135 * S]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', capLanternGeo, matIron));
    lanternCap.position.set(L.lanternX, L.lanternBodyY + 0.05 * S, L.lanternZ);
    animGroup.add(lanternCap);
    capLanternGeo.dispose();

    // Lantern base bowl & finial
    const baseLanternGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.075 * S],
      [0.024 * S, -0.045 * S],
      [L.rLantern * 0.98, 0.0],
      [L.rLantern * 1.08, 0.024 * S],
      [0, 0.024 * S]
    ], 8));
    const lanternBase = makeMesh('lantern_base_bowl', baseLanternGeo, matIron);
    lanternBase.position.set(L.lanternX, L.lanternBodyY - 0.095 * S, L.lanternZ);
    animGroup.add(lanternBase);
    baseLanternGeo.dispose();

    // 4 forged corner mullions bridging lantern cap to base
    for (let m = 0; m < 4; m++) {
      const ang = (m / 4) * Math.PI * 2 + Math.PI / 4;
      const mx = L.lanternX + Math.cos(ang) * (L.rLantern * 0.92);
      const mz = L.lanternZ + Math.sin(ang) * (L.rLantern * 0.92);
      makeStrutBetween(
        `lantern_mullion_${m + 1}`,
        [mx, L.lanternBodyY - 0.08 * S, mz],
        [mx, L.lanternBodyY + 0.055 * S, mz],
        0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S }
      );
    }

    // Glowing inner flame crystal (day/night emissive) + clear glass cylinder shell
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 1)));
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameMesh.scale.set(0.85, 1.32, 0.85);
    flameMesh.position.set(L.lanternX, L.lanternBodyY - 0.012 * S, L.lanternZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.078 * S],
      [L.rLantern * 0.80, -0.078 * S],
      [L.rLantern * 0.86, 0.048 * S],
      [0, 0.048 * S]
    ], 8);
    const glassMesh = makeMesh('lantern_glass_pane', glassGeo, matGlass, false);
    glassMesh.position.set(L.lanternX, L.lanternBodyY, L.lanternZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // Spiraling ivy vine wrapping tightly around the fluted shaft
    const vineGeo = wrapRibbonOnSurface(
      (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        return L.rShaft * (1.06 - 0.08 * u) + L.rRib * 0.65;
      },
      L.shaftBotY + 0.14 * S,
      L.collarY - 0.06 * S,
      { turns: 1.45, samples: 28, thickness: 0.022 * S, width: 0.036 * S, embed: 0.006 * S, startDeg: 35, profile: 'strap' }
    );
    const vineMesh = markNamedPart(makeMesh('column_ivy_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    // Plump vinyl moss cushions nestled on plinth steps & abacus corner
    const mossGeo = makeSmoothBlob(0.078 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.15, seed: 19 });
    for (const [mi, mx, my, mz, sc] of [
      [1, -0.34 * S, L.plinth1H + 0.018 * S, 0.32 * S, 1.05],
      [2, 0.30 * S, L.plinth1H + 0.015 * S, -0.34 * S, 0.92],
      [3, -0.26 * S, L.abacusTopY + 0.016 * S, -0.24 * S, 0.78],
      [4, 0.18 * S, L.dadoBaseY + L.dadoH + L.dadoCapH + 0.012 * S, 0.24 * S, 0.72]
    ]) {
      const m = makeMesh(`column_moss_clump_${mi}`, mossGeo, matMoss);
      m.position.set(mx, my, mz);
      m.scale.setScalar(sc);
      m.rotation.y = rand() * Math.PI * 2;
      animGroup.add(m);
    }
    mossGeo.dispose();
  }

  // 6. Sculpted Vinyl-Chibi Perched Crow on the Iron Crossbar
  if (L.hasPerchedCrow) {
    const crowX = -0.02 * S;
    const crowBodyY = L.perchBarY + 0.215 * S;
    const crowBodyZ = -0.015 * S;

    // Legs & gripping talons anchored directly onto the iron perch bar
    for (const sx of [-1, 1]) {
      const lx = crowX + sx * 0.044 * S;
      const legGeo = makeTaperedTube(
        [
          [lx, L.perchBarY + 0.145 * S, 0.008 * S],
          [lx, L.perchBarY + 0.068 * S, -0.010 * S],
          [lx, L.perchBarY + 0.006 * S, 0.004 * S]
        ],
        [0.018 * S, 0.012 * S, 0.011 * S],
        8, 6, { capEnds: true }
      );
      const leg = makeMesh(`crow_leg_${sx > 0 ? 'l' : 'r'}`, legGeo, matBeak);
      animGroup.add(leg);
      legGeo.dispose();

      // 3 gripping front toes + 1 rear hallux wrapping around L.rPerch
      for (const [ti, dx] of [[1, -0.018 * S], [2, 0], [3, 0.018 * S]]) {
        const toeGeo = makeTaperedTube(
          [
            [lx, L.perchBarY + 0.010 * S, 0.004 * S],
            [lx + dx * 0.65, L.perchBarY + 0.014 * S, L.rPerch + 0.012 * S],
            [lx + dx, L.perchBarY - 0.012 * S, L.rPerch + 0.018 * S]
          ],
          [0.008 * S, 0.007 * S, 0.004 * S],
          6, 5, { capEnds: true }
        );
        const toe = makeMesh(`crow_toe_${sx > 0 ? 'l' : 'r'}_${ti}`, toeGeo, matBeak);
        animGroup.add(toe);
        toeGeo.dispose();
      }
      const halluxGeo = makeTaperedTube(
        [
          [lx, L.perchBarY + 0.010 * S, 0.002 * S],
          [lx, L.perchBarY + 0.012 * S, -(L.rPerch + 0.012 * S)],
          [lx, L.perchBarY - 0.010 * S, -(L.rPerch + 0.016 * S)]
        ],
        [0.008 * S, 0.007 * S, 0.004 * S],
        6, 5, { capEnds: true }
      );
      const hallux = makeMesh(`crow_hallux_${sx > 0 ? 'l' : 'r'}`, halluxGeo, matBeak);
      animGroup.add(hallux);
      halluxGeo.dispose();
    }

    // Plump teardrop vinyl crow torso (watertight lathe)
    const crowBodyGeo = makeLatheProfile([
      [0, -0.155 * S],
      [0.048 * S, -0.145 * S],
      [0.095 * S, -0.085 * S],
      [0.122 * S, 0.0],
      [0.114 * S, 0.085 * S],
      [0.082 * S, 0.145 * S],
      [0, 0.165 * S]
    ], 14, [0.92, 1.0, 1.08]);
    const crowBody = markNamedPart(makeMesh('crow_body', crowBodyGeo, matCrow));
    crowBody.position.set(crowX, crowBodyY, crowBodyZ);
    crowBody.rotation.set(0.48, 0.08, 0);
    animGroup.add(crowBody);
    crowBodyGeo.dispose();

    // Puffed chest ruff plumage
    const ruffGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.08, scaleY: 0.92, scaleZ: 0.85, seed: 31 });
    const ruff = makeMesh('crow_chest_ruff', ruffGeo, matCrowAccent);
    ruff.position.set(crowX + 0.004 * S, crowBodyY + 0.095 * S, crowBodyZ + 0.068 * S);
    animGroup.add(ruff);
    ruffGeo.dispose();

    // Folded layered wings hugging both flanks (2 feather tiers per side)
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wMainGeo = makeFeatherGeo(0.28 * S, 0.105 * S, 0.026 * S, {
        side: sideTag, droop: 0.03 * S, curveX: -sx * 0.025 * S, tipSharpness: 0.65, style: 'avian_organic'
      });
      const wMain = markNamedPart(makeMesh(`crow_wing_primary_${sideTag}`, wMainGeo, matCrow));
      wMain.position.set(crowX + sx * 0.098 * S, crowBodyY + 0.068 * S, crowBodyZ + 0.028 * S);
      wMain.rotation.set(0.62, Math.PI + sx * 0.20, -sx * 0.22);
      animGroup.add(wMain);
      wMainGeo.dispose();

      const wCovGeo = makeFeatherGeo(0.18 * S, 0.082 * S, 0.022 * S, {
        side: sideTag, droop: 0.02 * S, curveX: -sx * 0.018 * S, tipSharpness: 0.55, style: 'avian_organic'
      });
      const wCov = makeMesh(`crow_wing_covert_${sideTag}`, wCovGeo, matCrowAccent);
      wCov.position.set(crowX + sx * 0.106 * S, crowBodyY + 0.086 * S, crowBodyZ + 0.042 * S);
      wCov.rotation.set(0.56, Math.PI + sx * 0.24, -sx * 0.24);
      animGroup.add(wCov);
      wCovGeo.dispose();
    }

    // Fanned 3-feather tail angling downward behind the perch bar
    for (const [ti, yawOff, pitchOff] of [[1, -0.22, 0.03], [2, 0, 0], [3, 0.22, 0.03]]) {
      const tailGeo = makeFeatherGeo(0.23 * S, 0.056 * S, 0.014 * S, {
        droop: 0.022 * S, tipSharpness: 0.50, style: 'avian_organic'
      });
      const tf = makeMesh(`crow_tail_feather_${ti}`, tailGeo, ti === 2 ? matCrow : matCrowAccent);
      tf.position.set(crowX, crowBodyY - 0.095 * S, crowBodyZ - 0.082 * S);
      tf.rotation.set(0.72 + pitchOff, Math.PI + yawOff, 0);
      animGroup.add(tf);
      tailGeo.dispose();
    }

    // Expressive turned crow head, curved beak & glossy stylized eyes
    const headYaw = 0.26;
    const headX = crowX + 0.016 * S;
    const headY = crowBodyY + 0.168 * S;
    const headZ = crowBodyZ + 0.082 * S;

    const headGroup = new THREE.Group();
    headGroup.name = 'crow_head_group';
    headGroup.position.set(headX, headY, headZ);
    headGroup.rotation.set(-0.08, headYaw, 0.05);
    animGroup.add(headGroup);

    const headGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 12, amp: 0.04, scaleX: 0.96, scaleY: 0.94, scaleZ: 1.08, seed: 42 });
    const headMesh = markNamedPart(makeMesh('crow_head', headGeo, matCrow));
    headGroup.add(headMesh);
    headGeo.dispose();

    // Subtle crown feather crest tuft
    const crestGeo = makeFeatherGeo(0.082 * S, 0.036 * S, 0.012 * S, { droop: 0.012 * S, style: 'avian_organic' });
    const crestMesh = makeMesh('crow_crown_tuft', crestGeo, matCrowAccent);
    crestMesh.position.set(0, 0.068 * S, -0.012 * S);
    crestMesh.rotation.set(-0.42, Math.PI, 0);
    headGroup.add(crestMesh);
    crestGeo.dispose();

    // Curved upper & lower raven beak
    const upperBeakGeo = makeTaperedTube(
      [[0, 0.012 * S, 0.064 * S], [0, 0.010 * S, 0.125 * S], [0, -0.014 * S, 0.175 * S]],
      [0.030 * S, 0.020 * S, 0.005 * S],
      8, 6, { capEnds: true, aspect: 1.15, normalHint: [0, 1, 0] }
    );
    const upperBeak = markNamedPart(makeMesh('crow_beak_upper', bakeConvexEdgeHighlight(upperBeakGeo), matBeak));
    headGroup.add(upperBeak);
    upperBeakGeo.dispose();

    const lowerBeakGeo = makeTaperedTube(
      [[0, -0.016 * S, 0.062 * S], [0, -0.018 * S, 0.115 * S], [0, -0.020 * S, 0.155 * S]],
      [0.022 * S, 0.014 * S, 0.004 * S],
      6, 6, { capEnds: true }
    );
    const lowerBeak = makeMesh('crow_beak_lower', lowerBeakGeo, matBeak);
    headGroup.add(lowerBeak);
    lowerBeakGeo.dispose();

    // Glossy stylized vinyl eyes
    for (const sx of [-1, 1]) {
      const eyeRes = buildStylizedEye(`crow_eye_${sx > 0 ? 'l' : 'r'}`, {
        radius: 0.022 * S,
        irisColor: eyeHex,
        scleraColor: '#1B1F29',
        pupilShape: 'round',
        highlightStyle: 'single',
        showLash: false
      });
      eyeRes.group.position.set(sx * 0.064 * S, 0.018 * S, 0.052 * S);
      eyeRes.group.rotation.y = sx * 0.72;
      headGroup.add(eyeRes.group);
    }
  }

  // Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinth1W * 0.5 + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.abacusTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('familiar_perch', animGroup, [0, L.perchBarY + L.rPerch, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, dadoMidY, nicheOffset + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinth1, plinth2, dadoMesh, dadoCap], {
    name: 'col_column_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([shaftMesh, capitalMesh, abacusMesh, perchBar], {
    name: 'col_column_shaft',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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