// Asset: guitar_pedalboard | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'guitar_pedalboard',
  name: 'Guitar Pedalboard',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_stage_gear', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'pedalboard', 'effects', 'audio', 'concert'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of angled Velcro pedal deck for mounting extra boutique stompboxes',
    interior_socket: 'Inside slide-out under-deck drawer for guitar picks, capo, or spare patch plugs',
    slot_1: 'Rear I/O patch bay for instrument input and amplifier output cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_stealth',
      options: ['touring_stealth', 'vintage_tweed', 'studio_silver']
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
      max: 0.94,
      step: 0.04
    },
    hasWahPedal: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring Pro Board',
      values: { colorway: 'touring_stealth', accentColor: '', boardWidth: 0.78, hasWahPedal: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Club Rig',
      values: { colorway: 'studio_silver', accentColor: '', boardWidth: 0.62, hasWahPedal: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Arena Headliner Rig',
      values: { colorway: 'vintage_tweed', accentColor: '', boardWidth: 0.94, hasWahPedal: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Live Stage Glow',
      values: { colorway: 'touring_stealth', accentColor: '#00E5FF', boardWidth: 0.82, hasWahPedal: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio Stompboard',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', boardWidth: 0.86, hasWahPedal: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tube_guitar_amplifier',
    'electric_guitar_stand',
    'stage_wedge_monitor',
    'studio_vocal_microphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_stealth', 'vintage_tweed', 'studio_silver'], 'touring_stealth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.62, 0.94, 0.78);
  const hasWahPedal = options.hasWahPedal !== undefined ? Boolean(options.hasWahPedal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, boardWidth, hasWahPedal, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    touring_stealth: {
      chassis: '#2A2F38', trim: '#464E5C', chrome: '#C6D0DC', velcro: '#1E2128',
      drive: '#3B9E5A', fuzz: '#D4424C', delay: '#2F6FD6', chorus: '#8D52C7',
      tuner: '#252A33', glow: '#00E5FF', ledRed: '#FF3B6B', ledAmber: '#FF9E2C'
    },
    vintage_tweed: {
      chassis: '#8C6239', trim: '#D4A24C', chrome: '#D0C6B2', velcro: '#2A241E',
      drive: '#4B8E4B', fuzz: '#C44536', delay: '#36689E', chorus: '#B87A3D',
      tuner: '#2E2A26', glow: '#FF9E2C', ledRed: '#FF4B4B', ledAmber: '#FFD166'
    },
    studio_silver: {
      chassis: '#B4BFC9', trim: '#525B68', chrome: '#DCE4EC', velcro: '#262A30',
      drive: '#2FA37C', fuzz: '#E05A47', delay: '#3478E5', chorus: '#E59B2E',
      tuner: '#2B313B', glow: '#38E8FF', ledRed: '#FF4578', ledAmber: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_stealth;
  const glowHex = resolveHex(accentColor, pal.glow);

  const deckTiltRad = 0.165;
  const boardW = boardWidth * S;
  const boardD = 0.40 * S;
  const footH = 0.018 * S;
  const frontH = 0.044 * S;
  const rearH = frontH + boardD * Math.tan(deckTiltRad);
  const deckMidY = footH + (frontH + rearH) * 0.5;
  const sideThick = 0.024 * S;
  const innerW = boardW - sideThick * 2;
  const railThick = 0.014 * S;
  const railDepth = 0.068 * S;
  const drawerW = Math.min(0.22 * S, innerW * 0.34);
  const drawerH = 0.036 * S;
  const drawerD = 0.16 * S;
  const drawerStroke = 0.11 * S;
  const wahW = 0.115 * S;
  const wahD = 0.255 * S;
  const wahX = hasWahPedal ? (boardW * 0.5 - sideThick - wahW * 0.5 - 0.022 * S) : 0;

  const L = strictLayout({
    S, boardW, boardD, footH, frontH, rearH, deckMidY, deckTiltRad,
    sideThick, innerW, railThick, railDepth, drawerW, drawerH, drawerD, drawerStroke,
    wahW, wahD, wahX, hasWahPedal, smooth: roleProfile.smoothness
  });

  const matChassis = makeMat('mat_pb_chassis', 'metal_hardware', {
    color: pal.chassis, roughness: colorway === 'vintage_tweed' ? 0.72 : 0.34,
    metalness: colorway === 'vintage_tweed' ? 0.08 : 0.52,
    hdrMetalness: colorway === 'vintage_tweed' ? 0.12 : 0.86,
    microKind: colorway === 'vintage_tweed' ? 'cloth_fold' : 'panel_lines'
  });
  const matTrim = makeMat('mat_pb_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
  });
  const matChrome = makeMat('mat_pb_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_pb_rubber', 'secondary_trim', {
    color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matVelcro = makeMat('mat_pb_velcro', 'cloth_accent', {
    color: pal.velcro, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCable = makeMat('mat_pb_cable', 'cloth_accent', {
    color: '#2E3440', roughness: 0.78, metalness: 0.04, microKind: 'woven_basket'
  });
  const matTuner = makeMat('mat_pedal_tuner', 'primary_surface', { color: pal.tuner, roughness: 0.40, metalness: 0.28 });
  const matDrive = makeMat('mat_pedal_drive', 'primary_surface', { color: pal.drive, roughness: 0.38, metalness: 0.16 });
  const matFuzz = makeMat('mat_pedal_fuzz', 'primary_surface', { color: pal.fuzz, roughness: 0.40, metalness: 0.14 });
  const matDelay = makeMat('mat_pedal_delay', 'primary_surface', { color: pal.delay, roughness: 0.36, metalness: 0.20 });
  const matChorus = makeMat('mat_pedal_chorus', 'primary_surface', { color: pal.chorus, roughness: 0.38, metalness: 0.18 });

  const matLedMain = makeMat('mat_led_main', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLedRed = makeMat('mat_led_red', 'emissive_core', {
    color: pal.ledRed, roughness: 0.10, metalness: 0.10,
    emissive: pal.ledRed, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: pal.ledRed, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.ledRed, nightEmissiveIntensity: 1.55
  });
  const matLedAmber = makeMat('mat_led_amber', 'emissive_core', {
    color: pal.ledAmber, roughness: 0.10, metalness: 0.10,
    emissive: pal.ledAmber, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: pal.ledAmber, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ledAmber, nightEmissiveIntensity: 1.50
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_stealth;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pb_chassis) matByName.mat_pb_chassis.color.set(p.chassis);
    if (matByName.mat_pb_trim) matByName.mat_pb_trim.color.set(p.trim);
    if (matByName.mat_pb_chrome) matByName.mat_pb_chrome.color.set(p.chrome);
    if (matByName.mat_pb_velcro) matByName.mat_pb_velcro.color.set(p.velcro);
    if (matByName.mat_pedal_tuner) matByName.mat_pedal_tuner.color.set(p.tuner);
    if (matByName.mat_pedal_drive) matByName.mat_pedal_drive.color.set(p.drive);
    if (matByName.mat_pedal_fuzz) matByName.mat_pedal_fuzz.color.set(p.fuzz);
    if (matByName.mat_pedal_delay) matByName.mat_pedal_delay.color.set(p.delay);
    if (matByName.mat_pedal_chorus) matByName.mat_pedal_chorus.color.set(p.chorus);
    if (matByName.mat_led_main) {
      matByName.mat_led_main.color.set(g);
      setDayEmissive(matByName.mat_led_main, g, 0.35);
      setNightEmissive(matByName.mat_led_main, g, 1.65);
    }
    if (matByName.mat_led_red) {
      matByName.mat_led_red.color.set(p.ledRed);
      setDayEmissive(matByName.mat_led_red, p.ledRed, 0.30);
      setNightEmissive(matByName.mat_led_red, p.ledRed, 1.55);
    }
    if (matByName.mat_led_amber) {
      matByName.mat_led_amber.color.set(p.ledAmber);
      setDayEmissive(matByName.mat_led_amber, p.ledAmber, 0.28);
      setNightEmissive(matByName.mat_led_amber, p.ledAmber, 1.50);
    }
  });

  // 1. Primary Chassis: Angled Side Cheeks, Rubber Feet, Corner Bumpers & Rear I/O Bay
  const halfD = L.boardD * 0.5;
  const cheekPts = [
    [-halfD, 0],
    [halfD, 0],
    [halfD, L.frontH],
    [-halfD, L.rearH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.11 * S, 0.005 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`pb_side_cheek_${tag}`, cheekGeo, matChassis));
    cheek.position.set(sgn * (L.boardW * 0.5 - L.sideThick * 0.5), L.footH, 0);
    animGroup.add(cheek);

    const handle = makeMesh(`pb_side_handle_${tag}`, handleGeo, matChrome);
    handle.position.set(sgn * (L.boardW * 0.5 + 0.004 * S), L.footH + (L.frontH + L.rearH) * 0.34, -0.02 * S);
    animGroup.add(handle);

    for (const [rIdx, rz, ry] of [[1, halfD - 0.032 * S, L.frontH * 0.55], [2, -halfD + 0.032 * S, L.rearH * 0.72]]) {
      const bolt = makeMesh(`pb_cheek_bolt_${tag}_${rIdx}`, rivetGeo, matChrome);
      bolt.position.set(sgn * (L.boardW * 0.5 + 0.003 * S), L.footH + ry, rz);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose(); handleGeo.dispose(); rivetGeo.dispose();

  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.04, L.footH * 0.45],
    [rFoot * 0.88, L.footH], [0, L.footH]
  ], 12);
  const footWasherGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.72, 0], [rFoot * 0.72, 0.005 * S], [0, 0.005 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.boardW * 0.5 - 0.048 * S);
      const fz = sz * (halfD - 0.048 * S);
      const foot = markNamedPart(makeMesh(`pb_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const washer = makeMesh(`pb_foot_washer_${tag}`, footWasherGeo, matChrome);
      washer.position.set(fx, L.footH - 0.002 * S, fz);
      animGroup.add(foot, washer);
    }
  }
  footGeo.dispose(); footWasherGeo.dispose();

  // Rear I/O Patch Bay & Under-Deck Isolated Power Supply (Back-3/4 Polish)
  const rearBeamH = L.rearH - 0.016 * S;
  const rearPanel = markNamedPart(makeMesh(
    'pb_rear_io_bay',
    makeRecessedPanel(L.innerW + 0.008 * S, rearBeamH, 0.026 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
    matChassis
  ));
  rearPanel.position.set(0, L.footH + rearBeamH * 0.5 + 0.006 * S, -halfD + 0.018 * S);
  animGroup.add(rearPanel);

  const frontLip = markNamedPart(makeMesh(
    'pb_front_trim_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, L.frontH * 0.72, 0.020 * S, 0.005 * S, 1, 2.6)),
    matTrim
  ));
  frontLip.position.set(0, L.footH + L.frontH * 0.38, halfD - 0.014 * S);
  animGroup.add(frontLip);

  const psuW = Math.min(0.24 * S, L.innerW * 0.38);
  const psuH = 0.042 * S;
  const psuD = 0.11 * S;
  const psuBox = markNamedPart(makeMesh(
    'pb_isolated_psu',
    bakeConvexEdgeHighlight(makeRoundedBox(psuW, psuH, psuD, 0.008 * S, 1, 2.6)),
    matTrim
  ));
  psuBox.position.set(-L.innerW * 0.22, L.footH + psuH * 0.5 + 0.014 * S, -halfD + psuD * 0.5 + 0.032 * S);
  animGroup.add(psuBox);

  const rJack = 0.009 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack * 1.15, 0], [rJack * 1.15, 0.008 * S],
    [rJack * 0.82, 0.008 * S], [rJack * 0.82, 0.016 * S], [0, 0.016 * S]
  ], 8);
  for (const [jIdx, jx] of [[1, -0.14], [2, -0.09], [3, 0.09], [4, 0.14]]) {
    const jack = makeMesh(`pb_rear_jack_${jIdx}`, jackGeo, matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx * S, L.footH + rearBeamH * 0.52, -halfD + 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const rearLed = makeMesh('pb_psu_power_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matLedMain, false);
  rearLed.position.set(0, L.footH + rearBeamH * 0.56, -halfD + 0.004 * S);
  animGroup.add(rearLed);

  const matRearDecal = makeCanvasDecal('mat_pb_rear_io_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5C6675';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IN  ·  ISO 9V POWER  ·  OUT', w * 0.5, h * 0.60, w - 24);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('pb_rear_io_label', rearPanel, matRearDecal, [0.22 * S, 0.036 * S], {
    face: '-z',
    offsetUV: [0, 0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Under-Deck Prismatic Slide Pick & Patch Drawer (Zeroed Pivot + Offset Sink)
  const drawerX = -L.innerW * 0.24;
  const drawerY = L.footH + L.drawerH * 0.5 + 0.008 * S;
  const drawerZ = halfD - 0.032 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_picks_pivot', animGroup, [drawerX, drawerY, drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerTray = markNamedPart(makeMesh(
    'pb_pick_drawer_tray',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
    matTrim
  ));
  drawerTray.position.set(0, 0, -L.drawerD * 0.5);
  const drawerPull = makeMesh('pb_pick_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matChrome);
  drawerPull.position.set(0, 0, 0.008 * S);
  drawerOff.add(drawerTray, drawerPull);

  const pickGeo = makeBeveledExtrude([[0, 0.016 * S], [0.012 * S, -0.010 * S], [-0.012 * S, -0.010 * S]], 0.003 * S, 0.001 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  for (const [pIdx, px, pz, pMat] of [[1, -0.04, -0.06, matFuzz], [2, 0.0, -0.08, matDelay], [3, 0.04, -0.05, matDrive]]) {
    const gPick = makeMesh(`pb_guitar_pick_${pIdx}`, pickGeo, pMat);
    gPick.position.set(px * S, -0.006 * S, pz * S);
    gPick.rotation.y = pIdx * 0.55;
    drawerOff.add(gPick);
  }
  pickGeo.dispose();

  // 3. Angled Slatted Deck Group (Rails + Velcro + Boutique Stompboxes + Patch Cables)
  const deckGroup = makeGroup('pb_angled_deck');
  deckGroup.position.set(0, L.deckMidY, 0);
  deckGroup.rotation.x = L.deckTiltRad;
  animGroup.add(deckGroup);

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, L.railThick, L.railDepth, 0.004 * S, 1, 2.6));
  const velcroGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.005 * S, L.railDepth - 0.012 * S, 0.002 * S, 1, 2.4);
  const railZList = [-0.145 * S, -0.048 * S, 0.048 * S, 0.145 * S];
  for (const [rIdx, rz] of railZList.entries()) {
    const rail = markNamedPart(makeMesh(`pb_deck_rail_${rIdx + 1}`, railGeo, matChassis));
    rail.position.set(0, -L.railThick * 0.5, rz);
    const velcro = makeMesh(`pb_velcro_strip_${rIdx + 1}`, velcroGeo, matVelcro);
    velcro.position.set(0, 0.0025 * S, rz);
    deckGroup.add(rail, velcro);
  }
  railGeo.dispose(); velcroGeo.dispose();

  // Shared Stompbox Hardware Geometries
  const rKnob = 0.0125 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.10, 0], [rKnob * 1.05, 0.004 * S],
    [rKnob * 0.92, 0.005 * S], [rKnob * 0.82, 0.017 * S], [0, 0.018 * S]
  ], 10);
  const rSwitch = 0.0085 * S;
  const switchGeo = makeLatheProfile([
    [0, 0], [rSwitch * 1.45, 0], [rSwitch * 1.45, 0.005 * S],
    [rSwitch * 0.85, 0.006 * S], [rSwitch * 0.85, 0.017 * S],
    [rSwitch * 0.95, 0.020 * S], [0, 0.021 * S]
  ], 10);
  const rLed = 0.0055 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.022 * S, 0.003 * S, 1, 2.5));

  const addStompbox = (cfg) => {
    const {
      id, label, subLabel, x, z, w, d, h, bodyMat, ledMat,
      knobCount = 3, dualSwitch = false, isScreen = false, accentHex = '#F2F6FA'
    } = cfg;
    const pGroup = makeGroup(`pedal_${id}`);
    pGroup.position.set(x, 0.004 * S, z);
    deckGroup.add(pGroup);

    const body = markNamedPart(makeMesh(
      `pedal_${id}_body`,
      bakeConvexEdgeHighlight(makeRoundedBox(w, h, d, 0.008 * S, 2, 2.4)),
      bodyMat
    ));
    body.position.set(0, h * 0.5, 0);
    pGroup.add(body);

    if (dualSwitch) {
      for (const [si, sx] of [[1, -w * 0.26], [2, w * 0.26]]) {
        const sw = makeMesh(`pedal_${id}_switch_${si}`, switchGeo, matChrome);
        sw.position.set(sx, h - 0.002 * S, d * 0.28);
        const led = makeMesh(`pedal_${id}_led_${si}`, ledGeo, si === 1 ? ledMat : matLedAmber, false);
        led.position.set(sx, h + 0.002 * S, d * 0.11);
        pGroup.add(sw, led);
      }
    } else {
      const sw = makeMesh(`pedal_${id}_switch`, switchGeo, matChrome);
      sw.position.set(0, h - 0.002 * S, d * 0.28);
      const led = makeMesh(`pedal_${id}_led`, ledGeo, ledMat, false);
      led.position.set(0, h + 0.002 * S, d * 0.08);
      pGroup.add(sw, led);
    }

    if (isScreen) {
      const bezel = makeMesh(
        `pedal_${id}_bezel`,
        makeRecessedPanel(w * 0.78, 0.010 * S, d * 0.42, 0.007 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }),
        matRubber
      );
      bezel.position.set(0, h + 0.003 * S, -d * 0.17);
      pGroup.add(bezel);

      const matScreen = makeCanvasDecal(`mat_pedal_${id}_screen`, (ctx2d, cw, ch) => {
        ctx2d.fillStyle = '#0B1017';
        ctx2d.fillRect(0, 0, cw, ch);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('E', cw * 0.5, ch * 0.62, cw - 32);
        const barColors = ['#FF3B6B', '#FF9E2C', '#3FB950', '#3FB950', '#FF9E2C', '#FF3B6B'];
        for (const [bi, bc] of barColors.entries()) {
          ctx2d.fillStyle = bc;
          ctx2d.fillRect(24 + bi * 35, ch * 0.74, 24, 22);
        }
      }, {
        width: 256, height: 192, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.20 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.20
      });
      mountSurfaceDecal(`pedal_${id}_screen_decal`, bezel, matScreen, [w * 0.66, d * 0.32], {
        face: '+y',
        surfaceOffset: 0.003 * S,
        parent: pGroup
      });
    } else {
      const kSpan = w * 0.62;
      for (let ki = 0; ki < knobCount; ki++) {
        const kx = knobCount === 1 ? 0 : (-kSpan * 0.5 + (kSpan * ki) / (knobCount - 1));
        const kz = -d * 0.26 + (knobCount === 3 && ki === 1 ? 0.012 * S : 0);
        const knob = makeMesh(`pedal_${id}_knob_${ki + 1}`, knobGeo, matRubber);
        knob.position.set(kx, h - 0.001 * S, kz);
        const cap = makeMesh(`pedal_${id}_knob_cap_${ki + 1}`, new THREE.CylinderGeometry(rKnob * 0.58, rKnob * 0.58, 0.003 * S, 8), matChrome);
        cap.position.set(kx, h + 0.0175 * S, kz);
        pGroup.add(knob, cap);
      }

      const matFace = makeCanvasDecal(`mat_pedal_${id}_face`, (ctx2d, cw, ch) => {
        ctx2d.fillStyle = 'rgba(18, 22, 28, 0.88)';
        ctx2d.fillRect(0, 0, cw, ch);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(6, 6, cw - 12, ch - 12);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(label, cw * 0.5, ch * 0.52, cw - 24);
        ctx2d.fillStyle = accentHex;
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText(subLabel, cw * 0.5, ch * 0.82, cw - 24);
      }, { width: 256, height: 112, roughness: 0.34, metalness: 0.14 });
      mountSurfaceDecal(`pedal_${id}_label`, body, matFace, [w * 0.78, d * 0.24], {
        face: '+y',
        offsetUV: [0, 0.002 * S],
        surfaceOffset: 0.004 * S,
        parent: pGroup
      });
    }

    // Side I/O pancake patch plugs
    for (const sgn of [-1, 1]) {
      const plug = makeMesh(`pedal_${id}_plug_${sgn > 0 ? 'l' : 'r'}`, plugGeo, matChrome);
      plug.position.set(sgn * (w * 0.5 + 0.005 * S), h * 0.52, -d * 0.10);
      pGroup.add(plug);
    }

    return { x, z, w, d, h };
  };

  // Layout Stompboxes Across Available Deck Width (Shifting cleanly when Wah Pedal is toggled)
  const pedalAreaLeft = -L.innerW * 0.5 + 0.018 * S;
  const pedalAreaRight = hasWahPedal ? (L.wahX - L.wahW * 0.5 - 0.026 * S) : (L.innerW * 0.5 - 0.018 * S);
  const pedalSpanW = Math.max(0.36 * S, pedalAreaRight - pedalAreaLeft);
  const pedalCenterX = (pedalAreaLeft + pedalAreaRight) * 0.5;

  const frontZ = 0.095 * S;
  const rearZ = -0.098 * S;
  const pSmallW = clamp(pedalSpanW * 0.27, 0.088 * S, 0.125 * S, 0.105 * S);
  const pSmallD = 0.142 * S;
  const pWideW = clamp(pedalSpanW * 0.44, 0.155 * S, 0.22 * S, 0.185 * S);

  const pTuner = addStompbox({
    id: 'tuner', label: 'TUNER', subLabel: 'CHROMATIC',
    x: pedalCenterX - pedalSpanW * 0.33, z: frontZ,
    w: pSmallW, d: pSmallD, h: 0.044 * S,
    bodyMat: matTuner, ledMat: matLedMain, isScreen: true
  });
  const pDrive = addStompbox({
    id: 'drive', label: 'OVERDRIVE', subLabel: 'TUBE SCREAM',
    x: pedalCenterX, z: frontZ,
    w: pSmallW, d: pSmallD, h: 0.046 * S,
    bodyMat: matDrive, ledMat: matLedAmber, knobCount: 3, accentHex: '#A8F5C2'
  });
  const pFuzz = addStompbox({
    id: 'fuzz', label: 'FUZZ', subLabel: 'OCTAVE GAIN',
    x: pedalCenterX + pedalSpanW * 0.33, z: frontZ,
    w: pSmallW, d: pSmallD, h: 0.048 * S,
    bodyMat: matFuzz, ledMat: matLedRed, knobCount: 3, accentHex: '#FFD0D6'
  });

  const pDelay = addStompbox({
    id: 'delay', label: 'STEREO DELAY', subLabel: '420ms · TAP',
    x: pedalCenterX - pedalSpanW * 0.19, z: rearZ,
    w: pWideW, d: pSmallD, h: 0.048 * S,
    bodyMat: matDelay, ledMat: matLedMain, knobCount: 4, dualSwitch: true, accentHex: '#9CD4FF'
  });
  const pChorus = addStompbox({
    id: 'chorus', label: 'CHORUS', subLabel: 'ANALOG MOD',
    x: pedalCenterX + pedalSpanW * 0.27, z: rearZ,
    w: pSmallW, d: pSmallD, h: 0.046 * S,
    bodyMat: matChorus, ledMat: matLedMain, knobCount: 3, accentHex: '#E0C3FF'
  });

  knobGeo.dispose(); switchGeo.dispose(); ledGeo.dispose(); plugGeo.dispose();

  // Braided Patch Cables Linking Adjacent Stompboxes
  const rCable = 0.0052 * S;
  const addPatchCable = (name, pA, pB, midOffset) => {
    const pts = [
      pA,
      [(pA[0] + pB[0]) * 0.5 + midOffset[0], Math.max(pA[1], pB[1]) + midOffset[1], (pA[2] + pB[2]) * 0.5 + midOffset[2]],
      pB
    ];
    const cMesh = makeMesh(name, makeTaperedTube(pts, rCable, 10, 6), matCable);
    deckGroup.add(cMesh);
  };
  addPatchCable('pb_patch_1', [pTuner.x + pTuner.w * 0.5 + 0.008 * S, 0.028 * S, pTuner.z - 0.015 * S], [pDrive.x - pDrive.w * 0.5 - 0.008 * S, 0.028 * S, pDrive.z - 0.015 * S], [0, 0.010 * S, -0.022 * S]);
  addPatchCable('pb_patch_2', [pDrive.x + pDrive.w * 0.5 + 0.008 * S, 0.028 * S, pDrive.z - 0.015 * S], [pFuzz.x - pFuzz.w * 0.5 - 0.008 * S, 0.028 * S, pFuzz.z - 0.015 * S], [0, 0.010 * S, -0.022 * S]);
  addPatchCable('pb_patch_3', [pDelay.x + pDelay.w * 0.5 + 0.008 * S, 0.028 * S, pDelay.z - 0.015 * S], [pChorus.x - pChorus.w * 0.5 - 0.008 * S, 0.028 * S, pChorus.z - 0.015 * S], [0, 0.010 * S, -0.022 * S]);
  addPatchCable('pb_patch_4', [pTuner.x - pTuner.w * 0.5 - 0.008 * S, 0.028 * S, pTuner.z - 0.015 * S], [pDelay.x - pDelay.w * 0.5 - 0.008 * S, 0.028 * S, pDelay.z - 0.015 * S], [-0.016 * S, 0.008 * S, 0]);

  // 4. Articulated Expression / Wah Pedal (Hinged Treadle -> Zeroed lever_pivot + Offset Sink)
  if (hasWahPedal) {
    const wahCradleH = 0.036 * S;
    const wahCradle = markNamedPart(makeMesh(
      'pb_wah_cradle',
      bakeConvexEdgeHighlight(makeRoundedBox(L.wahW, wahCradleH, L.wahD, 0.008 * S, 2, 2.5)),
      matTrim
    ));
    wahCradle.position.set(L.wahX, 0.004 * S + wahCradleH * 0.5, 0.008 * S);
    deckGroup.add(wahCradle);

    const hingeLocalY = 0.004 * S + wahCradleH + 0.016 * S;
    const hingeLocalZ = 0.018 * S;
    const hingeWorldY = L.deckMidY + hingeLocalY * Math.cos(L.deckTiltRad) - hingeLocalZ * Math.sin(L.deckTiltRad);
    const hingeWorldZ = hingeLocalY * Math.sin(L.deckTiltRad) + hingeLocalZ * Math.cos(L.deckTiltRad);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.wahX, hingeWorldY, hingeWorldZ], {
      role: 'expression_treadle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-16, 16] },
      defaultOpenRatio: openAmount
    }));

    const treadleRockRad = (openAmount - 0.5) * 0.44;
    const treadleOff = makeOffsetGroup(leverPivot, 'treadle_rock_offset', { rot: [L.deckTiltRad + treadleRockRad, 0, 0] });

    const treadlePlate = markNamedPart(makeMesh(
      'pb_wah_treadle_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(L.wahW * 0.96, 0.022 * S, L.wahD * 1.04, 0.007 * S, 2, 2.4)),
      matChassis
    ));
    treadlePlate.position.set(0, 0.012 * S, -0.010 * S);
    const treadleGrip = makeMesh(
      'pb_wah_grip_pad',
      makeRoundedBox(L.wahW * 0.80, 0.008 * S, L.wahD * 0.88, 0.003 * S, 1, 2.5),
      matRubber
    );
    treadleGrip.position.set(0, 0.025 * S, -0.010 * S);
    treadleOff.add(treadlePlate, treadleGrip);

    for (const [gIdx, gz] of [[-0.08], [-0.04], [0.0], [0.04], [0.08]].entries()) {
      const rib = makeMesh(`pb_wah_rib_${gIdx + 1}`, makeRoundedBox(L.wahW * 0.72, 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.4), matChrome);
      rib.position.set(0, 0.030 * S, gz[0] * S - 0.010 * S);
      treadleOff.add(rib);
    }

    makeStrutBetween(
      'pb_wah_hinge_pin',
      [-L.wahW * 0.52, 0, 0],
      [L.wahW * 0.52, 0, 0],
      0.007 * S,
      matChrome,
      { parent: treadleOff, embed: 0.002 * S }
    );
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckMidY + 0.055 * S, 0], [L.deckTiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.footH + rearBeamH * 0.52, -halfD - 0.006 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pedalboard_main',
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