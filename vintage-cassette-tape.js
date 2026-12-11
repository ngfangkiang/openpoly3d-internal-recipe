// Asset: vintage_cassette_tape | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Standalone retro audio cassette tape with spinning twin spoked reels, recessed clear window,
// printed Side A/B decals, brass hardware, and toggleable unspooled magnetic tape ribbon.

export const meta = {
  id: 'vintage_cassette_tape',
  name: 'Vintage Cassette Tape',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_pickup', 'retro_audio_log', 'customizable_colorway'],
  sceneTags: ['cassette', 'tape', 'retro', 'vintage', 'audio', '80s', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for handheld inspection or inventory pickup',
    top_stack: 'Top spine anchor for stacking another cassette or small desk prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'smoke_noir', 'neon_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapeBias: {
      type: 'number',
      group: 'proportion',
      default: 0.35,
      min: 0.15,
      max: 0.85,
      step: 0.05
    },
    hasLooseTape: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 80s Mixtape',
      values: { colorway: 'classic_ivory', accentColor: '', tapeBias: 0.35, hasLooseTape: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Cassette',
      values: { colorway: 'smoke_noir', accentColor: '', tapeBias: 0.50, hasLooseTape: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Oversized Amber Tape',
      values: { colorway: 'neon_amber', accentColor: '', tapeBias: 0.80, hasLooseTape: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Synthwave Night Tape',
      values: { colorway: 'smoke_noir', accentColor: '#00E5FF', tapeBias: 0.25, hasLooseTape: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Rewound Ivory',
      values: { colorway: 'classic_ivory', accentColor: '#FF3B6B', tapeBias: 0.70, hasLooseTape: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'retro_boombox_player',
    'vintage_crt_monitor',
    'floppy_disk_stack',
    'analog_walkman_player'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'smoke_noir', 'neon_amber'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapeBias = clamp(options.tapeBias, 0.15, 0.85, 0.35);
  const hasLooseTape = options.hasLooseTape !== undefined ? Boolean(options.hasLooseTape) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({ colorway, accentColor, tapeBias, hasLooseTape, nightMode, scale: scaleVal });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_ivory: {
      shell: '#E6DBC4',
      bridge: '#383D46',
      hub: '#F5F0E3',
      metal: '#C89B4B',
      tape: '#4A2B1D',
      stripe: '#D95D2E',
      labelBg: '#F6EEDF',
      labelInk: '#2E2A25',
      glow: '#FF9E2C'
    },
    smoke_noir: {
      shell: '#3B414B',
      bridge: '#262A32',
      hub: '#DCE4EC',
      metal: '#A8B4C0',
      tape: '#3A2318',
      stripe: '#2FA4A9',
      labelBg: '#E7ECEF',
      labelInk: '#1F252D',
      glow: '#00E5FF'
    },
    neon_amber: {
      shell: '#D68C3A',
      bridge: '#323036',
      hub: '#FFF3D8',
      metal: '#D4A24C',
      tape: '#422518',
      stripe: '#264B73',
      labelBg: '#F8EED6',
      labelInk: '#252B36',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const accentHex = resolveHex(accentColor, pal.glow);
  const stripeHex = resolveHex(accentColor, pal.stripe);

  const S = scaleVal;
  const shellW = 0.48 * S;
  const shellH = 0.31 * S;
  const shellD = 0.064 * S;
  const bridgeH = 0.068 * S;
  const bridgeBotW = 0.35 * S;
  const bridgeTopW = 0.30 * S;
  const bridgeD = 0.082 * S;
  const windowW = 0.27 * S;
  const windowH = 0.094 * S;
  const windowY = shellH * 0.56;
  const windowD = 0.022 * S;
  const windowRecess = 0.011 * S;
  const windowCenterZ = shellD * 0.5 + 0.007 * S;
  const reelOffsetX = 0.084 * S;
  const reelZ = windowCenterZ + 0.002 * S;
  const rPackLeft = (0.022 + 0.021 * tapeBias) * S;
  const rPackRight = (0.022 + 0.021 * (1.0 - tapeBias)) * S;
  const rHubOuter = 0.020 * S;
  const rHubInner = 0.013 * S;
  const rScrew = 0.0085 * S;

  const L = strictLayout({
    S, shellW, shellH, shellD, bridgeH, bridgeBotW, bridgeTopW, bridgeD,
    windowW, windowH, windowY, windowD, windowRecess, windowCenterZ,
    reelOffsetX, reelZ, rPackLeft, rPackRight, rHubOuter, rHubInner, rScrew
  });

  const matShell = makeMat('mat_tape_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.68,
    metalness: 0.03,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBridge = makeMat('mat_tape_bridge', 'secondary_trim', {
    color: pal.bridge,
    roughness: 0.78,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matHub = makeMat('mat_tape_hub', 'secondary_trim', {
    color: pal.hub,
    roughness: 0.44,
    metalness: 0.02
  });
  const matTape = makeMat('mat_tape_ribbon', 'primary_surface', {
    color: pal.tape,
    roughness: 0.18,
    metalness: 0.22
  });
  const matMetal = makeMat('mat_tape_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_tape_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLed = makeMat('mat_tape_led', 'emissive_core', {
    color: accentHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tape_shell) matByName.mat_tape_shell.color.set(p.shell);
    if (matByName.mat_tape_bridge) matByName.mat_tape_bridge.color.set(p.bridge);
    if (matByName.mat_tape_hub) matByName.mat_tape_hub.color.set(p.hub);
    if (matByName.mat_tape_metal) matByName.mat_tape_metal.color.set(p.metal);
    if (matByName.mat_tape_ribbon) matByName.mat_tape_ribbon.color.set(p.tape);
    if (matByName.mat_tape_led) {
      matByName.mat_tape_led.color.set(gHex);
      setDayEmissive(matByName.mat_tape_led, gHex, 0.16);
      setNightEmissive(matByName.mat_tape_led, gHex, 1.35);
    }
  });

  // Primary cassette shell body
  const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shellW, L.shellH, L.shellD, 0.014 * S, 2, 2.35));
  const shellMesh = markNamedPart(makeMesh('cassette_shell_body', shellGeo, matShell));
  shellMesh.position.set(0, L.shellH * 0.5, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Bottom trapezoidal magnetic-head bridge (sits flush at y = 0, proud of shell on +Z/-Z)
  const bridgePts = [
    [-L.bridgeBotW * 0.5, 0],
    [L.bridgeBotW * 0.5, 0],
    [L.bridgeTopW * 0.5, L.bridgeH],
    [-L.bridgeTopW * 0.5, L.bridgeH]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, L.bridgeD, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.007 * S,
    bevelSegments: 2
  }));
  const bridgeMesh = markNamedPart(makeMesh('cassette_head_bridge', bridgeGeo, matBridge));
  bridgeMesh.position.set(0, 0, 0);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  // Bridge capstan & guide pin collars (front & back) + central pressure pad & copper spring
  const pinCollarGeo = makeLatheProfile([
    [0.006 * S, 0], [0.012 * S, 0], [0.012 * S, 0.007 * S], [0.006 * S, 0.007 * S], [0.006 * S, 0]
  ], 12);
  for (const sz of [-1, 1]) {
    for (const [pIdx, px, py] of [[1, -0.098 * S, 0.024 * S], [2, -0.052 * S, 0.032 * S], [3, 0.052 * S, 0.032 * S], [4, 0.098 * S, 0.024 * S]]) {
      const pin = makeMesh(`bridge_guide_pin_${sz > 0 ? 'f' : 'b'}_${pIdx}`, pinCollarGeo, matMetal);
      pin.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      pin.position.set(px, py, sz * (L.bridgeD * 0.5 - 0.001 * S));
      animGroup.add(pin);
    }
  }
  pinCollarGeo.dispose();

  const padGeo = makeRoundedBox(0.044 * S, 0.018 * S, L.bridgeD * 0.42, 0.003 * S, 1, 2.5);
  const padMesh = markNamedPart(makeMesh('bridge_pressure_pad', padGeo, matHub));
  padMesh.position.set(0, 0.010 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const springGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.008 * S, L.bridgeD * 0.58, 0.002 * S, 1, 2.6));
  const springMesh = makeMesh('bridge_copper_spring', springGeo, matMetal);
  springMesh.position.set(0, 0.021 * S, 0);
  animGroup.add(springMesh);
  springGeo.dispose();

  // Front & back recessed viewing windows (strictly proud of shell faces to prevent Z-fighting)
  const winFrontGeo = makeRecessedPanel(L.windowW, L.windowH, L.windowD, 0.015 * S, L.windowRecess, 0.004 * S, { upAxis: '+z' });
  const winFront = markNamedPart(makeMesh('cassette_window_bezel_front', winFrontGeo, matBridge));
  winFront.position.set(0, L.windowY, L.windowCenterZ);
  animGroup.add(winFront);
  winFrontGeo.dispose();

  const winBackGeo = makeRecessedPanel(L.windowW, L.windowH, L.windowD, 0.015 * S, L.windowRecess, 0.004 * S, { upAxis: '-z' });
  const winBack = markNamedPart(makeMesh('cassette_window_bezel_back', winBackGeo, matBridge));
  winBack.position.set(0, L.windowY, -L.windowCenterZ);
  animGroup.add(winBack);
  winBackGeo.dispose();

  // Center viewing gauge scale bar inside front & back windows
  const gaugeGeo = makeRoundedBox(0.066 * S, 0.010 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gauge = makeMesh(`window_scale_bar_${sz > 0 ? 'front' : 'back'}`, gaugeGeo, matHub);
    gauge.position.set(0, L.windowY + L.windowH * 0.22, sz * (L.windowCenterZ + 0.001 * S));
    animGroup.add(gauge);
  }
  gaugeGeo.dispose();

  // Twin spinning tape reels (left & right pivots with idleMotion)
  const sprocketPts = makeCogPoints(6, L.rHubOuter, L.rHubInner, 0.44);
  const sprocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sprocketPts, 0.008 * S, 0.0018 * S, {
    axis: 'z',
    cornerRadius: 0.0015 * S,
    bevelSegments: 1
  }));
  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rHubInner * 0.56, 0], [L.rHubInner * 0.56, 0.009 * S], [0, 0.009 * S]
  ], 10);

  const reelConfigs = [
    { tag: 'l', x: -L.reelOffsetX, rPack: L.rPackLeft, rpm: 22 },
    { tag: 'r', x: L.reelOffsetX, rPack: L.rPackRight, rpm: 28 }
  ];

  for (const rc of reelConfigs) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${rc.tag}_pivot`, animGroup, [rc.x, L.windowY, L.reelZ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: rc.rpm, spinAxis: 'z' }
    }));

    const packGeo = makeLatheProfile([
      [0, -0.003 * S], [rc.rPack, -0.003 * S], [rc.rPack, 0.003 * S], [0, 0.003 * S]
    ], 18);
    const packMesh = makeMesh(`tape_pack_${rc.tag}`, packGeo, matTape);
    packMesh.rotation.x = Math.PI * 0.5;
    packMesh.position.set(0, 0, -0.001 * S);
    reelPivot.add(packMesh);
    packGeo.dispose();

    const hubMesh = makeMesh(`reel_hub_${rc.tag}`, sprocketGeo, matHub);
    hubMesh.position.set(0, 0, 0.001 * S);
    reelPivot.add(hubMesh);

    const coreMesh = makeMesh(`reel_spindle_${rc.tag}`, spindleGeo, matBridge);
    coreMesh.rotation.x = Math.PI * 0.5;
    coreMesh.position.set(0, 0, -0.003 * S);
    reelPivot.add(coreMesh);

    // Mirror static hub detail inside rear window for back_34 richness
    const rearHub = makeMesh(`reel_hub_rear_${rc.tag}`, sprocketGeo, matHub);
    rearHub.position.set(rc.x, L.windowY, -L.reelZ - 0.001 * S);
    animGroup.add(rearHub);
  }
  sprocketGeo.dispose();
  spindleGeo.dispose();

  // Clear acrylic window panes (front & back)
  const paneGeo = makeRoundedBox(L.windowW - 0.030 * S, L.windowH - 0.028 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const pane = markNamedPart(makeMesh(`cassette_window_glass_${sz > 0 ? 'front' : 'back'}`, paneGeo, matGlass, false));
    pane.position.set(0, L.windowY, sz * (L.windowCenterZ + L.windowD * 0.5 - 0.002 * S));
    animGroup.add(pane);
  }
  paneGeo.dispose();

  // Unobstructed retro printed decals (Side A top & bottom strips + Side B rear top strip)
  const drawHeaderLabel = (ctx2d, w, h, sideText, titleText) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = stripeHex;
    ctx2d.fillRect(0, h * 0.68, w, h * 0.14);
    ctx2d.fillStyle = pal.bridge;
    ctx2d.fillRect(0, h * 0.85, w, h * 0.07);
    ctx2d.strokeStyle = 'rgba(40,32,24,0.22)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(sideText, 26, h * 0.36, 130);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText(titleText, w - 26, h * 0.36, w - 190);
  };

  const matLabelFrontTop = makeCanvasDecal('mat_label_front_top', (ctx2d, w, h) => {
    drawHeaderLabel(ctx2d, w, h, 'SIDE A', 'OLD TAPE 86');
  }, { width: 512, height: 128, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('cassette_label_front_top', shellMesh, matLabelFrontTop, [L.shellW * 0.80, 0.068 * S], {
    face: '+z',
    offsetUV: [0, 0.098 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matLabelFrontBot = makeCanvasDecal('mat_label_front_bot', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = stripeHex;
    ctx2d.fillRect(0, 0, w, 10);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('C-90  HIGH BIAS  70us EQ', w * 0.5, h * 0.56, w - 36);
  }, { width: 512, height: 64, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('cassette_label_front_bot', shellMesh, matLabelFrontBot, [L.shellW * 0.78, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -0.056 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matLabelBackTop = makeCanvasDecal('mat_label_back_top', (ctx2d, w, h) => {
    drawHeaderLabel(ctx2d, w, h, 'SIDE B', 'ARCHIVE LOG');
  }, { width: 512, height: 128, roughness: 0.76, metalness: 0.02 });
  mountSurfaceDecal('cassette_label_back_top', shellMesh, matLabelBackTop, [L.shellW * 0.80, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0.098 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top spine ridge & twin write-protect knock-out tabs (top-down silhouette polish)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shellW * 0.64, 0.010 * S, L.shellD * 0.48, 0.003 * S, 1, 2.5));
  const spineMesh = markNamedPart(makeMesh('cassette_top_spine', spineGeo, matBridge));
  spineMesh.position.set(0, L.shellH + 0.003 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, L.shellD * 0.42, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`cassette_write_tab_${sx > 0 ? 'l' : 'r'}`, tabGeo, matMetal);
    tab.position.set(sx * (L.shellW * 0.40), L.shellH + 0.003 * S, 0);
    animGroup.add(tab);
  }
  tabGeo.dispose();

  // Tactile side grip ridges (3 per side)
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.shellD * 0.56, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const gy = L.shellH * (0.36 + i * 0.14);
      const grip = makeMesh(`cassette_grip_${sx > 0 ? 'l' : 'r'}_${i + 1}`, gripGeo, matBridge);
      grip.position.set(sx * (L.shellW * 0.5 + 0.002 * S), gy, 0);
      animGroup.add(grip);
    }
  }
  gripGeo.dispose();

  // Corner brass screws (front & back) + bottom-center bridge screw
  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew, 0.004 * S], [L.rScrew * 0.62, 0.007 * S], [0, 0.0075 * S]
  ], 10));
  const screwCoords = [
    [-L.shellW * 0.44, L.shellH * 0.90],
    [L.shellW * 0.44, L.shellH * 0.90],
    [-L.shellW * 0.44, L.shellH * 0.11],
    [L.shellW * 0.44, L.shellH * 0.11]
  ];
  for (const sz of [-1, 1]) {
    for (let i = 0; i < screwCoords.length; i++) {
      const [sx, sy] = screwCoords[i];
      const sc = makeMesh(`cassette_screw_${sz > 0 ? 'f' : 'b'}_${i + 1}`, screwGeo, matMetal);
      sc.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      sc.position.set(sx, sy, sz * (L.shellD * 0.5 - 0.001 * S));
      animGroup.add(sc);
    }
  }
  const bridgeScrew = makeMesh('cassette_bridge_screw_center', screwGeo, matMetal);
  bridgeScrew.rotation.x = Math.PI * 0.5;
  bridgeScrew.position.set(0, L.bridgeH * 0.72, L.bridgeD * 0.5 - 0.001 * S);
  animGroup.add(bridgeScrew);
  screwGeo.dispose();

  // Localized phosphor/LED status accent bar (<= 2% surface area for clean nightMode contrast)
  const ledGeo = makeRoundedBox(0.042 * S, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const ledMesh = markNamedPart(makeMesh('cassette_status_led', ledGeo, matLed, false));
  ledMesh.position.set(-L.shellW * 0.31, L.windowY + L.windowH * 0.5 + 0.018 * S, L.shellD * 0.5 + 0.003 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Optional unspooled magnetic tape ribbon spilling out from the bottom head bridge
  if (hasLooseTape) {
    const ribbonPts = [
      [-0.032 * S, 0.014 * S, L.bridgeD * 0.28],
      [-0.020 * S, 0.014 * S, L.bridgeD * 0.5 + 0.038 * S],
      [0.055 * S, 0.016 * S, L.bridgeD * 0.5 + 0.095 * S],
      [0.145 * S, 0.022 * S, L.bridgeD * 0.5 + 0.088 * S],
      [0.175 * S, 0.015 * S, L.bridgeD * 0.5 + 0.032 * S],
      [0.115 * S, 0.014 * S, L.bridgeD * 0.5 + 0.012 * S],
      [0.032 * S, 0.014 * S, L.bridgeD * 0.28]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, 0.009 * S, 24, 6, {
      profile: 'ribbon',
      aspect: 0.22,
      normalHint: [0, 1, 0]
    });
    const ribbonMesh = markNamedPart(makeMesh('cassette_loose_tape_loop', ribbonGeo, matTape));
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const curlPts = [
      [0.082 * S, 0.016 * S, L.bridgeD * 0.5 + 0.092 * S],
      [0.132 * S, 0.030 * S, L.bridgeD * 0.5 + 0.128 * S],
      [0.195 * S, 0.020 * S, L.bridgeD * 0.5 + 0.105 * S],
      [0.175 * S, 0.015 * S, L.bridgeD * 0.5 + 0.046 * S]
    ];
    const curlGeo = makeTaperedTube(curlPts, 0.0085 * S, 16, 6, {
      profile: 'ribbon',
      aspect: 0.20,
      normalHint: [0, 1, 0]
    });
    animGroup.add(makeMesh('cassette_loose_tape_curl', curlGeo, matTape));
    curlGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.shellH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.shellH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cassette_body',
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