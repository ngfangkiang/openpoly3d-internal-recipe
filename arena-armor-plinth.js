// Asset: arena_armor_plinth | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped stone arena plinth + prismatic reliquary drawer + sculpted gladiator armor display

export const meta = {
  id: 'arena_armor_plinth',
  name: 'Arena Armor Plinth',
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
  affordances: ['placeable_floor', 'openable_container', 'equipment_display', 'customizable_colorway'],
  sceneTags: ['arena', 'armor', 'plinth', 'pedestal', 'gladiator', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center turntable cradle of the plinth for helmets, shields, or trophy props',
    interior_socket: 'Inside the sliding front reliquary drawer for arena seals or small pickups',
    slot_1: 'Upper armor rack mount point above the plinth cradle for weapons or shields'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_stone',
      options: ['colosseum_stone', 'obsidian_iron', 'gilded_champion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasArmorDisplay: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Colosseum Champion Plinth',
      values: { colorway: 'colosseum_stone', accentColor: '', plinthHeight: 0.92, hasArmorDisplay: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Stone Pedestal',
      values: { colorway: 'colosseum_stone', accentColor: '', plinthHeight: 0.72, hasArmorDisplay: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Armor Stand',
      values: { colorway: 'gilded_champion', accentColor: '', plinthHeight: 1.16, hasArmorDisplay: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Rune Plinth',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', plinthHeight: 0.96, hasArmorDisplay: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Open Reliquary Plinth',
      values: { colorway: 'gilded_champion', accentColor: '#FF9E2C', plinthHeight: 1.08, hasArmorDisplay: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_iron_brazier',
    'champion_laurel_shield',
    'arena_victory_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeCurvedPatch, makeSubdividedSheet, makeTaperedTube,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_stone', 'obsidian_iron', 'gilded_champion'], 'colosseum_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.72, 1.18, 0.92);
  const hasArmorDisplay = options.hasArmorDisplay !== undefined ? Boolean(options.hasArmorDisplay) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasArmorDisplay, openAmount, nightMode, scale: scaleVal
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
    colosseum_stone: {
      stone: '#A59A89', trimStone: '#6A655D', iron: '#3A414A',
      brass: '#D4A24C', steel: '#B8C4D0', cloth: '#C93B4B',
      leather: '#5A3A22', rune: '#FF9E2C'
    },
    obsidian_iron: {
      stone: '#484E5A', trimStone: '#2E333B', iron: '#2A3038',
      brass: '#9AA6B5', steel: '#697585', cloth: '#2F6FD6',
      leather: '#3E2E24', rune: '#00E5FF'
    },
    gilded_champion: {
      stone: '#BEB6A8', trimStone: '#7A7165', iron: '#3E3832',
      brass: '#E6B84C', steel: '#D2DAE3', cloth: '#8B2E4A',
      leather: '#6B4226', rune: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_stone;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalPlinthH = plinthHeight * S;
  const step1W = 1.08 * S;
  const step1D = 0.98 * S;
  const step1H = 0.11 * S;
  const step2W = 0.90 * S;
  const step2D = 0.80 * S;
  const step2H = 0.095 * S;
  const cap1H = 0.075 * S;
  const cap2H = 0.068 * S;
  const colH = Math.max(0.32 * S, totalPlinthH - step1H - step2H - cap1H - cap2H);
  const colW = 0.68 * S;
  const colD = 0.60 * S;
  const colY = step1H + step2H + colH * 0.5;
  const cap1W = colW + 0.10 * S;
  const cap1D = colD + 0.10 * S;
  const cap1Y = step1H + step2H + colH + cap1H * 0.5;
  const cap2W = colW + 0.18 * S;
  const cap2D = colD + 0.16 * S;
  const cap2Y = step1H + step2H + colH + cap1H + cap2H * 0.5;
  const plinthTopY = step1H + step2H + colH + cap1H + cap2H;
  const recessBorder = 0.085 * S;
  const recessDepth = 0.26 * S;
  const drawerW = colW - recessBorder * 2 - 0.022 * S;
  const drawerH = Math.min(colH - recessBorder * 2 - 0.022 * S, 0.24 * S);
  const drawerD = recessDepth - 0.024 * S;
  const drawerY = colY - colH * 0.04;
  const drawerZ = colD * 0.5 - recessDepth * 0.5 + 0.008 * S;
  const drawerMaxSlide = 0.22 * S;
  const standH = 0.88 * S;
  const cuirassY = plinthTopY + 0.44 * S;
  const helmY = plinthTopY + 0.86 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, totalPlinthH, step1W, step1D, step1H, step2W, step2D, step2H,
    colW, colD, colH, colY, cap1W, cap1D, cap1H, cap1Y, cap2W, cap2D, cap2H, cap2Y,
    plinthTopY, recessBorder, recessDepth, drawerW, drawerH, drawerD, drawerY, drawerZ,
    drawerMaxSlide, standH, cuirassY, helmY, smoothK
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTrimStone = makeMat('mat_plinth_trim_stone', 'stone_mineral', {
    color: pal.trimStone, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_plinth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_armor_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_armor_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matRune = makeMat('mat_plinth_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_stone;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_trim_stone) matByName.mat_plinth_trim_stone.color.set(p.trimStone);
    if (matByName.mat_plinth_iron) matByName.mat_plinth_iron.color.set(p.iron);
    if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_plinth_rune) {
      matByName.mat_plinth_rune.color.set(rCol);
      setDayEmissive(matByName.mat_plinth_rune, rCol, 0.18);
      setNightEmissive(matByName.mat_plinth_rune, rCol, 1.45);
    }
  });

  // 1. Stepped Stone Base & Main Recessed Pedestal Column
  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.022 * S, 2, L.smoothK, 0.96));
  const step1Mesh = markNamedPart(makeMesh('plinth_step_lower', step1Geo, matTrimStone));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step2W, L.step2H + 0.008 * S, L.step2D, 0.018 * S, 2, L.smoothK, 0.95));
  const step2Mesh = markNamedPart(makeMesh('plinth_step_upper', step2Geo, matStone));
  step2Mesh.position.set(0, L.step1H + L.step2H * 0.5 - 0.004 * S, 0);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  const colGeo = makeRecessedPanel(L.colW, L.colH + 0.012 * S, L.colD, L.recessBorder, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const colMesh = markNamedPart(makeMesh('plinth_column', colGeo, matStone));
  colMesh.position.set(0, L.colY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const cap1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.cap1W, L.cap1H + 0.008 * S, L.cap1D, 0.016 * S, 2, L.smoothK, 1.05));
  const cap1Mesh = markNamedPart(makeMesh('plinth_cornice_lower', cap1Geo, matTrimStone));
  cap1Mesh.position.set(0, L.cap1Y, 0);
  animGroup.add(cap1Mesh);
  cap1Geo.dispose();

  const cap2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.cap2W, L.cap2H + 0.008 * S, L.cap2D, 0.018 * S, 2, L.smoothK, 1.03));
  const cap2Mesh = markNamedPart(makeMesh('plinth_cornice_upper', cap2Geo, matStone));
  cap2Mesh.position.set(0, L.cap2Y, 0);
  animGroup.add(cap2Mesh);
  cap2Geo.dispose();

  // Top Brass Turntable Ring Cradle (closed watertight lathe)
  const rCradle = Math.min(L.cap2W, L.cap2D) * 0.34;
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [rCradle, -0.008 * S],
    [rCradle * 1.02, 0.014 * S],
    [rCradle * 0.90, 0.028 * S],
    [rCradle * 0.78, 0.022 * S],
    [0, 0.022 * S]
  ], 24));
  const cradleMesh = markNamedPart(makeMesh('plinth_top_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.plinthTopY, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // 2. Corner Pilasters, Iron Straps, Rivets & Rear Brazier Sconces
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.colH + 0.02 * S, 0.082 * S, 0.012 * S, 1, 2.8));
  const cornerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.colW * 0.5 - 0.014 * S);
      const pz = sz * (L.colD * 0.5 - 0.014 * S);
      const pilaster = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrimStone);
      pilaster.position.set(px, L.colY, pz);
      animGroup.add(pilaster);

      const bracket = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerFootGeo, matIron);
      bracket.position.set(px, L.step1H + L.step2H + 0.026 * S, pz);
      animGroup.add(bracket);

      for (const [ryIdx, ry] of [L.colY - L.colH * 0.34, L.colY + L.colH * 0.34].entries()) {
        const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
        rv.position.set(px + sx * 0.036 * S, ry, pz + sz * 0.036 * S);
        animGroup.add(rv);
      }
    }

    // Side forged iron carrying rings
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.11 * S, 0.008 * S, 1, 2.8));
    const sidePlate = makeMesh(`plinth_ring_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matIron);
    sidePlate.position.set(sx * (L.colW * 0.5 + 0.008 * S), L.colY + 0.04 * S, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const sideRing = makeMesh(`plinth_side_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16), matBrass);
    sideRing.rotation.y = Math.PI / 2;
    sideRing.position.set(sx * (L.colW * 0.5 + 0.022 * S), L.colY - 0.01 * S, 0);
    animGroup.add(sideRing);
  }
  pilasterGeo.dispose(); cornerFootGeo.dispose(); rivetGeo.dispose();

  // Rear Corner Iron Rune Braziers (adds back_34 & top_down silhouette richness)
  const rBowl = 0.068 * S;
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rBowl * 0.42, 0],
    [rBowl * 0.65, 0.024 * S],
    [rBowl, 0.068 * S],
    [rBowl * 0.92, 0.082 * S],
    [rBowl * 0.72, 0.062 * S],
    [0, 0.052 * S]
  ], 14));
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  for (const sx of [-1, 1]) {
    const bx = sx * (L.step2W * 0.5 - 0.078 * S);
    const bz = -(L.step2D * 0.5 - 0.072 * S);
    const postTopY = L.step1H + L.step2H + 0.24 * S;
    makeStrutBetween(
      `brazier_post_${sx > 0 ? 'l' : 'r'}`,
      [bx, L.step1H + L.step2H - 0.012 * S, bz],
      [bx, postTopY, bz],
      [0.024 * S, 0.018 * S],
      matIron,
      { parent: animGroup }
    );
    const bowl = markNamedPart(makeMesh(`plinth_brazier_${sx > 0 ? 'l' : 'r'}`, bowlGeo, matIron));
    bowl.position.set(bx, postTopY - 0.008 * S, bz);
    animGroup.add(bowl);

    const ember = makeMesh(`brazier_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matRune, false);
    ember.position.set(bx, postTopY + 0.068 * S, bz);
    ember.rotation.set(0.25, sx * 0.6, 0.15);
    animGroup.add(ember);
  }
  bowlGeo.dispose(); emberGeo.dispose();

  // Rear Forged Iron Rail & Anchor Hooks (back_34 craftsmanship)
  const rearBarY = L.colY + L.colH * 0.28;
  makeStrutBetween(
    'plinth_rear_bar',
    [-L.colW * 0.34, rearBarY, -(L.colD * 0.5 + 0.026 * S)],
    [L.colW * 0.34, rearBarY, -(L.colD * 0.5 + 0.026 * S)],
    0.014 * S,
    matIron,
    { parent: animGroup }
  );
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `plinth_rear_standoff_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.colW * 0.30, rearBarY, -(L.colD * 0.5 - 0.012 * S)],
      [sx * L.colW * 0.30, rearBarY, -(L.colD * 0.5 + 0.028 * S)],
      0.012 * S,
      matBrass,
      { parent: animGroup }
    );
  }

  // 3. Front Energy Core Medallion (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cap1Y, L.cap1D * 0.5 + 0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.078 * S, 0.042 * S], [0.078 * S, 0.042 * S], [0.062 * S, -0.048 * S], [0, -0.076 * S], [-0.062 * S, -0.048 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const bezelMesh = makeMesh('plinth_core_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, 0, 0);
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const coreGem = makeMesh('plinth_core_gem', coreGemGeo, matRune, false);
  coreGem.position.set(0, -0.006 * S, 0.016 * S);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 4. Prismatic Sliding Front Reliquary Drawer (drawer_relic_pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_relic_pivot', animGroup, [0, L.drawerY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.68, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('relic_drawer_tray', trayGeo, matIron));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const frontFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.032 * S, L.drawerH + 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const frontFace = markNamedPart(makeMesh('relic_drawer_front', frontFaceGeo, matBrass));
  frontFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(frontFace);
  frontFaceGeo.dispose();

  const pullRing = makeMesh('relic_drawer_pull', new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14), matIron);
  pullRing.position.set(0, -0.012 * S, L.drawerD * 0.5 + 0.030 * S);
  drawerOffset.add(pullRing);

  const velvetGeo = makeRoundedBox(L.drawerW - 0.056 * S, 0.018 * S, L.drawerD - 0.056 * S, 0.005 * S, 1, 2.4);
  const velvetPad = makeMesh('relic_drawer_velvet', velvetGeo, matCloth);
  velvetPad.position.set(0, -L.drawerH * 0.14, 0);
  drawerOffset.add(velvetPad);
  velvetGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const sealMesh = markNamedPart(makeMesh('relic_victor_seal', sealGeo, matRune, false));
  sealMesh.position.set(0, -L.drawerH * 0.02, 0.01 * S);
  sealMesh.rotation.set(0.35, 0.55, 0.2);
  drawerOffset.add(sealMesh);
  sealGeo.dispose();

  const tokenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.032 * S, 0.008 * S], [0, 0.008 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const token = makeMesh(`relic_token_${sx > 0 ? 'l' : 'r'}`, tokenGeo, matBrass);
    token.position.set(sx * 0.11 * S, -L.drawerH * 0.09, -0.015 * S);
    token.rotation.z = sx * 0.12;
    drawerOffset.add(token);
  }
  tokenGeo.dispose();

  // 5. Decals: Top Circular Rune Dial + Rear Arena Champion Plaque
  const matTopDial = makeCanvasDecal('mat_plinth_top_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B241B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.29, cy + Math.sin(a) * h * 0.29);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_top_rune_dial', cradleMesh, matTopDial, [rCradle * 1.48, rCradle * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlaque = makeCanvasDecal('mat_arena_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA VICTOR', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('VII · HONOR', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('plinth_rear_plaque', colMesh, matRearPlaque, [L.colW * 0.64, L.colH * 0.38], {
    face: '-z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional Sculpted Arena Armor Display (hasArmorDisplay structural knob)
  if (hasArmorDisplay) {
    // Forged Iron T-Stand
    const rPost = 0.032 * S;
    makeStrutBetween(
      'armor_stand_post',
      [0, L.plinthTopY - 0.015 * S, 0],
      [0, L.plinthTopY + L.standH, 0],
      [rPost * 1.15, rPost * 0.85],
      matIron,
      { parent: animGroup }
    );
    makeStrutBetween(
      'armor_stand_crossbar',
      [-0.36 * S, L.cuirassY + 0.14 * S, 0],
      [0.36 * S, L.cuirassY + 0.14 * S, 0],
      0.022 * S,
      matIron,
      { parent: animGroup }
    );

    // Base collar ring around stand post
    const postCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.085 * S, 0], [0.072 * S, 0.052 * S], [0.042 * S, 0.072 * S], [0, 0.072 * S]
    ], 16));
    const postCollar = makeMesh('armor_stand_collar', postCollarGeo, matBrass);
    postCollar.position.set(0, L.plinthTopY + 0.014 * S, 0);
    animGroup.add(postCollar);
    postCollarGeo.dispose();

    // Sculpted V-Tapered Gladiator Cuirass
    const cuirassGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.40 * S, 0.24 * S, 0.052 * S, 2, 2.25, 1.24));
    const cuirass = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matSteel));
    cuirass.position.set(0, L.cuirassY, 0);
    animGroup.add(cuirass);
    cuirassGeo.dispose();

    // Front Pectoral Brass Relief Plate
    const pecGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.14 * S, 0.085 * S], [0.14 * S, 0.085 * S], [0.11 * S, -0.075 * S], [0, -0.115 * S], [-0.11 * S, -0.075 * S]],
      0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const pecPlate = makeMesh('armor_chest_crest', pecGeo, matBrass);
    pecPlate.position.set(0, L.cuirassY + 0.045 * S, 0.118 * S);
    animGroup.add(pecPlate);
    pecGeo.dispose();

    // Rear Spine Guard Plate (back_34 detail)
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.036 * S, 0.012 * S, 1, 2.5, 1.15));
    const backPlate = makeMesh('armor_back_plate', backPlateGeo, matBrass);
    backPlate.position.set(0, L.cuirassY + 0.02 * S, -0.114 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    // Leather Cinch Belt & Chunky Buckle
    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.082 * S, 0.265 * S, 0.018 * S, 2, 2.6));
    const beltMesh = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
    beltMesh.position.set(0, L.cuirassY - 0.16 * S, 0);
    animGroup.add(beltMesh);
    beltGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.086 * S, 0.032 * S, 0.010 * S, 1, 2.8));
    const buckleMesh = makeMesh('armor_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(0, L.cuirassY - 0.16 * S, 0.132 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    // Draped Crimson Arena Loin Tabard (front & rear)
    const tabardGeo = makeSubdividedSheet(0.22 * S, 0.24 * S, 0.018 * S, {
      segX: 6, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.16,
      curveZ: 0.028 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('armor_front_tabard', tabardGeo, matCloth));
    frontTabard.position.set(0, L.cuirassY - 0.19 * S, 0.124 * S);
    animGroup.add(frontTabard);

    const rearTabard = makeMesh('armor_rear_tabard', tabardGeo, matCloth);
    rearTabard.position.set(0, L.cuirassY - 0.19 * S, -0.124 * S);
    rearTabard.rotation.y = Math.PI;
    animGroup.add(rearTabard);
    tabardGeo.dispose();

    // Twin Sculpted Shoulder Pauldrons + Hero Asymmetry (Left Spiked Crest, Right Draped Sash)
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.22 * S, 0.032 * S, 1.35, 0.85, { segX: 8, segY: 6, oval: 0.65 }));
    const pauldronTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const pMesh = markNamedPart(makeMesh(`armor_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matSteel));
      pMesh.position.set(sx * 0.275 * S, L.cuirassY + 0.145 * S, 0);
      pMesh.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.36);
      animGroup.add(pMesh);

      const pTrim = makeMesh(`armor_pauldron_trim_${sx > 0 ? 'l' : 'r'}`, pauldronTrimGeo, matBrass);
      pTrim.position.set(sx * 0.33 * S, L.cuirassY + 0.075 * S, 0);
      pTrim.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.36);
      animGroup.add(pTrim);
    }
    pauldronGeo.dispose(); pauldronTrimGeo.dispose();

    // Asymmetric Left Gladiator Pauldron Ridge Spike
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0], [0.024 * S, 0], [0, 0.11 * S]],
      0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const leftSpike = makeMesh('armor_pauldron_l_spike', spikeGeo, matBrass);
    leftSpike.position.set(0.32 * S, L.cuirassY + 0.23 * S, 0);
    leftSpike.rotation.z = -0.35 + (rand() - 0.5) * 0.04;
    animGroup.add(leftSpike);
    spikeGeo.dispose();

    // Asymmetric Right Arena Shoulder Sash (draped diagonally across chest to back)
    const sashGeo = makeTaperedTube([
      [-0.22 * S, L.cuirassY + 0.22 * S, 0.04 * S],
      [-0.08 * S, L.cuirassY + 0.08 * S, 0.135 * S],
      [0.14 * S, L.cuirassY - 0.13 * S, 0.132 * S],
      [0.21 * S, L.cuirassY - 0.16 * S, 0.02 * S]
    ], [0.036 * S, 0.038 * S, 0.036 * S, 0.034 * S], 14, 6, { profile: 'strap', aspect: 0.38 });
    const sashMesh = markNamedPart(makeMesh('armor_champion_sash', sashGeo, matCloth));
    animGroup.add(sashMesh);
    sashGeo.dispose();

    // Crested Gladiator Arena Helm atop Stand
    const rHelm = 0.132 * S;
    const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.05 * S],
      [rHelm * 0.92, -0.05 * S],
      [rHelm * 1.02, 0.02 * S],
      [rHelm * 0.98, 0.095 * S],
      [rHelm * 0.78, 0.155 * S],
      [rHelm * 0.38, 0.188 * S],
      [0, 0.195 * S]
    ], 18));
    const helmDome = markNamedPart(makeMesh('armor_helm_dome', helmGeo, matSteel));
    helmDome.position.set(0, L.helmY, 0);
    animGroup.add(helmDome);
    helmGeo.dispose();

    // Sculpted Gladiator Visor Grill & Brow Rim
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.092 * S, 0.055 * S], [0.092 * S, 0.055 * S], [0.075 * S, -0.068 * S], [0, -0.092 * S], [-0.075 * S, -0.068 * S]],
      0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const helmVisor = makeMesh('armor_helm_visor', visorGeo, matBrass);
    helmVisor.position.set(0, L.helmY + 0.015 * S, rHelm * 0.88);
    animGroup.add(helmVisor);
    visorGeo.dispose();

    // Sweeping Crimson Plume Crest (side profile extruded along X)
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.14 * S, 0.04 * S],
      [-0.17 * S, 0.14 * S],
      [-0.06 * S, 0.24 * S],
      [0.09 * S, 0.22 * S],
      [0.14 * S, 0.14 * S],
      [0.08 * S, 0.09 * S],
      [-0.08 * S, 0.08 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    const helmCrest = markNamedPart(makeMesh('armor_helm_crest', crestGeo, matCloth));
    helmCrest.position.set(0, L.helmY + 0.095 * S, 0);
    animGroup.add(helmCrest);
    crestGeo.dispose();

    const crestHolderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.048 * S, 0.18 * S, 0.010 * S, 1, 2.8));
    const crestHolder = makeMesh('armor_helm_crest_base', crestHolderGeo, matBrass);
    crestHolder.position.set(0, L.helmY + 0.185 * S, -0.01 * S);
    animGroup.add(crestHolder);
    crestHolderGeo.dispose();
  }

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.plinthTopY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['helmet', 'shield', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.cuirassY, 0.14 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'shield', 'helmet']
  });

  addCollider({
    name: 'col_plinth_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.step1W * 0.5, L.plinthTopY * 0.5, L.step1D * 0.5],
    layer: 'prop'
  });
  if (hasArmorDisplay) {
    addCollider({
      name: 'col_armor_display',
      type: 'capsule',
      parentNode: animGroup,
      center: [0, L.plinthTopY + 0.58 * S, 0],
      radius: 0.34 * S,
      height: 1.08 * S,
      axis: 'y',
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