// Asset: desert_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Ornate Arabian desert brass lantern with hinged front access door, swinging carrying bail,
// sculpted onion dome, desert sunburst crest, and day/night decoupled interior flame core.

export const meta = {
  id: 'desert_lantern',
  name: 'Desert Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'openable_container', 'customizable_colorway'],
  sceneTags: ['desert', 'lantern', 'lamp', 'arabian', 'oasis', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lantern cage above the oil burner for flame VFX or relic crystals',
    top_stack: 'Top apex of the lantern chimney cap for hanging hooks or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oasis_brass',
      options: ['oasis_brass', 'obsidian_nomad', 'sunbleached_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.88,
      step: 0.04
    },
    hasCrescentFinial: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oasis Brass Lantern',
      values: { colorway: 'oasis_brass', accentColor: '', lanternHeight: 0.64, hasCrescentFinial: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nomad Lamp',
      values: { colorway: 'obsidian_nomad', accentColor: '', lanternHeight: 0.48, hasCrescentFinial: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Bazaar Beacon',
      values: { colorway: 'sunbleached_copper', accentColor: '', lanternHeight: 0.88, hasCrescentFinial: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Oasis Glow',
      values: { colorway: 'obsidian_nomad', accentColor: '#00E5FF', lanternHeight: 0.68, hasCrescentFinial: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Spire Caravan Lamp',
      values: { colorway: 'sunbleached_copper', accentColor: '#FF9E2C', lanternHeight: 0.76, hasCrescentFinial: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arabian_brass_brazier',
    'desert_oil_flask',
    'caravan_hanging_lamp_post',
    'sandstone_lantern_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oasis_brass', 'obsidian_nomad', 'sunbleached_copper'], 'oasis_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.48, 0.88, 0.64);
  const hasCrescentFinial = options.hasCrescentFinial !== undefined ? Boolean(options.hasCrescentFinial) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasCrescentFinial, openAmount, nightMode, scale: scaleVal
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
    oasis_brass: {
      brass: '#C9963E',
      iron: '#3A3E46',
      gold: '#E8BD5A',
      stone: '#D6B88A',
      leather: '#6B3E26',
      glass: '#F4C678',
      flame: '#FF9E2C'
    },
    obsidian_nomad: {
      brass: '#525A68',
      iron: '#2A2E36',
      gold: '#D4A24C',
      stone: '#8B7E6F',
      leather: '#4A2E1E',
      glass: '#7AD4E8',
      flame: '#00E5FF'
    },
    sunbleached_copper: {
      brass: '#B86A43',
      iron: '#423834',
      gold: '#E6B15C',
      stone: '#E2C598',
      leather: '#7A492C',
      glass: '#F5B57A',
      flame: '#FF7E29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oasis_brass;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.028 * S;
  const baseBotY = footH - 0.006 * S;
  const baseH = 0.092 * S;
  const baseTopY = baseBotY + baseH;
  const rBaseOuter = 0.172 * S;
  const rBaseWaist = 0.128 * S;
  const cageHalfW = 0.112 * S;
  const pillarHalf = 0.014 * S;
  const cageBotY = baseTopY - 0.006 * S;
  const cageH = totalH * 0.44;
  const cageTopY = cageBotY + cageH;
  const eaveH = 0.038 * S;
  const rEaveOuter = 0.188 * S;
  const domeBotY = cageTopY + eaveH - 0.006 * S;
  const domeH = totalH * 0.21;
  const rDomeMax = 0.136 * S;
  const chimneyBotY = domeBotY + domeH - 0.008 * S;
  const chimneyH = totalH * 0.11;
  const rChimney = 0.044 * S;
  const chimneyTopY = chimneyBotY + chimneyH;
  const bailRadius = 0.088 * S;
  const burnerTopY = baseTopY + 0.056 * S;
  const flameH = Math.min(cageH * 0.42, 0.115 * S);
  const doorW = cageHalfW * 2 - pillarHalf * 2;
  const doorH = cageH - 0.012 * S;

  const L = strictLayout({
    S, totalH, footH, baseBotY, baseH, baseTopY, rBaseOuter, rBaseWaist,
    cageHalfW, pillarHalf, cageBotY, cageH, cageTopY,
    eaveH, rEaveOuter, domeBotY, domeH, rDomeMax,
    chimneyBotY, chimneyH, rChimney, chimneyTopY,
    bailRadius, burnerTopY, flameH, doorW, doorH
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matBrass = makeMat('mat_lantern_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: weatherVal
  });
  const matIron = makeMat('mat_lantern_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    weathering: weatherVal
  });
  const matGold = makeMat('mat_lantern_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherVal
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.18,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oasis_brass;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_gold) matByName.mat_lantern_gold.color.set(p.gold);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.32);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
  });

  // 1. Stepped Arabian Base Plinth & 4 Chunky Feet
  const baseProfile = [
    [0, 0],
    [L.rBaseOuter * 0.96, 0],
    [L.rBaseOuter, L.baseH * 0.16],
    [L.rBaseOuter * 0.92, L.baseH * 0.34],
    [L.rBaseWaist, L.baseH * 0.54],
    [L.rBaseOuter * 0.88, L.baseH * 0.78],
    [L.rBaseOuter * 0.90, L.baseH * 0.92],
    [L.cageHalfW * 1.38, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = makeLatheProfile(baseProfile, lodSeg(16, 12));
  const baseMesh = markNamedPart(makeMesh('lantern_base_plinth', baseGeo, matBrass));
  baseMesh.position.set(0, L.baseBotY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const stoneBandGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseOuter * 0.94, 0],
    [L.rBaseOuter * 0.94, L.baseH * 0.20],
    [0, L.baseH * 0.20]
  ], lodSeg(16, 12));
  const stoneBand = makeMesh('lantern_base_sandstone_band', stoneBandGeo, matStone);
  stoneBand.position.set(0, L.baseBotY + L.baseH * 0.18, 0);
  animGroup.add(stoneBand);
  stoneBandGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.011 * S, 2, smoothVal, 0.82));
  for (const [fi, ang] of [[1, Math.PI * 0.25], [2, Math.PI * 0.75], [3, Math.PI * 1.25], [4, Math.PI * 1.75]]) {
    const foot = makeMesh(`lantern_foot_${fi}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * L.rBaseOuter * 0.78, L.footH * 0.5, Math.sin(ang) * L.rBaseOuter * 0.78);
    foot.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Base Crest Plate & Desert Sunburst Medallion Decal
  const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, smoothVal));
  const crestPlate = markNamedPart(makeMesh('lantern_front_crest_plate', crestPlateGeo, matGold));
  crestPlate.position.set(0, L.baseBotY + L.baseH * 0.52, L.rBaseOuter * 0.92);
  animGroup.add(crestPlate);
  crestPlateGeo.dispose();

  const matSunburstDecal = makeCanvasDecal('mat_lantern_sunburst_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#3E2A16',
      primaryColor: '#E8BD5A',
      accentColor: '#FF9E2C'
    });
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lantern_sunburst_medallion', crestPlate, matSunburstDecal, [0.048 * S, 0.048 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Oil Reservoir, Burner Crown & Articulated Flame Core
  const fontGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.074 * S, 0.018 * S],
    [0.058 * S, 0.036 * S],
    [0.032 * S, 0.046 * S],
    [0.024 * S, 0.058 * S],
    [0, 0.058 * S]
  ], lodSeg(14, 10));
  const oilFont = markNamedPart(makeMesh('lantern_oil_reservoir', fontGeo, matGold));
  oilFont.position.set(0, L.baseTopY - 0.004 * S, 0);
  animGroup.add(oilFont);
  fontGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.014 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const burnerNozzle = makeMesh('lantern_burner_nozzle', nozzleGeo, matIron);
  burnerNozzle.position.set(0, L.burnerTopY - 0.006 * S, 0);
  animGroup.add(burnerNozzle);
  nozzleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.burnerTopY + 0.008 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.006 * S, bobHz: 1.4 }
  }));

  const flameOuterGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, L.flameH * 0.16],
    [0.028 * S, L.flameH * 0.36],
    [0.020 * S, L.flameH * 0.64],
    [0.008 * S, L.flameH * 0.88],
    [0, L.flameH]
  ], lodSeg(12, 8));
  const flameOuter = markNamedPart(makeMesh('lantern_flame_core', flameOuterGeo, matFlame, false));
  corePivot.add(flameOuter);
  flameOuterGeo.dispose();

  const flameHeartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const flameHeart = makeMesh('lantern_flame_heart', flameHeartGeo, matFlame, false);
  flameHeart.position.set(0, L.flameH * 0.34, 0);
  flameHeart.scale.set(0.85, 1.35, 0.85);
  corePivot.add(flameHeart);
  flameHeartGeo.dispose();

  // 3. Four Vertical Corner Pillars, Collar Rings & Rivets
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarHalf * 2, L.cageH + 0.016 * S, L.pillarHalf * 2, 0.006 * S, 2, smoothVal));
  const collarGeo = makeLatheProfile([
    [0, 0], [L.pillarHalf * 1.45, 0], [L.pillarHalf * 1.55, 0.011 * S], [L.pillarHalf * 1.45, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * L.cageHalfW;
      const pz = sz * L.cageHalfW;
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pillar = makeMesh(`lantern_pillar_${tag}`, pillarGeo, matBrass);
      pillar.position.set(px, L.cageBotY + L.cageH * 0.5, pz);
      animGroup.add(pillar);

      for (const [cyTag, cyPos] of [['bot', L.cageBotY + 0.012 * S], ['top', L.cageTopY - 0.032 * S]]) {
        const collar = makeMesh(`lantern_pillar_collar_${tag}_${cyTag}`, collarGeo, matGold);
        collar.position.set(px, cyPos, pz);
        animGroup.add(collar);
      }

      const rivet = makeMesh(`lantern_pillar_rivet_${tag}`, rivetGeo, matGold);
      rivet.position.set(px + sx * L.pillarHalf * 0.85, L.cageBotY + L.cageH * 0.5, pz + sz * L.pillarHalf * 0.85);
      animGroup.add(rivet);
    }
  }
  pillarGeo.dispose();
  collarGeo.dispose();
  rivetGeo.dispose();

  // Helper geometry for pointed Moorish arch mullion & fixed panes
  const archSpan = L.doorW - 0.016 * S;
  const archOuterPts = [
    [-archSpan * 0.5, -L.doorH * 0.44],
    [archSpan * 0.5, -L.doorH * 0.44],
    [archSpan * 0.5, L.doorH * 0.44],
    [-archSpan * 0.5, L.doorH * 0.44]
  ];
  const archHolePts = [
    [-archSpan * 0.34, -L.doorH * 0.34],
    [archSpan * 0.34, -L.doorH * 0.34],
    [archSpan * 0.34, L.doorH * 0.06],
    [archSpan * 0.22, L.doorH * 0.22],
    [0, L.doorH * 0.34],
    [-archSpan * 0.22, L.doorH * 0.22],
    [-archSpan * 0.34, L.doorH * 0.06]
  ];
  const archFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuterPts, 0.010 * S, 0.0025 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1,
    holes: [archHolePts]
  }));
  const fixedGlassGeo = makeRoundedBox(archSpan * 0.92, L.doorH * 0.90, 0.004 * S, 0.0015 * S, 1, 2.2);
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.004 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, smoothVal));
  const filigreeBossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));

  // 4. Three Fixed Ornate Glass Sides (Left -X, Right +X, Back -Z)
  const fixedSides = [
    { id: 'back', pos: [0, L.cageBotY + L.cageH * 0.5, -L.cageHalfW], rotY: Math.PI },
    { id: 'left', pos: [L.cageHalfW, L.cageBotY + L.cageH * 0.5, 0], rotY: Math.PI * 0.5 },
    { id: 'right', pos: [-L.cageHalfW, L.cageBotY + L.cageH * 0.5, 0], rotY: -Math.PI * 0.5 }
  ];
  for (const side of fixedSides) {
    const grp = K.makeGroup(`lantern_side_${side.id}`);
    grp.position.set(side.pos[0], side.pos[1], side.pos[2]);
    grp.rotation.y = side.rotY;
    animGroup.add(grp);

    const railBot = makeMesh(`lantern_${side.id}_rail_bot`, railHGeo, matIron);
    railBot.position.set(0, -L.cageH * 0.45, 0);
    grp.add(railBot);

    const railTop = makeMesh(`lantern_${side.id}_rail_top`, railHGeo, matIron);
    railTop.position.set(0, L.cageH * 0.45, 0);
    grp.add(railTop);

    const archMesh = makeMesh(`lantern_${side.id}_arch`, archFrameGeo, matGold);
    archMesh.position.set(0, 0, 0.004 * S);
    grp.add(archMesh);

    const glassMesh = makeMesh(`lantern_${side.id}_glass`, fixedGlassGeo, matGlass, false);
    glassMesh.position.set(0, 0, -0.003 * S);
    grp.add(glassMesh);

    const boss = makeMesh(`lantern_${side.id}_boss`, filigreeBossGeo, matGold);
    boss.position.set(0, L.doorH * 0.38, 0.010 * S);
    grp.add(boss);
  }

  // 5. Articulated Front Access Door (Hinged on Viewer-Left -X Pillar, Swings Outward -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [-L.cageHalfW + L.pillarHalf, L.cageBotY + L.cageH * 0.5, L.cageHalfW],
    {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorRailBot = makeMesh('lantern_door_rail_bot', railHGeo, matBrass);
  doorRailBot.position.set(L.doorW * 0.5, -L.doorH * 0.46, 0);
  doorLOffset.add(doorRailBot);

  const doorRailTop = makeMesh('lantern_door_rail_top', railHGeo, matBrass);
  doorRailTop.position.set(L.doorW * 0.5, L.doorH * 0.46, 0);
  doorLOffset.add(doorRailTop);

  const doorSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.doorH, 0.014 * S, 0.0035 * S, 1, smoothVal));
  const doorStileL = makeMesh('lantern_door_stile_l', doorSideGeo, matBrass);
  doorStileL.position.set(0.007 * S, 0, 0);
  doorLOffset.add(doorStileL);

  const doorStileR = makeMesh('lantern_door_stile_r', doorSideGeo, matBrass);
  doorStileR.position.set(L.doorW - 0.007 * S, 0, 0);
  doorLOffset.add(doorStileR);
  doorSideGeo.dispose();

  const doorArch = markNamedPart(makeMesh('lantern_door_arch', archFrameGeo, matGold));
  doorArch.position.set(L.doorW * 0.5, 0, 0.005 * S);
  doorLOffset.add(doorArch);

  const doorGlass = markNamedPart(makeMesh('lantern_door_glass', fixedGlassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, -0.003 * S);
  doorLOffset.add(doorGlass);

  // Brass Hinge Knuckles Bridging Door to Left Pillar
  const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 8);
  for (const [ki, ky] of [[1, -L.doorH * 0.30], [2, L.doorH * 0.30]]) {
    const knuckle = makeMesh(`lantern_door_hinge_${ki}`, knuckleGeo, matIron);
    knuckle.position.set(-0.002 * S, ky, 0.009 * S);
    doorLOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // High-Contrast Front Door Latch & Glowing Jewel Affordance
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, smoothVal));
  const latchPlate = markNamedPart(makeMesh('lantern_door_latch', latchPlateGeo, matGold));
  latchPlate.position.set(L.doorW - 0.004 * S, 0, 0.012 * S);
  doorLOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const latchGem = makeMesh('lantern_door_latch_gem', latchGemGeo, matFlame, false);
  latchGem.position.set(L.doorW - 0.004 * S, 0, 0.022 * S);
  doorLOffset.add(latchGem);
  latchGemGeo.dispose();

  archFrameGeo.dispose();
  fixedGlassGeo.dispose();
  railHGeo.dispose();
  filigreeBossGeo.dispose();

  // 6. Flared Eave Cornice, Ribbed Onion Dome & Pierced Chimney
  const eaveGeo = makeLatheProfile([
    [0, 0],
    [L.cageHalfW * 1.44, 0],
    [L.rEaveOuter, L.eaveH * 0.32],
    [L.rEaveOuter * 0.96, L.eaveH * 0.62],
    [L.rDomeMax * 1.04, L.eaveH],
    [0, L.eaveH]
  ], lodSeg(16, 12));
  const eaveMesh = markNamedPart(makeMesh('lantern_eave_cornice', eaveGeo, matBrass));
  eaveMesh.position.set(0, L.cageTopY - 0.006 * S, 0);
  animGroup.add(eaveMesh);
  eaveGeo.dispose();

  const domeProfile = [
    [0, 0],
    [L.rDomeMax * 0.96, 0],
    [L.rDomeMax * 1.02, L.domeH * 0.22],
    [L.rDomeMax * 0.92, L.domeH * 0.48],
    [L.rDomeMax * 0.68, L.domeH * 0.72],
    [L.rChimney * 1.18, L.domeH * 0.92],
    [L.rChimney * 1.08, L.domeH],
    [0, L.domeH]
  ];
  const domeGeo = makeLatheProfile(domeProfile, lodSeg(18, 12));
  const domeMesh = markNamedPart(makeMesh('lantern_onion_dome', domeGeo, matBrass));
  domeMesh.position.set(0, L.domeBotY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 8 Sculpted Meridian Ribs on the Onion Dome (Enhances Back & Top-Down Views)
  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const ribPts = [
      [ca * L.rDomeMax * 0.97, L.domeBotY + L.domeH * 0.04, sa * L.rDomeMax * 0.97],
      [ca * L.rDomeMax * 1.04, L.domeBotY + L.domeH * 0.24, sa * L.rDomeMax * 1.04],
      [ca * L.rDomeMax * 0.94, L.domeBotY + L.domeH * 0.50, sa * L.rDomeMax * 0.94],
      [ca * L.rDomeMax * 0.69, L.domeBotY + L.domeH * 0.74, sa * L.rDomeMax * 0.69],
      [ca * L.rChimney * 1.16, L.domeBotY + L.domeH * 0.96, sa * L.rChimney * 1.16]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.0085 * S, 0.0075 * S, 0.006 * S, 0.005 * S], lodSeg(10, 6), 6);
    const rib = makeMesh(`lantern_dome_rib_${i + 1}`, ribGeo, matGold);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // Pierced Smoke Chimney & Vent Collar
  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [L.rChimney * 1.15, 0],
    [L.rChimney * 0.92, L.chimneyH * 0.22],
    [L.rChimney * 0.88, L.chimneyH * 0.70],
    [L.rChimney * 1.24, L.chimneyH * 0.86],
    [L.rChimney * 0.72, L.chimneyH],
    [0, L.chimneyH]
  ], lodSeg(14, 10));
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney', chimneyGeo, matIron));
  chimneyMesh.position.set(0, L.chimneyBotY, 0);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const ventStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.chimneyH * 0.36, 0.010 * S, 0.0025 * S, 1, 2.4));
  for (let vi = 0; vi < 6; vi++) {
    const va = (vi / 6) * Math.PI * 2;
    const stud = makeMesh(`lantern_chimney_vent_${vi + 1}`, ventStudGeo, matGold);
    stud.position.set(
      Math.cos(va) * L.rChimney * 0.96,
      L.chimneyBotY + L.chimneyH * 0.46,
      Math.sin(va) * L.rChimney * 0.96
    );
    stud.rotation.y = -va + Math.PI * 0.5;
    animGroup.add(stud);
  }
  ventStudGeo.dispose();

  // 7. Articulated Carrying Bail Handle (Pivots on X at Chimney Collar)
  const bailPivotY = L.chimneyBotY + L.chimneyH * 0.76;
  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, bailPivotY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] }
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [0.18, 0, 0] });

  const lugGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 10);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lantern_bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matGold);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * L.rChimney * 1.18, 0, 0);
    bailOffset.add(lug);
  }
  lugGeo.dispose();

  const bailPts = [];
  const bailSteps = 12;
  for (let i = 0; i <= bailSteps; i++) {
    const t = i / bailSteps;
    const ang = Math.PI * t;
    const bx = Math.cos(ang) * (L.rChimney * 1.18 + Math.sin(ang) * L.bailRadius * 0.55);
    const by = Math.sin(ang) * (L.bailRadius * 1.25);
    bailPts.push([bx, by, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, lodSeg(16, 10), 8);
  const bailArch = markNamedPart(makeMesh('lantern_carry_bail', bailGeo, matIron));
  bailOffset.add(bailArch);
  bailGeo.dispose();

  const gripPts = [
    [-0.028 * S, L.bailRadius * 1.23, 0],
    [0, L.bailRadius * 1.26, 0],
    [0.028 * S, L.bailRadius * 1.23, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.011 * S, 0.013 * S, 0.011 * S], 8, 8);
  const bailGrip = markNamedPart(makeMesh('lantern_bail_leather_grip', gripGeo, matLeather));
  bailOffset.add(bailGrip);
  gripGeo.dispose();

  // 8. Structure Knob: Ornate Crescent Moon Finial & 4 Hanging Corner Tassels
  let topSocketY = L.chimneyTopY;
  if (hasCrescentFinial) {
    const spireGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.010 * S, 0.022 * S], [0.018 * S, 0.036 * S], [0.008 * S, 0.050 * S], [0, 0.054 * S]
    ], 10);
    const spire = markNamedPart(makeMesh('lantern_finial_spire', spireGeo, matGold));
    spire.position.set(0, L.chimneyTopY - 0.005 * S, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    const crescentPts = [
      [0, 0.002 * S],
      [0.028 * S, 0.012 * S],
      [0.038 * S, 0.038 * S],
      [0.026 * S, 0.064 * S],
      [0.008 * S, 0.072 * S],
      [0.022 * S, 0.052 * S],
      [0.024 * S, 0.034 * S],
      [0.012 * S, 0.016 * S],
      [-0.012 * S, 0.016 * S],
      [-0.024 * S, 0.034 * S],
      [-0.022 * S, 0.052 * S],
      [-0.008 * S, 0.072 * S],
      [-0.026 * S, 0.064 * S],
      [-0.038 * S, 0.038 * S],
      [-0.028 * S, 0.012 * S]
    ];
    const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.010 * S, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const crescent = markNamedPart(makeMesh('lantern_crescent_finial', crescentGeo, matGold));
    crescent.position.set(0, L.chimneyTopY + 0.042 * S, 0);
    animGroup.add(crescent);
    crescentGeo.dispose();

    const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const starGem = makeMesh('lantern_finial_star', starGemGeo, matFlame, false);
    starGem.position.set(0, L.chimneyTopY + 0.088 * S, 0);
    animGroup.add(starGem);
    starGemGeo.dispose();

    const beadGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.006 * S], [0.008 * S, 0.024 * S], [0.004 * S, 0.036 * S], [0, 0.038 * S]
    ], 8);
    const cordGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, 0.032 * S, 6);
    for (const [ti, tang] of [[1, Math.PI * 0.25], [2, Math.PI * 0.75], [3, Math.PI * 1.25], [4, Math.PI * 1.75]]) {
      const tx = Math.cos(tang) * L.rEaveOuter * 0.92;
      const tz = Math.sin(tang) * L.rEaveOuter * 0.92;
      const cord = makeMesh(`lantern_tassel_cord_${ti}`, cordGeo, matGold);
      cord.position.set(tx, L.cageTopY - 0.012 * S, tz);
      animGroup.add(cord);

      const bead = makeMesh(`lantern_tassel_bead_${ti}`, beadGeo, matLeather);
      bead.position.set(tx, L.cageTopY - 0.060 * S, tz);
      animGroup.add(bead);
    }
    beadGeo.dispose();
    cordGeo.dispose();
    topSocketY = L.chimneyTopY + 0.105 * S;
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.burnerTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_desert_lantern_body',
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