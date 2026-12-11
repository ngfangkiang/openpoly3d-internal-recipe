// Asset: wooden_bird_feeder | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Pedestal cozy artisan wooden bird feeder with hollow seed hopper, hinged gable roof lid, 4 perches, and optional wrought-iron hanging solar lantern.
// Rig: hinge_mechanism (lid_pivot at upper-rear hopper rim, -X open) | Align: bottom-only

export const meta = {
  id: 'wooden_bird_feeder',
  name: 'Wooden Bird Feeder',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_luminaire'],
  sceneTags: ['garden', 'bird_feeder', 'wood', 'camping', 'outdoor', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow wooden seed hopper for birdseed piles or small collectible pickups',
    top_stack: 'Top ridge of the hinged gable roof for perching birds or small decorative props',
    slot_1: 'Front feeding tray deck for perching birds, seed cups, or tiny garden ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_cottage',
      options: ['cedar_cottage', 'moss_forest', 'nordic_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    hasSideLantern: {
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
      label: 'Cedar Cottage Feeder',
      values: { colorway: 'cedar_cottage', accentColor: '', postHeight: 1.15, hasSideLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Stand',
      values: { colorway: 'nordic_birch', accentColor: '', postHeight: 0.75, hasSideLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Forest Gazebo Feeder',
      values: { colorway: 'moss_forest', accentColor: '', postHeight: 1.40, hasSideLantern: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Twilight Feeder',
      values: { colorway: 'cedar_cottage', accentColor: '#FF9E2C', postHeight: 1.10, hasSideLantern: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Refill Moss Feeder',
      values: { colorway: 'moss_forest', accentColor: '#56A846', postHeight: 1.25, hasSideLantern: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_garden_bench',
    'hanging_flower_basket',
    'brass_camping_lantern',
    'wooden_birdhouse_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_cottage', 'moss_forest', 'nordic_birch'], 'cedar_cottage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.75, 1.45, 1.15);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSideLantern, openAmount, nightMode, scale: scaleVal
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
    cedar_cottage: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      roof: '#4F6B4E',
      stone: '#7A828E',
      brass: '#D4A24C',
      iron: '#3A414A',
      seed: '#DFB262',
      glow: '#FF9E2C'
    },
    moss_forest: {
      wood: '#85603E',
      darkWood: '#523B26',
      roof: '#3B6E47',
      stone: '#6D7673',
      brass: '#C99846',
      iron: '#323A38',
      seed: '#D9AE5B',
      glow: '#FFB84D'
    },
    nordic_birch: {
      wood: '#C7A376',
      darkWood: '#8A6744',
      roof: '#5A7385',
      stone: '#8D95A0',
      brass: '#DFB25C',
      iron: '#434B56',
      seed: '#E5BC6E',
      glow: '#FFAD42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_cottage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthH = 0.048 * S;
  const footLen = 0.24 * S;
  const footH = 0.044 * S;
  const postW = 0.088 * S;
  const postH = postHeight * S;
  const trayW = 0.48 * S;
  const trayD = 0.44 * S;
  const trayH = 0.054 * S;
  const trayY = postH;
  const trayFloorY = trayY + trayH * 0.22;
  const hopperW = 0.26 * S;
  const hopperD = 0.22 * S;
  const hopperH = 0.27 * S;
  const lidHingeY = trayFloorY + hopperH;
  const lidHingeZ = -hopperD * 0.5;
  const roofW = 0.56 * S;
  const roofD = 0.50 * S;
  const roofPitchH = 0.175 * S;
  const roofSag = 0.020 * S;

  const L = strictLayout({
    S, plinthH, footLen, footH, postW, postH,
    trayW, trayD, trayH, trayY, trayFloorY,
    hopperW, hopperD, hopperH, lidHingeY, lidHingeZ,
    roofW, roofD, roofPitchH, roofSag, hasSideLantern
  });

  const matWood = makeMat('mat_feeder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_feeder_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matRoof = makeMat('mat_feeder_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matStone = makeMat('mat_feeder_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSeed = makeMat('mat_feeder_seed', 'organic_skin', {
    color: pal.seed, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matBrass = makeMat('mat_feeder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_feeder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_feeder_glass', 'glass_clear', {
    color: '#CBEBF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_feeder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_cottage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_feeder_wood) matByName.mat_feeder_wood.color.set(p.wood);
    if (matByName.mat_feeder_dark_wood) matByName.mat_feeder_dark_wood.color.set(p.darkWood);
    if (matByName.mat_feeder_roof) matByName.mat_feeder_roof.color.set(p.roof);
    if (matByName.mat_feeder_stone) matByName.mat_feeder_stone.color.set(p.stone);
    if (matByName.mat_feeder_brass) matByName.mat_feeder_brass.color.set(p.brass);
    if (matByName.mat_feeder_iron) matByName.mat_feeder_iron.color.set(p.iron);
    if (matByName.mat_feeder_seed) matByName.mat_feeder_seed.color.set(p.seed);
    if (matByName.mat_feeder_glow) {
      matByName.mat_feeder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_feeder_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_feeder_glow, gHex, 1.45);
    }
  });

  // 1. Cross-Footed Base Plinth & Post
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.plinthH, 0.24 * S, 0.014 * S, 2, smooth, 0.90));
  const plinthMesh = markNamedPart(makeMesh('feeder_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, L.footLen, 0.011 * S, 2, smooth, 0.88));
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const footAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
  for (let i = 0; i < footAngles.length; i++) {
    const ang = footAngles[i];
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const foot = makeMesh(`feeder_base_foot_${i + 1}`, footGeo, matDarkWood);
    foot.position.set(dx * (0.145 * S), L.footH * 0.5, dz * (0.145 * S));
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`feeder_foot_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(dx * (0.22 * S), L.footH + 0.004 * S, dz * (0.22 * S));
    animGroup.add(bolt);

    makeStrutBetween(
      `feeder_base_brace_${i + 1}`,
      [dx * (0.19 * S), L.footH * 0.82, dz * (0.19 * S)],
      [dx * (L.postW * 0.36), Math.min(0.25 * S, L.postH * 0.34), dz * (L.postW * 0.36)],
      [0.018 * S, 0.016 * S],
      matWood,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.014 * S, 2, smooth, 0.92));
  const postMesh = markNamedPart(makeMesh('feeder_pedestal_post', postGeo, matWood));
  postMesh.position.set(0, L.postH * 0.5 + 0.012 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.068 * S, 0.014 * S],
    [0.062 * S, 0.034 * S],
    [0.072 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('feeder_post_collar', collarGeo, matDarkWood));
  collarMesh.position.set(0, L.trayY - 0.058 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (let i = 0; i < footAngles.length; i++) {
    const ang = footAngles[i];
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    makeStrutBetween(
      `feeder_tray_corbel_${i + 1}`,
      [dx * (L.postW * 0.38), L.trayY - 0.16 * S, dz * (L.postW * 0.38)],
      [dx * (L.trayW * 0.34), L.trayY + 0.008 * S, dz * (L.trayD * 0.34)],
      [0.016 * S, 0.015 * S],
      matDarkWood,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Feeding Tray, Perch Dowels & Front Artisan Nameplate
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.028 * S, L.trayH * 0.56, 0.010 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('feeder_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.trayY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`feeder_tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      cb.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.trayY + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.014 * S));
      animGroup.add(cb);

      const rv = makeMesh(`feeder_tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      rv.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.trayY + L.trayH * 0.52, sz * (L.trayD * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }
  }
  cornerBracketGeo.dispose();
  boltGeo.dispose();

  const perchGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.068 * S],
    [0.016 * S, 0.076 * S],
    [0.014 * S, 0.088 * S],
    [0, 0.092 * S]
  ], 10);
  const perchDefs = [
    { name: 'feeder_perch_front', pos: [0, L.trayY + L.trayH * 0.48, L.trayD * 0.5 - 0.016 * S], rot: [Math.PI * 0.5, 0, 0] },
    { name: 'feeder_perch_back', pos: [0, L.trayY + L.trayH * 0.48, -L.trayD * 0.5 + 0.016 * S], rot: [-Math.PI * 0.5, 0, 0] },
    { name: 'feeder_perch_left', pos: [L.trayW * 0.5 - 0.016 * S, L.trayY + L.trayH * 0.48, 0], rot: [0, 0, -Math.PI * 0.5] },
    { name: 'feeder_perch_right', pos: [-L.trayW * 0.5 + 0.016 * S, L.trayY + L.trayH * 0.48, 0], rot: [0, 0, Math.PI * 0.5] }
  ];
  for (const pd of perchDefs) {
    const perch = makeMesh(pd.name, perchGeo, matDarkWood);
    perch.position.set(pd.pos[0], pd.pos[1], pd.pos[2]);
    perch.rotation.set(pd.rot[0], pd.rot[1], pd.rot[2]);
    animGroup.add(perch);
  }
  perchGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_feeder_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIRD CAFE', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('feeder_front_plaque', trayMesh, matSignDecal, [0.19 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Hollow Seed Hopper House, Viewing Panes & Birdseed Mounds
  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.026 * S, L.hopperH * 0.78, 0.010 * S, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('feeder_seed_hopper', hopperGeo, matWood));
  hopperMesh.position.set(0, L.trayFloorY + L.hopperH * 0.5 - 0.008 * S, 0);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.15 * S, 0.145 * S, 0.020 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }));
  const winGlassGeo = makeRoundedBox(0.112 * S, 0.106 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const traySeedGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.45, scaleY: 0.34, scaleZ: 0.68, seed: 11 });

  for (const sz of [1, -1]) {
    const sideTag = sz > 0 ? 'front' : 'back';
    const wFrame = makeMesh(`feeder_window_frame_${sideTag}`, winFrameGeo, matDarkWood);
    wFrame.position.set(0, L.trayFloorY + L.hopperH * 0.56, sz * (L.hopperD * 0.5 + 0.005 * S));
    if (sz < 0) wFrame.rotation.y = Math.PI;
    animGroup.add(wFrame);

    const wGlass = makeMesh(`feeder_window_glass_${sideTag}`, winGlassGeo, matGlass, false);
    wGlass.position.set(0, L.trayFloorY + L.hopperH * 0.56, sz * (L.hopperD * 0.5 + 0.008 * S));
    animGroup.add(wGlass);

    const chute = makeMesh(`feeder_seed_chute_${sideTag}`, chuteGeo, matBrass);
    chute.position.set(0, L.trayFloorY + 0.024 * S, sz * (L.hopperD * 0.5 + 0.014 * S));
    chute.rotation.x = sz * 0.24;
    animGroup.add(chute);

    const traySeed = makeMesh(`feeder_tray_seeds_${sideTag}`, traySeedGeo, matSeed);
    traySeed.position.set((rand() - 0.5) * 0.02 * S, L.trayFloorY + 0.012 * S, sz * (L.hopperD * 0.5 + 0.052 * S));
    animGroup.add(traySeed);
  }
  winFrameGeo.dispose();
  winGlassGeo.dispose();
  chuteGeo.dispose();
  traySeedGeo.dispose();

  const innerSeedGeo = makeSmoothBlob(L.hopperW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.65, scaleZ: 0.85, seed: 23
  });
  const innerSeedMesh = markNamedPart(makeMesh('feeder_hopper_seeds', innerSeedGeo, matSeed));
  innerSeedMesh.position.set(0, L.trayFloorY + L.hopperH * 0.52, 0);
  animGroup.add(innerSeedMesh);
  innerSeedGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const hk = makeMesh(`feeder_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    hk.position.set(sx * (L.hopperW * 0.32), L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(hk);
  }
  hingeKnuckleGeo.dispose();

  // 4. Hinged Gable Roof Lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.030 * S, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('feeder_gable_roof', roofGeo, matRoof));
  roofMesh.position.set(0, -0.006 * S, L.hopperD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const gableGeo = makeBeveledExtrude([
    [-L.roofD * 0.36, 0],
    [L.roofD * 0.36, 0],
    [0, L.roofPitchH - 0.012 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const gable = makeMesh(`feeder_roof_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matDarkWood);
    gable.position.set(sx * (L.hopperW * 0.5 + 0.002 * S), -0.004 * S, L.hopperD * 0.5);
    lidOffset.add(gable);
  }
  gableGeo.dispose();

  const ridgeY = evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.014 * S;
  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.022 * S, 0.030 * S, 0.034 * S, 0.008 * S, 2, 2.6));
  const ridgeBeam = markNamedPart(makeMesh('feeder_roof_ridge', ridgeBeamGeo, matDarkWood));
  ridgeBeam.position.set(0, ridgeY, L.hopperD * 0.5);
  lidOffset.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const battenGeo = makeRoundedBox(L.roofW - 0.024 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.6);
  const slopeRows = [-0.145 * S, -0.068 * S, 0.068 * S, 0.145 * S];
  for (let ri = 0; ri < slopeRows.length; ri++) {
    const zOff = slopeRows[ri];
    const yRow = evalFlaredRoofY(0, zOff, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.012 * S;
    const slopeAng = Math.atan2(L.roofPitchH, L.roofD * 0.5) * (zOff > 0 ? 1 : -1);
    const batten = makeMesh(`feeder_roof_batten_${ri + 1}`, battenGeo, matDarkWood);
    batten.position.set(0, yRow, L.hopperD * 0.5 + zOff);
    batten.rotation.x = slopeAng;
    batten.rotation.z = (rand() - 0.5) * 0.025;
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.014 * S, 0.018 * S],
    [0.024 * S, 0.036 * S],
    [0.012 * S, 0.052 * S],
    [0, 0.062 * S]
  ], 12);
  const finialMesh = markNamedPart(makeMesh('feeder_roof_finial', finialGeo, matBrass));
  finialMesh.position.set(0, ridgeY + 0.010 * S, L.hopperD * 0.5);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const hangRing = makeMesh('feeder_hang_ring', new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16), matBrass);
  hangRing.position.set(0, ridgeY + 0.080 * S, L.hopperD * 0.5);
  lidOffset.add(hangRing);

  const eaveBulb = makeMesh('feeder_eave_solar_bulb', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
  eaveBulb.position.set(0, 0.016 * S, L.hopperD + 0.026 * S);
  lidOffset.add(eaveBulb);

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const latchMesh = makeMesh('feeder_front_latch', latchGeo, matBrass);
  latchMesh.position.set(0, -0.018 * S, L.hopperD + 0.012 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 5. Optional Asymmetric Hero Accent: Wrought-Iron Crook & Hanging Brass Solar Lantern
  if (L.hasSideLantern) {
    const mountY = L.trayY - 0.24 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.038 * S, L.postW + 0.022 * S, 0.008 * S, 1, 3.0));
    const postClamp = markNamedPart(makeMesh('feeder_lantern_clamp', clampGeo, matIron));
    postClamp.position.set(0, mountY, 0);
    animGroup.add(postClamp);
    clampGeo.dispose();

    const crookPts = [
      [L.postW * 0.42, mountY, 0],
      [0.13 * S, mountY + 0.02 * S, 0],
      [0.21 * S, mountY + 0.08 * S, 0],
      [0.25 * S, mountY + 0.11 * S, 0],
      [0.275 * S, mountY + 0.085 * S, 0]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8);
    const crookMesh = markNamedPart(makeMesh('feeder_lantern_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const lanX = 0.275 * S;
    const hookY = mountY + 0.072 * S;
    const lanTopY = hookY - 0.032 * S;
    const lanBotY = lanTopY - 0.115 * S;

    const lanChain = makeMesh('feeder_lantern_ring', new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 6, 12), matIron);
    lanChain.position.set(lanX, hookY - 0.014 * S, 0);
    animGroup.add(lanChain);

    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.044 * S, 0.018 * S],
      [0.020 * S, 0.034 * S],
      [0, 0.042 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('feeder_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.032 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.048 * S, 0.014 * S],
      [0.042 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 12);
    const lanBase = makeMesh('feeder_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanBotY, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.038 * S, 0.032 * S, 0.070 * S, 10, 1, false);
    const lanGlass = makeMesh('feeder_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBotY + 0.056 * S, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanBulbGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const lanBulb = markNamedPart(makeMesh('feeder_lantern_bulb', lanBulbGeo, matGlow, false));
    lanBulb.position.set(lanX, lanBotY + 0.056 * S, 0);
    animGroup.add(lanBulb);
    lanBulbGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const a = (si * Math.PI * 0.5) + Math.PI * 0.25;
      const rx = Math.cos(a) * 0.041 * S;
      const rz = Math.sin(a) * 0.041 * S;
      makeStrutBetween(
        `feeder_lantern_bar_${si + 1}`,
        [lanX + rx * 0.88, lanBotY + 0.018 * S, rz * 0.88],
        [lanX + rx, lanTopY - 0.024 * S, rz],
        [0.004 * S, 0.004 * S],
        matBrass,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayFloorY + L.hopperH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, ridgeY + 0.028 * S, L.hopperD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.trayY + L.trayH * 0.5 + 0.012 * S, L.trayD * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_feeder_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([trayMesh, hopperMesh, roofMesh], {
    name: 'col_feeder_house',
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