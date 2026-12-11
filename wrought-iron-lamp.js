// Asset: wrought_iron_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Victorian wrought-iron street & courtyard lamp with sculpted scroll arms, hexagonal lantern cages, optional hanging street plaque, and day/night gaslight glow.

export const meta = {
  id: 'wrought_iron_lamp',
  name: 'Wrought Iron Lamp',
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
  sceneTags: ['lamp', 'lantern', 'wrought_iron', 'streetlamp', 'victorian', 'lighting', 'courtyard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown finial or central lantern apex for perchable birds or ambient VFX',
    slot_1: 'Mid-shaft wrought-iron collar mount for hanging wreaths, banners, or small props',
    slot_2: 'Primary lantern mantle core for dynamic light or firefly VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_ebony',
      options: ['forged_ebony', 'verdigris_bronze', 'gilded_victorian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    lanternCount: {
      type: 'select',
      group: 'structure',
      default: 'twin_arms',
      options: ['single_arm', 'twin_arms', 'triple_crown']
    },
    hasSignBracket: {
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
      label: 'Victorian Twin Lamp',
      values: { colorway: 'forged_ebony', accentColor: '', lampHeight: 3.1, lanternCount: 'twin_arms', hasSignBracket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Lantern',
      values: { colorway: 'verdigris_bronze', accentColor: '', lampHeight: 2.4, lanternCount: 'single_arm', hasSignBracket: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Plaza Triple Lamp',
      values: { colorway: 'gilded_victorian', accentColor: '', lampHeight: 4.0, lanternCount: 'triple_crown', hasSignBracket: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Moonlit Gaslight Glow',
      values: { colorway: 'forged_ebony', accentColor: '#FF9E2C', lampHeight: 3.2, lanternCount: 'twin_arms', hasSignBracket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Verdigris Post',
      values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', lampHeight: 3.4, lanternCount: 'single_arm', hasSignBracket: true, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_iron_sconce',
    'cobblestone_planter_bollard',
    'wrought_iron_park_bench',
    'cast_iron_street_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_ebony', 'verdigris_bronze', 'gilded_victorian'], 'forged_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.4, 4.0, 3.1);
  const lanternCount = pick(options.lanternCount, ['single_arm', 'twin_arms', 'triple_crown'], 'twin_arms');
  const hasSignBracket = options.hasSignBracket !== undefined ? Boolean(options.hasSignBracket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, lanternCount, hasSignBracket, nightMode, scale: scaleVal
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
    forged_ebony:     { iron: '#353C45', brass: '#D4A24C', stone: '#767E8A', wood: '#6E4726', glass: '#CBE9F8', glow: '#FF9E2C' },
    verdigris_bronze: { iron: '#435E5A', brass: '#C89B54', stone: '#7E8684', wood: '#5C4332', glass: '#B8E8E4', glow: '#FFB84D' },
    gilded_victorian: { iron: '#2F3640', brass: '#E2B44F', stone: '#8A8479', wood: '#7D4F2D', glass: '#DDF0FA', glow: '#FFA73B' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_ebony;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const plinthH = 0.16 * S;
  const plinthR = 0.28 * S;
  const pedestalH = 0.56 * S;
  const pedestalTopY = plinthH + pedestalH;
  const postTopY = totalH - 0.52 * S;
  const rShaftBot = 0.068 * S;
  const rShaftMid = 0.052 * S;
  const rShaftTop = 0.042 * S;
  const armSpan = 0.44 * S;
  const armLift = 0.24 * S;
  const lanternH = 0.40 * S;
  const rLanternBot = 0.088 * S;
  const rLanternTop = 0.132 * S;
  const signY = pedestalTopY + (postTopY - pedestalTopY) * 0.58;
  const ladderBarY = postTopY - 0.20 * S;
  const crownCenterY = postTopY + 0.06 * S;
  const topSocketY = lanternCount === 'triple_crown' ? postTopY + 0.58 * S : postTopY + 0.30 * S;
  const primaryCoreX = lanternCount === 'twin_arms' ? armSpan : 0;
  const primaryCoreY = lanternCount === 'triple_crown'
    ? postTopY + 0.24 * S
    : postTopY + armLift - 0.27 * S;
  const primaryCoreZ = lanternCount === 'single_arm' ? armSpan : 0;

  const L = strictLayout({
    S, totalH, plinthH, plinthR, pedestalH, pedestalTopY, postTopY,
    rShaftBot, rShaftMid, rShaftTop, armSpan, armLift,
    lanternH, rLanternBot, rLanternTop, signY, ladderBarY,
    crownCenterY, topSocketY, primaryCoreX, primaryCoreY, primaryCoreZ
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_ebony;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.65);
    }
  });

  // 1. Stepped Octagonal Stone Plinth (grounded at y = 0)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.plinthR, 0],
    [L.plinthR, L.plinthH * 0.56],
    [L.plinthR * 0.88, L.plinthH * 0.64],
    [L.plinthR * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('lamp_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.014 * S],
    [L.plinthR * 0.72, L.plinthH - 0.014 * S],
    [L.plinthR * 0.72, L.plinthH + 0.036 * S],
    [L.plinthR * 0.62, L.plinthH + 0.052 * S],
    [0, L.plinthH + 0.052 * S]
  ], 8));
  const plinthRing = makeMesh('lamp_base_collar', plinthRingGeo, matIron);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  // 2. Sculpted Cast-Iron Pedestal & 4 Scroll Buttresses
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [0.165 * S, L.plinthH - 0.01 * S],
    [0.155 * S, L.plinthH + L.pedestalH * 0.14],
    [0.118 * S, L.plinthH + L.pedestalH * 0.36],
    [0.132 * S, L.plinthH + L.pedestalH * 0.52],
    [0.105 * S, L.plinthH + L.pedestalH * 0.78],
    [0.122 * S, L.plinthH + L.pedestalH * 0.90],
    [0.084 * S, L.pedestalTopY],
    [0, L.pedestalTopY]
  ], lodSeg(12, 8)));
  const pedMesh = markNamedPart(makeMesh('lamp_iron_pedestal', pedGeo, matIron));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const scrollPts = [
      [ca * 0.21 * S, L.plinthH + 0.004 * S, sa * 0.21 * S],
      [ca * 0.20 * S, L.plinthH + 0.14 * S, sa * 0.20 * S],
      [ca * 0.16 * S, L.plinthH + 0.28 * S, sa * 0.16 * S],
      [ca * 0.10 * S, L.plinthH + 0.42 * S, sa * 0.10 * S]
    ];
    const buttGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.022 * S, 0.020 * S, 0.017 * S, 0.015 * S], lodSeg(10, 6), 6, {
      profile: 'strap', aspect: 1.35, capEnds: true
    }));
    const butt = makeMesh(`lamp_pedestal_scroll_${i + 1}`, buttGeo, matIron);
    animGroup.add(butt);
    buttGeo.dispose();

    const riv = makeMesh(`lamp_base_rivet_${i + 1}`, rivetGeo, matBrass);
    riv.position.set(ca * 0.148 * S, L.plinthH + L.pedestalH * 0.52, sa * 0.148 * S);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  // 3. Tapered Wrought-Iron Main Shaft & Brass Collars
  const shaftY0 = L.pedestalTopY - 0.02 * S;
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, shaftY0],
    [L.rShaftBot, shaftY0],
    [L.rShaftBot * 0.94, shaftY0 + (L.postTopY - shaftY0) * 0.25],
    [L.rShaftMid, shaftY0 + (L.postTopY - shaftY0) * 0.55],
    [L.rShaftTop * 1.06, shaftY0 + (L.postTopY - shaftY0) * 0.86],
    [L.rShaftTop, L.postTopY],
    [0, L.postTopY]
  ], lodSeg(12, 8)));
  const shaftMesh = markNamedPart(makeMesh('lamp_main_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarSpecs = [
    ['lamp_collar_lower', L.pedestalTopY + 0.01 * S, L.rShaftBot + 0.022 * S, 0.055 * S],
    ['lamp_collar_mid', L.signY, L.rShaftMid + 0.020 * S, 0.062 * S],
    ['lamp_collar_crown', L.postTopY - 0.01 * S, L.rShaftTop + 0.028 * S, 0.078 * S]
  ];
  for (const [cName, cY, cR, cH] of collarSpecs) {
    const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cY - cH * 0.5],
      [cR * 0.86, cY - cH * 0.5],
      [cR, cY - cH * 0.12],
      [cR, cY + cH * 0.12],
      [cR * 0.86, cY + cH * 0.5],
      [0, cY + cH * 0.5]
    ], lodSeg(12, 8)));
    const cMesh = makeMesh(cName, cGeo, matBrass);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  // Ladder Rest Crossbar & Brass Finials
  const barHalfW = 0.26 * S;
  const ladderBar = makeStrutBetween(
    'lamp_ladder_bar',
    [-barHalfW, L.ladderBarY, 0],
    [barHalfW, L.ladderBarY, 0],
    0.015 * S,
    matIron,
    { radialSeg: 8, parent: animGroup }
  );
  markNamedPart(ladderBar);

  const finialBallGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  for (const [fTag, fx] of [['l', barHalfW], ['r', -barHalfW]]) {
    const fBall = makeMesh(`lamp_ladder_finial_${fTag}`, finialBallGeo, matBrass);
    fBall.position.set(fx, L.ladderBarY, 0);
    animGroup.add(fBall);
  }
  finialBallGeo.dispose();

  // 4. Primary Energy Core Pivot (Hardware Contract: core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.primaryCoreX, L.primaryCoreY, L.primaryCoreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
  }));

  // Internal helper to build a detailed hexagonal wrought-iron lantern
  const buildLanternAt = (tag, cx, cy, cz, mountedMode, isPrimaryCore) => {
    const lBotY = cy - L.lanternH * 0.5;
    const lGlassBotY = lBotY + 0.065 * S;
    const lGlassTopY = cy + L.lanternH * 0.18;
    const lRoofTopY = cy + L.lanternH * 0.5;

    // Lower hexagonal bowl & drop finial
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lBotY - (mountedMode === 'pedestal' ? 0.02 * S : 0.065 * S)],
      [mountedMode === 'pedestal' ? 0.055 * S : 0.016 * S, lBotY - 0.02 * S],
      [L.rLanternBot * 0.72, lBotY],
      [L.rLanternBot * 1.08, lGlassBotY],
      [L.rLanternBot * 0.92, lGlassBotY + 0.012 * S],
      [0, lGlassBotY + 0.012 * S]
    ], 6));
    const bowl = markNamedPart(makeMesh(`lantern_${tag}_base`, bowlGeo, matIron));
    bowl.position.set(cx, 0, cz);
    animGroup.add(bowl);
    bowlGeo.dispose();

    // Recessed hexagonal glass chamber (inset inside mullions to prevent Z-fighting)
    const glassGeo = makeLatheProfile([
      [0, lGlassBotY + 0.006 * S],
      [L.rLanternBot * 0.84, lGlassBotY + 0.006 * S],
      [L.rLanternTop * 0.84, lGlassTopY - 0.006 * S],
      [0, lGlassTopY - 0.006 * S]
    ], 6);
    const glassMesh = makeMesh(`lantern_${tag}_glass`, glassGeo, matGlass, false);
    glassMesh.position.set(cx, 0, cz);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // Brass burner pedestal inside lantern
    const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lGlassBotY + 0.006 * S],
      [0.036 * S, lGlassBotY + 0.006 * S],
      [0.022 * S, lGlassBotY + 0.048 * S],
      [0.030 * S, lGlassBotY + 0.062 * S],
      [0, lGlassBotY + 0.062 * S]
    ], 8));
    const burner = makeMesh(`lantern_${tag}_burner`, burnerGeo, matBrass);
    burner.position.set(cx, 0, cz);
    animGroup.add(burner);
    burnerGeo.dispose();

    // Glowing gaslight flame/mantle core
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    flameGeo.scale(0.82, 1.48, 0.82);
    const flameMesh = makeMesh(`lantern_${tag}_core`, flameGeo, matCore, false);
    if (isPrimaryCore) {
      flameMesh.position.set(0, 0, 0);
      corePivot.add(flameMesh);
    } else {
      flameMesh.position.set(cx, lGlassBotY + 0.115 * S, cz);
      animGroup.add(flameMesh);
    }
    flameGeo.dispose();

    // 6 Wrought-iron corner mullions bridging bowl rim to roof cornice
    for (let m = 0; m < 6; m++) {
      const a = (m / 6) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      makeStrutBetween(
        `lantern_${tag}_mullion_${m + 1}`,
        [cx + ca * L.rLanternBot * 0.98, lGlassBotY, cz + sa * L.rLanternBot * 0.98],
        [cx + ca * L.rLanternTop * 0.98, lGlassTopY, cz + sa * L.rLanternTop * 0.98],
        0.009 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Tiered hexagonal cupola roof + brass vent spire
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lGlassTopY - 0.008 * S],
      [L.rLanternTop * 1.18, lGlassTopY - 0.008 * S],
      [L.rLanternTop * 1.14, lGlassTopY + 0.018 * S],
      [L.rLanternTop * 0.56, lGlassTopY + 0.092 * S],
      [L.rLanternTop * 0.42, lRoofTopY - 0.025 * S],
      [0.032 * S, lRoofTopY],
      [0, lRoofTopY]
    ], 6));
    const roofMesh = markNamedPart(makeMesh(`lantern_${tag}_roof`, roofGeo, matIron));
    roofMesh.position.set(cx, 0, cz);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lRoofTopY - 0.01 * S],
      [0.034 * S, lRoofTopY - 0.01 * S],
      [0.022 * S, lRoofTopY + 0.04 * S],
      [0.030 * S, lRoofTopY + 0.068 * S],
      [0.008 * S, lRoofTopY + 0.105 * S],
      [0, lRoofTopY + 0.112 * S]
    ], 8));
    const spire = makeMesh(`lantern_${tag}_finial`, spireGeo, matBrass);
    spire.position.set(cx, 0, cz);
    animGroup.add(spire);
    spireGeo.dispose();
  };

  // Internal helper to build a curved gooseneck scroll arm + hanging chain + lantern
  const buildScrollArm = (tag, dirX, dirZ, isPrimaryCore) => {
    const startY = L.postTopY - 0.02 * S;
    const peakY = L.postTopY + L.armLift;
    const tipX = dirX * L.armSpan;
    const tipZ = dirZ * L.armSpan;

    const armPts = [
      [dirX * 0.015 * S, startY, dirZ * 0.015 * S],
      [dirX * L.armSpan * 0.34, startY + L.armLift * 0.72, dirZ * L.armSpan * 0.34],
      [dirX * L.armSpan * 0.72, peakY + 0.035 * S, dirZ * L.armSpan * 0.72],
      [tipX, peakY, tipZ],
      [tipX, peakY - 0.055 * S, tipZ]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.022 * S, 0.019 * S, 0.017 * S, 0.015 * S, 0.014 * S], lodSeg(14, 8), 8, {
      profile: 'd_trim', capEnds: true
    }));
    const armMesh = markNamedPart(makeMesh(`lamp_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Underside S-scroll wrought-iron filigree brace embedded into shaft & arm
    const bracePts = [
      [dirX * 0.025 * S, startY - 0.26 * S, dirZ * 0.025 * S],
      [dirX * L.armSpan * 0.28, startY - 0.22 * S, dirZ * L.armSpan * 0.28],
      [dirX * L.armSpan * 0.44, startY - 0.04 * S, dirZ * L.armSpan * 0.44],
      [dirX * L.armSpan * 0.66, peakY - 0.01 * S, dirZ * L.armSpan * 0.66]
    ];
    const braceGeo = bakeConvexEdgeHighlight(makeTaperedTube(bracePts, 0.012 * S, lodSeg(12, 8), 6, {
      profile: 'strap', aspect: 1.3, capEnds: true
    }));
    const braceMesh = makeMesh(`lamp_arm_scroll_${tag}`, braceGeo, matIron);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    // Brass collar clasp + solid hanging suspension chain
    const bailTopY = peakY - 0.05 * S;
    const lanternCenterY = peakY - 0.27 * S;
    const lanternRoofTopY = lanternCenterY + L.lanternH * 0.5;
    makeStrutBetween(
      `lamp_chain_${tag}`,
      [tipX, bailTopY, tipZ],
      [tipX, lanternRoofTopY + 0.02 * S, tipZ],
      0.011 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    const bailRing = makeMesh(`lamp_bail_ring_${tag}`, new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12), matBrass);
    bailRing.position.set(tipX, bailTopY - 0.01 * S, tipZ);
    if (Math.abs(dirZ) > 0.5) bailRing.rotation.y = Math.PI * 0.5;
    animGroup.add(bailRing);

    buildLanternAt(tag, tipX, lanternCenterY, tipZ, 'hanging', isPrimaryCore);
  };

  // 5. Assemble Crown Configuration based on lanternCount
  if (lanternCount === 'single_arm') {
    buildScrollArm('front', 0, 1, true);
  } else if (lanternCount === 'twin_arms') {
    buildScrollArm('l', 1, 0, true);
    buildScrollArm('r', -1, 0, false);
  } else {
    buildScrollArm('l', 1, 0, false);
    buildScrollArm('r', -1, 0, false);
    // Central upright pedestal lantern on crown
    buildLanternAt('center', 0, L.postTopY + 0.24 * S, 0, 'pedestal', true);
  }

  // Crown Finial Spire (for single_arm and twin_arms)
  if (lanternCount !== 'triple_crown') {
    const crownSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.postTopY - 0.015 * S],
      [0.058 * S, L.postTopY - 0.015 * S],
      [0.044 * S, L.postTopY + 0.055 * S],
      [0.052 * S, L.postTopY + 0.11 * S],
      [0.022 * S, L.postTopY + 0.19 * S],
      [0.008 * S, L.postTopY + 0.28 * S],
      [0, L.postTopY + 0.29 * S]
    ], lodSeg(10, 8)));
    const crownSpire = markNamedPart(makeMesh('lamp_crown_finial', crownSpireGeo, matBrass));
    animGroup.add(crownSpire);
    crownSpireGeo.dispose();
  }

  // 6. Optional Hanging Wrought-Iron Street Plaque (hasSignBracket)
  if (hasSignBracket) {
    // Orient bracket perpendicular to single_arm (+Z) or forward (+Z) for twin/triple
    const bDirX = lanternCount === 'single_arm' ? 1 : 0;
    const bDirZ = lanternCount === 'single_arm' ? 0 : 1;
    const bLen = 0.56 * S;
    const bY = L.signY;

    const bracketArm = makeStrutBetween(
      'lamp_sign_arm',
      [bDirX * 0.02 * S, bY, bDirZ * 0.02 * S],
      [bDirX * bLen, bY, bDirZ * bLen],
      0.014 * S,
      matIron,
      { embedA: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(bracketArm);

    const bScrollPts = [
      [bDirX * 0.02 * S, bY - 0.22 * S, bDirZ * 0.02 * S],
      [bDirX * bLen * 0.34, bY - 0.16 * S, bDirZ * bLen * 0.34],
      [bDirX * bLen * 0.68, bY - 0.01 * S, bDirZ * bLen * 0.68]
    ];
    const bScrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(bScrollPts, 0.010 * S, lodSeg(10, 6), 6, {
      profile: 'strap', aspect: 1.25, capEnds: true
    }));
    const bScroll = makeMesh('lamp_sign_scroll', bScrollGeo, matIron);
    animGroup.add(bScroll);
    bScrollGeo.dispose();

    const tipBall = makeMesh('lamp_sign_arm_finial', new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
    tipBall.position.set(bDirX * bLen, bY, bDirZ * bLen);
    animGroup.add(tipBall);

    const signCenterDist = 0.34 * S;
    const signW = 0.34 * S;
    const signH = 0.15 * S;
    const signThick = 0.026 * S;
    const signCenterY = bY - 0.145 * S;

    // Twin vertical chains bridging arm to sign board
    for (const [cIdx, off] of [[1, -signW * 0.32], [2, signW * 0.32]]) {
      const dist = signCenterDist + off;
      makeStrutBetween(
        `lamp_sign_chain_${cIdx}`,
        [bDirX * dist, bY, bDirZ * dist],
        [bDirX * dist, signCenterY + signH * 0.5, bDirZ * dist],
        0.008 * S,
        matBrass,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      bDirX > 0.5 ? signW : signThick,
      signH,
      bDirZ > 0.5 ? signW : signThick,
      0.008 * S, 1, 2.8
    ));
    const boardMesh = markNamedPart(makeMesh('lamp_sign_board', boardGeo, matWood));
    boardMesh.position.set(bDirX * signCenterDist, signCenterY, bDirZ * signCenterDist);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    // Crisp 256x128 Street Plaque Decal mounted on both outer faces
    const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2219';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#9C7638';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#F2D694';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OLD QUARTER', w * 0.5, h * 0.44, w - 52);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('LANE NO. 04', w * 0.5, h * 0.72, w - 64);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });

    const frontFace = bDirX > 0.5 ? '+z' : '+x';
    const backFace = bDirX > 0.5 ? '-z' : '-x';
    mountSurfaceDecal('lamp_sign_plaque_front', boardMesh, matPlaqueDecal, [signW * 0.88, signH * 0.82], {
      face: frontFace,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('lamp_sign_plaque_back', boardMesh, matPlaqueDecal, [signW * 0.88, signH * 0.82], {
      face: backFace,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.signY, L.rShaftMid + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, pedMesh, shaftMesh], {
    name: 'col_lamp_post',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_bounds',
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