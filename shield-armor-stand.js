// Asset: shield_armor_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Royal armory shield & plate armor display stand with sliding maintenance drawer, heraldic heater shield, and articulated helmet visor.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'shield_armor_stand',
  name: 'Shield Armor Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equipment_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['dungeon', 'armory', 'shield', 'armor', 'stand', 'knight', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding plinth maintenance drawer for oils, whetstones, or small loot',
    slot_1: 'Right-front forged iron shield display cradle',
    slot_2: 'Upper turned finial for displaying a helmet or crown',
    slot_3: 'Left-side forged iron weapon bracket for a sword or mace',
    top_stack: 'Plinth top shelf beside the central post for small props or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_paladin',
      options: ['royal_paladin', 'iron_vanguard', 'gilded_tournament']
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
    hasSideWeaponRack: {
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
      label: 'Royal Paladin Stand',
      values: { colorway: 'royal_paladin', accentColor: '', standHeight: 1.70, hasSideWeaponRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Squire Compact Stand',
      values: { colorway: 'iron_vanguard', accentColor: '', standHeight: 1.45, hasSideWeaponRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Display',
      values: { colorway: 'gilded_tournament', accentColor: '', standHeight: 1.95, hasSideWeaponRack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Ward Armory Stand',
      values: { colorway: 'iron_vanguard', accentColor: '#00E5FF', standHeight: 1.75, hasSideWeaponRack: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Shield Pedestal',
      values: { colorway: 'gilded_tournament', accentColor: '#FF9E2C', standHeight: 1.60, hasSideWeaponRack: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_weapon_rack',
    'medieval_heater_shield',
    'armory_anvil_station',
    'knight_banners_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCurvedPatch, makeSubdividedSheet, makeTaperedTube, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeHelmetShell, makeHelmetVisor,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_paladin', 'iron_vanguard', 'gilded_tournament'], 'royal_paladin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.45, 1.95, 1.70);
  const hasSideWeaponRack = options.hasSideWeaponRack !== undefined ? Boolean(options.hasSideWeaponRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSideWeaponRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_paladin: {
      wood: '#8A5A34', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C',
      cloth: '#2F6FD6', leather: '#5A3A22', crestBg: '#1F4B99', gem: '#00E5FF'
    },
    iron_vanguard: {
      wood: '#5E4432', steel: '#8B95A3', iron: '#2B313A', brass: '#A8946E',
      cloth: '#8E2B38', leather: '#422B1B', crestBg: '#3D1E26', gem: '#FF3B6B'
    },
    gilded_tournament: {
      wood: '#6E4226', steel: '#CFD7E0', iron: '#433A34', brass: '#E8B948',
      cloth: '#C93B4B', leather: '#633C20', crestBg: '#8A1F2D', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_paladin;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = standHeight * S;
  const footH = 0.036 * S;
  const plinthW = 0.74 * S;
  const plinthH = 0.075 * S;
  const plinthD = 0.62 * S;
  const cabW = 0.60 * S;
  const cabH = 0.21 * S;
  const cabD = 0.48 * S;
  const cabBotY = footH + plinthH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const drawerTravel = 0.22 * S;

  const postBotY = cabTopY - 0.01 * S;
  const helmH = 0.28 * S;
  const helmCenterY = totalH - helmH * 0.52;
  const shoulderY = helmCenterY - 0.24 * S;
  const cuirassH = 0.44 * S;
  const cuirassW = 0.42 * S;
  const cuirassD = 0.26 * S;
  const cuirassCenterY = shoulderY - cuirassH * 0.42;
  const waistY = cuirassCenterY - cuirassH * 0.46;
  const crossbeamW = 0.62 * S;
  const rPost = 0.046 * S;

  const shieldW = 0.48 * S;
  const shieldH = 0.64 * S;
  const shieldThick = 0.036 * S;
  const shieldX = 0.34 * S;
  const shieldY = Math.max(cabTopY + shieldH * 0.52, waistY - 0.08 * S);
  const shieldZ = 0.16 * S;

  const L = strictLayout({
    S, totalH, footH, plinthW, plinthH, plinthD,
    cabW, cabH, cabD, cabBotY, cabCenterY, cabTopY, drawerTravel,
    postBotY, helmH, helmCenterY, shoulderY,
    cuirassH, cuirassW, cuirassD, cuirassCenterY, waistY, crossbeamW, rPost,
    shieldW, shieldH, shieldThick, shieldX, shieldY, shieldZ,
    hasSideWeaponRack
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_armor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_armor_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matStone = makeMat('mat_whetstone', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02
  });
  const matGem = makeMat('mat_stand_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_paladin;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_armor_brass) matByName.mat_armor_brass.color.set(p.brass);
    if (matByName.mat_armor_cloth) matByName.mat_armor_cloth.color.set(p.cloth);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_stand_gem) {
      matByName.mat_stand_gem.color.set(gHex);
      setDayEmissive(matByName.mat_stand_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_stand_gem, gHex, 1.35);
    }
  });

  // 1. Stepped Armory Plinth & Recessed Drawer Cabinet
  const baseGroup = makeGroup('stand_base_group');
  animGroup.add(baseGroup);

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.94 });
  const plinthMesh = markNamedPart(makeMesh('stand_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.065 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.065 * S));
      baseGroup.add(foot);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.footH + L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      baseGroup.add(rivet);
    }
  }
  footGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.046 * S, L.cabD * 0.68, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('plinth_cabinet', cabGeo, matWood));
  cabMesh.position.set(0, L.cabCenterY, 0);
  baseGroup.add(cabMesh);
  cabGeo.dispose();

  const cabCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.024 * S, L.cabD + 0.036 * S, 0.009 * S, 2, 2.4));
  const cabCap = makeMesh('plinth_cabinet_cap', cabCapGeo, matIron);
  cabCap.position.set(0, L.cabTopY + 0.006 * S, 0);
  baseGroup.add(cabCap);
  cabCapGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.cabH - 0.012 * S, 0.042 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`cab_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matIron);
      br.position.set(sx * (L.cabW * 0.5 - 0.008 * S), L.cabCenterY, sz * (L.cabD * 0.5 - 0.008 * S));
      baseGroup.add(br);
    }
  }
  cornerBracketGeo.dispose();

  // Sliding Maintenance Drawer (Prismatic Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, L.cabCenterY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.drawerTravel] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerTravel] });

  const drawerW = L.cabW - 0.106 * S;
  const drawerH = L.cabH - 0.106 * S;
  const drawerD = L.cabD * 0.62;
  const drawerBodyGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.022 * S, drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBody = markNamedPart(makeMesh('drawer_tray', drawerBodyGeo, matWood));
  drawerBody.position.set(0, 0, L.cabD * 0.5 - drawerD * 0.5 - 0.014 * S);
  drawerOffset.add(drawerBody);
  drawerBodyGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.024 * S, drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const drawerFront = makeMesh('drawer_front_panel', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, L.cabD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, L.cabD * 0.5 + 0.022 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
  const pullRing = makeMesh('drawer_pull_ring', pullRingGeo, matBrass);
  pullRing.position.set(0, -0.012 * S, L.cabD * 0.5 + 0.032 * S);
  drawerOffset.add(pullRing);
  pullRingGeo.dispose();

  // Interior armory kit (whetstone + brass oil flask)
  const whetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.068 * S, 0.007 * S, 1, 2.6));
  const whetMesh = makeMesh('drawer_whetstone', whetGeo, matStone);
  whetMesh.position.set(-0.085 * S, -drawerH * 0.14, L.cabD * 0.5 - drawerD * 0.48);
  whetMesh.rotation.y = 0.12;
  drawerOffset.add(whetMesh);
  whetGeo.dispose();

  const flaskGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.034 * S, 0.016 * S], [0.030 * S, 0.046 * S],
    [0.012 * S, 0.062 * S], [0.014 * S, 0.076 * S], [0, 0.076 * S]
  ], 12);
  const flaskMesh = makeMesh('drawer_oil_flask', flaskGeo, matBrass);
  flaskMesh.position.set(0.095 * S, -drawerH * 0.32, L.cabD * 0.5 - drawerD * 0.45);
  drawerOffset.add(flaskMesh);
  flaskGeo.dispose();

  // 2. Central Turned Timber Mast, Flange Collar & Shoulder Crossbeam
  const postH = L.helmCenterY - L.postBotY + 0.02 * S;
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.45, 0],
    [L.rPost * 1.45, 0.045 * S],
    [L.rPost * 1.15, 0.075 * S],
    [L.rPost * 0.96, postH * 0.34],
    [L.rPost * 1.24, postH * 0.38],
    [L.rPost * 1.24, postH * 0.41],
    [L.rPost * 0.92, postH * 0.44],
    [L.rPost * 0.88, postH * 0.86],
    [L.rPost * 1.18, postH * 0.90],
    [L.rPost * 0.82, postH],
    [0, postH]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('stand_central_mast', mastGeo, matWood));
  mastMesh.position.set(0, L.postBotY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.112 * S, 0.022 * S], [0.072 * S, 0.042 * S], [0.064 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const flangeMesh = makeMesh('mast_base_flange', flangeGeo, matIron);
  flangeMesh.position.set(0, L.cabTopY + 0.012 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  for (const [si, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    makeStrutBetween(
      `mast_gusset_${si}`,
      [sx * 0.15 * S, L.cabTopY + 0.014 * S, sz * 0.13 * S],
      [sx * 0.032 * S, L.cabTopY + 0.19 * S, sz * 0.032 * S],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.014 * S, parent: animGroup }
    );
  }

  const crossbeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossbeamW, 0.068 * S, 0.072 * S, 0.014 * S, 2, 2.4));
  const crossbeamMesh = markNamedPart(makeMesh('shoulder_crossbeam', crossbeamGeo, matWood));
  crossbeamMesh.position.set(0, L.shoulderY, 0);
  animGroup.add(crossbeamMesh);
  crossbeamGeo.dispose();

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.082 * S, 0.084 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbeam_cap_${sx > 0 ? 'l' : 'r'}`, beamCapGeo, matBrass);
    cap.position.set(sx * (L.crossbeamW * 0.5 - 0.008 * S), L.shoulderY, 0);
    animGroup.add(cap);

    makeStrutBetween(
      `crossbeam_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.025 * S, L.shoulderY - 0.22 * S, 0],
      [sx * (L.crossbeamW * 0.34), L.shoulderY - 0.02 * S, 0],
      0.016 * S,
      matIron,
      { embed: 0.016 * S, parent: animGroup }
    );
  }
  beamCapGeo.dispose();

  // 3. Sculpted Knight Cuirass, Gorget, Pauldrons, Belt & Tabard
  const upperArmorGroup = makeGroup('armor_display_group');
  animGroup.add(upperArmorGroup);

  const cuirassGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuirassW, L.cuirassH, L.cuirassD, 0.055 * S, {
    segments: 3, smoothness: 2.35, taper: 1.16
  }));
  const cuirassMesh = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matSteel));
  cuirassMesh.position.set(0, L.cuirassCenterY, 0);
  upperArmorGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  const chestRidgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.032 * S, L.cuirassH * 0.42], [0.032 * S, L.cuirassH * 0.42],
    [0.018 * S, -L.cuirassH * 0.40], [0, -L.cuirassH * 0.46], [-0.018 * S, -L.cuirassH * 0.40]
  ], 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const chestRidge = makeMesh('cuirass_sternum_ridge', chestRidgeGeo, matBrass);
  chestRidge.position.set(0, L.cuirassCenterY + 0.01 * S, L.cuirassD * 0.5 - 0.006 * S);
  upperArmorGroup.add(chestRidge);
  chestRidgeGeo.dispose();

  // Backplate spine ridge & cross straps for back_34 polish
  const spineRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cuirassH * 0.84, 0.024 * S, 0.008 * S, 2, 2.4));
  const spineRidge = makeMesh('cuirass_back_spine', spineRidgeGeo, matBrass);
  spineRidge.position.set(0, L.cuirassCenterY, -L.cuirassD * 0.5 - 0.004 * S);
  upperArmorGroup.add(spineRidge);
  spineRidgeGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cuirass_back_strap_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.14 * S, L.shoulderY + 0.01 * S, -L.cuirassD * 0.44],
      [-sx * 0.12 * S, L.waistY + 0.04 * S, -L.cuirassD * 0.46],
      0.014 * S,
      matLeather,
      { embed: 0.010 * S, parent: upperArmorGroup }
    );
  }

  const gorgetGeo = makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.132 * S, 0.036 * S], [0.105 * S, 0.072 * S], [0.092 * S, 0.088 * S], [0, 0.088 * S]
  ], 16, [1.14, 1.0, 0.94]);
  const gorgetMesh = markNamedPart(makeMesh('armor_gorget', gorgetGeo, matSteel));
  gorgetMesh.position.set(0, L.shoulderY + 0.018 * S, 0);
  upperArmorGroup.add(gorgetMesh);
  gorgetGeo.dispose();

  const gorgetRimGeo = new THREE.TorusGeometry(0.104 * S, 0.012 * S, 8, 18);
  const gorgetRim = makeMesh('armor_gorget_rim', gorgetRimGeo, matBrass);
  gorgetRim.rotation.x = Math.PI * 0.5;
  gorgetRim.scale.set(1.12, 0.94, 1.0);
  gorgetRim.position.set(0, L.shoulderY + 0.086 * S, 0);
  upperArmorGroup.add(gorgetRim);
  gorgetRimGeo.dispose();

  // Layered Shoulder Pauldrons
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.24 * S, 0.022 * S, 1.65, 1.15, { segX: 10, segY: 8, oval: 0.65 }));
  const pauldronRimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.232 * S, 0.055 * S, 0.016 * S, 1.65, 0.55, { segX: 10, segY: 4, oval: 0.35 }));
  for (const sx of [-1, 1]) {
    const pGroup = makeGroup(`pauldron_${sx > 0 ? 'l' : 'r'}_group`);
    pGroup.position.set(sx * (L.cuirassW * 0.5 + 0.045 * S), L.shoulderY + 0.025 * S, 0);
    pGroup.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.34);
    upperArmorGroup.add(pGroup);

    const pMain = markNamedPart(makeMesh(`armor_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matSteel));
    pGroup.add(pMain);

    const pRim = makeMesh(`armor_pauldron_trim_${sx > 0 ? 'l' : 'r'}`, pauldronRimGeo, matBrass);
    pRim.position.set(0, -0.095 * S, 0.008 * S);
    pGroup.add(pRim);

    const pRivet = makeMesh(`pauldron_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    pRivet.position.set(0, 0.055 * S, 0.020 * S);
    pGroup.add(pRivet);
  }
  pauldronGeo.dispose();
  pauldronRimGeo.dispose();

  // Leather Waist Belt, Buckle, Tassets & Cloth Tabards (Front + Back)
  const beltGeo = makeRoundedBox(L.cuirassW * 0.94, 0.064 * S, L.cuirassD * 0.96, 0.016 * S, 2, 2.5);
  const beltMesh = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
  beltMesh.position.set(0, L.waistY + 0.02 * S, 0);
  upperArmorGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.026 * S, 0.010 * S, 1, 2.8));
  const buckleMesh = makeMesh('armor_belt_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0, L.waistY + 0.02 * S, L.cuirassD * 0.48 + 0.008 * S);
  upperArmorGroup.add(buckleMesh);
  buckleGeo.dispose();

  const tassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.165 * S, 0.024 * S, 0.009 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const tasset = makeMesh(`armor_tasset_${sx > 0 ? 'l' : 'r'}`, tassetGeo, matSteel);
    tasset.position.set(sx * 0.145 * S, L.waistY - 0.085 * S, L.cuirassD * 0.44);
    tasset.rotation.set(-0.14, sx * 0.24, sx * 0.08);
    upperArmorGroup.add(tasset);
  }
  tassetGeo.dispose();

  const tabardGeo = makeSubdividedSheet(0.18 * S, 0.34 * S, 0.014 * S, {
    segX: 8, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.08,
    curveZ: 0.022 * S, pleatAmp: 0.007 * S, pleatCount: 2, centered: false
  });
  const tabardFront = markNamedPart(makeMesh('armor_tabard_front', tabardGeo, matCloth));
  tabardFront.position.set(0, L.waistY - 0.005 * S, L.cuirassD * 0.46 + 0.014 * S);
  upperArmorGroup.add(tabardFront);

  const tabardBack = makeMesh('armor_tabard_back', tabardGeo, matCloth);
  tabardBack.position.set(0, L.waistY - 0.005 * S, -L.cuirassD * 0.46 - 0.014 * S);
  tabardBack.rotation.y = Math.PI;
  upperArmorGroup.add(tabardBack);
  tabardGeo.dispose();

  // 4. Knight Helmet & Articulated Flip-Up Visor (makeHelmetShell + makeHelmetVisor)
  const helmCfg = {
    style: 'combat_helm',
    expand: 1.12,
    crownExpand: 1.14,
    sideExpand: 1.10,
    backExpand: 1.12,
    wallThick: 0.018 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 30,
    faceBotElevDeg: -16,
    chinGuard: true,
    browPeak: 0.016 * S,
    napeFlare: 0.022 * S
  };
  const helmShellGeo = makeHelmetShell(L.helmH, helmCfg);
  const helmShellMesh = markNamedPart(makeMesh('knight_helmet_shell', helmShellGeo, matSteel));
  helmShellMesh.position.set(0, L.helmCenterY, 0);
  animGroup.add(helmShellMesh);
  helmShellGeo.dispose();

  // Wooden display head-form tucked inside helmet aperture
  const headFormGeo = makeLatheProfile([
    [0, -0.09 * S], [0.068 * S, -0.09 * S], [0.088 * S, 0], [0.076 * S, 0.08 * S], [0, 0.105 * S]
  ], 14);
  const headFormMesh = makeMesh('helmet_wood_form', headFormGeo, matWood);
  headFormMesh.position.set(0, L.helmCenterY - 0.01 * S, -0.005 * S);
  animGroup.add(headFormMesh);
  headFormGeo.dispose();

  // Subtle glowing arcane eyes inside helmet form (visible when visor opens / nightMode)
  const helmEyeGeo = makeRoundedBox(0.082 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const helmEyeGlow = makeMesh('helmet_inner_rune_glow', helmEyeGeo, matGem, false);
  helmEyeGlow.position.set(0, L.helmCenterY + 0.012 * S, 0.084 * S);
  animGroup.add(helmEyeGlow);
  helmEyeGeo.dispose();

  // Helmet crest ridge & sweeping plume
  const plumeHolderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.12 * S, 0.008 * S, 1, 2.6));
  const plumeHolder = makeMesh('helmet_crest_holder', plumeHolderGeo, matBrass);
  plumeHolder.position.set(0, L.helmCenterY + L.helmH * 0.56, -0.01 * S);
  animGroup.add(plumeHolder);
  plumeHolderGeo.dispose();

  const plumeGeo = makeTaperedTube([
    [0, L.helmCenterY + L.helmH * 0.62, 0.02 * S],
    [0, L.helmCenterY + L.helmH * 0.78, -0.06 * S],
    [0, L.helmCenterY + L.helmH * 0.64, -0.18 * S],
    [0, L.helmCenterY + L.helmH * 0.34, -0.25 * S]
  ], [0.024 * S, 0.042 * S, 0.032 * S, 0.012 * S], 14, 10, {
    profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
  });
  const plumeMesh = markNamedPart(makeMesh('helmet_plume', plumeGeo, matCloth));
  animGroup.add(plumeMesh);
  plumeGeo.dispose();

  // Articulated Visor Pivot (Zeroed Rest Pose)
  const visorPivotLocal = [0, 0.018 * S, -0.015 * S];
  const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [
    visorPivotLocal[0], L.helmCenterY + visorPivotLocal[1], visorPivotLocal[2]
  ], {
    role: 'helmet_visor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const visorGeo = makeHelmetVisor(L.helmH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    pivotOrigin: visorPivotLocal
  });
  const visorMesh = markNamedPart(makeMesh('knight_helmet_visor', visorGeo, matSteel));
  visorOffset.add(visorMesh);
  visorGeo.dispose();

  for (const sx of [-1, 1]) {
    const vBoss = makeMesh(`visor_hinge_boss_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    vBoss.scale.set(1.4, 1.4, 1.4);
    vBoss.position.set(sx * (L.helmH * 0.56), 0, 0);
    visorOffset.add(vBoss);
  }

  // 5. Hero Heraldic Heater Shield & Forged Iron Support Cradle (Right-Front Hero Asymmetry)
  const shieldGroup = makeGroup('hero_shield_assembly');
  shieldGroup.position.set(L.shieldX, L.shieldY, L.shieldZ);
  shieldGroup.rotation.set(-0.08, -0.34, 0.04);
  animGroup.add(shieldGroup);

  const shW = L.shieldW * 0.5;
  const shH = L.shieldH * 0.5;
  const shieldOutline = [
    [-shW * 0.92, shH * 0.96],
    [0, shH],
    [shW * 0.92, shH * 0.96],
    [shW, shH * 0.25],
    [shW * 0.76, -shH * 0.45],
    [0, -shH],
    [-shW * 0.76, -shH * 0.45],
    [-shW, shH * 0.25]
  ];
  const shieldBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldOutline, L.shieldThick, 0.012 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const shieldBody = markNamedPart(makeMesh('hero_heater_shield', shieldBodyGeo, matSteel));
  shieldGroup.add(shieldBody);
  shieldBodyGeo.dispose();

  const shieldRimOutline = shieldOutline.map(([px, py]) => [px * 1.055, py * 1.045]);
  const shieldRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldRimOutline, L.shieldThick * 0.72, 0.010 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const shieldRim = makeMesh('hero_shield_rim', shieldRimGeo, matBrass);
  shieldRim.position.set(0, 0, -0.008 * S);
  shieldGroup.add(shieldRim);
  shieldRimGeo.dispose();

  // Heraldic Shield Front Canvas Decal
  const matShieldDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.brass,
      accentColor: pal.steel,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('shield_front_heraldry', shieldBody, matShieldDecal, [L.shieldW * 0.68, L.shieldH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: shieldGroup
  });

  // Domed Shield Boss + Energy Core Pivot
  const bossGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.082 * S, 0.016 * S], [0.056 * S, 0.036 * S], [0, 0.044 * S]
  ], 16);
  const bossMesh = markNamedPart(makeMesh('hero_shield_boss', bossGeo, matBrass));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, 0.04 * S, L.shieldThick * 0.5 - 0.004 * S);
  shieldGroup.add(bossMesh);
  bossGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shieldGroup, [0, 0.04 * S, L.shieldThick * 0.5 + 0.042 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const coreGem = markNamedPart(makeMesh('shield_rune_gem', coreGemGeo, matGem, false));
  coreGem.scale.set(1.0, 1.25, 0.65);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Shield border rivets
  const shieldRivetCoords = [
    [-shW * 0.78, shH * 0.80], [shW * 0.78, shH * 0.80],
    [-shW * 0.84, shH * 0.20], [shW * 0.84, shH * 0.20],
    [-shW * 0.58, -shH * 0.42], [shW * 0.58, -shH * 0.42]
  ];
  for (const [ri, [rx, ry]] of shieldRivetCoords.entries()) {
    const sr = makeMesh(`shield_rivet_${ri + 1}`, rivetGeo, matBrass);
    sr.position.set(rx, ry, L.shieldThick * 0.5 + 0.004 * S);
    shieldGroup.add(sr);
  }

  // Back of shield leather arm strap & iron handle
  makeStrutBetween('shield_back_strap', [-0.08 * S, 0.10 * S, -L.shieldThick * 0.5 - 0.018 * S], [0.08 * S, 0.10 * S, -L.shieldThick * 0.5 - 0.018 * S], 0.014 * S, matLeather, { embed: 0.012 * S, parent: shieldGroup });
  makeStrutBetween('shield_back_grip', [-0.07 * S, -0.08 * S, -L.shieldThick * 0.5 - 0.022 * S], [0.07 * S, -0.08 * S, -L.shieldThick * 0.5 - 0.022 * S], 0.012 * S, matIron, { embed: 0.012 * S, parent: shieldGroup });

  // Forged Iron Support Arms linking Central Mast to Shield Back
  makeStrutBetween(
    'shield_cradle_arm_upper',
    [0.02 * S, L.shieldY + 0.14 * S, 0],
    [L.shieldX - 0.04 * S, L.shieldY + 0.12 * S, L.shieldZ - 0.02 * S],
    0.018 * S,
    matIron,
    { embed: 0.022 * S, parent: animGroup }
  );
  makeStrutBetween(
    'shield_cradle_arm_lower',
    [0.02 * S, L.shieldY - 0.16 * S, 0],
    [L.shieldX - 0.04 * S, L.shieldY - 0.14 * S, L.shieldZ - 0.02 * S],
    0.018 * S,
    matIron,
    { embed: 0.022 * S, parent: animGroup }
  );

  // 6. Optional Left-Side Forged Weapon Rack & Knight Broadsword (Structure Knob)
  if (L.hasSideWeaponRack) {
    const rackX = -0.30 * S;
    const rackZ = 0.08 * S;
    makeStrutBetween('weapon_rack_arm_upper', [-0.02 * S, L.waistY - 0.04 * S, 0], [rackX, L.waistY - 0.04 * S, rackZ], 0.016 * S, matIron, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('weapon_rack_arm_lower', [-0.02 * S, L.cabTopY + 0.16 * S, 0], [rackX, L.cabTopY + 0.16 * S, rackZ], 0.016 * S, matIron, { embed: 0.018 * S, parent: animGroup });

    const swordGroup = makeGroup('display_broadsword');
    swordGroup.position.set(rackX, L.cabTopY + 0.12 * S, rackZ + 0.02 * S);
    swordGroup.rotation.set(0.04, 0.22, -0.08);
    animGroup.add(swordGroup);

    const bladeLen = 0.68 * S;
    const bladeGeo = makeDiamondBlade(bladeLen, 0.056 * S, 0.044 * S, 0.016 * S, 0.84);
    const bladeMesh = markNamedPart(makeMesh('display_sword_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, 0.18 * S, 0);
    swordGroup.add(bladeMesh);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.8));
    const guardMesh = makeMesh('display_sword_guard', guardGeo, matBrass);
    guardMesh.position.set(0, 0.18 * S, 0);
    swordGroup.add(guardMesh);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.019 * S, 0.075 * S], [0.016 * S, 0.15 * S], [0, 0.15 * S]
    ], 10);
    const gripMesh = makeMesh('display_sword_grip', gripGeo, matLeather);
    gripMesh.position.set(0, 0.025 * S, 0);
    swordGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const pommelMesh = makeMesh('display_sword_pommel', pommelGeo, matBrass);
    pommelMesh.position.set(0, 0.012 * S, 0);
    swordGroup.add(pommelMesh);
    pommelGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.01 * S, L.cabD * 0.5 - drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', shieldGroup, [0, 0, L.shieldThick * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['shield']
  });
  addSocket('slot_2', animGroup, [0, L.helmCenterY, 0], [0, 0, 0], {
    accepts: ['helmet', 'hat']
  });
  addSocket('slot_3', animGroup, [-0.30 * S, L.waistY - 0.04 * S, 0.10 * S], [0, 0, 0], {
    accepts: ['weapon_melee']
  });
  addSocket('top_stack', animGroup, [-0.20 * S, L.cabTopY + 0.02 * S, -0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([upperArmorGroup, shieldGroup, helmShellMesh], {
    name: 'col_stand_armor_display',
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