// Asset: camping_campfire | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy vinyl-chibi camping campfire with river-stone ring, teepee logs, stylized flames,
// optional timber cooking tripod + swinging cast-iron kettle, and fireside seating log & firewood stack.

export const meta = {
  id: 'camping_campfire',
  name: 'Camping Campfire',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'warmth_zone', 'customizable_colorway'],
  sceneTags: ['camping', 'campfire', 'outdoor', 'firepit', 'cooking', 'survival', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex anchor above the firepit or tripod for smoke VFX or hanging lanterns',
    slot_1: 'Center hearth anchor above the flames for cooking props or fire VFX',
    slot_2: 'Fireside seating or rim anchor for camp mugs, bowls, or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'woodland_hearth',
      options: ['woodland_hearth', 'alpine_granite', 'desert_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.78,
      step: 0.02
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSeatingLogs: {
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
      label: 'Cozy Woodland Campfire',
      values: {
        colorway: 'woodland_hearth',
        accentColor: '',
        pitRadius: 0.58,
        hasCookingTripod: true,
        hasSeatingLogs: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Minimal Trail Firepit',
      values: {
        colorway: 'alpine_granite',
        accentColor: '',
        pitRadius: 0.44,
        hasCookingTripod: false,
        hasSeatingLogs: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Basecamp Cooking Hearth',
      values: {
        colorway: 'woodland_hearth',
        accentColor: '',
        pitRadius: 0.76,
        hasCookingTripod: true,
        hasSeatingLogs: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Starlight Ember Campfire',
      values: {
        colorway: 'alpine_granite',
        accentColor: '#FF7A1A',
        pitRadius: 0.62,
        hasCookingTripod: true,
        hasSeatingLogs: false,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Desert Marshmallow Pit',
      values: {
        colorway: 'desert_sandstone',
        accentColor: '#FF9E2C',
        pitRadius: 0.54,
        hasCookingTripod: false,
        hasSeatingLogs: true,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'canvas_dome_tent',
    'brass_camp_lantern',
    'folding_camp_chair',
    'wooden_picnic_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['woodland_hearth', 'alpine_granite', 'desert_sandstone'], 'woodland_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.44, 0.78, 0.58);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const hasSeatingLogs = options.hasSeatingLogs !== undefined ? Boolean(options.hasSeatingLogs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, hasCookingTripod, hasSeatingLogs, nightMode, scale: scaleVal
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
    woodland_hearth: {
      stoneA: '#7B828C',
      stoneB: '#666E78',
      soil: '#3D3530',
      bark: '#6E4726',
      cutWood: '#C9965B',
      charWood: '#2F2927',
      leather: '#5A3A22',
      iron: '#3A414A',
      brass: '#D4A24C',
      enamel: '#C93B4B',
      ember: '#E65319',
      flameOuter: '#FF8A1F',
      flameInner: '#FFE066'
    },
    alpine_granite: {
      stoneA: '#8D96A3',
      stoneB: '#6B7482',
      soil: '#36383E',
      bark: '#5E422C',
      cutWood: '#D2A875',
      charWood: '#2A2C30',
      leather: '#4E3422',
      iron: '#333A44',
      brass: '#C99B49',
      enamel: '#2F6FD6',
      ember: '#E04818',
      flameOuter: '#FF7B1A',
      flameInner: '#FFF08A'
    },
    desert_sandstone: {
      stoneA: '#B88960',
      stoneB: '#9E6E49',
      soil: '#524136',
      bark: '#7B502F',
      cutWood: '#D8AC72',
      charWood: '#362D29',
      leather: '#6A4125',
      iron: '#433F3D',
      brass: '#DCA84A',
      enamel: '#3B8C5A',
      ember: '#EB5E1A',
      flameOuter: '#FF9E2C',
      flameInner: '#FFE878'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.woodland_hearth;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const stoneCount = rPit >= 0.66 * S ? 12 : 10;
  const rStone = clamp((Math.PI * rPit / stoneCount) * 0.96, 0.085 * S, 0.145 * S, 0.115 * S);
  const stoneH = rStone * 1.18;
  const ashH = 0.075 * S;
  const rEmber = rPit * 0.64;
  const rLog = 0.052 * S;
  const logLen = rPit * 1.18;
  const tripodBaseR = rPit + rStone + 0.16 * S;
  const tripodApexY = 1.18 * S + (pitRadius - 0.58) * 0.35 * S;
  const rPole = 0.032 * S;
  const rKettle = 0.17 * S;
  const kettleH = 0.21 * S;
  const kettleHangDrop = tripodApexY - (ashH + 0.44 * S) - kettleH;
  const benchDist = rPit + rStone + 0.46 * S;
  const benchLen = 0.86 * S;
  const rBenchLog = 0.115 * S;
  const benchCenterY = 0.19 * S;
  const stackDist = rPit + rStone + 0.42 * S;
  const rStackLog = 0.056 * S;

  const L = strictLayout({
    S,
    rPit,
    stoneCount,
    rStone,
    stoneH,
    ashH,
    rEmber,
    rLog,
    logLen,
    tripodBaseR,
    tripodApexY,
    rPole,
    rKettle,
    kettleH,
    kettleHangDrop,
    benchDist,
    benchLen,
    rBenchLog,
    benchCenterY,
    stackDist,
    rStackLog
  });

  const matSoil = makeMat('mat_campfire_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneA = makeMat('mat_campfire_stone_a', 'stone_mineral', {
    color: pal.stoneA, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneB = makeMat('mat_campfire_stone_b', 'stone_mineral', {
    color: pal.stoneB, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBark = makeMat('mat_campfire_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matCutWood = makeMat('mat_campfire_cutwood', 'wood_natural', {
    color: pal.cutWood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matCharWood = makeMat('mat_campfire_charwood', 'wood_natural', {
    color: pal.charWood, roughness: 0.84, metalness: 0.03, microKind: 'bark'
  });
  const matLeather = makeMat('mat_campfire_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_campfire_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_campfire_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEnamel = makeMat('mat_campfire_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.16, metalness: 0.12
  });
  const matMarshmallow = makeMat('mat_campfire_marshmallow', 'organic_skin', {
    color: '#FFF4DF', roughness: 0.52, metalness: 0.0
  });
  const matCoffee = makeMat('mat_campfire_coffee', 'primary_surface', {
    color: '#3B2314', roughness: 0.14, metalness: 0.05
  });
  const matEmber = makeMat('mat_campfire_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.72,
    metalness: 0.04,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.75 : 0.55,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_campfire_flame_outer', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.18,
    metalness: 0.0,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.65 : 0.60,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.60,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameInner = makeMat('mat_campfire_flame_inner', 'emissive_core', {
    color: pal.flameInner,
    roughness: 0.14,
    metalness: 0.0,
    emissive: pal.flameInner,
    emissiveIntensity: nightMode ? 1.95 : 0.75,
    dayEmissive: pal.flameInner,
    dayEmissiveIntensity: 0.75,
    nightEmissive: pal.flameInner,
    nightEmissiveIntensity: 1.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.woodland_hearth;
    const fHex = rHex(applied.accentColor, p.flameOuter);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_campfire_soil) matByName.mat_campfire_soil.color.set(p.soil);
    if (matByName.mat_campfire_stone_a) matByName.mat_campfire_stone_a.color.set(p.stoneA);
    if (matByName.mat_campfire_stone_b) matByName.mat_campfire_stone_b.color.set(p.stoneB);
    if (matByName.mat_campfire_bark) matByName.mat_campfire_bark.color.set(p.bark);
    if (matByName.mat_campfire_cutwood) matByName.mat_campfire_cutwood.color.set(p.cutWood);
    if (matByName.mat_campfire_charwood) matByName.mat_campfire_charwood.color.set(p.charWood);
    if (matByName.mat_campfire_leather) matByName.mat_campfire_leather.color.set(p.leather);
    if (matByName.mat_campfire_iron) matByName.mat_campfire_iron.color.set(p.iron);
    if (matByName.mat_campfire_brass) matByName.mat_campfire_brass.color.set(p.brass);
    if (matByName.mat_campfire_enamel) matByName.mat_campfire_enamel.color.set(p.enamel);
    if (matByName.mat_campfire_ember) {
      matByName.mat_campfire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_campfire_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_campfire_ember, eHex, 1.75);
    }
    if (matByName.mat_campfire_flame_outer) {
      matByName.mat_campfire_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_campfire_flame_outer, fHex, 0.60);
      setNightEmissive(matByName.mat_campfire_flame_outer, fHex, 1.65);
    }
    if (matByName.mat_campfire_flame_inner) {
      matByName.mat_campfire_flame_inner.color.set(p.flameInner);
      setDayEmissive(matByName.mat_campfire_flame_inner, p.flameInner, 0.75);
      setNightEmissive(matByName.mat_campfire_flame_inner, p.flameInner, 1.95);
    }
  });

  // ---- 1. Primary Firepit: Ash Bed, Glowing Ember Bed & River-Stone Ring ----
  const pitGroup = makeGroup('campfire_pit_group');
  animGroup.add(pitGroup);

  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.rPit + L.rStone * 0.45, 0],
    [L.rPit + L.rStone * 0.35, L.ashH * 0.45],
    [L.rPit * 0.85, L.ashH * 0.85],
    [L.rPit * 0.45, L.ashH],
    [0, L.ashH * 1.05]
  ], 18);
  const ashMesh = markNamedPart(makeMesh('firepit_ash_bed', ashGeo, matSoil));
  pitGroup.add(ashMesh);
  ashGeo.dispose();

  const emberBedGeo = makeSmoothBlob(L.rEmber, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const emberBed = markNamedPart(makeMesh('firepit_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.ashH * 0.72, 0);
  pitGroup.add(emberBed);
  emberBedGeo.dispose();

  const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.042 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const dist = L.rEmber * (0.28 + (i % 2) * 0.34);
    const nugget = makeMesh(`ember_coal_${i + 1}`, nuggetGeo, i % 2 === 0 ? matEmber : matCharWood, false);
    nugget.position.set(Math.cos(ang) * dist, L.ashH * 0.96, Math.sin(ang) * dist);
    nugget.rotation.set(rand() * 0.8, rand() * Math.PI, rand() * 0.8);
    nugget.scale.set(1.15, 0.65, 0.92);
    pitGroup.add(nugget);
  }
  nuggetGeo.dispose();

  for (let i = 0; i < L.stoneCount; i++) {
    const ang = (i / L.stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.06;
    const radialJitter = (rand() - 0.5) * 0.024 * S;
    const sx = 1.05 + rand() * 0.28;
    const sy = 0.72 + rand() * 0.26;
    const sz = 0.88 + rand() * 0.24;
    const stoneGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rStone, {
      wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + i * 7
    }));
    const stone = makeMesh(`stone_ring_${i + 1}`, stoneGeo, i % 2 === 0 ? matStoneA : matStoneB);
    const px = Math.cos(ang) * (L.rPit + radialJitter);
    const pz = Math.sin(ang) * (L.rPit + radialJitter);
    stone.position.set(px, L.rStone * sy * 0.62, pz);
    stone.rotation.set((rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.12);
    pitGroup.add(stone);
    stoneGeo.dispose();
  }

  // ---- 2. Crossed Teepee Firewood Logs & Sleeper Logs ----
  for (let i = 0; i < 2; i++) {
    const ang = i * Math.PI * 0.52 + 0.35;
    const halfSpan = L.rEmber * 0.92;
    const dx = Math.cos(ang) * halfSpan;
    const dz = Math.sin(ang) * halfSpan;
    const sleeperGeo = makeTaperedTube([
      [-dx, L.ashH + L.rLog * 0.45, -dz],
      [0, L.ashH + L.rLog * 0.65, 0],
      [dx, L.ashH + L.rLog * 0.45, dz]
    ], [L.rLog * 0.92, L.rLog * 0.86, L.rLog * 0.95], 8, 8);
    const sleeper = makeMesh(`campfire_sleeper_log_${i + 1}`, sleeperGeo, matCharWood);
    pitGroup.add(sleeper);
    sleeperGeo.dispose();
  }

  const teepeeCount = 5;
  for (let i = 0; i < teepeeCount; i++) {
    const ang = (i / teepeeCount) * Math.PI * 2 + 0.22;
    const baseR = L.rPit * 0.84;
    const tipR = 0.055 * S;
    const baseX = Math.cos(ang) * baseR;
    const baseZ = Math.sin(ang) * baseR;
    const midX = Math.cos(ang + 0.08) * (baseR * 0.48);
    const midZ = Math.sin(ang + 0.08) * (baseR * 0.48);
    const tipX = Math.cos(ang + 0.18) * tipR;
    const tipZ = Math.sin(ang + 0.18) * tipR;
    const tipY = L.ashH + 0.29 * S + (i % 2) * 0.035 * S;

    const logGeo = makeTaperedTube([
      [baseX, L.ashH * 0.55 + L.rLog * 0.5, baseZ],
      [midX, L.ashH + 0.16 * S, midZ],
      [tipX, tipY, tipZ]
    ], [L.rLog, L.rLog * 0.92, L.rLog * 0.72], 10, 8);
    const logMesh = makeMesh(`campfire_log_${i + 1}`, logGeo, i % 3 === 0 ? matCharWood : matBark);
    pitGroup.add(logMesh);
    logGeo.dispose();

    const endCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLog * 0.86, 0],
      [L.rLog * 0.82, 0.012 * S],
      [0, 0.014 * S]
    ], 8);
    const endCap = makeMesh(`campfire_log_end_${i + 1}`, endCapGeo, matCutWood);
    endCap.position.set(baseX, L.ashH * 0.55 + L.rLog * 0.5, baseZ);
    endCap.lookAt(midX, L.ashH + 0.16 * S, midZ);
    endCap.rotateX(-Math.PI * 0.5);
    pitGroup.add(endCap);
    endCapGeo.dispose();
  }

  // ---- 3. Stylized Vinyl-Chibi Flame Cluster (core_pivot) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ashH + 0.07 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-20, 20] },
    idleMotion: { bobAmpMeters: 0.014 * S, bobHz: 1.8 }
  }));

  const flameConfigs = [
    { pts: [[0, 0, 0], [0.025 * S, 0.14 * S, 0.015 * S], [-0.02 * S, 0.28 * S, -0.01 * S], [0.01 * S, 0.40 * S, 0.005 * S]], rads: [0.085 * S, 0.105 * S, 0.055 * S, 0.004 * S], mat: matFlameOuter, name: 'flame_hero' },
    { pts: [[0.06 * S, 0.01 * S, 0.04 * S], [0.10 * S, 0.12 * S, 0.06 * S], [0.065 * S, 0.23 * S, 0.03 * S], [0.085 * S, 0.31 * S, 0.04 * S]], rads: [0.055 * S, 0.068 * S, 0.034 * S, 0.004 * S], mat: matFlameOuter, name: 'flame_tongue_1' },
    { pts: [[-0.065 * S, 0.01 * S, 0.03 * S], [-0.105 * S, 0.11 * S, 0.05 * S], [-0.075 * S, 0.21 * S, 0.02 * S], [-0.095 * S, 0.29 * S, 0.03 * S]], rads: [0.054 * S, 0.064 * S, 0.032 * S, 0.004 * S], mat: matFlameOuter, name: 'flame_tongue_2' },
    { pts: [[0.02 * S, 0.01 * S, -0.065 * S], [0.04 * S, 0.12 * S, -0.10 * S], [0.01 * S, 0.22 * S, -0.07 * S], [0.03 * S, 0.30 * S, -0.085 * S]], rads: [0.052 * S, 0.062 * S, 0.030 * S, 0.004 * S], mat: matFlameOuter, name: 'flame_tongue_3' },
    { pts: [[-0.025 * S, 0.01 * S, -0.05 * S], [-0.055 * S, 0.10 * S, -0.08 * S], [-0.035 * S, 0.19 * S, -0.055 * S], [-0.05 * S, 0.26 * S, -0.07 * S]], rads: [0.048 * S, 0.058 * S, 0.028 * S, 0.004 * S], mat: matFlameOuter, name: 'flame_tongue_4' },
    { pts: [[0, 0.015 * S, 0.01 * S], [0.015 * S, 0.10 * S, 0.01 * S], [-0.01 * S, 0.20 * S, 0], [0.005 * S, 0.26 * S, 0]], rads: [0.056 * S, 0.064 * S, 0.028 * S, 0.004 * S], mat: matFlameInner, name: 'flame_core_1' },
    { pts: [[-0.03 * S, 0.02 * S, -0.01 * S], [-0.04 * S, 0.09 * S, -0.02 * S], [-0.02 * S, 0.16 * S, -0.01 * S], [-0.03 * S, 0.21 * S, -0.015 * S]], rads: [0.040 * S, 0.045 * S, 0.020 * S, 0.004 * S], mat: matFlameInner, name: 'flame_core_2' }
  ];

  for (const fc of flameConfigs) {
    const fGeo = makeTaperedTube(fc.pts, fc.rads, 10, 8);
    const fMesh = makeMesh(fc.name, fGeo, fc.mat, false);
    corePivot.add(fMesh);
    fGeo.dispose();
  }

  const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
  const sparkPos = [
    [0.07 * S, 0.44 * S, 0.04 * S],
    [-0.08 * S, 0.49 * S, -0.03 * S],
    [0.02 * S, 0.54 * S, -0.06 * S]
  ];
  for (let i = 0; i < sparkPos.length; i++) {
    const spark = makeMesh(`campfire_spark_${i + 1}`, sparkGeo, matFlameInner, false);
    spark.position.set(sparkPos[i][0], sparkPos[i][1], sparkPos[i][2]);
    spark.rotation.set(i * 0.5, i * 0.9, 0.3);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // ---- 4. Structure Knob 1: Timber Cooking Tripod & Swinging Cast-Iron Kettle ----
  let tripodGroup = null;
  let kettlePivot = null;
  if (hasCookingTripod) {
    tripodGroup = makeGroup('campfire_tripod_group');
    animGroup.add(tripodGroup);

    const poleAngles = [Math.PI * 0.16, Math.PI * 0.84, Math.PI * 1.5];
    for (let i = 0; i < 3; i++) {
      const ang = poleAngles[i];
      const bx = Math.cos(ang) * L.tripodBaseR;
      const bz = Math.sin(ang) * L.tripodBaseR;
      const topOvershoot = 0.17 * S;
      const dirX = -bx;
      const dirY = L.tripodApexY;
      const dirZ = -bz;
      const len = Math.hypot(dirX, dirY, dirZ);
      const tx = (dirX / len) * topOvershoot;
      const ty = L.tripodApexY + (dirY / len) * topOvershoot;
      const tz = (dirZ / len) * topOvershoot;
      const midX = bx * 0.5 + (rand() - 0.5) * 0.018 * S;
      const midZ = bz * 0.5 + (rand() - 0.5) * 0.018 * S;

      const poleGeo = makeTaperedTube([
        [bx, 0, bz],
        [midX, L.tripodApexY * 0.5, midZ],
        [0, L.tripodApexY, 0],
        [tx, ty, tz]
      ], [L.rPole * 1.15, L.rPole, L.rPole * 0.88, L.rPole * 0.76], 12, 8);
      const poleMesh = markNamedPart(makeMesh(`tripod_pole_${i + 1}`, poleGeo, matBark));
      tripodGroup.add(poleMesh);
      poleGeo.dispose();
    }

    const lashGeo = new THREE.TorusGeometry(L.rPole * 2.15, 0.018 * S, 8, 16);
    for (let li = 0; li < 3; li++) {
      const lash = makeMesh(`tripod_lashing_${li + 1}`, lashGeo, matLeather);
      lash.position.set(0, L.tripodApexY - 0.016 * S + li * 0.016 * S, 0);
      lash.rotation.set(Math.PI * 0.5 + (li - 1) * 0.14, 0, (li - 1) * 0.1);
      tripodGroup.add(lash);
    }
    lashGeo.dispose();

    const apexRing = makeMesh('tripod_apex_ring', new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14), matIron);
    apexRing.position.set(0, L.tripodApexY - 0.055 * S, 0);
    tripodGroup.add(apexRing);

    kettlePivot = markNamedPart(mountPivotAtLocal('kettle_pivot', animGroup, [0, L.tripodApexY - 0.055 * S, 0], {
      role: 'kettle_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 3.0, swayHz: 0.65 }
    }));

    const linkCount = 4;
    const chainSpan = Math.max(0.18 * S, L.kettleHangDrop - 0.08 * S);
    const linkStep = chainSpan / linkCount;
    const linkGeo = new THREE.TorusGeometry(linkStep * 0.36, 0.007 * S, 6, 12);
    for (let ci = 0; ci < linkCount; ci++) {
      const link = makeMesh(`kettle_chain_link_${ci + 1}`, linkGeo, matIron);
      link.position.set(0, -(ci + 0.55) * linkStep, 0);
      link.rotation.y = (ci % 2) * (Math.PI * 0.5);
      kettlePivot.add(link);
    }
    linkGeo.dispose();

    const kettleTopY = -chainSpan - 0.075 * S;
    const kettleBotY = kettleTopY - L.kettleH;

    const bailGeo = makeTaperedTube([
      [-L.rKettle * 0.96, kettleTopY - 0.025 * S, 0],
      [-L.rKettle * 0.88, kettleTopY + 0.055 * S, 0],
      [0, kettleTopY + 0.095 * S, 0],
      [L.rKettle * 0.88, kettleTopY + 0.055 * S, 0],
      [L.rKettle * 0.96, kettleTopY - 0.025 * S, 0]
    ], 0.009 * S, 12, 6);
    const bailMesh = makeMesh('kettle_bail_handle', bailGeo, matIron);
    kettlePivot.add(bailMesh);
    bailGeo.dispose();

    const potGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.68, 0],
      [L.rKettle * 0.94, L.kettleH * 0.25],
      [L.rKettle, L.kettleH * 0.56],
      [L.rKettle * 0.92, L.kettleH * 0.86],
      [L.rKettle * 1.04, L.kettleH * 0.94],
      [L.rKettle * 1.02, L.kettleH],
      [0, L.kettleH]
    ], 18);
    const potMesh = markNamedPart(makeMesh('camp_kettle_body', potGeo, matIron));
    potMesh.position.set(0, kettleBotY, 0);
    kettlePivot.add(potMesh);
    potGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0],
      [L.rKettle * 0.96, 0],
      [L.rKettle * 0.98, 0.018 * S],
      [L.rKettle * 0.72, 0.045 * S],
      [L.rKettle * 0.22, 0.058 * S],
      [0, 0.060 * S]
    ], 16);
    const lidMesh = markNamedPart(makeMesh('camp_kettle_lid', lidGeo, matIron));
    lidMesh.position.set(0, kettleTopY - 0.006 * S, 0);
    kettlePivot.add(lidMesh);
    lidGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.014 * S, 0.018 * S],
      [0.028 * S, 0.032 * S],
      [0.022 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 12);
    const knobMesh = makeMesh('kettle_lid_knob', knobGeo, matBrass);
    knobMesh.position.set(0, kettleTopY + 0.046 * S, 0);
    kettlePivot.add(knobMesh);
    knobGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`kettle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
      lug.position.set(sx * (L.rKettle * 0.96), kettleTopY - 0.026 * S, 0);
      kettlePivot.add(lug);

      const rivet = makeMesh(`kettle_lug_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.rKettle * 0.99), kettleTopY - 0.026 * S, 0.014 * S);
      kettlePivot.add(rivet);
    }
    lugGeo.dispose();
    rivetGeo.dispose();
  }

  // ---- 5. Structure Knob 2: Fireside Seating Log, Enamel Mug, Roasting Stick & Firewood Bundle ----
  let seatingGroup = null;
  let slot2Pos = [L.rPit + L.rStone + 0.14 * S, 0.02 * S, 0.18 * S];
  if (hasSeatingLogs) {
    seatingGroup = makeGroup('campfire_seating_group');
    animGroup.add(seatingGroup);

    const benchAngle = Math.PI * 0.68;
    const benchX = Math.cos(benchAngle) * L.benchDist;
    const benchZ = Math.sin(benchAngle) * L.benchDist;
    const benchYaw = -benchAngle + Math.PI * 0.5;

    const benchNode = makeGroup('seating_log_assembly');
    benchNode.position.set(benchX, 0, benchZ);
    benchNode.rotation.y = benchYaw;
    seatingGroup.add(benchNode);

    const benchLogGeo = makeTaperedTube([
      [-L.benchLen * 0.5, L.benchCenterY, 0],
      [0, L.benchCenterY + 0.01 * S, 0.012 * S],
      [L.benchLen * 0.5, L.benchCenterY, 0]
    ], [L.rBenchLog * 1.04, L.rBenchLog, L.rBenchLog * 0.96], 10, 12);
    const benchLog = markNamedPart(makeMesh('seating_log_body', benchLogGeo, matBark));
    benchNode.add(benchLog);
    benchLogGeo.dispose();

    const benchCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBenchLog * 0.92, 0],
      [L.rBenchLog * 0.88, 0.014 * S],
      [0, 0.016 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`seating_log_cap_${sx > 0 ? 'l' : 'r'}`, benchCapGeo, matCutWood);
      cap.position.set(sx * (L.benchLen * 0.5 - 0.006 * S), L.benchCenterY, 0);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      benchNode.add(cap);
    }
    benchCapGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.11 * S, L.rBenchLog * 1.9, 0.016 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const chock = makeMesh(`seating_log_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matBark);
      chock.position.set(sx * (L.benchLen * 0.30), 0.055 * S, 0);
      benchNode.add(chock);
    }
    chockGeo.dispose();

    // Enamel Camp Mug perched on the seating log
    const mugX = L.benchLen * 0.24;
    const mugBaseY = L.benchCenterY + L.rBenchLog * 0.88;
    const rMug = 0.052 * S;
    const mugH = 0.095 * S;
    const mugGeo = makeLatheProfile([
      [0, 0],
      [rMug * 0.94, 0],
      [rMug, 0.012 * S],
      [rMug * 0.98, mugH - 0.01 * S],
      [rMug * 1.05, mugH],
      [0, mugH]
    ], 14);
    const mugMesh = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matEnamel));
    mugMesh.position.set(mugX, mugBaseY, 0);
    benchNode.add(mugMesh);
    mugGeo.dispose();

    const mugRim = makeMesh('camp_mug_rim', new THREE.TorusGeometry(rMug * 1.01, 0.006 * S, 6, 14), matBrass);
    mugRim.position.set(mugX, mugBaseY + mugH, 0);
    mugRim.rotation.x = Math.PI * 0.5;
    benchNode.add(mugRim);

    const coffeeDiscGeo = makeLatheProfile([
      [0, 0],
      [rMug * 0.88, 0],
      [rMug * 0.88, 0.005 * S],
      [0, 0.005 * S]
    ], 12);
    const coffeeDisc = makeMesh('camp_mug_coffee', coffeeDiscGeo, matCoffee);
    coffeeDisc.position.set(mugX, mugBaseY + mugH - 0.002 * S, 0);
    benchNode.add(coffeeDisc);
    coffeeDiscGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [mugX + rMug * 0.9, mugBaseY + mugH * 0.78, 0],
      [mugX + rMug * 1.55, mugBaseY + mugH * 0.68, 0],
      [mugX + rMug * 1.55, mugBaseY + mugH * 0.28, 0],
      [mugX + rMug * 0.9, mugBaseY + mugH * 0.22, 0]
    ], 0.008 * S, 10, 6);
    const mugHandle = makeMesh('camp_mug_handle', mugHandleGeo, matEnamel);
    benchNode.add(mugHandle);
    mugHandleGeo.dispose();

    const matCampBadge = makeCanvasDecal('mat_camp_mug_badge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#2E6F40';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.18);
      ctx2d.lineTo(w * 0.74, h * 0.66);
      ctx2d.lineTo(w * 0.26, h * 0.66);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#6E4726';
      ctx2d.fillRect(w * 0.45, h * 0.66, w * 0.10, h * 0.16);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.1 });
    mountSurfaceDecal('camp_mug_emblem', mugMesh, matCampBadge, [rMug * 1.05, rMug * 1.05], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: benchNode
    });

    // Propped Marshmallow Roasting Stick resting across the seating log toward the fire
    const stickGeo = makeTaperedTube([
      [-L.benchLen * 0.22, L.benchCenterY + L.rBenchLog * 0.95, 0.16 * S],
      [-L.benchLen * 0.14, L.benchCenterY + L.rBenchLog * 1.02, 0],
      [-L.benchLen * 0.04, L.benchCenterY + L.rBenchLog * 1.48, -0.34 * S]
    ], [0.011 * S, 0.009 * S, 0.006 * S], 10, 6);
    const stickMesh = markNamedPart(makeMesh('roasting_stick', stickGeo, matCutWood));
    benchNode.add(stickMesh);
    stickGeo.dispose();

    const mallowGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.026 * S, 0.008 * S],
      [0.026 * S, 0.046 * S],
      [0.021 * S, 0.054 * S],
      [0, 0.056 * S]
    ], 12);
    const mallowMesh = makeMesh('toasted_marshmallow', mallowGeo, matMarshmallow);
    mallowMesh.position.set(-L.benchLen * 0.04, L.benchCenterY + L.rBenchLog * 1.48, -0.34 * S);
    mallowMesh.rotation.set(-Math.PI * 0.36, 0, -0.18);
    benchNode.add(mallowMesh);
    mallowGeo.dispose();

    // Stacked Firewood Bundle with Leather Strap on Opposite Flank (360° Back-3/4 Polish)
    const stackAngle = -Math.PI * 0.22;
    const stackX = Math.cos(stackAngle) * L.stackDist;
    const stackZ = Math.sin(stackAngle) * L.stackDist;
    const stackNode = makeGroup('firewood_stack_assembly');
    stackNode.position.set(stackX, 0, stackZ);
    stackNode.rotation.y = -stackAngle + Math.PI * 0.35;
    seatingGroup.add(stackNode);

    const stackLen = 0.44 * S;
    const yRow1 = L.rStackLog;
    const yRow2 = L.rStackLog + L.rStackLog * Math.sqrt(3);
    const stackOffsets = [
      [-L.rStackLog * 1.02, yRow1],
      [L.rStackLog * 1.02, yRow1],
      [0, yRow2]
    ];
    for (let si = 0; si < stackOffsets.length; si++) {
      const [ox, oy] = stackOffsets[si];
      const sLogGeo = makeTaperedTube([
        [ox, oy, -stackLen * 0.5],
        [ox, oy + 0.004 * S, 0],
        [ox, oy, stackLen * 0.5]
      ], [L.rStackLog * 0.98, L.rStackLog, L.rStackLog * 0.96], 8, 8);
      const sLog = makeMesh(`firewood_bundle_log_${si + 1}`, sLogGeo, matBark);
      stackNode.add(sLog);
      sLogGeo.dispose();

      const sCapGeo = makeLatheProfile([
        [0, 0],
        [L.rStackLog * 0.88, 0],
        [L.rStackLog * 0.84, 0.01 * S],
        [0, 0.012 * S]
      ], 8);
      for (const sz of [-1, 1]) {
        const sCap = makeMesh(`firewood_bundle_cap_${si + 1}_${sz > 0 ? 'f' : 'b'}`, sCapGeo, matCutWood);
        sCap.position.set(ox, oy, sz * (stackLen * 0.5 - 0.004 * S));
        sCap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        stackNode.add(sCap);
      }
      sCapGeo.dispose();
    }

    const strapPad = 0.008 * S;
    const strapGeo = makeTaperedTube([
      [-L.rStackLog * 2.02 - strapPad, yRow1 * 0.45, 0],
      [L.rStackLog * 2.02 + strapPad, yRow1 * 0.45, 0],
      [L.rStackLog * 1.15 + strapPad, yRow2 + L.rStackLog * 0.55, 0],
      [0, yRow2 + L.rStackLog + strapPad, 0],
      [-L.rStackLog * 1.15 - strapPad, yRow2 + L.rStackLog * 0.55, 0]
    ], 0.012 * S, 20, 6, { closed: true, profile: 'strap', aspect: 2.2 });
    const strapMesh = makeMesh('firewood_bundle_strap', strapGeo, matLeather);
    stackNode.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.046 * S, 0.005 * S, 1, 2.4));
    const buckle = makeMesh('firewood_strap_buckle', buckleGeo, matBrass);
    buckle.position.set(0, yRow2 + L.rStackLog + 0.012 * S, 0);
    stackNode.add(buckle);
    buckleGeo.dispose();

    slot2Pos = [benchX, L.benchCenterY + L.rBenchLog, benchZ];
  }

  // ---- 6. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, hasCookingTripod ? L.tripodApexY + 0.04 * S : L.ashH + 0.46 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', hasCookingTripod && kettlePivot ? kettlePivot : animGroup, [0, hasCookingTripod ? -L.kettleHangDrop - L.kettleH * 0.5 : L.ashH + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, slot2Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });

  addAutoCollider(pitGroup, {
    name: 'col_campfire_pit',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (tripodGroup) {
    addAutoCollider(tripodGroup, {
      name: 'col_campfire_tripod',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (seatingGroup) {
    addAutoCollider(seatingGroup, {
      name: 'col_campfire_seating',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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