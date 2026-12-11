// Asset: knight_plate_armor_set | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Full medieval knight plate armor set mounted on an oak-and-iron armory stand
// Features articulated visor_pivot, pauldron_l/r_pivot, core_pivot, and optional shield/sash

export const meta = {
  id: 'knight_plate_armor_set',
  name: 'Knight Plate Armor Set',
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
  affordances: ['placeable_floor', 'interactive_armor_display', 'articulated_visor', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'armor', 'knight', 'plate', 'armory', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of helmet finial for crests, banners, or status signifiers',
    interior_socket: 'Front plinth ledge for small relics, gauntlets, or plaques',
    slot_1: 'Right arm rest bracket for displaying a melee weapon',
    slot_2: 'Left iron bracket for mounting a heraldic shield'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_steel',
      options: ['royal_steel', 'obsidian_knight', 'gilded_paladin']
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
    hasShieldAndCape: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    visorOpen: {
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
      label: 'Royal Steel Armor Set',
      values: { colorway: 'royal_steel', accentColor: '', armorBulk: 1.0, hasShieldAndCape: true, visorOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Squire Set',
      values: { colorway: 'obsidian_knight', accentColor: '', armorBulk: 0.85, hasShieldAndCape: false, visorOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Paladin Set',
      values: { colorway: 'gilded_paladin', accentColor: '', armorBulk: 1.20, hasShieldAndCape: true, visorOpen: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Night Sentinel Set',
      values: { colorway: 'obsidian_knight', accentColor: '#00E5FF', armorBulk: 1.05, hasShieldAndCape: true, visorOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Visor Tournament Plate',
      values: { colorway: 'gilded_paladin', accentColor: '#FF9E2C', armorBulk: 1.10, hasShieldAndCape: false, visorOpen: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'knight_broad_sword',
    'medieval_weapon_rack',
    'heraldic_kite_shield',
    'dungeon_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    createHumanoidTorsoSpec, makeConformedGarmentShell,
    makeHelmetShell, makeHelmetVisor,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_steel', 'obsidian_knight', 'gilded_paladin'], 'royal_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armorBulk = clamp(options.armorBulk, 0.85, 1.20, 1.0);
  const hasShieldAndCape = options.hasShieldAndCape !== undefined ? Boolean(options.hasShieldAndCape) : true;
  const visorOpen = clamp(options.visorOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armorBulk, hasShieldAndCape, visorOpen, nightMode, scale: scaleVal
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
      steel: '#B4C0CC',
      steelDark: '#47505C',
      trim: '#D4A24C',
      cloth: '#B83344',
      wood: '#8A5A34',
      leather: '#5A3A22',
      gem: '#2F6FD6'
    },
    obsidian_knight: {
      steel: '#3C434F',
      steelDark: '#262B33',
      trim: '#9AA6B5',
      cloth: '#4F2D5E',
      wood: '#5E422C',
      leather: '#3E2A1C',
      gem: '#00E5FF'
    },
    gilded_paladin: {
      steel: '#D8DEE6',
      steelDark: '#525964',
      trim: '#E8B948',
      cloth: '#2858A8',
      wood: '#7B4E2A',
      leather: '#6B4226',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plinthW = 0.68 * S;
  const plinthD = 0.56 * S;
  const plinthH = 0.095 * S;
  const plinthStepH = 0.036 * S;
  const plinthTopY = plinthH + plinthStepH;
  const rPost = 0.034 * S;
  const torsoBaseY = 0.78 * S;
  const torsoH = 0.50 * S;
  const shoulderY = torsoBaseY + torsoH * 0.86;
  const crossBarHalfW = (0.31 * armorBulk) * S;
  const rCrossbar = 0.022 * S;
  const headH = 0.34 * S;
  const helmCenterY = torsoBaseY + torsoH + 0.165 * S;
  const visorPivotOffY = 0.024 * S;
  const visorPivotOffZ = 0.015 * S;
  const greaveSpacingX = 0.155 * S;
  const greaveH = 0.44 * S;
  const rGreave = 0.062 * S;
  const armDropX = crossBarHalfW - 0.025 * S;
  const rVambrace = 0.044 * S;

  const L = strictLayout({
    S, armorBulk, plinthW, plinthD, plinthH, plinthStepH, plinthTopY,
    rPost, torsoBaseY, torsoH, shoulderY, crossBarHalfW, rCrossbar,
    headH, helmCenterY, visorPivotOffY, visorPivotOffZ,
    greaveSpacingX, greaveH, rGreave, armDropX, rVambrace
  });

  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_armor_iron', 'metal_hardware', {
    color: pal.steelDark,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_armor_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matCloth = makeMat('mat_armor_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_armor_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_armor_iron) matByName.mat_armor_iron.color.set(p.steelDark);
    if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_armor_cloth) matByName.mat_armor_cloth.color.set(p.cloth);
    if (matByName.mat_armor_gem) {
      matByName.mat_armor_gem.color.set(gHex);
      setDayEmissive(matByName.mat_armor_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_armor_gem, gHex, 1.40);
    }
  });

  // 1. Stepped Oak & Wrought-Iron Armory Stand Base
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.94 });
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.plinthW - 0.08 * S, L.plinthStepH, L.plinthD - 0.08 * S, 0.010 * S, { segments: 2, smoothness: 2.4 });
  const stepMesh = markNamedPart(makeMesh('stand_plinth_step', stepGeo, matWood));
  stepMesh.position.set(0, L.plinthH + L.plinthStepH * 0.5, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH + 0.008 * S, 0.068 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bracket = makeMesh(`plinth_bracket_${tag}`, cornerBracketGeo, matIron);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.plinthH * 0.72, sz * (L.plinthD * 0.5 + 0.002 * S));
      animGroup.add(rivet);
    }
  }
  cornerBracketGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL PLATE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('stand_front_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.064 * S], {
    face: '+z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Central Turned Oak Stand Post & Shoulder Crossbar
  const postTopY = L.helmCenterY + 0.02 * S;
  const postProfile = [
    [0, 0],
    [0.075 * S, 0],
    [0.072 * S, 0.04 * S],
    [0.046 * S, 0.085 * S],
    [L.rPost, 0.14 * S],
    [L.rPost * 1.18, 0.42 * S],
    [L.rPost * 0.92, 0.62 * S],
    [L.rPost * 1.05, postTopY - L.plinthTopY - 0.14 * S],
    [L.rPost * 0.78, postTopY - L.plinthTopY],
    [0, postTopY - L.plinthTopY]
  ];
  const postGeo = makeLatheProfile(postProfile, 14);
  const postMesh = markNamedPart(makeMesh('stand_center_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthTopY - 0.015 * S, -0.02 * S);
  animGroup.add(postMesh);
  postGeo.dispose();

  const crossbarGeo = makeRoundedBox(L.crossBarHalfW * 2.0 + 0.06 * S, L.rCrossbar * 2.1, L.rCrossbar * 2.1, 0.008 * S, { segments: 1, smoothness: 2.4 });
  const crossbarMesh = markNamedPart(makeMesh('stand_shoulder_crossbar', crossbarGeo, matWood));
  crossbarMesh.position.set(0, L.shoulderY, -0.02 * S);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.25, 0],
    [L.rCrossbar * 1.45, 0.018 * S],
    [L.rCrossbar * 0.95, 0.042 * S],
    [0.006 * S, 0.062 * S],
    [0, 0.065 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`stand_crossbar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTrim);
    finial.position.set(sx * (L.crossBarHalfW + 0.025 * S), L.shoulderY, -0.02 * S);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // 2. Sculpted Breastplate Cuirass, Backplate, Gorget, Fauld & Belt
  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    buildWidth: L.armorBulk,
    chestRx: 0.168 * L.armorBulk * S,
    chestRz: 0.118 * L.armorBulk * S,
    waistTuck: 0.78,
    hipFlare: 1.06
  });

  const gambesonGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 16, smoothCapNormals: true });
  const gambesonMesh = markNamedPart(makeMesh('armor_under_gambeson', gambesonGeo, matLeather));
  gambesonMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(gambesonMesh);
  gambesonGeo.dispose();

  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.24, L.torsoH * 0.96, {
    segY: 12,
    segA: 20,
    clearance: 0.012 * S,
    thickness: 0.018 * S,
    hemFlare: 0.010 * S,
    isArmorPlate: true
  }));
  const cuirassMesh = markNamedPart(makeMesh('armor_cuirass_plate', cuirassGeo, matSteel));
  cuirassMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  const fauldGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.02, L.torsoH * 0.30, {
    segY: 8,
    segA: 18,
    clearance: 0.020 * S,
    thickness: 0.014 * S,
    hemFlare: 0.036 * S,
    isTrimBand: true
  }));
  const fauldMesh = markNamedPart(makeMesh('armor_fauld_skirt', fauldGeo, matSteel));
  fauldMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(fauldMesh);
  fauldGeo.dispose();

  const beltGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.21, L.torsoH * 0.31, {
    segY: 6,
    segA: 18,
    clearance: 0.012 * S,
    thickness: 0.014 * S,
    overOuterGarment: true
  });
  const beltMesh = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
  beltMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const waistOuter = torsoSpec.evalOuterAtY(L.torsoH * 0.26, 0.008 * S);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const buckleMesh = markNamedPart(makeMesh('armor_belt_buckle', buckleGeo, matTrim));
  buckleMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.26, waistOuter.cz + waistOuter.rz + 0.006 * S);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // Central Cuirass Keel Ridge & Back Spine Plate (360-degree detail)
  const chestFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0, 0.006 * S);
  const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.13 * S], [0.026 * S, 0.13 * S], [0.016 * S, -0.14 * S], [0, -0.165 * S], [-0.016 * S, -0.14 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const keelMesh = makeMesh('armor_chest_keel', keelGeo, matTrim);
  keelMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.62, chestFront[2] - 0.004 * S);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  const chestBack = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.60, Math.PI, 0.004 * S);
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.26 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const spineMesh = markNamedPart(makeMesh('armor_back_spine_plate', spineGeo, matTrim));
  spineMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.60, chestBack[2] + 0.002 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Back cuirass leather lacing straps for back_34 richness
  for (const [si, sy] of [[1, 0.44], [2, 0.58], [3, 0.72]]) {
    const strapGeo = makeRoundedBox(0.14 * L.armorBulk * S, 0.018 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
    const strap = makeMesh(`armor_back_strap_${si}`, strapGeo, matLeather);
    strap.position.set(0, L.torsoBaseY + L.torsoH * sy, chestBack[2] + 0.006 * S);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  // Gorget Neck Collar
  const gorgetGeo = makeLatheProfile([
    [0, 0],
    [0.125 * L.armorBulk * S, 0],
    [0.132 * L.armorBulk * S, 0.024 * S],
    [0.098 * S, 0.068 * S],
    [0.088 * S, 0.092 * S],
    [0, 0.092 * S]
  ], 16);
  const gorgetMesh = markNamedPart(makeMesh('armor_gorget_collar', gorgetGeo, matSteel));
  gorgetMesh.position.set(0, L.torsoBaseY + L.torsoH - 0.018 * S, 0);
  animGroup.add(gorgetMesh);
  gorgetGeo.dispose();

  const gorgetRimGeo = new THREE.TorusGeometry(0.102 * S, 0.010 * S, 8, 18);
  const gorgetRim = makeMesh('armor_gorget_trim', gorgetRimGeo, matTrim);
  gorgetRim.rotation.x = Math.PI * 0.5;
  gorgetRim.position.set(0, L.torsoBaseY + L.torsoH + 0.068 * S, 0);
  animGroup.add(gorgetRim);
  gorgetRimGeo.dispose();

  // Standard Energy Core Node (chest medallion gem)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.torsoBaseY + L.torsoH * 0.72, chestFront[2] + 0.014 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const coreGem = makeMesh('armor_chest_core_gem', coreGemGeo, matGem, false);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 3. Articulated Visored Knight Helmet (makeHelmetShell + makeHelmetVisor)
  const helmGroup = makeGroup('armor_helmet_group');
  helmGroup.position.set(0, L.helmCenterY, 0);
  animGroup.add(helmGroup);

  const helmCfg = {
    style: 'combat_helm',
    expand: 1.06,
    crownExpand: 1.10,
    sideExpand: 1.07,
    backExpand: 1.09,
    wallThick: 0.016 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 36,
    faceBotElevDeg: -26,
    chinGuard: true,
    browPeak: 0.014 * S
  };
  const helmShellGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
  const helmShellMesh = markNamedPart(makeMesh('armor_helmet_shell', helmShellGeo, matSteel));
  helmGroup.add(helmShellMesh);
  helmShellGeo.dispose();

  // Dark inner helmet lining + subtle night visor eye-slit glow
  const innerHeadGeo = new THREE.SphereGeometry(L.headH * 0.36, 12, 10);
  const innerHeadMesh = makeMesh('armor_helmet_liner', innerHeadGeo, matIron, false);
  helmGroup.add(innerHeadMesh);
  innerHeadGeo.dispose();

  const eyeSlitGeo = makeRoundedBox(0.11 * S, 0.014 * S, 0.020 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const eyeSlitMesh = makeMesh('armor_visor_glow_strip', eyeSlitGeo, matGem, false);
  eyeSlitMesh.position.set(0, 0.018 * S, L.headH * 0.35);
  helmGroup.add(eyeSlitMesh);
  eyeSlitGeo.dispose();

  // Helmet Crown Crest Comb
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.0], [-0.08 * S, 0.055 * S], [0.06 * S, 0.062 * S], [0.13 * S, 0.012 * S], [0.09 * S, -0.012 * S], [-0.12 * S, -0.012 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const crestMesh = markNamedPart(makeMesh('armor_helmet_crest', crestGeo, matTrim));
  crestMesh.position.set(0, L.headH * 0.48, 0);
  helmGroup.add(crestMesh);
  crestGeo.dispose();

  // Articulated Visor Pivot (Zeroed Rest Pose + makeOffsetGroup preview sink)
  const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', helmGroup, [0, L.visorPivotOffY, L.visorPivotOffZ], {
    role: 'visor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: visorOpen
  }));
  const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-visorOpen * 1.32, 0, 0] });

  const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    visorThick: 0.012 * S,
    domeBulge: 0.020 * S,
    keelRidge: 0.015 * S,
    pivotOrigin: [0, L.visorPivotOffY, L.visorPivotOffZ]
  }));
  const visorMesh = markNamedPart(makeMesh('armor_helmet_visor', visorGeo, matSteel));
  visorOffset.add(visorMesh);
  visorGeo.dispose();

  for (const sx of [-1, 1]) {
    const trunnion = makeMesh(`visor_trunnion_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
    trunnion.scale.set(1.4, 1.4, 1.4);
    trunnion.position.set(sx * L.headH * 0.45, 0, 0);
    visorPivot.add(trunnion);
  }

  // 4. Articulated Layered Pauldrons, Vambraces & Gauntlets
  const pauldronUpperGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.19 * L.armorBulk * S, 0.16 * S, 0.016 * S, 3.6, 2.2, { segX: 8, segY: 6, oval: 0.72 }));
  const pauldronLowerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.165 * L.armorBulk * S, 0.105 * S, 0.014 * S, 3.8, 1.6, { segX: 8, segY: 5, oval: 0.55 }));
  const vambraceGeo = makeLatheProfile([
    [0, 0],
    [L.rVambrace * 0.84, 0],
    [L.rVambrace * 0.92, 0.04 * S],
    [L.rVambrace * 1.08, 0.18 * S],
    [L.rVambrace * 1.18, 0.28 * S],
    [0, 0.28 * S]
  ], 12);
  const couterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.074 * S, 0.088 * S, 0.020 * S, { segments: 2, smoothness: 2.3 }));
  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.115 * S, 0.086 * S, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.84 }));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, animGroup, [sx * (0.19 * L.armorBulk * S), L.shoulderY + 0.025 * S, 0], {
      role: 'pauldron_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: sx > 0 ? [-10, 42] : [-42, 10] }
    }));

    const pUpper = makeMesh(`armor_pauldron_upper_${side}`, pauldronUpperGeo, matSteel);
    pUpper.position.set(sx * 0.068 * S, 0.015 * S, 0);
    pUpper.rotation.set(0, sx * Math.PI * 0.5, sx * 0.42);
    pPivot.add(pUpper);

    const pLower = makeMesh(`armor_pauldron_lame_${side}`, pauldronLowerGeo, matTrim);
    pLower.position.set(sx * 0.105 * S, -0.062 * S, 0);
    pLower.rotation.set(0, sx * Math.PI * 0.5, sx * 0.24);
    pPivot.add(pLower);

    // Bridge strut from crossbar to suspended vambrace/gauntlet
    makeStrutBetween(
      `arm_hang_strut_${side}`,
      [sx * L.armDropX, L.shoulderY, -0.02 * S],
      [sx * L.armDropX, L.shoulderY - 0.18 * S, 0.01 * S],
      0.012 * S,
      matIron,
      { embed: 0.018 * S, parent: animGroup }
    );

    const couter = makeMesh(`armor_elbow_couter_${side}`, couterGeo, matTrim);
    couter.position.set(sx * L.armDropX, L.shoulderY - 0.18 * S, 0.01 * S);
    animGroup.add(couter);

    const vambrace = markNamedPart(makeMesh(`armor_vambrace_${side}`, vambraceGeo, matSteel));
    vambrace.position.set(sx * L.armDropX, L.shoulderY - 0.46 * S, 0.01 * S);
    animGroup.add(vambrace);

    const gauntlet = markNamedPart(makeMesh(`armor_gauntlet_${side}`, gauntletGeo, matIron));
    gauntlet.position.set(sx * L.armDropX, L.shoulderY - 0.52 * S, 0.018 * S);
    animGroup.add(gauntlet);
  }
  pauldronUpperGeo.dispose();
  pauldronLowerGeo.dispose();
  vambraceGeo.dispose();
  couterGeo.dispose();
  gauntletGeo.dispose();

  // 5. Front Thigh Tassets, Greaves, Poleyns & Sabatons Mounted on Plinth
  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * L.armorBulk * S, 0.18 * S, 0.014 * S, 2.2, 0.8, { segX: 6, segY: 6, oval: 0.25 }));
  const greaveGeo = makeLatheProfile([
    [0, 0],
    [L.rGreave * 0.82, 0],
    [L.rGreave * 0.88, 0.08 * S],
    [L.rGreave * 1.08, L.greaveH * 0.65],
    [L.rGreave * 1.12, L.greaveH],
    [0, L.greaveH]
  ], 14);
  const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.11 * S, 0.095 * S, 0.024 * S, { segments: 2, smoothness: 2.3 }));
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108 * S, 0.072 * S, 0.21 * S, 0.020 * S, { segments: 2, smoothness: 2.35, taper: 0.82 }));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const tasset = makeMesh(`armor_tasset_${side}`, tassetGeo, matSteel);
    tasset.position.set(sx * (0.105 * L.armorBulk * S), L.torsoBaseY - 0.055 * S, waistOuter.rz + 0.016 * S);
    tasset.rotation.set(-0.14, sx * 0.28, 0);
    animGroup.add(tasset);

    // Anchor peg from plinth into greave
    makeStrutBetween(
      `greave_mount_peg_${side}`,
      [sx * L.greaveSpacingX, L.plinthTopY - 0.015 * S, 0.02 * S],
      [sx * L.greaveSpacingX, L.plinthTopY + 0.12 * S, 0.02 * S],
      0.016 * S,
      matIron,
      { embed: 0.015 * S, parent: animGroup }
    );

    const sabaton = markNamedPart(makeMesh(`armor_sabaton_${side}`, sabatonGeo, matSteel));
    sabaton.position.set(sx * L.greaveSpacingX, L.plinthTopY + 0.032 * S, 0.052 * S);
    animGroup.add(sabaton);

    const greave = markNamedPart(makeMesh(`armor_greave_${side}`, greaveGeo, matSteel));
    greave.position.set(sx * L.greaveSpacingX, L.plinthTopY + 0.048 * S, 0.018 * S);
    animGroup.add(greave);

    const poleyn = markNamedPart(makeMesh(`armor_poleyn_${side}`, poleynGeo, matTrim));
    poleyn.position.set(sx * L.greaveSpacingX, L.plinthTopY + L.greaveH + 0.042 * S, 0.038 * S);
    animGroup.add(poleyn);
  }
  tassetGeo.dispose();
  greaveGeo.dispose();
  poleynGeo.dispose();
  sabatonGeo.dispose();

  // 6. Optional Structure Knob: Asymmetric Heraldic Heater Shield & Royal Shoulder Sash
  if (hasShieldAndCape) {
    // Draped royal cloth tabard/cape behind the stand (360-degree silhouette upgrade)
    const capeGeo = makeSubdividedSheet(0.46 * L.armorBulk * S, 0.88 * S, 0.012 * S, {
      segX: 10,
      segY: 12,
      topWidthRatio: 0.72,
      bottomWidthRatio: 1.18,
      curveZ: -0.08 * S,
      wrapCurvX: 0.85,
      pleatAmp: 0.016 * S,
      pleatCount: 4,
      centered: false
    });
    const capeMesh = markNamedPart(makeMesh('armor_heraldic_cape', capeGeo, matCloth));
    capeMesh.position.set(0, L.shoulderY - 0.01 * S, chestBack[2] - 0.028 * S);
    animGroup.add(capeMesh);
    capeGeo.dispose();

    // Asymmetric left-side heraldic shield on wrought-iron bracket
    const shieldX = L.armDropX + 0.085 * S;
    const shieldY = L.torsoBaseY + 0.06 * S;
    makeStrutBetween(
      'shield_mount_bracket',
      [L.armDropX - 0.01 * S, shieldY, 0.01 * S],
      [shieldX, shieldY, 0.04 * S],
      0.014 * S,
      matIron,
      { embed: 0.018 * S, parent: animGroup }
    );

    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.17 * S, 0.24 * S],
        [0.17 * S, 0.24 * S],
        [0.16 * S, -0.02 * S],
        [0.095 * S, -0.18 * S],
        [0, -0.26 * S],
        [-0.095 * S, -0.18 * S],
        [-0.16 * S, -0.02 * S]
      ],
      0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const shieldMesh = markNamedPart(makeMesh('armor_heraldic_shield', shieldGeo, matSteel));
    shieldMesh.position.set(shieldX, shieldY, 0.055 * S);
    shieldMesh.rotation.set(-0.04, 0.42, -0.06);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const matShieldCrest = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cloth;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.trim;
      ctx2d.fillRect(w * 0.44, 24, w * 0.12, h - 48);
      ctx2d.fillRect(28, h * 0.34, w - 56, h * 0.12);
    }, { width: 256, height: 320, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('shield_heraldry_crest', shieldMesh, matShieldCrest, [0.24 * S, 0.34 * S], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: shieldMesh
    });
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.helmCenterY + L.headH * 0.56, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.01 * S, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.armDropX - 0.04 * S, L.shoulderY - 0.52 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.armDropX + 0.09 * S, L.torsoBaseY + 0.06 * S, 0.06 * S], [0, 0.42, 0], {
    accepts: ['shield', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_armor_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cuirassMesh, helmShellMesh], {
    name: 'col_armor_set_upper',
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