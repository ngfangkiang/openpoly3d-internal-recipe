// Asset: sewer_rat_nest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'sewer_rat_nest',
  name: 'Sewer Rat Nest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'environmental_storytelling', 'customizable_colorway'],
  sceneTags: ['dungeon', 'sewer', 'rat', 'nest', 'prop', 'fantasy', 'loot', 'undercroft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the nest bedding for placing a sewer rat, loot drop, or status VFX',
    top_stack: 'Top center of the rear culvert cap or nest rim for stacking candles or small props',
    slot_1: 'Front-right cobblestone ledge for a lantern, trap, or scavenged pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_sewer',
      options: ['mossy_sewer', 'rust_drain', 'arcane_undercroft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nestRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    hasDrainPipe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScavengedHoard: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Sewer Nest',
      values: {
        colorway: 'mossy_sewer',
        accentColor: '',
        nestRadius: 0.54,
        hasDrainPipe: true,
        hasScavengedHoard: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Nest',
      values: {
        colorway: 'rust_drain',
        accentColor: '',
        nestRadius: 0.42,
        hasDrainPipe: false,
        hasScavengedHoard: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Rat King Den',
      values: {
        colorway: 'mossy_sewer',
        accentColor: '',
        nestRadius: 0.72,
        hasDrainPipe: true,
        hasScavengedHoard: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Bioluminescent Undercroft',
      values: {
        colorway: 'arcane_undercroft',
        accentColor: '#00E5FF',
        nestRadius: 0.58,
        hasDrainPipe: true,
        hasScavengedHoard: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Rusted Culvert Lair',
      values: {
        colorway: 'rust_drain',
        accentColor: '#FF9E2C',
        nestRadius: 0.62,
        hasDrainPipe: true,
        hasScavengedHoard: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'sewer_iron_grate',
    'giant_sewer_rat',
    'wooden_dungeon_crate',
    'hanging_sewer_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_sewer', 'rust_drain', 'arcane_undercroft'], 'mossy_sewer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nestRadius = clamp(options.nestRadius, 0.42, 0.72, 0.54);
  const hasDrainPipe = options.hasDrainPipe !== undefined ? Boolean(options.hasDrainPipe) : true;
  const hasScavengedHoard = options.hasScavengedHoard !== undefined ? Boolean(options.hasScavengedHoard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, nestRadius, hasDrainPipe, hasScavengedHoard, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    mossy_sewer: {
      stone: '#6B737E',
      stoneDark: '#4D5560',
      straw: '#A6814C',
      twig: '#7C5832',
      rag: '#9A4652',
      iron: '#3C434E',
      brass: '#DFAD48',
      moss: '#4D8E4A',
      cheese: '#F2C94C',
      glass: '#7AD4B4',
      glow: '#58F29C'
    },
    rust_drain: {
      stone: '#675F5A',
      stoneDark: '#4A433F',
      straw: '#947042',
      twig: '#6A4728',
      rag: '#466A7C',
      iron: '#5A4136',
      brass: '#D49A42',
      moss: '#637C3E',
      cheese: '#EFC044',
      glass: '#A4C87A',
      glow: '#FF9E2C'
    },
    arcane_undercroft: {
      stone: '#525A6D',
      stoneDark: '#394052',
      straw: '#85715E',
      twig: '#5E4B3E',
      rag: '#634882',
      iron: '#323846',
      brass: '#E2BD5A',
      moss: '#3A7E7E',
      cheese: '#F0CC5C',
      glass: '#72C2F2',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_sewer;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rNest = nestRadius * S;
  const rPlinth = rNest * 1.24;
  const plinthH = 0.075 * S;
  const nestRimH = 0.145 * S;
  const nestCenterY = plinthH + 0.055 * S;
  const nestRimTopY = plinthH + nestRimH;
  const headwallW = rPlinth * 1.38;
  const headwallH = 0.72 * S;
  const headwallD = 0.24 * S;
  const headwallZ = -rPlinth * 0.78;
  const headwallTopY = plinthH + headwallH + 0.055 * S;
  const rPipe = Math.min(0.21 * S, rNest * 0.38);
  const pipeCenterY = plinthH + rPipe + 0.14 * S;
  const pipeLen = 0.22 * S;
  const pipeFrontZ = headwallZ + headwallD * 0.5 + pipeLen * 0.68;

  const L = strictLayout({
    S,
    rNest,
    rPlinth,
    plinthH,
    nestRimH,
    nestCenterY,
    nestRimTopY,
    headwallW,
    headwallH,
    headwallD,
    headwallZ,
    headwallTopY,
    rPipe,
    pipeCenterY,
    pipeLen,
    pipeFrontZ,
    hasDrainPipe,
    hasScavengedHoard
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_sewer_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matStraw = makeMat('mat_nest_straw', 'wood_natural', {
    color: pal.straw,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matTwig = makeMat('mat_nest_twig', 'wood_natural', {
    color: pal.twig,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matRag = makeMat('mat_nest_rag', 'cloth_accent', {
    color: pal.rag,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_drain_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.55,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_hoard_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_sewer_moss', 'secondary_trim', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.02
  });
  const matCheese = makeMat('mat_hoard_cheese', 'organic_skin', {
    color: pal.cheese,
    roughness: 0.46,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const matGlow = makeMat('mat_glow_fungi', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBore = makeMat('mat_pipe_bore', 'primary_surface', {
    color: '#1A1E24',
    roughness: 0.94,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_sewer;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
    if (matByName.mat_sewer_stone_dark) matByName.mat_sewer_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_nest_straw) matByName.mat_nest_straw.color.set(p.straw);
    if (matByName.mat_nest_twig) matByName.mat_nest_twig.color.set(p.twig);
    if (matByName.mat_nest_rag) matByName.mat_nest_rag.color.set(p.rag);
    if (matByName.mat_drain_iron) matByName.mat_drain_iron.color.set(p.iron);
    if (matByName.mat_hoard_brass) matByName.mat_hoard_brass.color.set(p.brass);
    if (matByName.mat_sewer_moss) matByName.mat_sewer_moss.color.set(p.moss);
    if (matByName.mat_hoard_cheese) matByName.mat_hoard_cheese.color.set(p.cheese);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_glow_fungi) {
      matByName.mat_glow_fungi.color.set(gHex);
      setDayEmissive(matByName.mat_glow_fungi, gHex, 0.22);
      setNightEmissive(matByName.mat_glow_fungi, gHex, 1.45);
    }
  });

  // 1. Primary Cobblestone Sewer Plinth
  const plinthPts = [
    [0, 0],
    [L.rPlinth * 1.02, 0],
    [L.rPlinth * 1.00, L.plinthH * 0.72],
    [L.rPlinth * 0.94, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthPts, 18, [1.04, 1.0, 0.96], 40);
  const plinthMesh = markNamedPart(makeMesh('sewer_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, 0, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.048 * S, 0.16 * S, 0.014 * S, 2, smoothVal));
  const cobbleAngles = [0.22, 0.85, 1.55, 2.30, 3.05, 3.85, 4.65, 5.42];
  for (let i = 0; i < cobbleAngles.length; i++) {
    const ang = cobbleAngles[i];
    const rDist = L.rPlinth * (0.80 + (i % 2) * 0.06);
    const cobble = makeMesh(`sewer_cobble_${i + 1}`, cobbleGeo, i % 2 === 0 ? matStoneDark : matStone);
    const yLift = L.plinthH - 0.008 * S + (i % 3) * 0.006 * S;
    cobble.position.set(Math.cos(ang) * rDist, yLift, Math.sin(ang) * rDist);
    cobble.rotation.set((rand() - 0.5) * 0.06, -ang + (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.06);
    animGroup.add(cobble);
  }
  cobbleGeo.dispose();

  // 2. Woven Rat Nest Bowl & Organic Rim
  const cushionPts = [
    [0, 0],
    [L.rNest * 0.82, 0],
    [L.rNest * 0.88, 0.055 * S],
    [L.rNest * 0.62, 0.048 * S],
    [L.rNest * 0.26, 0.036 * S],
    [0, 0.040 * S]
  ];
  const cushionGeo = makeLatheProfile(cushionPts, 18, [1.0, 1.0, 0.96], 50);
  const cushionMesh = markNamedPart(makeMesh('nest_bedding_cushion', cushionGeo, matStraw));
  cushionMesh.position.set(0, L.plinthH - 0.010 * S, 0.02 * S);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const rimPts = [];
  const rimRadii = [];
  const rimSamples = 18;
  for (let i = 0; i < rimSamples; i++) {
    const a = (i / rimSamples) * Math.PI * 2;
    const radWave = L.rNest * (0.84 + 0.06 * Math.sin(a * 3 + 0.5) + 0.03 * Math.cos(a * 5));
    const yWave = L.plinthH + 0.065 * S + 0.018 * S * Math.sin(a * 2 - 0.8);
    rimPts.push([Math.cos(a) * radWave, yWave, Math.sin(a) * radWave + 0.02 * S]);
    rimRadii.push(0.072 * S * (0.92 + 0.14 * Math.sin(a * 4)));
  }
  const nestRimGeo = makeTaperedTube(rimPts, rimRadii, 28, 10, { closed: true, profile: 'round' });
  const nestRimMesh = markNamedPart(makeMesh('nest_woven_rim', nestRimGeo, matStraw));
  animGroup.add(nestRimMesh);
  nestRimGeo.dispose();

  const innerRingPts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const radIn = L.rNest * (0.68 + 0.04 * Math.cos(a * 3));
    const yIn = L.plinthH + 0.088 * S + 0.010 * S * Math.cos(a * 2);
    innerRingPts.push([Math.cos(a) * radIn, yIn, Math.sin(a) * radIn + 0.02 * S]);
  }
  const innerRimGeo = makeTaperedTube(innerRingPts, 0.046 * S, 22, 8, { closed: true, profile: 'round' });
  const innerRimMesh = makeMesh('nest_inner_braid', innerRimGeo, matTwig);
  animGroup.add(innerRimMesh);
  innerRimGeo.dispose();

  // Staggered protruding twigs around nest perimeter
  for (let t = 0; t < 10; t++) {
    const a = (t / 10) * Math.PI * 2 + 0.15;
    const len = (0.18 + (t % 3) * 0.045) * S;
    const rStart = L.rNest * 0.72;
    const p0 = [
      Math.cos(a) * rStart,
      L.plinthH + 0.062 * S,
      Math.sin(a) * rStart + 0.02 * S
    ];
    const p1 = [
      Math.cos(a + 0.32) * (rStart + len * 0.55),
      L.plinthH + 0.095 * S + (t % 2) * 0.022 * S,
      Math.sin(a + 0.32) * (rStart + len * 0.55) + 0.02 * S
    ];
    const p2 = [
      Math.cos(a + 0.58) * (rStart + len),
      L.plinthH + 0.052 * S + (t % 3) * 0.015 * S,
      Math.sin(a + 0.58) * (rStart + len) + 0.02 * S
    ];
    const twigGeo = makeTaperedTube([p0, p1, p2], [0.016 * S, 0.013 * S, 0.006 * S], 6, 6);
    const twig = makeMesh(`nest_twig_${t + 1}`, twigGeo, t % 3 === 0 ? matStraw : matTwig);
    animGroup.add(twig);
    twigGeo.dispose();
  }

  // Asymmetric scavenged cloth rag draped across front-left nest rim
  const ragGeo = makeCurvedPatch(L.rNest * 0.68, L.rNest * 0.46, 0.024 * S, 0.45, 0.38, {
    segX: 10, segY: 8, oval: 0.72
  });
  const ragMesh = markNamedPart(makeMesh('nest_cloth_rag', ragGeo, matRag));
  ragMesh.position.set(-L.rNest * 0.50, L.plinthH + 0.115 * S, L.rNest * 0.44);
  ragMesh.rotation.set(0.42, -0.62, 0.24);
  animGroup.add(ragMesh);
  ragGeo.dispose();

  const ragTailGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.35, scaleY: 0.36, scaleZ: 0.92, seed: 11
  });
  const ragTail = makeMesh('nest_cloth_cushion', ragTailGeo, matRag);
  ragTail.position.set(-L.rNest * 0.18, L.nestCenterY + 0.012 * S, -L.rNest * 0.08);
  ragTail.rotation.y = 0.4;
  animGroup.add(ragTail);
  ragTailGeo.dispose();

  // 3. Secondary Structure: Rear Sewer Culvert Headwall & Rusted Iron Drain Pipe
  const headwallGroup = makeGroup('sewer_culvert_group');
  if (L.hasDrainPipe) {
    animGroup.add(headwallGroup);

    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.headwallW, L.headwallH, L.headwallD, 0.022 * S, 2, smoothVal, 0.92
    ));
    const wallMesh = markNamedPart(makeMesh('sewer_headwall', wallGeo, matStone));
    wallMesh.position.set(0, L.plinthH + L.headwallH * 0.5 - 0.012 * S, L.headwallZ);
    headwallGroup.add(wallMesh);
    wallGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.headwallW + 0.06 * S, 0.068 * S, L.headwallD + 0.05 * S, 0.016 * S, 2, smoothVal
    ));
    const capMesh = markNamedPart(makeMesh('sewer_headwall_cap', capGeo, matStoneDark));
    capMesh.position.set(0, L.plinthH + L.headwallH + 0.018 * S, L.headwallZ);
    headwallGroup.add(capMesh);
    capGeo.dispose();

    // Rear masonry buttresses for back_34 visual richness
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.13 * S, L.headwallH * 0.78, 0.16 * S, 0.016 * S, 2, smoothVal, 0.78
    ));
    for (const sx of [-1, 1]) {
      const buttress = makeMesh(`sewer_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStoneDark);
      buttress.position.set(
        sx * (L.headwallW * 0.34),
        L.plinthH + L.headwallH * 0.39 - 0.012 * S,
        L.headwallZ - L.headwallD * 0.5 - 0.055 * S
      );
      headwallGroup.add(buttress);
    }
    buttressGeo.dispose();

    // Cast-iron drain pipe collar projecting toward +Z
    const pipePts = [
      [0, 0],
      [L.rPipe * 1.18, 0],
      [L.rPipe * 1.18, 0.045 * S],
      [L.rPipe * 1.02, 0.052 * S],
      [L.rPipe * 1.02, L.pipeLen - 0.036 * S],
      [L.rPipe * 1.14, L.pipeLen - 0.028 * S],
      [L.rPipe * 1.14, L.pipeLen],
      [L.rPipe * 0.88, L.pipeLen],
      [L.rPipe * 0.88, 0.04 * S],
      [0, 0.04 * S]
    ];
    const pipeGeo = makeLatheProfile(pipePts, 20, [1, 1, 1], 42);
    const pipeMesh = markNamedPart(makeMesh('drain_pipe_collar', pipeGeo, matIron));
    pipeMesh.rotation.x = Math.PI * 0.5;
    pipeMesh.position.set(0, L.pipeCenterY, L.headwallZ + L.headwallD * 0.5 - 0.025 * S);
    headwallGroup.add(pipeMesh);
    pipeGeo.dispose();

    const boreGeo = makeLatheProfile([
      [0, 0],
      [L.rPipe * 0.86, 0],
      [L.rPipe * 0.86, 0.02 * S],
      [0, 0.02 * S]
    ], 16);
    const boreMesh = makeMesh('drain_pipe_bore', boreGeo, matBore, false);
    boreMesh.rotation.x = Math.PI * 0.5;
    boreMesh.position.set(0, L.pipeCenterY, L.headwallZ + L.headwallD * 0.5 + 0.03 * S);
    headwallGroup.add(boreMesh);
    boreGeo.dispose();

    // 4 rusted vertical grate bars (right-most bar bent outward for rat entry)
    const barXs = [-0.52, -0.18, 0.18, 0.52];
    const grateZ = L.pipeFrontZ - 0.012 * S;
    for (let bi = 0; bi < barXs.length; bi++) {
      const bx = barXs[bi] * L.rPipe;
      const halfSpan = Math.sqrt(Math.max(0.01, 1 - barXs[bi] * barXs[bi])) * L.rPipe * 0.92;
      if (bi === 3) {
        const bentGeo = makeTaperedTube([
          [bx, L.pipeCenterY + halfSpan, grateZ],
          [bx + 0.015 * S, L.pipeCenterY + halfSpan * 0.15, grateZ + 0.025 * S],
          [bx + 0.048 * S, L.pipeCenterY - halfSpan * 0.65, grateZ + 0.085 * S]
        ], 0.012 * S, 8, 6);
        const bentBar = makeMesh('drain_grate_bar_bent', bentGeo, matIron);
        headwallGroup.add(bentBar);
        bentGeo.dispose();
      } else {
        makeStrutBetween(
          `drain_grate_bar_${bi + 1}`,
          [bx, L.pipeCenterY - halfSpan, grateZ],
          [bx, L.pipeCenterY + halfSpan, grateZ],
          0.012 * S,
          matIron,
          { embed: 0.012 * S, radialSeg: 6, parent: headwallGroup }
        );
      }
    }

    // Chunky 1.5x domed rivets around iron pipe flange
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let ri = 0; ri < 6; ri++) {
      const ra = (ri / 6) * Math.PI * 2 + Math.PI / 6;
      const rivet = makeMesh(`drain_flange_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(
        Math.cos(ra) * L.rPipe * 1.07,
        L.pipeCenterY + Math.sin(ra) * L.rPipe * 1.07,
        L.pipeFrontZ + 0.008 * S
      );
      headwallGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Rear cast-iron sector stencil plaque (back_34 detail)
    const matSectorDecal = makeCanvasDecal('mat_sewer_sector_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3038';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E8D5A7';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SEC-04', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35 });

    mountSurfaceDecal('sewer_back_plaque', wallMesh, matSectorDecal, [0.34 * S, 0.16 * S], {
      face: '-z',
      offsetUV: [0, 0.12 * S],
      surfaceOffset: 0.005 * S,
      parent: headwallGroup
    });
  }

  // 4. Tertiary Storytelling: Scavenged Hoard inside the Nest
  if (L.hasScavengedHoard) {
    // Stylized Cheese Wedge
    const cheesePts = [
      [-0.085 * S, -0.055 * S],
      [0.095 * S, -0.055 * S],
      [-0.085 * S, 0.085 * S]
    ];
    const cheeseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheesePts, 0.075 * S, 0.008 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const cheeseMesh = markNamedPart(makeMesh('hoard_cheese_wedge', cheeseGeo, matCheese));
    cheeseMesh.position.set(L.rNest * 0.16, L.nestCenterY + 0.036 * S, L.rNest * 0.14);
    cheeseMesh.rotation.set(0.06, -0.55, -0.08);
    animGroup.add(cheeseMesh);
    cheeseGeo.dispose();

    // Scavenged Brass Key
    const keyBowGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14);
    const keyBow = markNamedPart(makeMesh('hoard_brass_key_bow', keyBowGeo, matBrass));
    keyBow.position.set(-L.rNest * 0.24, L.nestCenterY + 0.022 * S, L.rNest * 0.22);
    keyBow.rotation.set(Math.PI * 0.46, 0.25, 0.5);
    animGroup.add(keyBow);
    keyBowGeo.dispose();

    makeStrutBetween(
      'hoard_brass_key_shaft',
      [-L.rNest * 0.22, L.nestCenterY + 0.022 * S, L.rNest * 0.20],
      [-L.rNest * 0.06, L.nestCenterY + 0.034 * S, L.rNest * 0.06],
      0.009 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );

    // Stolen Gold Coin Stacks
    const coinGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.010 * S, 10);
    const coinOffsets = [
      [-0.04, 0.008, 0.20],
      [-0.04, 0.018, 0.20],
      [0.02, 0.008, 0.25],
      [0.24, 0.010, -0.04],
      [0.24, 0.020, -0.04]
    ];
    for (let ci = 0; ci < coinOffsets.length; ci++) {
      const [cx, cy, cz] = coinOffsets[ci];
      const coin = makeMesh(`hoard_coin_${ci + 1}`, coinGeo, matBrass);
      coin.position.set(cx * S, L.nestCenterY + cy * S, cz * S);
      coin.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(coin);
    }
    coinGeo.dispose();

    // Tipped Scavenged Glass Bottle
    const rBottle = 0.048 * S;
    const bottlePts = [
      [0, 0],
      [rBottle, 0],
      [rBottle * 1.02, 0.11 * S],
      [rBottle * 0.46, 0.15 * S],
      [rBottle * 0.42, 0.20 * S],
      [rBottle * 0.52, 0.215 * S],
      [0, 0.215 * S]
    ];
    const bottleGeo = makeLatheProfile(bottlePts, 14, [1, 1, 1], 45);
    const bottleMesh = markNamedPart(makeMesh('hoard_glass_bottle', bottleGeo, matGlass));
    bottleMesh.position.set(L.rNest * 0.34, L.nestCenterY + 0.045 * S, -L.rNest * 0.16);
    bottleMesh.rotation.set(1.22, 0.45, 0.52);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();
  }

  // 5. Damp Moss Clumps & Bioluminescent Sewer Mushrooms (Localized <=10% Emissive)
  const mossSpecs = [
    [-L.rNest * 0.88, L.plinthH + 0.018 * S, L.rNest * 0.36, 0.11 * S, 1.25, 0.48, 0.95],
    [L.rNest * 0.82, L.plinthH + 0.016 * S, -L.rNest * 0.38, 0.10 * S, 1.15, 0.44, 1.10],
    [-L.rNest * 0.46, L.plinthH + 0.016 * S, -L.rNest * 0.78, 0.12 * S, 1.35, 0.46, 0.88],
    [L.rNest * 0.36, L.plinthH + 0.014 * S, L.rNest * 0.84, 0.09 * S, 1.20, 0.40, 0.92]
  ];
  for (let mi = 0; mi < mossSpecs.length; mi++) {
    const [mx, my, mz, mr, sx, sy, sz] = mossSpecs[mi];
    const mossGeo = makeSmoothBlob(mr, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + mi * 7
    });
    const moss = makeMesh(`sewer_moss_${mi + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = mi * 1.1;
    animGroup.add(moss);
    mossGeo.dispose();
  }

  const shroomSpecs = [
    { x: -L.rNest * 0.86, z: L.rNest * 0.24, h: 0.15 * S, rCap: 0.068 * S, tiltX: 0.14, tiltZ: 0.18 },
    { x: -L.rNest * 0.74, z: L.rNest * 0.44, h: 0.10 * S, rCap: 0.048 * S, tiltX: 0.20, tiltZ: 0.10 },
    { x: L.rNest * 0.78, z: -L.rNest * 0.26, h: 0.12 * S, rCap: 0.056 * S, tiltX: -0.10, tiltZ: -0.16 }
  ];
  for (let si = 0; si < shroomSpecs.length; si++) {
    const sh = shroomSpecs[si];
    const basePos = [sh.x, L.plinthH - 0.008 * S, sh.z];
    const topPos = [
      sh.x + Math.sin(sh.tiltZ) * sh.h,
      L.plinthH + sh.h,
      sh.z + Math.sin(sh.tiltX) * sh.h
    ];
    const midPos = [
      (basePos[0] + topPos[0]) * 0.5 + 0.010 * S,
      (basePos[1] + topPos[1]) * 0.5,
      (basePos[2] + topPos[2]) * 0.5
    ];
    const stemGeo = makeTaperedTube([basePos, midPos, topPos], [0.018 * S, 0.013 * S, 0.010 * S], 6, 8);
    const stem = makeMesh(`glow_shroom_stem_${si + 1}`, stemGeo, matStone);
    animGroup.add(stem);
    stemGeo.dispose();

    const capPts = [
      [0, 0],
      [sh.rCap * 0.96, 0],
      [sh.rCap * 1.02, sh.rCap * 0.26],
      [sh.rCap * 0.68, sh.rCap * 0.66],
      [0, sh.rCap * 0.82]
    ];
    const capGeo = makeLatheProfile(capPts, 14, [1, 1, 1], 50);
    const cap = markNamedPart(makeMesh(`glow_shroom_cap_${si + 1}`, capGeo, matGlow, false));
    cap.position.set(topPos[0], topPos[1] - 0.010 * S, topPos[2]);
    cap.rotation.set(sh.tiltX, si * 0.8, -sh.tiltZ);
    animGroup.add(cap);
    capGeo.dispose();
  }

  // Propped Wooden Rat-Den Warning Plank on front-right plinth edge
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.026 * S, 0.008 * S, 1, smoothVal));
  const signBoard = markNamedPart(makeMesh('sewer_warning_plank', signBoardGeo, matTwig));
  signBoard.position.set(L.rNest * 0.72, L.plinthH + 0.078 * S, L.rNest * 0.56);
  signBoard.rotation.set(-0.22, -0.52, -0.06);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const matRatSignDecal = makeCanvasDecal('mat_rat_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C3D22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFAD48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAT DEN', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.05 });

  mountSurfaceDecal('sewer_warning_decal', signBoard, matRatSignDecal, [0.20 * S, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signBoard
  });

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.nestCenterY + 0.02 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasDrainPipe ? L.headwallTopY : L.nestRimTopY, L.hasDrainPipe ? L.headwallZ : 0.02 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('slot_1', animGroup, [L.rPlinth * 0.62, L.plinthH, L.rPlinth * 0.64], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, nestRimMesh], {
    name: 'col_nest_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasDrainPipe) {
    addAutoCollider(headwallGroup, {
      name: 'col_drain_headwall',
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