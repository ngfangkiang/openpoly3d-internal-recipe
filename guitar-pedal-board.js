// Asset: guitar_pedal_board | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Slanted touring guitar effects pedalboard with boutique stompboxes, patch cables,
// articulated expression/wah rocker pedal, and rear-hinged isolated power/I/O bay.

export const meta = {
  id: 'guitar_pedal_board',
  name: 'Guitar Effects Pedal Board',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_effects_rig', 'articulated_expression_pedal', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'pedalboard', 'audio', 'stompbox', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the pedal deck for mounting additional boutique stompboxes or wireless receivers',
    interior_socket: 'Inside the rear power bay cavity for isolated power adapters or spare patch cables',
    slot_1: 'Left rear 1/4-inch instrument input jack anchor',
    slot_2: 'Right rear 1/4-inch stereo amplifier output jack anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_black',
      options: ['touring_black', 'vintage_tweed', 'studio_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.06
    },
    hasExpressionPedal: {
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
      step: 0.2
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring Pro Board',
      values: { colorway: 'touring_black', accentColor: '', boardWidth: 0.78, hasExpressionPedal: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Rig',
      values: { colorway: 'studio_silver', accentColor: '', boardWidth: 0.62, hasExpressionPedal: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Vintage Stage',
      values: { colorway: 'vintage_tweed', accentColor: '', boardWidth: 0.98, hasExpressionPedal: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Live Stage Dark Mode',
      values: { colorway: 'touring_black', accentColor: '#00E5FF', boardWidth: 0.84, hasExpressionPedal: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Boutique Tweed Flyrig',
      values: { colorway: 'vintage_tweed', accentColor: '#FF9E2C', boardWidth: 0.72, hasExpressionPedal: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_tube_guitar_amp',
    'electric_guitar_stand',
    'stage_wedge_monitor',
    'studio_boom_mic_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_black', 'vintage_tweed', 'studio_silver'], 'touring_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.62, 0.98, 0.78);
  const hasExpressionPedal = options.hasExpressionPedal !== undefined ? Boolean(options.hasExpressionPedal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasExpressionPedal, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    touring_black: {
      frame: '#2B303A', rail: '#39404D', trim: '#D4A24C', steel: '#C2CCD6',
      velcro: '#1F232A', rubber: '#22262C',
      p1: '#F2F4F8', p2: '#3B8C5A', p3: '#C93B4B', p4: '#2F6FD6', p5: '#6B46A8',
      ledMain: '#00E5FF', ledAlt: '#FF3B6B'
    },
    vintage_tweed: {
      frame: '#8F6237', rail: '#5C3D21', trim: '#E0B253', steel: '#B8C4D0',
      velcro: '#2D2620', rubber: '#2A2522',
      p1: '#FFF6E5', p2: '#468E5C', p3: '#C94A3B', p4: '#3A74B8', p5: '#D48A34',
      ledMain: '#FF9E2C', ledAlt: '#3FB950'
    },
    studio_silver: {
      frame: '#AEB8C4', rail: '#7E8896', trim: '#485260', steel: '#D8E0E8',
      velcro: '#2A2F38', rubber: '#262A30',
      p1: '#232832', p2: '#2E9B78', p3: '#D9435A', p4: '#3578E5', p5: '#5A5E7A',
      ledMain: '#00E5FF', ledAlt: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_black;
  const ledMainHex = resolveHex(accentColor, pal.ledMain);
  const ledAltHex = pal.ledAlt;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const bSeg = roleProfile.bevelSegments || 2;
  const boardW = boardWidth * S;
  const boardD = 0.42 * S;
  const halfW = boardW * 0.5;
  const halfD = boardD * 0.5;
  const cheekT = 0.024 * S;
  const innerW = boardW - cheekT * 2;
  const footH = 0.020 * S;
  const frontH = 0.044 * S;
  const rearH = 0.118 * S;
  const deckSlopeRad = Math.atan2(rearH - frontH, boardD);
  const deckMidY = footH + (frontH + rearH) * 0.5;
  const deckSpanD = Math.hypot(boardD, rearH - frontH);
  const railThick = 0.014 * S;
  const powerW = Math.min(0.28 * S, innerW * 0.48);
  const powerH = 0.068 * S;
  const powerD = 0.105 * S;
  const powerZ = -halfD - powerD * 0.44;
  const powerY = footH + powerH * 0.5 + 0.008 * S;
  const lidThick = 0.012 * S;
  const L = strictLayout({
    S, smooth, bSeg, boardW, boardD, halfW, halfD, cheekT, innerW,
    footH, frontH, rearH, deckSlopeRad, deckMidY, deckSpanD, railThick,
    powerW, powerH, powerD, powerZ, powerY, lidThick,
    rFoot: 0.020 * S, rKnob: 0.012 * S, rSwitch: 0.0085 * S, rLed: 0.0055 * S, rCable: 0.0045 * S
  });

  const matFrame = makeMat('mat_board_frame', 'primary_surface', {
    color: pal.frame, roughness: colorway === 'vintage_tweed' ? 0.72 : 0.34,
    metalness: colorway === 'vintage_tweed' ? 0.05 : 0.50, hdrMetalness: colorway === 'vintage_tweed' ? 0.08 : 0.86,
    microKind: colorway === 'vintage_tweed' ? 'cloth' : 'metal'
  });
  const matRail = makeMat('mat_board_rail', 'metal_hardware', {
    color: pal.rail, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matVelcro = makeMat('mat_board_velcro', 'secondary_trim', {
    color: pal.velcro, roughness: 0.90, metalness: 0.02, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_board_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matP1 = makeMat('mat_pedal_tuner', 'primary_surface', { color: pal.p1, roughness: 0.40, metalness: 0.14 });
  const matP2 = makeMat('mat_pedal_drive', 'cloth_accent', { color: pal.p2, roughness: 0.42, metalness: 0.18 });
  const matP3 = makeMat('mat_pedal_fuzz', 'cloth_accent', { color: pal.p3, roughness: 0.42, metalness: 0.18 });
  const matP4 = makeMat('mat_pedal_chorus', 'cloth_accent', { color: pal.p4, roughness: 0.40, metalness: 0.20 });
  const matP5 = makeMat('mat_pedal_delay', 'cloth_accent', { color: pal.p5, roughness: 0.38, metalness: 0.22 });
  const matLedMain = makeMat('mat_led_main', 'emissive_core', {
    color: ledMainHex, roughness: 0.12, metalness: 0.10,
    emissive: ledMainHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
    dayEmissive: ledMainHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledMainHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matLedAlt = makeMat('mat_led_alt', 'emissive_core', {
    color: ledAltHex, roughness: 0.12, metalness: 0.10,
    emissive: ledAltHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledAltHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledAltHex, nightEmissiveIntensity: 1.45
  });

  const matTunerScreen = makeCanvasDecal('mat_tuner_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const barColors = ['#FF3B6B', '#FF9E2C', '#3FB950', '#00E5FF', '#3FB950', '#FF9E2C', '#FF3B6B'];
    for (let i = 0; i < 7; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(22 + i * 31, 24, 22, i === 3 ? 34 : 20);
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 96px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('E2', w * 0.5, h * 0.62, w - 44);
    ctx2d.fillStyle = '#9BB2CC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('440Hz', w * 0.5, h * 0.87, w - 44);
  }, {
    width: 256, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15
  });

  const matDelayDecal = makeCanvasDecal('mat_delay_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241838';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B253';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAPE ECHO', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#E0B253';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TIME  FDBK  MIX', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.12 });

  const matDriveDecal = makeCanvasDecal('mat_drive_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C4B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B253';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OVERDRIVE', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_black;
    const gMain = rHex(applied.accentColor, p.ledMain);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_rail) matByName.mat_board_rail.color.set(p.rail);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.trim);
    if (matByName.mat_board_steel) matByName.mat_board_steel.color.set(p.steel);
    if (matByName.mat_pedal_tuner) matByName.mat_pedal_tuner.color.set(p.p1);
    if (matByName.mat_pedal_drive) matByName.mat_pedal_drive.color.set(p.p2);
    if (matByName.mat_pedal_fuzz) matByName.mat_pedal_fuzz.color.set(p.p3);
    if (matByName.mat_pedal_chorus) matByName.mat_pedal_chorus.color.set(p.p4);
    if (matByName.mat_pedal_delay) matByName.mat_pedal_delay.color.set(p.p5);
    if (matByName.mat_led_main) {
      matByName.mat_led_main.color.set(gMain);
      setDayEmissive(matByName.mat_led_main, gMain, 0.32);
      setNightEmissive(matByName.mat_led_main, gMain, 1.60);
    }
    if (matByName.mat_led_alt) {
      matByName.mat_led_alt.color.set(p.ledAlt);
      setDayEmissive(matByName.mat_led_alt, p.ledAlt, 0.28);
      setNightEmissive(matByName.mat_led_alt, p.ledAlt, 1.45);
    }
    if (matByName.mat_tuner_screen) {
      setDayEmissive(matByName.mat_tuner_screen, '#38BDF8', 0.22);
      setNightEmissive(matByName.mat_tuner_screen, '#38BDF8', 1.15);
    }
  });

  // 1. Primary Chassis: Slanted Side Cheeks, Rubber Feet, Handles & Rear Brace
  const cheekPts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [-L.halfD, L.rearH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekT, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: L.bSeg
  }));
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.08, L.footH * 0.45],
    [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.halfW - L.cheekT * 0.5);
    const cheek = markNamedPart(makeMesh(`board_cheek_${tag}`, cheekGeo, matFrame));
    cheek.position.set(cx, L.footH, 0);
    animGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`board_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.032 * S), 0, sz * (L.halfD - 0.042 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`board_rivet_${tag}_${fTag}`, rivetGeo, matBrass);
      const rY = sz > 0 ? L.footH + L.frontH * 0.56 : L.footH + L.rearH * 0.72;
      rivet.position.set(sx * (L.halfW + 0.003 * S), rY, sz * (L.halfD - 0.036 * S));
      animGroup.add(rivet);
    }

    const handlePts = [
      [sx * (L.halfW - 0.008 * S), L.footH + 0.046 * S, -0.075 * S],
      [sx * (L.halfW + 0.024 * S), L.footH + 0.046 * S, -0.055 * S],
      [sx * (L.halfW + 0.024 * S), L.footH + 0.046 * S, 0.055 * S],
      [sx * (L.halfW - 0.008 * S), L.footH + 0.046 * S, 0.075 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 10, 8, { profile: 'round' });
    const handle = makeMesh(`board_handle_${tag}`, handleGeo, matSteel);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  cheekGeo.dispose(); footGeo.dispose(); rivetGeo.dispose();

  const rearApronH = L.rearH - 0.016 * S;
  const rearApron = markNamedPart(makeMesh(
    'board_rear_apron',
    makeRecessedPanel(L.innerW + 0.016 * S, rearApronH, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S),
    matFrame
  ));
  rearApron.rotation.y = Math.PI;
  rearApron.position.set(0, L.footH + rearApronH * 0.5 + 0.004 * S, -L.halfD + 0.014 * S);
  animGroup.add(rearApron);

  const frontLip = makeMesh(
    'board_front_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, L.frontH * 0.72, 0.020 * S, 0.005 * S, 1, L.smooth)),
    matFrame
  );
  frontLip.position.set(0, L.footH + L.frontH * 0.36, L.halfD - 0.014 * S);
  animGroup.add(frontLip);

  for (const bx of [-L.innerW * 0.24, L.innerW * 0.24]) {
    makeStrutBetween(
      `board_under_brace_${bx < 0 ? 'r' : 'l'}`,
      [bx, L.footH + L.frontH * 0.55, L.halfD - 0.024 * S],
      [bx, L.footH + L.rearH * 0.65, -L.halfD + 0.024 * S],
      0.009 * S, matRail, { parent: animGroup, embed: 0.012 * S }
    );
  }

  // 2. Tilted Deck Frame (4 Slotted Rails + Velcro Strips + Stompboxes)
  const deckGroup = makeGroup('board_deck_plane');
  deckGroup.position.set(0, L.deckMidY, 0);
  deckGroup.rotation.x = L.deckSlopeRad;
  animGroup.add(deckGroup);

  const railD = 0.072 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.020 * S, L.railThick, railD, 0.004 * S, 1, L.smooth));
  const velcroGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.004 * S, railD - 0.014 * S, 0.002 * S, 1, 2.6);
  const railZs = [-L.deckSpanD * 0.38, -L.deckSpanD * 0.13, L.deckSpanD * 0.13, L.deckSpanD * 0.38];
  for (let i = 0; i < railZs.length; i++) {
    const rz = railZs[i];
    const rail = makeMesh(`deck_rail_${i + 1}`, railGeo, matRail);
    rail.position.set(0, -L.railThick * 0.5, rz);
    const vel = makeMesh(`deck_velcro_${i + 1}`, velcroGeo, matVelcro);
    vel.position.set(0, 0.002 * S, rz);
    deckGroup.add(rail, vel);
  }
  railGeo.dispose(); velcroGeo.dispose();

  // Shared Stompbox Hardware Geometries
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.96, 0.011 * S],
    [L.rKnob * 0.78, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.62, 0], [L.rKnob * 0.58, 0.004 * S], [0, 0.004 * S]
  ], 10);
  const switchBezelGeo = makeLatheProfile([
    [0, 0], [L.rSwitch * 1.45, 0], [L.rSwitch * 1.32, 0.007 * S],
    [L.rSwitch * 0.92, 0.009 * S], [0, 0.009 * S]
  ], 8);
  const switchCapGeo = makeLatheProfile([
    [0, 0], [L.rSwitch * 0.88, 0], [L.rSwitch * 0.96, 0.014 * S],
    [L.rSwitch * 0.72, 0.017 * S], [0, 0.017 * S]
  ], 10);
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);

  const stompSpanX = hasExpressionPedal ? L.innerW * 0.74 : L.innerW * 0.92;
  const stompOffsetX = hasExpressionPedal ? L.innerW * 0.11 : 0;

  const stompSpecs = [
    {
      id: 'tuner', x: stompOffsetX + stompSpanX * 0.34, z: L.deckSpanD * 0.24,
      w: 0.088 * S, h: 0.044 * S, d: 0.132 * S, mat: matP1,
      knobs: 0, switches: 1, ledMat: matLedMain, decal: 'tuner'
    },
    {
      id: 'drive', x: stompOffsetX + stompSpanX * 0.02, z: L.deckSpanD * 0.24,
      w: 0.092 * S, h: 0.044 * S, d: 0.132 * S, mat: matP2,
      knobs: 3, switches: 1, ledMat: matLedMain, decal: 'drive'
    },
    {
      id: 'fuzz', x: stompOffsetX - stompSpanX * 0.31, z: L.deckSpanD * 0.24,
      w: 0.094 * S, h: 0.046 * S, d: 0.132 * S, mat: matP3,
      knobs: 3, switches: 1, ledMat: matLedAlt, decal: null
    },
    {
      id: 'chorus', x: stompOffsetX + stompSpanX * 0.22, z: -L.deckSpanD * 0.23,
      w: 0.104 * S, h: 0.046 * S, d: 0.132 * S, mat: matP4,
      knobs: 4, switches: 1, ledMat: matLedMain, decal: null
    },
    {
      id: 'delay', x: stompOffsetX - stompSpanX * 0.18, z: -L.deckSpanD * 0.23,
      w: 0.152 * S, h: 0.048 * S, d: 0.136 * S, mat: matP5,
      knobs: 4, switches: 2, ledMat: matLedAlt, decal: 'delay'
    }
  ];

  const stompMeshes = {};
  for (const sp of stompSpecs) {
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(sp.w, sp.h, sp.d, 0.008 * S, L.bSeg, L.smooth, 0.94));
    const body = markNamedPart(makeMesh(`pedal_${sp.id}_body`, bodyGeo, sp.mat));
    body.position.set(sp.x, sp.h * 0.5 + 0.002 * S, sp.z);
    deckGroup.add(body);
    bodyGeo.dispose();
    stompMeshes[sp.id] = body;

    const topY = sp.h + 0.002 * S;
    if (sp.knobs > 0) {
      const kSpan = sp.w * 0.64;
      for (let k = 0; k < sp.knobs; k++) {
        const kx = sp.x + (sp.knobs === 1 ? 0 : (-0.5 + k / (sp.knobs - 1)) * kSpan);
        const kz = sp.z - sp.d * 0.28;
        const knob = makeMesh(`pedal_${sp.id}_knob_${k + 1}`, knobGeo, matRubber);
        knob.position.set(kx, topY - 0.002 * S, kz);
        const cap = makeMesh(`pedal_${sp.id}_knobcap_${k + 1}`, knobCapGeo, matBrass);
        cap.position.set(kx, topY + 0.013 * S, kz);
        deckGroup.add(knob, cap);
      }
    }

    for (let sw = 0; sw < sp.switches; sw++) {
      const swX = sp.x + (sp.switches === 1 ? 0 : (sw === 0 ? -sp.w * 0.24 : sp.w * 0.24));
      const swZ = sp.z + sp.d * 0.28;
      const bez = makeMesh(`pedal_${sp.id}_bezel_${sw + 1}`, switchBezelGeo, matBrass);
      bez.position.set(swX, topY - 0.002 * S, swZ);
      const cap = makeMesh(`pedal_${sp.id}_switch_${sw + 1}`, switchCapGeo, matSteel);
      cap.position.set(swX, topY + 0.004 * S, swZ);
      deckGroup.add(bez, cap);
    }

    const led = makeMesh(`pedal_${sp.id}_led`, ledGeo, sp.ledMat, false);
    led.position.set(sp.x, topY + 0.003 * S, sp.z + sp.d * 0.06);
    deckGroup.add(led);

    if (sp.decal === 'tuner') {
      mountSurfaceDecal('pedal_tuner_oled', body, matTunerScreen, [sp.w * 0.72, sp.d * 0.44], {
        face: '+y', offsetUV: [0, 0.018 * S], surfaceOffset: 0.004 * S, parent: deckGroup
      });
    } else if (sp.decal === 'drive') {
      mountSurfaceDecal('pedal_drive_label', body, matDriveDecal, [sp.w * 0.78, sp.d * 0.24], {
        face: '+y', offsetUV: [0, -0.004 * S], surfaceOffset: 0.004 * S, parent: deckGroup
      });
    } else if (sp.decal === 'delay') {
      mountSurfaceDecal('pedal_delay_label', body, matDelayDecal, [sp.w * 0.74, sp.d * 0.28], {
        face: '+y', offsetUV: [0, 0.002 * S], surfaceOffset: 0.004 * S, parent: deckGroup
      });
    }
  }
  knobGeo.dispose(); knobCapGeo.dispose(); switchBezelGeo.dispose(); switchCapGeo.dispose(); ledGeo.dispose();

  // 3. Patch Cables Bridging Adjacent Stompboxes
  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  const cablePairs = [
    [stompSpecs[0], stompSpecs[1], 'c1'],
    [stompSpecs[1], stompSpecs[2], 'c2'],
    [stompSpecs[3], stompSpecs[4], 'c3']
  ];
  for (const [pA, pB, cid] of cablePairs) {
    const xA = pA.x - pA.w * 0.5;
    const xB = pB.x + pB.w * 0.5;
    const zC = (pA.z + pB.z) * 0.5;
    const yC = 0.022 * S;
    const plugA = makeMesh(`patch_plug_${cid}_a`, plugGeo, matSteel);
    plugA.position.set(xA - 0.006 * S, yC, zC);
    const plugB = makeMesh(`patch_plug_${cid}_b`, plugGeo, matSteel);
    plugB.position.set(xB + 0.006 * S, yC, zC);
    const midX = (xA + xB) * 0.5;
    const cableGeo = makeTaperedTube([
      [xA - 0.008 * S, yC, zC],
      [midX, yC + 0.014 * S, zC - 0.018 * S],
      [xB + 0.008 * S, yC, zC]
    ], L.rCable, 10, 6, { profile: 'round' });
    const cable = makeMesh(`patch_cable_${cid}`, cableGeo, matRubber);
    deckGroup.add(plugA, plugB, cable);
    cableGeo.dispose();
  }
  plugGeo.dispose();

  // 4. Optional Articulated Expression / Wah Rocker Pedal (Structure Knob)
  if (hasExpressionPedal) {
    const wahX = -L.innerW * 0.36;
    const wahW = 0.108 * S;
    const wahD = 0.255 * S;
    const wahBaseH = 0.032 * S;
    const wahBase = markNamedPart(makeMesh(
      'wah_pedal_base',
      bakeConvexEdgeHighlight(makeRoundedBox(wahW, wahBaseH, wahD, 0.007 * S, L.bSeg, L.smooth, 0.92)),
      matFrame
    ));
    wahBase.position.set(wahX, wahBaseH * 0.5 + 0.002 * S, 0.01 * S);
    deckGroup.add(wahBase);

    const axlePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, wahW + 0.016 * S, 8);
    axlePinGeo.rotateZ(Math.PI * 0.5);
    const axlePin = makeMesh('wah_hinge_pin', axlePinGeo, matSteel);
    axlePin.position.set(wahX, wahBaseH + 0.016 * S, 0.01 * S);
    deckGroup.add(axlePin);
    axlePinGeo.dispose();

    const wahPivot = markNamedPart(mountPivotAtLocal('lever_pivot', deckGroup, [wahX, wahBaseH + 0.016 * S, 0.01 * S], {
      role: 'expression_rocker',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-16, 16] },
      defaultOpenRatio: openAmount
    }));
    const wahOffset = makeOffsetGroup(wahPivot, 'wah_rocker_offset', { rot: [(openAmount - 0.5) * 0.42, 0, 0] });

    const treadleGeo = bakeConvexEdgeHighlight(makeRoundedBox(wahW * 0.94, 0.020 * S, wahD * 1.04, 0.006 * S, L.bSeg, L.smooth));
    const treadle = markNamedPart(makeMesh('wah_rocker_treadle', treadleGeo, matSteel));
    treadle.position.set(0, 0.016 * S, 0);
    const gripPadGeo = makeRoundedBox(wahW * 0.78, 0.006 * S, wahD * 0.90, 0.003 * S, 1, 2.6);
    const gripPad = makeMesh('wah_rubber_grip', gripPadGeo, matRubber);
    gripPad.position.set(0, 0.028 * S, 0);
    wahOffset.add(treadle, gripPad);
    treadleGeo.dispose(); gripPadGeo.dispose();

    const ribGeo = makeRoundedBox(wahW * 0.70, 0.004 * S, 0.010 * S, 0.002 * S, 1, 2.6);
    for (let r = -3; r <= 3; r++) {
      const rib = makeMesh(`wah_grip_rib_${r + 4}`, ribGeo, matRubber);
      rib.position.set(0, 0.032 * S, r * 0.028 * S);
      wahOffset.add(rib);
    }
    ribGeo.dispose();
  }

  // 5. Rear Isolated Power Supply & I/O Junction Bay (Hinged Cover = lid_pivot)
  const powerBoxGeo = makeRecessedPanel(L.powerW, L.powerH, L.powerD, 0.016 * S, L.powerH * 0.68, 0.005 * S, { upAxis: '+y' });
  const powerBox = markNamedPart(makeMesh('power_bay_housing', powerBoxGeo, matRail));
  powerBox.position.set(0, L.powerY, L.powerZ);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  const powerCore = makeMesh('power_brick_core', makeRoundedBox(L.powerW - 0.044 * S, L.powerH * 0.42, L.powerD - 0.044 * S, 0.004 * S, 1, 2.5), matBrass);
  powerCore.position.set(0, L.powerY - 0.004 * S, L.powerZ);
  animGroup.add(powerCore);

  const lidHingeY = L.powerY + L.powerH * 0.5;
  const lidHingeZ = L.powerZ - L.powerD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.powerW + 0.006 * S, L.lidThick, L.powerD + 0.006 * S, 0.004 * S, 1, L.smooth));
  const lidMesh = markNamedPart(makeMesh('power_bay_lid', lidGeo, matFrame));
  lidMesh.position.set(0, L.lidThick * 0.5, L.powerD * 0.5);
  const lidTab = makeMesh('power_bay_latch', makeRoundedBox(0.042 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6), matBrass);
  lidTab.position.set(0, L.lidThick + 0.003 * S, L.powerD - 0.012 * S);
  lidOffset.add(lidMesh, lidTab);
  lidGeo.dispose();

  // Rear -Z I/O Jacks, AC Inlet & Status LED Strip (Back 3/4 Polish)
  const jackGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0.005 * S, 0.014 * S], [0, 0.014 * S]
  ], 8);
  jackGeo.rotateX(-Math.PI * 0.5);
  const rearZ = L.powerZ - L.powerD * 0.5;
  for (let j = 0; j < 4; j++) {
    const jx = (-0.5 + (j + 0.5) / 4) * (L.powerW * 0.72);
    const jack = makeMesh(`rear_io_jack_${j + 1}`, jackGeo, matBrass);
    jack.position.set(jx, L.powerY, rearZ - 0.002 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const powerStrip = makeMesh('rear_power_led_strip', makeRoundedBox(L.powerW * 0.42, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matLedMain, false);
  powerStrip.position.set(0, L.powerY - L.powerH * 0.24, rearZ - 0.003 * S);
  animGroup.add(powerStrip);

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', deckGroup, [0, 0.050 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.powerY + 0.012 * S, L.powerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.powerW * 0.28, L.powerY, rearZ - 0.014 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.powerW * 0.28, L.powerY, rearZ - 0.014 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pedal_board_main',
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