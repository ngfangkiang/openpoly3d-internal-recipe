// Asset: basketball_chain_net_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized streetball basketball hoop with gooseneck steel mast, padded base,
// acrylic backboard with shooter's square, breakaway spring rim, galvanized steel chain net,
// optional overhead LED shot clock + court floodlights, and bolted court-side ball rack.

export const meta = {
  id: 'basketball_chain_net_hoop',
  name: 'Basketball Chain Net Hoop',
  pack: 'casual_minigame_pack',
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
  affordances: ['placeable_floor', 'sports_goal', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['basketball', 'hoop', 'streetball', 'chain_net', 'court', 'sports', 'minigame', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of the breakaway steel rim for scoring triggers, basketball snaps, or swish VFX',
    top_stack: 'Top center crown above the backboard/shot clock for banners or court status beacons',
    interior_socket: 'Front base deck anchor for extra sports pickups or court markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_orange',
      options: ['street_orange', 'brooklyn_steel', 'neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.55,
      max: 3.45,
      step: 0.10
    },
    hasShotClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBallRack: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Streetball Classic Hoop',
      values: { colorway: 'street_orange', accentColor: '', hoopHeight: 3.05, hasShotClock: true, hasBallRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Park Practice Hoop',
      values: { colorway: 'brooklyn_steel', accentColor: '', hoopHeight: 2.55, hasShotClock: false, hasBallRack: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Tournament Tower',
      values: { colorway: 'street_orange', accentColor: '#FF9E2C', hoopHeight: 3.45, hasShotClock: true, hasBallRack: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Neon Court',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', hoopHeight: 3.05, hasShotClock: true, hasBallRack: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brooklyn Street Rack',
      values: { colorway: 'brooklyn_steel', accentColor: '#FF3B6B', hoopHeight: 2.85, hasShotClock: false, hasBallRack: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'streetball_leather_basketball',
    'outdoor_court_bleacher_bench',
    'chainlink_court_fence_panel',
    'portable_digital_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_orange', 'brooklyn_steel', 'neon_arcade'], 'street_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.55, 3.45, 3.05);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const hasBallRack = options.hasBallRack !== undefined ? Boolean(options.hasBallRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopHeight, hasShotClock, hasBallRack, nightMode, scale: scaleVal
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
    street_orange:  { pole: '#3A424D', pad: '#263447', rim: '#E85324', trim: '#D9E1E8', concrete: '#7D848D', ball: '#D96B27', led: '#FF9E2C', clockBg: '#1D2229' },
    brooklyn_steel: { pole: '#2B3038', pad: '#1F2329', rim: '#D63F24', trim: '#B8C4D0', concrete: '#6F757D', ball: '#C95A24', led: '#FF3B6B', clockBg: '#171A20' },
    neon_arcade:    { pole: '#2A2F42', pad: '#23325C', rim: '#FF4B2B', trim: '#D0DCF0', concrete: '#666E7C', ball: '#E67322', led: '#00E5FF', clockBg: '#141826' }
  };
  const pal = PALETTES[colorway] || PALETTES.street_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rimY = hoopHeight * S;
  const baseW = 0.78 * S;
  const baseH = 0.24 * S;
  const baseD = 0.96 * S;
  const poleZ = -0.34 * S;
  const rPole = 0.082 * S;
  const padH = Math.min(1.62 * S, rimY * 0.56);
  const padW = 0.28 * S;
  const padD = 0.28 * S;
  const boardW = 1.56 * S;
  const boardH = 1.02 * S;
  const boardD = 0.056 * S;
  const boardZ = 0.14 * S;
  const boardFrontZ = boardZ + boardD * 0.5;
  const boardBackZ = boardZ - boardD * 0.5;
  const boardBottomY = rimY - 0.16 * S;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardTopY = boardBottomY + boardH;
  const mastTopY = boardCenterY + 0.22 * S;
  const rRim = 0.235 * S;
  const rRimTube = 0.016 * S;
  const rimCenterLocalZ = 0.145 * S + rRim;
  const netDrop = 0.45 * S;
  const rBall = 0.128 * S;
  const clockW = 0.52 * S;
  const clockH = 0.34 * S;
  const clockD = 0.16 * S;
  const clockCenterY = boardTopY + 0.12 * S + clockH * 0.5;

  const L = strictLayout({
    S, rimY, baseW, baseH, baseD, poleZ, rPole, padH, padW, padD,
    boardW, boardH, boardD, boardZ, boardFrontZ, boardBackZ,
    boardBottomY, boardCenterY, boardTopY, mastTopY,
    rRim, rRimTube, rimCenterLocalZ, netDrop, rBall,
    clockW, clockH, clockD, clockCenterY,
    hasShotClock, hasBallRack
  });

  const matConcrete = makeMat('mat_hoop_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPole = makeMat('mat_hoop_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78, weathering: roleProfile.weatheringPreset
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matTrim = makeMat('mat_hoop_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRim = makeMat('mat_hoop_rim', 'primary_surface', {
    color: pal.rim, roughness: 0.28, metalness: 0.44, hdrMetalness: 0.72
  });
  const matChain = makeMat('mat_hoop_chain', 'metal_hardware', {
    color: '#CFD8E3', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteelDark = makeMat('mat_hoop_steel_dark', 'metal_hardware', {
    color: '#2A3038', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBoardGlass = makeMat('mat_hoop_board_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBall = makeMat('mat_hoop_ball', 'primary_surface', {
    color: pal.ball, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_hoop_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBoardDecal = makeCanvasDecal('mat_hoop_board_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#E85324';
    ctx2d.lineWidth = 12;
    const sqW = w * 0.34;
    const sqH = h * 0.42;
    ctx2d.strokeRect((w - sqW) * 0.5, h - sqH - 42, sqW, sqH);
    ctx2d.fillStyle = 'rgba(255,255,255,0.88)';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STREET COURT 01', w * 0.5, 68, w - 96);
  }, { width: 512, height: 340, roughness: 0.24, metalness: 0.06, transparent: true, alphaTest: 0.15 });

  const matPadDecal = makeCanvasDecal('mat_hoop_pad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2634';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E85324';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOOP', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRO CHAIN', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 192, roughness: 0.58, metalness: 0.04, transparent: false });

  const matClockScreen = makeCanvasDecal('mat_hoop_clock_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11151B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4454';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SHOT CLOCK', w * 0.5, 56, w - 48);
    ctx2d.fillStyle = '#FF4D2E';
    ctx2d.font = 'bold 168px monospace';
    ctx2d.fillText('24', w * 0.5, 224, w - 48);
  }, {
    width: 384, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    emissive: '#FF4D2E', emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: '#FF4D2E', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FF4D2E', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_hoop_pole) matByName.mat_hoop_pole.color.set(p.pole);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_trim) matByName.mat_hoop_trim.color.set(p.trim);
    if (matByName.mat_hoop_concrete) matByName.mat_hoop_concrete.color.set(p.concrete);
    if (matByName.mat_hoop_ball) matByName.mat_hoop_ball.color.set(p.ball);
    if (matByName.mat_hoop_led) {
      matByName.mat_hoop_led.color.set(lHex);
      setDayEmissive(matByName.mat_hoop_led, lHex, 0.12);
      setNightEmissive(matByName.mat_hoop_led, lHex, 1.45);
    }
    if (matByName.mat_hoop_clock_screen) {
      setDayEmissive(matByName.mat_hoop_clock_screen, '#FF4D2E', 0.25);
      setNightEmissive(matByName.mat_hoop_clock_screen, '#FF4D2E', 1.15);
    }
  });

  // ---- 1. Weighted Concrete Base, Flange Plate & Pole Pad ----
  const baseGroup = makeGroup('hoop_base_group');
  animGroup.add(baseGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.35, 0.92));
  const plinthMesh = markNamedPart(makeMesh('hoop_concrete_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.baseH * 0.5, L.poleZ + 0.06 * S);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.036 * S, 0.36 * S, 0.010 * S, 2, 2.5));
  const flangeMesh = markNamedPart(makeMesh('hoop_anchor_flange', flangeGeo, matSteelDark));
  flangeMesh.position.set(0, L.baseH + 0.012 * S, L.poleZ);
  baseGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.032 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`hoop_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * 0.135 * S, L.baseH + 0.032 * S, L.poleZ + sz * 0.135 * S);
      baseGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Gusset fins bracing mast to flange
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.12 * S, 0], [0, 0.14 * S]], 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (let gi = 0; gi < 4; gi++) {
    const g = makeMesh(`hoop_flange_gusset_${gi + 1}`, gussetGeo, matPole);
    g.position.set(0, L.baseH + 0.024 * S, L.poleZ);
    g.rotation.y = (gi * Math.PI) * 0.5;
    baseGroup.add(g);
  }
  gussetGeo.dispose();

  // Protective foam pole pad + 3 cinch straps + front badge decal
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.044 * S, 2, 2.25);
  const padMesh = markNamedPart(makeMesh('hoop_pole_pad', padGeo, matPad));
  padMesh.position.set(0, L.baseH + 0.08 * S + L.padH * 0.5, L.poleZ);
  baseGroup.add(padMesh);
  padGeo.dispose();

  const strapGeo = makeRoundedBox(L.padW + 0.018 * S, 0.036 * S, L.padD + 0.018 * S, 0.012 * S, 1, 2.5);
  for (const [si, frac] of [0.18, 0.50, 0.82].entries()) {
    const strap = makeMesh(`hoop_pad_strap_${si + 1}`, strapGeo, matSteelDark);
    strap.position.set(0, L.baseH + 0.08 * S + L.padH * frac, L.poleZ);
    baseGroup.add(strap);
  }
  strapGeo.dispose();

  mountSurfaceDecal('hoop_pad_emblem', padMesh, matPadDecal, [0.20 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.005 * S,
    parent: baseGroup
  });

  // ---- 2. Heavy Gooseneck Steel Mast & Rear Structural Braces ----
  const mastPts = [
    [0, L.baseH - 0.04 * S, L.poleZ],
    [0, L.mastTopY - 0.24 * S, L.poleZ],
    [0, L.mastTopY + 0.04 * S, L.poleZ + 0.06 * S],
    [0, L.boardCenterY + 0.18 * S, L.poleZ + 0.24 * S],
    [0, L.boardCenterY + 0.06 * S, L.boardBackZ + 0.02 * S]
  ];
  const mastGeo = makeTaperedTube(mastPts, [L.rPole * 1.06, L.rPole, L.rPole * 0.96, L.rPole * 0.90, L.rPole * 0.86], lodSeg(20, 12), lodSeg(12, 8), {
    profile: 'round', capEnds: true
  });
  const mastMesh = markNamedPart(makeMesh('hoop_gooseneck_mast', mastGeo, matPole));
  baseGroup.add(mastMesh);
  mastGeo.dispose();

  // Rear collar & diagonal steel support struts to backboard corners (back-3/4 visual richness)
  const collarGeo = makeRoundedBox(L.rPole * 2.5, 0.11 * S, L.rPole * 2.5, 0.018 * S, 2, 2.4);
  const collarMesh = makeMesh('hoop_mast_brace_collar', collarGeo, matSteelDark);
  collarMesh.position.set(0, L.boardBottomY - 0.42 * S, L.poleZ);
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hoop_diag_brace_${tag}`,
      [sx * 0.07 * S, L.boardBottomY - 0.42 * S, L.poleZ + 0.03 * S],
      [sx * (L.boardW * 0.34), L.boardCenterY - 0.16 * S, L.boardBackZ - 0.02 * S],
      [0.022 * S, 0.018 * S],
      matPole,
      { embed: 0.025 * S, radialSeg: 8, parent: baseGroup }
    );
    makeStrutBetween(
      `hoop_upper_tie_${tag}`,
      [sx * 0.06 * S, L.mastTopY - 0.10 * S, L.poleZ + 0.10 * S],
      [sx * (L.boardW * 0.34), L.boardCenterY + 0.24 * S, L.boardBackZ - 0.02 * S],
      [0.018 * S, 0.016 * S],
      matTrim,
      { embed: 0.022 * S, radialSeg: 8, parent: baseGroup }
    );
  }

  // ---- 3. Backboard Steel H-Frame, Acrylic Panel, Bumper Pad & Shooter's Square ----
  const boardGroup = makeGroup('hoop_backboard_group');
  animGroup.add(boardGroup);

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, 0.062 * S, 0.022 * S, 0.014 * S, { face: '+z' }
  ));
  const boardFrameMesh = markNamedPart(makeMesh('hoop_backboard_frame', frameGeo, matTrim));
  boardFrameMesh.position.set(0, L.boardCenterY, L.boardZ);
  boardGroup.add(boardFrameMesh);
  frameGeo.dispose();

  // Translucent polycarbonate / acrylic inner pane stepped cleanly inside the frame
  const paneGeo = makeRoundedBox(L.boardW - 0.11 * S, L.boardH - 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.6);
  const boardPaneMesh = markNamedPart(makeMesh('hoop_backboard_glass', paneGeo, matBoardGlass, false));
  boardPaneMesh.position.set(0, L.boardCenterY, L.boardZ + 0.008 * S);
  boardGroup.add(boardPaneMesh);
  paneGeo.dispose();

  mountSurfaceDecal('hoop_board_markings', boardPaneMesh, matBoardDecal, [L.boardW - 0.14 * S, L.boardH - 0.14 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardGroup
  });

  // Rear steel H-frame reinforcement bars (visible in back-3/4 and through glass)
  const rearBarVGeo = makeRoundedBox(0.054 * S, L.boardH - 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.6);
  const rearBarHGeo = makeRoundedBox(L.boardW - 0.24 * S, 0.054 * S, 0.036 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`hoop_rear_rail_${sx > 0 ? 'l' : 'r'}`, rearBarVGeo, matSteelDark);
    vBar.position.set(sx * (L.boardW * 0.34), L.boardCenterY, L.boardBackZ - 0.018 * S);
    boardGroup.add(vBar);
  }
  const hBar = makeMesh('hoop_rear_crossbar', rearBarHGeo, matSteelDark);
  hBar.position.set(0, L.boardCenterY + 0.04 * S, L.boardBackZ - 0.022 * S);
  boardGroup.add(hBar);
  rearBarVGeo.dispose();
  rearBarHGeo.dispose();

  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.044 * S, 0.012 * S, 1, 2.5));
  const mountPlate = makeMesh('hoop_rear_mount_plate', mountPlateGeo, matPole);
  mountPlate.position.set(0, L.boardCenterY + 0.04 * S, L.boardBackZ - 0.032 * S);
  boardGroup.add(mountPlate);
  mountPlateGeo.dispose();

  // Bottom protective foam bumper along backboard lower edge
  const botPadGeo = makeRoundedBox(L.boardW + 0.028 * S, 0.068 * S, L.boardD + 0.028 * S, 0.020 * S, 2, 2.2);
  const botPad = markNamedPart(makeMesh('hoop_backboard_pad', botPadGeo, matPad));
  botPad.position.set(0, L.boardBottomY - 0.008 * S, L.boardZ);
  boardGroup.add(botPad);
  botPadGeo.dispose();

  // Localized LED accent strip along top rim of backboard frame (subtle day, glowing night)
  const ledStripGeo = makeRoundedBox(L.boardW - 0.18 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const ledStrip = makeMesh('hoop_board_led_strip', ledStripGeo, matLed, false);
  ledStrip.position.set(0, L.boardTopY + 0.006 * S, L.boardZ + 0.014 * S);
  boardGroup.add(ledStrip);
  ledStripGeo.dispose();

  // ---- 4. Breakaway Spring-Loaded Rim Pivot & Galvanized Chain Net ----
  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.boardFrontZ + 0.004 * S], {
    role: 'breakaway_rim',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 26] },
    defaultOpenRatio: 0
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [0, 0, 0] });

  const rimBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const rimBracket = makeMesh('hoop_rim_flange', rimBracketGeo, matRim);
  rimBracket.position.set(0, -0.018 * S, 0.014 * S);
  rimOffset.add(rimBracket);
  rimBracketGeo.dispose();

  const springBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.135 * S, 0.014 * S, 2, 2.4));
  const springBox = markNamedPart(makeMesh('hoop_breakaway_housing', springBoxGeo, matRim));
  springBox.position.set(0, -0.028 * S, 0.075 * S);
  rimOffset.add(springBox);
  springBoxGeo.dispose();

  // Twin under-rim gusset struts bridging spring housing to steel rim
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_rim_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.042 * S, -0.058 * S, 0.11 * S],
      [sx * 0.13 * S, -0.006 * S, L.rimCenterLocalZ - L.rRim * 0.72],
      [0.012 * S, 0.010 * S],
      matRim,
      { embed: 0.014 * S, radialSeg: 6, parent: rimOffset }
    );
  }

  // Steel safety-orange rim torus
  const rimTorusGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, lodSeg(12, 8), lodSeg(28, 18));
  const rimRing = markNamedPart(makeMesh('hoop_steel_rim', rimTorusGeo, matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, L.rimCenterLocalZ);
  rimOffset.add(rimRing);
  rimTorusGeo.dispose();

  // Sculpted galvanized steel chain net: 12 S-hooks + 24 diamond chain strands + 36 interlocking link rings
  const chainGroup = markNamedPart(makeGroup('hoop_chain_net'));
  chainGroup.position.set(0, 0, L.rimCenterLocalZ);
  rimOffset.add(chainGroup);

  const hookCount = 12;
  const rTopNet = L.rRim * 0.96;
  const rMidNet = L.rRim * 0.64;
  const rBotNet = L.rRim * 0.68;
  const hookGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 5, 8);
  const linkGeo = new THREE.TorusGeometry(0.020 * S, 0.0052 * S, 5, 8);

  const evalNetPoint = (angleRad, u) => {
    const r = u < 0.72
      ? rTopNet + (rMidNet - rTopNet) * Math.pow(u / 0.72, 0.85)
      : rMidNet + (rBotNet - rMidNet) * ((u - 0.72) / 0.28);
    const y = -0.014 * S - u * L.netDrop;
    return [Math.cos(angleRad) * r, y, Math.sin(angleRad) * r];
  };

  for (let i = 0; i < hookCount; i++) {
    const baseAng = (i / hookCount) * Math.PI * 2;
    const hook = makeMesh(`hoop_net_hook_${i + 1}`, hookGeo, matChain, false);
    hook.position.set(Math.cos(baseAng) * rTopNet, -0.016 * S, Math.sin(baseAng) * rTopNet);
    hook.rotation.y = -baseAng;
    chainGroup.add(hook);

    // Criss-crossing CW (+1) and CCW (-1) galvanized chain strands
    for (const dir of [-1, 1]) {
      const pts = [];
      const steps = 6;
      const twistSpan = (Math.PI * 2 / hookCount) * 1.5 * dir;
      for (let k = 0; k <= steps; k++) {
        const u = k / steps;
        pts.push(evalNetPoint(baseAng + twistSpan * u, u));
      }
      const strandGeo = makeTaperedTube(pts, 0.0046 * S, lodSeg(9, 6), 5, { profile: 'round', capEnds: true });
      const strand = makeMesh(`hoop_chain_strand_${i + 1}_${dir > 0 ? 'cw' : 'ccw'}`, strandGeo, matChain, false);
      chainGroup.add(strand);
      strandGeo.dispose();
    }

    // 3 horizontal diamond-node link tiers for unmistakable metallic chain silhouette
    for (const [ti, uTier] of [0.24, 0.56, 0.88].entries()) {
      const tierAng = baseAng + (ti % 2 === 0 ? 0.5 : 0) * (Math.PI * 2 / hookCount);
      const [lx, ly, lz] = evalNetPoint(tierAng, uTier);
      const link = makeMesh(`hoop_chain_link_${ti + 1}_${i + 1}`, linkGeo, matChain, false);
      link.position.set(lx, ly, lz);
      link.rotation.set(0.28, -tierAng + Math.PI * 0.5, (ti % 2 === 0 ? 0.35 : -0.35));
      chainGroup.add(link);
    }
  }
  hookGeo.dispose();
  linkGeo.dispose();

  // ---- 5. Optional Overhead Shot Clock & Twin Court Floodlights ----
  if (L.hasShotClock) {
    const clockGroup = markNamedPart(makeGroup('hoop_shot_clock_group'));
    animGroup.add(clockGroup);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `hoop_clock_riser_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.16 * S, L.boardTopY - 0.02 * S, L.boardZ - 0.01 * S],
        [sx * 0.16 * S, L.clockCenterY - L.clockH * 0.44, L.boardZ - 0.01 * S],
        [0.018 * S, 0.016 * S],
        matSteelDark,
        { embed: 0.020 * S, radialSeg: 8, parent: clockGroup }
      );
    }

    const clockBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.clockW, L.clockH, L.clockD, 0.038 * S, 0.022 * S, 0.014 * S, { face: '+z' }
    ));
    const clockBody = markNamedPart(makeMesh('hoop_shot_clock_body', clockBodyGeo, matSteelDark));
    clockBody.position.set(0, L.clockCenterY, L.boardZ - 0.01 * S);
    clockGroup.add(clockBody);
    clockBodyGeo.dispose();

    mountSurfaceDecal('hoop_shot_clock_display', clockBody, matClockScreen, [L.clockW - 0.085 * S, L.clockH - 0.085 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.020 * S,
      surfaceOffset: 0.004 * S,
      parent: clockGroup
    });

    // Twin side court floodlight pods angled toward rim
    const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.11 * S, 0.016 * S, 2, 2.3));
    const lampLensGeo = makeRoundedBox(0.105 * S, 0.062 * S, 0.016 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.clockW * 0.5 + 0.13 * S);
      makeStrutBetween(
        `hoop_lamp_arm_${tag}`,
        [sx * (L.clockW * 0.46), L.clockCenterY, L.boardZ - 0.01 * S],
        [lx, L.clockCenterY + 0.02 * S, L.boardZ + 0.02 * S],
        0.014 * S,
        matPole,
        { embed: 0.018 * S, radialSeg: 6, parent: clockGroup }
      );
      const lampNode = makeGroup(`hoop_lamp_${tag}`);
      lampNode.position.set(lx, L.clockCenterY + 0.02 * S, L.boardZ + 0.03 * S);
      lampNode.rotation.set(0.32, -sx * 0.20, 0);
      clockGroup.add(lampNode);

      lampNode.add(makeMesh(`hoop_lamp_housing_${tag}`, lampBodyGeo, matPole));
      const lens = makeMesh(`hoop_lamp_lens_${tag}`, lampLensGeo, matLed, false);
      lens.position.set(0, 0, 0.052 * S);
      lampNode.add(lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();
  }

  // ---- 6. Optional Bolted Court-Side Ball Rack & Basketballs ----
  let rackGroup = null;
  if (L.hasBallRack) {
    rackGroup = markNamedPart(makeGroup('hoop_ball_rack_group'));
    animGroup.add(rackGroup);

    const rackX = L.baseW * 0.5 + 0.24 * S;
    const rackZ = L.poleZ + 0.06 * S;
    const rackD = 0.64 * S;
    const rackH = 0.48 * S;

    // Bolted steel side tie rails anchoring rack cleanly into concrete base
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `hoop_rack_tie_${sz > 0 ? 'f' : 'b'}`,
        [L.baseW * 0.46, 0.08 * S, rackZ + sz * 0.22 * S],
        [rackX - 0.10 * S, 0.08 * S, rackZ + sz * 0.22 * S],
        0.018 * S,
        matSteelDark,
        { embed: 0.022 * S, radialSeg: 6, parent: rackGroup }
      );
    }

    // Floor-resting steel skid frame + twin cradle rails
    const skidGeo = makeRoundedBox(0.32 * S, 0.036 * S, rackD, 0.010 * S, 1, 2.5);
    const skidMesh = makeMesh('hoop_rack_skid', skidGeo, matSteelDark);
    skidMesh.position.set(rackX, 0.018 * S, rackZ);
    rackGroup.add(skidMesh);
    skidGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `hoop_rack_post_in_${sz > 0 ? 'f' : 'b'}`,
        [rackX - 0.11 * S, 0.02 * S, rackZ + sz * (rackD * 0.44)],
        [rackX - 0.11 * S, rackH, rackZ + sz * (rackD * 0.44)],
        0.015 * S,
        matPole,
        { embed: 0.012 * S, radialSeg: 6, parent: rackGroup }
      );
      makeStrutBetween(
        `hoop_rack_post_out_${sz > 0 ? 'f' : 'b'}`,
        [rackX + 0.11 * S, 0.02 * S, rackZ + sz * (rackD * 0.44)],
        [rackX + 0.11 * S, rackH, rackZ + sz * (rackD * 0.44)],
        0.015 * S,
        matPole,
        { embed: 0.012 * S, radialSeg: 6, parent: rackGroup }
      );
    }
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `hoop_rack_rail_${sx > 0 ? 'out' : 'in'}`,
        [rackX + sx * 0.11 * S, rackH, rackZ - rackD * 0.46],
        [rackX + sx * 0.11 * S, rackH, rackZ + rackD * 0.46],
        0.016 * S,
        matTrim,
        { embed: 0.012 * S, radialSeg: 6, parent: rackGroup }
      );
    }

    // Two stylized basketballs seated securely in the cradle rails
    const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(16, 12), lodSeg(12, 8));
    const seamGeo = new THREE.TorusGeometry(L.rBall * 1.008, 0.005 * S, 5, 20);
    for (const [bi, bzOff] of [-0.155 * S, 0.155 * S].entries()) {
      const bNode = makeGroup(`hoop_basketball_${bi + 1}`);
      bNode.position.set(rackX, rackH + L.rBall * 0.68, rackZ + bzOff);
      bNode.rotation.set(0.25 * (bi + 1), 0.7 * bi, 0.18 * (bi - 0.5));
      rackGroup.add(bNode);

      bNode.add(makeMesh(`hoop_basketball_body_${bi + 1}`, ballGeo, matBall));
      const seamEq = makeMesh(`hoop_basketball_seam_eq_${bi + 1}`, seamGeo, matSteelDark, false);
      bNode.add(seamEq);
      const seamMer = makeMesh(`hoop_basketball_seam_mer_${bi + 1}`, seamGeo, matSteelDark, false);
      seamMer.rotation.y = Math.PI * 0.5;
      bNode.add(seamMer);
    }
    ballGeo.dispose();
    seamGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('slot_1', rimOffset, [0, 0, L.rimCenterLocalZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasShotClock ? L.clockCenterY + L.clockH * 0.5 : L.boardTopY + 0.02 * S, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseH, L.poleZ + L.baseD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_hoop_base_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardGroup, rimPivot], {
    name: 'col_hoop_backboard_rim',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (rackGroup) {
    addAutoCollider(rackGroup, {
      name: 'col_hoop_ball_rack',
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