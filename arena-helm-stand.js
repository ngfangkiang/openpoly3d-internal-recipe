// Asset: arena_helm_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Arena gladiator helmet display stand with recessed base trophy drawer, shoulder crossbar, and hinged helm visor.

export const meta = {
  id: 'arena_helm_stand',
  name: 'Arena Helm Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'armor_display', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'helmet', 'stand', 'armor', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed pedestal drawer for champion tokens, oil flasks, or small relics',
    top_stack: 'Front cornice ledge on the pedestal for candles, laurels, or small arena props',
    slot_1: 'Left crossbar arm peg for hanging gauntlets, belts, or small gear',
    slot_2: 'Right crossbar arm peg for hanging gauntlets, belts, or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_bronze',
      options: ['imperial_bronze', 'obsidian_gladiator', 'gilded_champion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.48,
      step: 0.05
    },
    hasCrestPlume: {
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
      label: 'Imperial Bronze Stand',
      values: { colorway: 'imperial_bronze', accentColor: '', standHeight: 1.22, hasCrestPlume: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Training Stand',
      values: { colorway: 'obsidian_gladiator', accentColor: '', standHeight: 0.95, hasCrestPlume: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Pedestal',
      values: { colorway: 'gilded_champion', accentColor: '', standHeight: 1.48, hasCrestPlume: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ember-Lit Arena Stand',
      values: { colorway: 'obsidian_gladiator', accentColor: '#FF9E2C', standHeight: 1.26, hasCrestPlume: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unplumed Veteran Stand',
      values: { colorway: 'gilded_champion', accentColor: '#00E5FF', standHeight: 1.15, hasCrestPlume: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_gladius_rack',
    'gladiator_buckler_shield',
    'colosseum_brazier_stand',
    'champion_laurel_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeHelmetShell, makeHelmetVisor,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_bronze', 'obsidian_gladiator', 'gilded_champion'], 'imperial_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.95, 1.48, 1.22);
  const hasCrestPlume = options.hasCrestPlume !== undefined ? Boolean(options.hasCrestPlume) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasCrestPlume, openAmount, nightMode, scale: scaleVal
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
    imperial_bronze: {
      armor: '#A98153',
      brass: '#D8A84E',
      iron: '#3C434D',
      wood: '#7E502C',
      stone: '#7C7872',
      leather: '#5A3722',
      plume: '#C93B4B',
      emissive: '#FF9E2C'
    },
    obsidian_gladiator: {
      armor: '#4A515C',
      brass: '#B8955A',
      iron: '#2B3038',
      wood: '#4E3626',
      stone: '#5E636B',
      leather: '#3E2B22',
      plume: '#D94B38',
      emissive: '#FF5E2B'
    },
    gilded_champion: {
      armor: '#C2CCD6',
      brass: '#E6BA52',
      iron: '#454C57',
      wood: '#6D4325',
      stone: '#8B877E',
      leather: '#6A3E24',
      plume: '#2F6FD6',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_bronze;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);
  const totalStandH = standHeight * S;
  const footH = 0.042 * S;
  const plinthW = 0.54 * S;
  const plinthH = 0.088 * S;
  const plinthD = 0.50 * S;
  const plinthTopY = footH + plinthH - 0.008 * S;

  const pedW = 0.46 * S;
  const pedH = 0.32 * S;
  const pedD = 0.42 * S;
  const pedCenterY = plinthTopY + pedH * 0.5 - 0.008 * S;
  const pedTopY = plinthTopY + pedH - 0.008 * S;

  const capW = 0.51 * S;
  const capH = 0.048 * S;
  const capD = 0.47 * S;
  const capCenterY = pedTopY + capH * 0.5 - 0.008 * S;
  const capTopY = pedTopY + capH - 0.008 * S;

  const pedBorder = 0.046 * S;
  const cavityDepth = pedD * 0.64;
  const drawerW = pedW - 2 * pedBorder - 0.014 * S;
  const drawerH = pedH - 2 * pedBorder - 0.014 * S;
  const drawerD = cavityDepth - 0.022 * S;
  const drawerSlide = drawerD * 0.72;

  const helmH = 0.38 * S;
  const colH = Math.max(0.28 * S, totalStandH - capTopY - helmH * 0.72);
  const crossbarY = capTopY + colH * 0.66;
  const crossbarHalfW = 0.23 * S;
  const helmCenterY = capTopY + colH + helmH * 0.14;
  const visorPivotY = helmCenterY + helmH * 0.06;
  const visorPivotZ = helmH * 0.05;

  const L = strictLayout({
    S, smooth, totalStandH,
    footH, plinthW, plinthH, plinthD, plinthTopY,
    pedW, pedH, pedD, pedCenterY, pedTopY,
    capW, capH, capD, capCenterY, capTopY,
    pedBorder, cavityDepth, drawerW, drawerH, drawerD, drawerSlide,
    helmH, colH, crossbarY, crossbarHalfW, helmCenterY, visorPivotY, visorPivotZ
  });

  const weather = roleProfile.weatheringPreset || 'subtle';
  const matArmor = makeMat('mat_arena_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: weather
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: weather
  });
  const matIron = makeMat('mat_arena_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: weather
  });
  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weather
  });
  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: weather
  });
  const matLeather = makeMat('mat_arena_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matPlume = makeMat('mat_arena_plume', 'cloth_accent', {
    color: pal.plume, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matEmissive = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_bronze;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_arena_armor) matByName.mat_arena_armor.color.set(p.armor);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_leather) matByName.mat_arena_leather.color.set(p.leather);
    if (matByName.mat_arena_plume) matByName.mat_arena_plume.color.set(p.plume);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Pedestal Base & Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('stand_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332417';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#8F6A2E';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA VICTOR', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = '#D8A84E';
    ctx2d.beginPath();
    ctx2d.arc(34, h * 0.5, 6, 0, Math.PI * 2);
    ctx2d.arc(w - 34, h * 0.5, 6, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('stand_front_plaque', plinthMesh, matPlaqueDecal, [0.24 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Main pedestal cabinet with real +Z hollow drawer recess
  const pedGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, L.pedBorder, L.cavityDepth, 0.014 * S, { upAxis: '+z' });
  const pedMesh = markNamedPart(makeMesh('stand_pedestal_body', pedGeo, matWood));
  pedMesh.position.set(0, L.pedCenterY, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.pedH + 0.008 * S, 0.044 * S, 0.009 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`stand_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matBrass);
      pilaster.position.set(sx * (L.pedW * 0.5 - 0.012 * S), L.pedCenterY, sz * (L.pedD * 0.5 - 0.012 * S));
      animGroup.add(pilaster);

      for (const [rIdx, ry] of [[1, -L.pedH * 0.32], [2, L.pedH * 0.32]]) {
        const rivet = makeMesh(`stand_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.pedW * 0.5 - 0.012 * S), L.pedCenterY + ry, sz * (L.pedD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.095 * S, 0.006 * S, 1, L.smooth));
    const sidePlate = makeMesh(`stand_side_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matBrass);
    sidePlate.position.set(sx * (L.pedW * 0.5 + 0.006 * S), L.pedCenterY, 0);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const sideRing = makeMesh(`stand_side_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16), matIron);
    sideRing.rotation.y = Math.PI * 0.5;
    sideRing.position.set(sx * (L.pedW * 0.5 + 0.018 * S), L.pedCenterY - 0.018 * S, 0);
    animGroup.add(sideRing);
  }
  pilasterGeo.dispose();

  // Back-3/4 sculpted armor inspection plate
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.17 * S, 0.018 * S, 0.007 * S, 2, L.smooth));
  const backPlate = markNamedPart(makeMesh('stand_back_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.pedCenterY, -L.pedD * 0.5 - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bRivet = makeMesh(`stand_back_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      bRivet.position.set(sx * 0.105 * S, L.pedCenterY + sy * 0.062 * S, -L.pedD * 0.5 - 0.016 * S);
      animGroup.add(bRivet);
    }
  }
  rivetGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.013 * S, 2, L.smooth, 0.96));
  const capMesh = markNamedPart(makeMesh('stand_cornice_cap', capGeo, matStone));
  capMesh.position.set(0, L.capCenterY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // 2. Pull-Out Pedestal Trophy Drawer (Prismatic Slide Rig)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_base_pivot',
    animGroup,
    [0, L.pedCenterY, L.pedD * 0.5 - L.drawerD * 0.5 - 0.006 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerSlide] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', [0, 0, 0], [0, 0, openAmount * L.drawerSlide]);

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.68, 0.007 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('stand_drawer_tray', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.022 * S, 0.008 * S, 2, L.smooth));
  const drawerFace = markNamedPart(makeMesh('stand_drawer_face', drawerFaceGeo, matBrass));
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const pullBar = makeMesh('stand_drawer_pull', pullBarGeo, matIron);
  pullBar.position.set(0, 0, L.drawerD * 0.5 + 0.030 * S);
  drawerOffset.add(pullBar);
  pullBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const pullPost = makeStrutBetween(
      `stand_drawer_pull_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.040 * S, 0, L.drawerD * 0.5 + 0.010 * S],
      [sx * 0.040 * S, 0, L.drawerD * 0.5 + 0.030 * S],
      0.009 * S,
      matIron,
      { embed: 0.008 * S, parent: drawerOffset }
    );
    drawerOffset.add(pullPost);
  }

  // Trophy medallion resting inside hollow drawer tray
  const trophyRimGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.062 * S, 0.012 * S], [0.052 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const trophyRim = makeMesh('drawer_trophy_rim', trophyRimGeo, matBrass);
  trophyRim.position.set(0, -L.drawerH * 0.24, 0.010 * S);
  drawerOffset.add(trophyRim);
  trophyRimGeo.dispose();

  const trophyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const trophyGem = makeMesh('drawer_trophy_core', trophyGemGeo, matEmissive, false);
  trophyGem.position.set(0, -L.drawerH * 0.24 + 0.024 * S, 0.010 * S);
  trophyGem.scale.set(1.0, 0.65, 1.0);
  drawerOffset.add(trophyGem);
  trophyGemGeo.dispose();

  // 3. Turned Display Column, Shoulder Crossbar & Cushioned Cap
  const colProfile = [
    [0, 0],
    [0.118 * S, 0],
    [0.118 * S, 0.026 * S],
    [0.092 * S, 0.056 * S],
    [0.058 * S, 0.105 * S],
    [0.046 * S, L.colH * 0.44],
    [0.056 * S, L.colH * 0.50],
    [0.046 * S, L.colH * 0.56],
    [0.048 * S, L.colH * 0.84],
    [0.078 * S, L.colH * 0.94],
    [0.072 * S, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colProfile, 20);
  const colMesh = markNamedPart(makeMesh('stand_main_column', colGeo, matWood));
  colMesh.position.set(0, L.capTopY - 0.010 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const baseCollarGeo = makeLatheProfile([
    [0, 0], [0.132 * S, 0], [0.132 * S, 0.022 * S], [0.106 * S, 0.044 * S], [0.068 * S, 0.052 * S], [0, 0.052 * S]
  ], 18);
  const baseCollar = markNamedPart(makeMesh('stand_base_collar', baseCollarGeo, matBrass));
  baseCollar.position.set(0, L.capTopY - 0.004 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const waistRing = makeMesh('stand_waist_ring', new THREE.TorusGeometry(0.056 * S, 0.012 * S, 10, 20), matBrass);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.capTopY + L.colH * 0.49, 0);
  animGroup.add(waistRing);

  // Crossbar hub, arms, struts & leather hanging loops
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.088 * S, 0.112 * S, 0.014 * S, 2, L.smooth));
  const hubMesh = markNamedPart(makeMesh('stand_crossbar_hub', hubGeo, matBrass));
  hubMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossbarHalfW * 2.0, 0.044 * S, 0.048 * S, 0.012 * S, 2, L.smooth));
  const armMesh = markNamedPart(makeMesh('stand_crossbar_beam', armGeo, matWood));
  armMesh.position.set(0, L.crossbarY, 0);
  animGroup.add(armMesh);
  armGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.018 * S], [0.026 * S, 0.038 * S], [0.014 * S, 0.052 * S], [0, 0.058 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`stand_arm_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.crossbarHalfW - 0.008 * S), L.crossbarY, 0);
    animGroup.add(finial);

    makeStrutBetween(
      `stand_arm_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.042 * S, L.capTopY + L.colH * 0.48, 0],
      [sx * (L.crossbarHalfW * 0.72), L.crossbarY, 0],
      [0.012 * S, 0.010 * S],
      matIron,
      { embed: 0.016 * S, parent: animGroup }
    );

    const strapLoopGeo = makeTaperedTube([
      [sx * (L.crossbarHalfW * 0.62), L.crossbarY + 0.024 * S, 0.026 * S],
      [sx * (L.crossbarHalfW * 0.62), L.crossbarY - 0.048 * S, 0.032 * S],
      [sx * (L.crossbarHalfW * 0.62), L.crossbarY - 0.072 * S, 0],
      [sx * (L.crossbarHalfW * 0.62), L.crossbarY - 0.048 * S, -0.032 * S],
      [sx * (L.crossbarHalfW * 0.62), L.crossbarY + 0.024 * S, -0.026 * S]
    ], 0.011 * S, 12, 8, { profile: 'strap', closed: true });
    const strapLoop = makeMesh(`stand_strap_loop_${sx > 0 ? 'l' : 'r'}`, strapLoopGeo, matLeather);
    animGroup.add(strapLoop);
    strapLoopGeo.dispose();
  }
  finialGeo.dispose();

  // Cushioned leather dome cap cradling the helmet inside
  const cushionGeo = makeLatheProfile([
    [0, 0],
    [0.076 * S, 0],
    [0.104 * S, 0.032 * S],
    [0.098 * S, 0.074 * S],
    [0.068 * S, 0.105 * S],
    [0, 0.118 * S]
  ], 18);
  const cushionMesh = markNamedPart(makeMesh('stand_helm_cushion', cushionGeo, matLeather));
  cushionMesh.position.set(0, L.capTopY + L.colH - 0.022 * S, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  // 4. Hero Arena Gladiator Helmet & Hinged Visor
  const helmCfg = {
    style: 'combat_helm',
    expand: 1.12,
    crownExpand: 1.15,
    sideExpand: 1.12,
    backExpand: 1.14,
    wallThick: 0.020 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 26,
    faceBotElevDeg: -34,
    aperturePower: 2.4,
    chinGuard: false,
    crownRidge: 0.015 * S,
    browPeak: 0.014 * S,
    browOverhang: 0.018 * S,
    napeFlare: 0.022 * S
  };
  const helmGeo = makeHelmetShell(L.helmH, helmCfg);
  const helmMesh = markNamedPart(makeMesh('arena_helm_shell', helmGeo, matArmor));
  helmMesh.position.set(0, L.helmCenterY, 0);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  // Temple hinge bosses + decorative cheek rivets
  const bossGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.022 * S, 12);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`arena_helm_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
    boss.rotation.z = Math.PI * 0.5;
    boss.position.set(sx * L.helmH * 0.48, L.visorPivotY, L.visorPivotZ);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // Hinged Armored Visor
  const visorPivotLocal = [0, L.helmH * 0.06, L.helmH * 0.05];
  const visorPivot = markNamedPart(mountPivotAtLocal(
    'visor_pivot',
    animGroup,
    [0, L.visorPivotY, L.visorPivotZ],
    {
      role: 'visor_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-58, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const visorGeo = makeHelmetVisor(L.helmH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    visorThick: 0.014 * S,
    keelRidge: 0.014 * S,
    browStep: 0.010 * S,
    pivotOrigin: visorPivotLocal
  });
  const visorMesh = markNamedPart(makeMesh('arena_helm_visor', visorGeo, matBrass));
  visorOffset.add(visorMesh);
  visorGeo.dispose();

  const visorGlowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, L.smooth));
  const visorGlow = makeMesh('arena_visor_rune_glow', visorGlowGeo, matEmissive, false);
  visorGlow.position.set(0, L.helmH * 0.04, L.helmH * 0.455);
  visorOffset.add(visorGlow);
  visorGlowGeo.dispose();

  // 5. Conditional Crest Plume & Brow Laurels vs. Veteran Spine
  if (hasCrestPlume) {
    const combPts = [
      [L.helmH * 0.20, L.helmH * 0.44],
      [L.helmH * 0.06, L.helmH * 0.56],
      [-L.helmH * 0.14, L.helmH * 0.56],
      [-L.helmH * 0.34, L.helmH * 0.44],
      [-L.helmH * 0.30, L.helmH * 0.34],
      [L.helmH * 0.16, L.helmH * 0.36]
    ];
    const combGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(combPts, 0.026 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const combMesh = markNamedPart(makeMesh('arena_helm_crest_comb', combGeo, matBrass));
    combMesh.position.set(0, L.helmCenterY, 0);
    animGroup.add(combMesh);
    combGeo.dispose();

    const plumePts = [
      [0, L.helmCenterY + L.helmH * 0.54, L.helmH * 0.24],
      [0, L.helmCenterY + L.helmH * 0.70, L.helmH * 0.08],
      [0, L.helmCenterY + L.helmH * 0.72, -L.helmH * 0.14],
      [0, L.helmCenterY + L.helmH * 0.58, -L.helmH * 0.38],
      [0, L.helmCenterY + L.helmH * 0.32, -L.helmH * 0.54],
      [0, L.helmCenterY + L.helmH * 0.12, -L.helmH * 0.58]
    ];
    const plumeRadii = [0.022 * S, 0.042 * S, 0.048 * S, 0.044 * S, 0.032 * S, 0.014 * S];
    const plumeGeo = makeTaperedTube(plumePts, plumeRadii, 22, 12, {
      profile: 'ribbon', aspect: 1.75, normalHint: [0, 1, 0]
    });
    const plumeMesh = markNamedPart(makeMesh('arena_helm_plume', plumeGeo, matPlume));
    animGroup.add(plumeMesh);
    plumeGeo.dispose();

    const wingPts = [
      [0, -0.022 * S],
      [0.042 * S, 0.016 * S],
      [-0.082 * S, 0.068 * S],
      [-0.125 * S, 0.046 * S],
      [-0.068 * S, -0.008 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.014 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`arena_helm_laurel_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
      wing.position.set(sx * L.helmH * 0.47, L.visorPivotY + 0.032 * S, L.visorPivotZ);
      wing.rotation.set(-0.18, sx * 0.24, sx * -0.14);
      animGroup.add(wing);
    }
    wingGeo.dispose();
  } else {
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, L.helmH * 0.62, 0.010 * S, 2, L.smooth));
    const spineMesh = markNamedPart(makeMesh('arena_helm_veteran_spine', spineGeo, matIron));
    spineMesh.position.set(0, L.helmCenterY + L.helmH * 0.46, -L.helmH * 0.04);
    animGroup.add(spineMesh);
    spineGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY, L.capD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.crossbarHalfW, L.crossbarY + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.crossbarHalfW, L.crossbarY + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedMesh, capMesh], {
    name: 'col_stand_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, helmMesh], {
    name: 'col_stand_helm',
    type: 'capsule',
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