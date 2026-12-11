// Asset: siege_cooking_pot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'siege_cooking_pot',
  name: 'Siege Cooking Pot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['siege', 'camp', 'cooking', 'cauldron', 'pot', 'firepit', 'medieval', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cauldron cavity for stew pickups, ingredients, or simmering steam VFX',
    top_stack: 'Top center of closed iron lid for stacking small camp bowls or utensils',
    slot_1: 'Hearth center beneath cauldron for fire or ember VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_siege',
      options: ['iron_siege', 'brass_camp', 'ember_orc']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.46,
      step: 0.02
    },
    hasTripodFrame: {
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
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Siege Camp Cauldron',
      values: { colorway: 'iron_siege', accentColor: '', potRadius: 0.38, hasTripodFrame: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Pot',
      values: { colorway: 'brass_camp', accentColor: '', potRadius: 0.32, hasTripodFrame: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Battalion Kettle',
      values: { colorway: 'iron_siege', accentColor: '', potRadius: 0.46, hasTripodFrame: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Ember Pot',
      values: { colorway: 'ember_orc', accentColor: '#FF6B1A', potRadius: 0.40, hasTripodFrame: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Brass Mess Cauldron',
      values: { colorway: 'brass_camp', accentColor: '#FF9E2C', potRadius: 0.42, hasTripodFrame: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_ration_crate',
    'camp_firewood_rack',
    'iron_mess_bench',
    'field_command_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_siege', 'brass_camp', 'ember_orc'], 'iron_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.32, 0.46, 0.38);
  const hasTripodFrame = options.hasTripodFrame !== undefined ? Boolean(options.hasTripodFrame) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasTripodFrame, openAmount, nightMode, scale: scaleVal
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
    iron_siege: {
      iron: '#3A414A',
      ironDark: '#2A2F36',
      brass: '#D4A24C',
      wood: '#7E5432',
      bark: '#5A3A22',
      stone: '#7A828E',
      ash: '#464A52',
      stew: '#B86228',
      vegA: '#E07A2F',
      vegB: '#5A9A42',
      ember: '#FF8A24'
    },
    brass_camp: {
      iron: '#4C433B',
      ironDark: '#362F29',
      brass: '#E2B24E',
      wood: '#946239',
      bark: '#6A4426',
      stone: '#8B877E',
      ash: '#524E4A',
      stew: '#C8742E',
      vegA: '#E88A38',
      vegB: '#62A348',
      ember: '#FF9E2C'
    },
    ember_orc: {
      iron: '#32353C',
      ironDark: '#23262C',
      brass: '#B87A3E',
      wood: '#5E3F2C',
      bark: '#442C1E',
      stone: '#5E626B',
      ash: '#383A40',
      stew: '#9B4822',
      vegA: '#D96B27',
      vegB: '#4E823A',
      ember: '#FF5E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_siege;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rRim = potRadius * S;
  const rBelly = rRim * 1.14;
  const potH = potRadius * 1.24 * S;
  const wallT = 0.036 * S;
  const potBotY = 0.24 * S;
  const rimY = potBotY + potH;
  const lidDomeH = 0.115 * S;
  const rLid = rRim * 0.98;
  const lidHingeY = rimY;
  const lidHingeZ = -rRim;
  const rFireRing = rBelly * 1.44;
  const hearthBedY = 0.055 * S;
  const frameHalfX = rRim + 0.34 * S;
  const frameSplayZ = 0.36 * S;
  const frameTopY = rimY + 2 * rLid + 0.16 * S;
  const chainX = rRim + 0.062 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    rRim,
    rBelly,
    potH,
    wallT,
    potBotY,
    rimY,
    lidDomeH,
    rLid,
    lidHingeY,
    lidHingeZ,
    rFireRing,
    hearthBedY,
    frameHalfX,
    frameSplayZ,
    frameTopY,
    chainX,
    smoothness,
    hasTripodFrame: hasTripodFrame ? 1 : 0
  });

  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle',
    microTexture: true,
    microKind: 'metal'
  });
  const matIronDark = makeMat('mat_pot_iron_dark', 'metal_hardware', {
    color: pal.ironDark,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBark = makeMat('mat_firewood_bark', 'wood_natural', {
    color: pal.bark,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.01
  });
  const matStew = makeMat('mat_siege_stew', 'primary_surface', {
    color: pal.stew,
    roughness: 0.16,
    metalness: 0.06,
    emissive: pal.stew,
    emissiveIntensity: nightMode ? 0.18 : 0.04,
    dayEmissive: pal.stew,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.stew,
    nightEmissiveIntensity: 0.18
  });
  const matVegA = makeMat('mat_stew_veg_a', 'organic_skin', {
    color: pal.vegA,
    roughness: 0.46,
    metalness: 0.02
  });
  const matVegB = makeMat('mat_stew_veg_b', 'cloth_accent', {
    color: pal.vegB,
    roughness: 0.54,
    metalness: 0.02
  });
  const matBone = makeMat('mat_stew_bone', 'secondary_trim', {
    color: '#F2E7D3',
    roughness: 0.42,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.22,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_siege;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_iron_dark) matByName.mat_pot_iron_dark.color.set(p.ironDark);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_firewood_bark) matByName.mat_firewood_bark.color.set(p.bark);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_siege_stew) {
      matByName.mat_siege_stew.color.set(p.stew);
      setDayEmissive(matByName.mat_siege_stew, p.stew, 0.04);
      setNightEmissive(matByName.mat_siege_stew, p.stew, 0.18);
    }
    if (matByName.mat_stew_veg_a) matByName.mat_stew_veg_a.color.set(p.vegA);
    if (matByName.mat_stew_veg_b) matByName.mat_stew_veg_b.color.set(p.vegB);
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hearth_ember, eHex, 0.38);
      setNightEmissive(matByName.mat_hearth_ember, eHex, 1.65);
    }
  });

  // 1. Hearth Ash Bed & Stone Firepit Ring
  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.rFireRing * 0.94, 0],
    [L.rFireRing * 0.90, 0.028 * S],
    [L.rFireRing * 0.62, L.hearthBedY],
    [0, L.hearthBedY + 0.014 * S]
  ], lodSeg(20, 12));
  const ashBed = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  animGroup.add(ashBed);
  ashGeo.dispose();

  const stoneCount = 10;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + 0.18;
    const rStone = (0.105 + rand() * 0.025) * S;
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
      wSeg: 8,
      hSeg: 6,
      amp: 0.14,
      freq: 2.4,
      scaleX: 1.22,
      scaleY: 0.72,
      scaleZ: 1.02,
      seed: 21 + i * 7
    })));
    const stone = makeMesh(`hearth_stone_${i + 1}`, sGeo, matStone);
    const ringR = L.rFireRing * (0.95 + (rand() - 0.5) * 0.05);
    stone.position.set(Math.cos(ang) * ringR, rStone * 0.56, Math.sin(ang) * ringR);
    stone.rotation.set((rand() - 0.5) * 0.12, -ang + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.12);
    animGroup.add(stone);
    sGeo.dispose();
  }

  // Charred Firewood Logs & Glowing Embers
  const logLen = L.rBelly * 1.15;
  const rLog = 0.044 * S;
  const logGeo = makeLatheProfile([
    [0, -logLen * 0.5],
    [rLog * 0.88, -logLen * 0.48],
    [rLog, -logLen * 0.18],
    [rLog * 0.94, logLen * 0.18],
    [rLog * 0.80, logLen * 0.48],
    [0, logLen * 0.5]
  ], lodSeg(10, 6));
  const logAngles = [0.35, 1.45, 2.55, 4.05, 5.25];
  for (let i = 0; i < logAngles.length; i++) {
    const a = logAngles[i];
    const log = makeMesh(`hearth_log_${i + 1}`, logGeo, matBark);
    const radialOff = L.rBelly * 0.48;
    log.position.set(Math.cos(a) * radialOff, L.hearthBedY + rLog * 0.82 + (i % 2) * 0.018 * S, Math.sin(a) * radialOff);
    log.rotation.order = 'YXZ';
    log.rotation.y = -a + Math.PI * 0.5;
    log.rotation.z = Math.PI * 0.5 - 0.16;
    animGroup.add(log);
  }
  logGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const emberCoords = [
    [0.0, 0.015, 0.0, 1.35],
    [-0.12, 0.008, 0.09, 1.0],
    [0.13, 0.008, 0.06, 0.95],
    [-0.08, 0.010, -0.11, 1.05],
    [0.10, 0.006, -0.09, 0.90],
    [0.02, 0.022, 0.14, 0.82]
  ];
  for (let i = 0; i < emberCoords.length; i++) {
    const [ex, ey, ez, esc] = emberCoords[i];
    const ember = makeMesh(`hearth_ember_${i + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex * S, L.hearthBedY + ey * S + 0.022 * S, ez * S);
    ember.scale.set(esc, esc * 0.65, esc);
    ember.rotation.set(0.3 * i, 0.8 * i, 0.2 * i);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 2. Hollow Cast-Iron Siege Cauldron Body
  const rInRim = L.rRim - L.wallT;
  const rInBelly = L.rBelly * 0.92 - L.wallT;
  const cauldronGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.44, 0.008 * S],
    [L.rBelly * 0.78, L.potH * 0.12],
    [L.rBelly * 0.98, L.potH * 0.34],
    [L.rBelly, L.potH * 0.54],
    [L.rBelly * 0.94, L.potH * 0.74],
    [L.rRim * 0.93, L.potH * 0.88],
    [L.rRim * 1.05, L.potH * 0.94],
    [L.rRim * 1.07, L.potH * 0.99],
    [L.rRim * 1.00, L.potH],
    [rInRim, L.potH],
    [rInRim, L.potH * 0.91],
    [rInBelly, L.potH * 0.66],
    [rInBelly * 0.96, L.potH * 0.36],
    [rInBelly * 0.60, L.potH * 0.15],
    [0, L.potH * 0.11]
  ], lodSeg(26, 16));
  const cauldronMesh = markNamedPart(makeMesh('cauldron_body', cauldronGeo, matIron));
  cauldronMesh.position.set(0, L.potBotY, 0);
  animGroup.add(cauldronMesh);
  cauldronGeo.dispose();

  // Three Sturdy Forged Iron Cauldron Legs (Grounded to y = 0)
  const legAngles = [Math.PI * 0.18, Math.PI * 0.82, Math.PI * 1.5];
  for (let i = 0; i < legAngles.length; i++) {
    const a = legAngles[i];
    const pTop = [Math.cos(a) * (L.rBelly * 0.62), L.potBotY + L.potH * 0.14, Math.sin(a) * (L.rBelly * 0.62)];
    const pBot = [Math.cos(a) * (L.rBelly * 0.84), 0.022 * S, Math.sin(a) * (L.rBelly * 0.84)];
    makeStrutBetween(`cauldron_leg_${i + 1}`, pTop, pBot, [0.038 * S, 0.028 * S], matIronDark, {
      embedA: 0.022 * S,
      embedB: 0.012 * S,
      radialSeg: 8,
      parent: animGroup
    });
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, L.smoothness));
    const footPad = makeMesh(`cauldron_foot_${i + 1}`, footPadGeo, matIronDark);
    footPad.position.set(pBot[0], 0.014 * S, pBot[2]);
    footPad.rotation.y = -a;
    animGroup.add(footPad);
    footPadGeo.dispose();
  }

  // Wrought-Iron Belly Bands & Chunky 1.5x Rivets
  const upperBandY = L.potBotY + L.potH * 0.72;
  const lowerBandY = L.potBotY + L.potH * 0.42;
  const upperBandGeo = new THREE.TorusGeometry(L.rBelly * 0.955, 0.018 * S, 8, lodSeg(26, 16));
  const upperBand = markNamedPart(makeMesh('cauldron_band_upper', upperBandGeo, matIronDark));
  upperBand.rotation.x = Math.PI * 0.5;
  upperBand.position.set(0, upperBandY, 0);
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  const lowerBandGeo = new THREE.TorusGeometry(L.rBelly * 0.995, 0.016 * S, 8, lodSeg(26, 16));
  const lowerBand = makeMesh('cauldron_band_lower', lowerBandGeo, matIronDark);
  lowerBand.rotation.x = Math.PI * 0.5;
  lowerBand.position.set(0, lowerBandY, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rRiv = L.rBelly * 0.968;
    const rv = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(a) * rRiv, upperBandY, Math.sin(a) * rRiv);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Front Forged Siege Crest Plate + 256px Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.068 * S], [0.085 * S, 0.068 * S], [0.072 * S, -0.048 * S], [0, -0.092 * S], [-0.072 * S, -0.048 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crestPlate = markNamedPart(makeMesh('cauldron_front_crest_plate', plaqueGeo, matBrass));
  crestPlate.position.set(0, L.potBotY + L.potH * 0.58, L.rBelly + 0.004 * S);
  animGroup.add(crestPlate);
  plaqueGeo.dispose();

  const matSiegeDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.45, w * 0.5, h * 0.66);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.45, w * 0.5, h * 0.18);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2E7D3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MESS IV', w * 0.5, h * 0.80, w - 44);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('cauldron_crest_decal', crestPlate, matSiegeDecal, [0.125 * S, 0.125 * S], {
    face: '+z',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Forged Ear-Lugs & Carry Rings
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.056 * S, 0.012 * S, 1, L.smoothness));
  const ringGeo = new THREE.TorusGeometry(0.054 * S, 0.013 * S, 8, 16);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lug = markNamedPart(makeMesh(`cauldron_lug_${side}`, lugGeo, matIronDark));
    lug.position.set(sx * (L.rRim + 0.018 * S), L.rimY - 0.045 * S, 0);
    animGroup.add(lug);

    const ring = makeMesh(`cauldron_ring_${side}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.rRim + 0.058 * S), L.rimY - 0.058 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 3. Simmering Siege Stew Interior
  const stewY = L.potBotY + L.potH * 0.78;
  const rStew = L.rRim - L.wallT - 0.006 * S;
  const stewGeo = makeLatheProfile([
    [0, -0.025 * S],
    [rStew, -0.025 * S],
    [rStew, 0.0],
    [rStew * 0.65, 0.008 * S],
    [0, 0.012 * S]
  ], lodSeg(22, 14));
  const stewMesh = markNamedPart(makeMesh('cauldron_stew_surface', stewGeo, matStew, false));
  stewMesh.position.set(0, stewY, 0);
  animGroup.add(stewMesh);
  stewGeo.dispose();

  const vegPositions = [
    [-0.12, 0.08, matVegA, 0.042],
    [0.11, -0.07, matVegA, 0.038],
    [0.05, 0.13, matVegB, 0.034],
    [-0.09, -0.11, matVegB, 0.036],
    [0.0, 0.02, matVegA, 0.046]
  ];
  for (let i = 0; i < vegPositions.length; i++) {
    const [vx, vz, vMat, vRad] = vegPositions[i];
    const vGeo = makeSmoothBlob(vRad * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.95, seed: 50 + i });
    const chunk = makeMesh(`stew_chunk_${i + 1}`, vGeo, vMat, false);
    chunk.position.set(vx * S, stewY + 0.010 * S, vz * S);
    chunk.rotation.y = i * 1.1;
    animGroup.add(chunk);
    vGeo.dispose();
  }

  // Soup Bone Sticking Slightly Out of Broth
  const boneShaft = makeStrutBetween('stew_bone_shaft', [-0.04 * S, stewY - 0.01 * S, -0.02 * S], [0.10 * S, stewY + 0.048 * S, 0.06 * S], [0.016 * S, 0.014 * S], matBone, {
    radialSeg: 8,
    shadow: false,
    parent: animGroup
  });
  const knobGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const [ki, kx, kz] of [[1, 0.105, 0.072], [2, 0.112, 0.048]]) {
    const kb = makeMesh(`stew_bone_knob_${ki}`, knobGeo, matBone, false);
    kb.position.set(kx * S, stewY + 0.052 * S, kz * S);
    animGroup.add(kb);
  }
  knobGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (const [bi, bx, bz, bsc] of [[1, -0.14, -0.03, 1.0], [2, 0.14, 0.09, 0.78], [3, -0.02, 0.16, 0.85]]) {
    const bub = makeMesh(`stew_bubble_${bi}`, bubbleGeo, matStew, false);
    bub.position.set(bx * S, stewY + 0.008 * S, bz * S);
    bub.scale.set(bsc, bsc * 0.65, bsc);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 4. Hinged Domed Cast-Iron Lid (Zeroed Rest Pose at Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, L.smoothness));
  const hingeKnuckle = markNamedPart(makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matBrass));
  hingeKnuckle.position.set(0, 0.008 * S, 0.0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.024 * S],
    [L.rLid * 0.74, 0.016 * S],
    [L.rLid * 0.88, -0.012 * S],
    [L.rLid * 0.94, -0.012 * S],
    [L.rLid * 1.02, 0.006 * S],
    [L.rLid * 1.03, 0.026 * S],
    [L.rLid * 0.88, 0.048 * S],
    [L.rLid * 0.56, L.lidDomeH * 0.82],
    [L.rLid * 0.24, L.lidDomeH * 0.98],
    [0, L.lidDomeH]
  ], lodSeg(24, 14));
  const lidMesh = markNamedPart(makeMesh('cauldron_lid', lidGeo, matIron));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Crossed Iron Straps
  const strapPtsZ = [];
  const strapPtsX = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const u = (t - 0.5) * 2;
    const r = u * L.rLid * 0.94;
    const yArch = 0.024 * S + (1 - u * u) * (L.lidDomeH - 0.018 * S) + 0.008 * S;
    strapPtsZ.push([0, yArch, L.rRim + r]);
    strapPtsX.push([r, yArch + 0.004 * S, L.rRim]);
  }
  const strapZGeo = makeTaperedTube(strapPtsZ, 0.016 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const strapZ = makeMesh('lid_strap_fb', strapZGeo, matIronDark);
  lidOffset.add(strapZ);
  strapZGeo.dispose();

  const strapXGeo = makeTaperedTube(strapPtsX, 0.016 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const strapX = makeMesh('lid_strap_lr', strapXGeo, matIronDark);
  lidOffset.add(strapX);
  strapXGeo.dispose();

  // Lid Top Arched Bail Handle & Front Brass Latch Affordance
  const handlePts = [
    [-0.085 * S, L.lidDomeH - 0.008 * S, L.rRim],
    [-0.072 * S, L.lidDomeH + 0.058 * S, L.rRim],
    [0, L.lidDomeH + 0.078 * S, L.rRim],
    [0.072 * S, L.lidDomeH + 0.058 * S, L.rRim],
    [0.085 * S, L.lidDomeH - 0.008 * S, L.rRim]
  ];
  const lidHandleGeo = makeTaperedTube(handlePts, 0.015 * S, 12, 8);
  const lidHandle = markNamedPart(makeMesh('lid_top_handle', lidHandleGeo, matBrass));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.036 * S, 0.042 * S, 0.009 * S, 1, L.smoothness));
  const latch = markNamedPart(makeMesh('lid_front_latch', latchGeo, matBrass));
  latch.position.set(0, 0.012 * S, L.rRim + L.rLid + 0.014 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 5. Optional Siege Timber-and-Iron Suspension Gantry Frame
  if (hasTripodFrame) {
    const rPole = 0.042 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.135 * S, 0.125 * S, 0.016 * S, 1, L.smoothness));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const apex = [sx * L.frameHalfX, L.frameTopY, 0];
      const footF = [sx * (L.frameHalfX + 0.10 * S), 0.015 * S, L.frameSplayZ];
      const footB = [sx * (L.frameHalfX + 0.10 * S), 0.015 * S, -L.frameSplayZ];

      makeStrutBetween(`gantry_post_${side}_f`, footF, apex, [rPole * 1.12, rPole * 0.90], matWood, {
        embedA: 0.015 * S,
        embedB: 0.04 * S,
        radialSeg: 8,
        parent: animGroup
      });
      makeStrutBetween(`gantry_post_${side}_b`, footB, apex, [rPole * 1.12, rPole * 0.90], matWood, {
        embedA: 0.015 * S,
        embedB: 0.04 * S,
        radialSeg: 8,
        parent: animGroup
      });

      // Mid-height cross-brace linking front & rear A-frame legs
      const braceY = L.frameTopY * 0.42;
      const braceX = sx * (L.frameHalfX + 0.058 * S);
      const braceZ = L.frameSplayZ * 0.58;
      makeStrutBetween(`gantry_brace_${side}`, [braceX, braceY, -braceZ], [braceX, braceY, braceZ], 0.028 * S, matWood, {
        embed: 0.025 * S,
        radialSeg: 8,
        parent: animGroup
      });

      const collar = markNamedPart(makeMesh(`gantry_collar_${side}`, collarGeo, matIronDark));
      collar.position.set(apex[0], apex[1], apex[2]);
      animGroup.add(collar);
    }
    collarGeo.dispose();

    // Overhead Forged Iron Crossbar (Clears Lid Full-Arc Sweep)
    const barHalfX = L.frameHalfX + 0.15 * S;
    makeStrutBetween('gantry_crossbar', [-barHalfX, L.frameTopY, 0], [barHalfX, L.frameTopY, 0], 0.032 * S, matIron, {
      radialSeg: 10,
      parent: animGroup
    });

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const fin = makeMesh(`gantry_finial_${side}`, finialGeo, matBrass);
      fin.position.set(sx * (barHalfX + 0.022 * S), L.frameTopY, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();

    // Twin Vertical Forged Suspension Chains (Outside Lid Swing Width)
    const chainTopY = L.frameTopY - 0.025 * S;
    const chainBotY = L.rimY - 0.030 * S;
    const chainSpan = chainTopY - chainBotY;
    const linkCount = Math.max(5, Math.round(chainSpan / (0.072 * S)));
    const linkStep = chainSpan / linkCount;
    const linkGeo = new THREE.TorusGeometry(0.026 * S, 0.0085 * S, 6, 12);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cx = sx * L.chainX;
      const hookCollar = makeMesh(`chain_collar_${side}`, new THREE.TorusGeometry(0.040 * S, 0.011 * S, 6, 12), matBrass);
      hookCollar.rotation.y = Math.PI * 0.5;
      hookCollar.position.set(cx, L.frameTopY, 0);
      animGroup.add(hookCollar);

      for (let k = 0; k < linkCount; k++) {
        const ly = chainTopY - (k + 0.5) * linkStep;
        const link = makeMesh(`chain_link_${side}_${k + 1}`, linkGeo, matIronDark);
        link.position.set(cx, ly, 0);
        link.scale.set(0.75, 1.32, 0.75);
        link.rotation.y = (k % 2) * (Math.PI * 0.5);
        animGroup.add(link);
      }
    }
    linkGeo.dispose();

    // Hero Asymmetry: Hanging Siege Ladle on Right Crossbar End
    const ladleX = -(L.frameHalfX - 0.14 * S);
    const ladleTopY = L.frameTopY - 0.02 * S;
    const ladleBotY = ladleTopY - 0.44 * S;
    makeStrutBetween('hanging_ladle_handle', [ladleX, ladleTopY, 0.02 * S], [ladleX - 0.02 * S, ladleBotY, 0.04 * S], [0.014 * S, 0.016 * S], matWood, {
      radialSeg: 8,
      parent: animGroup
    });
    const ladleBowlGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0.012 * S],
      [0.068 * S, 0.048 * S],
      [0.056 * S, 0.048 * S],
      [0.044 * S, 0.016 * S],
      [0, 0.010 * S]
    ], 12);
    const ladleBowl = markNamedPart(makeMesh('hanging_ladle_bowl', ladleBowlGeo, matIron));
    ladleBowl.position.set(ladleX - 0.02 * S, ladleBotY - 0.036 * S, 0.04 * S);
    ladleBowl.rotation.x = 0.25;
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, stewY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.082 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hearthBedY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_cooking_pot',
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