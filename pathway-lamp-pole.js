// Asset: pathway_lamp_pole | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized cast-iron pathway lamp pole with 1 or 2 cantilevered lanterns, recessed service panel, and optional hanging walkway sign.

export const meta = {
  id: 'pathway_lamp_pole',
  name: 'Pathway Lamp Pole',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'streetlamp', 'pathway', 'park', 'lighting', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary lantern core anchor for firefly, moth, or warm glow VFX',
    slot_2: 'Secondary lantern core anchor on twin-arm boulevard configuration',
    top_stack: 'Crown finial tip anchor for small perched props or seasonal toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'verdigris_bronze', 'heritage_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.40,
      max: 4.00,
      step: 0.10
    },
    lanternCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasPlanterSign: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Classic Park Lamp',
      values: { colorway: 'cast_iron', accentColor: '', poleHeight: 3.10, lanternCount: 1, hasPlanterSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Garden Path Lamp',
      values: { colorway: 'heritage_cream', accentColor: '', poleHeight: 2.40, lanternCount: 1, hasPlanterSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Twin Boulevard Lamp',
      values: { colorway: 'verdigris_bronze', accentColor: '', poleHeight: 3.90, lanternCount: 2, hasPlanterSign: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Dusk Promenade Lamp',
      values: { colorway: 'cast_iron', accentColor: '#FF9E2C', poleHeight: 3.30, lanternCount: 2, hasPlanterSign: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcade Lantern Post',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', poleHeight: 2.80, lanternCount: 1, hasPlanterSign: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'garden_bollard_light',
    'park_wooden_bench',
    'wrought_iron_wall_lantern',
    'pathway_directional_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'verdigris_bronze', 'heritage_cream'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.40, 4.00, 3.10);
  const lanternCount = clampInt(options.lanternCount, 1, 2, 1);
  const hasPlanterSign = options.hasPlanterSign !== undefined ? Boolean(options.hasPlanterSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, lanternCount, hasPlanterSign, nightMode, scale: scaleVal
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
    cast_iron:        { pole: '#333B46', iron: '#262C35', trim: '#D4A24C', stone: '#7C848F', glass: '#D8EEF8', glow: '#FFAD42', signBg: '#273545' },
    verdigris_bronze: { pole: '#3B5C54', iron: '#2A403B', trim: '#C89B4B', stone: '#868A84', glass: '#D4F2EC', glow: '#FFB85C', signBg: '#233D36' },
    heritage_cream:   { pole: '#DED7C8', iron: '#4B4843', trim: '#C99640', stone: '#8E887E', glass: '#FFF4DF', glow: '#FF9E2C', signBg: '#3D342B' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = poleHeight * S;
  const plinthH = 0.14 * S;
  const rPlinthBot = 0.28 * S;
  const rPlinthTop = 0.24 * S;
  const pedestalH = 0.68 * S;
  const pedestalTopY = plinthH + pedestalH;
  const shaftBotY = pedestalTopY - 0.02 * S;
  const poleTopY = totalH - 0.24 * S;
  const finialTopY = poleTopY + 0.24 * S;
  const rShaftBot = 0.068 * S;
  const rShaftTop = 0.044 * S;
  const midCollarY = pedestalTopY + (poleTopY - pedestalTopY) * 0.44;
  const neckCollarY = poleTopY - 0.16 * S;
  const armBaseY = poleTopY - 0.10 * S;
  const armReach = (lanternCount === 2 ? 0.56 : 0.48) * S;
  const armArchY = poleTopY + 0.14 * S;
  const armTipY = poleTopY + 0.02 * S;
  const lanternH = 0.44 * S;
  const rLanternTop = 0.155 * S;
  const rLanternBot = 0.095 * S;
  const rBulb = 0.044 * S;
  const signArmY = pedestalTopY + (poleTopY - pedestalTopY) * 0.56;
  const signReach = 0.46 * S;
  const signW = 0.38 * S;
  const signH = 0.20 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop, pedestalH, pedestalTopY,
    shaftBotY, poleTopY, finialTopY, rShaftBot, rShaftTop, midCollarY,
    neckCollarY, armBaseY, armReach, armArchY, armTipY, lanternH,
    rLanternTop, rLanternBot, rBulb, signArmY, signReach, signW, signH,
    lanternCount, hasPlanterSign
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPole = makeMat('mat_lamp_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.82,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.78
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_pole) matByName.mat_lamp_pole.color.set(p.pole);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.trim);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.65);
    }
  });

  // 1. Octagonal Stone Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.52],
    [L.rPlinthTop, L.plinthH * 0.86],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rPlinthTop * 0.78), L.plinthH + 0.004 * S, Math.sin(ang) * (L.rPlinthTop * 0.78));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron Pedestal Base, Access Door & Rear Conduit Box
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [0.195 * S, L.plinthH - 0.012 * S],
    [0.205 * S, L.plinthH + 0.032 * S],
    [0.165 * S, L.plinthH + 0.085 * S],
    [0.140 * S, L.plinthH + 0.14 * S],
    [0.118 * S, L.plinthH + 0.42 * S],
    [0.128 * S, L.plinthH + 0.48 * S],
    [0.095 * S, L.plinthH + 0.56 * S],
    [0.082 * S, L.pedestalTopY - 0.03 * S],
    [0.092 * S, L.pedestalTopY],
    [0, L.pedestalTopY]
  ], 12));
  const pedestalMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matPole));
  animGroup.add(pedestalMesh);
  pedGeo.dispose();

  const doorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.115 * S, 0.22 * S, 0.036 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }
  ));
  const accessDoor = markNamedPart(makeMesh('lamp_access_door', doorGeo, matIron));
  accessDoor.position.set(0, L.plinthH + 0.27 * S, 0.122 * S);
  animGroup.add(accessDoor);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const doorLatch = makeMesh('lamp_door_latch', latchGeo, matBrass);
  doorLatch.position.set(0.032 * S, L.plinthH + 0.27 * S, 0.144 * S);
  animGroup.add(doorLatch);
  latchGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332615';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.52, w - 32);
  }, { width: 128, height: 64, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('lamp_heritage_plaque', accessDoor, matPlaqueDecal, [0.072 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.055 * S, 0.012 * S, 2, 2.5));
  const conduitBox = markNamedPart(makeMesh('lamp_rear_conduit_box', conduitGeo, matIron));
  conduitBox.position.set(0, L.plinthH + 0.24 * S, -0.118 * S);
  animGroup.add(conduitBox);
  conduitGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.009 * S, 6, 6);
  for (const sy of [-0.045 * S, 0.045 * S]) {
    const scr = makeMesh(`lamp_conduit_screw_${sy > 0 ? 'top' : 'bot'}`, screwGeo, matBrass);
    scr.position.set(0, L.plinthH + 0.24 * S + sy, -0.147 * S);
    animGroup.add(scr);
  }
  screwGeo.dispose();

  // 3. Tapered Shaft, Decorative Brass Collars & Crown Finial
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBot, L.shaftBotY],
    [L.rShaftBot * 0.84, L.midCollarY],
    [L.rShaftTop * 1.05, L.neckCollarY],
    [L.rShaftTop, L.poleTopY],
    [0, L.poleTopY]
  ], 12);
  const shaftMesh = markNamedPart(makeMesh('lamp_pole_shaft', shaftGeo, matPole));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.midCollarY - 0.045 * S],
    [L.rShaftBot * 0.96, L.midCollarY - 0.045 * S],
    [L.rShaftBot * 1.24, L.midCollarY - 0.018 * S],
    [L.rShaftBot * 1.28, L.midCollarY],
    [L.rShaftBot * 1.24, L.midCollarY + 0.018 * S],
    [L.rShaftBot * 0.96, L.midCollarY + 0.045 * S],
    [0, L.midCollarY + 0.045 * S]
  ], 12));
  const midCollar = markNamedPart(makeMesh('lamp_mid_collar', midCollarGeo, matBrass));
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.neckCollarY - 0.035 * S],
    [L.rShaftTop * 1.20, L.neckCollarY - 0.035 * S],
    [L.rShaftTop * 1.58, L.neckCollarY],
    [L.rShaftTop * 1.72, L.neckCollarY + 0.045 * S],
    [L.rShaftTop * 1.32, L.neckCollarY + 0.08 * S],
    [0, L.neckCollarY + 0.08 * S]
  ], 12));
  const neckCollar = markNamedPart(makeMesh('lamp_neck_collar', neckCollarGeo, matBrass));
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleTopY - 0.018 * S],
    [L.rShaftTop * 1.38, L.poleTopY - 0.018 * S],
    [L.rShaftTop * 1.55, L.poleTopY + 0.025 * S],
    [L.rShaftTop * 0.85, L.poleTopY + 0.065 * S],
    [L.rShaftTop * 1.15, L.poleTopY + 0.115 * S],
    [L.rShaftTop * 0.55, L.poleTopY + 0.185 * S],
    [0.008 * S, L.finialTopY],
    [0, L.finialTopY]
  ], 12));
  const finialMesh = markNamedPart(makeMesh('lamp_crown_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 4. Cantilevered Arm(s) & Lantern Head Assembly
  const lanternConfigs = L.lanternCount === 2
    ? [{ tag: 'l', dx: 1, dz: 0 }, { tag: 'r', dx: -1, dz: 0 }]
    : [{ tag: 'f', dx: 0, dz: 1 }];

  const lanternMeshes = [];

  for (let idx = 0; idx < lanternConfigs.length; idx++) {
    const cfg = lanternConfigs[idx];
    const tipX = cfg.dx * L.armReach;
    const tipZ = cfg.dz * L.armReach;

    // Sweeping gooseneck arm
    const armPts = [
      [0, L.armBaseY, 0],
      [cfg.dx * L.armReach * 0.34, L.armArchY + 0.03 * S, cfg.dz * L.armReach * 0.34],
      [cfg.dx * L.armReach * 0.74, L.armArchY + 0.04 * S, cfg.dz * L.armReach * 0.74],
      [tipX, L.armTipY + 0.055 * S, tipZ],
      [tipX, L.armTipY - 0.015 * S, tipZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.026 * S, 0.024 * S, 0.021 * S, 0.019 * S, 0.018 * S], 14, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`lamp_arm_${cfg.tag}`, armGeo, matPole));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Decorative lower S-scroll brace
    const scrollPts = [
      [cfg.dx * L.rShaftTop * 0.6, L.armBaseY - 0.24 * S, cfg.dz * L.rShaftTop * 0.6],
      [cfg.dx * L.armReach * 0.24, L.armBaseY - 0.14 * S, cfg.dz * L.armReach * 0.24],
      [cfg.dx * L.armReach * 0.44, L.armBaseY - 0.01 * S, cfg.dz * L.armReach * 0.44],
      [cfg.dx * L.armReach * 0.62, L.armArchY - 0.02 * S, cfg.dz * L.armReach * 0.62]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.014 * S, 0.012 * S, 0.012 * S, 0.013 * S], 12, 6, { capEnds: true });
    const scrollMesh = makeMesh(`lamp_scroll_brace_${cfg.tag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    // Lantern vertical anchor coordinates
    const hoodTopY = L.armTipY - 0.01 * S;
    const hoodRimY = hoodTopY - 0.11 * S;
    const glassTopY = hoodRimY + 0.008 * S;
    const glassBotY = hoodRimY - 0.23 * S;
    const cupBotY = glassBotY - 0.075 * S;
    const bulbCenterY = (glassTopY + glassBotY) * 0.52;

    // Suspension loop collar
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, hoodTopY - 0.01 * S],
      [0.032 * S, hoodTopY - 0.01 * S],
      [0.024 * S, hoodTopY + 0.022 * S],
      [0.034 * S, hoodTopY + 0.042 * S],
      [0, hoodTopY + 0.042 * S]
    ], 10));
    const stemMesh = makeMesh(`lantern_stem_${cfg.tag}`, stemGeo, matBrass);
    stemMesh.position.set(tipX, 0, tipZ);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    // Flared hexagonal pagoda hood
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, hoodRimY],
      [L.rLanternTop * 1.18, hoodRimY],
      [L.rLanternTop * 1.24, hoodRimY + 0.018 * S],
      [L.rLanternTop * 0.72, hoodRimY + 0.068 * S],
      [0.042 * S, hoodTopY - 0.012 * S],
      [0.032 * S, hoodTopY],
      [0, hoodTopY]
    ], 6));
    const hoodMesh = markNamedPart(makeMesh(`lantern_hood_${cfg.tag}`, hoodGeo, matPole));
    hoodMesh.position.set(tipX, 0, tipZ);
    animGroup.add(hoodMesh);
    lanternMeshes.push(hoodMesh);
    hoodGeo.dispose();

    // Brass hood trim ring
    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, hoodRimY - 0.008 * S],
      [L.rLanternTop * 1.04, hoodRimY - 0.008 * S],
      [L.rLanternTop * 1.10, hoodRimY + 0.004 * S],
      [L.rLanternTop * 1.04, hoodRimY + 0.012 * S],
      [0, hoodRimY + 0.012 * S]
    ], 6));
    const trimRing = makeMesh(`lantern_rim_trim_${cfg.tag}`, trimRingGeo, matBrass);
    trimRing.position.set(tipX, 0, tipZ);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    // Closed beveled lantern glass cage
    const glassGeo = makeLatheProfile([
      [0, glassBotY],
      [L.rLanternBot * 0.90, glassBotY],
      [L.rLanternTop * 0.90, glassTopY],
      [0, glassTopY]
    ], 6);
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${cfg.tag}`, glassGeo, matGlass, false));
    glassMesh.position.set(tipX, 0, tipZ);
    animGroup.add(glassMesh);
    lanternMeshes.push(glassMesh);
    glassGeo.dispose();

    // 6 exterior corner ribs strictly proud of glass cage (zero Z-fighting)
    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx * Math.PI) / 3;
      const pTop = [
        tipX + Math.cos(ang) * (L.rLanternTop * 0.99),
        hoodRimY + 0.004 * S,
        tipZ + Math.sin(ang) * (L.rLanternTop * 0.99)
      ];
      const pBot = [
        tipX + Math.cos(ang) * (L.rLanternBot * 0.99),
        glassBotY - 0.006 * S,
        tipZ + Math.sin(ang) * (L.rLanternBot * 0.99)
      ];
      const rib = makeStrutBetween(`lantern_rib_${cfg.tag}_${rIdx + 1}`, pTop, pBot, 0.008 * S, matIron, {
        embed: 0.008 * S, radialSeg: 6, parent: animGroup
      });
      if (rib) lanternMeshes.push(rib);
    }

    // Bottom catch cup & teardrop finial
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cupBotY],
      [0.014 * S, cupBotY + 0.018 * S],
      [0.036 * S, cupBotY + 0.042 * S],
      [L.rLanternBot * 1.06, glassBotY - 0.004 * S],
      [L.rLanternBot * 1.02, glassBotY + 0.010 * S],
      [0, glassBotY + 0.010 * S]
    ], 6));
    const cupMesh = markNamedPart(makeMesh(`lantern_bottom_cup_${cfg.tag}`, cupGeo, matPole));
    cupMesh.position.set(tipX, 0, tipZ);
    animGroup.add(cupMesh);
    lanternMeshes.push(cupMesh);
    cupGeo.dispose();

    // Inner brass lamp socket & glowing filament bulb
    const bulbSockGeo = makeLatheProfile([
      [0, bulbCenterY + L.rBulb * 0.85],
      [L.rBulb * 0.52, bulbCenterY + L.rBulb * 0.85],
      [L.rBulb * 0.45, hoodRimY + 0.01 * S],
      [0, hoodRimY + 0.01 * S]
    ], 8);
    const bulbSock = makeMesh(`lantern_bulb_socket_${cfg.tag}`, bulbSockGeo, matBrass, false);
    bulbSock.position.set(tipX, 0, tipZ);
    animGroup.add(bulbSock);
    bulbSockGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, bulbCenterY - L.rBulb * 1.25],
      [L.rBulb * 0.68, bulbCenterY - L.rBulb * 0.95],
      [L.rBulb, bulbCenterY - L.rBulb * 0.15],
      [L.rBulb * 0.84, bulbCenterY + L.rBulb * 0.65],
      [L.rBulb * 0.44, bulbCenterY + L.rBulb * 1.02],
      [0, bulbCenterY + L.rBulb * 1.02]
    ], 10);
    const bulbMesh = markNamedPart(makeMesh(`lantern_bulb_${cfg.tag}`, bulbGeo, matBulb, false));
    bulbMesh.position.set(tipX, 0, tipZ);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    addSocket(`slot_${idx + 1}`, animGroup, [tipX, bulbCenterY, tipZ], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  // 5. Optional Mid-Pole Hanging Pathway Sign Bracket (Zero Collision with Lantern Arms)
  if (L.hasPlanterSign) {
    // Orient perpendicular to lantern arm(s): +X for single +Z lamp, +Z for twin +-X lamps
    const sDirX = L.lanternCount === 2 ? 0 : 1;
    const sDirZ = L.lanternCount === 2 ? 1 : 0;
    const barEndX = sDirX * L.signReach;
    const barEndZ = sDirZ * L.signReach;

    const barPts = [
      [0, L.signArmY, 0],
      [barEndX * 0.82, L.signArmY, barEndZ * 0.82],
      [barEndX, L.signArmY + 0.025 * S, barEndZ],
      [barEndX * 1.05, L.signArmY + 0.055 * S, barEndZ * 1.05]
    ];
    const barGeo = makeTaperedTube(barPts, [0.015 * S, 0.013 * S, 0.012 * S, 0.009 * S], 10, 6, { capEnds: true });
    const signBar = markNamedPart(makeMesh('lamp_sign_crossbar', barGeo, matIron));
    animGroup.add(signBar);
    barGeo.dispose();

    makeStrutBetween(
      'lamp_sign_knee_brace',
      [0, L.signArmY - 0.18 * S, 0],
      [barEndX * 0.52, L.signArmY, barEndZ * 0.52],
      0.010 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const signCenterDist = L.signReach * 0.56;
    const signCenterY = L.signArmY - 0.06 * S - L.signH * 0.5;
    const signX = sDirX * signCenterDist;
    const signZ = sDirZ * signCenterDist;

    // Twin vertical hanging rods bridging crossbar to signboard (zero floating)
    for (const [cIdx, off] of [[1, -L.signW * 0.32], [2, L.signW * 0.32]]) {
      const rx = signX + sDirX * off;
      const rz = signZ + sDirZ * off;
      makeStrutBetween(
        `lamp_sign_hanger_${cIdx}`,
        [rx, L.signArmY, rz],
        [rx, signCenterY + L.signH * 0.5, rz],
        0.006 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const boardW = sDirX !== 0 ? L.signW : 0.024 * S;
    const boardD = sDirX !== 0 ? 0.024 * S : L.signW;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, L.signH, boardD, 0.008 * S, 2, 2.4));
    const signBoard = markNamedPart(makeMesh('lamp_pathway_signboard', boardGeo, matIron));
    signBoard.position.set(signX, signCenterY, signZ);
    animGroup.add(signBoard);
    boardGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_lamp_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PARK WALK', w * 0.5, h * 0.42, w - 56);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('EAST PATH ->', w * 0.5, h * 0.72, w - 64);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });

    const faceA = sDirX !== 0 ? '+z' : '+x';
    const faceB = sDirX !== 0 ? '-z' : '-x';
    mountSurfaceDecal('lamp_sign_face_front', signBoard, matSignDecal, [L.signW * 0.88, L.signH * 0.82], {
      face: faceA,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('lamp_sign_face_back', signBoard, matSignDecal, [L.signW * 0.88, L.signH * 0.82], {
      face: faceB,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Top Socket & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedestalMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, finialMesh], {
    name: 'col_lamp_shaft',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lanternMeshes, {
    name: 'col_lamp_lanterns',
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