// Asset: stone_patio_firepit | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stacked masonry patio firepit with forged-iron basin, glowing ember teepee, optional flagstone apron, and swing-arm cooking grate.

export const meta = {
  id: 'stone_patio_firepit',
  name: 'Stone Patio Firepit',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['patio', 'firepit', 'stone', 'camping', 'outdoor', 'hearth', 'fire', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of fire bowl for hanging cauldrons, roasting pots, or flame VFX emitters',
    top_stack: 'Cooking grate center (or front coping ledge when grate is removed) for cast-iron kettles and skillets',
    slot_1: 'Front-left hearth apron stone for tongs, roasting skewers, or camp mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_sandstone',
      options: ['warm_sandstone', 'slate_basalt', 'mossy_riverstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.56,
      step: 0.06
    },
    hasGrillGrate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPatioApron: {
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
      label: 'Warm Sandstone Hearth',
      values: {
        colorway: 'warm_sandstone',
        accentColor: '',
        pitDiameter: 1.24,
        hasGrillGrate: true,
        hasPatioApron: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Basalt Ring',
      values: {
        colorway: 'slate_basalt',
        accentColor: '',
        pitDiameter: 0.96,
        hasGrillGrate: false,
        hasPatioApron: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Patio Firepit',
      values: {
        colorway: 'warm_sandstone',
        accentColor: '',
        pitDiameter: 1.56,
        hasGrillGrate: true,
        hasPatioApron: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Campfire Glow',
      values: {
        colorway: 'mossy_riverstone',
        accentColor: '#FF7A18',
        pitDiameter: 1.28,
        hasGrillGrate: true,
        hasPatioApron: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Slate Lounge Pit',
      values: {
        colorway: 'slate_basalt',
        accentColor: '#FF9E2C',
        pitDiameter: 1.16,
        hasGrillGrate: false,
        hasPatioApron: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_patio_bench',
    'iron_firewood_rack',
    'camping_brass_lantern',
    'cast_iron_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_sandstone', 'slate_basalt', 'mossy_riverstone'], 'warm_sandstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitDiameter = clamp(options.pitDiameter, 0.96, 1.56, 1.24);
  const hasGrillGrate = options.hasGrillGrate !== undefined ? Boolean(options.hasGrillGrate) : true;
  const hasPatioApron = options.hasPatioApron !== undefined ? Boolean(options.hasPatioApron) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    pitDiameter,
    hasGrillGrate,
    hasPatioApron,
    nightMode,
    scale: scaleVal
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
    warm_sandstone: {
      stoneA: '#B89B78',
      stoneB: '#9E8160',
      coping: '#C9AE8B',
      mortar: '#6F6254',
      iron: '#363C45',
      brass: '#D4A24C',
      wood: '#8A5A34',
      char: '#3E2B20',
      ash: '#4A4D52',
      ember: '#FF8A1E',
      flame: '#FF9E2C'
    },
    slate_basalt: {
      stoneA: '#646C78',
      stoneB: '#4E5662',
      coping: '#7A8390',
      mortar: '#3C424B',
      iron: '#2B3038',
      brass: '#C99646',
      wood: '#7A4E2D',
      char: '#32241C',
      ash: '#3F434A',
      ember: '#FF7B24',
      flame: '#FF9E2C'
    },
    mossy_riverstone: {
      stoneA: '#7F867D',
      stoneB: '#5F7159',
      coping: '#969C91',
      mortar: '#545B51',
      iron: '#343A40',
      brass: '#D1A04B',
      wood: '#865834',
      char: '#3B281E',
      ash: '#494E4C',
      ember: '#FF7A18',
      flame: '#FFA436'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_sandstone;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const rPitOuter = pitDiameter * 0.5 * S;
  const wallThick = 0.165 * S;
  const rBowlInner = Math.max(0.24 * S, rPitOuter - wallThick);
  const rWallMid = (rPitOuter + rBowlInner) * 0.5;
  const apronH = hasPatioApron ? 0.052 * S : 0.0;
  const wallBaseY = apronH > 0 ? apronH * 0.85 : 0.0;
  const courseCount = 3;
  const courseH = 0.115 * S;
  const wallH = courseCount * courseH;
  const wallTopY = wallBaseY + wallH;
  const copingH = 0.062 * S;
  const copingTopY = wallTopY + copingH;
  const bowlFloorY = wallBaseY + 0.12 * S;
  const rApronInner = rPitOuter - 0.04 * S;
  const rApronOuter = rPitOuter + 0.34 * S;
  const rApronMid = (rApronInner + rApronOuter) * 0.5;
  const postAng = -Math.PI * 0.72;
  const postX = Math.cos(postAng) * (rWallMid + 0.015 * S);
  const postZ = Math.sin(postAng) * (rWallMid + 0.015 * S);
  const grateY = copingTopY + 0.24 * S;
  const rGrate = rBowlInner * 0.82;
  const rLog = 0.036 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.32);

  const L = strictLayout({
    S,
    rPitOuter,
    wallThick,
    rBowlInner,
    rWallMid,
    apronH,
    wallBaseY,
    courseCount,
    courseH,
    wallH,
    wallTopY,
    copingH,
    copingTopY,
    bowlFloorY,
    rApronInner,
    rApronOuter,
    rApronMid,
    postX,
    postZ,
    grateY,
    rGrate,
    rLog,
    smooth,
    hasGrillGrate,
    hasPatioApron
  });

  const matStoneA = makeMat('mat_firepit_stone_a', 'stone_mineral', {
    color: pal.stoneA,
    roughness: 0.89,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneB = makeMat('mat_firepit_stone_b', 'stone_mineral', {
    color: pal.stoneB,
    roughness: 0.91,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matCoping = makeMat('mat_firepit_coping', 'stone_mineral', {
    color: pal.coping,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matMortar = makeMat('mat_firepit_mortar', 'stone_mineral', {
    color: pal.mortar,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_firepit_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_firepit_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_firepit_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matChar = makeMat('mat_firepit_char', 'wood_natural', {
    color: pal.char,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matAsh = makeMat('mat_firepit_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0
  });
  const matEmber = makeMat('mat_firepit_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.28,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_firepit_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.02,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerMaterialEffect(matEmber, { pulseHz: 1.35, pulseAmpRange: [0.84, 1.18] });
  registerMaterialEffect(matFlame, { pulseHz: 2.4, pulseAmpRange: [0.88, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_sandstone;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_firepit_stone_a) matByName.mat_firepit_stone_a.color.set(p.stoneA);
    if (matByName.mat_firepit_stone_b) matByName.mat_firepit_stone_b.color.set(p.stoneB);
    if (matByName.mat_firepit_coping) matByName.mat_firepit_coping.color.set(p.coping);
    if (matByName.mat_firepit_mortar) matByName.mat_firepit_mortar.color.set(p.mortar);
    if (matByName.mat_firepit_iron) matByName.mat_firepit_iron.color.set(p.iron);
    if (matByName.mat_firepit_brass) matByName.mat_firepit_brass.color.set(p.brass);
    if (matByName.mat_firepit_wood) matByName.mat_firepit_wood.color.set(p.wood);
    if (matByName.mat_firepit_char) matByName.mat_firepit_char.color.set(p.char);
    if (matByName.mat_firepit_ash) matByName.mat_firepit_ash.color.set(p.ash);
    if (matByName.mat_firepit_ember) {
      matByName.mat_firepit_ember.color.set(eHex);
      setDayEmissive(matByName.mat_firepit_ember, eHex, 0.38);
      setNightEmissive(matByName.mat_firepit_ember, eHex, 1.65);
    }
    if (matByName.mat_firepit_flame) {
      matByName.mat_firepit_flame.color.set(fHex);
      setDayEmissive(matByName.mat_firepit_flame, fHex, 0.48);
      setNightEmissive(matByName.mat_firepit_flame, fHex, 1.85);
    }
  });

  const pitBodyGroup = makeGroup('firepit_masonry_group');
  animGroup.add(pitBodyGroup);

  const apronGroup = makeGroup('patio_apron_group');
  if (L.hasPatioApron) {
    animGroup.add(apronGroup);

    const bedGeo = makeLatheProfile([
      [0, 0],
      [L.rApronOuter - 0.015 * S, 0],
      [L.rApronOuter, 0.012 * S],
      [L.rApronOuter - 0.012 * S, L.apronH * 0.72],
      [0, L.apronH * 0.72]
    ], 24);
    const bedMesh = markNamedPart(makeMesh('patio_mortar_bed', bedGeo, matMortar));
    apronGroup.add(bedMesh);
    bedGeo.dispose();

    const paverCount = 10;
    const paverArcW = (2 * Math.PI * L.rApronMid / paverCount) * 0.88;
    const paverDepth = (L.rApronOuter - L.rApronInner) * 0.92;
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(paverArcW, L.apronH * 0.96, paverDepth, 0.014 * S, 1, L.smooth));
    for (let i = 0; i < paverCount; i++) {
      const ang = (i / paverCount) * Math.PI * 2 + 0.14;
      const matPaver = i % 2 === 0 ? matStoneA : matStoneB;
      const paver = makeMesh(`patio_flagstone_${i + 1}`, paverGeo, matPaver);
      const yJitter = (rand() - 0.5) * 0.005 * S;
      paver.position.set(
        Math.cos(ang) * L.rApronMid,
        L.apronH * 0.52 + yJitter,
        Math.sin(ang) * L.rApronMid
      );
      paver.rotation.set(
        (rand() - 0.5) * 0.025,
        -ang + Math.PI * 0.5,
        (rand() - 0.5) * 0.025
      );
      apronGroup.add(paver);
    }
    paverGeo.dispose();

    const rackAng = Math.PI * 0.22;
    const rackDist = L.rPitOuter + 0.20 * S;
    const rackGroup = markNamedPart(makeGroup('firewood_cradle_group'));
    rackGroup.position.set(Math.cos(rackAng) * rackDist, L.apronH, Math.sin(rackAng) * rackDist);
    rackGroup.rotation.y = -rackAng + Math.PI * 0.5;
    apronGroup.add(rackGroup);

    const rackW = 0.26 * S;
    const rackD = 0.18 * S;
    const rackH = 0.19 * S;
    const barR = 0.011 * S;
    for (const sx of [-1, 1]) {
      const xPos = sx * rackW * 0.44;
      makeStrutBetween(`rack_base_${sx > 0 ? 'l' : 'r'}`, [xPos, barR, -rackD * 0.5], [xPos, barR, rackD * 0.5], barR, matIron, { parent: rackGroup, embed: 0.006 * S });
      makeStrutBetween(`rack_post_f_${sx > 0 ? 'l' : 'r'}`, [xPos, barR, rackD * 0.45], [xPos * 1.14, rackH, rackD * 0.45], barR, matIron, { parent: rackGroup, embed: 0.006 * S });
      makeStrutBetween(`rack_post_b_${sx > 0 ? 'l' : 'r'}`, [xPos, barR, -rackD * 0.45], [xPos * 1.14, rackH, -rackD * 0.45], barR, matIron, { parent: rackGroup, embed: 0.006 * S });
    }
    makeStrutBetween('rack_tie_f', [-rackW * 0.46, barR * 1.4, rackD * 0.45], [rackW * 0.46, barR * 1.4, rackD * 0.45], barR * 0.9, matIron, { parent: rackGroup, embed: 0.008 * S });
    makeStrutBetween('rack_tie_b', [-rackW * 0.46, barR * 1.4, -rackD * 0.45], [rackW * 0.46, barR * 1.4, -rackD * 0.45], barR * 0.9, matIron, { parent: rackGroup, embed: 0.008 * S });

    const rStackLog = 0.032 * S;
    const logLen = rackD * 1.42;
    const stackLogGeo = makeTaperedTube(
      [[0, 0, -logLen * 0.5], [0.004 * S, 0.003 * S, 0], [0, 0, logLen * 0.5]],
      [rStackLog * 0.96, rStackLog * 1.04, rStackLog * 0.94],
      8, 8, { capEnds: true }
    );
    const yRow1 = barR * 2.0 + rStackLog;
    const yRow2 = yRow1 + rStackLog * Math.sqrt(3);
    const logSlots = [
      [-2 * rStackLog, yRow1],
      [0, yRow1],
      [2 * rStackLog, yRow1],
      [-rStackLog, yRow2],
      [rStackLog, yRow2]
    ];
    for (let li = 0; li < logSlots.length; li++) {
      const [lx, ly] = logSlots[li];
      const logMesh = makeMesh(`stacked_firewood_${li + 1}`, stackLogGeo, li % 2 === 0 ? matWood : matChar);
      logMesh.position.set(lx, ly, (rand() - 0.5) * 0.015 * S);
      logMesh.rotation.z = (rand() - 0.5) * 0.25;
      rackGroup.add(logMesh);
    }
    stackLogGeo.dispose();

    const pokerBase = [-L.rPitOuter - 0.14 * S, L.apronH + 0.012 * S, L.rPitOuter * 0.55];
    const pokerTop = [-L.rPitOuter * 0.86, L.wallTopY + L.copingH * 0.72, L.rPitOuter * 0.36];
    const pokerShaft = markNamedPart(makeStrutBetween('hearth_fire_poker', pokerBase, pokerTop, 0.010 * S, matIron, { parent: apronGroup, embed: 0.008 * S }));
    const pokerGripGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.012 * S], [0.021 * S, 0.055 * S], [0.017 * S, 0.105 * S], [0, 0.115 * S]
    ], 10);
    const pokerGrip = makeMesh('hearth_poker_grip', pokerGripGeo, matWood);
    pokerGrip.position.set(pokerTop[0], pokerTop[1] - 0.02 * S, pokerTop[2]);
    pokerGrip.quaternion.copy(pokerShaft.quaternion);
    apronGroup.add(pokerGrip);
    pokerGripGeo.dispose();
  }

  const coreWallGeo = makeLatheProfile([
    [0, L.wallBaseY],
    [L.rWallMid + 0.022 * S, L.wallBaseY],
    [L.rWallMid + 0.022 * S, L.wallTopY - 0.012 * S],
    [L.rBowlInner + 0.012 * S, L.wallTopY - 0.012 * S],
    [L.rBowlInner + 0.012 * S, L.bowlFloorY],
    [0, L.bowlFloorY]
  ], 24);
  const coreWallMesh = markNamedPart(makeMesh('firepit_mortar_core', coreWallGeo, matMortar));
  pitBodyGroup.add(coreWallMesh);
  coreWallGeo.dispose();

  const blocksPerCourse = 10;
  const blockArcW = (2 * Math.PI * L.rWallMid / blocksPerCourse) * 0.94;
  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockArcW, L.courseH * 0.94, L.wallThick * 0.96, 0.018 * S, 1, L.smooth));
  for (let c = 0; c < L.courseCount; c++) {
    const cy = L.wallBaseY + (c + 0.5) * L.courseH;
    const phase = (c % 2) * (Math.PI / blocksPerCourse);
    for (let i = 0; i < blocksPerCourse; i++) {
      const ang = (i / blocksPerCourse) * Math.PI * 2 + phase;
      const rJitter = (rand() - 0.5) * 0.010 * S;
      const rPos = L.rWallMid + rJitter;
      const matBlock = (i + c) % 3 === 0 ? matStoneB : matStoneA;
      const block = makeMesh(`masonry_stone_c${c + 1}_${i + 1}`, blockGeo, matBlock);
      block.position.set(Math.cos(ang) * rPos, cy, Math.sin(ang) * rPos);
      block.rotation.set(
        (rand() - 0.5) * 0.032,
        -ang + Math.PI * 0.5,
        (rand() - 0.5) * 0.032
      );
      pitBodyGroup.add(block);
    }
  }
  blockGeo.dispose();

  const copingCount = 8;
  const rCopingMid = L.rWallMid + 0.010 * S;
  const copingW = (2 * Math.PI * rCopingMid / copingCount) * 0.96;
  const copingD = L.wallThick + 0.056 * S;
  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingW, L.copingH, copingD, 0.016 * S, 1, L.smooth));
  for (let i = 0; i < copingCount; i++) {
    const ang = (i / copingCount) * Math.PI * 2 + Math.PI / copingCount;
    const slab = makeMesh(`coping_slab_${i + 1}`, copingGeo, matCoping);
    slab.position.set(Math.cos(ang) * rCopingMid, L.wallTopY + L.copingH * 0.5, Math.sin(ang) * rCopingMid);
    slab.rotation.set(
      (rand() - 0.5) * 0.016,
      -ang + Math.PI * 0.5,
      (rand() - 0.5) * 0.016
    );
    pitBodyGroup.add(slab);
  }
  copingGeo.dispose();

  const basinGeo = makeLatheProfile([
    [0, L.bowlFloorY - 0.015 * S],
    [L.rBowlInner - 0.018 * S, L.bowlFloorY - 0.015 * S],
    [L.rBowlInner + 0.008 * S, L.wallTopY],
    [L.rBowlInner + 0.034 * S, L.copingTopY + 0.008 * S],
    [L.rBowlInner + 0.034 * S, L.copingTopY + 0.020 * S],
    [L.rBowlInner - 0.012 * S, L.copingTopY + 0.020 * S],
    [L.rBowlInner - 0.030 * S, L.bowlFloorY + 0.016 * S],
    [0, L.bowlFloorY + 0.016 * S]
  ], 24);
  const basinMesh = markNamedPart(makeMesh('iron_fire_basin', basinGeo, matIron));
  pitBodyGroup.add(basinMesh);
  basinGeo.dispose();

  const rHoop = L.rPitOuter + 0.014 * S;
  const hoopY = L.wallBaseY + L.wallH * 0.52;
  const hoopGeo = new THREE.TorusGeometry(rHoop, 0.016 * S, 8, 28);
  hoopGeo.rotateX(Math.PI * 0.5);
  const hoopMesh = markNamedPart(makeMesh('iron_tension_hoop', hoopGeo, matIron));
  hoopMesh.position.set(0, hoopY, 0);
  pitBodyGroup.add(hoopMesh);
  hoopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let ri = 0; ri < 12; ri++) {
    const ang = (ri / 12) * Math.PI * 2;
    const rivet = makeMesh(`hoop_rivet_${ri + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (rHoop + 0.013 * S), hoopY, Math.sin(ang) * (rHoop + 0.013 * S));
    pitBodyGroup.add(rivet);
  }
  rivetGeo.dispose();

  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`hearth_handle_plate_${tag}`, ringMountGeo, matBrass);
    mount.position.set(sx * (rHoop + 0.008 * S), hoopY, 0);
    pitBodyGroup.add(mount);

    const ring = markNamedPart(makeMesh(`hearth_carry_ring_${tag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (rHoop + 0.028 * S), hoopY - 0.036 * S, 0);
    pitBodyGroup.add(ring);
  }
  ringMountGeo.dispose();
  ringGeo.dispose();

  const plaquePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.082 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const plaquePlate = markNamedPart(makeMesh('front_hearth_plaque', plaquePlateGeo, matBrass));
  plaquePlate.position.set(0, hoopY, rHoop + 0.010 * S);
  pitBodyGroup.add(plaquePlate);
  plaquePlateGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_firepit_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(52, h * 0.72);
    ctx2d.quadraticCurveTo(34, h * 0.45, 52, h * 0.24);
    ctx2d.quadraticCurveTo(70, h * 0.45, 52, h * 0.72);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF0CC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH', w * 0.58, h * 0.52, w * 0.54);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.25, transparent: false });

  mountSurfaceDecal('hearth_plaque_badge', plaquePlate, matPlaqueDecal, [0.155 * S, 0.064 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: pitBodyGroup
  });

  const ashGeo = makeSmoothBlob(L.rBowlInner * 0.88, {
    wSeg: 14, hSeg: 8, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: 0.16, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('firepit_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.bowlFloorY + 0.032 * S, 0);
  pitBodyGroup.add(ashMesh);
  ashGeo.dispose();

  const emberBedGeo = makeSmoothBlob(L.rBowlInner * 0.58, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 4.2, scaleX: 1.0, scaleY: 0.22, scaleZ: 1.0, seed: 23
  });
  const emberBed = markNamedPart(makeMesh('firepit_ember_mound', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.bowlFloorY + 0.052 * S, 0);
  pitBodyGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)));
  for (let ci = 0; ci < 6; ci++) {
    const ang = (ci / 6) * Math.PI * 2 + 0.35;
    const rad = L.rBowlInner * (0.28 + (ci % 2) * 0.22);
    const coal = makeMesh(`glowing_coal_${ci + 1}`, coalGeo, ci % 2 === 0 ? matEmber : matChar, false);
    coal.position.set(Math.cos(ang) * rad, L.bowlFloorY + 0.062 * S, Math.sin(ang) * rad);
    coal.rotation.set(ci * 0.7, ci * 1.1, ci * 0.4);
    pitBodyGroup.add(coal);
  }
  coalGeo.dispose();

  const fireLogCount = 5;
  const fireLogGeo = makeTaperedTube(
    [[0, 0, 0], [0.008 * S, 0.11 * S, 0.006 * S], [0, 0.24 * S, 0]],
    [L.rLog * 1.12, L.rLog * 0.96, L.rLog * 0.76],
    8, 8, { capEnds: true }
  );
  for (let fi = 0; fi < fireLogCount; fi++) {
    const ang = (fi / fireLogCount) * Math.PI * 2 + 0.2;
    const rFoot = L.rBowlInner * 0.58;
    const log = makeMesh(`campfire_log_${fi + 1}`, fireLogGeo, fi % 2 === 0 ? matChar : matWood);
    log.position.set(Math.cos(ang) * rFoot, L.bowlFloorY + 0.035 * S, Math.sin(ang) * rFoot);
    log.rotation.order = 'YXZ';
    log.rotation.y = -ang + Math.PI * 0.5;
    log.rotation.x = -0.82 - (fi % 2) * 0.08;
    pitBodyGroup.add(log);
  }
  fireLogGeo.dispose();

  const flameSpecs = [
    { name: 'flame_tongue_center', x: 0, z: 0, h: 0.24 * S, r: 0.068 * S, tiltX: 0.08, tiltZ: -0.06 },
    { name: 'flame_tongue_l', x: 0.055 * S, z: 0.035 * S, h: 0.17 * S, r: 0.048 * S, tiltX: -0.14, tiltZ: 0.18 },
    { name: 'flame_tongue_r', x: -0.052 * S, z: -0.032 * S, h: 0.16 * S, r: 0.046 * S, tiltX: 0.16, tiltZ: -0.16 }
  ];
  for (const fs of flameSpecs) {
    const fGeo = makeLatheProfile([
      [0, 0],
      [fs.r * 0.86, fs.h * 0.18],
      [fs.r, fs.h * 0.36],
      [fs.r * 0.68, fs.h * 0.65],
      [fs.r * 0.24, fs.h * 0.88],
      [0, fs.h]
    ], 12);
    const fMesh = markNamedPart(makeMesh(fs.name, fGeo, matFlame, false));
    fMesh.position.set(fs.x, L.bowlFloorY + 0.068 * S, fs.z);
    fMesh.rotation.set(fs.tiltX, 0, fs.tiltZ);
    pitBodyGroup.add(fMesh);
    fGeo.dispose();
  }

  let gratePivot = null;
  if (L.hasGrillGrate) {
    const postBotY = L.wallTopY - 0.02 * S;
    const postTopY = L.grateY + 0.12 * S;
    const postCollarGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const postCollar = makeMesh('grill_post_collar', postCollarGeo, matBrass);
    postCollar.position.set(L.postX, L.copingTopY - 0.006 * S, L.postZ);
    pitBodyGroup.add(postCollar);
    postCollarGeo.dispose();

    markNamedPart(makeStrutBetween(
      'grill_support_post',
      [L.postX, postBotY, L.postZ],
      [L.postX, postTopY, L.postZ],
      0.018 * S,
      matIron,
      { parent: pitBodyGroup, embed: 0.01 * S }
    ));

    const finialGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const finial = makeMesh('grill_post_finial', finialGeo, matBrass);
    finial.position.set(L.postX, postTopY + 0.012 * S, L.postZ);
    pitBodyGroup.add(finial);
    finialGeo.dispose();

    gratePivot = markNamedPart(mountPivotAtLocal('grate_pivot', animGroup, [L.postX, L.grateY, L.postZ], {
      role: 'grill_swing_arm',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-95, 95] }
    }));

    const sleeveGeo = makeLatheProfile([
      [0, -0.045 * S], [0.030 * S, -0.045 * S], [0.030 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const sleeve = makeMesh('grate_pivot_sleeve', sleeveGeo, matBrass);
    gratePivot.add(sleeve);
    sleeveGeo.dispose();

    const grateCenterX = -L.postX;
    const grateCenterZ = -L.postZ;
    const armLen = Math.hypot(grateCenterX, grateCenterZ);
    const dirX = grateCenterX / armLen;
    const dirZ = grateCenterZ / armLen;
    const rimEdgeX = grateCenterX - dirX * L.rGrate;
    const rimEdgeZ = grateCenterZ - dirZ * L.rGrate;

    makeStrutBetween(
      'grate_swing_arm',
      [0, 0, 0],
      [rimEdgeX, 0, rimEdgeZ],
      0.013 * S,
      matIron,
      { parent: gratePivot, embed: 0.014 * S }
    );

    const grateRingGeo = new THREE.TorusGeometry(L.rGrate, 0.012 * S, 8, 24);
    grateRingGeo.rotateX(Math.PI * 0.5);
    const grateRing = markNamedPart(makeMesh('cooking_grate_ring', grateRingGeo, matIron));
    grateRing.position.set(grateCenterX, 0, grateCenterZ);
    gratePivot.add(grateRing);
    grateRingGeo.dispose();

    const barCount = 5;
    for (let bi = 0; bi < barCount; bi++) {
      const u = ((bi / (barCount - 1)) - 0.5) * 1.55;
      const offset = u * L.rGrate;
      const halfChord = Math.sqrt(Math.max(0.001, L.rGrate * L.rGrate - offset * offset));
      makeStrutBetween(
        `cooking_grate_bar_${bi + 1}`,
        [grateCenterX - halfChord, 0.002 * S, grateCenterZ + offset],
        [grateCenterX + halfChord, 0.002 * S, grateCenterZ + offset],
        0.0065 * S,
        matIron,
        { parent: gratePivot, embed: 0.008 * S }
      );
    }
    makeStrutBetween(
      'cooking_grate_crossbar',
      [grateCenterX, -0.007 * S, grateCenterZ - L.rGrate * 0.94],
      [grateCenterX, -0.007 * S, grateCenterZ + L.rGrate * 0.94],
      0.007 * S,
      matIron,
      { parent: gratePivot, embed: 0.008 * S }
    );

    const handleTipX = grateCenterX + dirX * (L.rGrate + 0.14 * S);
    const handleTipZ = grateCenterZ + dirZ * (L.rGrate + 0.14 * S);
    const handleStem = makeStrutBetween(
      'grate_handle_stem',
      [grateCenterX + dirX * L.rGrate, 0, grateCenterZ + dirZ * L.rGrate],
      [handleTipX, 0.012 * S, handleTipZ],
      0.009 * S,
      matIron,
      { parent: gratePivot, embed: 0.010 * S }
    );
    const handleGripGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0.010 * S], [0.020 * S, 0.048 * S], [0.016 * S, 0.088 * S], [0, 0.096 * S]
    ], 10);
    const handleGrip = makeMesh('grate_wood_handle', handleGripGeo, matWood);
    handleGrip.position.set(handleTipX, 0.012 * S, handleTipZ);
    handleGrip.quaternion.copy(handleStem.quaternion);
    gratePivot.add(handleGrip);
    handleGripGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.bowlFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  if (gratePivot) {
    addSocket('top_stack', gratePivot, [-L.postX, 0.014 * S, -L.postZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    addSocket('top_stack', animGroup, [0, L.copingTopY, L.rWallMid], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('slot_1', animGroup, [L.rApronMid * 0.72, L.apronH, L.rApronMid * 0.68], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(pitBodyGroup, {
    name: 'col_firepit_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasPatioApron) {
    addAutoCollider(apronGroup, {
      name: 'col_patio_apron',
      type: 'box',
      parentNode: animGroup,
      layer: 'terrain'
    });
  }
  if (gratePivot) {
    addAutoCollider(gratePivot, {
      name: 'col_grill_grate',
      type: 'box',
      parentNode: gratePivot,
      layer: 'mechanism'
    });
  }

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