// Asset: arena_mace_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized gladiator arena mace rack with articulated locking crossbar, side release lever, and 2-4 varied maces.

export const meta = {
  id: 'arena_mace_rack',
  name: 'Arena Mace Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'weapon_storage', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'dungeon', 'weapon_rack', 'mace', 'armory', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary arena mace cradle bay 1',
    slot_2: 'Arena mace cradle bay 2',
    slot_3: 'Arena mace cradle bay 3',
    slot_4: 'Arena mace cradle bay 4',
    interior_socket: 'Lower timber trough interior for whetstones, oil flasks, or small pickups',
    top_stack: 'Upper header beam center for stacking banners, helmets, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'obsidian_pit', 'imperial_bronze']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    maceCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasArenaCrest: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gladiator Oak Rack',
      values: { colorway: 'gladiator_oak', rackWidth: 1.24, maceCount: 3, hasArenaCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pit Rack',
      values: { colorway: 'obsidian_pit', rackWidth: 0.95, maceCount: 2, hasArenaCrest: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Imperial Armory',
      values: { colorway: 'imperial_bronze', rackWidth: 1.55, maceCount: 4, hasArenaCrest: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Arena Watch',
      values: { colorway: 'obsidian_pit', rackWidth: 1.25, maceCount: 3, hasArenaCrest: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Training Rack',
      values: { colorway: 'imperial_bronze', rackWidth: 1.40, maceCount: 4, hasArenaCrest: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gladiator_spiked_mace',
    'arena_buckler_shield',
    'colosseum_iron_brazier',
    'armory_whetstone_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
    inferSpatialPropRoleProfile, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'obsidian_pit', 'imperial_bronze'], 'gladiator_oak');
  const rackWidth = clamp(options.rackWidth, 0.95, 1.55, 1.24);
  const maceCount = clampInt(options.maceCount, 2, 4, 3);
  const hasArenaCrest = options.hasArenaCrest !== undefined ? Boolean(options.hasArenaCrest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, maceCount, hasArenaCrest, openAmount, nightMode, scale: scaleVal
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
    gladiator_oak: {
      wood: '#8C5B34', woodDark: '#5E3B20', stone: '#7C828C',
      iron: '#3E4550', steel: '#B6C2CE', brass: '#D6A34A',
      leather: '#6A3822', cloth: '#B8363F', ember: '#FF9E2C'
    },
    obsidian_pit: {
      wood: '#5A4A42', woodDark: '#3B302B', stone: '#585E6A',
      iron: '#2F343D', steel: '#99A6B5', brass: '#C49A58',
      leather: '#4B2E24', cloth: '#7A2D46', ember: '#00E5FF'
    },
    imperial_bronze: {
      wood: '#7A4929', woodDark: '#4F2D18', stone: '#948B7E',
      iron: '#45484E', steel: '#C2CCD6', brass: '#E2B24E',
      leather: '#5E321D', cloth: '#C93B4B', ember: '#FFB340'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;

  const S = scaleVal;
  const W = rackWidth * S;
  const D = 0.60 * S;
  const plinthH = 0.075 * S;
  const troughH = 0.14 * S;
  const troughD = 0.28 * S;
  const troughZ = 0.08 * S;
  const troughFloorY = plinthH + troughH * 0.34;
  const postW = 0.095 * S;
  const postD = 0.105 * S;
  const postH = 1.24 * S;
  const uprightX = W * 0.5 - postW * 0.65;
  const postZ = -0.06 * S;
  const headerY = plinthH + postH - 0.06 * S;
  const headerH = 0.115 * S;
  const cradleY = plinthH + postH * 0.64;
  const cradleZ = postZ + postD * 0.5 + 0.045 * S;
  const barHingeY = cradleY + 0.14 * S;
  const barHingeZ = cradleZ + 0.075 * S;
  const barDropH = 0.145 * S;
  const leverY = plinthH + postH * 0.54;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, W, D, plinthH, troughH, troughD, troughZ, troughFloorY,
    postW, postD, postH, uprightX, postZ, headerY, headerH,
    cradleY, cradleZ, barHingeY, barHingeZ, barDropH, leverY,
    maceCount, hasArenaCrest, smoothness
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_mace_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_rack_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_rack_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.12, metalness: 0.14,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_mace_steel) matByName.mat_mace_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_cloth) matByName.mat_rack_cloth.color.set(p.cloth);
    if (matByName.mat_rack_ember) {
      matByName.mat_rack_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_rack_ember, p.ember, 0.18);
      setNightEmissive(matByName.mat_rack_ember, p.ember, 1.45);
    }
  });

  const footBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plinthH, L.D, 0.016 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.90
  }));
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.068 * S, L.D - 0.04 * S, 0.012 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.94
  }));
  const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.056 * S, L.postD + 0.022 * S, 0.009 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.uprightX;

    const footBlock = markNamedPart(makeMesh(`rack_stone_foot_${tag}`, footBlockGeo, matStone));
    footBlock.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(footBlock);

    const runner = makeMesh(`rack_timber_runner_${tag}`, runnerGeo, matWoodDark);
    runner.position.set(px, L.plinthH + 0.028 * S, 0);
    animGroup.add(runner);

    const post = markNamedPart(makeMesh(`rack_upright_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH + L.postH * 0.5, L.postZ);
    animGroup.add(post);

    for (const [ci, cy] of [[1, L.plinthH + 0.16 * S], [2, L.cradleY], [3, L.headerY]]) {
      const collar = makeMesh(`rack_post_collar_${tag}_${ci}`, ironCollarGeo, matIron);
      collar.position.set(px, cy, L.postZ);
      animGroup.add(collar);

      const rvF = makeMesh(`rack_rivet_${tag}_${ci}_f`, rivetGeo, matBrass);
      rvF.position.set(px, cy, L.postZ + L.postD * 0.5 + 0.013 * S);
      animGroup.add(rvF);

      const rvB = makeMesh(`rack_rivet_${tag}_${ci}_b`, rivetGeo, matBrass);
      rvB.position.set(px, cy, L.postZ - L.postD * 0.5 - 0.013 * S);
      animGroup.add(rvB);
    }

    makeStrutBetween(
      `rack_rear_buttress_${tag}`,
      [px, L.plinthH + 0.04 * S, -L.D * 0.42],
      [px, L.plinthH + L.postH * 0.62, L.postZ - L.postD * 0.25],
      [0.032 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `rack_front_knee_${tag}`,
      [px, L.plinthH + 0.04 * S, L.D * 0.40],
      [px, L.plinthH + 0.34 * S, L.postZ + L.postD * 0.20],
      [0.026 * S, 0.022 * S],
      matIron,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footBlockGeo.dispose();
  runnerGeo.dispose();
  postGeo.dispose();
  ironCollarGeo.dispose();

  const innerSpan = L.uprightX * 2 - L.postW + 0.04 * S;
  const troughGeo = makeRecessedPanel(innerSpan, L.troughH, L.troughD, 0.036 * S, L.troughH * 0.64, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('rack_lower_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.plinthH + L.troughH * 0.5, L.troughZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const troughBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan + 0.016 * S, 0.032 * S, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
  const troughBandF = makeMesh('rack_trough_iron_trim_f', troughBandGeo, matIron);
  troughBandF.position.set(0, L.plinthH + L.troughH - 0.024 * S, L.troughZ + L.troughD * 0.5 + 0.008 * S);
  animGroup.add(troughBandF);
  troughBandGeo.dispose();

  const matBayPlateDecal = makeCanvasDecal('mat_arena_bay_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A34A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2DEC0';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA IV', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('rack_trough_plate_decal', troughMesh, matBayPlateDecal, [0.28 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.14 * S, L.headerH, L.postD + 0.042 * S, 0.016 * S, {
    segments: 2, smoothness: L.smoothness, taper: 1.05
  }));
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matWood));
  headerMesh.position.set(0, L.headerY, L.postZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.18 * S, 0.032 * S, L.postD + 0.068 * S, 0.008 * S, {
    segments: 2, smoothness: 2.5
  }));
  const headerCap = makeMesh('rack_header_cap', headerCapGeo, matIron);
  headerCap.position.set(0, L.headerY + L.headerH * 0.5 + 0.014 * S, L.postZ);
  animGroup.add(headerCap);
  headerCapGeo.dispose();

  const cradleBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan + 0.02 * S, 0.078 * S, 0.095 * S, 0.012 * S, {
    segments: 2, smoothness: L.smoothness
  }));
  const cradleBeam = markNamedPart(makeMesh('rack_cradle_rail', cradleBeamGeo, matWoodDark));
  cradleBeam.position.set(0, L.cradleY, L.postZ + 0.032 * S);
  animGroup.add(cradleBeam);
  cradleBeamGeo.dispose();

  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan + 0.02 * S, 0.064 * S, 0.056 * S, 0.010 * S, {
    segments: 1, smoothness: 2.4
  }));
  const rearRail = makeMesh('rack_rear_lower_rail', rearRailGeo, matWoodDark);
  rearRail.position.set(0, L.plinthH + 0.24 * S, L.postZ - 0.018 * S);
  animGroup.add(rearRail);
  rearRailGeo.dispose();

  makeStrutBetween(
    'rack_rear_xbrace_a',
    [-L.uprightX + L.postW * 0.3, L.plinthH + 0.25 * S, L.postZ - L.postD * 0.36],
    [L.uprightX - L.postW * 0.3, L.headerY - 0.06 * S, L.postZ - L.postD * 0.36],
    0.016 * S,
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_xbrace_b',
    [L.uprightX - L.postW * 0.3, L.plinthH + 0.25 * S, L.postZ - L.postD * 0.36 - 0.016 * S],
    [-L.uprightX + L.postW * 0.3, L.headerY - 0.06 * S, L.postZ - L.postD * 0.36 - 0.016 * S],
    0.016 * S,
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  const pouchGroup = makeGroup('rack_side_oil_pouch');
  pouchGroup.position.set(L.uprightX + L.postW * 0.5 + 0.048 * S, L.plinthH + L.postH * 0.44, L.postZ + 0.01 * S);
  const pouchBodyGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.92, seed: 19
  });
  const pouchBody = makeMesh('rack_pouch_body', pouchBodyGeo, matLeather);
  pouchGroup.add(pouchBody);
  pouchBodyGeo.dispose();
  const pouchFlapGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.115 * S, 0.010 * S, { segments: 1, smoothness: 2.3 });
  const pouchFlap = makeMesh('rack_pouch_flap', pouchFlapGeo, matCloth);
  pouchFlap.position.set(0.016 * S, 0.052 * S, 0);
  pouchFlap.rotation.z = -0.18;
  pouchGroup.add(pouchFlap);
  pouchFlapGeo.dispose();
  const pouchBuckle = makeMesh('rack_pouch_buckle', makeRoundedBox(0.014 * S, 0.026 * S, 0.028 * S, 0.004 * S, 1), matBrass);
  pouchBuckle.position.set(0.044 * S, 0.024 * S, 0);
  pouchGroup.add(pouchBuckle);
  makeStrutBetween('rack_pouch_hook', [-0.048 * S, 0.088 * S, 0], [0, 0.068 * S, 0], 0.010 * S, matIron, {
    embed: 0.015 * S, radialSeg: 6, parent: pouchGroup
  });
  animGroup.add(pouchGroup);

  const yokePts = [
    [-0.046 * S, 0.022 * S],
    [-0.046 * S, -0.022 * S],
    [0.046 * S, -0.022 * S],
    [0.046 * S, 0.022 * S],
    [0.028 * S, 0.022 * S],
    [0.024 * S, -0.004 * S],
    [-0.024 * S, -0.004 * S],
    [-0.028 * S, 0.022 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.044 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));

  const shaftPairs = [
    [0, 0],
    [0.028 * S, 0.006 * S],
    [0.032 * S, 0.030 * S],
    [0.020 * S, 0.055 * S],
    [0.019 * S, 0.275 * S],
    [0.026 * S, 0.295 * S],
    [0.021 * S, 0.315 * S],
    [0.022 * S, 0.720 * S],
    [0.030 * S, 0.750 * S],
    [0.026 * S, 0.775 * S],
    [0, 0.785 * S]
  ];
  const shaftGeo = makeLatheProfile(shaftPairs, 12, null, 38);
  const gripWrapGeo = wrapRibbonOnSurface(0.020 * S, 0.065 * S, 0.265 * S, {
    turns: 5.5, samples: 44, thickness: 0.005 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap'
  });
  const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);

  const flangedCorePairs = [
    [0, 0],
    [0.034 * S, 0.012 * S],
    [0.044 * S, 0.095 * S],
    [0.032 * S, 0.175 * S],
    [0.016 * S, 0.215 * S],
    [0, 0.255 * S]
  ];
  const flangedCoreGeo = makeLatheProfile(flangedCorePairs, 10, null, 35);
  const flangePts = [
    [0.012 * S, 0.012 * S],
    [0.068 * S, 0.038 * S],
    [0.088 * S, 0.098 * S],
    [0.064 * S, 0.162 * S],
    [0.012 * S, 0.184 * S]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));

  const starOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.074 * S, 1)));
  const starCollarGeo = new THREE.TorusGeometry(0.070 * S, 0.012 * S, 8, 16);
  const starSpikeGeo = new THREE.ConeGeometry(0.016 * S, 0.056 * S, 6);

  const usableW = innerSpan - 0.18 * S;
  const maceLeanX = -0.14;

  for (let i = 0; i < L.maceCount; i++) {
    const u = L.maceCount === 1 ? 0 : (i / (L.maceCount - 1)) - 0.5;
    const mx = u * usableW;
    const idx = i + 1;

    const yoke = makeMesh(`rack_cradle_yoke_${idx}`, yokeGeo, matLeather);
    yoke.position.set(mx, L.cradleY, L.cradleZ);
    yoke.rotation.x = Math.PI * 0.5;
    animGroup.add(yoke);

    const maceGroup = makeGroup(`arena_mace_${idx}`);
    maceGroup.position.set(mx, L.troughFloorY - 0.006 * S, L.troughZ + 0.012 * S);
    maceGroup.rotation.set(maceLeanX, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.03);

    const shaft = markNamedPart(makeMesh(`mace_shaft_${idx}`, shaftGeo, matWoodDark));
    maceGroup.add(shaft);

    const wrap = makeMesh(`mace_grip_wrap_${idx}`, gripWrapGeo, matLeather);
    maceGroup.add(wrap);

    const pRing = makeMesh(`mace_pommel_ring_${idx}`, pommelRingGeo, matBrass);
    pRing.position.set(0, 0.018 * S, 0);
    pRing.rotation.x = Math.PI * 0.5;
    maceGroup.add(pRing);

    const bolster = makeMesh(`mace_bolster_${idx}`, new THREE.CylinderGeometry(0.029 * S, 0.025 * S, 0.036 * S, 10), matBrass);
    bolster.position.set(0, 0.295 * S, 0);
    maceGroup.add(bolster);

    const headBaseY = 0.765 * S;
    if (i % 2 === 0) {
      const fCore = markNamedPart(makeMesh(`mace_flanged_core_${idx}`, flangedCoreGeo, matIron));
      fCore.position.set(0, headBaseY, 0);
      maceGroup.add(fCore);

      for (let fi = 0; fi < 6; fi++) {
        const ang = (fi / 6) * Math.PI * 2;
        const flange = makeMesh(`mace_flange_${idx}_${fi + 1}`, flangeGeo, matSteel);
        flange.position.set(0, headBaseY, 0);
        flange.rotation.y = ang;
        maceGroup.add(flange);
      }

      const neckBand = makeMesh(`mace_neck_band_${idx}`, new THREE.TorusGeometry(0.031 * S, 0.007 * S, 6, 12), matBrass);
      neckBand.position.set(0, headBaseY + 0.012 * S, 0);
      neckBand.rotation.x = Math.PI * 0.5;
      maceGroup.add(neckBand);
    } else {
      const orbY = headBaseY + 0.075 * S;
      const orb = markNamedPart(makeMesh(`mace_morningstar_orb_${idx}`, starOrbGeo, matIron));
      orb.position.set(0, orbY, 0);
      maceGroup.add(orb);

      const collar = makeMesh(`mace_morningstar_collar_${idx}`, starCollarGeo, matBrass);
      collar.position.set(0, orbY, 0);
      collar.rotation.x = Math.PI * 0.5;
      maceGroup.add(collar);

      for (let si = 0; si < 6; si++) {
        const ang = (si / 6) * Math.PI * 2;
        const spike = makeMesh(`mace_spike_eq_${idx}_${si + 1}`, starSpikeGeo, matSteel);
        spike.position.set(Math.cos(ang) * 0.082 * S, orbY, Math.sin(ang) * 0.082 * S);
        spike.rotation.z = -Math.PI * 0.5;
        spike.rotation.y = -ang;
        maceGroup.add(spike);
      }

      const topSpike = makeMesh(`mace_spike_top_${idx}`, starSpikeGeo, matSteel);
      topSpike.position.set(0, orbY + 0.086 * S, 0);
      maceGroup.add(topSpike);
    }

    animGroup.add(maceGroup);

    addSocket(`slot_${idx}`, animGroup, [mx, L.cradleY, L.cradleZ], [maceLeanX, 0, 0], {
      accepts: ['weapon_melee', 'tool']
    });
  }

  yokeGeo.dispose();
  shaftGeo.dispose();
  gripWrapGeo.dispose();
  pommelRingGeo.dispose();
  flangedCoreGeo.dispose();
  flangeGeo.dispose();
  starOrbGeo.dispose();
  starCollarGeo.dispose();
  starSpikeGeo.dispose();

  const barBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.14 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bMount = makeMesh(`rack_bar_bracket_${tag}`, barBracketGeo, matIron);
    bMount.position.set(sx * L.uprightX, L.barHingeY, L.postZ + L.postD * 0.5 + 0.055 * S);
    animGroup.add(bMount);
  }
  barBracketGeo.dispose();

  const barPivot = markNamedPart(mountPivotAtLocal('bar_pivot', animGroup, [0, L.barHingeY, L.barHingeZ], {
    role: 'retaining_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const barOffset = makeOffsetGroup(barPivot, 'bar_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const barRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightX * 2 + 0.04 * S, 0.036 * S, 0.032 * S, 0.007 * S, {
    segments: 1, smoothness: 2.5
  }));
  const barRail = markNamedPart(makeMesh('rack_locking_bar', barRailGeo, matIron));
  barRail.position.set(0, -L.barDropH, 0.042 * S);
  barOffset.add(barRail);
  barRailGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ax = sx * (L.uprightX - 0.01 * S);
    makeStrutBetween(`rack_bar_arm_${tag}`, [ax, 0, 0], [ax, -L.barDropH, 0.042 * S], 0.015 * S, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: barOffset
    });
    const hingePin = makeMesh(`rack_bar_pin_${tag}`, new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.068 * S, 8), matBrass);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(ax, 0, 0);
    barOffset.add(hingePin);
  }

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.044 * S], [0.052 * S, 0.044 * S], [0.042 * S, -0.048 * S], [0, -0.068 * S], [-0.042 * S, -0.048 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('rack_lock_clasp', claspPlateGeo, matBrass));
  claspPlate.position.set(0, -L.barDropH, 0.058 * S);
  barOffset.add(claspPlate);
  claspPlateGeo.dispose();

  const lockRune = makeMesh('rack_lock_rune_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matEmber, false);
  lockRune.position.set(0, -L.barDropH - 0.004 * S, 0.074 * S);
  barOffset.add(lockRune);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.uprightX - L.postW * 0.5 - 0.012 * S, L.leverY, L.postZ + 0.015 * S
  ], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const leverHub = makeMesh('rack_lever_hub', new THREE.CylinderGeometry(0.034 * S, 0.038 * S, 0.046 * S, 10), matIron);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(-0.014 * S, 0, 0);
  leverOffset.add(leverHub);

  const leverRodGeo = makeTaperedTube(
    [[-0.024 * S, 0, 0], [-0.036 * S, 0.14 * S, 0.09 * S], [-0.038 * S, 0.24 * S, 0.15 * S]],
    [0.014 * S, 0.012 * S, 0.016 * S],
    10, 8, { capEnds: true }
  );
  const leverRod = markNamedPart(makeMesh('rack_lever_arm', leverRodGeo, matIron));
  leverOffset.add(leverRod);
  leverRodGeo.dispose();

  const leverGrip = makeMesh('rack_lever_grip', new THREE.CylinderGeometry(0.022 * S, 0.018 * S, 0.095 * S, 10), matCloth);
  leverGrip.position.set(-0.038 * S, 0.215 * S, 0.135 * S);
  leverGrip.rotation.x = 0.55;
  leverOffset.add(leverGrip);

  const leverCap = makeMesh('rack_lever_cap', new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
  leverCap.position.set(-0.038 * S, 0.258 * S, 0.162 * S);
  leverOffset.add(leverCap);

  let topStackY = L.headerY + L.headerH * 0.5 + 0.030 * S;
  if (L.hasArenaCrest) {
    const shieldPts = [
      [-0.145 * S, 0.125 * S],
      [0.145 * S, 0.125 * S],
      [0.135 * S, -0.025 * S],
      [0.075 * S, -0.115 * S],
      [0, -0.165 * S],
      [-0.075 * S, -0.115 * S],
      [-0.135 * S, -0.025 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.036 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('rack_arena_crest_shield', shieldGeo, matBrass));
    shieldMesh.position.set(0, L.headerY + L.headerH * 0.5 + 0.095 * S, L.postZ + L.postD * 0.5 + 0.022 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_arena_crest_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5E1B24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B24E';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#F2DEC0';
      ctx2d.lineWidth = 12;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26, h * 0.74);
      ctx2d.lineTo(w * 0.74, h * 0.26);
      ctx2d.moveTo(w * 0.74, h * 0.74);
      ctx2d.lineTo(w * 0.26, h * 0.26);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E2B24E';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('rack_crest_emblem_decal', shieldMesh, matCrestDecal, [0.18 * S, 0.18 * S], {
      face: '+z',
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const brazierPairs = [
      [0, 0],
      [0.036 * S, 0.008 * S],
      [0.024 * S, 0.038 * S],
      [0.062 * S, 0.075 * S],
      [0.056 * S, 0.095 * S],
      [0, 0.088 * S]
    ];
    const brazierGeo = makeLatheProfile(brazierPairs, 10, null, 35);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.uprightX;
      const by = L.headerY + L.headerH * 0.5 + 0.026 * S;

      const cup = markNamedPart(makeMesh(`rack_finial_brazier_${tag}`, brazierGeo, matIron));
      cup.position.set(bx, by, L.postZ);
      animGroup.add(cup);

      const ember = makeMesh(`rack_finial_ember_${tag}`, emberGeo, matEmber, false);
      ember.position.set(bx, by + 0.105 * S, L.postZ);
      ember.rotation.set(0.25, 0.6 * sx, 0.15);
      animGroup.add(ember);
    }
    brazierGeo.dispose();
    emberGeo.dispose();
    topStackY = L.headerY + L.headerH * 0.5 + 0.22 * S;
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.troughFloorY + 0.02 * S, L.troughZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_arena_mace_rack',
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