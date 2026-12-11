// Asset: suit_of_armor_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Medieval knight plate armor display stand with stepped oak plinth, sliding maintenance drawer,
// conformed cuirass/pauldrons, hinged helmet visor, velvet cape, and royal champion heraldry.

export const meta = {
  id: 'suit_of_armor_stand',
  name: 'Suit of Armor Stand',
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
  affordances: ['placeable_floor', 'openable_drawer', 'interactive_visor', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'armor', 'knight', 'stand', 'armory', 'castle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the oak plinth maintenance drawer for keys, oils, or small relics',
    slot_1: 'Right gauntlet polearm mount for displaying a halberd, spear, or greatsword',
    slot_2: 'Left forearm shield mount for displaying a heraldic heater or kite shield',
    top_stack: 'Front-right corner of the plinth deck for placing a lantern, scroll, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_steel',
      options: ['royal_steel', 'gilded_paladin', 'obsidian_dread']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.82,
      min: 1.55,
      max: 2.15,
      step: 0.05
    },
    armorTier: {
      type: 'select',
      group: 'structure',
      default: 'full_knight',
      options: ['squire_display', 'full_knight', 'royal_champion']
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
      label: 'Royal Steel Knight',
      values: { colorway: 'royal_steel', accentColor: '', standHeight: 1.82, armorTier: 'full_knight', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Squire Armory Rack',
      values: { colorway: 'royal_steel', accentColor: '', standHeight: 1.55, armorTier: 'squire_display', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Gilded Champion Display',
      values: { colorway: 'gilded_paladin', accentColor: '', standHeight: 2.10, armorTier: 'royal_champion', openAmount: 0.3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Haunted Obsidian Armor',
      values: { colorway: 'obsidian_dread', accentColor: '#00E5FF', standHeight: 1.85, armorTier: 'royal_champion', openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Gilded Squire Stand',
      values: { colorway: 'gilded_paladin', accentColor: '#FF9E2C', standHeight: 1.95, armorTier: 'squire_display', openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_weapon_rack',
    'heraldic_wall_banner',
    'armory_oil_bench',
    'knight_heater_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    createHumanoidTorsoSpec, makeConformedGarmentShell,
    makeHelmetShell, makeHelmetVisor,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_steel', 'gilded_paladin', 'obsidian_dread'], 'royal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.55, 2.15, 1.82);
  const armorTier = pick(options.armorTier, ['squire_display', 'full_knight', 'royal_champion'], 'full_knight');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, armorTier, openAmount, nightMode, scale: scaleVal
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
    royal_steel:    { steel: '#B4C0CC', trim: '#D4A24C', iron: '#3E4652', wood: '#7C4F2B', cloth: '#B83344', leather: '#52341E', gem: '#FF9E2C' },
    gilded_paladin: { steel: '#D8DEE6', trim: '#E8B84B', iron: '#4B525E', wood: '#8D5B34', cloth: '#2B5EB8', leather: '#5E3B22', gem: '#FFE066' },
    obsidian_dread: { steel: '#363C47', trim: '#9DA8B8', iron: '#22262E', wood: '#4A3426', cloth: '#5B2B6E', leather: '#2E231D', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const H = standHeight * S;
  const hRatio = standHeight / 1.82;
  const hasFullArmor = armorTier !== 'squire_display';
  const isChampion = armorTier === 'royal_champion';

  const plinthFootH = 0.052 * S;
  const plinthH = 0.21 * S;
  const plinthCapH = 0.036 * S;
  const plinthW = 0.64 * S;
  const plinthD = 0.56 * S;
  const plinthTopY = plinthFootH + plinthH + plinthCapH;

  const drawerW = plinthW - 0.125 * S;
  const drawerH = plinthH - 0.072 * S;
  const drawerD = plinthD * 0.52;
  const drawerMaxSlide = 0.22 * S;

  const legZoneH = 0.68 * hRatio * S;
  const hipY = plinthTopY + legZoneH;
  const torsoH = 0.50 * hRatio * S;
  const shoulderY = hipY + torsoH * 0.88;
  const neckY = hipY + torsoH + 0.015 * S;
  const headH = 0.275 * S;
  const headCenterY = neckY + headH * 0.52;
  const visorPivotY = headCenterY + headH * 0.04;
  const visorPivotZ = headH * 0.02;

  const chestRx = 0.205 * S;
  const chestRz = 0.142 * S;
  const shoulderX = chestRx + 0.072 * S;
  const legSpreadX = 0.118 * S;
  const rPost = 0.034 * S;

  const L = strictLayout({
    S, H, hRatio, hasFullArmor, isChampion,
    plinthFootH, plinthH, plinthCapH, plinthW, plinthD, plinthTopY,
    drawerW, drawerH, drawerD, drawerMaxSlide,
    legZoneH, hipY, torsoH, shoulderY, neckY, headH, headCenterY,
    visorPivotY, visorPivotZ, chestRx, chestRz, shoulderX, legSpreadX, rPost
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_armor_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_armor_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_armor_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matGem = makeMat('mat_armor_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
    if (matByName.mat_armor_iron) matByName.mat_armor_iron.color.set(p.iron);
    if (matByName.mat_armor_cloth) matByName.mat_armor_cloth.color.set(p.cloth);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_armor_gem) {
      matByName.mat_armor_gem.color.set(gHex);
      setDayEmissive(matByName.mat_armor_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_armor_gem, gHex, 1.45);
    }
  });

  const smooth = roleProfile.smoothness || 2.35;
  const plinthMeshes = [];

  // 1. Stepped Oak Plinth Pedestal & Recessed Maintenance Drawer
  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.085 * S, L.plinthFootH, L.plinthD + 0.085 * S, 0.014 * S, 2, smooth));
  const footingMesh = markNamedPart(makeMesh('plinth_footing', footingGeo, matWood));
  footingMesh.position.set(0, L.plinthFootH * 0.5, 0);
  animGroup.add(footingMesh);
  plinthMeshes.push(footingMesh);
  footingGeo.dispose();

  const plinthBodyGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.048 * S, L.plinthD * 0.58, 0.014 * S, { face: '+z' });
  const plinthBody = markNamedPart(makeMesh('plinth_body', plinthBodyGeo, matWood));
  plinthBody.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
  animGroup.add(plinthBody);
  plinthMeshes.push(plinthBody);
  plinthBodyGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.046 * S, L.plinthCapH, L.plinthD + 0.046 * S, 0.011 * S, 2, smooth));
  const plinthCap = markNamedPart(makeMesh('plinth_top_cap', plinthCapGeo, matWood));
  plinthCap.position.set(0, L.plinthFootH + L.plinthH + L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthMeshes.push(plinthCap);
  plinthCapGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plinthH + 0.012 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.plinthFootH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.014 * S));
      animGroup.add(corner);
      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.plinthFootH + L.plinthH * 0.78, sz * (L.plinthD * 0.5 + 0.014 * S));
      animGroup.add(rv);
    }
  }
  cornerGeo.dispose();

  // Brass engraved plaque decals on unobstructed plinth sides
  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL ARMORY', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 16px serif';
    ctx2d.fillStyle = '#C9A45A';
    ctx2d.fillText('PLATE DISPLAY', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_plaque_l', plinthBody, matPlaqueDecal, [0.24 * S, 0.11 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_plaque_r', plinthBody, matPlaqueDecal, [0.24 * S, 0.11 * S], {
    face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Prismatic maintenance drawer inside the plinth cavity
  const drawerPivotY = L.plinthFootH + L.plinthH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, drawerPivotY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerMaxSlide] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.68, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_tray', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, L.plinthD * 0.5 - L.drawerD * 0.5 - 0.024 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.drawerW - 0.044 * S, 0.014 * S, L.drawerD - 0.044 * S, 0.004 * S, 1, 2.4);
  const velvetPad = makeMesh('drawer_velvet_pad', velvetPadGeo, matCloth);
  velvetPad.position.set(0, -L.drawerH * 0.18, L.plinthD * 0.5 - L.drawerD * 0.5 - 0.024 * S);
  drawerOffset.add(velvetPad);
  velvetPadGeo.dispose();

  const oilFlaskGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.026 * S], [0.016 * S, 0.056 * S],
    [0.012 * S, 0.078 * S], [0.018 * S, 0.088 * S], [0, 0.088 * S]
  ], lodSeg(12, 8));
  const oilFlask = makeMesh('drawer_oil_flask', oilFlaskGeo, matTrim);
  oilFlask.position.set(-0.10 * S, -L.drawerH * 0.12, L.plinthD * 0.5 - L.drawerD * 0.5 - 0.024 * S);
  drawerOffset.add(oilFlask);
  oilFlaskGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, smooth));
  const drawerFace = markNamedPart(makeMesh('drawer_front', drawerFaceGeo, matWood));
  drawerFace.position.set(0, 0, L.plinthD * 0.5 - 0.010 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.046 * S, 0.014 * S, 0.006 * S, 1, 2.8));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matTrim);
  pullPlate.position.set(0, 0, L.plinthD * 0.5 + 0.008 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 14), matTrim);
  pullRing.position.set(0, -0.010 * S, L.plinthD * 0.5 + 0.022 * S);
  pullRing.rotation.x = 0.25;
  drawerOffset.add(pullRing);

  const drawerGem = makeMesh('drawer_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matGem, false);
  drawerGem.position.set(0, 0.008 * S, L.plinthD * 0.5 + 0.018 * S);
  drawerOffset.add(drawerGem);

  // 2. Turned Oak Stand Spine, Base Collar & Crossbars
  const collarGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.105 * S, 0.024 * S], [0.068 * S, 0.044 * S],
    [0.052 * S, 0.088 * S], [0.044 * S, 0.096 * S], [0, 0.096 * S]
  ], lodSeg(16, 10));
  const collarMesh = markNamedPart(makeMesh('stand_base_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`stand_collar_bolt_${i + 1}`, rivetGeo, matTrim);
    bolt.position.set(Math.cos(ang) * 0.086 * S, L.plinthTopY + 0.018 * S, Math.sin(ang) * 0.086 * S);
    animGroup.add(bolt);
  }

  const postTopY = L.headCenterY - 0.02 * S;
  const postBaseY = L.plinthTopY - 0.012 * S;
  const postLen = postTopY - postBaseY;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.05, postLen * 0.08],
    [L.rPost * 0.96, postLen * 0.34], [L.rPost * 1.24, postLen * 0.38],
    [L.rPost * 0.94, postLen * 0.42], [L.rPost * 0.90, postLen * 0.78],
    [L.rPost * 1.16, postLen * 0.84], [L.rPost * 0.82, postLen * 0.92],
    [L.rPost * 0.74, postLen], [0, postLen]
  ], lodSeg(14, 10));
  const standPost = markNamedPart(makeMesh('stand_post', postGeo, matWood));
  standPost.position.set(0, postBaseY, 0);
  animGroup.add(standPost);
  postGeo.dispose();

  const barHalfW = L.shoulderX + 0.068 * S;
  const crossbarGeo = makeLatheProfile([
    [0, -barHalfW], [0.022 * S, -barHalfW + 0.012 * S], [0.032 * S, -barHalfW + 0.032 * S],
    [0.024 * S, -barHalfW + 0.055 * S], [0.028 * S, 0],
    [0.024 * S, barHalfW - 0.055 * S], [0.032 * S, barHalfW - 0.032 * S],
    [0.022 * S, barHalfW - 0.012 * S], [0, barHalfW]
  ], lodSeg(12, 8));
  const crossbar = markNamedPart(makeMesh('stand_crossbar', crossbarGeo, matWood));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(0, L.shoulderY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const hipBarHalfW = L.legSpreadX + 0.065 * S;
  const hipBarGeo = makeLatheProfile([
    [0, -hipBarHalfW], [0.020 * S, -hipBarHalfW + 0.012 * S], [0.022 * S, 0],
    [0.020 * S, hipBarHalfW - 0.012 * S], [0, hipBarHalfW]
  ], lodSeg(10, 8));
  const hipBar = makeMesh('stand_hip_bar', hipBarGeo, matWood);
  hipBar.rotation.z = -Math.PI * 0.5;
  hipBar.position.set(0, L.hipY, 0);
  animGroup.add(hipBar);
  hipBarGeo.dispose();

  // 3. Conformed Plate Cuirass, Gambeson Form, Belt, Faulds & Gorget
  const armorMeshes = [standPost];
  const torsoSpec = createHumanoidTorsoSpec({
    height: L.torsoH,
    chestRx: L.chestRx,
    chestRz: L.chestRz,
    waistTuck: 0.76,
    hipFlare: 1.04,
    lordosisArch: 0.012 * S
  });

  const dummyTorsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(16, 12), smoothCapNormals: true });
  const dummyTorso = makeMesh('stand_dummy_torso', dummyTorsoGeo, matLeather);
  dummyTorso.position.set(0, L.hipY, 0);
  animGroup.add(dummyTorso);
  armorMeshes.push(dummyTorso);
  dummyTorsoGeo.dispose();

  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.16, L.torsoH * 0.94, {
    segY: lodSeg(12, 8), segA: lodSeg(20, 14), clearance: 0.018 * S, thickness: 0.022 * S, isArmorPlate: true
  }));
  const cuirassMesh = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matSteel));
  cuirassMesh.position.set(0, L.hipY, 0);
  animGroup.add(cuirassMesh);
  armorMeshes.push(cuirassMesh);
  cuirassGeo.dispose();

  // Median chest keel ridge (front +Z) & dorsal spine ridge (back -Z)
  const keelPtsFront = [];
  const keelPtsBack = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const yLoc = L.torsoH * (0.20 + t * 0.70);
    const sl = torsoSpec.evalOuterAtY(yLoc, 0.008 * S);
    keelPtsFront.push([0, L.hipY + yLoc, sl.cz + sl.rz]);
    keelPtsBack.push([0, L.hipY + yLoc, sl.cz - sl.rz]);
  }
  const keelFrontGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPtsFront, [0.014 * S, 0.020 * S, 0.022 * S, 0.018 * S, 0.014 * S, 0.010 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true }));
  const keelFront = makeMesh('cuirass_keel_front', keelFrontGeo, matTrim);
  animGroup.add(keelFront);
  keelFrontGeo.dispose();

  const keelBackGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPtsBack, [0.011 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true }));
  const keelBack = makeMesh('cuirass_spine_back', keelBackGeo, matTrim);
  animGroup.add(keelBack);
  keelBackGeo.dispose();

  // Waist belt + oversized brass buckle
  const beltGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.08, L.torsoH * 0.21, {
    segY: 6, segA: lodSeg(18, 12), overOuterGarment: true, clearance: 0.008 * S, thickness: 0.014 * S
  });
  const beltMesh = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
  beltMesh.position.set(0, L.hipY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const beltSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.145, 0.014 * S);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const buckleMesh = makeMesh('armor_belt_buckle', buckleGeo, matTrim);
  buckleMesh.position.set(0, L.hipY + L.torsoH * 0.145, beltSlice.cz + beltSlice.rz);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // Layered Fauld Skirt & Twin Hip Tassets
  const fauldSl = torsoSpec.evalOuterAtY(L.torsoH * 0.08, 0.010 * S);
  for (let tier = 0; tier < 2; tier++) {
    const rFauld = fauldSl.rx + (0.010 + tier * 0.012) * S;
    const dFauld = fauldSl.rz + (0.010 + tier * 0.012) * S;
    const fH = 0.064 * S;
    const fY = L.hipY + (0.025 - tier * 0.052) * S;
    const fauldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -fH * 0.5], [rFauld * 1.04, -fH * 0.5], [rFauld * 0.96, fH * 0.5], [0, fH * 0.5]
    ], lodSeg(18, 12), [1.0, 1.0, dFauld / rFauld]));
    const fauld = makeMesh(`armor_fauld_${tier + 1}`, fauldGeo, tier === 1 ? matTrim : matSteel);
    fauld.position.set(0, fY, fauldSl.cz);
    animGroup.add(fauld);
    fauldGeo.dispose();
  }

  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S, 0.175 * S, 0.016 * S, 1.4, 0.35, { segX: 8, segY: 6, oval: 0.72 }));
  for (const sx of [-1, 1]) {
    const tasset = makeMesh(`armor_tasset_${sx > 0 ? 'l' : 'r'}`, tassetGeo, matSteel);
    tasset.position.set(sx * (fauldSl.rx * 0.68), L.hipY - 0.11 * S, fauldSl.cz + fauldSl.rz * 0.78);
    tasset.rotation.set(-0.14, sx * 0.42, sx * 0.08);
    animGroup.add(tasset);
  }
  tassetGeo.dispose();

  // Steel Gorget Neck Collar
  const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.128 * S, 0.026 * S], [0.098 * S, 0.056 * S],
    [0.092 * S, 0.074 * S], [0, 0.074 * S]
  ], lodSeg(16, 12), [1.05, 1.0, 0.95]));
  const gorgetMesh = markNamedPart(makeMesh('armor_gorget', gorgetGeo, matSteel));
  gorgetMesh.position.set(0, L.neckY - 0.028 * S, 0);
  animGroup.add(gorgetMesh);
  gorgetGeo.dispose();

  const gorgetRim = makeMesh('armor_gorget_rim', new THREE.TorusGeometry(0.094 * S, 0.010 * S, 8, 16), matTrim);
  gorgetRim.rotation.x = Math.PI * 0.5;
  gorgetRim.position.set(0, L.neckY + 0.044 * S, 0);
  animGroup.add(gorgetRim);

  // 4. Knight Helmet Shell, Glowing Inner Eyes & Hinged Visor
  const helmCfg = {
    style: 'combat_helm',
    expand: 0.022 * S,
    crownExpand: 0.026 * S,
    wallThick: 0.018 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 32,
    faceBotElevDeg: -22,
    chinGuard: true,
    crownRidge: 0.024 * S
  };
  const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
  const helmMesh = markNamedPart(makeMesh('armor_helmet', helmGeo, matSteel));
  helmMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(helmMesh);
  armorMeshes.push(helmMesh);
  helmGeo.dispose();

  // Dark inner helm core + twin arcane eye slits behind visor
  const innerHeadGeo = new THREE.SphereGeometry(L.headH * 0.39, 12, 10);
  const innerHead = makeMesh('helm_inner_core', innerHeadGeo, matIron);
  innerHead.position.set(0, L.headCenterY, 0);
  animGroup.add(innerHead);
  innerHeadGeo.dispose();

  const eyeSlitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`helm_eye_${sx > 0 ? 'l' : 'r'}`, eyeSlitGeo, matGem, false);
    eye.position.set(sx * 0.038 * S, L.headCenterY + 0.012 * S, L.headH * 0.36);
    eye.rotation.y = sx * 0.22;
    animGroup.add(eye);
  }
  eyeSlitGeo.dispose();

  // Hinged Visor Pivot (Zeroed Rest Pose; preview openAngle sunk into visor_open_offset)
  const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
    role: 'visor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-58, 0] },
    defaultOpenRatio: openAmount
  }));
  const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    keelRidge: 0.024 * S,
    browStep: 0.009 * S,
    pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
  }));
  const visorMesh = markNamedPart(makeMesh('armor_visor', visorGeo, matSteel));
  visorOffset.add(visorMesh);
  visorGeo.dispose();

  const visorHingeGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.016 * S, 10);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`visor_hinge_${sx > 0 ? 'l' : 'r'}`, visorHingeGeo, matTrim);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.headH * 0.48), L.visorPivotY, L.visorPivotZ);
    animGroup.add(hinge);
  }
  visorHingeGeo.dispose();

  // Helmet Crest & Sweeping Plume (full_knight & royal_champion)
  if (L.hasFullArmor) {
    const crestPts = [
      [0, L.headCenterY + L.headH * 0.46, 0.06 * S],
      [0, L.headCenterY + L.headH * 0.58, -0.01 * S],
      [0, L.headCenterY + L.headH * 0.48, -0.11 * S],
      [0, L.headCenterY + L.headH * 0.24, -0.15 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeTaperedTube(crestPts, [0.012 * S, 0.018 * S, 0.015 * S, 0.010 * S], 10, 6, {
      profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
    }));
    const crest = markNamedPart(makeMesh('helm_crest', crestGeo, matTrim));
    animGroup.add(crest);
    crestGeo.dispose();

    const plumePts = [
      [0, L.headCenterY + L.headH * 0.56, -0.02 * S],
      [0, L.headCenterY + L.headH * 0.66, -0.11 * S],
      [0, L.headCenterY + L.headH * 0.50, -0.22 * S],
      [0, L.headCenterY + L.headH * 0.18, -0.27 * S],
      [0, L.headCenterY - L.headH * 0.14, -0.25 * S]
    ];
    const plumeGeo = makeTaperedTube(plumePts, [0.020 * S, 0.044 * S, 0.052 * S, 0.036 * S, 0.012 * S], 14, 8, {
      profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
    });
    const plume = markNamedPart(makeMesh('helm_plume', plumeGeo, matCloth));
    animGroup.add(plume);
    plumeGeo.dispose();
  }

  // 5. Layered Pauldrons (always present)
  const pauldronTopGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.185 * S, 0.155 * S, 0.018 * S, 2.0, 1.35, { segX: 10, segY: 8, oval: 0.85 }));
  const pauldronLowGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.165 * S, 0.095 * S, 0.015 * S, 1.8, 0.9, { segX: 8, segY: 6, oval: 0.78 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pTop = markNamedPart(makeMesh(`pauldron_${tag}_upper`, pauldronTopGeo, matSteel));
    pTop.position.set(sx * L.shoulderX, L.shoulderY + 0.032 * S, 0);
    pTop.rotation.set(0, sx * Math.PI * 0.5, sx * 0.55);
    animGroup.add(pTop);

    const pLow = makeMesh(`pauldron_${tag}_lower`, pauldronLowGeo, matTrim);
    pLow.position.set(sx * (L.shoulderX + 0.026 * S), L.shoulderY - 0.052 * S, 0);
    pLow.rotation.set(0, sx * Math.PI * 0.5, sx * 0.22);
    animGroup.add(pLow);

    const pRiv = makeMesh(`pauldron_${tag}_rivet`, rivetGeo, matTrim);
    pRiv.position.set(sx * (L.shoulderX + 0.018 * S), L.shoulderY + 0.048 * S, 0.068 * S);
    animGroup.add(pRiv);
  }
  pauldronTopGeo.dispose();
  pauldronLowGeo.dispose();

  // 6. Full Knight Arms, Greaves, Sabatons & Velvet Back Cape
  if (L.hasFullArmor) {
    const upperArmLen = 0.25 * L.hRatio * S;
    const foreArmLen = 0.24 * L.hRatio * S;
    const rerebraceGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.056 * S, upperArmLen * 0.5], [0.048 * S, upperArmLen], [0, upperArmLen]
    ], lodSeg(12, 8));
    const vambraceGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.050 * S, foreArmLen * 0.55], [0.054 * S, foreArmLen], [0, foreArmLen]
    ], lodSeg(12, 8));
    const couterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.088 * S, 0.026 * S, 2, 2.2));
    const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.115 * S, 0.068 * S, 0.018 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armTopX = sx * (L.shoulderX + 0.015 * S);
      const armTopY = L.shoulderY - 0.04 * S;
      const elbowX = armTopX + sx * 0.036 * S;
      const elbowY = armTopY - upperArmLen;
      const wristX = elbowX + sx * 0.018 * S;
      const wristY = elbowY - foreArmLen;
      const wristZ = 0.045 * S;

      const upperArm = makeMesh(`arm_rerebrace_${tag}`, rerebraceGeo, matSteel);
      upperArm.position.set(elbowX, elbowY, 0);
      upperArm.rotation.z = sx * 0.14;
      animGroup.add(upperArm);

      const couter = makeMesh(`arm_couter_${tag}`, couterGeo, matTrim);
      couter.position.set(elbowX, elbowY, -0.006 * S);
      animGroup.add(couter);

      const foreArm = makeMesh(`arm_vambrace_${tag}`, vambraceGeo, matSteel);
      foreArm.position.set(wristX, wristY, wristZ);
      foreArm.rotation.set(-0.18, 0, sx * 0.08);
      animGroup.add(foreArm);

      const gauntlet = markNamedPart(makeMesh(`arm_gauntlet_${tag}`, gauntletGeo, matIron));
      gauntlet.position.set(wristX, wristY - 0.048 * S, wristZ + 0.012 * S);
      gauntlet.rotation.x = -0.15;
      animGroup.add(gauntlet);
    }
    rerebraceGeo.dispose();
    vambraceGeo.dispose();
    couterGeo.dispose();
    gauntletGeo.dispose();

    // Armored Legs: Cuisses, Poleyns, Greaves & Sabatons resting on plinthTopY
    const sabatonH = 0.078 * S;
    const shinH = (L.legZoneH - sabatonH) * 0.52;
    const thighH = (L.legZoneH - sabatonH) * 0.48;
    const kneeY = L.plinthTopY + sabatonH + shinH;

    const cuisseGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.076 * S, thighH * 0.55], [0.082 * S, thighH], [0, thighH]
    ], lodSeg(14, 10));
    const greaveGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.066 * S, shinH * 0.55], [0.068 * S, shinH], [0, shinH]
    ], lodSeg(14, 10));
    const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.105 * S, 0.110 * S, 0.028 * S, 2, 2.2));
    const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, sabatonH, 0.215 * S, 0.024 * S, 2, 2.3, 0.88));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.legSpreadX;

      const sabaton = markNamedPart(makeMesh(`armor_sabaton_${tag}`, sabatonGeo, matIron));
      sabaton.position.set(lx, L.plinthTopY + sabatonH * 0.5 - 0.006 * S, 0.042 * S);
      sabaton.rotation.y = sx * 0.12;
      animGroup.add(sabaton);

      const greave = markNamedPart(makeMesh(`armor_greave_${tag}`, greaveGeo, matSteel));
      greave.position.set(lx, L.plinthTopY + sabatonH - 0.014 * S, 0);
      animGroup.add(greave);

      const poleyn = makeMesh(`armor_poleyn_${tag}`, poleynGeo, matTrim);
      poleyn.position.set(lx, kneeY, 0.018 * S);
      animGroup.add(poleyn);

      const cuisse = makeMesh(`armor_cuisse_${tag}`, cuisseGeo, matSteel);
      cuisse.position.set(lx, kneeY - 0.014 * S, 0);
      animGroup.add(cuisse);

      // Internal iron support strut bridging stand post to knee/shin
      makeStrutBetween(`leg_support_${tag}`, [0, kneeY, 0], [lx, kneeY, 0], 0.014 * S, matIron, {
        embed: 0.015 * S, radialSeg: 8, parent: animGroup
      });
    }
    cuisseGeo.dispose();
    greaveGeo.dispose();
    poleynGeo.dispose();
    sabatonGeo.dispose();

    // Sweeping Velvet Back Cape + Twin Brass Shoulder Clasps
    const capeLen = (L.shoulderY - L.plinthTopY) * 0.82;
    const capeGeo = makeSubdividedSheet(0.46 * S, capeLen, 0.016 * S, {
      segX: 10, segY: 12,
      topWidthRatio: 0.56, bottomWidthRatio: 1.24,
      curveZ: -0.10 * S, slopeZ: -0.05 * S,
      wrapCurvX: 0.95, pleatAmp: 0.016 * S, pleatCount: 4,
      centered: false
    });
    const capeMesh = markNamedPart(makeMesh('armor_cape', capeGeo, matCloth));
    capeMesh.position.set(0, L.shoulderY + 0.015 * S, -(L.chestRz + 0.045 * S));
    animGroup.add(capeMesh);
    capeGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.022 * S, 0.010 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`cape_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matTrim);
      clasp.position.set(sx * (L.chestRx * 0.72), L.shoulderY + 0.018 * S, L.chestRz * 0.52);
      animGroup.add(clasp);
    }
    claspGeo.dispose();
  }

  // 7. Royal Champion Accoutrements: Heraldic Heater Shield & Ceremonial Halberd
  if (L.isChampion) {
    const shieldW = 0.21 * S;
    const shieldH = 0.30 * S;
    const shieldPts = [
      [-shieldW, shieldH * 0.68], [shieldW, shieldH * 0.68],
      [shieldW * 0.96, 0.02 * S], [shieldW * 0.58, -shieldH * 0.56],
      [0, -shieldH], [-shieldW * 0.58, -shieldH * 0.56],
      [-shieldW * 0.96, 0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('champion_shield', shieldGeo, matSteel));
    const shX = L.shoulderX + 0.095 * S;
    const shY = L.hipY + 0.04 * S;
    const shZ = 0.135 * S;
    shieldMesh.position.set(shX, shY, shZ);
    shieldMesh.rotation.set(-0.08, 0.42, 0.05);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.cloth,
        primaryColor: pal.trim,
        accentColor: '#FFF6E5'
      });
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('champion_shield_crest', shieldMesh, matShieldDecal, [0.24 * S, 0.28 * S], {
      face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bossGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
    const boss = makeMesh('champion_shield_boss', bossGeo, matTrim);
    boss.position.set(0, 0.02 * S, 0.020 * S);
    boss.scale.set(1, 1, 0.55);
    shieldMesh.add(boss);
    bossGeo.dispose();

    // Ceremonial Halberd resting on plinth deck at right side (-X)
    const halbX = -(L.shoulderX + 0.072 * S);
    const halbZ = 0.068 * S;
    const halbTopY = L.headCenterY + L.headH * 0.72;
    const halbBotY = L.plinthTopY - 0.008 * S;
    makeStrutBetween('halberd_shaft', [halbX, halbBotY, halbZ], [halbX, halbTopY, halbZ], 0.018 * S, matWood, {
      embed: 0.008 * S, radialSeg: 10, parent: animGroup
    });

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.024 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);
    const ferrule = makeMesh('halberd_ferrule', ferruleGeo, matTrim);
    ferrule.position.set(halbX, halbBotY, halbZ);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const axePts = [
      [0.01 * S, 0.06 * S], [0.16 * S, 0.14 * S], [0.19 * S, 0.02 * S],
      [0.16 * S, -0.12 * S], [0.01 * S, -0.05 * S], [-0.12 * S, -0.02 * S],
      [-0.14 * S, 0.04 * S], [-0.01 * S, 0.03 * S]
    ];
    const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const axeHead = markNamedPart(makeMesh('halberd_blade', axeGeo, matSteel));
    axeHead.position.set(halbX, halbTopY - 0.16 * S, halbZ);
    axeHead.rotation.y = Math.PI;
    animGroup.add(axeHead);
    axeGeo.dispose();

    const spikePts = [
      [-0.022 * S, 0], [0.022 * S, 0], [0.012 * S, 0.16 * S], [0, 0.25 * S], [-0.012 * S, 0.16 * S]
    ];
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, 0.012 * S, 0.003 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const spike = makeMesh('halberd_spike', spikeGeo, matTrim);
    spike.position.set(halbX, halbTopY - 0.04 * S, halbZ);
    animGroup.add(spike);
    spikeGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0.05 * S, 0.0, L.plinthD * 0.5 - L.drawerD * 0.5 - 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.shoulderX + 0.072 * S), L.hipY + 0.12 * S, 0.068 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('slot_2', animGroup, [L.shoulderX + 0.095 * S, L.hipY + 0.04 * S, 0.135 * S], [0, 0.42, 0], {
    accepts: ['shield']
  });
  addSocket('top_stack', animGroup, [L.plinthW * 0.34, L.plinthTopY, L.plinthD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMeshes, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armorMeshes, {
    name: 'col_armor_column',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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