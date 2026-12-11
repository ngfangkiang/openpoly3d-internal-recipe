// Asset: gym_basketball_hoop | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro portable indoor gym basketball stanchion with tempered glass backboard,
// breakaway spring rim (rim_pivot), height-adjust crank (lever_pivot), and optional LED shot clock.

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
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_sports_goal', 'breakaway_rim', 'customizable_colorway'],
  sceneTags: ['gym', 'basketball', 'hoop', 'court', 'sports', 'fitness', 'arena'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of the basketball rim opening for scoring triggers or ball-drop VFX',
    slot_2: 'Recessed ballast top tray for resting a basketball, towel, or water bottle',
    top_stack: 'Top of the backboard frame or shot clock housing for mounting arena props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_pro',
      options: ['arena_pro', 'varsity_red', 'street_graphite']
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
      min: 2.30,
      max: 3.10,
      step: 0.10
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
      min: 0.75,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arena Pro Stanchion',
      values: { colorway: 'arena_pro', accentColor: '', hoopHeight: 2.85, hasShotClock: true, rimFlex: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Youth Training Hoop',
      values: { colorway: 'varsity_red', accentColor: '', hoopHeight: 2.30, hasShotClock: false, rimFlex: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Championship Pro Tower',
      values: { colorway: 'arena_pro', accentColor: '#FF9E2C', hoopHeight: 3.10, hasShotClock: true, rimFlex: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Buzzer Beater Night',
      values: { colorway: 'street_graphite', accentColor: '#FF3B6B', hoopHeight: 2.95, hasShotClock: true, rimFlex: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Gym Practice Hoop',
      values: { colorway: 'varsity_red', accentColor: '#00E5FF', hoopHeight: 2.75, hasShotClock: false, rimFlex: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_basketball_rack',
    'gym_scoreboard_stand',
    'gym_bench_press',
    'gym_locker_bank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_pro', 'varsity_red', 'street_graphite'], 'arena_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopHeight = clamp(options.hoopHeight, 2.30, 3.10, 2.85);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.20, 1.0);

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
    arena_pro:       { pad: '#234B8E', frame: '#2E3540', metal: '#B8C4D0', rim: '#E8531E', rubber: '#262A30', glow: '#FF3B4E', net: '#F4F6FA' },
    varsity_red:     { pad: '#B82E3A', frame: '#323842', metal: '#C2CDD8', rim: '#F26419', rubber: '#282C34', glow: '#FF9E2C', net: '#FAF6EE' },
    street_graphite: { pad: '#3A434F', frame: '#252A32', metal: '#9EAAB8', rim: '#E55A1C', rubber: '#1F2329', glow: '#00E5FF', net: '#E8EDF5' }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.036 * S;
  const baseW = 1.04 * S;
  const baseH = 0.34 * S;
  const baseD = 1.18 * S;
  const baseCenterZ = -0.58 * S;
  const baseTopY = footH + baseH;
  const mastBaseZ = -0.34 * S;
  const rimY = hoopHeight * S;
  const boardW = 1.48 * S;
  const boardH = 0.96 * S;
  const boardD = 0.018 * S;
  const boardZ = 0.44 * S;
  const boardY = rimY - 0.15 * S + boardH * 0.5;
  const frameW = 0.046 * S;
  const frameD = 0.048 * S;
  const kneeY = rimY + 0.24 * S;
  const kneeZ = -0.02 * S;
  const rRim = 0.23 * S;
  const rCaster = 0.044 * S;
  const clockW = 0.54 * S;
  const clockH = 0.32 * S;
  const clockD = 0.14 * S;
  const clockY = boardY + boardH * 0.5 + frameW + 0.12 * S + clockH * 0.5;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseCenterZ, baseTopY, mastBaseZ,
    rimY, boardW, boardH, boardD, boardZ, boardY, frameW, frameD,
    kneeY, kneeZ, rRim, rCaster, clockW, clockH, clockD, clockY
  });

  const matPad = makeMat('mat_hoop_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.68, metalness: 0.03, microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_hoop_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.58,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_hoop_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRim = makeMat('mat_hoop_rim', 'cloth_accent', {
    color: pal.rim, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.68
  });
  const matRubber = makeMat('mat_hoop_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: pal.net, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_hoop_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_hoop_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182436';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8531E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.5, h * 0.26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#182436';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20 - h * 0.26, h * 0.5);
    ctx2d.lineTo(w * 0.20 + h * 0.26, h * 0.5);
    ctx2d.moveTo(w * 0.20, h * 0.5 - h * 0.26);
    ctx2d.lineTo(w * 0.20, h * 0.5 + h * 0.26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO ARENA', w * 0.34, h * 0.52, w * 0.58);
  }, { width: 384, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

  const matBoardMarkings = makeCanvasDecal('mat_hoop_board_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    const sqW = w * 0.34;
    const sqH = h * 0.40;
    const sqX = (w - sqW) * 0.5;
    const sqY = h - sqH - 28;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
  }, { width: 512, height: 320, roughness: 0.25, metalness: 0.05, alphaTest: 0.25, transparent: true });

  const matClockDecal = makeCanvasDecal('mat_hoop_clock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A424E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24', w * 0.5, h * 0.44, w * 0.78);
    ctx2d.fillStyle = '#FFB02E';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('08:42', w * 0.5, h * 0.80, w * 0.78);
  }, {
    width: 256, height: 160, roughness: 0.20, metalness: 0.10, transparent: false,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_frame) matByName.mat_hoop_frame.color.set(p.frame);
    if (matByName.mat_hoop_metal) matByName.mat_hoop_metal.color.set(p.metal);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_rubber) matByName.mat_hoop_rubber.color.set(p.rubber);
    if (matByName.mat_hoop_net) matByName.mat_hoop_net.color.set(p.net);
    if (matByName.mat_hoop_glow) {
      matByName.mat_hoop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hoop_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_hoop_glow, gHex, 1.45);
    }
    if (matByName.mat_hoop_clock_decal) {
      setDayEmissive(matByName.mat_hoop_clock_decal, '#FF3B4E', 0.22);
      setNightEmissive(matByName.mat_hoop_clock_decal, '#FF3B4E', 1.15);
    }
  });

  // 1. Heavy Counterweight Base, Leveling Feet & Rear Transport Casters
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, {
    segments: 2, smoothness: 2.55, taper: 0.94, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('hoop_base_chassis', baseGeo, matFrame));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const trayGeo = makeRecessedPanel(L.baseW * 0.66, 0.044 * S, L.baseD * 0.34, 0.028 * S, 0.030 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('hoop_base_tray', trayGeo, matRubber));
  trayMesh.position.set(0, L.baseTopY + 0.014 * S, L.baseCenterZ - 0.28 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`hoop_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.12 * S), 0, L.baseCenterZ + sz * (L.baseD * 0.5 - 0.14 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const casterGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCaster * 0.75, -0.022 * S], [L.rCaster, -0.014 * S],
    [L.rCaster, 0.014 * S], [L.rCaster * 0.75, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.baseW * 0.5 - 0.18 * S);
    const cz = L.baseCenterZ - L.baseD * 0.5 - 0.028 * S;
    const caster = makeMesh(`hoop_caster_${tag}`, casterGeo, matRubber);
    caster.rotation.z = Math.PI / 2;
    caster.position.set(cx, L.rCaster, cz);
    const fork = makeMesh(`hoop_caster_fork_${tag}`, forkGeo, matMetal);
    fork.position.set(cx, L.rCaster + 0.036 * S, cz + 0.024 * S);
    animGroup.add(caster, fork);
  }
  casterGeo.dispose();
  forkGeo.dispose();

  const rearHatchGeo = makeRecessedPanel(L.baseW * 0.56, L.baseH * 0.56, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('hoop_rear_hatch', rearHatchGeo, matMetal));
  rearHatch.position.set(0, L.footH + L.baseH * 0.52, L.baseCenterZ - L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const frontPadGeo = makeRoundedBox(L.baseW + 0.05 * S, L.baseH + 0.04 * S, 0.11 * S, 0.034 * S, 2, 2.25);
  const frontPad = markNamedPart(makeMesh('hoop_base_front_pad', frontPadGeo, matPad));
  frontPad.position.set(0, L.footH + L.baseH * 0.52, L.baseCenterZ + L.baseD * 0.5 + 0.036 * S);
  animGroup.add(frontPad);
  frontPadGeo.dispose();

  mountSurfaceDecal('hoop_brand_plaque', frontPad, matBrandDecal, [0.58 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Angled Steel Mast, Hydraulic Lift Cylinder, Safety Padding & Rear Adjust Lever
  const mastBasePt = [0, L.baseTopY - 0.03 * S, L.mastBaseZ];
  const kneePt = [0, L.kneeY, L.kneeZ];
  const boomEndPt = [0, L.boardY - 0.04 * S, L.boardZ - 0.045 * S];

  const mastCol = markNamedPart(makeStrutBetween('hoop_main_mast', mastBasePt, kneePt, [0.068 * S, 0.058 * S], matFrame, {
    parent: animGroup, embed: 0.03 * S, radialSeg: 8
  }));
  const boomArm = markNamedPart(makeStrutBetween('hoop_boom_arm', kneePt, boomEndPt, [0.058 * S, 0.052 * S], matFrame, {
    parent: animGroup, embed: 0.035 * S, radialSeg: 8
  }));

  const kneeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.022 * S, 2, 2.6));
  const kneeHub = markNamedPart(makeMesh('hoop_boom_knee', kneeHubGeo, matFrame));
  kneeHub.position.set(kneePt[0], kneePt[1], kneePt[2]);
  animGroup.add(kneeHub);
  kneeHubGeo.dispose();

  const mastMidY = L.baseTopY + (L.kneeY - L.baseTopY) * 0.42;
  const mastMidZ = L.mastBaseZ + (L.kneeZ - L.mastBaseZ) * 0.42;
  const mastPadGeo = makeRoundedBox(0.22 * S, (L.kneeY - L.baseTopY) * 0.62, 0.16 * S, 0.036 * S, 2, 2.25);
  const mastPad = markNamedPart(makeMesh('hoop_mast_pad', mastPadGeo, matPad));
  mastPad.position.set(0, mastMidY, mastMidZ + 0.06 * S);
  mastPad.rotation.x = Math.atan2(L.kneeZ - L.mastBaseZ, L.kneeY - L.baseTopY);
  animGroup.add(mastPad);
  mastPadGeo.dispose();

  const hydBasePt = [0, L.baseTopY - 0.01 * S, L.mastBaseZ - 0.42 * S];
  const hydTopPt = [0, L.baseTopY + (L.kneeY - L.baseTopY) * 0.56, L.mastBaseZ + (L.kneeZ - L.mastBaseZ) * 0.56 - 0.04 * S];
  const hydMidPt = [
    (hydBasePt[0] + hydTopPt[0]) * 0.5,
    (hydBasePt[1] + hydTopPt[1]) * 0.5,
    (hydBasePt[2] + hydTopPt[2]) * 0.5
  ];
  makeStrutBetween('hoop_hydraulic_barrel', hydBasePt, hydMidPt, 0.038 * S, matFrame, { parent: animGroup, embed: 0.025 * S, radialSeg: 10 });
  makeStrutBetween('hoop_hydraulic_rod', hydMidPt, hydTopPt, 0.020 * S, matMetal, { parent: animGroup, embed: 0.03 * S, radialSeg: 10 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hoop_mast_brace_${tag}`,
      [sx * 0.24 * S, L.baseTopY - 0.02 * S, L.mastBaseZ - 0.18 * S],
      [sx * 0.07 * S, L.baseTopY + (L.kneeY - L.baseTopY) * 0.68, L.mastBaseZ + (L.kneeZ - L.mastBaseZ) * 0.68],
      0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );
  }

  // Rear height-adjust crank lever (hinge_mechanism baseline joint)
  const leverAnchorY = L.baseTopY + 0.58 * S;
  const leverAnchorZ = L.mastBaseZ - 0.26 * S;
  const crankBox = makeMesh('hoop_crank_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.10 * S, 0.014 * S, 2, 2.5)), matFrame);
  crankBox.position.set(0, leverAnchorY, leverAnchorZ + 0.04 * S);
  animGroup.add(crankBox);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, leverAnchorY, leverAnchorZ - 0.01 * S], {
    role: 'height_adjust_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.28, 0, 0] });
  makeStrutBetween('hoop_lever_arm', [0, 0, 0], [0, -0.22 * S, -0.10 * S], 0.014 * S, matMetal, { parent: leverOff, embed: 0.015 * S, radialSeg: 8 });
  const leverGripGeo = makeLatheProfile([
    [0, -0.045 * S], [0.020 * S, -0.045 * S], [0.024 * S, 0], [0.020 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  const leverGrip = makeMesh('hoop_lever_grip', leverGripGeo, matRim);
  leverGrip.rotation.z = Math.PI / 2;
  leverGrip.position.set(0, -0.22 * S, -0.10 * S);
  leverOff.add(leverGrip);
  leverGripGeo.dispose();

  // 3. Backboard Rear H-Frame, Braces, Tempered Glass, Aluminum Frame & Safety Padding
  const hFrameZ = L.boardZ - 0.038 * S;
  const hBar = markNamedPart(makeMesh('hoop_rear_hbar', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.068 * S, 0.044 * S, 0.010 * S, 2, 2.5)), matFrame));
  hBar.position.set(0, L.boardY - 0.04 * S, hFrameZ);
  animGroup.add(hBar);

  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boardH * 0.78, 0.040 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const vRail = makeMesh(`hoop_rear_vrail_${tag}`, vRailGeo, matFrame);
    vRail.position.set(sx * 0.42 * S, L.boardY, hFrameZ);
    animGroup.add(vRail);

    makeStrutBetween(
      `hoop_boom_strut_up_${tag}`,
      [sx * 0.07 * S, L.kneeY + 0.04 * S, L.kneeZ + 0.03 * S],
      [sx * 0.42 * S, L.boardY + 0.28 * S, hFrameZ],
      0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `hoop_boom_strut_low_${tag}`,
      [sx * 0.07 * S, L.kneeY - 0.05 * S, L.kneeZ + 0.03 * S],
      [sx * 0.42 * S, L.boardY - 0.28 * S, hFrameZ],
      0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );
  }
  vRailGeo.dispose();

  const glassGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.004 * S, 1, 2.8);
  const glassMesh = markNamedPart(makeMesh('hoop_backboard_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardY, L.boardZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('hoop_backboard_markings', glassMesh, matBoardMarkings, [L.boardW * 0.94, L.boardH * 0.92], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const frameTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + L.frameW * 2, L.frameW, L.frameD, 0.008 * S, 2, 2.6));
  const frameTop = markNamedPart(makeMesh('hoop_frame_top', frameTopBotGeo, matMetal));
  frameTop.position.set(0, L.boardY + L.boardH * 0.5 + L.frameW * 0.5 - 0.004 * S, L.boardZ);
  const frameBot = makeMesh('hoop_frame_bot', frameTopBotGeo, matMetal);
  frameBot.position.set(0, L.boardY - L.boardH * 0.5 - L.frameW * 0.5 + 0.004 * S, L.boardZ);
  animGroup.add(frameTop, frameBot);
  frameTopBotGeo.dispose();

  const frameSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.boardH - 0.008 * S, L.frameD, 0.008 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const fSide = makeMesh(`hoop_frame_${sx > 0 ? 'l' : 'r'}`, frameSideGeo, matMetal);
    fSide.position.set(sx * (L.boardW * 0.5 + L.frameW * 0.5 - 0.004 * S), L.boardY, L.boardZ);
    animGroup.add(fSide);
  }
  frameSideGeo.dispose();

  // Localized LED horn strip along top inner backboard frame (<= 10% emissive accent)
  const ledStripGeo = makeRoundedBox(L.boardW * 0.92, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('hoop_led_horn_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.boardY + L.boardH * 0.5 - 0.006 * S, L.boardZ + L.frameD * 0.5 + 0.002 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // U-shaped bottom & lower-corner vinyl safety padding
  const botPadGeo = makeRoundedBox(L.boardW + L.frameW * 2 + 0.036 * S, 0.068 * S, 0.072 * S, 0.022 * S, 2, 2.25);
  const botPad = markNamedPart(makeMesh('hoop_board_pad_bot', botPadGeo, matPad));
  botPad.position.set(0, L.boardY - L.boardH * 0.5 - L.frameW * 0.5 - 0.008 * S, L.boardZ);
  animGroup.add(botPad);
  botPadGeo.dispose();

  const sidePadGeo = makeRoundedBox(0.066 * S, 0.24 * S, 0.072 * S, 0.020 * S, 2, 2.25);
  for (const sx of [-1, 1]) {
    const sPad = makeMesh(`hoop_board_pad_${sx > 0 ? 'l' : 'r'}`, sidePadGeo, matPad);
    sPad.position.set(sx * (L.boardW * 0.5 + L.frameW * 0.5 + 0.006 * S), L.boardY - L.boardH * 0.5 + 0.08 * S, L.boardZ);
    animGroup.add(sPad);
  }
  sidePadGeo.dispose();

  // 4. Breakaway Spring Rim (rim_pivot) & Woven Nylon Net
  const rimMountPlate = markNamedPart(makeMesh('hoop_rim_mount_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matRim));
  rimMountPlate.position.set(0, L.rimY - 0.038 * S, L.boardZ + L.boardD * 0.5 + 0.008 * S);
  animGroup.add(rimMountPlate);

  const springBox = makeMesh('hoop_rim_spring_box', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.088 * S, 0.084 * S, 0.012 * S, 2, 2.6)), matRim);
  springBox.position.set(0, L.rimY - 0.038 * S, L.boardZ + L.boardD * 0.5 + 0.052 * S);
  animGroup.add(springBox);

  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.boardZ + 0.095 * S], {
    role: 'breakaway_rim_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: rimFlex
  }));
  const rimFlexOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.42, 0, 0] });

  const rimCenterZ = L.rRim + 0.048 * S;
  const rimRingGeo = new THREE.TorusGeometry(L.rRim, 0.013 * S, 10, 28);
  const rimRing = markNamedPart(makeMesh('hoop_rim_ring', rimRingGeo, matRim));
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.set(0, 0, rimCenterZ);
  rimFlexOffset.add(rimRing);
  rimRingGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hoop_rim_neck_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.044 * S, -0.026 * S, -0.015 * S],
      [sx * 0.072 * S, -0.002 * S, 0.068 * S],
      0.011 * S, matRim, { parent: rimFlexOffset, embed: 0.012 * S, radialSeg: 8 }
    );
  }

  // Woven 12-strand diamond-mesh nylon net anchored cleanly to rim perimeter
  const netStrands = 12;
  const netH = 0.42 * S;
  const rNetTop = L.rRim - 0.006 * S;
  const rNetMid = L.rRim * 0.72;
  const rNetBot = L.rRim * 0.56;
  for (let i = 0; i < netStrands; i++) {
    const a0 = (i / netStrands) * Math.PI * 2;
    const aMid = ((i + 0.5) / netStrands) * Math.PI * 2;
    const a1 = ((i + 1.0) / netStrands) * Math.PI * 2;
    const pts = [
      [Math.cos(a0) * rNetTop, -0.008 * S, rimCenterZ + Math.sin(a0) * rNetTop],
      [Math.cos(aMid) * rNetMid, -netH * 0.48, rimCenterZ + Math.sin(aMid) * rNetMid],
      [Math.cos(a0) * rNetBot, -netH, rimCenterZ + Math.sin(a0) * rNetBot],
      [Math.cos(aMid) * rNetMid, -netH * 0.48, rimCenterZ + Math.sin(aMid) * rNetMid],
      [Math.cos(a1) * rNetTop, -0.008 * S, rimCenterZ + Math.sin(a1) * rNetTop]
    ];
    const cordGeo = makeTaperedTube(pts, 0.0055 * S, 10, 5, { profile: 'round' });
    const cord = makeMesh(`hoop_net_strand_${i + 1}`, cordGeo, matNet, false);
    rimFlexOffset.add(cord);
    cordGeo.dispose();
  }

  // 5. Optional Pro LED Shot Clock Assembly
  if (hasShotClock) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `hoop_clock_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.16 * S, L.boardY + L.boardH * 0.5 + L.frameW * 0.5, L.boardZ],
        [sx * 0.16 * S, L.clockY - L.clockH * 0.5 + 0.015 * S, L.boardZ],
        0.018 * S, matMetal, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
      );
    }

    const clockBodyGeo = makeRecessedPanel(L.clockW, L.clockH, L.clockD, 0.032 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
    const clockBody = markNamedPart(makeMesh('hoop_shot_clock', clockBodyGeo, matFrame));
    clockBody.position.set(0, L.clockY, L.boardZ);
    animGroup.add(clockBody);
    clockBodyGeo.dispose();

    mountSurfaceDecal('hoop_shot_clock_screen', clockBody, matClockDecal, [L.clockW - 0.072 * S, L.clockH - 0.072 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.022 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const clockRearPlate = makeMesh('hoop_clock_rear_vent', makeRecessedPanel(L.clockW * 0.72, L.clockH * 0.58, 0.018 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }), matRubber);
    clockRearPlate.position.set(0, L.clockY, L.boardZ - L.clockD * 0.5 - 0.004 * S);
    animGroup.add(clockRearPlate);

    const buzzerCap = makeMesh('hoop_clock_buzzer_led', makeRoundedBox(L.clockW * 0.36, 0.028 * S, 0.044 * S, 0.010 * S, 2, 2.4), matGlow, false);
    buzzerCap.position.set(0, L.clockY + L.clockH * 0.5 + 0.012 * S, L.boardZ);
    animGroup.add(buzzerCap);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('slot_1', rimFlexOffset, [0, 0, rimCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.baseTopY + 0.02 * S, L.baseCenterZ - 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasShotClock ? (L.clockY + L.clockH * 0.5 + 0.026 * S) : (L.boardY + L.boardH * 0.5 + L.frameW), L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.footH + L.baseH * 0.5, L.baseCenterZ],
    halfExtents: [L.baseW * 0.52, (L.baseH + L.footH) * 0.5, L.baseD * 0.54],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_mast',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.baseTopY + L.kneeY) * 0.5, (L.mastBaseZ + L.kneeZ) * 0.5],
    halfExtents: [0.16 * S, (L.kneeY - L.baseTopY) * 0.5, 0.28 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardY, L.boardZ + 0.14 * S],
    halfExtents: [L.boardW * 0.54, L.boardH * 0.58, 0.28 * S],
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