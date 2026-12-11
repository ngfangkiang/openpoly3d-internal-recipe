// Asset: backboard_basketball_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Pro-grade stylized basketball hoop with cantilevered stanchion, tempered glass backboard,
// breakaway dunk rim (rim_pivot), rear height crank (lever_pivot), 3D woven net & optional LED shot clock.

export const meta = {
  id: 'backboard_basketball_hoop',
  name: 'Backboard Basketball Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'breakaway_rim', 'sports_target', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['basketball', 'hoop', 'backboard', 'sports', 'court', 'arcade', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the breakaway rim aperture for basketball score triggers or swish VFX',
    top_stack: 'Top crown of the shot clock or backboard frame for mascots, flags, or status icons',
    slot_1: 'Front top deck of the weighted base for resting a spare basketball or water bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_pro',
      options: ['arena_pro', 'streetball_concrete', 'varsity_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.45,
      max: 3.15,
      step: 0.05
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arena Pro Hoop',
      values: { colorway: 'arena_pro', accentColor: '', hoopHeight: 2.85, hasShotClock: true, rimFlex: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Streetball Hoop',
      values: { colorway: 'streetball_concrete', accentColor: '', hoopHeight: 2.45, hasShotClock: false, rimFlex: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Championship Hoop',
      values: { colorway: 'varsity_gold', accentColor: '', hoopHeight: 3.15, hasShotClock: true, rimFlex: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Buzzer Beater Night Dunk',
      values: { colorway: 'arena_pro', accentColor: '#FF3B6B', hoopHeight: 2.95, hasShotClock: true, rimFlex: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Park Court Hoop',
      values: { colorway: 'streetball_concrete', accentColor: '#00E5FF', hoopHeight: 2.75, hasShotClock: false, rimFlex: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pro_leather_basketball',
    'court_ball_rack',
    'stadium_scoreboard_stand',
    'gym_team_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_pro', 'streetball_concrete', 'varsity_gold'], 'arena_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.45, 3.15, 2.85);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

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
    arena_pro: {
      steel: '#303742',
      frame: '#C2CCD8',
      base: '#2B313B',
      pad: '#1F4E9E',
      rim: '#E84A27',
      net: '#F4F2EC',
      led: '#FF3B4E',
      accent: '#FF9E2C'
    },
    streetball_concrete: {
      steel: '#3E454E',
      frame: '#A6B1BC',
      base: '#4C545E',
      pad: '#C93B4B',
      rim: '#F05A28',
      net: '#EAE6DC',
      led: '#00E5FF',
      accent: '#FFB703'
    },
    varsity_gold: {
      steel: '#2A3342',
      frame: '#D4A24C',
      base: '#232C3D',
      pad: '#264F3B',
      rim: '#E04826',
      net: '#FFF8EC',
      led: '#FF9E2C',
      accent: '#F4C430'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_pro;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const baseW = 0.88 * S;
  const baseH = 0.25 * S;
  const baseD = 1.10 * S;
  const baseZ = -0.68 * S;
  const footH = 0.028 * S;
  const poleW = 0.145 * S;
  const poleZ = -0.34 * S;
  const rimY = hoopHeight * S;
  const boardW = 1.52 * S;
  const boardH = 1.02 * S;
  const boardT = 0.044 * S;
  const frameT = 0.048 * S;
  const boardZ = 0.16 * S;
  const boardBotY = rimY - 0.14 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const glassW = boardW - frameT * 1.85;
  const glassH = boardH - frameT * 1.85;
  const poleTopY = boardCenterY + 0.16 * S;
  const rRim = 0.235 * S;
  const rTube = 0.015 * S;
  const rimPivotZ = boardZ + 0.072 * S;
  const rimCenterZLocal = 0.036 * S + rRim;
  const netDrop = 0.44 * S;
  const clockW = 0.56 * S;
  const clockH = 0.34 * S;
  const clockD = 0.14 * S;
  const clockCenterY = boardTopY + 0.24 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, baseZ, footH, poleW, poleZ, rimY,
    boardW, boardH, boardT, frameT, boardZ, boardBotY, boardCenterY, boardTopY,
    glassW, glassH, poleTopY, rRim, rTube, rimPivotZ, rimCenterZLocal, netDrop,
    clockW, clockH, clockD, clockCenterY, hasShotClock
  });

  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hoop_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBase = makeMat('mat_hoop_base', 'primary_surface', {
    color: pal.base, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPad = makeMat('mat_hoop_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRim = makeMat('mat_hoop_rim', 'metal_hardware', {
    color: pal.rim, roughness: 0.26, metalness: 0.48, hdrMetalness: 0.80,
    clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: pal.net, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_hoop_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_hoop_led', 'emissive_core', {
    color: ledHex, roughness: 0.18, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBoardDecal = makeCanvasDecal('mat_backboard_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    const sqW = w * 0.36;
    const sqH = h * 0.42;
    const sqX = (w - sqW) * 0.5;
    const sqY = h - sqH - h * 0.10;
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO COURT', w * 0.5, 62, w - 96);
  }, { width: 512, height: 340, roughness: 0.28, metalness: 0.04, transparent: true });

  const matPadDecal = makeCanvasDecal('mat_pole_pad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.16, h * 0.06, w * 0.68, 12);
    ctx2d.fillRect(w * 0.16, h * 0.90, w * 0.68, 12);

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.32, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('24', w * 0.5, h * 0.36, w * 0.42);

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.68, w * 0.78);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SERIES', w * 0.5, h * 0.78, w * 0.78);
  }, { width: 192, height: 512, roughness: 0.55, metalness: 0.02, transparent: true });

  const matClockScreen = makeCanvasDecal('mat_shot_clock_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12151B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A313D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#FF3B30';
    ctx2d.font = 'bold 118px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24', w * 0.5, h * 0.44, w - 40);

    ctx2d.fillStyle = '#FFB703';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('01:42', w * 0.5, h * 0.82, w - 48);
  }, {
    width: 256, height: 160, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#FF5A36', emissiveIntensity: nightMode ? 1.25 : 0.42,
    dayEmissive: '#FF5A36', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FF5A36', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_pro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_frame) matByName.mat_hoop_frame.color.set(p.frame);
    if (matByName.mat_hoop_base) matByName.mat_hoop_base.color.set(p.base);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_net) matByName.mat_hoop_net.color.set(p.net);
    if (matByName.mat_hoop_led) {
      matByName.mat_hoop_led.color.set(lHex);
      setDayEmissive(matByName.mat_hoop_led, lHex, 0.12);
      setNightEmissive(matByName.mat_hoop_led, lHex, 1.45);
    }
    if (matByName.mat_shot_clock_screen) {
      setDayEmissive(matByName.mat_shot_clock_screen, '#FF5A36', 0.42);
      setNightEmissive(matByName.mat_shot_clock_screen, '#FF5A36', 1.25);
    }
  });

  // --- 1. Weighted Portable Base Tank, Leveling Feet, Rear Rollers & Ballast Cap ---
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.048 * S, 2, smooth, 0.90));
  const baseMesh = markNamedPart(makeMesh('hoop_weighted_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.008 * S, L.baseZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.14 * S, L.footH + 0.012 * S, 0.14 * S, 0.014 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.baseW * 0.5 - 0.11 * S),
        L.footH * 0.5 + 0.004 * S,
        L.baseZ + sz * (L.baseD * 0.5 - 0.12 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.095 * S, 0.08 * S, 0.024 * S, 2, smooth));
  const frontBumper = makeMesh('base_front_bumper', bumperGeo, matPad);
  frontBumper.position.set(0, L.footH + L.baseH * 0.46, L.baseZ + L.baseD * 0.5 + 0.014 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  const capProfile = [
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.014 * S],
    [0.062 * S, 0.034 * S], [0.056 * S, 0.038 * S], [0, 0.038 * S]
  ];
  const capGeo = makeLatheProfile(capProfile, 14);
  const ballastCap = makeMesh('base_ballast_cap', capGeo, matRubber);
  ballastCap.position.set(0.22 * S, L.footH + L.baseH - 0.014 * S, L.baseZ - L.baseD * 0.24);
  animGroup.add(ballastCap);
  capGeo.dispose();

  const rWheel = 0.058 * S;
  const wheelProfile = [
    [0, -0.022 * S], [rWheel * 0.85, -0.022 * S], [rWheel, -0.014 * S],
    [rWheel, 0.014 * S], [rWheel * 0.85, 0.022 * S], [0, 0.022 * S]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 14);
  const bracketGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.078 * S, 0.010 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wBracket = makeMesh(`base_wheel_bracket_${tag}`, bracketGeo, matSteel);
    wBracket.position.set(sx * (L.baseW * 0.34), L.footH + 0.052 * S, L.baseZ - L.baseD * 0.5 + 0.012 * S);
    animGroup.add(wBracket);

    const roller = makeMesh(`base_transport_wheel_${tag}`, wheelGeo, matRubber);
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(sx * (L.baseW * 0.34), rWheel + 0.008 * S, L.baseZ - L.baseD * 0.5 - 0.024 * S);
    animGroup.add(roller);
  }
  wheelGeo.dispose();
  bracketGeo.dispose();

  // --- 2. Main Stanchion Post, Collar, Safety Pad & Rear Stabilizer Struts ---
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW + 0.075 * S, 0.065 * S, L.poleW + 0.075 * S, 0.016 * S, 2, 2.5));
  const poleCollar = makeMesh('stanchion_base_collar', collarGeo, matSteel);
  poleCollar.position.set(0, L.footH + L.baseH + 0.016 * S, L.poleZ);
  animGroup.add(poleCollar);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`collar_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFrame);
      bolt.position.set(sx * (L.poleW * 0.5 + 0.018 * S), L.footH + L.baseH + 0.052 * S, L.poleZ + sz * (L.poleW * 0.5 + 0.018 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const poleBotY = L.footH + L.baseH * 0.35;
  const poleLen = L.poleTopY - poleBotY;
  const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW, poleLen, L.poleW, 0.022 * S, 2, 2.5));
  const poleMesh = markNamedPart(makeMesh('stanchion_main_pole', poleGeo, matSteel));
  poleMesh.position.set(0, poleBotY + poleLen * 0.5, L.poleZ);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const poleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW + 0.024 * S, 0.036 * S, L.poleW + 0.024 * S, 0.010 * S, 2, 2.5));
  const poleCap = makeMesh('stanchion_top_cap', poleCapGeo, matRubber);
  poleCap.position.set(0, L.poleTopY + 0.010 * S, L.poleZ);
  animGroup.add(poleCap);
  poleCapGeo.dispose();

  const padH = 1.24 * S;
  const padY = L.footH + L.baseH + 0.052 * S + padH * 0.5;
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW + 0.072 * S, padH, L.poleW + 0.072 * S, 0.032 * S, 2, smooth));
  const polePad = markNamedPart(makeMesh('stanchion_safety_pad', padGeo, matPad));
  polePad.position.set(0, padY, L.poleZ);
  animGroup.add(polePad);
  padGeo.dispose();

  mountSurfaceDecal('stanchion_pad_graphic', polePad, matPadDecal, [0.165 * S, 0.72 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const strapGeo = makeRoundedBox(L.poleW + 0.086 * S, 0.034 * S, L.poleW + 0.086 * S, 0.010 * S, 1, 2.4);
  for (const [idx, sy] of [0.22, 0.50, 0.78].entries()) {
    const strap = makeMesh(`pad_cinch_strap_${idx + 1}`, strapGeo, matRubber);
    strap.position.set(0, padY - padH * 0.5 + padH * sy, L.poleZ);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `rear_stabilizer_strut_${tag}`,
      [sx * (L.baseW * 0.34), L.footH + L.baseH - 0.02 * S, L.baseZ - L.baseD * 0.34],
      [sx * (L.poleW * 0.36), L.footH + L.baseH + 1.05 * S, L.poleZ - L.poleW * 0.36],
      0.022 * S, matSteel, { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // --- 3. Rear Height-Adjustment Gearbox & Articulated Crank Lever (lever_pivot) ---
  const crankY = L.footH + L.baseH + 1.38 * S;
  const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.085 * S, 0.016 * S, 2, 2.5));
  const gearbox = markNamedPart(makeMesh('height_adjust_gearbox', gearboxGeo, matSteel));
  gearbox.position.set(0, crankY, L.poleZ - L.poleW * 0.5 - 0.026 * S);
  animGroup.add(gearbox);
  gearboxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, crankY, L.poleZ - L.poleW * 0.5 - 0.068 * S], {
    role: 'height_crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const leverHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.036 * S, 10);
  const leverHub = makeMesh('crank_hub', leverHubGeo, matFrame);
  leverHub.rotation.x = Math.PI * 0.5;
  leverPivot.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('crank_arm', [0, 0, -0.012 * S], [0.13 * S, -0.055 * S, -0.018 * S], 0.012 * S, matFrame, {
    embed: 0.012 * S, radialSeg: 8, parent: leverPivot
  });
  const gripGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.085 * S, 10);
  const crankGrip = makeMesh('crank_handle_grip', gripGeo, matRubber);
  crankGrip.rotation.x = Math.PI * 0.5;
  crankGrip.position.set(0.13 * S, -0.055 * S, -0.055 * S);
  leverPivot.add(crankGrip);
  gripGeo.dispose();

  // --- 4. Cantilevered Boom Arms & Rear Backboard H-Frame ---
  const hFrameZ = L.boardZ - L.boardT * 0.5 - 0.022 * S;
  const boomUpperY = L.boardCenterY + 0.14 * S;
  const boomLowerY = L.boardCenterY - 0.18 * S;

  for (const [bIdx, by] of [boomUpperY, boomLowerY].entries()) {
    const boomLen = hFrameZ - L.poleZ + 0.04 * S;
    const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, boomLen, 0.014 * S, 2, 2.5));
    const boom = markNamedPart(makeMesh(`cantilever_boom_${bIdx === 0 ? 'upper' : 'lower'}`, boomGeo, matSteel));
    boom.position.set(0, by, (L.poleZ + hFrameZ) * 0.5);
    animGroup.add(boom);
    boomGeo.dispose();
  }

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `boom_diagonal_brace_${tag}`,
      [sx * 0.04 * S, boomLowerY - 0.24 * S, L.poleZ + 0.02 * S],
      [sx * (L.boardW * 0.34), L.boardCenterY - 0.04 * S, hFrameZ],
      0.019 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.056 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  const hCenterBar = makeMesh('backboard_hframe_crossbar', hBarGeo, matSteel);
  hCenterBar.position.set(0, L.boardCenterY - 0.02 * S, hFrameZ);
  animGroup.add(hCenterBar);
  hBarGeo.dispose();

  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.boardH * 0.78, 0.032 * S, 0.010 * S, 1, 2.5));
  const mountPuckGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.028 * S, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const vBar = makeMesh(`backboard_hframe_post_${tag}`, vBarGeo, matSteel);
    vBar.position.set(sx * (L.boardW * 0.34), L.boardCenterY, hFrameZ - 0.006 * S);
    animGroup.add(vBar);

    for (const sy of [-1, 1]) {
      const puck = makeMesh(`backboard_mount_puck_${tag}_${sy > 0 ? 't' : 'b'}`, mountPuckGeo, matRubber);
      puck.rotation.x = Math.PI * 0.5;
      puck.position.set(sx * (L.boardW * 0.34), L.boardCenterY + sy * (L.boardH * 0.34), hFrameZ + 0.018 * S);
      animGroup.add(puck);
    }
  }
  vBarGeo.dispose();
  mountPuckGeo.dispose();

  // --- 5. Tempered Glass Backboard, 4-Piece Perimeter Frame, Pro Pad & LED Buzzer Strip ---
  const hFrameBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameT, L.boardT, 0.012 * S, 2, 2.5));
  const topFrame = markNamedPart(makeMesh('backboard_frame_top', hFrameBarGeo, matFrame));
  topFrame.position.set(0, L.boardTopY - L.frameT * 0.5, L.boardZ);
  animGroup.add(topFrame);

  const botFrame = makeMesh('backboard_frame_bottom', hFrameBarGeo, matFrame);
  botFrame.position.set(0, L.boardBotY + L.frameT * 0.5, L.boardZ);
  animGroup.add(botFrame);
  hFrameBarGeo.dispose();

  const vFrameBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameT, L.boardH - L.frameT * 1.92, L.boardT - 0.008 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const sideFrame = makeMesh(`backboard_frame_${sx > 0 ? 'l' : 'r'}`, vFrameBarGeo, matFrame);
    sideFrame.position.set(sx * (L.boardW * 0.5 - L.frameT * 0.5), L.boardCenterY, L.boardZ);
    animGroup.add(sideFrame);
  }
  vFrameBarGeo.dispose();

  const botPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.028 * S, L.frameT + 0.028 * S, L.boardT + 0.026 * S, 0.022 * S, 2, smooth));
  const botPad = markNamedPart(makeMesh('backboard_bottom_pad', botPadGeo, matPad));
  botPad.position.set(0, L.boardBotY + L.frameT * 0.44, L.boardZ);
  animGroup.add(botPad);
  botPadGeo.dispose();

  const cornerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameT + 0.024 * S, 0.22 * S, L.boardT + 0.020 * S, 0.018 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const cPad = makeMesh(`backboard_corner_pad_${sx > 0 ? 'l' : 'r'}`, cornerPadGeo, matPad);
    cPad.position.set(sx * (L.boardW * 0.5 - L.frameT * 0.46), L.boardBotY + 0.12 * S, L.boardZ);
    animGroup.add(cPad);
  }
  cornerPadGeo.dispose();

  const glassGeo = makeRoundedBox(L.glassW, L.glassH, 0.016 * S, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('backboard_tempered_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('backboard_lines_decal', glassMesh, matBoardDecal, [L.glassW * 0.94, L.glassH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledTopGeo = makeRoundedBox(L.glassW - 0.016 * S, 0.013 * S, 0.011 * S, 0.003 * S, 1, 2.2);
  const ledTop = makeMesh('backboard_led_top', ledTopGeo, matLed, false);
  ledTop.position.set(0, L.boardTopY - L.frameT - 0.004 * S, L.boardZ + 0.014 * S);
  animGroup.add(ledTop);
  ledTopGeo.dispose();

  const ledSideGeo = makeRoundedBox(0.013 * S, L.glassH - 0.032 * S, 0.011 * S, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const ledSide = makeMesh(`backboard_led_${sx > 0 ? 'l' : 'r'}`, ledSideGeo, matLed, false);
    ledSide.position.set(sx * (L.glassW * 0.5 - 0.005 * S), L.boardCenterY, L.boardZ + 0.014 * S);
    animGroup.add(ledSide);
  }
  ledSideGeo.dispose();

  // --- 6. Breakaway Spring Box, Rim Pivot (rim_pivot) & 3D Woven Net ---
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const rimPlate = markNamedPart(makeMesh('rim_mounting_plate', plateGeo, matRim));
  rimPlate.position.set(0, L.rimY - 0.016 * S, L.boardZ + 0.022 * S);
  animGroup.add(rimPlate);
  plateGeo.dispose();

  const springBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.095 * S, 0.068 * S, 0.014 * S, 2, 2.5));
  const springBox = makeMesh('rim_spring_housing', springBoxGeo, matRim);
  springBox.position.set(0, L.rimY - 0.026 * S, L.boardZ + 0.056 * S);
  animGroup.add(springBox);
  springBoxGeo.dispose();

  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.rimPivotZ], {
    role: 'rim_breakaway_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 30] },
    defaultOpenRatio: rimFlex
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.42, 0, 0] });

  const rimNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.072 * S, 0.006 * S, 1, 2.5));
  const rimNeck = makeMesh('rim_hinge_neck', rimNeckGeo, matRim);
  rimNeck.position.set(0, 0, 0.014 * S);
  rimOffset.add(rimNeck);
  rimNeckGeo.dispose();

  const rimTorusGeo = new THREE.TorusGeometry(L.rRim, L.rTube, 10, 28);
  const rimRing = markNamedPart(makeMesh('basketball_rim_ring', rimTorusGeo, matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, L.rimCenterZLocal);
  rimOffset.add(rimRing);
  rimTorusGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `rim_brace_${tag}`,
      [sx * 0.044 * S, -0.046 * S, -0.012 * S],
      [sx * (L.rRim * 0.54), -0.008 * S, L.rimCenterZLocal - L.rRim * 0.80],
      0.010 * S, matRim, { embed: 0.010 * S, radialSeg: 8, parent: rimOffset }
    );
  }

  const hookGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 6, 8);
  const hookCount = 12;
  for (let i = 0; i < hookCount; i++) {
    const a = (i / hookCount) * Math.PI * 2;
    const hook = makeMesh(`rim_net_hook_${i + 1}`, hookGeo, matRim, false);
    hook.position.set(
      Math.cos(a) * L.rRim,
      -L.rTube * 0.92,
      L.rimCenterZLocal + Math.sin(a) * L.rRim
    );
    hook.rotation.y = -a + Math.PI * 0.5;
    rimOffset.add(hook);
  }
  hookGeo.dispose();

  const strandCount = 6;
  const rCord = 0.0062 * S;
  const netSteps = 7;
  for (const dir of [-1, 1]) {
    for (let sIdx = 0; sIdx < strandCount; sIdx++) {
      const a0 = (sIdx / strandCount) * Math.PI * 2 + (dir > 0 ? 0 : Math.PI / strandCount);
      const pts = [];
      for (let k = 0; k <= netSteps; k++) {
        const t = k / netSteps;
        const twist = dir * t * Math.PI * 0.72;
        const a = a0 + twist;
        const radScale = 1.0 - 0.39 * Math.sin(t * Math.PI * 0.66) + 0.05 * Math.pow(t, 2.4);
        const rad = L.rRim * 0.96 * radScale;
        const y = -L.rTube * 0.85 - t * L.netDrop;
        pts.push([Math.cos(a) * rad, y, L.rimCenterZLocal + Math.sin(a) * rad]);
      }
      const cordGeo = makeTaperedTube(pts, rCord, 10, 5, { profile: 'round' });
      const cord = makeMesh(`net_cord_${dir > 0 ? 'cw' : 'ccw'}_${sIdx + 1}`, cordGeo, matNet, false);
      rimOffset.add(cord);
      cordGeo.dispose();
    }
  }

  const hemPts = [];
  const hemSegs = 16;
  const hemRad = L.rRim * 0.65;
  for (let i = 0; i < hemSegs; i++) {
    const a = (i / hemSegs) * Math.PI * 2;
    const wave = Math.sin(i * 4 * Math.PI / hemSegs) * 0.012 * S;
    hemPts.push([Math.cos(a) * hemRad, -L.rTube * 0.85 - L.netDrop + wave, L.rimCenterZLocal + Math.sin(a) * hemRad]);
  }
  const netHemGeo = makeTaperedTube(hemPts, rCord * 1.15, 18, 5, { closed: true, profile: 'round' });
  const netHem = markNamedPart(makeMesh('basketball_net_hem', netHemGeo, matNet, false));
  rimOffset.add(netHem);
  netHemGeo.dispose();

  // --- 7. Optional Top-Mounted 24-Second LED Shot Clock (Structure Knob) ---
  if (L.hasShotClock) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `shot_clock_mount_post_${tag}`,
        [sx * 0.16 * S, L.boardTopY - 0.02 * S, L.boardZ - 0.01 * S],
        [sx * 0.16 * S, L.clockCenterY - L.clockH * 0.42, L.boardZ - 0.01 * S],
        0.018 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const clockBodyGeo = makeRecessedPanel(L.clockW, L.clockH, L.clockD, 0.032 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' });
    const clockBody = markNamedPart(makeMesh('shot_clock_housing', clockBodyGeo, matSteel));
    clockBody.position.set(0, L.clockCenterY, L.boardZ - 0.01 * S);
    animGroup.add(clockBody);
    clockBodyGeo.dispose();

    mountSurfaceDecal('shot_clock_led_display', clockBody, matClockScreen, [L.clockW - 0.072 * S, L.clockH - 0.072 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.026 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const clockBuzzerGeo = makeRoundedBox(L.clockW * 0.76, 0.026 * S, 0.038 * S, 0.008 * S, 1, 2.2);
    const clockBuzzer = makeMesh('shot_clock_buzzer_bar', clockBuzzerGeo, matLed, false);
    clockBuzzer.position.set(0, L.clockCenterY + L.clockH * 0.5 + 0.012 * S, L.boardZ + 0.015 * S);
    animGroup.add(clockBuzzer);
    clockBuzzerGeo.dispose();

    const ventGeo = makeRoundedBox(L.clockW * 0.62, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    for (const [vIdx, vy] of [-0.055, 0.0, 0.055].entries()) {
      const vent = makeMesh(`shot_clock_rear_vent_${vIdx + 1}`, ventGeo, matRubber);
      vent.position.set(0, L.clockCenterY + vy * S, L.boardZ - 0.01 * S - L.clockD * 0.5 - 0.004 * S);
      animGroup.add(vent);
    }
    ventGeo.dispose();
  }

  // --- 8. Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', rimOffset, [0, 0, L.rimCenterZLocal], [0, 0, 0], {
    accepts: ['pickup', 'projectile', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasShotClock ? L.clockCenterY + L.clockH * 0.5 + 0.028 * S : L.boardTopY, L.boardZ],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );
  addSocket('slot_1', animGroup, [-0.18 * S, L.footH + L.baseH - 0.004 * S, L.baseZ + L.baseD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.baseH) * 0.5, L.baseZ],
    halfExtents: [L.baseW * 0.5, (L.footH + L.baseH) * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_stanchion',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.baseH + L.poleTopY) * 0.5, L.poleZ],
    halfExtents: [L.poleW * 0.78, (L.poleTopY - L.footH - L.baseH) * 0.5, L.poleW * 0.78],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ],
    halfExtents: [L.boardW * 0.5, L.boardH * 0.5, L.boardT * 0.65],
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