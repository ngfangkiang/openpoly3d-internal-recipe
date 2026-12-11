// Asset: checkpoint_flag_pole | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lever_pivot, flag_hoist_pivot, core_pivot, flag_1..3_bone)
// Vinyl Chibi Stylized Checkpoint Flag Pole with Hoist Carriage, Trigger Console, Winch & Rotating Energy Finial

export const meta = {
  id: 'checkpoint_flag_pole',
  name: 'Checkpoint Flag Pole',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'checkpoint_trigger', 'hoistable_flag', 'customizable_colorway'],
  sceneTags: ['checkpoint', 'flag', 'pole', 'trigger', 'gameplay', 'arcade', 'savepoint'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front plinth deck pad for status pickups or glowing checkpoint runes',
    slot_2: 'Moving flag hoist carriage anchor for celebration trail or sparkle VFX',
    top_stack: 'Top finial apex for status icons, beacon flares, or floating markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_red',
      options: ['arcade_red', 'cyber_cyan', 'royal_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    hasSideBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerProgress: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Red Checkpoint',
      values: { colorway: 'arcade_red', accentColor: '', poleHeight: 2.8, hasSideBeacon: true, triggerProgress: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unclaimed Post',
      values: { colorway: 'royal_gold', accentColor: '', poleHeight: 2.2, hasSideBeacon: false, triggerProgress: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Victory Mast',
      values: { colorway: 'royal_gold', accentColor: '#FFCA3A', poleHeight: 3.6, hasSideBeacon: true, triggerProgress: 1.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Cyber Night Beacon',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', poleHeight: 3.0, hasSideBeacon: true, triggerProgress: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Pole',
      values: { colorway: 'arcade_red', accentColor: '#3FB950', poleHeight: 3.2, hasSideBeacon: false, triggerProgress: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'pressure_plate_switch',
    'speed_boost_pad',
    'finish_line_arch',
    'collectible_star_token'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_red', 'cyber_cyan', 'royal_gold'], 'arcade_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.2, 3.6, 2.8);
  const hasSideBeacon = options.hasSideBeacon !== undefined ? Boolean(options.hasSideBeacon) : true;
  const triggerProgress = clamp(options.triggerProgress, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSideBeacon, triggerProgress, nightMode, scale: scaleVal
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
    arcade_red: { stone: '#6E7682', pole: '#EEF3F8', trim: '#3A424E', brass: '#D4A24C', flag: '#D63B4B', glow: '#3FB950' },
    cyber_cyan: { stone: '#4A5260', pole: '#C4D0DC', trim: '#29303B', brass: '#9FB4C8', flag: '#2F6FD6', glow: '#00E5FF' },
    royal_gold: { stone: '#7C7870', pole: '#FFF6E5', trim: '#463C34', brass: '#E2B24C', flag: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = poleHeight * S;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.14 * S;
  const plinthTotalH = plinthBotH + plinthTopH;
  const rPlinthBot = 0.44 * S;
  const rPlinthTop = 0.32 * S;
  const rPoleBot = 0.082 * S;
  const rPoleTop = 0.056 * S;
  const mastTopY = totalH - 0.34 * S;
  const hoistMinY = plinthTotalH + 0.56 * S;
  const hoistMaxY = mastTopY - 0.20 * S;
  const hoistTravel = Math.max(0.45 * S, hoistMaxY - hoistMinY);
  const flagW = 0.78 * S;
  const flagH = 0.44 * S;
  const rCollar = 0.105 * S;
  const beaconCenterY = mastTopY + 0.17 * S;
  const rBeacon = 0.085 * S;
  const sideBeaconY = plinthTotalH + (mastTopY - plinthTotalH) * 0.52;
  const L = strictLayout({
    S, totalH, plinthBotH, plinthTopH, plinthTotalH,
    rPlinthBot, rPlinthTop, rPoleBot, rPoleTop,
    mastTopY, hoistMinY, hoistMaxY, hoistTravel,
    flagW, flagH, rCollar, beaconCenterY, rBeacon, sideBeaconY,
    hasSideBeacon, triggerProgress
  });

  const dayEmissiveInt = 0.24 + triggerProgress * 0.56;
  const nightEmissiveInt = 1.15 + triggerProgress * 0.55;

  const matStone = makeMat('mat_cp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPole = makeMat('mat_cp_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32
  });
  const matTrim = makeMat('mat_cp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFlag = makeMat('mat_cp_flag', 'cloth_accent', {
    color: pal.flag, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_cp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? nightEmissiveInt : dayEmissiveInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayEmissiveInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightEmissiveInt,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_cp_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const prog = clamp(applied.triggerProgress, 0.0, 1.0, 0.85);
    if (matByName.mat_cp_stone) matByName.mat_cp_stone.color.set(p.stone);
    if (matByName.mat_cp_pole) matByName.mat_cp_pole.color.set(p.pole);
    if (matByName.mat_cp_trim) matByName.mat_cp_trim.color.set(p.trim);
    if (matByName.mat_cp_brass) matByName.mat_cp_brass.color.set(p.brass);
    if (matByName.mat_cp_flag) matByName.mat_cp_flag.color.set(p.flag);
    if (matByName.mat_cp_glow) {
      matByName.mat_cp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cp_glow, gHex, 0.24 + prog * 0.56);
      setNightEmissive(matByName.mat_cp_glow, gHex, 1.15 + prog * 0.55);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Primary Plinth Base (Stepped Octagonal Pedestal)
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.018 * S, { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2 }
  ));
  const plinthBotMesh = markNamedPart(makeMesh('plinth_base_lower', plinthBotGeo, matStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH, 0.014 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthTopMesh = markNamedPart(makeMesh('plinth_base_upper', plinthTopGeo, matTrim));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  // Base brass trim ring + 4 radial anchor buttresses + 8 domed rivets
  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot + 0.068 * S, 0],
    [L.rPoleBot + 0.068 * S, 0.045 * S],
    [L.rPoleBot + 0.042 * S, 0.095 * S],
    [L.rPoleBot + 0.022 * S, 0.135 * S],
    [0, 0.135 * S]
  ], 16);
  const baseRing = markNamedPart(makeMesh('pole_base_ferrule', baseRingGeo, matBrass));
  baseRing.position.set(0, L.plinthTotalH - 0.018 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.18 * S, 0], [0.16 * S, 0.055 * S], [0.04 * S, 0.20 * S], [0, 0.22 * S]],
    0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matTrim);
    buttress.position.set(Math.cos(ang) * (L.rPoleBot + 0.025 * S), L.plinthTotalH - 0.025 * S, Math.sin(ang) * (L.rPoleBot + 0.025 * S));
    buttress.rotation.y = -ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const rRivet = 0.018 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rPlinthBot - 0.065 * S), L.plinthBotH + 0.004 * S, Math.sin(ang) * (L.rPlinthBot - 0.065 * S));
    rivet.scale.set(1, 0.62, 1);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 2. Front Interactive Trigger Console + Recessed Status Screen + Articulated Lever
  const consoleW = 0.28 * S;
  const consoleH = 0.22 * S;
  const consoleD = 0.14 * S;
  const consoleY = L.plinthTotalH + 0.12 * S;
  const consoleZ = L.rPoleBot + 0.11 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.026 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('trigger_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, consoleY, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const consoleBracket = makeStrutBetween(
    'console_mount_strut',
    [0, consoleY - 0.02 * S, 0],
    [0, consoleY - 0.02 * S, consoleZ],
    0.036 * S, matTrim, { embed: 0.02 * S, parent: animGroup }
  );
  void consoleBracket;

  const matScreenDecal = makeCanvasDecal('mat_cp_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const sq = 20;
    for (let x = 22; x < w - 22; x += sq) {
      ctx2d.fillStyle = ((x / sq) % 2 === 0) ? '#EEF3F8' : '#1E2733';
      ctx2d.fillRect(x, 22, sq - 2, 18);
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CP-01', w * 0.5, h * 0.52, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CHECKPOINT', w * 0.5, h * 0.78, w - 48);
  }, {
    width: 256, height: 192, roughness: 0.18, metalness: 0.1,
    transparent: false,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('console_status_screen', consoleMesh, matScreenDecal, [consoleW - 0.068 * S, consoleH - 0.068 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Status LED strip on top of console
  const ledStripGeo = makeRoundedBox(consoleW * 0.68, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('console_status_led', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, consoleY + consoleH * 0.5 + 0.008 * S, consoleZ + 0.012 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Articulated Activation Lever (Mandatory hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-consoleW * 0.5 - 0.012 * S, consoleY, consoleZ], {
    role: 'activation_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: triggerProgress
  }));
  const leverAng = (0.5 - triggerProgress) * 1.35;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverAng, 0, 0] });

  const leverBossGeo = makeLatheProfile([
    [0, -0.022 * S], [0.034 * S, -0.022 * S], [0.038 * S, 0.012 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const leverBoss = makeMesh('lever_boss', leverBossGeo, matBrass);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverBoss);
  leverBossGeo.dispose();

  const leverArmGeo = makeTaperedTube(
    [[-0.018 * S, 0, 0], [-0.042 * S, 0.08 * S, 0.02 * S], [-0.048 * S, 0.19 * S, 0.05 * S]],
    [0.015 * S, 0.013 * S, 0.011 * S], 10, 8
  );
  const leverArm = makeMesh('lever_arm', leverArmGeo, matPole);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', new THREE.SphereGeometry(0.036 * S, 12, 10), matFlag));
  leverKnob.position.set(-0.048 * S, 0.205 * S, 0.055 * S);
  leverOffset.add(leverKnob);

  // 3. Rear Mechanical Pulley Winch (Back-3/4 Polish)
  const winchZ = -(L.rPoleBot + 0.085 * S);
  const winchY = L.plinthTotalH + 0.14 * S;
  const winchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.12 * S, 0.014 * S, 1, 2.5));
  const winchBox = markNamedPart(makeMesh('rear_winch_housing', winchBoxGeo, matTrim));
  winchBox.position.set(0, winchY, winchZ);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const winchDrumGeo = makeLatheProfile([
    [0, -0.052 * S], [0.046 * S, -0.052 * S], [0.046 * S, -0.038 * S],
    [0.030 * S, -0.032 * S], [0.030 * S, 0.032 * S],
    [0.046 * S, 0.038 * S], [0.046 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const winchDrum = makeMesh('rear_winch_drum', winchDrumGeo, matBrass);
  winchDrum.rotation.z = Math.PI * 0.5;
  winchDrum.position.set(0, winchY + 0.015 * S, winchZ - 0.042 * S);
  animGroup.add(winchDrum);
  winchDrumGeo.dispose();

  // 4. Primary Tapered Hero Mast
  const mastSpan = L.mastTopY - L.plinthTotalH;
  const mastProfile = [
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot * 0.96, mastSpan * 0.22],
    [L.rPoleBot * 0.88, mastSpan * 0.24],
    [L.rPoleBot * 0.92, mastSpan * 0.26],
    [L.rPoleTop * 1.16, mastSpan * 0.62],
    [L.rPoleTop * 1.08, mastSpan * 0.64],
    [L.rPoleTop * 1.12, mastSpan * 0.66],
    [L.rPoleTop, mastSpan],
    [0, mastSpan]
  ];
  const mastGeo = makeLatheProfile(mastProfile, 16);
  const mastMesh = markNamedPart(makeMesh('pole_mast', mastGeo, matPole));
  mastMesh.position.set(0, L.plinthTotalH - 0.02 * S, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Decorative Pole Stripe Collars
  const stripeGeo = makeLatheProfile([
    [0, 0], [L.rPoleBot * 1.04, 0], [L.rPoleBot * 1.04, 0.042 * S], [0, 0.042 * S]
  ], 14);
  for (const [idx, frac] of [[1, 0.23], [2, 0.63]]) {
    const collar = makeMesh(`pole_accent_collar_${idx}`, stripeGeo, matBrass);
    const scaleR = 1.0 - frac * 0.26;
    collar.scale.set(scaleR, 1, scaleR);
    collar.position.set(0, L.plinthTotalH + mastSpan * frac - 0.02 * S, 0);
    animGroup.add(collar);
  }
  stripeGeo.dispose();

  // Top rear pulley sheave + continuous hoist cable
  const pulleyBracket = makeStrutBetween(
    'top_pulley_bracket',
    [0, L.mastTopY - 0.08 * S, 0],
    [0, L.mastTopY - 0.08 * S, -(L.rPoleTop + 0.085 * S)],
    0.022 * S, matTrim, { embed: 0.015 * S, parent: animGroup }
  );
  void pulleyBracket;

  const topPulley = makeMesh('top_pulley_wheel', new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 12), matBrass);
  topPulley.rotation.y = Math.PI * 0.5;
  topPulley.position.set(0, L.mastTopY - 0.08 * S, -(L.rPoleTop + 0.085 * S));
  animGroup.add(topPulley);

  const hoistCable = makeStrutBetween(
    'hoist_halyard_cable',
    [0, winchY + 0.02 * S, winchZ - 0.04 * S],
    [0, L.mastTopY - 0.08 * S, -(L.rPoleTop + 0.085 * S)],
    0.008 * S, matTrim, { embed: 0.01 * S, parent: animGroup }
  );
  void hoistCable;

  // 5. Sliding Flag Hoist Carriage (prismatic_slide) + Skinned Waving Flag
  const flagHoistPivot = markNamedPart(mountPivotAtLocal('flag_hoist_pivot', animGroup, [0, L.hoistMinY, 0], {
    role: 'flag_hoist',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.hoistTravel] },
    defaultOpenRatio: triggerProgress
  }));
  const flagHoistOffset = makeOffsetGroup(flagHoistPivot, 'flag_hoist_offset', {
    pos: [0, triggerProgress * L.hoistTravel, 0]
  });

  const carriageGeo = makeLatheProfile([
    [0, -0.075 * S],
    [L.rCollar, -0.075 * S],
    [L.rCollar * 1.12, -0.045 * S],
    [L.rCollar * 1.12, 0.045 * S],
    [L.rCollar, 0.075 * S],
    [0, 0.075 * S]
  ], 16);
  const carriageMesh = markNamedPart(makeMesh('flag_hoist_collar', carriageGeo, matTrim));
  flagHoistOffset.add(carriageMesh);
  carriageGeo.dispose();

  const lowerRingGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rCollar * 0.94, -0.028 * S], [L.rCollar * 0.94, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const lowerRing = makeMesh('flag_hoist_lower_ring', lowerRingGeo, matBrass);
  lowerRing.position.set(0, -L.flagH + 0.04 * S, 0);
  flagHoistOffset.add(lowerRing);
  lowerRingGeo.dispose();

  // Horizontal Flag Crossbar Boom (+X)
  const boomGeo = makeTaperedTube(
    [[0, 0.032 * S, 0], [L.flagW * 0.52, 0.038 * S, 0], [L.flagW + L.rCollar + 0.05 * S, 0.032 * S, 0]],
    [0.024 * S, 0.020 * S, 0.016 * S], 10, 8
  );
  const boomMesh = markNamedPart(makeMesh('flag_crossbar_boom', boomGeo, matBrass));
  flagHoistOffset.add(boomMesh);
  boomGeo.dispose();

  const boomTip = makeMesh('flag_boom_finial', new THREE.SphereGeometry(0.032 * S, 10, 8), matBrass);
  boomTip.position.set(L.flagW + L.rCollar + 0.06 * S, 0.032 * S, 0);
  flagHoistOffset.add(boomTip);

  // 3 Brass Hoist Grommet Rings bridging boom/pole to flag
  const grommetGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 10);
  for (let i = 0; i < 3; i++) {
    const gx = L.rCollar + 0.14 * S + i * (L.flagW * 0.34);
    const grommet = makeMesh(`flag_grommet_${i + 1}`, grommetGeo, matBrass);
    grommet.position.set(gx, 0.012 * S, 0);
    flagHoistOffset.add(grommet);
  }
  grommetGeo.dispose();

  // Skinned Waving Flag Sheet (3-bone cloth chain along +X)
  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.015 * S, {
    segX: 12, segY: 5,
    topWidthRatio: 1.0, bottomWidthRatio: 1.0,
    curveZ: 0.045 * S, pleatAmp: 0.024 * S, pleatCount: 2,
    centered: true
  });
  flagGeo.translate(L.flagW * 0.5 + L.rCollar * 0.82, -L.flagH * 0.5 + 0.015 * S, 0);
  const flagRig = bindAutoSkinByAxis('checkpoint_flag_banner', flagGeo, matFlag, {
    boneCount: 3,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagHoistOffset,
    shadow: true
  });
  flagGeo.dispose();
  if (flagRig && flagRig.mesh) {
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);
    for (const bone of flagRig.bones) {
      registerJoint(bone, {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-35, 35], z: [-18, 18] }
      });
    }
  }

  // 6. Optional Side Telemetry Beacon & Checkpoint Badge (-X counterweight silhouette)
  if (L.hasSideBeacon) {
    const clampGeo = makeLatheProfile([
      [0, -0.055 * S], [L.rPoleBot * 1.12, -0.055 * S], [L.rPoleBot * 1.12, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const sideClamp = markNamedPart(makeMesh('side_beacon_clamp', clampGeo, matTrim));
    sideClamp.position.set(0, L.sideBeaconY, 0);
    animGroup.add(sideClamp);
    clampGeo.dispose();

    const podX = -(L.rPoleBot + 0.24 * S);
    makeStrutBetween(
      'side_beacon_arm_upper',
      [0, L.sideBeaconY + 0.025 * S, 0],
      [podX + 0.05 * S, L.sideBeaconY + 0.055 * S, 0],
      0.018 * S, matTrim, { embed: 0.015 * S, parent: animGroup }
    );
    makeStrutBetween(
      'side_beacon_arm_lower',
      [0, L.sideBeaconY - 0.025 * S, 0],
      [podX + 0.05 * S, L.sideBeaconY - 0.055 * S, 0],
      0.018 * S, matTrim, { embed: 0.015 * S, parent: animGroup }
    );

    const podW = 0.24 * S;
    const podH = 0.22 * S;
    const podD = 0.14 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.018 * S, 2, 2.4));
    const podMesh = markNamedPart(makeMesh('side_beacon_housing', podGeo, matPole));
    podMesh.position.set(podX, L.sideBeaconY, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podCapGeo = makeRoundedBox(podW * 0.72, 0.036 * S, podD * 0.72, 0.010 * S, 1, 2.4);
    const podCap = makeMesh('side_beacon_lamp', podCapGeo, matGlow, false);
    podCap.position.set(podX, L.sideBeaconY + podH * 0.5 + 0.012 * S, 0);
    animGroup.add(podCap);
    podCapGeo.dispose();

    // Whip antenna on outer edge of side beacon
    makeStrutBetween(
      'side_beacon_antenna',
      [podX - podW * 0.34, L.sideBeaconY + podH * 0.42, 0],
      [podX - podW * 0.46, L.sideBeaconY + podH * 0.5 + 0.22 * S, 0],
      [0.010 * S, 0.005 * S], matBrass, { embed: 0.015 * S, parent: animGroup }
    );

    const matBadgeDecal = makeCanvasDecal('mat_cp_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#232B35';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, 34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SAVE', w * 0.5, h * 0.78, w - 40);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.2 });

    mountSurfaceDecal('side_beacon_badge_front', podMesh, matBadgeDecal, [podW * 0.76, podH * 0.76], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('side_beacon_badge_back', podMesh, matBadgeDecal, [podW * 0.76, podH * 0.76], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 7. Top Finial Crown Cage & Rotating Energy Beacon (core_pivot)
  const finialBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop + 0.048 * S, 0],
    [L.rPoleTop + 0.056 * S, 0.032 * S],
    [L.rPoleTop + 0.036 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 16);
  const finialBase = markNamedPart(makeMesh('finial_crown_base', finialBaseGeo, matBrass));
  finialBase.position.set(0, L.mastTopY - 0.015 * S, 0);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const finialCapGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.044 * S, 0.036 * S],
    [0.014 * S, 0.11 * S],
    [0, 0.135 * S]
  ], 14);
  const finialCap = markNamedPart(makeMesh('finial_spire_cap', finialCapGeo, matBrass));
  finialCap.position.set(0, L.beaconCenterY + L.rBeacon + 0.035 * S, 0);
  animGroup.add(finialCap);
  finialCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribGeo = makeTaperedTube([
      [ca * (L.rPoleTop + 0.032 * S), L.mastTopY + 0.03 * S, sa * (L.rPoleTop + 0.032 * S)],
      [ca * (L.rBeacon + 0.058 * S), L.beaconCenterY, sa * (L.rBeacon + 0.058 * S)],
      [ca * (0.042 * S), L.beaconCenterY + L.rBeacon + 0.045 * S, sa * (0.042 * S)]
    ], [0.012 * S, 0.011 * S, 0.010 * S], 10, 6);
    const rib = makeMesh(`finial_cage_rib_${i + 1}`, ribGeo, matBrass);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const glassDome = makeMesh('finial_glass_globe', new THREE.SphereGeometry(L.rBeacon + 0.036 * S, 14, 10), matGlass, false);
  glassDome.position.set(0, L.beaconCenterY, 0);
  animGroup.add(glassDome);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.1 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
  const coreMesh = markNamedPart(makeMesh('beacon_energy_crystal', coreGeo, matGlow, false));
  coreMesh.scale.set(0.85, 1.18, 0.85);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('slot_1', animGroup, [0, L.plinthBotH + 0.01 * S, L.rPlinthBot - 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', flagHoistOffset, [L.flagW * 0.5 + L.rCollar, 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.beaconCenterY + L.rBeacon + 0.17 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, finialCap], {
    name: 'col_pole_mast',
    type: 'capsule',
    axis: 'y',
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