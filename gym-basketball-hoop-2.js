// Asset: gym_basketball_hoop | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Portable arena-grade basketball hoop stanchion with breakaway rim, woven net,
// tempered glass backboard, optional overhead shot clock, and rear ballast hatch.

export const meta = {
  id: 'gym_basketball_hoop',
  name: 'Gym Basketball Hoop',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_sports_goal', 'breakaway_rim', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'basketball', 'hoop', 'sports', 'court', 'arena', 'stanchion'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    rim_hoop_center: 'Center of the basketball rim for ball pass-through triggers and score VFX',
    top_stack: 'Top hatch of the counterweighted ballast base for towels, cones, or gym gear',
    interior_socket: 'Inside the rear ballast storage bay for weights or spare pump pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_arena',
      options: ['pro_arena', 'varsity_gold', 'street_cobalt']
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
      min: 2.45,
      max: 3.25,
      step: 0.15
    },
    hasShotClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rimFlex: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Arena Stanchion',
      values: { colorway: 'pro_arena', accentColor: '', hoopHeight: 3.05, hasShotClock: true, rimFlex: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Youth Training Hoop',
      values: { colorway: 'street_cobalt', accentColor: '', hoopHeight: 2.45, hasShotClock: false, rimFlex: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Dunk Flex',
      values: { colorway: 'varsity_gold', accentColor: '', hoopHeight: 3.20, hasShotClock: true, rimFlex: 0.75, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Buzzer Beater Night',
      values: { colorway: 'pro_arena', accentColor: '#FF3B30', hoopHeight: 3.05, hasShotClock: true, rimFlex: 0.25, nightMode: true, scale: 0.95 }
    },
    alt_silhouette: {
      label: 'Open Gym Practice Hoop',
      values: { colorway: 'varsity_gold', accentColor: '#00E5FF', hoopHeight: 2.90, hasShotClock: false, rimFlex: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_basketball_rack',
    'gym_wooden_court_bench',
    'gym_wall_scoreboard',
    'gym_locker_bank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_arena', 'varsity_gold', 'street_cobalt'], 'pro_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.45, 3.25, 3.05);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopHeight, hasShotClock, rimFlex, nightMode, scale: scaleVal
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
    pro_arena:     { steel: '#2F3540', frame: '#C2CDD8', pad: '#B82D3C', rim: '#E8531E', rubber: '#262A32', ball: '#D96B27', led: '#FF3B30' },
    varsity_gold:  { steel: '#2A3342', frame: '#D4A24C', pad: '#234C8A', rim: '#EA5B22', rubber: '#282C34', ball: '#D46824', led: '#FF9E2C' },
    street_cobalt: { steel: '#363E4A', frame: '#B8C4D0', pad: '#2F6FD6', rim: '#F05A24', rubber: '#242830', ball: '#CC5E20', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_arena;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rimY = hoopHeight * S;
  const baseW = 1.08 * S;
  const baseH = 0.52 * S;
  const baseD = 1.42 * S;
  const footH = 0.055 * S;
  const baseZ = -0.82 * S;
  const rWheel = 0.072 * S;
  const mastZ = baseZ + baseD * 0.24;
  const mastW = 0.17 * S;
  const mastTopY = rimY - 0.50 * S;
  const padColH = Math.min(1.85 * S, mastTopY - (footH + baseH) - 0.08 * S);
  const boardW = 1.82 * S;
  const boardH = 1.08 * S;
  const boardThick = 0.044 * S;
  const boardZ = 0.56 * S;
  const boardBotY = rimY - 0.16 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const rRim = 0.235 * S;
  const rRimTube = 0.015 * S;
  const rimPivotZ = boardZ + 0.055 * S;
  const rimCenterOffsetZ = rRim + 0.075 * S;
  const netLen = 0.44 * S;
  const rBall = 0.122 * S;
  const clockW = 0.66 * S;
  const clockH = 0.34 * S;
  const clockD = 0.14 * S;
  const clockY = boardBotY + boardH + 0.24 * S;

  const L = strictLayout({
    S, rimY, baseW, baseH, baseD, footH, baseZ, rWheel,
    mastZ, mastW, mastTopY, padColH,
    boardW, boardH, boardThick, boardZ, boardBotY, boardCenterY,
    rRim, rRimTube, rimPivotZ, rimCenterOffsetZ, netLen, rBall,
    clockW, clockH, clockD, clockY
  });

  const smooth = roleProfile.smoothness || 2.5;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matSteel = makeMat('mat_hoop_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: weather
  });
  const matFrame = makeMat('mat_hoop_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: weather
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.76, metalness: 0.02, microKind: 'leather', weathering: weather
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.72
  });
  const matRubber = makeMat('mat_hoop_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: '#F2F4F8', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBall = makeMat('mat_hoop_ball', 'primary_surface', {
    color: pal.ball, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matLed = makeMat('mat_hoop_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBoardLines = makeCanvasDecal('mat_hoop_board_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    const sqW = w * 0.33;
    const sqH = h * 0.42;
    const sqX = (w - sqW) * 0.5;
    const sqY = h - sqH - 28;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.05, transparent: true, alphaTest: 0.25 });

  const matPadLogo = makeCanvasDecal('mat_hoop_pad_logo', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2F4F8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO ARENA', w * 0.5, h * 0.40, w - 56);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SERIES 305', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.05, transparent: true, alphaTest: 0.2 });

  const matRearSpec = makeCanvasDecal('mat_hoop_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BALLAST 420 KG', w * 0.5, h * 0.42, w - 40);
    ctx2d.fillStyle = '#D8E0EA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOCK CASTERS BEFORE PLAY', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12, transparent: false });

  const matClockDecal = makeCanvasDecal('mat_hoop_clock_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10141A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2D3542';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 148px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24', w * 0.34, h * 0.54, w * 0.48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.fillText('08:42', w * 0.76, h * 0.42, w * 0.36);
    ctx2d.fillStyle = '#D8E0EA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('QTR 4', w * 0.76, h * 0.74, w * 0.36);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_arena;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_frame) matByName.mat_hoop_frame.color.set(p.frame);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_ball) matByName.mat_hoop_ball.color.set(p.ball);
    if (matByName.mat_hoop_led) {
      matByName.mat_hoop_led.color.set(gHex);
      setDayEmissive(matByName.mat_hoop_led, gHex, 0.20);
      setNightEmissive(matByName.mat_hoop_led, gHex, 1.35);
    }
    if (matByName.mat_hoop_clock_screen) {
      setDayEmissive(matByName.mat_hoop_clock_screen, gHex, 0.30);
      setNightEmissive(matByName.mat_hoop_clock_screen, gHex, 1.25);
    }
  });

  // ---- 1. Counterweighted Ballast Base, Feet, Transport Wheels & Storage Hatch ----
  const baseBodyGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, smooth, 0.94);
  const baseBody = markNamedPart(makeMesh('hoop_ballast_base', baseBodyGeo, matSteel));
  baseBody.position.set(0, L.footH + L.baseH * 0.5, L.baseZ);
  animGroup.add(baseBody);
  baseBodyGeo.dispose();

  const baseFrontPadGeo = makeRoundedBox(L.baseW + 0.04 * S, L.baseH + 0.02 * S, 0.16 * S, 0.042 * S, 2, 2.3);
  const baseFrontPad = markNamedPart(makeMesh('hoop_base_front_pad', baseFrontPadGeo, matPad));
  baseFrontPad.position.set(0, L.footH + L.baseH * 0.52, L.baseZ + L.baseD * 0.5 + 0.035 * S);
  animGroup.add(baseFrontPad);
  baseFrontPadGeo.dispose();

  mountSurfaceDecal('hoop_base_logo_decal', baseFrontPad, matPadLogo, [0.56 * S, 0.28 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(L.baseW * 0.72, L.baseH * 0.62, 0.04 * S, 0.032 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('hoop_base_rear_panel', rearPanelGeo, matSteel);
  rearPanel.position.set(0, L.footH + L.baseH * 0.52, L.baseZ - L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('hoop_rear_spec_decal', rearPanel, matRearSpec, [0.46 * S, 0.22 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Recessed top ballast storage bay + hinged lid_pivot
  const bayW = L.baseW * 0.56;
  const bayH = 0.14 * S;
  const bayD = L.baseD * 0.34;
  const bayZ = L.baseZ - L.baseD * 0.20;
  const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.032 * S, bayH * 0.72, 0.008 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('hoop_ballast_bay', bayGeo, matSteel));
  bayMesh.position.set(0, L.footH + L.baseH - bayH * 0.35, bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.footH + L.baseH + 0.022 * S, bayZ - bayD * 0.5], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 0] }, defaultOpenRatio: 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });
  const lidMesh = markNamedPart(makeMesh('hoop_ballast_lid', bakeConvexEdgeHighlight(makeRoundedBox(bayW + 0.02 * S, 0.032 * S, bayD + 0.02 * S, 0.009 * S, 2, 2.5)), matFrame));
  lidMesh.position.set(0, 0.016 * S, bayD * 0.5);
  const lidHandle = makeMesh('hoop_ballast_lid_handle', makeRoundedBox(0.16 * S, 0.024 * S, 0.032 * S, 0.007 * S, 1, 2.6), matRubber);
  lidHandle.position.set(0, 0.038 * S, bayD - 0.045 * S);
  lidOffset.add(lidMesh, lidHandle);

  // 4 Floor stabilizer pads + 2 Rear transport caster wheels
  const footGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]], 12);
  const wheelGeo = makeLatheProfile([[0, -0.028 * S], [L.rWheel, -0.028 * S], [L.rWheel, 0.028 * S], [0, 0.028 * S]], 16);
  const hubGeo = makeLatheProfile([[0, -0.032 * S], [L.rWheel * 0.48, -0.032 * S], [L.rWheel * 0.48, 0.032 * S], [0, 0.032 * S]], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`hoop_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.40), 0, L.baseZ + sz * (L.baseD * 0.40));
      animGroup.add(foot);
    }
    const wx = sx * (L.baseW * 0.5 + 0.034 * S);
    const wz = L.baseZ - L.baseD * 0.34;
    const wheel = makeMesh(`hoop_transport_wheel_${tag}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wx, L.rWheel, wz);
    const hub = makeMesh(`hoop_transport_hub_${tag}`, hubGeo, matFrame);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(wx, L.rWheel, wz);
    const bracket = makeMesh(`hoop_wheel_bracket_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.11 * S, 0.012 * S, 1, 2.6), matFrame);
    bracket.position.set(sx * (L.baseW * 0.5 - 0.005 * S), L.rWheel + 0.045 * S, wz);
    animGroup.add(wheel, hub, bracket);
  }
  footGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose();

  // ---- 2. Main Stanchion Mast, Column Padding, Rear Height Crank & Side Ball Holder ----
  const mastBotY = L.footH + L.baseH * 0.45;
  const mastH = L.mastTopY - mastBotY;
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastW, 0.022 * S, 2, smooth));
  const mastMesh = markNamedPart(makeMesh('hoop_main_mast', mastGeo, matSteel));
  mastMesh.position.set(0, mastBotY + mastH * 0.5, L.mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Base collar flange anchoring mast to ballast tank
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.14 * S, 0.08 * S, L.mastW + 0.14 * S, 0.016 * S, 2, 2.5));
  const collar = makeMesh('hoop_mast_collar', collarGeo, matFrame);
  collar.position.set(0, L.footH + L.baseH + 0.025 * S, L.mastZ);
  animGroup.add(collar);
  collarGeo.dispose();

  // Thick protective vinyl column pad + 3 cinch straps
  const padBotY = L.footH + L.baseH + 0.055 * S;
  const colPadGeo = makeRoundedBox(L.mastW + 0.095 * S, L.padColH, L.mastW + 0.095 * S, 0.036 * S, 2, 2.25);
  const colPad = markNamedPart(makeMesh('hoop_mast_padding', colPadGeo, matPad));
  colPad.position.set(0, padBotY + L.padColH * 0.5, L.mastZ + 0.012 * S);
  animGroup.add(colPad);
  colPadGeo.dispose();

  const strapGeo = makeRoundedBox(L.mastW + 0.112 * S, 0.038 * S, L.mastW + 0.112 * S, 0.010 * S, 1, 2.6);
  for (const [sIdx, frac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
    const strap = makeMesh(`hoop_pad_strap_${sIdx}`, strapGeo, matRubber);
    strap.position.set(0, padBotY + L.padColH * frac, L.mastZ + 0.012 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Rear diagonal ballast-to-mast stabilizer struts
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hoop_base_brace_${tag}`,
      [sx * (L.baseW * 0.34), L.footH + L.baseH - 0.02 * S, L.baseZ - L.baseD * 0.36],
      [sx * (L.mastW * 0.42), padBotY + L.padColH * 0.55, L.mastZ - L.mastW * 0.35],
      0.026 * S, matSteel, { parent: animGroup, embed: 0.025 * S }
    );
  }

  // Rear height-adjust gearbox & crank lever_pivot
  const gearY = padBotY + L.padColH * 0.48;
  const gearZ = L.mastZ - L.mastW * 0.5 - 0.068 * S;
  const gearBox = markNamedPart(makeMesh('hoop_crank_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.11 * S, 0.014 * S, 2, 2.5)), matFrame));
  gearBox.position.set(0, gearY, gearZ);
  animGroup.add(gearBox);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, gearY, gearZ - 0.055 * S], {
    role: 'height_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-180, 180] }, defaultOpenRatio: rimFlex
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_crank_offset', { rot: [0, 0, rimFlex * 1.1] });
  makeStrutBetween('hoop_crank_arm', [0, 0, 0.015 * S], [0, -0.18 * S, -0.025 * S], 0.014 * S, matFrame, { parent: leverOffset, embed: 0.012 * S });
  const gripGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.095 * S], [0, 0.095 * S]], 10);
  const crankGrip = makeMesh('hoop_crank_grip', gripGeo, matRubber);
  crankGrip.rotation.x = -Math.PI * 0.5;
  crankGrip.position.set(0, -0.18 * S, -0.025 * S);
  leverOffset.add(crankGrip);
  gripGeo.dispose();

  // Asymmetric focal accent: Side-mounted steel ball holder + stylized basketball on +X of base
  const ballHolderX = L.baseW * 0.5 + 0.17 * S;
  const ballHolderY = L.footH + L.baseH * 0.68;
  const ballHolderZ = L.baseZ + L.baseD * 0.12;
  makeStrutBetween('hoop_ball_ring_arm', [L.baseW * 0.45, ballHolderY, ballHolderZ], [ballHolderX - L.rBall * 0.85, ballHolderY, ballHolderZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
  const holderRing = makeMesh('hoop_ball_ring', new THREE.TorusGeometry(L.rBall * 0.86, 0.013 * S, 8, 18), matFrame);
  holderRing.rotation.x = Math.PI * 0.5;
  holderRing.position.set(ballHolderX, ballHolderY, ballHolderZ);
  const ballMesh = markNamedPart(makeMesh('hoop_side_basketball', new THREE.SphereGeometry(L.rBall, 18, 14), matBall));
  ballMesh.position.set(ballHolderX, ballHolderY + L.rBall * 0.56, ballHolderZ);
  const seamGeo = new THREE.TorusGeometry(L.rBall + 0.002 * S, 0.0045 * S, 6, 20);
  const seamEq = makeMesh('hoop_ball_seam_eq', seamGeo, matRubber);
  seamEq.position.copy(ballMesh.position);
  seamEq.rotation.x = Math.PI * 0.5;
  const seamMer = makeMesh('hoop_ball_seam_mer', seamGeo, matRubber);
  seamMer.position.copy(ballMesh.position);
  seamMer.rotation.y = 0.45;
  animGroup.add(holderRing, ballMesh, seamEq, seamMer);
  seamGeo.dispose();

  // ---- 3. Cantilevered Boom Arm & Rear Backboard H-Frame ----
  const elbowHub = markNamedPart(makeMesh('hoop_boom_elbow', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.024 * S, 2, smooth)), matFrame));
  elbowHub.position.set(0, L.mastTopY, L.mastZ);
  animGroup.add(elbowHub);

  const hFrameZ = L.boardZ - L.boardThick * 0.5 - 0.036 * S;
  const boomMidZ = (L.mastZ + hFrameZ) * 0.5;
  const boomMidY = (L.mastTopY + L.boardCenterY) * 0.5;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hoop_boom_beam_${tag}`,
      [sx * 0.095 * S, L.mastTopY + 0.03 * S, L.mastZ],
      [sx * 0.26 * S, L.boardCenterY + 0.14 * S, hFrameZ],
      0.034 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
    );
    makeStrutBetween(
      `hoop_boom_lower_${tag}`,
      [sx * 0.085 * S, L.mastTopY - 0.34 * S, L.mastZ + 0.02 * S],
      [sx * 0.26 * S, L.boardBotY + 0.18 * S, hFrameZ],
      0.026 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
    );
  }
  // Central actuator brace under boom
  makeStrutBetween(
    'hoop_boom_actuator',
    [0, L.mastTopY - 0.54 * S, L.mastZ + 0.05 * S],
    [0, boomMidY - 0.06 * S, boomMidZ + 0.04 * S],
    0.030 * S, matFrame, { parent: animGroup, embed: 0.03 * S }
  );

  // Rear steel H-frame welded behind backboard (rich back_34 detail)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const vBar = makeMesh(`hoop_hframe_v_${tag}`, makeRoundedBox(0.052 * S, L.boardH - 0.14 * S, 0.042 * S, 0.008 * S, 1, 2.6), matSteel);
    vBar.position.set(sx * 0.28 * S, L.boardCenterY, hFrameZ);
    animGroup.add(vBar);
  }
  for (const [hIdx, hy] of [[1, L.boardBotY + 0.18 * S], [2, L.boardCenterY + 0.16 * S]]) {
    const hBar = makeMesh(`hoop_hframe_h_${hIdx}`, makeRoundedBox(L.boardW * 0.56, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.6), matSteel);
    hBar.position.set(0, hy, hFrameZ);
    animGroup.add(hBar);
  }

  // ---- 4. Tempered Glass Backboard, Aluminum Frame, Bottom Pad & LED Buzzer Strip ----
  const frameBarT = 0.056 * S;
  const frameTop = markNamedPart(makeMesh('hoop_board_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, frameBarT, L.boardThick + 0.012 * S, 0.010 * S, 2, 2.5)), matFrame));
  frameTop.position.set(0, L.boardBotY + L.boardH - frameBarT * 0.5, L.boardZ);
  const frameBot = makeMesh('hoop_board_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, frameBarT, L.boardThick + 0.012 * S, 0.010 * S, 2, 2.5)), matFrame);
  frameBot.position.set(0, L.boardBotY + frameBarT * 0.5, L.boardZ);
  animGroup.add(frameTop, frameBot);

  const sideBarH = L.boardH - frameBarT * 2 + 0.012 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideBar = makeMesh(`hoop_board_frame_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(frameBarT, sideBarH, L.boardThick + 0.012 * S, 0.010 * S, 2, 2.5)), matFrame);
    sideBar.position.set(sx * (L.boardW * 0.5 - frameBarT * 0.5), L.boardCenterY, L.boardZ);
    animGroup.add(sideBar);
  }

  // Bottom U-shaped rubber/vinyl backboard safety padding
  const botPad = markNamedPart(makeMesh('hoop_board_bot_pad', makeRoundedBox(L.boardW + 0.03 * S, 0.088 * S, L.boardThick + 0.042 * S, 0.022 * S, 2, 2.3), matPad));
  botPad.position.set(0, L.boardBotY - 0.012 * S, L.boardZ);
  animGroup.add(botPad);
  for (const sx of [-1, 1]) {
    const cornerPad = makeMesh(`hoop_board_corner_pad_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.082 * S, 0.24 * S, L.boardThick + 0.042 * S, 0.020 * S, 2, 2.3), matPad);
    cornerPad.position.set(sx * (L.boardW * 0.5 - 0.014 * S), L.boardBotY + 0.10 * S, L.boardZ);
    animGroup.add(cornerPad);
  }

  // Tempered glass pane + painted shooter's square decal
  const glassW = L.boardW - frameBarT * 1.85;
  const glassH = L.boardH - frameBarT * 1.85;
  const glassPane = markNamedPart(makeMesh('hoop_backboard_glass', makeRoundedBox(glassW, glassH, 0.018 * S, 0.004 * S, 1, 2.8), matGlass, false));
  glassPane.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(glassPane);

  mountSurfaceDecal('hoop_board_markings', glassPane, matBoardLines, [glassW * 0.96, glassH * 0.95], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 5. Breakaway Rim Pivot & Woven Nylon Net ----
  const rimMountPlate = makeMesh('hoop_rim_mount_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.026 * S, 0.008 * S, 1, 2.6)), matRim);
  rimMountPlate.position.set(0, L.rimY - 0.032 * S, L.boardZ + 0.018 * S);
  const springHousing = makeMesh('hoop_rim_spring_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.095 * S, 0.014 * S, 2, 2.5)), matRim);
  springHousing.position.set(0, L.rimY - 0.035 * S, L.boardZ + 0.058 * S);
  animGroup.add(rimMountPlate, springHousing);

  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.rimPivotZ], {
    role: 'rim_breakaway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [0, 32] }, defaultOpenRatio: rimFlex
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.42, 0, 0] });

  const rimNeck = makeMesh('hoop_rim_neck', makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6), matRim);
  rimNeck.position.set(0, 0, 0.045 * S);
  const rimRing = markNamedPart(makeMesh('hoop_rim_ring', new THREE.TorusGeometry(L.rRim, L.rRimTube, 10, 24), matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, L.rimCenterOffsetZ);
  rimOffset.add(rimNeck, rimRing);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_rim_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.055 * S, -0.045 * S, 0.015 * S],
      [sx * 0.095 * S, -0.006 * S, L.rimCenterOffsetZ - L.rRim * 0.85],
      0.010 * S, matRim, { parent: rimOffset, embed: 0.010 * S }
    );
  }

  // 10-node 2-tier diamond lattice woven nylon net
  const netCount = 10;
  const rNetTop = L.rRim * 0.96;
  const rNetMid = L.rRim * 0.72;
  const rNetBot = L.rRim * 0.55;
  const netMidY = -L.netLen * 0.52;
  const netBotY = -L.netLen;
  const rCord = 0.0048 * S;
  for (let i = 0; i < netCount; i++) {
    const a0 = (i / netCount) * Math.PI * 2;
    const a1 = ((i + 0.5) / netCount) * Math.PI * 2;
    const a2 = ((i + 1.0) / netCount) * Math.PI * 2;
    const pTopA = [Math.cos(a0) * rNetTop, -0.010 * S, L.rimCenterOffsetZ + Math.sin(a0) * rNetTop];
    const pTopB = [Math.cos(a2) * rNetTop, -0.010 * S, L.rimCenterOffsetZ + Math.sin(a2) * rNetTop];
    const pMid = [Math.cos(a1) * rNetMid, netMidY, L.rimCenterOffsetZ + Math.sin(a1) * rNetMid];
    const pBotA = [Math.cos(a0) * rNetBot, netBotY, L.rimCenterOffsetZ + Math.sin(a0) * rNetBot];
    const pBotB = [Math.cos(a2) * rNetBot, netBotY, L.rimCenterOffsetZ + Math.sin(a2) * rNetBot];
    makeStrutBetween(`hoop_net_u1_${i}`, pTopA, pMid, rCord, matNet, { parent: rimOffset, radialSeg: 4, embed: 0.004 * S, shadow: false });
    makeStrutBetween(`hoop_net_u2_${i}`, pTopB, pMid, rCord, matNet, { parent: rimOffset, radialSeg: 4, embed: 0.004 * S, shadow: false });
    makeStrutBetween(`hoop_net_l1_${i}`, pMid, pBotA, rCord, matNet, { parent: rimOffset, radialSeg: 4, embed: 0.004 * S, shadow: false });
    makeStrutBetween(`hoop_net_l2_${i}`, pMid, pBotB, rCord, matNet, { parent: rimOffset, radialSeg: 4, embed: 0.004 * S, shadow: false });
  }

  // ---- 6. Optional Overhead Digital Shot Clock & Backboard Buzzer LED Strip ----
  if (hasShotClock) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `hoop_clock_post_${tag}`,
        [sx * 0.20 * S, L.boardBotY + L.boardH - 0.02 * S, L.boardZ],
        [sx * 0.20 * S, L.clockY - L.clockH * 0.42, L.boardZ],
        0.020 * S, matSteel, { parent: animGroup, embed: 0.020 * S }
      );
    }

    const clockBody = markNamedPart(makeMesh(
      'hoop_shot_clock_body',
      makeRecessedPanel(L.clockW, L.clockH, L.clockD, 0.032 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' }),
      matSteel
    ));
    clockBody.position.set(0, L.clockY, L.boardZ);
    animGroup.add(clockBody);

    const screenPlate = makeMesh('hoop_shot_clock_plate', makeRoundedBox(L.clockW - 0.072 * S, L.clockH - 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.8), matRubber, false);
    screenPlate.position.set(0, L.clockY, L.boardZ + L.clockD * 0.5 - 0.018 * S);
    animGroup.add(screenPlate);

    mountSurfaceDecal('hoop_shot_clock_decal', screenPlate, matClockDecal, [L.clockW - 0.082 * S, L.clockH - 0.082 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear cooling vent louvers on shot clock (-Z)
    for (const [vIdx, vy] of [[1, -0.06 * S], [2, 0], [3, 0.06 * S]]) {
      const vent = makeMesh(`hoop_clock_vent_${vIdx}`, makeRoundedBox(L.clockW * 0.62, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.6), matFrame);
      vent.position.set(0, L.clockY + vy, L.boardZ - L.clockD * 0.5 - 0.004 * S);
      animGroup.add(vent);
    }

    // Backboard perimeter buzzer LED accent strip (localized <= 10% surface area)
    const ledTop = makeMesh('hoop_buzzer_led_top', makeRoundedBox(L.boardW - 0.08 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.8), matLed, false);
    ledTop.position.set(0, L.boardBotY + L.boardH + 0.006 * S, L.boardZ + L.boardThick * 0.5 + 0.004 * S);
    animGroup.add(ledTop);
    for (const sx of [-1, 1]) {
      const ledSide = makeMesh(`hoop_buzzer_led_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, L.boardH - 0.28 * S, 0.016 * S, 0.004 * S, 1, 2.8), matLed, false);
      ledSide.position.set(sx * (L.boardW * 0.5 + 0.004 * S), L.boardCenterY + 0.08 * S, L.boardZ + L.boardThick * 0.5 + 0.004 * S);
      animGroup.add(ledSide);
    }
  } else {
    // Compact status indicator LED on top frame when shot clock is removed
    const indLed = makeMesh('hoop_status_led', makeRoundedBox(0.18 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.8), matLed, false);
    indLed.position.set(0, L.boardBotY + L.boardH + 0.006 * S, L.boardZ + L.boardThick * 0.5 + 0.004 * S);
    animGroup.add(indLed);
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('rim_hoop_center', rimOffset, [0, 0, L.rimCenterOffsetZ], [0, 0, 0], {
    accepts: ['pickup', 'projectile', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.045 * S, bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH - 0.04 * S, bayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseBody, baseFrontPad], { name: 'col_hoop_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addCollider({
    name: 'col_hoop_mast',
    type: 'box',
    parentNode: animGroup,
    center: [0, mastBotY + mastH * 0.5, L.mastZ],
    halfExtents: [L.mastW * 0.85, mastH * 0.5, L.mastW * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ],
    halfExtents: [L.boardW * 0.5, L.boardH * 0.5, L.boardThick * 0.9],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_rim',
    type: 'box',
    parentNode: rimOffset,
    center: [0, -0.02 * S, L.rimCenterOffsetZ],
    halfExtents: [L.rRim + 0.02 * S, 0.04 * S, L.rRim + 0.02 * S],
    layer: 'mechanism'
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