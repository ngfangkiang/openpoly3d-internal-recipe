// Asset: iron_boiling_cauldron | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Boiling Alchemy Cauldron & Hearth

export const meta = {
  id: 'iron_boiling_cauldron',
  name: 'Iron Boiling Cauldron',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'crafting_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cauldron', 'alchemy', 'brewing', 'cooking', 'prop', 'fantasy', 'hearth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling brew surface for alchemy ingredient drops or steam VFX',
    top_stack: 'Overhead steam or magic aura emitter point above cauldron or tripod apex',
    slot_1: 'Hearthside floor spot for potion flasks, herb bundles, or spice jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_witch',
      options: ['emerald_witch', 'hearth_stew', 'arcane_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cauldronWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.60,
      max: 1.00,
      step: 0.05
    },
    hasTripodFrame: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    brewIntensity: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Witch Cauldron',
      values: { colorway: 'emerald_witch', accentColor: '', cauldronWidth: 0.78, hasTripodFrame: true, brewIntensity: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Pot',
      values: { colorway: 'hearth_stew', accentColor: '', cauldronWidth: 0.62, hasTripodFrame: false, brewIntensity: 0.3, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcane Cauldron',
      values: { colorway: 'arcane_violet', accentColor: '', cauldronWidth: 0.98, hasTripodFrame: true, brewIntensity: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ritual Brew',
      values: { colorway: 'emerald_witch', accentColor: '#00E5FF', cauldronWidth: 0.80, hasTripodFrame: true, brewIntensity: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Tavern Stew Pot',
      values: { colorway: 'hearth_stew', accentColor: '#FF9E2C', cauldronWidth: 0.90, hasTripodFrame: false, brewIntensity: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alchemy_potion_rack',
    'stacked_firewood_bundle',
    'glowing_elixir_flask',
    'wooden_herb_mortar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_witch', 'hearth_stew', 'arcane_violet'], 'emerald_witch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cauldronWidth = clamp(options.cauldronWidth, 0.60, 1.00, 0.78);
  const hasTripodFrame = options.hasTripodFrame !== undefined ? Boolean(options.hasTripodFrame) : true;
  const brewIntensity = clamp(options.brewIntensity, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cauldronWidth, hasTripodFrame, brewIntensity, nightMode, scale: scaleVal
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
    emerald_witch: {
      iron: '#343A42',
      trim: '#C89B48',
      stone: '#737A84',
      ash: '#3A3D42',
      wood: '#7A4E2A',
      leather: '#5A3A22',
      brew: '#38D964',
      ember: '#FF7A1A'
    },
    hearth_stew: {
      iron: '#3B3E44',
      trim: '#C87544',
      stone: '#8A7E6E',
      ash: '#423E3B',
      wood: '#9C6B3F',
      leather: '#6A4428',
      brew: '#D97828',
      ember: '#FF6A14'
    },
    arcane_violet: {
      iron: '#2B303A',
      trim: '#9AA8B8',
      stone: '#5F6775',
      ash: '#30343D',
      wood: '#5A3B28',
      leather: '#453129',
      brew: '#B84DFF',
      ember: '#00D4FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_witch;
  const brewHex = resolveHex(accentColor, pal.brew);
  const emberHex = pal.ember;

  const S = scaleVal;
  const rBelly = cauldronWidth * 0.5 * S;
  const potBotY = 0.16 * S;
  const potH = 0.50 * S;
  const bellyY = potBotY + 0.24 * S;
  const neckY = potBotY + 0.43 * S;
  const rimTopY = potBotY + potH;
  const rNeck = rBelly * 0.79;
  const rRimOuter = rBelly * 0.89;
  const rRimInner = rBelly * 0.75;
  const innerFloorY = potBotY + 0.055 * S;
  const brewY = rimTopY - 0.068 * S;
  const rBrew = rRimInner * 0.99;
  const rHearth = rBelly * 1.18;
  const ashH = 0.058 * S;
  const rFoot = rBelly * 0.72;
  const rTripod = rHearth + 0.16 * S;
  const apexY = rimTopY + 0.62 * S;
  const bailTopY = rimTopY + 0.27 * S;

  const L = strictLayout({
    S, rBelly, potBotY, potH, bellyY, neckY, rimTopY,
    rNeck, rRimOuter, rRimInner, innerFloorY, brewY, rBrew,
    rHearth, ashH, rFoot, rTripod, apexY, bailTopY, hasTripodFrame
  });

  const dayBrewEmissive = 0.22 + brewIntensity * 0.24;
  const nightBrewEmissive = 1.15 + brewIntensity * 0.35;
  const dayEmberEmissive = 0.38;
  const nightEmberEmissive = 1.45;

  const matIron = makeMat('mat_cauldron_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cauldron_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0
  });
  const matWood = makeMat('mat_cauldron_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03
  });
  const matLeather = makeMat('mat_ladle_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matBrew = makeMat('mat_cauldron_brew', 'emissive_core', {
    color: brewHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: brewHex,
    emissiveIntensity: nightMode ? nightBrewEmissive : dayBrewEmissive,
    dayEmissive: brewHex,
    dayEmissiveIntensity: dayBrewEmissive,
    nightEmissive: brewHex,
    nightEmissiveIntensity: nightBrewEmissive,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.64,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? nightEmberEmissive : dayEmberEmissive,
    dayEmissive: emberHex,
    dayEmissiveIntensity: dayEmberEmissive,
    nightEmissive: emberHex,
    nightEmissiveIntensity: nightEmberEmissive
  });

  registerMaterialEffect(matBrew, {
    pulseHz: 0.85,
    pulseAmpRange: [0.85, 1.18]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_witch;
    const bHex = rHex(applied.accentColor, p.brew);
    const bi = clamp(applied.brewIntensity, 0.0, 1.0, 0.7);
    if (matByName.mat_cauldron_iron) matByName.mat_cauldron_iron.color.set(p.iron);
    if (matByName.mat_cauldron_trim) matByName.mat_cauldron_trim.color.set(p.trim);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_cauldron_wood) matByName.mat_cauldron_wood.color.set(p.wood);
    if (matByName.mat_ladle_leather) matByName.mat_ladle_leather.color.set(p.leather);
    if (matByName.mat_cauldron_brew) {
      matByName.mat_cauldron_brew.color.set(bHex);
      setDayEmissive(matByName.mat_cauldron_brew, bHex, 0.22 + bi * 0.24);
      setNightEmissive(matByName.mat_cauldron_brew, bHex, 1.15 + bi * 0.35);
    }
    if (matByName.mat_hearth_ember) {
      matByName.mat_hearth_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_hearth_ember, p.ember, 0.38);
      setNightEmissive(matByName.mat_hearth_ember, p.ember, 1.45);
    }
  });

  // 1. Hearth Ash Bed & Faceted Cobblestone Ring
  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.rHearth * 1.04, 0],
    [L.rHearth * 1.02, L.ashH * 0.55],
    [L.rHearth * 0.82, L.ashH * 0.85],
    [L.rHearth * 0.35, L.ashH],
    [0, L.ashH * 1.04]
  ], lodSeg(20, 12));
  const ashBed = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  animGroup.add(ashBed);
  ashGeo.dispose();

  const stoneCount = 10;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + 0.16;
    const sw = (0.19 + (rand() - 0.5) * 0.04) * S;
    const sh = (0.095 + (rand() - 0.5) * 0.025) * S;
    const sd = (0.14 + (rand() - 0.5) * 0.03) * S;
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sw, sh, sd, 0.022 * S, 1, 2.5)));
    const stone = makeMesh(`hearth_stone_${i + 1}`, sGeo, matStone);
    const tiltX = (rand() - 0.5) * 0.06;
    const tiltZ = (rand() - 0.5) * 0.06;
    stone.position.set(
      Math.cos(ang) * L.rHearth,
      sh * 0.5 + 0.004 * S,
      Math.sin(ang) * L.rHearth
    );
    stone.rotation.set(tiltX, -ang + Math.PI * 0.5, tiltZ);
    animGroup.add(stone);
    sGeo.dispose();
  }

  // 2. Crossed Firewood Logs & Glowing Embers Under Pot
  const logAngles = [0.35, 1.85, 3.45, 5.05];
  for (let i = 0; i < logAngles.length; i++) {
    const a = logAngles[i];
    const logLen = L.rHearth * 0.92;
    const rLog = (0.036 + (i % 2) * 0.006) * S;
    const p0 = [Math.cos(a) * logLen * 0.85, L.ashH * 0.55 + rLog * 0.55, Math.sin(a) * logLen * 0.85];
    const p1 = [Math.cos(a) * logLen * 0.20, L.ashH * 0.85 + rLog * 0.95, Math.sin(a) * logLen * 0.20];
    const p2 = [-Math.cos(a) * logLen * 0.48, L.ashH * 0.60 + rLog * 0.65, -Math.sin(a) * logLen * 0.48];
    const logGeo = makeTaperedTube([p0, p1, p2], [rLog * 1.05, rLog, rLog * 0.88], lodSeg(8, 6), lodSeg(7, 6), { capEnds: true });
    const logMesh = makeMesh(`hearth_log_${i + 1}`, logGeo, matWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberCoords = [
    [0.0, L.ashH + 0.028 * S, 0.0, 0.052],
    [0.10 * S, L.ashH + 0.022 * S, 0.08 * S, 0.038],
    [-0.11 * S, L.ashH + 0.024 * S, 0.06 * S, 0.042],
    [0.06 * S, L.ashH + 0.022 * S, -0.10 * S, 0.036],
    [-0.08 * S, L.ashH + 0.020 * S, -0.09 * S, 0.034]
  ];
  for (let i = 0; i < emberCoords.length; i++) {
    const [ex, ey, ez, er] = emberCoords[i];
    const eGeo = makeFaceted(new THREE.IcosahedronGeometry(er * S, 0));
    const ember = makeMesh(`hearth_ember_${i + 1}`, eGeo, matEmber, false);
    ember.position.set(ex, ey, ez);
    ember.scale.set(1.15, 0.72, 1.05);
    ember.rotation.set(i * 0.4, i * 0.9, i * 0.25);
    animGroup.add(ember);
    eGeo.dispose();
  }

  // 3. Watertight Hollow Cast-Iron Cauldron Pot
  const potProfile = [
    [0, L.potBotY],
    [L.rBelly * 0.45, L.potBotY + 0.015 * S],
    [L.rBelly * 0.84, L.potBotY + 0.085 * S],
    [L.rBelly * 0.99, L.bellyY - 0.04 * S],
    [L.rBelly, L.bellyY + 0.02 * S],
    [L.rBelly * 0.94, L.bellyY + 0.12 * S],
    [L.rNeck, L.neckY],
    [L.rRimOuter * 0.96, L.rimTopY - 0.032 * S],
    [L.rRimOuter, L.rimTopY - 0.012 * S],
    [L.rRimOuter * 0.96, L.rimTopY + 0.014 * S],
    [(L.rRimOuter + L.rRimInner) * 0.5, L.rimTopY + 0.020 * S],
    [L.rRimInner, L.rimTopY + 0.004 * S],
    [L.rRimInner * 0.98, L.neckY],
    [L.rBelly * 0.86, L.bellyY],
    [L.rBelly * 0.65, L.innerFloorY + 0.045 * S],
    [0, L.innerFloorY]
  ];
  const potGeo = makeLatheProfile(potProfile, lodSeg(28, 16), null, 48);
  const potMesh = markNamedPart(makeMesh('cauldron_pot_body', potGeo, matIron));
  animGroup.add(potMesh);
  potGeo.dispose();

  // 4. Forged Belly Reinforcement Band & Chunky 1.5x Rivets
  const rBandIn = L.rBelly - 0.008 * S;
  const rBandOut = L.rBelly + 0.016 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBandIn, L.bellyY - 0.036 * S],
    [rBandOut, L.bellyY - 0.030 * S],
    [rBandOut + 0.004 * S, L.bellyY],
    [rBandOut, L.bellyY + 0.030 * S],
    [rBandIn, L.bellyY + 0.036 * S],
    [rBandIn, L.bellyY - 0.036 * S]
  ], lodSeg(24, 14), null, 35));
  const bellyBand = markNamedPart(makeMesh('cauldron_belly_band', bandGeo, matTrim));
  animGroup.add(bellyBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const rivetCount = 10;
  for (let i = 0; i < rivetCount; i++) {
    const a = (i / rivetCount) * Math.PI * 2 + 0.31;
    const rivet = makeMesh(`cauldron_rivet_${i + 1}`, rivetGeo, matIron);
    rivet.position.set(
      Math.cos(a) * (rBandOut + 0.002 * S),
      L.bellyY,
      Math.sin(a) * (rBandOut + 0.002 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 5. Three Forged Iron Cauldron Legs (2 Front-Sides, 1 Rear)
  const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.034 * S, 0.082 * S, 0.012 * S, 1, 2.6));
  for (let i = 0; i < legAngles.length; i++) {
    const a = legAngles[i];
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const pTop = [ca * L.rBelly * 0.62, L.potBotY + 0.08 * S, sa * L.rBelly * 0.62];
    const pMid = [ca * L.rFoot * 1.02, L.potBotY * 0.62, sa * L.rFoot * 1.02];
    const pBot = [ca * L.rFoot, 0.018 * S, sa * L.rFoot];
    const legGeo = makeTaperedTube([pTop, pMid, pBot], [0.036 * S, 0.028 * S, 0.024 * S], lodSeg(8, 6), lodSeg(8, 6), { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`cauldron_leg_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const pad = makeMesh(`cauldron_foot_pad_${i + 1}`, padGeo, matIron);
    pad.position.set(ca * L.rFoot, 0.017 * S, sa * L.rFoot);
    pad.rotation.y = -a;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 6. Twin Forged Side Lugs & Heavy Carry Rings
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.038 * S, -0.035 * S],
    [0.038 * S, -0.035 * S],
    [0.028 * S, 0.048 * S],
    [0, 0.062 * S],
    [-0.028 * S, 0.048 * S]
  ], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const ringGeo = new THREE.TorusGeometry(0.062 * S, 0.013 * S, 8, lodSeg(16, 12));
  const lugX = L.rNeck + 0.022 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`cauldron_lug_${tag}`, lugGeo, matIron));
    lug.position.set(sx * lugX, L.neckY + 0.022 * S, 0);
    animGroup.add(lug);

    const ring = makeMesh(`cauldron_ring_${tag}`, ringGeo, matTrim);
    ring.position.set(sx * (lugX + 0.036 * S), L.neckY - 0.018 * S, 0);
    ring.rotation.set(0, Math.PI * 0.5, sx * 0.34);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 7. Front Alchemical Medallion Badge + Circular Rune Decal & Rear Maker Plate
  const rBadge = 0.088 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [rBadge, -0.012 * S],
    [rBadge * 1.04, 0],
    [rBadge * 0.94, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(18, 12), null, 38));
  const frontBadge = markNamedPart(makeMesh('cauldron_front_badge', badgeGeo, matIron));
  frontBadge.rotation.x = Math.PI * 0.5;
  frontBadge.position.set(0, L.bellyY, L.rBelly + 0.016 * S);
  animGroup.add(frontBadge);

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rearPlate = makeMesh('cauldron_rear_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0, L.bellyY, -(L.rBelly + 0.014 * S));
  animGroup.add(rearPlate);
  badgeGeo.dispose();
  rearPlateGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_cauldron_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#242932';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = brewHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.28);
    ctx2d.lineTo(cx + w * 0.24, cy + w * 0.18);
    ctx2d.lineTo(cx - w * 0.24, cy + w * 0.18);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREW', cx, cy + w * 0.04, w * 0.56);
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.22,
    dayEmissive: brewHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: brewHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('cauldron_front_rune_decal', frontBadge, matRuneDecal, [rBadge * 1.72, rBadge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Boiling Brew Surface & Bubbles (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.brewY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 1.2 }
  }));

  const brewGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rBrew, -0.025 * S],
    [L.rBrew, 0.004 * S],
    [L.rBrew * 0.72, 0.012 * S],
    [L.rBrew * 0.44, 0.004 * S],
    [L.rBrew * 0.18, 0.014 * S],
    [0, 0.008 * S]
  ], lodSeg(24, 14));
  const brewSurface = markNamedPart(makeMesh('cauldron_brew_surface', brewGeo, matBrew, false));
  corePivot.add(brewSurface);
  brewGeo.dispose();

  const surfaceBubbles = [
    [-0.12, 0.015, 0.08, 0.044],
    [0.09, 0.018, 0.11, 0.052],
    [-0.04, 0.014, -0.11, 0.038],
    [0.14, 0.012, -0.04, 0.032],
    [-0.16, 0.010, -0.05, 0.028],
    [0.01, 0.020, 0.01, 0.048],
    [-0.06, 0.011, 0.15, 0.026]
  ];
  const bubbleScale = 0.65 + brewIntensity * 0.55;
  for (let i = 0; i < surfaceBubbles.length; i++) {
    const [bx, by, bz, br] = surfaceBubbles[i];
    const rBubble = br * (L.rBrew / 0.29) * bubbleScale;
    const bGeo = makeSmoothBlob(rBubble, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, seed: 11 + i });
    const bubble = makeMesh(`brew_bubble_${i + 1}`, bGeo, matBrew, false);
    bubble.position.set(bx * (L.rBrew / 0.29), by * S, bz * (L.rBrew / 0.29));
    corePivot.add(bubble);
    bGeo.dispose();
  }

  if (brewIntensity > 0.25) {
    const risingBubbles = [
      [-0.06, 0.13, 0.04, 0.030],
      [0.07, 0.21, -0.05, 0.022]
    ];
    for (let i = 0; i < risingBubbles.length; i++) {
      const [rx, ry, rz, rr] = risingBubbles[i];
      const rPop = rr * S * bubbleScale;
      const pGeo = new THREE.SphereGeometry(rPop, 10, 8);
      const pop = makeMesh(`brew_rising_bubble_${i + 1}`, pGeo, matBrew, false);
      pop.position.set(rx * S, ry * S * (0.7 + brewIntensity * 0.4), rz * S);
      pop.userData.allowFloat = true;
      corePivot.add(pop);
      pGeo.dispose();
    }
  }

  // 9. Asymmetric Wooden Stirring Ladle (Zeroed Pivot + Offset Tilt)
  const ladlePivot = markNamedPart(mountPivotAtLocal(
    'ladle_pivot',
    animGroup,
    [L.rRimInner * 0.72, L.rimTopY + 0.008 * S, -L.rRimInner * 0.44],
    {
      role: 'stir_ladle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-20, 20] }
    }
  ));
  const ladleOffset = makeOffsetGroup(ladlePivot, 'ladle_tilt_offset', {
    rot: [0.20 + brewIntensity * 0.10, 0.42, -0.44]
  });

  const handleGeo = makeTaperedTube([
    [0, -0.26 * S, 0],
    [0.008 * S, 0.04 * S, 0],
    [0.016 * S, 0.34 * S, 0]
  ], [0.015 * S, 0.017 * S, 0.022 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
  const ladleHandle = markNamedPart(makeMesh('ladle_handle', handleGeo, matWood));
  ladleOffset.add(ladleHandle);
  handleGeo.dispose();

  const gripWrapGeo = makeLatheProfile([
    [0.016 * S, 0.18 * S],
    [0.024 * S, 0.19 * S],
    [0.025 * S, 0.28 * S],
    [0.018 * S, 0.29 * S],
    [0.016 * S, 0.18 * S]
  ], lodSeg(12, 8));
  const gripWrap = makeMesh('ladle_grip_wrap', gripWrapGeo, matLeather);
  ladleOffset.add(gripWrap);
  gripWrapGeo.dispose();

  const scoopGeo = makeLatheProfile([
    [0, -0.32 * S],
    [0.056 * S, -0.305 * S],
    [0.068 * S, -0.265 * S],
    [0.056 * S, -0.260 * S],
    [0.042 * S, -0.295 * S],
    [0, -0.302 * S]
  ], lodSeg(14, 10));
  const ladleScoop = makeMesh('ladle_scoop_bowl', scoopGeo, matWood);
  ladleOffset.add(ladleScoop);
  scoopGeo.dispose();

  // 10. Optional Forged Iron Tripod Suspension Frame, Bail Arch & Chain
  if (L.hasTripodFrame) {
    const tripodAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.088 * S, 0.010 * S, 1, 2.6));
    const apexPt = [0, L.apexY, 0];

    for (let i = 0; i < tripodAngles.length; i++) {
      const a = tripodAngles[i];
      const footPt = [Math.cos(a) * L.rTripod, 0.018 * S, Math.sin(a) * L.rTripod];
      makeStrutBetween(`tripod_leg_${i + 1}`, footPt, apexPt, [0.024 * S, 0.018 * S], matIron, {
        embedA: 0.012 * S,
        embedB: 0.022 * S,
        radialSeg: lodSeg(8, 6),
        parent: animGroup
      });

      const shoe = makeMesh(`tripod_shoe_${i + 1}`, shoeGeo, matIron);
      shoe.position.set(footPt[0], 0.017 * S, footPt[2]);
      shoe.rotation.y = -a;
      animGroup.add(shoe);
    }
    shoeGeo.dispose();

    const apexCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.apexY - 0.045 * S],
      [0.052 * S, L.apexY - 0.040 * S],
      [0.058 * S, L.apexY],
      [0.042 * S, L.apexY + 0.042 * S],
      [0, L.apexY + 0.058 * S]
    ], lodSeg(14, 10), null, 35));
    const apexCollar = markNamedPart(makeMesh('tripod_apex_collar', apexCollarGeo, matTrim));
    animGroup.add(apexCollar);
    apexCollarGeo.dispose();

    // Curved Forged Bail Arch Anchored Into Side Lugs
    const bailGeo = makeTaperedTube([
      [-lugX, L.neckY + 0.032 * S, 0],
      [-lugX * 0.86, L.rimTopY + 0.18 * S, 0],
      [0, L.bailTopY, 0],
      [lugX * 0.86, L.rimTopY + 0.18 * S, 0],
      [lugX, L.neckY + 0.032 * S, 0]
    ], [0.014 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.014 * S], lodSeg(18, 12), lodSeg(8, 6), { capEnds: true });
    const bailArch = markNamedPart(makeMesh('cauldron_bail_arch', bailGeo, matIron));
    animGroup.add(bailArch);
    bailGeo.dispose();

    // Suspension Chain Links Bridging Apex Collar to Bail Arch
    const chainSpan = (L.apexY - 0.035 * S) - L.bailTopY;
    const linkCount = Math.max(3, Math.round(chainSpan / (0.068 * S)));
    const linkGeo = new THREE.TorusGeometry(0.030 * S, 0.0085 * S, 6, 12);
    for (let i = 0; i < linkCount; i++) {
      const t = (i + 0.5) / linkCount;
      const ly = L.bailTopY + t * chainSpan;
      const link = makeMesh(`tripod_chain_link_${i + 1}`, linkGeo, matTrim);
      link.position.set(0, ly, 0);
      link.scale.set(0.76, 1.32, 0.76);
      link.rotation.y = (i % 2) * (Math.PI * 0.5);
      animGroup.add(link);
    }
    linkGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.brewY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasTripodFrame ? L.apexY + 0.05 * S : L.rimTopY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.rHearth - 0.14 * S, 0, L.rHearth * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ashBed, potMesh], {
    name: 'col_cauldron_body',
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