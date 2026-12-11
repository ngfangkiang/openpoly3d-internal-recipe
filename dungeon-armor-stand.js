// Asset: dungeon_armor_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized dungeon knight armor stand with sliding base drawer, hinged helmet visor, heraldic cuirass, and optional shield/sword rack.

export const meta = {
  id: 'dungeon_armor_stand',
  name: 'Dungeon Armor Stand',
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
  affordances: ['placeable_floor', 'openable_container', 'equipment_display', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armor', 'stand', 'knight', 'armory', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding plinth drawer for whetstones, oil flasks, or small loot',
    slot_1: 'Left forged armory hook for mounting shields or bucklers',
    slot_2: 'Right forged weapon cradle for mounting swords or melee weapons',
    top_stack: 'Crown finial mount above helmet for small banners or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_steel',
      options: ['royal_steel', 'obsidian_crypt', 'gilded_paladin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.70,
      min: 1.45,
      max: 1.95,
      step: 0.05
    },
    hasSideArmaments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlumeAndCape: {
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
      label: 'Royal Guard Stand',
      values: {
        colorway: 'royal_steel',
        accentColor: '',
        standHeight: 1.70,
        hasSideArmaments: true,
        hasPlumeAndCape: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Crypt Rack',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        standHeight: 1.45,
        hasSideArmaments: false,
        hasPlumeAndCape: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Paladin Display',
      values: {
        colorway: 'gilded_paladin',
        accentColor: '',
        standHeight: 1.95,
        hasSideArmaments: true,
        hasPlumeAndCape: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Enchanted Crypt Sentinel',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        standHeight: 1.75,
        hasSideArmaments: true,
        hasPlumeAndCape: false,
        openAmount: 0.7,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Ceremonial Cape Stand',
      values: {
        colorway: 'gilded_paladin',
        accentColor: '#FF9E2C',
        standHeight: 1.60,
        hasSideArmaments: false,
        hasPlumeAndCape: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'dungeon_weapon_rack',
    'stylized_treasure_chest',
    'wall_mounted_torch',
    'knight_heater_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    createHumanoidTorsoSpec, makeConformedGarmentShell,
    makeHelmetShell, makeHelmetVisor,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_steel', 'obsidian_crypt', 'gilded_paladin'], 'royal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.45, 1.95, 1.70);
  const hasSideArmaments = options.hasSideArmaments !== undefined ? Boolean(options.hasSideArmaments) : true;
  const hasPlumeAndCape = options.hasPlumeAndCape !== undefined ? Boolean(options.hasPlumeAndCape) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSideArmaments, hasPlumeAndCape, openAmount, nightMode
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
    royal_steel: {
      steel: '#B2BECA',
      trim: '#D4A24C',
      iron: '#3B424D',
      wood: '#8D5D36',
      stone: '#6F7782',
      leather: '#5A3820',
      cloth: '#C43848',
      gem: '#00E5FF'
    },
    obsidian_crypt: {
      steel: '#464E5C',
      trim: '#9AA6B5',
      iron: '#2A303A',
      wood: '#5E4532',
      stone: '#525964',
      leather: '#3E2B22',
      cloth: '#6D357C',
      gem: '#FF3B6B'
    },
    gilded_paladin: {
      steel: '#DCE2EA',
      trim: '#E5B44A',
      iron: '#454C58',
      wood: '#9A683B',
      stone: '#848C98',
      leather: '#6B4226',
      cloth: '#2F6FD6',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = standHeight / 1.70;
  const stoneW = 0.72 * S;
  const stoneH = 0.085 * S;
  const stoneD = 0.56 * S;
  const boxW = 0.58 * S;
  const boxH = 0.21 * S;
  const boxD = 0.44 * S;
  const boxCenterY = stoneH + boxH * 0.5;
  const plinthTopY = stoneH + boxH;
  const drawerW = boxW - 0.11 * S;
  const drawerH = boxH - 0.075 * S;
  const drawerD = boxD * 0.74;
  const drawerMaxSlide = 0.20 * S;

  const rPost = 0.044 * S;
  const postTopY = 1.46 * S;
  const shoulderY = 1.24 * S;
  const crossSpan = 0.58 * S;

  const torsoBaseY = 0.78 * S;
  const torsoH = 0.52 * S;
  const chestRx = 0.205 * S;
  const chestRz = 0.145 * S;

  const helmH = 0.285 * S;
  const helmCenterY = 1.47 * S;
  const visorPivotY = helmCenterY + helmH * 0.06;
  const visorPivotZ = -helmH * 0.04;

  const rackOffsetX = 0.34 * S;

  const L = strictLayout({
    S, stoneW, stoneH, stoneD, boxW, boxH, boxD, boxCenterY, plinthTopY,
    drawerW, drawerH, drawerD, drawerMaxSlide,
    rPost, postTopY, shoulderY, crossSpan,
    torsoBaseY, torsoH, chestRx, chestRz,
    helmH, helmCenterY, visorPivotY, visorPivotZ,
    rackOffsetX, hasSideArmaments, hasPlumeAndCape
  });

  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_armor_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matCloth = makeMat('mat_armor_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGem = makeMat('mat_stand_rune', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHeraldryDecal = makeCanvasDecal('mat_armor_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.trim,
      accentColor: gemHex,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28 });

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F3E1B8';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL ARMORY', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_armor_cloth) matByName.mat_armor_cloth.color.set(p.cloth);
    if (matByName.mat_stand_rune) {
      matByName.mat_stand_rune.color.set(gHex);
      setDayEmissive(matByName.mat_stand_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_rune, gHex, 1.45);
    }
  });

  // 1. Stepped Stone & Timber Plinth Base with Recessed Drawer Cavity
  const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW, L.stoneH, L.stoneD, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
  }));
  const stonePlinth = markNamedPart(makeMesh('stand_stone_plinth', stoneGeo, matStone));
  stonePlinth.position.set(0, L.stoneH * 0.5, 0);
  animGroup.add(stonePlinth);
  stoneGeo.dispose();

  const plinthBoxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.048 * S, L.boxD * 0.72, 0.012 * S, {
    face: '+z'
  });
  const plinthBox = markNamedPart(makeMesh('stand_timber_box', plinthBoxGeo, matWood));
  plinthBox.position.set(0, L.boxCenterY, 0);
  animGroup.add(plinthBox);
  plinthBoxGeo.dispose();

  const capTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.032 * S, 0.026 * S, L.boxD + 0.032 * S, 0.008 * S, 2, 2.4));
  const capTrim = makeMesh('stand_plinth_cap', capTrimGeo, matWood);
  capTrim.position.set(0, L.plinthTopY + 0.006 * S, 0);
  animGroup.add(capTrim);
  capTrimGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.boxH + 0.010 * S, 0.042 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      br.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.boxCenterY, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(br);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.boxCenterY + L.boxH * 0.28, sz * (L.boxD * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }
  }
  cornerBracketGeo.dispose();

  mountSurfaceDecal('stand_back_plaque', plinthBox, matPlaqueDecal, [0.24 * S, 0.085 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sliding Base Armory Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.boxCenterY, L.boxD * 0.5 - L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, openAmount * L.drawerMaxSlide] });

  const drawerTrayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.006 * S, {
    upAxis: '+y'
  });
  const drawerTray = markNamedPart(makeMesh('armory_drawer_tray', drawerTrayGeo, matWood));
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const drawerFace = makeMesh('armory_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 3.0));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matTrim);
  pullPlate.position.set(0, 0, L.drawerD * 0.5 + 0.022 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matIron);
  pullRing.position.set(0, -0.014 * S, L.drawerD * 0.5 + 0.030 * S);
  drawerOffset.add(pullRing);

  // Drawer interior contents (whetstone + glowing rune oil flask)
  const whetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.028 * S, 0.056 * S, 0.006 * S, 1, 2.6));
  const whetstone = makeMesh('drawer_whetstone', whetGeo, matStone);
  whetstone.position.set(-0.08 * S, -L.drawerH * 0.14, 0.02 * S);
  whetstone.rotation.y = 0.14;
  drawerOffset.add(whetstone);
  whetGeo.dispose();

  const flaskGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.036 * S, 0.024 * S], [0.024 * S, 0.052 * S],
    [0.013 * S, 0.068 * S], [0.017 * S, 0.082 * S], [0, 0.082 * S]
  ], 12);
  const oilFlask = makeMesh('drawer_rune_flask', flaskGeo, matGem, false);
  oilFlask.position.set(0.095 * S, -L.drawerH * 0.24, -0.01 * S);
  oilFlask.rotation.z = -0.18;
  drawerOffset.add(oilFlask);
  flaskGeo.dispose();

  // 3. Central Turned Timber Post, Collar, Gussets & Shoulder Crossbeam
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.65, 0],
    [L.rPost * 1.50, 0.06 * S],
    [L.rPost * 1.10, 0.10 * S],
    [L.rPost * 1.00, 0.42 * S],
    [L.rPost * 1.18, 0.46 * S],
    [L.rPost * 0.96, 0.50 * S],
    [L.rPost * 0.90, L.postTopY - L.plinthTopY - 0.08 * S],
    [L.rPost * 1.12, L.postTopY - L.plinthTopY - 0.04 * S],
    [L.rPost * 0.72, L.postTopY - L.plinthTopY],
    [0, L.postTopY - L.plinthTopY]
  ], 14);
  const centerPost = markNamedPart(makeMesh('stand_center_post', postGeo, matWood));
  centerPost.position.set(0, L.plinthTopY - 0.01 * S, 0);
  animGroup.add(centerPost);
  postGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.95, 0], [L.rPost * 1.85, 0.038 * S], [L.rPost * 1.40, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const postCollar = makeMesh('stand_base_collar', collarGeo, matIron);
  postCollar.position.set(0, L.plinthTopY + 0.008 * S, 0);
  animGroup.add(postCollar);
  collarGeo.dispose();

  // Three forged iron gusset braces anchoring post to plinth
  const braceAnchors = [
    [0.20 * S, L.plinthTopY + 0.01 * S, 0],
    [-0.20 * S, L.plinthTopY + 0.01 * S, 0],
    [0, L.plinthTopY + 0.01 * S, -0.17 * S]
  ];
  for (const [bIdx, bPos] of braceAnchors.entries()) {
    makeStrutBetween(
      `stand_gusset_${bIdx + 1}`,
      bPos,
      [bPos[0] * 0.14, L.plinthTopY + 0.24 * S, bPos[2] * 0.14],
      [0.016 * S, 0.013 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Horizontal shoulder crossbeam + brass finials
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossSpan, 0.056 * S, 0.062 * S, 0.014 * S, 2, 2.4));
  const crossBeam = markNamedPart(makeMesh('stand_shoulder_beam', beamGeo, matWood));
  crossBeam.position.set(0, L.shoulderY, 0);
  animGroup.add(crossBeam);
  beamGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.022 * S], [0.026 * S, 0.044 * S], [0, 0.052 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matTrim);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.crossSpan * 0.5 - 0.006 * S), L.shoulderY, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // 4. Sculpted Knight Cuirass, Gorget, Waist Belt & Layered Tassets
  const torsoGroup = makeGroup('armor_torso_group');
  torsoGroup.position.set(0, L.torsoBaseY, 0);
  animGroup.add(torsoGroup);

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: L.chestRx,
    chestRz: L.chestRz,
    waistTuck: 0.78,
    hipFlare: 0.92,
    lordosisArch: 0.012 * S
  });

  // Inner dark leather arming doublet backing (prevents hollow gaps at armhole/waist)
  const doubletGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 18, smoothCapNormals: true });
  const doubletMesh = makeMesh('armor_arming_doublet', doubletGeo, matLeather);
  torsoGroup.add(doubletMesh);
  doubletGeo.dispose();

  // Outer sculpted steel cuirass & backplate
  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, 0.08 * L.torsoH, 0.94 * L.torsoH, {
    segY: 12,
    segA: 20,
    clearance: 0.008 * S,
    thickness: 0.018 * S,
    hemFlare: 0.012 * S,
    isArmorPlate: true
  }));
  const cuirassMesh = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matSteel));
  torsoGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  // Raised central breastplate keel ridge
  const keelPts = [
    [0, 0.14 * L.torsoH, torsoSpec.evalOuterAtY(0.14 * L.torsoH, 0.004 * S).rz],
    [0, 0.52 * L.torsoH, torsoSpec.evalOuterAtY(0.52 * L.torsoH, 0.008 * S).rz],
    [0, 0.86 * L.torsoH, torsoSpec.evalOuterAtY(0.86 * L.torsoH, 0.005 * S).rz]
  ];
  const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, [0.010 * S, 0.015 * S, 0.011 * S], 10, 8, {
    profile: 'd_trim', normalHint: [0, 0, 1]
  }));
  const keelMesh = makeMesh('cuirass_keel_ridge', keelGeo, matTrim);
  torsoGroup.add(keelMesh);
  keelGeo.dispose();

  // Heraldic crest decal on chest
  mountSurfaceDecal('cuirass_heraldry_crest', cuirassMesh, matHeraldryDecal, [0.14 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: torsoGroup
  });

  // Sculpted brass gorget collar + glowing rune brooch
  const gorgetGeo = makeLatheProfile([
    [0.068 * S, 0],
    [0.125 * S, 0.004 * S],
    [0.132 * S, 0.022 * S],
    [0.095 * S, 0.062 * S],
    [0.072 * S, 0.068 * S],
    [0.062 * S, 0.042 * S],
    [0.068 * S, 0]
  ], 18);
  const gorgetMesh = markNamedPart(makeMesh('armor_gorget', gorgetGeo, matTrim));
  gorgetMesh.position.set(0, L.torsoH * 0.91, 0);
  torsoGroup.add(gorgetMesh);
  gorgetGeo.dispose();

  const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0, 0.010 * S);
  const gorgetGem = markNamedPart(makeMesh('gorget_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGem, false));
  gorgetGem.position.set(broochPos[0], broochPos[1], broochPos[2]);
  torsoGroup.add(gorgetGem);

  // Heavy leather waist belt + brass buckle over cuirass
  const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * L.torsoH, 0.19 * L.torsoH, {
    segY: 4,
    segA: 18,
    clearance: 0.008 * S,
    thickness: 0.015 * S,
    overOuterGarment: true
  });
  const beltMesh = makeMesh('armor_waist_belt', beltGeo, matLeather);
  torsoGroup.add(beltMesh);
  beltGeo.dispose();

  const bucklePos = torsoSpec.evalOuterSurfaceAt(0.12 * L.torsoH, 0, 0.008 * S);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const beltBuckle = makeMesh('armor_belt_buckle', buckleGeo, matTrim);
  beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
  torsoGroup.add(beltBuckle);
  buckleGeo.dispose();

  // Layered armored tasset skirts (front, left, right, back)
  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S, 0.165 * S, 0.015 * S, 0.34, 0.16, {
    segX: 8, segY: 6, oval: 0.30
  }));
  const tassetSlice = torsoSpec.evalOuterAtY(0.08 * L.torsoH, 0.004 * S);
  const tassetAngles = [
    ['front_l', 0.38, -0.06],
    ['front_r', -0.38, -0.06],
    ['side_l', Math.PI * 0.5, 0],
    ['side_r', -Math.PI * 0.5, 0],
    ['back_c', Math.PI, 0.06]
  ];
  for (const [tName, ang, tiltX] of tassetAngles) {
    const tasset = makeMesh(`armor_tasset_${tName}`, tassetGeo, matSteel);
    const tx = Math.sin(ang) * (tassetSlice.rx + 0.008 * S);
    const tz = tassetSlice.cz + Math.cos(ang) * (tassetSlice.rz + 0.008 * S);
    tasset.position.set(tx, -0.045 * S, tz);
    tasset.rotation.set(tiltX, ang, 0);
    torsoGroup.add(tasset);
  }
  tassetGeo.dispose();

  // Backplate vertical strap & buckle details for back_34 polish
  for (const [sIdx, yFrac] of [[1, 0.38], [2, 0.66]]) {
    const backPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, Math.PI, 0.006 * S);
    const strap = makeMesh(`backplate_strap_${sIdx}`, makeRoundedBox(0.13 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.8), matLeather);
    strap.position.set(backPt[0], backPt[1], backPt[2]);
    torsoGroup.add(strap);
  }

  // 5. Layered Curved Pauldrons (Left & Right)
  const pauldronOuterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.21 * S, 0.18 * S, 0.018 * S, 0.56, 0.38, {
    segX: 10, segY: 8, oval: 0.42
  }));
  const pauldronLameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.095 * S, 0.014 * S, 0.52, 0.25, {
    segX: 8, segY: 5, oval: 0.35
  }));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const pGroup = makeGroup(`pauldron_${side}_group`);
    pGroup.position.set(sx * (L.chestRx + 0.048 * S), L.shoulderY + 0.022 * S, 0);
    pGroup.rotation.set(0, sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
    animGroup.add(pGroup);

    const mainPlate = markNamedPart(makeMesh(`armor_pauldron_${side}`, pauldronOuterGeo, matSteel));
    mainPlate.rotation.x = -0.34;
    pGroup.add(mainPlate);

    const lowerLame = makeMesh(`armor_pauldron_lame_${side}`, pauldronLameGeo, matTrim);
    lowerLame.position.set(0, -0.095 * S, 0.028 * S);
    lowerLame.rotation.x = -0.18;
    pGroup.add(lowerLame);

    for (const rz of [-0.045 * S, 0.045 * S]) {
      const rv = makeMesh(`pauldron_rivet_${side}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(rz, 0.032 * S, 0.046 * S);
      pGroup.add(rv);
    }

    // Leather arming strap connecting pauldron to crossbeam
    makeStrutBetween(
      `pauldron_strap_${side}`,
      [sx * (L.chestRx - 0.015 * S), L.shoulderY + 0.025 * S, 0],
      [sx * (L.chestRx + 0.055 * S), L.shoulderY + 0.035 * S, 0],
      0.014 * S,
      matLeather,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pauldronOuterGeo.dispose();
  pauldronLameGeo.dispose();
  rivetGeo.dispose();

  // 6. Sculpted Knight Helmet & Hinged Visor (Hinge Mechanism)
  const helmCfg = {
    style: 'combat_helm',
    expand: 0.016 * S,
    crownExpand: 0.020 * S,
    wallThick: 0.015 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 24,
    faceBotElevDeg: -14,
    chinGuard: true,
    crownRidge: 0.018 * S,
    napeFlare: 0.020 * S
  };
  const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.helmH, helmCfg));
  const helmMesh = markNamedPart(makeMesh('armor_knight_helmet', helmGeo, matSteel));
  helmMesh.position.set(0, L.helmCenterY, 0);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  // Dark inner wooden mannequin head core inside helmet + subtle night ember slit
  const innerHeadGeo = makeLatheProfile([
    [0, -L.helmH * 0.42],
    [L.helmH * 0.30, -L.helmH * 0.36],
    [L.helmH * 0.34, 0],
    [L.helmH * 0.28, L.helmH * 0.34],
    [0, L.helmH * 0.40]
  ], 12);
  const innerHead = makeMesh('stand_head_block', innerHeadGeo, matWood);
  innerHead.position.set(0, L.helmCenterY, 0);
  animGroup.add(innerHead);
  innerHeadGeo.dispose();

  // Subtle glowing rune eyes inside helmet aperture (visible when visor lifts or in nightMode)
  const eyeEmberGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const eyeEmber = makeMesh(`helm_rune_ember_${sx > 0 ? 'l' : 'r'}`, eyeEmberGeo, matGem, false);
    eyeEmber.position.set(sx * 0.036 * S, L.helmCenterY + 0.012 * S, L.helmH * 0.33);
    animGroup.add(eyeEmber);
  }
  eyeEmberGeo.dispose();

  // Hinged Helmet Visor Pivot
  const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
    role: 'visor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-62, 0] },
    defaultOpenRatio: openAmount
  }));
  const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.helmH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    keelRidge: 0.014 * S,
    visorThick: 0.013 * S,
    pivotOrigin: [0, L.visorPivotY - L.helmCenterY, L.visorPivotZ]
  }));
  const visorMesh = markNamedPart(makeMesh('armor_helmet_visor', visorGeo, matTrim));
  visorOffset.add(visorMesh);
  visorGeo.dispose();

  // Temple hinge studs on helmet
  const studGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.014 * S], [0, 0.018 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const stud = makeMesh(`visor_hinge_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matTrim);
    stud.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    stud.position.set(sx * (L.helmH * 0.45), L.visorPivotY, L.visorPivotZ);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 7. Optional Helmet Crest Plume & Draped Rear Armory Cape (Structure Knob 1)
  if (L.hasPlumeAndCape) {
    const plumePts = [
      [0, L.helmCenterY + L.helmH * 0.46, 0.03 * S],
      [0, L.helmCenterY + L.helmH * 0.64, -0.02 * S],
      [0, L.helmCenterY + L.helmH * 0.56, -0.14 * S],
      [0, L.helmCenterY + L.helmH * 0.30, -0.22 * S],
      [0, L.helmCenterY + L.helmH * 0.06, -0.24 * S]
    ];
    const plumeGeo = makeTaperedTube(plumePts, [0.018 * S, 0.034 * S, 0.038 * S, 0.026 * S, 0.008 * S], 14, 10, {
      profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0]
    });
    const plumeMesh = markNamedPart(makeMesh('helmet_crest_plume', plumeGeo, matCloth));
    animGroup.add(plumeMesh);
    plumeGeo.dispose();

    const plumeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.075 * S, 0.008 * S, 1, 2.8));
    const plumeBase = makeMesh('helmet_plume_socket', plumeBaseGeo, matTrim);
    plumeBase.position.set(0, L.helmCenterY + L.helmH * 0.46, 0.01 * S);
    animGroup.add(plumeBase);
    plumeBaseGeo.dispose();

    const capeGeo = makeSubdividedSheet(0.42 * S, 0.84 * S, 0.012 * S, {
      segX: 12,
      segY: 10,
      topWidthRatio: 0.66,
      bottomWidthRatio: 1.08,
      curveZ: -0.05 * S,
      slopeZ: -0.10 * S,
      wrapCurvX: 0.85,
      pleatAmp: 0.018 * S,
      pleatCount: 4,
      centered: false
    });
    const capeMesh = markNamedPart(makeMesh('armor_rear_cape', capeGeo, matCloth));
    capeMesh.receiveShadow = false;
    capeMesh.position.set(0, L.shoulderY + 0.015 * S, -(L.chestRz + 0.046 * S));
    animGroup.add(capeMesh);
    capeGeo.dispose();

    // Twin brass cape clasps on upper shoulders
    const claspGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.022 * S, 0.012 * S], [0, 0.016 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`cape_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matTrim);
      clasp.rotation.x = Math.PI * 0.5;
      clasp.position.set(sx * 0.135 * S, L.shoulderY + 0.018 * S, L.chestRz * 0.72);
      animGroup.add(clasp);
    }
    claspGeo.dispose();
  }

  // 8. Optional Side Weapon & Shield Rack (Structure Knob 2)
  if (L.hasSideArmaments) {
    // Left side (+X): Forged shield hanger + Knight Heater Shield
    makeStrutBetween(
      'shield_rack_arm',
      [L.rPost * 0.7, L.plinthTopY + 0.42 * S, 0],
      [L.rackOffsetX - 0.02 * S, L.plinthTopY + 0.46 * S, 0.02 * S],
      0.015 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'shield_rack_foot',
      [L.boxW * 0.44, L.plinthTopY + 0.01 * S, 0.02 * S],
      [L.rackOffsetX, L.plinthTopY + 0.14 * S, 0.02 * S],
      0.015 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const shieldGroup = makeGroup('mounted_knight_shield_group');
    shieldGroup.position.set(L.rackOffsetX + 0.03 * S, L.plinthTopY + 0.36 * S, 0.04 * S);
    shieldGroup.rotation.set(-0.08, 0.36, -0.05);
    animGroup.add(shieldGroup);

    const shieldPts = [
      [-0.17 * S, 0.24 * S],
      [0.17 * S, 0.24 * S],
      [0.16 * S, 0.02 * S],
      [0.095 * S, -0.15 * S],
      [0, -0.25 * S],
      [-0.095 * S, -0.15 * S],
      [-0.16 * S, 0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('mounted_heater_shield', shieldGeo, matSteel));
    shieldGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.042 * S, 0.018 * S], [0.018 * S, 0.034 * S], [0, 0.040 * S]
    ], 12);
    const shieldBoss = makeMesh('shield_center_boss', bossGeo, matTrim);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0.02 * S, 0.014 * S);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    mountSurfaceDecal('shield_heraldry_decal', shieldMesh, matHeraldryDecal, [0.22 * S, 0.28 * S], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: shieldGroup
    });

    // Right side (-X): Forged sword cradle + Knight Broadsword
    makeStrutBetween(
      'sword_rack_upper_arm',
      [-L.rPost * 0.7, L.plinthTopY + 0.58 * S, 0],
      [-L.rackOffsetX, L.plinthTopY + 0.62 * S, 0.02 * S],
      0.014 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    const swordCupGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.045 * S], [0.034 * S, 0.052 * S], [0, 0.042 * S]
    ], 10);
    const swordCup = makeMesh('sword_rest_cup', swordCupGeo, matIron);
    swordCup.position.set(-L.rackOffsetX + 0.04 * S, L.plinthTopY + 0.008 * S, 0.02 * S);
    animGroup.add(swordCup);
    swordCupGeo.dispose();

    const swordGroup = makeGroup('mounted_knight_sword_group');
    swordGroup.position.set(-L.rackOffsetX + 0.04 * S, L.plinthTopY + 0.68 * S, 0.02 * S);
    swordGroup.rotation.set(0.03, -0.22, Math.PI + (rand() - 0.5) * 0.04);
    animGroup.add(swordGroup);

    const gripRes = buildSculptedWeaponGrip({
      grip: matLeather,
      metal: matTrim,
      gem: matGem
    }, { scale: 0.85 * S, length: 0.20 * S, radius: 0.017 * S, wrapStyle: 'leather_spiral', name: 'mounted_sword_grip' });
    gripRes.group.position.set(0, -0.18 * S, 0);
    swordGroup.add(gripRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.8));
    const swordGuard = makeMesh('mounted_sword_guard', guardGeo, matTrim);
    swordGuard.position.set(0, 0.01 * S, 0);
    swordGroup.add(swordGuard);
    guardGeo.dispose();

    const bladeRes = buildHeroBlade({
      blade: matSteel,
      core: matTrim,
      emissive: matGem
    }, { scale: 0.85 * S, length: 0.66 * S, widthBase: 0.068 * S, widthShoulder: 0.052 * S, thickX: 0.016 * S, hasFuller: true, hasRunes: false, name: 'mounted_sword_blade' });
    bladeRes.group.position.set(0, 0.02 * S, 0);
    swordGroup.add(bladeRes.group);
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rackOffsetX + 0.04 * S, L.plinthTopY + 0.42 * S, 0.04 * S], [0, 0.36, 0], {
    accepts: ['shield', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.rackOffsetX + 0.04 * S, L.plinthTopY + 0.68 * S, 0.02 * S], [0, -0.22, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.helmCenterY + L.helmH * 0.50, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([stonePlinth, plinthBox], {
    name: 'col_stand_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([centerPost, cuirassMesh, helmMesh], {
    name: 'col_stand_armor',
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