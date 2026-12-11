// Asset: sword_polishing_bench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan sword-polishing workbench with rotary whetstone wheel, water trough, sliding tool drawer, gooseneck lantern & resting hero blade.

export const meta = {
  id: 'sword_polishing_bench',
  name: 'Sword Polishing Bench',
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
  affordances: ['placeable_floor', 'crafting_station', 'openable_drawer', 'rotary_grindstone', 'customizable_colorway'],
  sceneTags: ['crafting', 'blacksmith', 'sword', 'polishing', 'whetstone', 'bench', 'workshop', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center blade-polishing cradle surface for resting weapons or tools',
    interior_socket: 'Inside sliding front tool drawer cavity for oils, cloths, or small pickups',
    slot_1: 'Left tabletop prep area for whetstones, vials, or small crafting props',
    slot_2: 'Lower timber storage shelf for buckets, ingots, or spare stone blocks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'ebony_dojo', 'iron_armory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.10,
      max: 1.55,
      step: 0.05
    },
    hasSwordOnBench: {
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
      label: 'Artisan Oak Bench',
      values: { colorway: 'artisan_oak', accentColor: '', benchWidth: 1.32, hasSwordOnBench: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bench',
      values: { colorway: 'iron_armory', accentColor: '', benchWidth: 1.10, hasSwordOnBench: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Master Bench',
      values: { colorway: 'ebony_dojo', accentColor: '', benchWidth: 1.55, hasSwordOnBench: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Bench',
      values: { colorway: 'ebony_dojo', accentColor: '#FF9E2C', benchWidth: 1.35, hasSwordOnBench: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Armory Prep Table',
      values: { colorway: 'iron_armory', accentColor: '#00E5FF', benchWidth: 1.45, hasSwordOnBench: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'blacksmith_quench_trough',
    'wooden_weapon_rack',
    'master_smithing_anvil',
    'whetstone_oil_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'ebony_dojo', 'iron_armory'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.10, 1.55, 1.32);
  const hasSwordOnBench = options.hasSwordOnBench !== undefined ? Boolean(options.hasSwordOnBench) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasSwordOnBench, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    artisan_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#848B96',
      stoneFine: '#C8BFA8',
      iron: '#3A414A',
      steel: '#C4D0DC',
      brass: '#D4A24C',
      leather: '#5A3A22',
      cloth: '#E8DEC8',
      water: '#4EA6C8',
      glow: '#FF9E2C'
    },
    ebony_dojo: {
      wood: '#5E402B',
      woodDark: '#3A261B',
      stone: '#737B88',
      stoneFine: '#D6CCB6',
      iron: '#2E343D',
      steel: '#CBD6E2',
      brass: '#E0AE52',
      leather: '#6D2E32',
      cloth: '#F2E9D8',
      water: '#3F96B8',
      glow: '#FF9E2C'
    },
    iron_armory: {
      wood: '#7A5B42',
      woodDark: '#4D392A',
      stone: '#7A828E',
      stoneFine: '#B8B6AE',
      iron: '#343B45',
      steel: '#B8C4D0',
      brass: '#C99642',
      leather: '#483428',
      cloth: '#D5CBB8',
      water: '#4A8FA8',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const benchW = benchWidth * S;
  const benchD = 0.66 * S;
  const tableY = 0.80 * S;
  const topH = 0.068 * S;
  const legW = 0.072 * S;
  const legH = tableY - topH;
  const legInsetX = benchW * 0.5 - legW * 0.5 - 0.045 * S;
  const legInsetZ = benchD * 0.5 - legW * 0.5 - 0.042 * S;
  const shelfY = 0.23 * S;
  const shelfH = 0.032 * S;
  const apronH = 0.165 * S;
  const apronY = tableY - topH - apronH * 0.5;
  const drawerBayW = benchW * 0.44;
  const drawerBayD = benchD - 0.12 * S;
  const drawerX = -benchW * 0.17;
  const drawerMaxSlide = 0.22 * S;
  const backSplashH = 0.16 * S;
  const backSplashD = 0.034 * S;
  const wheelX = benchW * 0.32;
  const wheelZ = 0.015 * S;
  const rWheel = 0.145 * S;
  const wheelThick = 0.078 * S;
  const wheelY = tableY + rWheel * 0.82;
  const troughW = wheelThick + 0.092 * S;
  const troughH = 0.088 * S;
  const troughD = rWheel * 2.18;
  const cradleLX = -benchW * 0.31;
  const cradleRX = benchW * 0.05;
  const cradleZ = 0.065 * S;
  const cradleH = 0.115 * S;
  const lanternX = -benchW * 0.43;
  const lanternZ = -benchD * 0.36;

  const L = strictLayout({
    S, benchW, benchD, tableY, topH, legW, legH, legInsetX, legInsetZ,
    shelfY, shelfH, apronH, apronY, drawerBayW, drawerBayD, drawerX, drawerMaxSlide,
    backSplashH, backSplashD, wheelX, wheelZ, rWheel, wheelThick, wheelY,
    troughW, troughH, troughD, cradleLX, cradleRX, cradleZ, cradleH, lanternX, lanternZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_bench_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: weather
  });
  const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: weather
  });
  const matStone = makeMat('mat_whetstone_coarse', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle', aoAxis: 'radial_y'
  });
  const matStoneFine = makeMat('mat_whetstone_fine', 'stone_mineral', {
    color: pal.stoneFine, roughness: 0.82, metalness: 0.03
  });
  const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weather
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_bench_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matCloth = makeMat('mat_polish_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water, roughness: 0.12, metalness: 0.18,
    transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
    if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
    if (matByName.mat_whetstone_coarse) matByName.mat_whetstone_coarse.color.set(p.stone);
    if (matByName.mat_whetstone_fine) matByName.mat_whetstone_fine.color.set(p.stoneFine);
    if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
    if (matByName.mat_polish_cloth) matByName.mat_polish_cloth.color.set(p.cloth);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Primary Timber Frame: Tabletop Slab, 4 Legs, Foot Shoes, Lower Shelf & Rear X-Bracing
  const topGeo = makeRoundedBox(L.benchW, L.topH, L.benchD, 0.016 * S, 2, smooth);
  const topMesh = markNamedPart(makeMesh('bench_tabletop', topGeo, matWood));
  topMesh.position.set(0, L.tableY - L.topH * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.012 * S, 0.022 * S, L.benchD + 0.012 * S, 0.006 * S, 1, 2.8));
  const trimBand = makeMesh('bench_top_iron_band', trimBandGeo, matIron);
  trimBand.position.set(0, L.tableY - L.topH * 0.5, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const legGeo = makeRoundedBox(L.legW, L.legH + 0.012 * S, L.legW, 0.012 * S, 2, smooth, 0.94);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.016 * S, 0.048 * S, L.legW + 0.016 * S, 0.010 * S, 1, 2.8));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.018 * S, 0.065 * S, L.legW + 0.018 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * L.legInsetX;
      const lz = sz * L.legInsetZ;
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;

      const leg = makeMesh(`bench_leg_${tag}`, legGeo, matWoodDark);
      leg.position.set(lx, L.legH * 0.5 + 0.006 * S, lz);
      animGroup.add(leg);

      const shoe = makeMesh(`bench_foot_shoe_${tag}`, footShoeGeo, matIron);
      shoe.position.set(lx, 0.024 * S, lz);
      animGroup.add(shoe);

      const bracket = makeMesh(`bench_top_bracket_${tag}`, cornerBracketGeo, matIron);
      bracket.position.set(lx, L.legH - 0.036 * S, lz);
      animGroup.add(bracket);

      const rivet = makeMesh(`bench_bracket_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(lx, L.legH - 0.036 * S, lz + sz * (L.legW * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  legGeo.dispose(); footShoeGeo.dispose(); cornerBracketGeo.dispose(); rivetGeo.dispose();

  // Stretcher Rails & Lower Slatted Storage Shelf
  const sideRailGeo = makeRoundedBox(0.038 * S, 0.052 * S, L.legInsetZ * 2, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`bench_side_rail_${sx > 0 ? 'r' : 'l'}`, sideRailGeo, matWoodDark);
    rail.position.set(sx * L.legInsetX, L.shelfY - 0.018 * S, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const longRailGeo = makeRoundedBox(L.legInsetX * 2, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const lRail = makeMesh(`bench_long_rail_${sz > 0 ? 'f' : 'b'}`, longRailGeo, matWoodDark);
    lRail.position.set(0, L.shelfY - 0.018 * S, sz * L.legInsetZ);
    animGroup.add(lRail);
  }
  longRailGeo.dispose();

  const plankCount = 4;
  const shelfDepthSpan = L.legInsetZ * 1.88;
  const plankD = (shelfDepthSpan - (plankCount - 1) * 0.016 * S) / plankCount;
  const plankGeo = makeRoundedBox(L.legInsetX * 2 - L.legW * 0.7, L.shelfH, plankD, 0.006 * S, 1, 2.4);
  for (let i = 0; i < plankCount; i++) {
    const pz = -shelfDepthSpan * 0.5 + plankD * 0.5 + i * (plankD + 0.016 * S);
    const plank = makeMesh(`bench_shelf_plank_${i + 1}`, plankGeo, matWood);
    plank.position.set(0, L.shelfY + L.shelfH * 0.5, pz);
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // Rear Diagonal Timber X-Braces (Back-3/4 Architectural Detail)
  makeStrutBetween(
    'bench_rear_brace_1',
    [-L.legInsetX, L.shelfY + 0.02 * S, -L.legInsetZ],
    [L.legInsetX, L.legH - 0.06 * S, -L.legInsetZ],
    0.018 * S, matWoodDark, { embed: 0.015 * S, parent: animGroup }
  );
  makeStrutBetween(
    'bench_rear_brace_2',
    [L.legInsetX, L.shelfY + 0.02 * S, -L.legInsetZ],
    [-L.legInsetX, L.legH - 0.06 * S, -L.legInsetZ],
    0.018 * S, matWoodDark, { embed: 0.015 * S, parent: animGroup }
  );

  // Upper Rear Backsplash & Tool Rail
  const splashGeo = makeRoundedBox(L.benchW - 0.04 * S, L.backSplashH, L.backSplashD, 0.008 * S, 2, smooth);
  const splashMesh = markNamedPart(makeMesh('bench_backsplash', splashGeo, matWoodDark));
  splashMesh.position.set(0, L.tableY + L.backSplashH * 0.5 - 0.012 * S, -L.benchD * 0.5 + L.backSplashD * 0.5 + 0.012 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // Guild Emblem Plaque on Front Face of Backsplash
  const matGuildDecal = makeCanvasDecal('mat_bench_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.66);
    ctx2d.lineTo(w * 0.84, h * 0.34);
    ctx2d.moveTo(w * 0.16, h * 0.34);
    ctx2d.lineTo(w * 0.84, h * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLADEWORKS', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('bench_guild_plaque', splashMesh, matGuildDecal, [0.24 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [-L.benchW * 0.13, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Recessed Under-Bench Drawer Bay & Sliding Tool Drawer (hinge_mechanism prismatic_slide)
  const bayGeo = makeRecessedPanel(L.drawerBayW, L.apronH, L.drawerBayD, 0.026 * S, L.drawerBayD * 0.82, 0.008 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('bench_drawer_bay', bayGeo, matWoodDark));
  bayMesh.position.set(L.drawerX, L.apronY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const drawerW = L.drawerBayW - 0.068 * S;
  const drawerH = L.apronH - 0.062 * S;
  const drawerD = L.drawerBayD * 0.78;
  const drawerFrontZ = L.drawerBayD * 0.5;

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tools_pivot', animGroup, [L.drawerX, L.apronY, drawerFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.020 * S, drawerH * 0.74, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_tray', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(drawerW + 0.028 * S, drawerH + 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const drawerFace = makeMesh('drawer_front_panel', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullGeo = makeTaperedTube(
    [[-0.065 * S, 0, 0.014 * S], [-0.055 * S, 0, 0.042 * S], [0.055 * S, 0, 0.042 * S], [0.065 * S, 0, 0.014 * S]],
    0.009 * S, 12, 8, { profile: 'round' }
  );
  const drawerPull = makeMesh('drawer_brass_pull', pullGeo, matBrass);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  // Drawer Interior Tools (Polishing Stone Bar, Folded Rag & Brass Oil Vial)
  const innerStoneGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.052 * S, 0.006 * S, 1, 2.4);
  const innerStone = makeMesh('drawer_nagura_stone', innerStoneGeo, matStoneFine);
  innerStone.position.set(-drawerW * 0.24, -drawerH * 0.14, -drawerD * 0.42);
  innerStone.rotation.y = 0.08;
  drawerOffset.add(innerStone);
  innerStoneGeo.dispose();

  const innerClothGeo = makeRoundedBox(0.12 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, 2.1);
  const innerCloth = makeMesh('drawer_polish_rag', innerClothGeo, matCloth);
  innerCloth.position.set(drawerW * 0.18, -drawerH * 0.16, -drawerD * 0.45);
  innerCloth.rotation.y = -0.14;
  drawerOffset.add(innerCloth);
  innerClothGeo.dispose();

  // 3. Rotary Whetstone Wheel Assembly & Water Trough (Right Side of Bench)
  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.022 * S, L.troughH * 0.72, 0.008 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('whetstone_water_trough', troughGeo, matWoodDark));
  troughMesh.position.set(L.wheelX, L.tableY + L.troughH * 0.5 - 0.008 * S, L.wheelZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const waterSlabGeo = makeRoundedBox(L.troughW - 0.048 * S, 0.014 * S, L.troughD - 0.048 * S, 0.004 * S, 1, 2.2);
  const waterSlab = makeMesh('whetstone_trough_water', waterSlabGeo, matWater, false);
  waterSlab.position.set(L.wheelX, L.tableY + L.troughH * 0.64 - 0.008 * S, L.wheelZ);
  animGroup.add(waterSlab);
  waterSlabGeo.dispose();

  // Twin Cast-Iron Wheel Stanchions
  const stanchionOffsetX = L.troughW * 0.5 + 0.026 * S;
  const stanchionH = (L.wheelY - L.tableY) + 0.032 * S;
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0], [0.068 * S, 0], [0.036 * S, stanchionH], [-0.036 * S, stanchionH]],
    0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const stand = makeMesh(`wheel_stanchion_${sx > 0 ? 'r' : 'l'}`, stanchionGeo, matIron);
    stand.position.set(L.wheelX + sx * stanchionOffsetX, L.tableY - 0.008 * S, L.wheelZ);
    animGroup.add(stand);
  }
  stanchionGeo.dispose();

  // Rotary Whetstone Wheel Pivot (Centered Strictly at Axle)
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_grind_pivot', animGroup, [L.wheelX, L.wheelY, L.wheelZ], {
    role: 'grindstone_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x' }
  }));

  const halfThick = L.wheelThick * 0.5;
  const stoneWheelGeo = makeLatheProfile([
    [0, -halfThick],
    [L.rWheel * 0.90, -halfThick],
    [L.rWheel, -halfThick * 0.80],
    [L.rWheel, halfThick * 0.80],
    [L.rWheel * 0.90, halfThick],
    [0, halfThick]
  ], 24, null, 38);
  const stoneWheel = markNamedPart(makeMesh('grindstone_wheel', stoneWheelGeo, matStone));
  stoneWheel.rotation.z = -Math.PI * 0.5;
  wheelPivot.add(stoneWheel);
  stoneWheelGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -halfThick - 0.016 * S],
    [L.rWheel * 0.34, -halfThick - 0.016 * S],
    [L.rWheel * 0.38, -halfThick + 0.004 * S],
    [L.rWheel * 0.38, halfThick - 0.004 * S],
    [L.rWheel * 0.34, halfThick + 0.016 * S],
    [0, halfThick + 0.016 * S]
  ], 16, null, 40);
  const wheelFlange = makeMesh('grindstone_hub_flange', flangeGeo, matIron);
  wheelFlange.rotation.z = -Math.PI * 0.5;
  wheelPivot.add(wheelFlange);
  flangeGeo.dispose();

  // Axle Shaft Spanning Both Stanchions + Hand Crank on Outer (+X) Side
  const rAxle = 0.016 * S;
  const axleSpan = stanchionOffsetX + 0.055 * S;
  const axleGeo = new THREE.CylinderGeometry(rAxle, rAxle, axleSpan * 2, 10);
  const axleMesh = makeMesh('grindstone_axle', axleGeo, matIron);
  axleMesh.rotation.z = -Math.PI * 0.5;
  wheelPivot.add(axleMesh);
  axleGeo.dispose();

  const crankX = stanchionOffsetX + 0.044 * S;
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const crankArm = makeMesh('grindstone_crank_arm', crankArmGeo, matIron);
  crankArm.position.set(crankX, 0.048 * S, 0);
  wheelPivot.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.018 * S, 0.02 * S], [0.018 * S, 0.075 * S], [0.013 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const crankGrip = makeMesh('grindstone_crank_grip', crankGripGeo, matWood);
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(crankX + 0.004 * S, 0.096 * S, 0);
  wheelPivot.add(crankGrip);
  crankGripGeo.dispose();

  // 4. Sculpted Sword Polishing Cradles & Resting Hero Blade (hasSwordOnBench)
  const cradleBaseGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.125 * S, 0.006 * S, 1, 2.4);
  const cradlePostGeo = makeRoundedBox(0.044 * S, L.cradleH * 0.72, 0.036 * S, 0.007 * S, 1, 2.4);
  const cradlePadGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.046 * S, 0.007 * S, 2, 2.1);
  const screwKnobGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 10);

  for (const [tag, cx] of [['l', L.cradleLX], ['r', L.cradleRX]]) {
    const cBase = makeMesh(`sword_cradle_base_${tag}`, cradleBaseGeo, matIron);
    cBase.position.set(cx, L.tableY + 0.006 * S, L.cradleZ);
    animGroup.add(cBase);

    for (const sz of [-1, 1]) {
      const fork = makeMesh(`sword_cradle_fork_${tag}_${sz > 0 ? 'f' : 'b'}`, cradlePostGeo, matWoodDark);
      fork.position.set(cx, L.tableY + L.cradleH * 0.42, L.cradleZ + sz * 0.036 * S);
      animGroup.add(fork);
    }

    const pad = makeMesh(`sword_cradle_pad_${tag}`, cradlePadGeo, matLeather);
    pad.position.set(cx, L.tableY + L.cradleH * 0.48, L.cradleZ);
    animGroup.add(pad);

    const knob = makeMesh(`sword_cradle_screw_${tag}`, screwKnobGeo, matBrass);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(cx, L.tableY + L.cradleH * 0.52, L.cradleZ + 0.062 * S);
    animGroup.add(knob);
  }
  cradleBaseGeo.dispose(); cradlePostGeo.dispose(); cradlePadGeo.dispose(); screwKnobGeo.dispose();

  if (hasSwordOnBench) {
    const swordGroup = markNamedPart(makeGroup('polishing_hero_sword'));
    const gripRes = buildSculptedWeaponGrip(
      { grip: matLeather, metal: matBrass, hardware: matBrass },
      { scale: 0.88 * S, length: 0.16 * S, radius: 0.015 * S, wrapStyle: 'leather_spiral', name: 'bench_sword_grip' }
    );
    swordGroup.add(gripRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.135 * S, 0.006 * S, 1, 2.6));
    const guard = makeMesh('bench_sword_guard', guardGeo, matBrass);
    guard.position.set(0, gripRes.topY + 0.008 * S, 0);
    swordGroup.add(guard);
    guardGeo.dispose();

    const bladeRes = buildHeroBlade(
      { blade: matSteel, core: matIron, emissive: matGlow },
      { scale: 0.90 * S, length: 0.48 * S, widthBase: 0.044 * S, widthShoulder: 0.036 * S, thickX: 0.012 * S, hasFuller: true, hasRunes: false, name: 'bench_sword_blade' }
    );
    bladeRes.group.position.set(0, gripRes.topY + 0.016 * S, 0);
    swordGroup.add(bladeRes.group);

    // Orient sword horizontally along +X resting on both leather pads
    swordGroup.rotation.set(0, 0, -Math.PI * 0.5);
    swordGroup.position.set(L.cradleLX - 0.135 * S, L.tableY + L.cradleH * 0.62, L.cradleZ);
    animGroup.add(swordGroup);
  }

  // 5. Tabletop Artisan Polishing Kit (Bench Whetstones, Camellia Oil Bottle, Cloth Roll)
  const benchStone1Geo = makeRoundedBox(0.185 * S, 0.036 * S, 0.068 * S, 0.007 * S, 2, 2.3);
  const benchStone1 = makeMesh('bench_whetstone_block_1', benchStone1Geo, matStoneFine);
  benchStone1.position.set(-L.benchW * 0.24, L.tableY + 0.012 * S, -L.benchD * 0.24);
  benchStone1.rotation.y = (rand() - 0.5) * 0.09;
  animGroup.add(benchStone1);
  benchStone1Geo.dispose();

  const benchStone2Geo = makeRoundedBox(0.135 * S, 0.026 * S, 0.056 * S, 0.006 * S, 2, 2.3);
  const benchStone2 = makeMesh('bench_whetstone_block_2', benchStone2Geo, matStone);
  benchStone2.position.set(-L.benchW * 0.04, L.tableY + 0.009 * S, -L.benchD * 0.25);
  benchStone2.rotation.y = (rand() - 0.5) * 0.12;
  animGroup.add(benchStone2);
  benchStone2Geo.dispose();

  // Glass Camellia Oil Bottle + Inner Oil + Cork Stopper
  const bottleX = -L.benchW * 0.41;
  const bottleZ = L.benchD * 0.24;
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.018 * S], [0.036 * S, 0.068 * S],
    [0.016 * S, 0.098 * S], [0.016 * S, 0.122 * S], [0.021 * S, 0.128 * S], [0, 0.128 * S]
  ], 14);
  const bottleMesh = makeMesh('oil_bottle_glass', bottleGeo, matGlass, false);
  bottleMesh.position.set(bottleX, L.tableY - 0.004 * S, bottleZ);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const oilCoreGeo = makeLatheProfile([
    [0, 0.008 * S], [0.030 * S, 0.008 * S], [0.031 * S, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const oilCore = makeMesh('oil_bottle_liquid', oilCoreGeo, matBrass, false);
  oilCore.position.set(bottleX, L.tableY - 0.004 * S, bottleZ);
  animGroup.add(oilCore);
  oilCoreGeo.dispose();

  const corkGeo = new THREE.CylinderGeometry(0.014 * S, 0.011 * S, 0.026 * S, 10);
  const cork = makeMesh('oil_bottle_cork', corkGeo, matWood);
  cork.position.set(bottleX, L.tableY + 0.130 * S, bottleZ);
  animGroup.add(cork);
  corkGeo.dispose();

  // Rolled Polishing Cloth with Leather Tie
  const rCloth = 0.030 * S;
  const clothRollGeo = new THREE.CylinderGeometry(rCloth, rCloth, 0.145 * S, 12);
  const clothRoll = makeMesh('polish_cloth_roll', clothRollGeo, matCloth);
  clothRoll.rotation.z = Math.PI * 0.5;
  clothRoll.rotation.y = 0.18;
  clothRoll.position.set(-L.benchW * 0.24, L.tableY + rCloth - 0.005 * S, L.benchD * 0.28);
  animGroup.add(clothRoll);
  clothRollGeo.dispose();

  const tieGeo = new THREE.TorusGeometry(rCloth + 0.002 * S, 0.005 * S, 6, 14);
  const clothTie = makeMesh('polish_cloth_tie', tieGeo, matLeather);
  clothTie.rotation.y = Math.PI * 0.5 + 0.18;
  clothTie.position.set(-L.benchW * 0.24, L.tableY + rCloth - 0.005 * S, L.benchD * 0.28);
  animGroup.add(clothTie);
  tieGeo.dispose();

  // 6. Macro Asymmetric Hero Focal Accent: Back-Left Gooseneck Brass Artisan Lantern
  const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.022 * S, 0.074 * S, 0.006 * S, 1, 2.6));
  const lanternBase = makeMesh('lantern_mount_base', lanternBaseGeo, matIron);
  lanternBase.position.set(L.lanternX, L.tableY + 0.006 * S, L.lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const armPts = [
    [L.lanternX, L.tableY + 0.012 * S, L.lanternZ],
    [L.lanternX, L.tableY + 0.28 * S, L.lanternZ],
    [L.lanternX + 0.02 * S, L.tableY + 0.44 * S, L.lanternZ + 0.05 * S],
    [L.lanternX + 0.06 * S, L.tableY + 0.46 * S, L.lanternZ + 0.12 * S],
    [L.lanternX + 0.08 * S, L.tableY + 0.41 * S, L.lanternZ + 0.15 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 18, 8);
  const lanternArm = markNamedPart(makeMesh('lantern_gooseneck_arm', armGeo, matIron));
  animGroup.add(lanternArm);
  armGeo.dispose();

  const lHeadX = L.lanternX + 0.08 * S;
  const lHeadY = L.tableY + 0.345 * S;
  const lHeadZ = L.lanternZ + 0.15 * S;

  const lanternCapGeo = makeLatheProfile([
    [0, 0.065 * S], [0.018 * S, 0.058 * S], [0.062 * S, 0.036 * S], [0.066 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lHeadX, lHeadY, lHeadZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternFootGeo = makeLatheProfile([
    [0, -0.066 * S], [0.048 * S, -0.066 * S], [0.054 * S, -0.052 * S], [0, -0.052 * S]
  ], 12);
  const lanternFoot = makeMesh('lantern_brass_base', lanternFootGeo, matBrass);
  lanternFoot.position.set(lHeadX, lHeadY, lHeadZ);
  animGroup.add(lanternFoot);
  lanternFootGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.044 * S, 0.038 * S, 0.082 * S, 10);
  const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lHeadX, lHeadY - 0.014 * S, lHeadZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, -0.032 * S], [0.016 * S, -0.024 * S], [0.020 * S, -0.008 * S], [0.011 * S, 0.014 * S], [0, 0.024 * S]
  ], 10);
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
  lanternCore.position.set(lHeadX, lHeadY - 0.012 * S, lHeadZ);
  animGroup.add(lanternCore);
  flameGeo.dispose();

  // 7. Lower Shelf Props: Wooden Water Bucket & Spare Rough Whetstone Stack
  const bucketX = L.benchW * 0.24;
  const bucketZ = 0.02 * S;
  const bucketH = 0.22 * S;
  const rBucketBot = 0.092 * S;
  const rBucketTop = 0.118 * S;
  const bucketGeo = makeLatheProfile([
    [0, 0], [rBucketBot, 0], [rBucketTop, bucketH], [rBucketTop - 0.014 * S, bucketH],
    [rBucketBot - 0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 16, null, 40);
  const bucketMesh = markNamedPart(makeMesh('shelf_water_bucket', bucketGeo, matWood));
  bucketMesh.position.set(bucketX, L.shelfY + L.shelfH - 0.005 * S, bucketZ);
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  for (const [hi, hyRatio] of [[1, 0.26], [2, 0.78]]) {
    const rHoop = rBucketBot + (rBucketTop - rBucketBot) * hyRatio + 0.003 * S;
    const hoopGeo = new THREE.TorusGeometry(rHoop, 0.006 * S, 6, 18);
    const hoop = makeMesh(`bucket_iron_hoop_${hi}`, hoopGeo, matIron);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(bucketX, L.shelfY + L.shelfH + bucketH * hyRatio - 0.005 * S, bucketZ);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  const bucketWaterGeo = new THREE.CylinderGeometry(rBucketTop - 0.018 * S, rBucketTop - 0.018 * S, 0.010 * S, 14);
  const bucketWater = makeMesh('bucket_water_surface', bucketWaterGeo, matWater, false);
  bucketWater.position.set(bucketX, L.shelfY + L.shelfH + bucketH * 0.76, bucketZ);
  animGroup.add(bucketWater);
  bucketWaterGeo.dispose();

  const spareBlockGeo = makeRoundedBox(0.22 * S, 0.056 * S, 0.11 * S, 0.008 * S, 2, 2.3);
  const spare1 = makeMesh('shelf_spare_stone_1', spareBlockGeo, matStone);
  spare1.position.set(-L.benchW * 0.22, L.shelfY + L.shelfH + 0.024 * S, 0.02 * S);
  spare1.rotation.y = 0.06;
  animGroup.add(spare1);

  const spare2 = makeMesh('shelf_spare_stone_2', spareBlockGeo, matStoneFine);
  spare2.position.set(-L.benchW * 0.21, L.shelfY + L.shelfH + 0.078 * S, 0.01 * S);
  spare2.rotation.y = -0.14;
  animGroup.add(spare2);
  spareBlockGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [(L.cradleLX + L.cradleRX) * 0.5, L.tableY + L.cradleH * 0.62, L.cradleZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -drawerH * 0.08, -drawerD * 0.44], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_1', animGroup, [-L.benchW * 0.14, L.tableY, -L.benchD * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [0, L.shelfY + L.shelfH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([topMesh, bayMesh, splashMesh], {
    name: 'col_bench_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([stoneWheel, wheelFlange], {
    name: 'col_grindstone_wheel',
    type: 'box',
    parentNode: wheelPivot,
    layer: 'mechanism'
  });
  addAutoCollider([drawerBox, drawerFace], {
    name: 'col_drawer_tools',
    type: 'box',
    parentNode: drawerOffset,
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