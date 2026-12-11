// Asset: mechanical_typewriter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mechanical_typewriter',
  name: 'Mechanical Typewriter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'typewriter', 'vintage', 'desk', 'office', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ribbon spool bay for spare ink spools or miniature props',
    top_stack: 'Top center of closed ribbon cover lid for small desk accessories',
    slot_1: 'Carriage platen paper feed slot for custom documents or notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'classic_obsidian', 'crimson_press']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.56,
      step: 0.02
    },
    hasPaperSheet: {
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
      label: 'Mint Enamel Desk Hero',
      values: { colorway: 'mint_enamel', accentColor: '', bodyWidth: 0.46, hasPaperSheet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Portable',
      values: { colorway: 'classic_obsidian', accentColor: '', bodyWidth: 0.38, hasPaperSheet: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Newsroom',
      values: { colorway: 'crimson_press', accentColor: '', bodyWidth: 0.56, hasPaperSheet: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Noir Edition',
      values: { colorway: 'classic_obsidian', accentColor: '#FF9E2C', bodyWidth: 0.48, hasPaperSheet: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Maintenance Bay',
      values: { colorway: 'crimson_press', accentColor: '#00E5FF', bodyWidth: 0.52, hasPaperSheet: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_rotary_phone',
    'banker_desk_lamp',
    'cassette_tape_deck',
    'analog_alarm_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'classic_obsidian', 'crimson_press'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.38, 0.56, 0.46);
  const hasPaperSheet = options.hasPaperSheet !== undefined ? Boolean(options.hasPaperSheet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPaperSheet, openAmount, nightMode, scale: scaleVal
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
    mint_enamel: {
      enamel: '#6DB39F', chassis: '#313840', chrome: '#C4CFD9', brass: '#D4A24C',
      rubber: '#262A30', keycap: '#FFF5E1', paper: '#F6EFE0', ribbon: '#2A2328', indicator: '#FF9E2C'
    },
    classic_obsidian: {
      enamel: '#2F353E', chassis: '#1E2228', chrome: '#B8C4D0', brass: '#D4A24C',
      rubber: '#1A1D22', keycap: '#F5EAD6', paper: '#F3ECD8', ribbon: '#241E22', indicator: '#FF9E2C'
    },
    crimson_press: {
      enamel: '#B83946', chassis: '#2E3138', chrome: '#C8D2DC', brass: '#E0B152',
      rubber: '#25282E', keycap: '#FFF6E8', paper: '#F7F0E2', ribbon: '#281F24', indicator: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const indicatorHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.42 * S;
  const footH = 0.022 * S;
  const baseTrayH = 0.064 * S;
  const deckY = footH + baseTrayH;
  const rearBodyH = 0.132 * S;
  const rearBodyD = 0.215 * S;
  const rearCenterZ = -bodyD * 0.5 + rearBodyD * 0.5 + 0.012 * S;
  const rearTopY = deckY + rearBodyH - 0.008 * S;
  const lidD = 0.155 * S;
  const lidW = bodyW * 0.88;
  const lidH = 0.026 * S;
  const lidHingeY = rearTopY + 0.004 * S;
  const lidHingeZ = rearCenterZ - rearBodyD * 0.26;
  const carriageW = bodyW * 1.16;
  const carriageY = rearTopY + 0.026 * S;
  const carriageZ = rearCenterZ - rearBodyD * 0.56;
  const rPlaten = 0.032 * S;
  const platenRelY = 0.036 * S;
  const rFoot = 0.024 * S;
  const rSpool = 0.044 * S;
  const rKnob = 0.028 * S;
  const rBell = 0.026 * S;
  const rKey = 0.0155 * S;
  const rPilot = 0.010 * S;
  const paperW = bodyW * 0.72;
  const paperH = 0.22 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseTrayH, deckY,
    rearBodyH, rearBodyD, rearCenterZ, rearTopY,
    lidD, lidW, lidH, lidHingeY, lidHingeZ,
    carriageW, carriageY, carriageZ, rPlaten, platenRelY,
    rFoot, rSpool, rKnob, rBell, rKey, rPilot,
    paperW, paperH, hasPaperSheet
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.35);

  const matEnamel = makeMat('mat_tw_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.08,
    clearcoat: 0.32, clearcoatRoughness: 0.24, weathering: 'subtle'
  });
  const matChassis = makeMat('mat_tw_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.80, metalness: 0.10,
    microTexture: true, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_tw_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_tw_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tw_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKeycap = makeMat('mat_tw_keycap', 'cloth_accent', {
    color: pal.keycap, roughness: 0.44, metalness: 0.02
  });
  const matPaper = makeMat('mat_tw_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matRibbon = makeMat('mat_tw_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.84, metalness: 0.02
  });
  const matGlass = makeMat('mat_tw_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matIndicator = makeMat('mat_tw_indicator', 'emissive_core', {
    color: indicatorHex, roughness: 0.14, metalness: 0.12,
    emissive: indicatorHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: indicatorHex, dayEmissiveIntensity: 0.16,
    nightEmissive: indicatorHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const indHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_tw_enamel) matByName.mat_tw_enamel.color.set(p.enamel);
    if (matByName.mat_tw_chassis) matByName.mat_tw_chassis.color.set(p.chassis);
    if (matByName.mat_tw_chrome) matByName.mat_tw_chrome.color.set(p.chrome);
    if (matByName.mat_tw_brass) matByName.mat_tw_brass.color.set(p.brass);
    if (matByName.mat_tw_rubber) matByName.mat_tw_rubber.color.set(p.rubber);
    if (matByName.mat_tw_keycap) matByName.mat_tw_keycap.color.set(p.keycap);
    if (matByName.mat_tw_paper) matByName.mat_tw_paper.color.set(p.paper);
    if (matByName.mat_tw_ribbon) matByName.mat_tw_ribbon.color.set(p.ribbon);
    if (matByName.mat_tw_indicator) {
      matByName.mat_tw_indicator.color.set(indHex);
      setDayEmissive(matByName.mat_tw_indicator, indHex, 0.16);
      setNightEmissive(matByName.mat_tw_indicator, indHex, 1.35);
    }
  });

  // 1. Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55],
    [L.rFoot * 0.80, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.41), 0, sz * (L.bodyD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Base Chassis & Hollow Rear Ribbon Bay
  const baseTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.baseTrayH, L.bodyD, 0.020 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.97
  }));
  const baseTray = markNamedPart(makeMesh('tw_chassis_base', baseTrayGeo, matEnamel));
  baseTray.position.set(0, L.footH + L.baseTrayH * 0.5, 0);
  animGroup.add(baseTray);
  baseTrayGeo.dispose();

  const rearBayGeo = makeRecessedPanel(
    L.bodyW * 0.94, L.rearBodyH, L.rearBodyD,
    0.032 * S, L.rearBodyH * 0.64, 0.014 * S,
    { upAxis: '+y' }
  );
  const rearBay = markNamedPart(makeMesh('tw_rear_housing', rearBayGeo, matEnamel));
  rearBay.position.set(0, L.deckY + L.rearBodyH * 0.5 - 0.008 * S, L.rearCenterZ);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // Sculpted Side Cheeks (sweeping vintage contour from front apron to rear housing)
  const cheekPts = [
    [-L.bodyD * 0.47, 0],
    [L.bodyD * 0.47, 0],
    [L.bodyD * 0.45, 0.036 * S],
    [L.bodyD * 0.10, 0.072 * S],
    [L.rearCenterZ + L.rearBodyD * 0.46, L.rearBodyH - 0.008 * S],
    [-L.bodyD * 0.46, L.rearBodyH - 0.008 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.028 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, L.bodyD * 0.78, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`tw_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matEnamel);
    cheek.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.deckY - 0.012 * S, 0);
    animGroup.add(cheek);

    const trim = makeMesh(`tw_side_trim_${sx > 0 ? 'l' : 'r'}`, trimStripGeo, matChrome);
    trim.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.baseTrayH * 0.62, 0.01 * S);
    animGroup.add(trim);
  }
  cheekGeo.dispose();
  trimStripGeo.dispose();

  // Front Keyboard Well & Wrist Rail
  const keyWellGeo = makeRoundedBox(L.bodyW * 0.86, 0.026 * S, L.bodyD * 0.48, 0.008 * S, 1, 2.6);
  const keyWell = markNamedPart(makeMesh('tw_keyboard_well', keyWellGeo, matChassis));
  keyWell.position.set(0, L.deckY + 0.006 * S, L.bodyD * 0.21);
  keyWell.rotation.x = 0.16;
  animGroup.add(keyWell);
  keyWellGeo.dispose();

  const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, 0.022 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const frontBumper = makeMesh('tw_front_bumper', frontBumperGeo, matChrome);
  frontBumper.position.set(0, L.deckY + 0.004 * S, L.bodyD * 0.47);
  animGroup.add(frontBumper);
  frontBumperGeo.dispose();

  // 3. Staggered Vintage Keys, Shift Keys & Spacebar
  const keyRimGeo = makeLatheProfile([
    [0, 0], [L.rKey * 0.36, 0], [L.rKey * 0.36, 0.016 * S],
    [L.rKey, 0.018 * S], [L.rKey, 0.025 * S], [L.rKey * 0.84, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(10, 8));
  const keyCapGeo = makeLatheProfile([
    [0, 0.024 * S], [L.rKey * 0.82, 0.024 * S], [L.rKey * 0.78, 0.028 * S], [0, 0.0275 * S]
  ], lodSeg(10, 8));

  const rowCounts = [9, 9, 8, 7];
  const keySpanX = L.bodyW * 0.74;
  for (let r = 0; r < rowCounts.length; r++) {
    const cnt = rowCounts[r];
    const rowZ = L.bodyD * 0.075 + r * 0.038 * S;
    const rowY = L.deckY + 0.036 * S - r * 0.0095 * S;
    const stepX = keySpanX / Math.max(cnt - 1, 1);
    const staggerX = (r % 2 === 1 ? 0.008 * S : 0);
    for (let k = 0; k < cnt; k++) {
      const kx = -keySpanX * 0.5 + k * stepX + staggerX;
      if (Math.abs(kx) > L.bodyW * 0.40) continue;
      const rim = makeMesh(`tw_key_rim_${r}_${k}`, keyRimGeo, matChrome, false);
      rim.position.set(kx, rowY, rowZ);
      animGroup.add(rim);

      const cap = makeMesh(`tw_key_cap_${r}_${k}`, keyCapGeo, matKeycap, false);
      cap.position.set(kx, rowY, rowZ);
      animGroup.add(cap);
    }
  }
  keyRimGeo.dispose();
  keyCapGeo.dispose();

  // Shift Keys (Left & Right)
  const shiftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const shiftKey = makeMesh(`tw_shift_${sx > 0 ? 'l' : 'r'}`, shiftGeo, matRubber);
    shiftKey.position.set(sx * (L.bodyW * 0.34), L.deckY + 0.022 * S, L.bodyD * 0.31);
    animGroup.add(shiftKey);
  }
  shiftGeo.dispose();

  // Spacebar + Twin Support Arms
  const spaceW = L.bodyW * 0.46;
  const spaceY = L.deckY + 0.020 * S;
  const spaceZ = L.bodyD * 0.385;
  const spaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(spaceW, 0.015 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const spaceBar = markNamedPart(makeMesh('tw_spacebar', spaceGeo, matRubber));
  spaceBar.position.set(0, spaceY, spaceZ);
  animGroup.add(spaceBar);
  spaceGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tw_space_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * spaceW * 0.32, spaceY - 0.004 * S, spaceZ - 0.004 * S],
      [sx * spaceW * 0.32, L.deckY - 0.004 * S, spaceZ - 0.045 * S],
      0.005 * S, matChrome, { parent: animGroup, embed: 0.006 * S }
    );
  }

  // 4. Interior Ribbon Spools, Ink Ribbon & Typebar Basket
  const spoolY = L.deckY + L.rearBodyH * 0.42;
  const spoolZ = L.rearCenterZ + 0.012 * S;
  const spoolOffsetX = L.bodyW * 0.24;
  const spoolGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.005 * S],
    [L.rSpool * 0.28, 0.006 * S], [L.rSpool * 0.28, 0.026 * S],
    [L.rSpool, 0.027 * S], [L.rSpool, 0.032 * S],
    [L.rSpool * 0.22, 0.033 * S], [L.rSpool * 0.22, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(14, 10));
  const ribbonCoreGeo = makeLatheProfile([
    [0, 0.006 * S], [L.rSpool * 0.78, 0.006 * S], [L.rSpool * 0.78, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    const spool = markNamedPart(makeMesh(`tw_ribbon_spool_${sx > 0 ? 'l' : 'r'}`, spoolGeo, matBrass));
    spool.position.set(sx * spoolOffsetX, spoolY, spoolZ);
    animGroup.add(spool);

    const core = makeMesh(`tw_ribbon_core_${sx > 0 ? 'l' : 'r'}`, ribbonCoreGeo, matRibbon, false);
    core.position.set(sx * spoolOffsetX, spoolY, spoolZ);
    animGroup.add(core);
  }
  spoolGeo.dispose();
  ribbonCoreGeo.dispose();

  const ribbonPath = [
    [-spoolOffsetX, spoolY + 0.016 * S, spoolZ - L.rSpool * 0.55],
    [-spoolOffsetX * 0.42, spoolY + 0.024 * S, L.carriageZ + L.rPlaten + 0.018 * S],
    [0, spoolY + 0.030 * S, L.carriageZ + L.rPlaten + 0.012 * S],
    [spoolOffsetX * 0.42, spoolY + 0.024 * S, L.carriageZ + L.rPlaten + 0.018 * S],
    [spoolOffsetX, spoolY + 0.016 * S, spoolZ - L.rSpool * 0.55]
  ];
  const ribbonStrapGeo = makeTaperedTube(ribbonPath, 0.006 * S, 16, 6, {
    profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
  });
  const ribbonStrap = makeMesh('tw_ink_ribbon_band', ribbonStrapGeo, matRibbon, false);
  animGroup.add(ribbonStrap);
  ribbonStrapGeo.dispose();

  // Typebar Fan Basket
  const basketCenterZ = L.rearCenterZ + L.rearBodyD * 0.14;
  for (let i = -3; i <= 3; i++) {
    const ang = i * 0.24;
    const pA = [Math.sin(ang) * 0.082 * S, spoolY + 0.006 * S, basketCenterZ + Math.cos(ang) * 0.064 * S];
    const pB = [Math.sin(ang) * 0.022 * S, spoolY + 0.034 * S, L.carriageZ + L.rPlaten + 0.026 * S];
    makeStrutBetween(`tw_typebar_${i + 4}`, pA, pB, 0.0038 * S, matChrome, {
      parent: animGroup, embed: 0.005 * S, radialSeg: 6, shadow: false
    });
  }

  // Pilot Power / Margin Indicator Jewel (localized night emissive)
  const pilotBezelGeo = makeLatheProfile([
    [0, 0], [L.rPilot * 1.45, 0], [L.rPilot * 1.35, 0.012 * S], [L.rPilot * 0.95, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(12, 8));
  const pilotBezel = makeMesh('tw_pilot_bezel', pilotBezelGeo, matBrass);
  pilotBezel.position.set(-L.bodyW * 0.36, L.deckY + 0.026 * S, L.bodyD * 0.02);
  animGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const pilotLamp = makeMesh('tw_pilot_lamp', new THREE.SphereGeometry(L.rPilot, 10, 8), matIndicator, false);
  pilotLamp.position.set(-L.bodyW * 0.36, L.deckY + 0.039 * S, L.bodyD * 0.02);
  animGroup.add(pilotLamp);

  // Rear Service Panel & Knurled Tension Knobs (Back-3/4 detail)
  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.56, L.rearBodyH * 0.54, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, {
    upAxis: '-z'
  });
  const rearVent = makeMesh('tw_rear_vent_panel', rearVentGeo, matChassis);
  rearVent.position.set(0, L.deckY + L.rearBodyH * 0.44, L.rearCenterZ - L.rearBodyD * 0.5 - 0.003 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rearKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.011 * S, 0.019 * S], [0, 0.019 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const rk = makeMesh(`tw_rear_knob_${sx > 0 ? 'l' : 'r'}`, rearKnobGeo, matBrass);
    rk.rotation.x = -Math.PI * 0.5;
    rk.position.set(sx * L.bodyW * 0.36, L.deckY + L.rearBodyH * 0.44, L.rearCenterZ - L.rearBodyD * 0.5 + 0.004 * S);
    animGroup.add(rk);
  }
  rearKnobGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_tw_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLYTYPE WORKS', w * 0.5, 44, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.fillText('MODEL 88 · SER. 04291', w * 0.5, 76, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('tw_rear_serial_plate', baseTray, matRearPlateDecal, [0.16 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Hinged Ribbon Cover Lid (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.011 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const lidMesh = markNamedPart(makeMesh('tw_ribbon_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.45, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Front Chrome Lip & Brass Trim Bar
  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.78, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const lidLip = makeMesh('tw_lid_chrome_lip', lidLipGeo, matChrome);
  lidLip.position.set(0, L.lidH * 0.36, L.lidD + 0.003 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_tw_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B152';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D07A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLYTYPE 88', w * 0.5, 58, w - 36);
  }, { width: 256, height: 84, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('tw_lid_brand_badge', lidMesh, matBrandDecal, [0.16 * S, 0.046 * S], {
    face: '+y',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Fixed Carriage Guide Rails on Main Body (bridges carriage to chassis)
  for (const rz of [L.carriageZ - 0.024 * S, L.carriageZ + 0.024 * S]) {
    makeStrutBetween(
      `tw_guide_rail_${rz > L.carriageZ ? 'f' : 'r'}`,
      [-L.bodyW * 0.46, L.rearTopY + 0.008 * S, rz],
      [L.bodyW * 0.46, L.rearTopY + 0.008 * S, rz],
      0.007 * S, matChrome, { parent: animGroup, embed: 0.008 * S }
    );
  }

  // 6. Sliding Platen Carriage (prismatic_slide along X)
  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.carriageY, L.carriageZ], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-0.08 * S, 0.08 * S] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', {
    pos: [openAmount * 0.048 * S, 0, 0]
  });

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW, 0.036 * S, 0.094 * S, 0.010 * S, 2, 2.5));
  const cradleMesh = markNamedPart(makeMesh('tw_carriage_cradle', cradleGeo, matChassis));
  cradleMesh.position.set(0, 0, 0);
  carriageOffset.add(cradleMesh);
  cradleGeo.dispose();

  const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.084 * S, 0.104 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const endPlate = makeMesh(`tw_carriage_end_${sx > 0 ? 'l' : 'r'}`, endPlateGeo, matEnamel);
    endPlate.position.set(sx * (L.carriageW * 0.5 - 0.004 * S), 0.024 * S, 0);
    carriageOffset.add(endPlate);
  }
  endPlateGeo.dispose();

  // Rear Paper Table & Margin Bell (Back-3/4 & Top-Down hero detail)
  const paperTableGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW * 0.88, 0.092 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const paperTable = markNamedPart(makeMesh('tw_paper_table', paperTableGeo, matEnamel));
  paperTable.position.set(0, 0.072 * S, -0.042 * S);
  paperTable.rotation.x = -0.34;
  carriageOffset.add(paperTable);
  paperTableGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, 0], [L.rBell, 0], [L.rBell * 0.92, 0.016 * S], [L.rBell * 0.48, 0.026 * S], [0, 0.028 * S]
  ], lodSeg(14, 10));
  const marginBell = makeMesh('tw_margin_bell', bellGeo, matBrass);
  marginBell.position.set(-L.carriageW * 0.34, 0.018 * S, -0.048 * S);
  marginBell.rotation.x = -Math.PI * 0.45;
  carriageOffset.add(marginBell);
  bellGeo.dispose();

  // Front Chrome Margin Ruler + Scale Decal
  const rulerGeo = makeRoundedBox(L.carriageW * 0.86, 0.014 * S, 0.008 * S, 0.002 * S, 1, 3.0);
  const rulerMesh = makeMesh('tw_margin_ruler', rulerGeo, matChrome);
  rulerMesh.position.set(0, L.platenRelY - 0.006 * S, L.rPlaten + 0.016 * S);
  rulerMesh.rotation.x = -0.35;
  carriageOffset.add(rulerMesh);
  rulerGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_tw_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    for (let i = 0; i <= 40; i++) {
      const tx = 12 + (i / 40) * (w - 24);
      const th = i % 5 === 0 ? 18 : 10;
      ctx2d.fillRect(tx, h - th, 2, th);
    }
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('10   20   30   40   50   60   70', w * 0.5, 16, w - 24);
  }, { width: 256, height: 32, roughness: 0.28, metalness: 0.40 });
  mountSurfaceDecal('tw_ruler_ticks', rulerMesh, matRulerDecal, [L.carriageW * 0.80, 0.011 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: carriageOffset
  });

  // Rotary Platen Roller & Twin Knurled Knobs
  const platenPivot = markNamedPart(mountPivotAtLocal('platen_pivot', carriageOffset, [0, L.platenRelY, 0], {
    role: 'platen_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const platenLen = L.carriageW * 0.92;
  const platenGeo = makeLatheProfile([
    [0, -platenLen * 0.5], [L.rPlaten * 0.92, -platenLen * 0.5],
    [L.rPlaten, -platenLen * 0.47], [L.rPlaten, platenLen * 0.47],
    [L.rPlaten * 0.92, platenLen * 0.5], [0, platenLen * 0.5]
  ], lodSeg(16, 12));
  const platenMesh = markNamedPart(makeMesh('tw_platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = Math.PI * 0.5;
  platenPivot.add(platenMesh);
  platenGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rPlaten * 0.36, 0], [L.rPlaten * 0.36, 0.022 * S],
    [L.rKnob, 0.025 * S], [L.rKnob, 0.056 * S],
    [L.rKnob * 0.84, 0.062 * S], [0, 0.062 * S]
  ], lodSeg(14, 10));
  const knobCapGeo = makeLatheProfile([
    [0, 0.058 * S], [L.rKnob * 0.55, 0.058 * S], [L.rKnob * 0.48, 0.066 * S], [0, 0.066 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`tw_platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matRubber);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.carriageW * 0.5), 0, 0);
    platenPivot.add(knob);

    const kCap = makeMesh(`tw_platen_cap_${sx > 0 ? 'l' : 'r'}`, knobCapGeo, matChrome);
    kCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    kCap.position.set(sx * (L.carriageW * 0.5), 0, 0);
    platenPivot.add(kCap);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  // Paper Bail Bar & Pinch Rollers
  makeStrutBetween(
    'tw_paper_bail_bar',
    [-L.carriageW * 0.45, L.platenRelY + L.rPlaten * 0.72, L.rPlaten * 0.74],
    [L.carriageW * 0.45, L.platenRelY + L.rPlaten * 0.72, L.rPlaten * 0.74],
    0.0045 * S, matChrome, { parent: carriageOffset, embed: 0.008 * S }
  );
  const bailRollerGeo = makeLatheProfile([
    [0, -0.011 * S], [0.009 * S, -0.011 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`tw_bail_roller_${sx > 0 ? 'l' : 'r'}`, bailRollerGeo, matRubber);
    br.rotation.z = Math.PI * 0.5;
    br.position.set(sx * L.carriageW * 0.24, L.platenRelY + L.rPlaten * 0.72, L.rPlaten * 0.74);
    carriageOffset.add(br);

    makeStrutBetween(
      `tw_bail_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.carriageW * 0.45, L.platenRelY + L.rPlaten * 0.72, L.rPlaten * 0.74],
      [sx * L.carriageW * 0.47, L.platenRelY + 0.004 * S, 0],
      0.004 * S, matChrome, { parent: carriageOffset, embed: 0.006 * S }
    );
  }
  bailRollerGeo.dispose();

  // Articulated Carriage Return Lever (lever_pivot on left carriage end)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', carriageOffset, [L.carriageW * 0.46, L.platenRelY + 0.022 * S, 0.008 * S], {
    role: 'return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-32, 0] }
  }));
  const leverPath = [
    [0, 0, 0],
    [0.016 * S, 0.014 * S, 0.046 * S],
    [0.004 * S, 0.018 * S, 0.098 * S],
    [-0.026 * S, 0.016 * S, 0.128 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverPath, [0.0065 * S, 0.006 * S, 0.0055 * S, 0.005 * S], 14, 8);
  const leverArm = makeMesh('tw_return_lever_arm', leverArmGeo, matChrome);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const leverPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.024 * S, 0.044 * S, 0.004 * S, 1, 2.8));
  const leverPad = makeMesh('tw_return_lever_paddle', leverPadGeo, matChrome);
  leverPad.position.set(-0.032 * S, 0.016 * S, 0.132 * S);
  leverPad.rotation.y = -0.42;
  leverPivot.add(leverPad);
  leverPadGeo.dispose();

  // 7. Curled Paper Sheet & Typed Document Decal (structure knob)
  if (L.hasPaperSheet) {
    const paperGeo = makeSubdividedSheet(L.paperW, L.paperH, 0.003 * S, {
      segX: 8, segY: 12, curveZ: -0.038 * S, slopeZ: -0.024 * S, centered: false
    });
    const paperMesh = markNamedPart(makeMesh('tw_paper_sheet', paperGeo, matPaper));
    paperMesh.position.set(0, L.platenRelY + L.rPlaten * 0.45, -0.004 * S);
    paperMesh.rotation.x = -0.18;
    carriageOffset.add(paperMesh);
    paperGeo.dispose();

    const matTypedDecal = makeCanvasDecal('mat_tw_typed_page_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(201, 59, 75, 0.35)';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(42, 16);
      ctx2d.lineTo(42, h - 16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#262B32';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('CHAPTER ONE', 64, 58, w - 96);
      ctx2d.font = '18px monospace';
      const lines = [
        'DEC 08, 2026 - DESK LOG',
        'The rain tapped steadily on',
        'the brass-trimmed window as',
        'the keys struck fresh ink',
        'across the crisp bond page.',
        'Every bell chime marked the',
        'end of another clean line.'
      ];
      for (let i = 0; i < lines.length; i++) {
        ctx2d.fillText(lines[i], 64, 102 + i * 32, w - 96);
      }
    }, { width: 512, height: 384, roughness: 0.85, metalness: 0.0, transparent: false });
    mountSurfaceDecal('tw_typed_page_text', paperMesh, matTypedDecal, [L.paperW * 0.88, L.paperH * 0.78], {
      face: '+z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.0035 * S,
      conformToSurface: 'auto',
      parent: carriageOffset
    });

    const paperClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.048 * S, 0.014 * S, 0.003 * S, 1, 2.8));
    const paperClip = makeMesh('tw_paper_guide_clip', paperClipGeo, matBrass);
    paperClip.position.set(-L.paperW * 0.5 - 0.008 * S, 0.095 * S, -0.044 * S);
    paperClip.rotation.x = -0.34;
    carriageOffset.add(paperClip);
    paperClipGeo.dispose();
  }

  // Subtle Glossy Key-Window Accent Lens (glass_clear slot coverage)
  const lensGeo = makeRoundedBox(0.052 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.6);
  const frontLens = makeMesh('tw_status_lens', lensGeo, matGlass, false);
  frontLens.position.set(L.bodyW * 0.34, L.deckY + 0.030 * S, L.bodyD * 0.02);
  animGroup.add(frontLens);
  lensGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, spoolY + 0.024 * S, spoolZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', carriageOffset, [0, L.platenRelY + L.rPlaten + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_typewriter_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(carriageOffset, {
    name: 'col_typewriter_carriage',
    type: 'box',
    parentNode: carriageOffset,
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