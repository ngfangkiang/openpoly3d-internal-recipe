// Asset: train_station_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Heritage stylized train station signpost with hanging platform board, directional arrow blades, timetable cabinet, clock & gooseneck lantern.

export const meta = {
  id: 'train_station_signpost',
  name: 'Train Station Signpost',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['train', 'station', 'signpost', 'railway', 'platform', 'wayfinding', 'lantern', 'clock'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown for mounting small birds, beacons, or seasonal toppers',
    wall_mount: 'Mid-post bracket mount for hanging small flower baskets or ticket scanners',
    vfx_emitter: 'Lantern light core anchor for warm glow halos or moth particle emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_green',
      options: ['heritage_green', 'metro_navy', 'victorian_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.10,
      min: 2.40,
      max: 3.80,
      step: 0.10
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasClockAndLantern: {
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
      label: 'Heritage Green Station Post',
      values: { colorway: 'heritage_green', accentColor: '', postHeight: 3.10, signCount: 3, hasClockAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Stop Sign',
      values: { colorway: 'metro_navy', accentColor: '', postHeight: 2.40, signCount: 1, hasClockAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Terminus Post',
      values: { colorway: 'victorian_crimson', accentColor: '', postHeight: 3.80, signCount: 4, hasClockAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Express Platform Post',
      values: { colorway: 'metro_navy', accentColor: '#FF9E2C', postHeight: 3.20, signCount: 3, hasClockAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Way Junction Directional Post',
      values: { colorway: 'victorian_crimson', accentColor: '#00E5FF', postHeight: 2.80, signCount: 4, hasClockAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_station_bench',
    'railway_ticket_kiosk',
    'platform_luggage_trolley',
    'heritage_station_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_green', 'metro_navy', 'victorian_crimson'], 'heritage_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.80, 3.10);
  const signCount = clampInt(options.signCount, 1, 4, 3);
  const hasClockAndLantern = options.hasClockAndLantern !== undefined ? Boolean(options.hasClockAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasClockAndLantern, nightMode, scale: scaleVal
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
    heritage_green:    { post: '#264E3B', enamel: '#1D4232', cream: '#F5EEDB', brass: '#D4A24C', iron: '#353C46', stone: '#7C838E', glow: '#FF9E2C' },
    metro_navy:        { post: '#233B5D', enamel: '#1A2D4A', cream: '#EFF4FA', brass: '#C8B084', iron: '#2F3640', stone: '#78808C', glow: '#FFB84D' },
    victorian_crimson: { post: '#6E242E', enamel: '#571A23', cream: '#FAF1E2', brass: '#DFAA4E', iron: '#38343A', stone: '#837D7A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH = 0.22 * S;
  const pedestalTopY = plinthH + 0.26 * S;
  const rPlinth = 0.24 * S;
  const rPostBase = 0.068 * S;
  const rPostTop = 0.048 * S;
  const rFinial = 0.056 * S;

  const armY = postH - 0.28 * S;
  const armLen = 0.90 * S;
  const boardW = 0.76 * S;
  const boardH = 0.28 * S;
  const boardD = 0.056 * S;
  const boardX = 0.49 * S;
  const boardY = armY - 0.24 * S;

  const timetableW = 0.38 * S;
  const timetableH = 0.44 * S;
  const timetableD = 0.068 * S;
  const timetableY = 0.90 * S;
  const timetableZ = rPostBase + 0.042 * S + timetableD * 0.5;

  const bladeLen = 0.52 * S;
  const bladeH = 0.112 * S;
  const bladeD = 0.030 * S;
  const bladeBaseY = 1.28 * S;
  const bladeTopLimitY = armY - 0.44 * S;

  const rClock = 0.165 * S;
  const clockD = 0.088 * S;
  const clockX = -0.34 * S;
  const clockY = armY - 0.06 * S;

  const rLantern = 0.072 * S;
  const lanternX = boardX;
  const lanternY = armY + 0.14 * S;

  const L = strictLayout({
    S, postH, plinthH, pedestalTopY, rPlinth, rPostBase, rPostTop, rFinial,
    armY, armLen, boardW, boardH, boardD, boardX, boardY,
    timetableW, timetableH, timetableD, timetableY, timetableZ,
    bladeLen, bladeH, bladeD, bladeBaseY, bladeTopLimitY,
    rClock, clockD, clockX, clockY,
    rLantern, lanternX, lanternY,
    signCount, hasClockAndLantern
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const matStone = makeMat('mat_signpost_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matPost = makeMat('mat_signpost_post', 'primary_surface', {
    color: pal.post, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
  });
  const matEnamel = makeMat('mat_signpost_enamel', 'secondary_trim', {
    color: pal.enamel, roughness: 0.34, metalness: 0.14
  });
  const matCream = makeMat('mat_signpost_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.40, metalness: 0.06
  });
  const matBrass = makeMat('mat_signpost_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_signpost_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_signpost_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_signpost_lantern_core', 'emissive_core', {
    color: '#FFF4D6', roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLampStrip = makeMat('mat_signpost_lamp_strip', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_signpost_stone) matByName.mat_signpost_stone.color.set(p.stone);
    if (matByName.mat_signpost_post) matByName.mat_signpost_post.color.set(p.post);
    if (matByName.mat_signpost_enamel) matByName.mat_signpost_enamel.color.set(p.enamel);
    if (matByName.mat_signpost_cream) matByName.mat_signpost_cream.color.set(p.cream);
    if (matByName.mat_signpost_brass) matByName.mat_signpost_brass.color.set(p.brass);
    if (matByName.mat_signpost_iron) matByName.mat_signpost_iron.color.set(p.iron);
    if (matByName.mat_signpost_lantern_core) {
      setDayEmissive(matByName.mat_signpost_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_signpost_lantern_core, gHex, 1.55);
    }
    if (matByName.mat_signpost_lamp_strip) {
      setDayEmissive(matByName.mat_signpost_lamp_strip, gHex, 0.08);
      setNightEmissive(matByName.mat_signpost_lamp_strip, gHex, 1.25);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.56],
    [L.rPlinth * 0.90, L.plinthH * 0.72],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 32));
  const plinthMesh = markNamedPart(makeMesh('signpost_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [0.168 * S, L.plinthH - 0.015 * S],
    [0.168 * S, L.plinthH + 0.042 * S],
    [0.140 * S, L.plinthH + 0.075 * S],
    [0.112 * S, L.plinthH + 0.18 * S],
    [0.095 * S, L.plinthH + 0.22 * S],
    [L.rPostBase * 1.18, L.pedestalTopY],
    [0, L.pedestalTopY]
  ], lodSeg(14, 10), null, 38));
  const pedestalMesh = markNamedPart(makeMesh('signpost_cast_pedestal', pedestalGeo, matPost));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.182 * S, L.plinthH + 0.008 * S, Math.sin(ang) * 0.182 * S);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, L.pedestalTopY - 0.06 * S],
    [L.rPostBase, L.pedestalTopY - 0.06 * S],
    [L.rPostBase, L.pedestalTopY + 0.05 * S],
    [L.rPostBase * 0.90, L.timetableY],
    [L.rPostBase * 0.82, L.bladeBaseY],
    [L.rPostTop * 1.05, L.armY - 0.12 * S],
    [L.rPostTop, L.postH - 0.16 * S],
    [0, L.postH - 0.16 * S]
  ], lodSeg(14, 10), null, 45);
  const postMesh = markNamedPart(makeMesh('signpost_main_post', postGeo, matPost));
  animGroup.add(postMesh);
  postGeo.dispose();

  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rPostBase * 1.24, -0.022 * S],
    [L.rPostBase * 1.32, 0],
    [L.rPostBase * 1.24, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10), null, 35));
  for (const [rIdx, ry] of [[1, L.pedestalTopY + 0.02 * S], [2, L.timetableY + 0.28 * S]]) {
    const ring = makeMesh(`post_brass_ring_${rIdx}`, ringGeo, matBrass);
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.postH - 0.19 * S],
    [L.rPostTop * 1.15, L.postH - 0.19 * S],
    [L.rPostTop * 1.62, L.postH - 0.14 * S],
    [L.rPostTop * 1.18, L.postH - 0.10 * S],
    [L.rFinial * 0.72, L.postH - 0.08 * S],
    [L.rFinial, L.postH - 0.05 * S],
    [L.rFinial * 0.78, L.postH - 0.02 * S],
    [0.012 * S, L.postH],
    [0, L.postH]
  ], lodSeg(14, 10), null, 40));
  const finialMesh = markNamedPart(makeMesh('signpost_top_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.14 * S, 0.022 * S, 2, smoothVal));
  const armCollar = markNamedPart(makeMesh('cantilever_hub_collar', armCollarGeo, matIron));
  armCollar.position.set(0, L.armY, 0);
  animGroup.add(armCollar);
  armCollarGeo.dispose();

  const armBar = markNamedPart(makeStrutBetween(
    'cantilever_arm_bar',
    [-0.14 * S, L.armY, 0],
    [L.armLen, L.armY, 0],
    [0.024 * S, 0.020 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  ));

  const armEndCapGeo = makeLatheProfile([
    [0, -0.02 * S],
    [0.032 * S, 0],
    [0.022 * S, 0.032 * S],
    [0, 0.055 * S]
  ], 10);
  const armTipCap = makeMesh('cantilever_tip_finial', armEndCapGeo, matBrass);
  armTipCap.rotation.z = -Math.PI / 2;
  armTipCap.position.set(L.armLen - 0.008 * S, L.armY, 0);
  animGroup.add(armTipCap);
  const armCounterCap = makeMesh('cantilever_rear_finial', armEndCapGeo, matBrass);
  armCounterCap.rotation.z = Math.PI / 2;
  armCounterCap.position.set(-0.135 * S, L.armY, 0);
  animGroup.add(armCounterCap);
  armEndCapGeo.dispose();

  makeStrutBetween(
    'cantilever_diag_brace',
    [0, L.armY - 0.34 * S, 0],
    [L.armLen * 0.44, L.armY, 0],
    [0.018 * S, 0.016 * S],
    matIron,
    { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );

  const scrollGeo = makeTaperedTube([
    [0.04 * S, L.armY - 0.16 * S, 0],
    [0.14 * S, L.armY - 0.14 * S, 0],
    [0.20 * S, L.armY - 0.08 * S, 0],
    [0.16 * S, L.armY - 0.02 * S, 0],
    [0.26 * S, L.armY - 0.01 * S, 0]
  ], 0.010 * S, 14, 6);
  const scrollMesh = makeMesh('cantilever_scroll_accent', scrollGeo, matBrass);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.016 * S, 2, smoothVal));
  const boardMesh = markNamedPart(makeMesh('station_main_nameboard', boardGeo, matEnamel));
  boardMesh.position.set(L.boardX, L.boardY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.026 * S, 0.026 * S, L.boardD + 0.016 * S, 0.008 * S, 1, 2.8));
  const boardTopTrim = makeMesh('nameboard_top_trim', trimBarGeo, matBrass);
  boardTopTrim.position.set(L.boardX, L.boardY + L.boardH * 0.5 - 0.004 * S, 0);
  animGroup.add(boardTopTrim);
  const boardBotTrim = makeMesh('nameboard_bot_trim', trimBarGeo, matBrass);
  boardBotTrim.position.set(L.boardX, L.boardY - L.boardH * 0.5 + 0.004 * S, 0);
  animGroup.add(boardBotTrim);
  trimBarGeo.dispose();

  const boardChainHalfX = L.boardW * 0.34;
  const ringLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 12);
  for (const [cIdx, cx] of [[1, L.boardX - boardChainHalfX], [2, L.boardX + boardChainHalfX]]) {
    makeStrutBetween(
      `nameboard_chain_${cIdx}`,
      [cx, L.armY, 0],
      [cx, L.boardY + L.boardH * 0.5, 0],
      0.009 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    const topLoop = makeMesh(`nameboard_chain_ring_top_${cIdx}`, ringLoopGeo, matBrass);
    topLoop.position.set(cx, L.armY - 0.018 * S, 0);
    animGroup.add(topLoop);
    const botLoop = makeMesh(`nameboard_chain_ring_bot_${cIdx}`, ringLoopGeo, matBrass);
    botLoop.position.set(cx, L.boardY + L.boardH * 0.5 + 0.014 * S, 0);
    animGroup.add(botLoop);
  }
  ringLoopGeo.dispose();

  const matMainSignDecal = makeCanvasDecal('mat_station_nameboard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cream;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.enamel;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(34, 34, w - 68, 52);
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CENTRAL STATION', w * 0.5, 62, w - 90);

    ctx2d.fillStyle = pal.post;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('PLATFORMS 1 - 4', w * 0.5, h * 0.62, w - 84);

    ctx2d.fillStyle = '#B84B39';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EXPRESS  •  METRO  •  REGIONAL', w * 0.5, h * 0.84, w - 90);
  }, {
    width: 512, height: 224, roughness: 0.34, metalness: 0.06,
    dayEmissive: '#FFF5E0', dayEmissiveIntensity: 0.02,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.32
  });

  mountSurfaceDecal('station_nameboard_decal_front', boardMesh, matMainSignDecal, [L.boardW * 0.88, L.boardH * 0.78], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('station_nameboard_decal_back', boardMesh, matMainSignDecal, [L.boardW * 0.88, L.boardH * 0.78], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const timetableGeo = makeRecessedPanel(L.timetableW, L.timetableH, L.timetableD, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const timetableMesh = markNamedPart(makeMesh('station_timetable_cabinet', timetableGeo, matPost));
  timetableMesh.position.set(0, L.timetableY, L.timetableZ);
  animGroup.add(timetableMesh);
  timetableGeo.dispose();

  for (const [bIdx, byOff] of [[1, 0.14 * S], [2, -0.14 * S]]) {
    makeStrutBetween(
      `timetable_mount_bracket_${bIdx}`,
      [0, L.timetableY + byOff, 0],
      [0, L.timetableY + byOff, L.timetableZ - L.timetableD * 0.35],
      0.016 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timetableW + 0.036 * S, 0.026 * S, L.timetableD + 0.042 * S, 0.007 * S, 1, 2.8));
  const timetableHood = makeMesh('timetable_rain_hood', hoodGeo, matBrass);
  timetableHood.position.set(0, L.timetableY + L.timetableH * 0.5 + 0.008 * S, L.timetableZ + 0.014 * S);
  timetableHood.rotation.x = 0.12;
  animGroup.add(timetableHood);
  hoodGeo.dispose();

  const lampBarGeo = makeRoundedBox(L.timetableW * 0.68, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const timetableLamp = makeMesh('timetable_hood_lightbar', lampBarGeo, matLampStrip, false);
  timetableLamp.position.set(0, L.timetableY + L.timetableH * 0.5 - 0.012 * S, L.timetableZ + L.timetableD * 0.5 + 0.004 * S);
  animGroup.add(timetableLamp);
  lampBarGeo.dispose();

  const matTimetableDecal = makeCanvasDecal('mat_station_timetable_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.enamel;
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPARTURES', w * 0.5, 30, w - 24);

    const rows = [
      ['08:15', 'NORTH EXPRESS', 'P1', '#C93B4B'],
      ['08:22', 'HARBOR LINE', 'P2', '#2F6FD6'],
      ['08:30', 'AIRPORT LINK', 'P3', '#3B8C5A'],
      ['08:45', 'WEST METRO', 'P4', '#D4A24C']
    ];
    ctx2d.textAlign = 'left';
    for (let r = 0; r < rows.length; r++) {
      const ry = 82 + r * 44;
      ctx2d.fillStyle = r % 2 === 0 ? '#EAE3D2' : '#F7F3E8';
      ctx2d.fillRect(10, ry - 16, w - 20, 36);
      ctx2d.fillStyle = rows[r][3];
      ctx2d.fillRect(14, ry - 10, 10, 24);
      ctx2d.fillStyle = '#222830';
      ctx2d.font = 'bold 17px monospace';
      ctx2d.fillText(rows[r][0], 30, ry + 2, 62);
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText(rows[r][1], 96, ry + 2, 114);
      ctx2d.fillStyle = pal.enamel;
      ctx2d.fillText(rows[r][2], w - 42, ry + 2, 30);
    }

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(26, 290); ctx2d.lineTo(110, 290); ctx2d.lineTo(154, 326); ctx2d.lineTo(230, 326);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(26, 342); ctx2d.lineTo(110, 314); ctx2d.lineTo(230, 286);
    ctx2d.stroke();
    for (const [sx, sy] of [[26, 290], [110, 290], [154, 326], [230, 326], [110, 314], [230, 286]]) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#222830';
      ctx2d.lineWidth = 2;
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 384, transparent: false, roughness: 0.30, metalness: 0.04,
    dayEmissive: '#FFF7E8', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF0D0', nightEmissiveIntensity: 0.42
  });

  const ttBackGeo = makeRoundedBox(L.timetableW - 0.072 * S, L.timetableH - 0.072 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const ttBackMesh = makeMesh('timetable_chart_plate', ttBackGeo, matCream);
  ttBackMesh.position.set(0, L.timetableY, L.timetableZ + L.timetableD * 0.5 - 0.022 * S);
  animGroup.add(ttBackMesh);
  ttBackGeo.dispose();

  mountSurfaceDecal('timetable_chart_decal', ttBackMesh, matTimetableDecal, [L.timetableW - 0.078 * S, L.timetableH - 0.078 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const ttGlassGeo = makeRoundedBox(L.timetableW - 0.068 * S, L.timetableH - 0.068 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ttGlassMesh = makeMesh('timetable_front_glass', ttGlassGeo, matGlass, false);
  ttGlassMesh.position.set(0, L.timetableY, L.timetableZ + L.timetableD * 0.5 - 0.005 * S);
  animGroup.add(ttGlassMesh);
  ttGlassGeo.dispose();

  const bladeSpecs = [
    { label: 'TICKET HALL', yaw: Math.PI * 0.96, badge: '#2F6FD6' },
    { label: 'METRO TRANSFER', yaw: -Math.PI * 0.78, badge: '#3B8C5A' },
    { label: 'EXPRESS TRACKS', yaw: Math.PI * 0.72, badge: '#C93B4B' },
    { label: 'EXIT & TAXIS', yaw: -Math.PI * 0.24, badge: '#D4A24C' }
  ];

  const bladeSpan = Math.max(0.14 * S, L.bladeTopLimitY - L.bladeBaseY);
  const bladeStep = L.signCount > 1 ? Math.min(0.165 * S, bladeSpan / (L.signCount - 1)) : 0;
  const bladeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S],
    [L.rPostBase * 1.18, -0.044 * S],
    [L.rPostBase * 1.26, 0],
    [L.rPostBase * 1.18, 0.044 * S],
    [0, 0.044 * S]
  ], 12, null, 34));

  const bladeProfile = [
    [0.02 * S, -L.bladeH * 0.5],
    [L.bladeLen - 0.085 * S, -L.bladeH * 0.5],
    [L.bladeLen, 0],
    [L.bladeLen - 0.085 * S, L.bladeH * 0.5],
    [0.02 * S, L.bladeH * 0.5]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, L.bladeD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));

  for (let i = 0; i < L.signCount; i++) {
    const spec = bladeSpecs[i];
    const by = L.signCount === 1
      ? L.bladeBaseY + Math.min(0.18 * S, bladeSpan * 0.45)
      : L.bladeBaseY + i * bladeStep;
    const microTilt = (rand() - 0.5) * 0.035;

    const bladeGroup = makeGroup(`directional_blade_group_${i + 1}`);
    const collar = makeMesh(`blade_collar_${i + 1}`, bladeCollarGeo, matIron);
    bladeGroup.add(collar);

    const bladeMesh = markNamedPart(makeMesh(`directional_blade_${i + 1}`, bladeGeo, matCream));
    bladeGroup.add(bladeMesh);

    const matBladeDecal = makeCanvasDecal(`mat_blade_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cream;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.enamel;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = spec.badge;
      ctx2d.fillRect(14, 16, 22, h - 32);
      ctx2d.fillStyle = '#1E252D';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(spec.label, 48, h * 0.5 + 1, w - 66);
    }, { width: 320, height: 80, roughness: 0.36, metalness: 0.05 });

    mountSurfaceDecal(`blade_decal_front_${i + 1}`, bladeMesh, matBladeDecal, [L.bladeLen * 0.72, L.bladeH * 0.72], {
      face: '+z', offsetUV: [-0.03 * S, 0], surfaceOffset: 0.004 * S, parent: bladeGroup
    });
    mountSurfaceDecal(`blade_decal_back_${i + 1}`, bladeMesh, matBladeDecal, [L.bladeLen * 0.72, L.bladeH * 0.72], {
      face: '-z', offsetUV: [-0.03 * S, 0], surfaceOffset: 0.004 * S, parent: bladeGroup
    });

    bladeGroup.position.set(0, by, 0);
    bladeGroup.rotation.set(0, spec.yaw, microTilt);
    animGroup.add(bladeGroup);
  }
  bladeCollarGeo.dispose();
  bladeGeo.dispose();

  if (L.hasClockAndLantern) {
    const neckPts = [
      [0, L.armY + 0.04 * S, 0],
      [L.lanternX * 0.35, L.armY + 0.30 * S, 0],
      [L.lanternX * 0.78, L.armY + 0.36 * S, 0],
      [L.lanternX, L.armY + 0.32 * S, 0],
      [L.lanternX, L.lanternY + 0.11 * S, 0]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.020 * S, 0.017 * S, 0.016 * S, 0.015 * S, 0.014 * S], 16, 8);
    const neckMesh = markNamedPart(makeMesh('lantern_gooseneck_arm', neckGeo, matIron));
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const hoodLanternGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.125 * S],
      [0.026 * S, 0.115 * S],
      [0.052 * S, 0.088 * S],
      [L.rLantern * 1.48, 0.055 * S],
      [L.rLantern * 1.15, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(14, 10), null, 34));
    const lanternHood = markNamedPart(makeMesh('station_lantern_hood', hoodLanternGeo, matBrass));
    lanternHood.position.set(L.lanternX, L.lanternY, 0);
    animGroup.add(lanternHood);
    hoodLanternGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.105 * S],
      [0.018 * S, -0.090 * S],
      [L.rLantern * 0.92, -0.068 * S],
      [L.rLantern * 1.04, -0.054 * S],
      [0, -0.054 * S]
    ], lodSeg(12, 8), null, 36));
    const lanternBase = makeMesh('station_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(L.lanternX, L.lanternY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, -0.044 * S],
      [L.rLantern * 0.52, -0.040 * S],
      [L.rLantern * 0.58, 0.004 * S],
      [L.rLantern * 0.42, 0.036 * S],
      [0, 0.042 * S]
    ], 12);
    const lanternCore = markNamedPart(makeMesh('station_lantern_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(L.lanternX, L.lanternY, 0);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.054 * S],
      [L.rLantern * 0.86, -0.054 * S],
      [L.rLantern * 1.02, 0.046 * S],
      [0, 0.046 * S]
    ], lodSeg(12, 8));
    const lanternGlass = makeMesh('station_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, L.lanternY, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ga = (g * Math.PI) / 2 + Math.PI / 4;
      makeStrutBetween(
        `lantern_guard_bar_${g + 1}`,
        [L.lanternX + Math.cos(ga) * L.rLantern * 0.92, L.lanternY - 0.056 * S, Math.sin(ga) * L.rLantern * 0.92],
        [L.lanternX + Math.cos(ga) * L.rLantern * 1.08, L.lanternY + 0.048 * S, Math.sin(ga) * L.rLantern * 1.08],
        0.006 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    makeStrutBetween(
      'clock_mount_arm',
      [0, L.clockY, 0],
      [L.clockX + L.rClock * 0.86, L.clockY, 0],
      0.018 * S,
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'clock_mount_brace',
      [0, L.clockY - 0.18 * S, 0],
      [L.clockX + L.rClock * 0.72, L.clockY - 0.02 * S, 0],
      0.013 * S,
      matBrass,
      { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
    );

    const clockDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.clockD * 0.5],
      [L.rClock * 0.88, -L.clockD * 0.5],
      [L.rClock * 1.04, -L.clockD * 0.36],
      [L.rClock, 0],
      [L.rClock * 1.04, L.clockD * 0.36],
      [L.rClock * 0.88, L.clockD * 0.5],
      [0, L.clockD * 0.5]
    ], lodSeg(18, 12), null, 34));
    const clockDrum = markNamedPart(makeMesh('station_heritage_clock', clockDrumGeo, matBrass));
    clockDrum.position.set(L.clockX, L.clockY, 0);
    clockDrum.rotation.x = Math.PI / 2;
    animGroup.add(clockDrum);
    clockDrumGeo.dispose();

    const matClockFace = makeCanvasDecal('mat_station_clock_face', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#FFF9EC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#252B33';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();

      for (let t = 0; t < 12; t++) {
        const a = (t * Math.PI) / 6 - Math.PI / 2;
        const inner = t % 3 === 0 ? rad * 0.72 : rad * 0.80;
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.lineWidth = t % 3 === 0 ? 7 : 4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.92, cy + Math.sin(a) * rad * 0.92);
        ctx2d.stroke();
      }

      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 9;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx - rad * 0.44, cy - rad * 0.28);
      ctx2d.stroke();

      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
      ctx2d.stroke();

      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
      dayEmissive: '#FFF5DE', dayEmissiveIntensity: 0.04,
      nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.75
    });

    const clockFaceDiam = L.rClock * 1.66;
    mountSurfaceDecal('station_clock_face_front', clockDrum, matClockFace, [clockFaceDiam, clockFaceDiam], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('station_clock_face_back', clockDrum, matClockFace, [clockFaceDiam, clockFaceDiam], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.postH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.timetableY - 0.28 * S, L.rPostBase + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'vfx_emitter',
    animGroup,
    L.hasClockAndLantern ? [L.lanternX, L.lanternY, 0] : [0, L.postH - 0.04 * S, 0],
    [0, 0, 0],
    { accepts: ['vfx_status'] }
  );

  addAutoCollider([plinthMesh, pedestalMesh, postMesh, timetableMesh], {
    name: 'col_signpost_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([armBar, boardMesh], {
    name: 'col_signpost_canopy',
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