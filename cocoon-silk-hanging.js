// Asset: cocoon_silk_hanging | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Hanging Silk Cocoon on Twisted Cavern Bough (Articulated Pendulum + Split Valves + Glowing Chrysalis Heart)

export const meta = {
  id: 'cocoon_silk_hanging',
  name: 'Hanging Silk Cocoon',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cocoon', 'silk', 'hanging', 'spider', 'nature', 'trap', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the split silk cocoon chamber for loot drops, spiderlings, or chrysalis relics',
    slot_1: 'Base stone plinth marker for secondary web traps or ambient spore VFX',
    top_stack: 'Upper arched bough perch for small forest familiars or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moon_silk',
      options: ['moon_silk', 'golden_tussah', 'venom_brood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cocoonGirth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasWebGuyLines: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    eggSacCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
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
      label: 'Moonlight Silk Cocoon',
      values: {
        colorway: 'moon_silk',
        accentColor: '',
        cocoonGirth: 0.56,
        hasWebGuyLines: true,
        eggSacCount: 3,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Dormant Pod',
      values: {
        colorway: 'golden_tussah',
        accentColor: '',
        cocoonGirth: 0.42,
        hasWebGuyLines: false,
        eggSacCount: 0,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Broodmother Nest',
      values: {
        colorway: 'venom_brood',
        accentColor: '',
        cocoonGirth: 0.74,
        hasWebGuyLines: true,
        eggSacCount: 4,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Bioluminescent Awakening',
      values: {
        colorway: 'moon_silk',
        accentColor: '#00E5FF',
        cocoonGirth: 0.60,
        hasWebGuyLines: true,
        eggSacCount: 3,
        openAmount: 0.85,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Gilded Imperial Chrysalis',
      values: {
        colorway: 'golden_tussah',
        accentColor: '#FF9E2C',
        cocoonGirth: 0.68,
        hasWebGuyLines: false,
        eggSacCount: 2,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'spider_egg_cluster',
    'web_covered_skeleton_prop',
    'glowing_cavern_mushroom_patch',
    'silk_weaver_loom_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moon_silk', 'golden_tussah', 'venom_brood'], 'moon_silk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cocoonGirth = clamp(options.cocoonGirth, 0.42, 0.74, 0.56);
  const hasWebGuyLines = options.hasWebGuyLines !== undefined ? Boolean(options.hasWebGuyLines) : true;
  const eggSacCount = clampInt(options.eggSacCount, 0, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cocoonGirth, hasWebGuyLines, eggSacCount, openAmount, nightMode, scale: scaleVal
  });

  inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    moon_silk: {
      silk: '#F4F1EA',
      silkInner: '#D8D2C5',
      ribbon: '#E5DEC9',
      bark: '#5E422F',
      stone: '#6B737E',
      moss: '#488B49',
      bronze: '#C89B4B',
      core: '#00E5FF'
    },
    golden_tussah: {
      silk: '#F5DFAC',
      silkInner: '#C9A86A',
      ribbon: '#FFF0C9',
      bark: '#6E4726',
      stone: '#7A828E',
      moss: '#56A846',
      bronze: '#E0B24C',
      core: '#FF9E2C'
    },
    venom_brood: {
      silk: '#D7CEE2',
      silkInner: '#9A8AB0',
      ribbon: '#ECE6F5',
      bark: '#3F323D',
      stone: '#525964',
      moss: '#3B8C5A',
      bronze: '#8F9AA8',
      core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.moon_silk;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthW = 1.48 * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.24 * S;
  const boughTopY = 2.46 * S;
  const hookX = 0.08 * S;
  const hookY = 2.30 * S;
  const hookZ = 0.14 * S;
  const cordLen = 0.34 * S;
  const podLen = 1.18 * S;
  const rPodMax = cocoonGirth * 0.5 * S;
  const podCenterY = hookY - cordLen - podLen * 0.5;

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    plinthD,
    boughTopY,
    hookX,
    hookY,
    hookZ,
    cordLen,
    podLen,
    rPodMax,
    podCenterY,
    hasWebGuyLines,
    eggSacCount,
    openAmount
  });

  const matSilk = makeMat('mat_cocoon_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'cloth_fold',
    aoMode: 'warm',
    aoBottom: 0.36
  });
  const matSilkInner = makeMat('mat_cocoon_inner', 'organic_skin', {
    color: pal.silkInner,
    roughness: 0.50,
    metalness: 0.04,
    microKind: 'hide_wrinkle'
  });
  const matRibbon = makeMat('mat_silk_ribbon', 'primary_surface', {
    color: pal.ribbon,
    roughness: 0.42,
    metalness: 0.06,
    microKind: 'cloth'
  });
  const matBark = makeMat('mat_bough_bark', 'wood_natural', {
    color: pal.bark,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matStone = makeMat('mat_cavern_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'stone'
  });
  const matMoss = makeMat('mat_cavern_moss', 'secondary_trim', {
    color: pal.moss,
    roughness: 0.82,
    metalness: 0.02
  });
  const matBronze = makeMat('mat_collar_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCore = makeMat('mat_chrysalis_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, {
    pulseHz: 0.85,
    pulseAmpRange: [0.82, 1.18]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moon_silk;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_cocoon_silk) matByName.mat_cocoon_silk.color.set(p.silk);
    if (matByName.mat_cocoon_inner) matByName.mat_cocoon_inner.color.set(p.silkInner);
    if (matByName.mat_silk_ribbon) matByName.mat_silk_ribbon.color.set(p.ribbon);
    if (matByName.mat_bough_bark) matByName.mat_bough_bark.color.set(p.bark);
    if (matByName.mat_cavern_stone) matByName.mat_cavern_stone.color.set(p.stone);
    if (matByName.mat_cavern_moss) matByName.mat_cavern_moss.color.set(p.moss);
    if (matByName.mat_collar_bronze) matByName.mat_collar_bronze.color.set(p.bronze);
    if (matByName.mat_chrysalis_core) {
      matByName.mat_chrysalis_core.color.set(cHex);
      setDayEmissive(matByName.mat_chrysalis_core, cHex, 0.28);
      setNightEmissive(matByName.mat_chrysalis_core, cHex, 1.45);
    }
  });

  // 1. Grounded Cavern Stone Plinth & Stepped Moss Rim
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, {
    segments: 2,
    smoothness: 2.45,
    taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('cavern_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthStepH = 0.055 * S;
  const plinthStepGeo = makeRoundedBox(L.plinthW * 0.84, plinthStepH, L.plinthD * 0.82, 0.024 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 0.94
  });
  const plinthStep = makeMesh('cavern_plinth_tier', plinthStepGeo, matStone);
  plinthStep.position.set(-0.04 * S, L.plinthH + plinthStepH * 0.5 - 0.008 * S, -0.02 * S);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  const mossPadGeo = makeSmoothBlob(0.28 * S, {
    wSeg: 12,
    hSeg: 8,
    amp: 0.06,
    freq: 2.5,
    scaleX: 1.45,
    scaleY: 0.24,
    scaleZ: 1.15,
    seed: 19
  });
  const mossPad = makeMesh('cavern_moss_cushion', mossPadGeo, matMoss);
  mossPad.position.set(0.12 * S, L.plinthH + 0.018 * S, 0.08 * S);
  animGroup.add(mossPad);
  mossPadGeo.dispose();

  // 2. Hero Asymmetric Twisted Cavern Bough & Anchor Roots
  const trunkPoints = [
    [-0.44 * S, L.plinthH * 0.65, -0.24 * S],
    [-0.50 * S, 0.78 * S, -0.20 * S],
    [-0.42 * S, 1.54 * S, -0.10 * S],
    [-0.18 * S, 2.22 * S, 0.04 * S],
    [L.hookX, L.boughTopY, L.hookZ],
    [0.36 * S, 2.38 * S, 0.20 * S]
  ];
  const trunkRadii = [0.19 * S, 0.145 * S, 0.12 * S, 0.105 * S, 0.088 * S, 0.052 * S];
  const boughGeo = makeTaperedTube(trunkPoints, trunkRadii, 24, 12, {
    capEnds: true
  });
  const boughMesh = markNamedPart(makeMesh('hanging_bough_arch', boughGeo, matBark));
  animGroup.add(boughMesh);
  boughGeo.dispose();

  const spurPoints = [
    [-0.42 * S, 1.48 * S, -0.10 * S],
    [-0.64 * S, 1.82 * S, -0.22 * S],
    [-0.76 * S, 2.04 * S, -0.28 * S]
  ];
  const spurGeo = makeTaperedTube(spurPoints, [0.082 * S, 0.055 * S, 0.028 * S], 12, 8, {
    capEnds: true
  });
  const spurMesh = makeMesh('bough_side_spur', spurGeo, matBark);
  animGroup.add(spurMesh);
  spurGeo.dispose();

  const rootButtressSpecs = [
    {
      name: 'bough_root_front',
      pts: [
        [-0.40 * S, 0.48 * S, -0.16 * S],
        [-0.24 * S, L.plinthH + 0.08 * S, 0.12 * S],
        [-0.14 * S, L.plinthH * 0.6, 0.28 * S]
      ],
      r: [0.095 * S, 0.072 * S, 0.042 * S]
    },
    {
      name: 'bough_root_outer',
      pts: [
        [-0.46 * S, 0.44 * S, -0.24 * S],
        [-0.62 * S, L.plinthH + 0.06 * S, -0.08 * S],
        [-0.66 * S, L.plinthH * 0.55, 0.10 * S]
      ],
      r: [0.088 * S, 0.065 * S, 0.038 * S]
    }
  ];
  for (const rSpec of rootButtressSpecs) {
    const rGeo = makeTaperedTube(rSpec.pts, rSpec.r, 10, 8, { capEnds: true });
    animGroup.add(makeMesh(rSpec.name, rGeo, matBark));
    rGeo.dispose();
  }

  // Carved Runic Ward Stone on Right Side of Plinth (Hero Counterbalance)
  const wardStoneH = 0.42 * S;
  const wardStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.26 * S, wardStoneH, 0.22 * S, 0.028 * S, {
    segments: 2,
    smoothness: 2.3,
    taper: 0.82
  })));
  const wardStone = markNamedPart(makeMesh('plinth_ward_monolith', wardStoneGeo, matStone));
  wardStone.position.set(0.46 * S, L.plinthH + wardStoneH * 0.5 - 0.015 * S, -0.16 * S);
  animGroup.add(wardStone);
  wardStoneGeo.dispose();

  // Top Branch Silk Saddle Wrap & Bronze Suspension Ring
  const saddleWrapGeo = makeTaperedTube([
    [L.hookX - 0.11 * S, L.boughTopY - 0.02 * S, L.hookZ - 0.03 * S],
    [L.hookX, L.boughTopY + 0.01 * S, L.hookZ],
    [L.hookX + 0.11 * S, L.boughTopY - 0.02 * S, L.hookZ + 0.03 * S]
  ], [0.098 * S, 0.112 * S, 0.092 * S], 10, 10, { capEnds: true });
  const saddleWrap = makeMesh('bough_silk_saddle', saddleWrapGeo, matRibbon);
  animGroup.add(saddleWrap);
  saddleWrapGeo.dispose();

  const boughRing = makeMesh(
    'bough_anchor_ring',
    bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.068 * S, 0.018 * S, 8, 14)),
    matBronze
  );
  boughRing.position.set(L.hookX, L.hookY + 0.03 * S, L.hookZ);
  animGroup.add(boughRing);

  // Optional Guy-Line Silk Strands Bridging Bough to Plinth Anchor Points
  if (L.hasWebGuyLines) {
    makeStrutBetween(
      'silk_guyline_upper_l',
      [-0.36 * S, 1.88 * S, -0.06 * S],
      [L.hookX - 0.02 * S, L.hookY + 0.02 * S, L.hookZ - 0.02 * S],
      [0.014 * S, 0.010 * S],
      matRibbon,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'silk_guyline_lower_r',
      [0.44 * S, L.plinthH + wardStoneH * 0.72, -0.14 * S],
      [-0.38 * S, 1.12 * S, -0.16 * S],
      [0.012 * S, 0.012 * S],
      matRibbon,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'silk_guyline_arch_brace',
      [-0.22 * S, 2.18 * S, 0.02 * S],
      [0.28 * S, 2.38 * S, 0.18 * S],
      [0.011 * S, 0.011 * S],
      matRibbon,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Optional Asymmetric Dormant Silk Egg Sacs Clustered on Plinth & Bough Crotch
  if (L.eggSacCount > 0) {
    const eggSpecs = [
      { pos: [-0.20 * S, L.plinthH + 0.11 * S, -0.22 * S], r: 0.12 * S, sy: 1.25 },
      { pos: [0.30 * S, L.plinthH + 0.095 * S, 0.18 * S], r: 0.10 * S, sy: 1.20 },
      { pos: [-0.46 * S, 1.56 * S, -0.16 * S], r: 0.085 * S, sy: 1.32 },
      { pos: [0.28 * S, L.plinthH + 0.08 * S, -0.30 * S], r: 0.082 * S, sy: 1.18 }
    ];
    for (let i = 0; i < L.eggSacCount; i++) {
      const es = eggSpecs[i];
      const sacGeo = makeSmoothBlob(es.r, {
        wSeg: 10,
        hSeg: 8,
        amp: 0.05,
        freq: 3.0,
        scaleX: 0.95,
        scaleY: es.sy,
        scaleZ: 0.95,
        seed: 31 + i * 7
      });
      const sacMesh = makeMesh(`silk_egg_sac_${i + 1}`, sacGeo, matSilk);
      sacMesh.position.set(es.pos[0], es.pos[1], es.pos[2]);
      animGroup.add(sacMesh);
      sacGeo.dispose();
    }
  }

  // 3. Articulated Hanging Pendulum Pivot (`cocoon_sway_pivot`) at Bough Hook
  const swayPivot = markNamedPart(mountPivotAtLocal('cocoon_sway_pivot', animGroup, [L.hookX, L.hookY, L.hookZ], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: {
      swayAmpDeg: 3.5,
      swayHz: 0.45
    }
  }));

  // Braided Silk Suspension Cord & Upper Calyx Cap
  const cordGeo = makeTaperedTube([
    [0, 0.02 * S, 0],
    [0, -L.cordLen * 0.5, 0.008 * S],
    [0, -L.cordLen - 0.04 * S, 0]
  ], [0.038 * S, 0.026 * S, 0.046 * S], 10, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('silk_suspension_cord', cordGeo, matRibbon));
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const cordCollarGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.074 * S, -0.045 * S],
    [0.048 * S, -0.095 * S],
    [0, -0.095 * S]
  ], 14);
  const cordCollar = makeMesh('silk_cord_knot_collar', bakeConvexEdgeHighlight(cordCollarGeo), matBronze);
  cordCollar.position.set(0, -L.cordLen * 0.42, 0);
  swayPivot.add(cordCollar);
  cordCollarGeo.dispose();

  // Cocoon Local Coordinate Helper: Pod Center at yPodMid below swayPivot
  const yPodTop = -L.cordLen;
  const yPodMid = yPodTop - L.podLen * 0.5;
  const yPodBot = yPodTop - L.podLen;

  const evalCocoonR = (yLocal) => {
    const u = clamp((yLocal - yPodBot) / L.podLen, 0.0, 1.0, 0.5);
    const profile = Math.sin(u * Math.PI);
    const bellyBias = 1.0 - 0.14 * Math.cos((u - 0.42) * Math.PI);
    return Math.max(0.032 * S, L.rPodMax * Math.pow(profile, 0.78) * bellyBias);
  };

  // Main Rear/Core Cocoon Husk (Watertight Lathe Profile + Ribbed Silk Bands)
  const lathePts = [[0, yPodBot]];
  const latheSteps = 16;
  for (let i = 0; i <= latheSteps; i++) {
    const u = i / latheSteps;
    const yVal = yPodBot + u * L.podLen;
    const ribWave = 1.0 + 0.028 * Math.sin(u * Math.PI * 9.0);
    const rVal = (i === 0 || i === latheSteps) ? 0.018 * S : evalCocoonR(yVal) * ribWave;
    lathePts.push([rVal, yVal]);
  }
  lathePts.push([0, yPodTop]);

  const cocoonBodyGeo = makeLatheProfile(lathePts, 20, [1.0, 1.0, 0.92]);
  const cocoonBody = markNamedPart(makeMesh('cocoon_main_husk', cocoonBodyGeo, matSilk));
  swayPivot.add(cocoonBody);
  cocoonBodyGeo.dispose();

  // Upper & Lower Sculpted Silk Calyx Caps + Hanging Tail Finial
  const topCapGeo = makeLatheProfile([
    [0, 0.03 * S],
    [0.055 * S, 0.02 * S],
    [L.rPodMax * 0.52, -0.06 * S],
    [L.rPodMax * 0.68, -0.14 * S],
    [0, -0.14 * S]
  ], 16);
  const topCap = makeMesh('cocoon_upper_calyx', topCapGeo, matRibbon);
  topCap.position.set(0, yPodTop, 0);
  swayPivot.add(topCap);
  topCapGeo.dispose();

  const tailFinialGeo = makeLatheProfile([
    [0, 0.12 * S],
    [L.rPodMax * 0.54, 0.12 * S],
    [L.rPodMax * 0.32, 0.02 * S],
    [0.028 * S, -0.12 * S],
    [0.010 * S, -0.22 * S],
    [0, -0.22 * S]
  ], 14);
  const tailFinial = markNamedPart(makeMesh('cocoon_bottom_tail_tip', tailFinialGeo, matRibbon));
  tailFinial.position.set(0, yPodBot, 0);
  swayPivot.add(tailFinial);
  tailFinialGeo.dispose();

  // Helical Wrapped Silk Ribbons Hugging Cocoon Outer Contour (`wrapRibbonOnSurface`)
  const ribbonGeoA = wrapRibbonOnSurface(
    (y) => evalCocoonR(y) * 0.98,
    yPodBot + 0.16 * S,
    yPodTop - 0.14 * S,
    {
      turns: 2.2,
      samples: 32,
      thickness: 0.018 * S,
      width: 0.062 * S,
      embed: 0.005 * S,
      startDeg: 15,
      profile: 'strap'
    }
  );
  const ribbonMeshA = makeMesh('cocoon_spiral_wrap_a', ribbonGeoA, matRibbon);
  swayPivot.add(ribbonMeshA);
  ribbonGeoA.dispose();

  const ribbonGeoB = wrapRibbonOnSurface(
    (y) => evalCocoonR(y) * 0.99,
    yPodBot + 0.22 * S,
    yPodTop - 0.18 * S,
    {
      turns: -1.6,
      samples: 28,
      thickness: 0.015 * S,
      width: 0.048 * S,
      embed: 0.004 * S,
      startDeg: 110,
      profile: 'ribbon'
    }
  );
  const ribbonMeshB = makeMesh('cocoon_spiral_wrap_b', ribbonGeoB, matRibbon);
  swayPivot.add(ribbonMeshB);
  ribbonGeoB.dispose();

  // Inner Recessed Silk Lining Chamber & Pulsing Chrysalis Heart Core (`core_pivot`)
  const chamberLiningGeo = makeSmoothBlob(L.rPodMax * 0.72, {
    wSeg: 12,
    hSeg: 10,
    amp: 0.04,
    freq: 3.0,
    scaleX: 0.82,
    scaleY: 1.45,
    scaleZ: 0.55,
    seed: 11
  });
  const chamberLining = makeMesh('cocoon_inner_lining', chamberLiningGeo, matSilkInner);
  chamberLining.position.set(0, yPodMid, L.rPodMax * 0.34);
  swayPivot.add(chamberLining);
  chamberLiningGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, yPodMid, L.rPodMax * 0.52], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: {
      spinRpm: 12,
      spinAxis: 'y',
      bobAmpMeters: 0.015,
      bobHz: 0.85
    }
  }));

  const chrysalisGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 1)));
  chrysalisGeo.scale(0.85, 1.55, 0.82);
  const chrysalisHeart = markNamedPart(makeMesh('cocoon_chrysalis_heart', chrysalisGeo, matCore, false));
  corePivot.add(chrysalisHeart);
  chrysalisGeo.dispose();

  const pearlGeo = new THREE.OctahedronGeometry(0.042 * S, 1);
  for (const [pi, py, px] of [[1, 0.18 * S, -0.045 * S], [2, -0.17 * S, 0.045 * S]]) {
    const pearl = makeMesh(`cocoon_lumen_pearl_${pi}`, pearlGeo, matCore, false);
    pearl.position.set(px, py, 0.025 * S);
    corePivot.add(pearl);
  }
  pearlGeo.dispose();

  // 4. Articulated Left & Right Split Silk Valve Flaps (`door_l_pivot` / `door_r_pivot`)
  const valveH = L.podLen * 0.62;
  const valveW = L.rPodMax * 0.86;
  const valveThick = 0.036 * S;
  const valveHingeX = L.rPodMax * 0.56;
  const valveHingeZ = L.rPodMax * 0.52;

  const valvePatchGeo = makeCurvedPatch(valveW, valveH, valveThick, 1.35 / S, 0.65 / S, {
    segX: 8,
    segY: 12,
    oval: 0.88
  });
  const valveTrimGeo = makeTaperedTube([
    [0, valveH * 0.42, 0.022 * S],
    [0, 0, 0.036 * S],
    [0, -valveH * 0.42, 0.022 * S]
  ], [0.014 * S, 0.024 * S, 0.014 * S], 10, 6, { capEnds: true });

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const doorPivot = markNamedPart(mountPivotAtLocal(
      `door_${side}_pivot`,
      swayPivot,
      [sgn * valveHingeX, yPodMid, valveHingeZ],
      {
        role: 'valve_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: side === 'l' ? { y: [-85, 0] } : { y: [0, 85] },
        defaultOpenRatio: L.openAmount
      }
    ));

    // Closed state hugs front seam; openAmount peels valves outward around Y
    const openYaw = -sgn * L.openAmount * 1.18;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, openYaw, 0]
    });

    const valveMesh = markNamedPart(makeMesh(`cocoon_valve_${side}`, valvePatchGeo, matSilk));
    valveMesh.position.set(-sgn * (valveW * 0.42), 0, 0.04 * S);
    valveMesh.rotation.y = sgn * 0.28;
    doorOffset.add(valveMesh);

    const valveRib = makeMesh(`cocoon_valve_rib_${side}`, valveTrimGeo, matRibbon);
    valveRib.position.set(-sgn * (valveW * 0.18), 0, 0.055 * S);
    doorOffset.add(valveRib);
  }
  valvePatchGeo.dispose();
  valveTrimGeo.dispose();

  // 5. 512px Silk Weaver Rune Crest Decal on Ward Stone (`mountSurfaceDecal`)
  const matWardDecal = makeCanvasDecal('mat_cocoon_ward_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.bronze;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized Silk Cocoon & Web Spokes Emblem
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    for (let a = 0; a < 8; a++) {
      const ang = (a * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.silk;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.48, w * 0.13, h * 0.22, 0, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SILK', w * 0.5, h * 0.84, w * 0.56);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  mountSurfaceDecal('ward_stone_rune_crest', wardStone, matWardDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Standard Blind-Plug Sockets & Analytical Physics Colliders
  addSocket('interior_socket', swayPivot, [0, yPodMid, L.rPodMax * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.12 * S, L.plinthH + 0.02 * S, 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.hookX, L.boughTopY + 0.09 * S, L.hookZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, boughMesh, wardStone], {
    name: 'col_bough_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cocoonBody, tailFinial], {
    name: 'col_hanging_cocoon',
    type: 'capsule',
    axis: 'y',
    parentNode: swayPivot,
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