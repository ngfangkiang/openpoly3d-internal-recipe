// Asset: armor_mannequin_plate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Full-plate medieval armor mannequin on carved oak armory plinth with sliding drawer & hinged knight visor.
// Articulated joints: drawer_base_pivot (prismatic_slide), visor_pivot (rigid_pivot), core_pivot (energy_core).

export const meta = {
  id: 'armor_mannequin_plate',
  name: 'Plate Armor Mannequin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'equipment_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'armor', 'mannequin', 'knight', 'plate', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pedestal storage drawer for armor oil, keys, or small loot',
    slot_1: 'Right gauntlet grip rest for displaying a melee sword or polearm',
    slot_2: 'Left forearm mount for displaying a heraldic shield or buckler',
    top_stack: 'Helmet crown mount for crest plumes, crowns, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_steel',
      options: ['royal_steel', 'obsidian_paladin', 'gilded_templar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armorBulk: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasMantleAndPlume: {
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
      label: 'Royal Steel Knight',
      values: { colorway: 'royal_steel', accentColor: '', armorBulk: 1.0, hasMantleAndPlume: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Squire Stand Compact',
      values: { colorway: 'royal_steel', accentColor: '', armorBulk: 0.85, hasMantleAndPlume: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Templar Display',
      values: { colorway: 'gilded_templar', accentColor: '', armorBulk: 1.20, hasMantleAndPlume: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Obsidian Sentinel',
      values: { colorway: 'obsidian_paladin', accentColor: '#00E5FF', armorBulk: 1.05, hasMantleAndPlume: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Parade Plate',
      values: { colorway: 'gilded_templar', accentColor: '#FF9E2C', armorBulk: 1.15, hasMantleAndPlume: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'armory_weapon_rack',
    'medieval_kite_shield',
    'knight_broadsword',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCurvedPatch, makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, makeHelmetShell, makeHelmetVisor,
    createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_steel', 'obsidian_paladin', 'gilded_templar'], 'royal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armorBulk = clamp(options.armorBulk, 0.85, 1.20, 1.0);
  const hasMantleAndPlume = options.hasMantleAndPlume !== undefined ? Boolean(options.hasMantleAndPlume) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, armorBulk, hasMantleAndPlume, openAmount, nightMode, scale: scaleVal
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
    royal_steel:      { steel: '#B4C0CE', steelDark: '#56606E', brass: '#D4A24C', wood: '#7D512D', leather: '#523420', cloth: '#B83242', emissive: '#38BDF8' },
    obsidian_paladin: { steel: '#3B424E', steelDark: '#262B33', brass: '#C89B4B', wood: '#4D3729', leather: '#352620', cloth: '#4C2E6B', emissive: '#00E5FF' },
    gilded_templar:   { steel: '#D2D8E0', steelDark: '#6A655C', brass: '#E6B84C', wood: '#6A4023', leather: '#5E381E', cloth: '#1F56A8', emissive: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_steel;
  const accentHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const B = armorBulk;
  const footH = 0.028 * S;
  const plinthBaseH = 0.056 * S;
  const plinthBodyW = 0.56 * S;
  const plinthBodyH = 0.20 * S;
  const plinthBodyD = 0.48 * S;
  const plinthCapH = 0.044 * S;
  const plinthTopY = footH + plinthBaseH + plinthBodyH + plinthCapH;
  const drawerCenterY = footH + plinthBaseH + plinthBodyH * 0.50;
  const drawerSlideMax = 0.19 * S;

  const legX = 0.118 * S * (0.94 + 0.06 * B);
  const legTopY = plinthTopY + 0.52 * S;
  const torsoBaseY = plinthTopY + 0.49 * S;
  const torsoH = 0.54 * S;
  const shoulderY = torsoBaseY + torsoH * 0.84;
  const shoulderX = 0.245 * S * B;
  const headH = 0.255 * S;
  const headBaseY = torsoBaseY + torsoH + 0.018 * S;
  const headCenterY = headBaseY + headH * 0.46;
  const visorPivotOffsetY = 0.014 * S;
  const visorPivotOffsetZ = 0.012 * S;
  const rPost = 0.030 * S;
  const smoothG2 = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, B, footH, plinthBaseH, plinthBodyW, plinthBodyH, plinthBodyD, plinthCapH,
    plinthTopY, drawerCenterY, drawerSlideMax, legX, legTopY, torsoBaseY, torsoH,
    shoulderY, shoulderX, headH, headBaseY, headCenterY,
    visorPivotOffsetY, visorPivotOffsetZ, rPost, smoothG2,
    hasMantleAndPlume, openAmount
  });

  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteelDark = makeMat('mat_armor_steel_dark', 'secondary_trim', {
    color: pal.steelDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_armor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_armor_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_armor_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matEmissive = makeMat('mat_armor_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.18,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
    const eHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_armor_steel_dark) matByName.mat_armor_steel_dark.color.set(p.steelDark);
    if (matByName.mat_armor_brass) matByName.mat_armor_brass.color.set(p.brass);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_armor_cloth) matByName.mat_armor_cloth.color.set(p.cloth);
    if (matByName.mat_armor_core) {
      matByName.mat_armor_core.color.set(eHex);
      setDayEmissive(matByName.mat_armor_core, eHex, 0.16);
      setNightEmissive(matByName.mat_armor_core, eHex, 1.35);
    }
  });

  // ---- Tier 1: Carved Armory Plinth & Prismatic Sliding Drawer ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.footH + 0.008 * S, 0.092 * S, 0.012 * S, 2, L.smoothG2));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteelDark);
      foot.position.set(sx * (L.plinthBodyW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.plinthBodyD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthBodyW + 0.068 * S, L.plinthBaseH, L.plinthBodyD + 0.068 * S, 0.014 * S, 2, L.smoothG2, 0.94
  ));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matWood));
  plinthBase.position.set(0, L.footH + L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthBodyGeo = makeRecessedPanel(
    L.plinthBodyW, L.plinthBodyH, L.plinthBodyD,
    0.044 * S, L.plinthBodyD * 0.72, 0.014 * S, { upAxis: '+z' }
  );
  const plinthBody = markNamedPart(makeMesh('plinth_body', plinthBodyGeo, matWood));
  plinthBody.position.set(0, L.footH + L.plinthBaseH + L.plinthBodyH * 0.5, 0);
  animGroup.add(plinthBody);
  plinthBodyGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthBodyW + 0.052 * S, L.plinthCapH, L.plinthBodyD + 0.052 * S, 0.014 * S, 2, L.smoothG2, 1.04
  ));
  const plinthCap = markNamedPart(makeMesh('plinth_cap', plinthCapGeo, matWood));
  plinthCap.position.set(0, L.plinthTopY - L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.plinthBodyH + 0.012 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      post.position.set(sx * (L.plinthBodyW * 0.5 - 0.012 * S), L.drawerCenterY, sz * (L.plinthBodyD * 0.5 - 0.012 * S));
      animGroup.add(post);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.plinthBodyW * 0.5 + 0.008 * S), L.plinthTopY - L.plinthCapH * 0.5, sz * (L.plinthBodyD * 0.5 + 0.008 * S));
      animGroup.add(rv);
    }
  }
  cornerTrimGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D07B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL ARMORY', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('plinth_rear_plaque', plinthBody, matPlaqueDecal, [0.28 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.drawerCenterY, L.plinthBodyD * 0.5 - 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: L.openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { rot: [0, 0, 0], pos: [0, 0, L.openAmount * L.drawerSlideMax] });

  const drawerW = L.plinthBodyW - 0.104 * S;
  const drawerH = L.plinthBodyH - 0.098 * S;
  const drawerD = L.plinthBodyD * 0.66;
  const drawerTrayGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.022 * S, drawerH * 0.68, 0.008 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('plinth_drawer_tray', drawerTrayGeo, matWood));
  drawerTray.position.set(0, 0, -drawerD * 0.5 + 0.012 * S);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.016 * S, drawerH + 0.012 * S, 0.024 * S, 0.006 * S, 2, 2.5));
  const drawerFace = makeMesh('plinth_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.012 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.036 * S, -0.022 * S], [-0.036 * S, -0.022 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, 0.024 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matBrass);
  pullRing.position.set(0, -0.010 * S, 0.034 * S);
  drawerOffset.add(pullRing);

  const whetstoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  const whetstone = makeMesh('drawer_whetstone', whetstoneGeo, matSteelDark);
  whetstone.position.set(-0.075 * S, -drawerH * 0.16, -drawerD * 0.45);
  whetstone.rotation.y = 0.18;
  drawerOffset.add(whetstone);
  whetstoneGeo.dispose();

  const oilVial = makeMesh('drawer_oil_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matEmissive, false);
  oilVial.position.set(0.082 * S, -drawerH * 0.12, -drawerD * 0.42);
  drawerOffset.add(oilVial);

  // ---- Tier 2: Turned Hardwood Mannequin Post & Cross-Armature ----
  const postH = L.headBaseY - L.plinthTopY + 0.06 * S;
  const postGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rPost * 2.15, -0.02 * S],
    [L.rPost * 2.05, 0.04 * S],
    [L.rPost * 1.45, 0.09 * S],
    [L.rPost * 1.05, 0.14 * S],
    [L.rPost * 1.0, postH * 0.42],
    [L.rPost * 1.32, postH * 0.46],
    [L.rPost * 1.0, postH * 0.50],
    [L.rPost * 0.92, postH * 0.94],
    [L.rPost * 1.18, postH * 0.97],
    [0, postH]
  ], 14, null, 28);
  const standPost = markNamedPart(makeMesh('mannequin_stand_post', postGeo, matWood));
  standPost.position.set(0, L.plinthTopY, 0);
  animGroup.add(standPost);
  postGeo.dispose();

  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) / 2 + Math.PI / 4;
    const pA = [Math.cos(ang) * L.rPost * 1.1, L.plinthTopY + 0.15 * S, Math.sin(ang) * L.rPost * 1.1];
    const pB = [Math.cos(ang) * 0.165 * S, L.plinthTopY - 0.008 * S, Math.sin(ang) * 0.165 * S];
    makeStrutBetween(`stand_bracket_${bi + 1}`, pA, pB, [0.011 * S, 0.014 * S], matSteelDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  }

  const crossbarLen = L.shoulderX * 2.18;
  const crossbarGeo = makeLatheProfile([
    [0, -crossbarLen * 0.5],
    [0.026 * S, -crossbarLen * 0.5 + 0.012 * S],
    [0.020 * S, -crossbarLen * 0.5 + 0.042 * S],
    [0.022 * S, 0],
    [0.020 * S, crossbarLen * 0.5 - 0.042 * S],
    [0.026 * S, crossbarLen * 0.5 - 0.012 * S],
    [0, crossbarLen * 0.5]
  ], 12, null, 30);
  const crossbar = markNamedPart(makeMesh('mannequin_crossbar', crossbarGeo, matWood));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(0, L.shoulderY - 0.028 * S, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  // ---- Tier 3: Gambeson Torso, V-Tapered Plate Cuirass, Gorget, Belt & Tassets ----
  const torsoGroup = makeGroup('mannequin_torso_group');
  torsoGroup.position.set(0, L.torsoBaseY, 0);
  animGroup.add(torsoGroup);

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    buildWidth: L.B,
    chestRx: 0.165 * S * L.B,
    chestRz: 0.125 * S * (0.94 + 0.06 * L.B),
    waistTuck: 0.76,
    hipFlare: 1.06
  });

  const gambesonGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 18, smoothCapNormals: true });
  const gambesonMesh = markNamedPart(makeMesh('mannequin_gambeson', gambesonGeo, matLeather));
  torsoGroup.add(gambesonMesh);
  gambesonGeo.dispose();

  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.12, L.torsoH * 0.94, {
    segY: 12, segA: 20, clearance: 0.014 * S, thickness: 0.018 * S, isArmorPlate: true
  }));
  const cuirassMesh = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matSteel));
  torsoGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  const chestFrontMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, 0, 0.004 * S);
  const chestFrontTop = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0, 0.005 * S);
  const chestFrontBot = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, 0, 0.005 * S);
  const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [chestFrontBot, chestFrontMid, chestFrontTop],
    [0.012 * S, 0.018 * S, 0.011 * S],
    10, 8, { profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true }
  ));
  const keelMesh = makeMesh('cuirass_keel_ridge', keelGeo, matBrass);
  torsoGroup.add(keelMesh);
  keelGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_cuirass_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.brass,
      accentColor: '#FFF6E5',
      transparentBg: true
    });
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('cuirass_front_heraldry', cuirassMesh, matHeraldryDecal, [0.15 * S * L.B, 0.17 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: torsoGroup
  });

  // Energy Core Medallion on Upper Sternum (core_pivot contract)
  const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.008 * S);
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', torsoGroup, corePos, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreBezel = makeMesh('cuirass_core_bezel', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16), matBrass);
  corePivot.add(coreBezel);
  const coreGem = makeMesh('cuirass_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matEmissive, false);
  coreGem.position.set(0, 0, 0.006 * S);
  corePivot.add(coreGem);

  // Back Spine Plate for Back-3/4 Polish
  const backTop = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, Math.PI, 0.005 * S);
  const backMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.50, Math.PI, 0.006 * S);
  const backBot = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, Math.PI, 0.005 * S);
  const backSpineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [backBot, backMid, backTop],
    [0.016 * S, 0.022 * S, 0.015 * S],
    10, 8, { profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true }
  ));
  const backSpine = makeMesh('cuirass_back_spine', backSpineGeo, matSteelDark);
  torsoGroup.add(backSpine);
  backSpineGeo.dispose();

  // Flared Steel Gorget Neck Collar (Lathe Solid)
  const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.145 * S * L.B, -0.016 * S],
    [0.132 * S * L.B, 0.016 * S],
    [0.095 * S, 0.052 * S],
    [0.088 * S, 0.078 * S],
    [0, 0.078 * S]
  ], 18, [1.0, 1.0, 0.90], 30));
  const gorgetMesh = markNamedPart(makeMesh('armor_gorget', gorgetGeo, matSteel));
  gorgetMesh.position.set(0, L.torsoH * 0.91, 0);
  torsoGroup.add(gorgetMesh);
  gorgetGeo.dispose();

  const gorgetTrim = makeMesh('gorget_brass_rim', new THREE.TorusGeometry(0.090 * S, 0.008 * S, 8, 20), matBrass);
  gorgetTrim.rotation.x = Math.PI * 0.5;
  gorgetTrim.scale.set(1.0, 0.90, 1.0);
  gorgetTrim.position.set(0, L.torsoH * 0.91 + 0.074 * S, 0);
  torsoGroup.add(gorgetTrim);

  // Heavy Waist Belt, Brass Buckle & Overlapping Hip Tassets
  const beltGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, 0.0, L.torsoH * 0.14, {
    segY: 6, segA: 20, clearance: 0.014 * S, thickness: 0.016 * S, overOuterGarment: true
  }));
  const beltMesh = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
  torsoGroup.add(beltMesh);
  beltGeo.dispose();

  const bucklePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.07, 0, 0.006 * S);
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.036 * S, -0.036 * S], [-0.036 * S, -0.036 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const beltBuckle = makeMesh('armor_belt_buckle', buckleGeo, matBrass);
  beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
  torsoGroup.add(beltBuckle);
  buckleGeo.dispose();

  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S * L.B, 0.21 * S, 0.016 * S, 0.22, 0.12, { segX: 8, segY: 8, oval: 0.25 }));
  const waistOuter = torsoSpec.evalOuterAtY(L.torsoH * 0.03, 0.008 * S);
  for (const [ti, sgn] of [[-1, -1], [1, 1]]) {
    const tasset = markNamedPart(makeMesh(`armor_tasset_${sgn > 0 ? 'l' : 'r'}`, tassetGeo, matSteel));
    tasset.position.set(sgn * (waistOuter.rx * 0.88), -0.065 * S, waistOuter.rz * 0.42);
    tasset.rotation.set(-0.14, sgn * 0.42, sgn * 0.12);
    torsoGroup.add(tasset);

    const tRivet = makeMesh(`tasset_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    tRivet.position.set(sgn * (waistOuter.rx * 0.94), -0.015 * S, waistOuter.rz * 0.56);
    torsoGroup.add(tRivet);
  }
  tassetGeo.dispose();

  // Rear Culet Plate & Front Cloth Tabard Panel
  const culetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S * L.B, 0.18 * S, 0.015 * S, 0.26, 0.10, { segX: 8, segY: 6, oval: 0.2 }));
  const culetMesh = makeMesh('armor_rear_culet', culetGeo, matSteelDark);
  culetMesh.position.set(0, -0.055 * S, -waistOuter.rz - 0.008 * S);
  culetMesh.rotation.set(0.18, Math.PI, 0);
  torsoGroup.add(culetMesh);
  culetGeo.dispose();

  const tabardGeo = makeSubdividedSheet(0.14 * S * L.B, 0.28 * S, 0.010 * S, {
    segX: 6, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.08, curveZ: 0.018 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
  });
  const tabardMesh = markNamedPart(makeMesh('armor_front_tabard', tabardGeo, matCloth));
  tabardMesh.receiveShadow = false;
  tabardMesh.position.set(0, 0.01 * S, waistOuter.rz + 0.012 * S);
  torsoGroup.add(tabardMesh);
  tabardGeo.dispose();

  // Asymmetric Diagonal Shoulder Baldric Strap (Hero Asymmetry)
  const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.36, 0.010 * S);
  const baldricEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.08, -Math.PI * 0.42, 0.010 * S);
  const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
    mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
  });
  const baldricMesh = makeMesh('armor_shoulder_baldric', baldricGeo, matLeather);
  torsoGroup.add(baldricMesh);
  baldricGeo.dispose();

  const sealPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, -Math.PI * 0.16, 0.022 * S);
  const baldricClasp = makeMesh('baldric_brass_clasp', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.010 * S, 12), matBrass);
  baldricClasp.rotation.x = Math.PI * 0.5;
  baldricClasp.position.set(sealPos[0], sealPos[1], sealPos[2]);
  torsoGroup.add(baldricClasp);

  // ---- Tier 4: Layered Pauldrons, Vambraces & Armored Gauntlets ----
  const pauldronUpperGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.21 * S * L.B, 0.19 * S, 0.018 * S, 0.42, 0.28, { segX: 10, segY: 8, oval: 0.30 }));
  const pauldronLowerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S * L.B, 0.12 * S, 0.015 * S, 0.38, 0.18, { segX: 8, segY: 6, oval: 0.24 }));
  const rerebraceGeo = makeLatheProfile([
    [0, -0.18 * S],
    [0.052 * S * L.B, -0.18 * S],
    [0.058 * S * L.B, -0.09 * S],
    [0.066 * S * L.B, 0.0],
    [0, 0.0]
  ], 12, null, 28);
  const couterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.092 * S * L.B, 0.098 * S, 0.014 * S, 0.38, 0.32, { segX: 8, segY: 6, oval: 0.45 }));
  const vambraceGeo = makeLatheProfile([
    [0, -0.20 * S],
    [0.044 * S * L.B, -0.20 * S],
    [0.054 * S * L.B, -0.08 * S],
    [0.060 * S * L.B, 0.0],
    [0, 0.0]
  ], 12, null, 28);
  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S * L.B, 0.115 * S, 0.086 * S, 0.016 * S, 2, L.smoothG2, 0.88));
  const thumbPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.4));

  let socketHandRParent = animGroup;
  let socketHandLParent = animGroup;

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const armGroup = makeGroup(`armor_arm_${side}_group`);
    armGroup.position.set(sgn * L.shoulderX, L.shoulderY, 0);
    animGroup.add(armGroup);

    const pUpper = markNamedPart(makeMesh(`armor_pauldron_upper_${side}`, pauldronUpperGeo, matSteel));
    pUpper.position.set(sgn * 0.022 * S, 0.036 * S, 0);
    pUpper.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.48);
    armGroup.add(pUpper);

    const pLower = makeMesh(`armor_pauldron_lower_${side}`, pauldronLowerGeo, matSteelDark);
    pLower.position.set(sgn * 0.052 * S, -0.048 * S, 0);
    pLower.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.24);
    armGroup.add(pLower);

    const pTrim = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass);
    pTrim.position.set(sgn * 0.048 * S, 0.048 * S, 0.068 * S);
    armGroup.add(pTrim);

    const upperArm = makeMesh(`armor_rerebrace_${side}`, rerebraceGeo, matSteel);
    upperArm.position.set(sgn * 0.032 * S, -0.042 * S, 0);
    upperArm.rotation.z = sgn * 0.14;
    armGroup.add(upperArm);

    const elbowY = -0.22 * S;
    const elbowX = sgn * 0.058 * S;
    const couter = makeMesh(`armor_couter_${side}`, couterGeo, matBrass);
    couter.position.set(elbowX + sgn * 0.022 * S, elbowY, -0.026 * S);
    couter.rotation.set(0, sgn * Math.PI * 0.5 + sgn * 0.35, 0);
    armGroup.add(couter);

    const forearmGroup = makeGroup(`armor_forearm_${side}_group`);
    forearmGroup.position.set(elbowX, elbowY, 0);
    forearmGroup.rotation.set(-0.34, 0, -sgn * 0.06);
    armGroup.add(forearmGroup);

    const vambrace = markNamedPart(makeMesh(`armor_vambrace_${side}`, vambraceGeo, matSteel));
    forearmGroup.add(vambrace);

    const gauntlet = markNamedPart(makeMesh(`armor_gauntlet_${side}`, gauntletGeo, matSteelDark));
    gauntlet.position.set(0, -0.235 * S, 0.008 * S);
    forearmGroup.add(gauntlet);

    const thumb = makeMesh(`armor_gauntlet_thumb_${side}`, thumbPlateGeo, matBrass);
    thumb.position.set(-sgn * 0.036 * S, -0.225 * S, 0.036 * S);
    thumb.rotation.set(0.32, 0, sgn * 0.28);
    forearmGroup.add(thumb);

    if (side === 'r') socketHandRParent = forearmGroup;
    else socketHandLParent = forearmGroup;
  }
  pauldronUpperGeo.dispose(); pauldronLowerGeo.dispose(); rerebraceGeo.dispose();
  couterGeo.dispose(); vambraceGeo.dispose(); gauntletGeo.dispose(); thumbPlateGeo.dispose();

  // ---- Tier 5: Armored Sabatons, Greaves, Knee Poleyns & Thigh Cuisses ----
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S * L.B, 0.072 * S, 0.215 * S, 0.022 * S, 2, L.smoothG2, 0.86));
  const greaveGeo = makeLatheProfile([
    [0, -0.01 * S],
    [0.056 * S * L.B, 0.0],
    [0.068 * S * L.B, 0.16 * S],
    [0.072 * S * L.B, 0.28 * S],
    [0, 0.29 * S]
  ], 14, [0.95, 1.0, 1.08], 28);
  const cuisseGeo = makeLatheProfile([
    [0, 0.0],
    [0.072 * S * L.B, 0.01 * S],
    [0.082 * S * L.B, 0.16 * S],
    [0.084 * S * L.B, 0.22 * S],
    [0, 0.23 * S]
  ], 14, [0.98, 1.0, 1.06], 28);
  const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.118 * S * L.B, 0.115 * S, 0.018 * S, 0.36, 0.28, { segX: 8, segY: 8, oval: 0.42 }));

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const sabaton = markNamedPart(makeMesh(`armor_sabaton_${side}`, sabatonGeo, matSteelDark));
    sabaton.position.set(sgn * L.legX, L.plinthTopY + 0.028 * S, 0.032 * S);
    sabaton.rotation.y = sgn * 0.12;
    animGroup.add(sabaton);

    const greave = markNamedPart(makeMesh(`armor_greave_${side}`, greaveGeo, matSteel));
    greave.position.set(sgn * L.legX, L.plinthTopY + 0.048 * S, -0.008 * S);
    animGroup.add(greave);

    const poleyn = markNamedPart(makeMesh(`armor_poleyn_${side}`, poleynGeo, matBrass));
    poleyn.position.set(sgn * L.legX, L.plinthTopY + 0.325 * S, 0.064 * S);
    animGroup.add(poleyn);

    const cuisse = makeMesh(`armor_cuisse_${side}`, cuisseGeo, matSteel);
    cuisse.position.set(sgn * L.legX, L.plinthTopY + 0.315 * S, -0.006 * S);
    animGroup.add(cuisse);
  }
  sabatonGeo.dispose(); greaveGeo.dispose(); cuisseGeo.dispose(); poleynGeo.dispose();

  // ---- Tier 6: Carved Mannequin Head, Knight Combat Helmet & Hinged Visor ----
  const headFormGeo = makeVinylHead(L.headH, 18);
  const headForm = markNamedPart(makeMesh('mannequin_head_form', headFormGeo, matWood));
  headForm.position.set(0, L.headCenterY, 0);
  animGroup.add(headForm);
  headFormGeo.dispose();

  const helmCfg = {
    style: 'combat_helm',
    expand: 0.024 * S,
    crownExpand: 0.028 * S,
    sideExpand: 0.024 * S,
    backExpand: 0.028 * S,
    wallThick: 0.015 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 32,
    faceBotElevDeg: -38,
    crownRidge: 0.018 * S,
    napeFlare: 0.020 * S,
    chinGuard: true
  };
  const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
  const helmMesh = markNamedPart(makeMesh('armor_helmet_shell', helmGeo, matSteel));
  helmMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  const visorPivot = markNamedPart(mountPivotAtLocal(
    'visor_pivot',
    animGroup,
    [0, L.headCenterY + L.visorPivotOffsetY, L.visorPivotOffsetZ],
    {
      role: 'visor_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] },
      defaultOpenRatio: L.openAmount
    }
  ));
  const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.openAmount * 1.05, 0, 0] });

  const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    visorThick: 0.014 * S,
    keelRidge: 0.020 * S,
    pivotOrigin: [0, L.visorPivotOffsetY, L.visorPivotOffsetZ]
  }));
  const visorMesh = markNamedPart(makeMesh('armor_helmet_visor', visorGeo, matSteelDark));
  visorOffset.add(visorMesh);
  visorGeo.dispose();

  const visorSlitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const visorSlit = makeMesh('visor_arcane_slit', visorSlitGeo, matEmissive, false);
  visorSlit.position.set(0, 0.002 * S, L.headH * 0.56);
  visorOffset.add(visorSlit);
  visorSlitGeo.dispose();

  for (const sgn of [-1, 1]) {
    const hingePin = makeMesh(`visor_hinge_pin_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    hingePin.position.set(sgn * (L.headH * 0.52), 0, 0);
    visorPivot.add(hingePin);
  }
  rivetGeo.dispose();

  // ---- Optional Structure Knob: Royal Back Mantle & Sweeping Helmet Crest Plume ----
  if (L.hasMantleAndPlume) {
    const crestBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.11 * S, 0.008 * S, 1, 2.6));
    const crestBase = makeMesh('helmet_crest_socket', crestBaseGeo, matBrass);
    crestBase.position.set(0, L.headCenterY + L.headH * 0.56, -0.01 * S);
    animGroup.add(crestBase);
    crestBaseGeo.dispose();

    const plumeGeo = makeTaperedTube([
      [0, L.headCenterY + L.headH * 0.58, 0.03 * S],
      [0, L.headCenterY + L.headH * 0.74, -0.05 * S],
      [0, L.headCenterY + L.headH * 0.64, -0.17 * S],
      [0, L.headCenterY + L.headH * 0.32, -0.24 * S],
      [0, L.headCenterY + L.headH * 0.04, -0.22 * S]
    ], [0.018 * S, 0.036 * S, 0.042 * S, 0.028 * S, 0.008 * S], 14, 10, {
      profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
    });
    const plumeMesh = markNamedPart(makeMesh('helmet_crest_plume', plumeGeo, matCloth));
    animGroup.add(plumeMesh);
    plumeGeo.dispose();

    const mantleTopZ = -torsoSpec.evalOuterAtY(L.torsoH * 0.88, 0.018 * S).rz;
    const mantleGeo = makeSubdividedSheet(0.36 * S * L.B, 0.84 * S, 0.012 * S, {
      segX: 10, segY: 14,
      topWidthRatio: 0.74, bottomWidthRatio: 1.24,
      curveZ: -0.055 * S, slopeZ: -0.045 * S, wrapCurvX: 1.05,
      pleatAmp: 0.016 * S, pleatCount: 5, centered: false
    });
    const mantleMesh = markNamedPart(makeMesh('armor_royal_mantle', mantleGeo, matCloth));
    mantleMesh.receiveShadow = false;
    mantleMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.88, mantleTopZ - 0.012 * S);
    animGroup.add(mantleMesh);
    mantleGeo.dispose();

    const claspGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.014 * S, 12);
    for (const sgn of [-1, 1]) {
      const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, sgn * Math.PI * 0.28, 0.014 * S);
      const clasp = makeMesh(`mantle_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
      clasp.rotation.x = Math.PI * 0.5;
      clasp.position.set(claspPos[0], L.torsoBaseY + claspPos[1], claspPos[2]);
      animGroup.add(clasp);
    }
    claspGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', drawerOffset, [0, -drawerH * 0.05, -drawerD * 0.44], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', socketHandRParent, [0, -0.245 * S, 0.036 * S], [Math.PI * 0.5, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('slot_2', socketHandLParent, [0.058 * S, -0.14 * S, 0.024 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['shield', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.headH * 0.60, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_armor_mannequin_body',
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