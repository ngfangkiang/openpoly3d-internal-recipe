// Asset: paper_towel_dispenser | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted commercial paper towel dispenser with hinged front cover, interior roll spindle, and lever/touchless variants.
// Rig: hinge_mechanism (door_l_pivot + optional lever_pivot) | PBR: brushed steel / satin ABS / matte paper / smoked acrylic.

export const meta = {
  id: 'paper_towel_dispenser',
  name: 'Paper Towel Dispenser',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_fixture', 'openable_container', 'interactive_dispenser', 'customizable_colorway'],
  sceneTags: ['dispenser', 'paper_towel', 'restroom', 'kitchen', 'interior', 'fixture', 'hygiene', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside dispenser housing on the central spindle for paper towel roll refills',
    slot_1: 'Bottom dispensing chute exit for hanging paper towel sheet or refill indicator',
    top_stack: 'Top housing crown for small hygiene signage or air freshener props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'arctic_white', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasDispenseLever: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Manual',
      values: { colorway: 'brushed_steel', accentColor: '', bodyWidth: 0.36, hasDispenseLever: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Touchless White',
      values: { colorway: 'arctic_white', accentColor: '', bodyWidth: 0.28, hasDispenseLever: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Open Refill Service',
      values: { colorway: 'brushed_steel', accentColor: '', bodyWidth: 0.44, hasDispenseLever: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Sensor Standby',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', bodyWidth: 0.38, hasDispenseLever: false, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Matte Black Manual Pro',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', bodyWidth: 0.42, hasDispenseLever: true, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_soap_dispenser',
    'restroom_hand_dryer',
    'stainless_trash_bin',
    'vanity_mirror_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'arctic_white', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.44, 0.36);
  const hasDispenseLever = options.hasDispenseLever !== undefined ? Boolean(options.hasDispenseLever) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasDispenseLever, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: {
      shell: '#C2CCD6',
      shellRough: 0.28,
      shellMetal: 0.54,
      shellHdrMetal: 0.88,
      frame: '#3A414A',
      metal: '#B8C4D0',
      paper: '#F4F1EA',
      cardboard: '#9A744E',
      glass: '#7FB8D6',
      led: '#2ECC71',
      badgeBg: '#2C333C',
      badgeFg: '#EEF4F8'
    },
    arctic_white: {
      shell: '#EEF2F6',
      shellRough: 0.40,
      shellMetal: 0.04,
      shellHdrMetal: 0.08,
      frame: '#525B66',
      metal: '#C4CFD9',
      paper: '#F7F4ED',
      cardboard: '#A17B54',
      glass: '#8FD3F4',
      led: '#00E5FF',
      badgeBg: '#3D4754',
      badgeFg: '#FFFFFF'
    },
    matte_obsidian: {
      shell: '#2F343D',
      shellRough: 0.46,
      shellMetal: 0.14,
      shellHdrMetal: 0.24,
      frame: '#1F232A',
      metal: '#9AA6B4',
      paper: '#F3EFE6',
      cardboard: '#8F6A46',
      glass: '#5E8FA8',
      led: '#FF9E2C',
      badgeBg: '#1B1F26',
      badgeFg: '#E2E8F0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.42 * S;
  const backD = 0.115 * S;
  const coverD = 0.125 * S;
  const sheetDrop = 0.12 * S;
  const baseY = sheetDrop;
  const bodyCenterY = baseY + bodyH * 0.5;
  const backZ = -backD * 0.5;
  const hingeZ = 0.0;
  const rRoll = 0.082 * S;
  const rCore = 0.024 * S;
  const rSpindle = 0.011 * S;
  const rRoller = 0.015 * S;
  const rHinge = 0.012 * S;
  const rLock = 0.015 * S;
  const rollLen = bodyW - 0.082 * S;
  const rollY = baseY + bodyH * 0.58;
  const rollZ = -0.008 * S;
  const chuteH = 0.042 * S;
  const leverY = baseY + bodyH * 0.24;
  const leverZ = 0.022 * S;

  const L = strictLayout({
    S, bodyW, bodyH, backD, coverD, sheetDrop, baseY, bodyCenterY,
    backZ, hingeZ, rRoll, rCore, rSpindle, rRoller, rHinge, rLock,
    rollLen, rollY, rollZ, chuteH, leverY, leverZ
  });

  const matShell = makeMat('mat_disp_shell', 'primary_surface', {
    color: pal.shell,
    roughness: pal.shellRough,
    metalness: pal.shellMetal,
    hdrMetalness: pal.shellHdrMetal,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_disp_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.58,
    metalness: 0.08,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_disp_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_disp_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCardboard = makeMat('mat_disp_cardboard', 'wood_natural', {
    color: pal.cardboard,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cork'
  });
  const matGlass = makeMat('mat_disp_window', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matLed = makeMat('mat_disp_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_disp_shell) {
      matByName.mat_disp_shell.color.set(p.shell);
      setBasePbr(matByName.mat_disp_shell, { roughness: p.shellRough, metalness: p.shellMetal, hdrMetalness: p.shellHdrMetal });
    }
    if (matByName.mat_disp_frame) matByName.mat_disp_frame.color.set(p.frame);
    if (matByName.mat_disp_metal) matByName.mat_disp_metal.color.set(p.metal);
    if (matByName.mat_disp_paper) matByName.mat_disp_paper.color.set(p.paper);
    if (matByName.mat_disp_window) matByName.mat_disp_window.color.set(p.glass);
    if (matByName.mat_disp_led) {
      matByName.mat_disp_led.color.set(lHex);
      setDayEmissive(matByName.mat_disp_led, lHex, 0.24);
      setNightEmissive(matByName.mat_disp_led, lHex, 1.45);
    }
  });

  // 1. Rear Chassis Cavity & Wall-Mounting Hardware (Back 3/4 Polish)
  const backHousingGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.backD, 0.024 * S, L.backD * 0.78, 0.010 * S, { upAxis: '+z' });
  const backHousing = markNamedPart(makeMesh('dispenser_back_chassis', backHousingGeo, matFrame));
  backHousing.position.set(0, L.bodyCenterY, L.backZ);
  animGroup.add(backHousing);
  backHousingGeo.dispose();

  const mountRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.032 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  for (const [tag, ry] of [['top', L.baseY + L.bodyH * 0.80], ['bot', L.baseY + L.bodyH * 0.20]]) {
    const rail = makeMesh(`back_mount_rail_${tag}`, mountRailGeo, matMetal);
    rail.position.set(0, ry, -L.backD - 0.004 * S);
    animGroup.add(rail);
  }
  mountRailGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 8);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`back_mount_bolt_${boltIdx++}`, boltGeo, matMetal);
      bolt.rotation.x = -Math.PI * 0.5;
      bolt.position.set(sx * L.bodyW * 0.30, L.bodyCenterY + sy * L.bodyH * 0.30, -L.backD - 0.008 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const rearPlate = makeMesh('back_service_plate', makeRoundedBox(L.bodyW * 0.44, 0.085 * S, 0.008 * S, 0.003 * S, 1, 2.5), matShell);
  rearPlate.position.set(0, L.bodyCenterY, -L.backD - 0.003 * S);
  animGroup.add(rearPlate);

  // 2. Interior Paper Roll, Spindle, Feed Roller & Bottom Chute
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.088 * S, 0.005 * S, 1, 2.4));
  for (const sgn of [-1, 1]) {
    const arm = makeMesh(`spindle_arm_${sgn > 0 ? 'l' : 'r'}`, armGeo, matMetal);
    arm.position.set(sgn * (L.bodyW * 0.5 - 0.032 * S), L.rollY, -L.backD * 0.38);
    animGroup.add(arm);
  }
  armGeo.dispose();

  makeStrutBetween(
    'spindle_rod',
    [-L.bodyW * 0.5 + 0.026 * S, L.rollY, L.rollZ],
    [L.bodyW * 0.5 - 0.026 * S, L.rollY, L.rollZ],
    L.rSpindle,
    matMetal,
    { parent: animGroup, embed: 0.008 * S }
  );

  const rollGeo = makeLatheProfile([
    [0, -L.rollLen * 0.5],
    [L.rRoll * 0.94, -L.rollLen * 0.5],
    [L.rRoll, -L.rollLen * 0.46],
    [L.rRoll, L.rollLen * 0.46],
    [L.rRoll * 0.94, L.rollLen * 0.5],
    [0, L.rollLen * 0.5]
  ], 18);
  const paperRoll = markNamedPart(makeMesh('paper_roll_main', rollGeo, matPaper));
  paperRoll.rotation.z = -Math.PI * 0.5;
  paperRoll.position.set(0, L.rollY, L.rollZ);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -(L.rollLen * 0.5 + 0.004 * S)],
    [L.rCore, -(L.rollLen * 0.5 + 0.004 * S)],
    [L.rCore, L.rollLen * 0.5 + 0.004 * S],
    [0, L.rollLen * 0.5 + 0.004 * S]
  ], 12);
  const paperCore = makeMesh('paper_roll_core', coreGeo, matCardboard);
  paperCore.rotation.z = -Math.PI * 0.5;
  paperCore.position.set(0, L.rollY, L.rollZ);
  animGroup.add(paperCore);
  coreGeo.dispose();

  makeStrutBetween(
    'feed_pinch_roller',
    [-L.rollLen * 0.48, L.baseY + 0.088 * S, 0.008 * S],
    [L.rollLen * 0.48, L.baseY + 0.088 * S, 0.008 * S],
    L.rRoller,
    matFrame,
    { parent: animGroup, embed: 0.008 * S }
  );

  const chuteBezel = markNamedPart(makeMesh(
    'dispense_chute_bezel',
    makeRecessedPanel(L.bodyW * 0.84, L.chuteH, 0.095 * S, 0.014 * S, L.chuteH * 0.72, 0.006 * S, { upAxis: '-y' }),
    matFrame
  ));
  chuteBezel.position.set(0, L.baseY + L.chuteH * 0.35, 0.018 * S);
  animGroup.add(chuteBezel);

  const tearBarPts = [
    [-L.rollLen * 0.48, 0.010 * S],
    [L.rollLen * 0.48, 0.010 * S],
    [L.rollLen * 0.48, -0.006 * S],
    [-L.rollLen * 0.48, -0.006 * S]
  ];
  const tearBar = makeMesh('chute_tear_bar', bakeConvexEdgeHighlight(makeBeveledExtrude(tearBarPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 })), matMetal);
  tearBar.position.set(0, L.baseY + 0.012 * S, 0.044 * S);
  animGroup.add(tearBar);

  // 3. Hanging Paper Towel Sheet (Soft curved sheet emerging from bottom chute)
  const sheetGeo = makeSubdividedSheet(L.rollLen * 0.88, L.sheetDrop + 0.025 * S, 0.005 * S, {
    segX: 8,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 1.02,
    curveZ: 0.014 * S,
    slopeZ: 0.008 * S,
    pleatAmp: 0.003 * S,
    pleatCount: 2,
    centered: false
  });
  const paperSheet = markNamedPart(makeMesh('paper_towel_sheet', sheetGeo, matPaper));
  paperSheet.position.set(0, L.baseY + 0.022 * S, 0.026 * S);
  animGroup.add(paperSheet);
  sheetGeo.dispose();

  // 4. Hinged Front Service Cover (Zeroed door_l_pivot on +X edge, opens outward +Z via +Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bodyW * 0.5, L.bodyCenterY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const coverGeo = makeRecessedPanel(L.bodyW + 0.010 * S, L.bodyH + 0.010 * S, L.coverD, 0.024 * S, L.coverD * 0.78, 0.018 * S, { upAxis: '-z' });
  const coverShell = markNamedPart(makeMesh('dispenser_front_cover', coverGeo, matShell));
  coverShell.position.set(-L.bodyW * 0.5, 0, L.coverD * 0.5 - 0.006 * S);
  doorOffset.add(coverShell);
  coverGeo.dispose();

  const crownCap = makeMesh(
    'cover_crown_cap',
    makeRoundedBox(L.bodyW - 0.020 * S, 0.026 * S, L.coverD - 0.012 * S, 0.012 * S, 2, 2.35, 0.94),
    matShell
  );
  crownCap.position.set(-L.bodyW * 0.5, L.bodyH * 0.5 + 0.006 * S, L.coverD * 0.48);
  doorOffset.add(crownCap);

  const lockEscutcheon = makeMesh(
    'cover_lock_escutcheon',
    makeLatheProfile([[0, 0], [L.rLock * 1.25, 0], [L.rLock * 1.15, 0.008 * S], [0, 0.008 * S]], 12),
    matMetal
  );
  lockEscutcheon.position.set(-L.bodyW * 0.5, L.bodyH * 0.5 + 0.016 * S, L.coverD * 0.55);
  const lockKeySlot = makeMesh('cover_lock_keyslot', makeRoundedBox(0.014 * S, 0.005 * S, 0.004 * S, 0.0015 * S, 1, 2.6), matFrame);
  lockKeySlot.position.set(-L.bodyW * 0.5, L.bodyH * 0.5 + 0.024 * S, L.coverD * 0.55);
  doorOffset.add(lockEscutcheon, lockKeySlot);

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rHinge, -0.024 * S],
    [L.rHinge, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  for (const [hTag, hy] of [['top', L.bodyH * 0.30], ['bot', -L.bodyH * 0.30]]) {
    const knuckle = makeMesh(`cover_hinge_${hTag}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(0.004 * S, hy, 0);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Front Paper-Level Viewing Window
  const winW = 0.056 * S;
  const winH = L.bodyH * 0.44;
  const winFrame = markNamedPart(makeMesh(
    'cover_window_bezel',
    makeRecessedPanel(winW + 0.018 * S, winH + 0.018 * S, 0.018 * S, 0.009 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
    matFrame
  ));
  winFrame.position.set(-L.bodyW * 0.5, L.bodyH * 0.06, L.coverD - 0.002 * S);
  const winBackPaper = makeMesh('cover_window_level_fill', makeRoundedBox(winW - 0.006 * S, winH * 0.72, 0.006 * S, 0.002 * S, 1, 2.4), matPaper);
  winBackPaper.position.set(-L.bodyW * 0.5, L.bodyH * 0.06 - winH * 0.08, L.coverD - 0.003 * S);
  const winGlass = makeMesh('cover_window_glass', makeRoundedBox(winW, winH, 0.008 * S, 0.004 * S, 2, 2.4), matGlass, false);
  winGlass.position.set(-L.bodyW * 0.5, L.bodyH * 0.06, L.coverD + 0.005 * S);
  doorOffset.add(winFrame, winBackPaper, winGlass);

  // Front Lower Status LED Pill
  const ledBezel = makeMesh('cover_status_bezel', makeRoundedBox(0.058 * S, 0.018 * S, 0.012 * S, 0.005 * S, 1, 2.5), matFrame);
  ledBezel.position.set(-L.bodyW * 0.5 + L.bodyW * 0.26, -L.bodyH * 0.34, L.coverD - 0.001 * S);
  const ledPill = markNamedPart(makeMesh('cover_status_led', makeRoundedBox(0.038 * S, 0.009 * S, 0.009 * S, 0.004 * S, 1, 2.4), matLed, false));
  ledPill.position.set(-L.bodyW * 0.5 + L.bodyW * 0.26, -L.bodyH * 0.34, L.coverD + 0.005 * S);
  doorOffset.add(ledBezel, ledPill);

  // Front Canvas Instruction Badge
  const matBadgeDecal = makeCanvasDecal('mat_disp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.badgeFg;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const label = hasDispenseLever ? 'PUSH LEVER' : 'WAVE HAND';
    ctx2d.fillText(label, w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(w * 0.24, h * 0.72, w * 0.52, 8);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('cover_front_badge', coverShell, matBadgeDecal, [L.bodyW * 0.44, 0.056 * S], {
    face: '+z',
    offsetUV: [-L.bodyW * 0.12, -L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 5. Structure Knob: Manual Side Lever vs. Touchless IR Sensor Pod
  if (hasDispenseLever) {
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bodyW * 0.5, L.leverY, L.leverZ], {
      role: 'dispense_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 42] },
      defaultOpenRatio: 0
    }));
    const leverBoss = makeMesh(
      'lever_mount_boss',
      makeLatheProfile([[0, -0.018 * S], [0.024 * S, -0.018 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 12),
      matMetal
    );
    leverBoss.rotation.z = Math.PI * 0.5;
    leverBoss.position.set(0, 0, 0);
    leverPivot.add(leverBoss);

    makeStrutBetween('lever_crank_arm', [-0.020 * S, 0, 0], [-0.044 * S, -0.052 * S, 0.072 * S], 0.011 * S, matMetal, {
      parent: leverPivot,
      embed: 0.010 * S
    });

    const leverPaddle = markNamedPart(makeMesh(
      'lever_push_paddle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, 2.4)),
      matFrame
    ));
    leverPaddle.position.set(-0.044 * S, -0.058 * S, 0.092 * S);
    const leverGripCap = makeMesh(
      'lever_grip_accent',
      makeRoundedBox(0.024 * S, 0.010 * S, 0.046 * S, 0.004 * S, 1, 2.4),
      matLed,
      false
    );
    leverGripCap.position.set(-0.044 * S, -0.046 * S, 0.094 * S);
    leverPivot.add(leverPaddle, leverGripCap);
  } else {
    const sensorPod = markNamedPart(makeMesh(
      'ir_sensor_pod',
      makeRoundedBox(L.bodyW * 0.42, 0.028 * S, 0.042 * S, 0.009 * S, 2, 2.5),
      matFrame
    ));
    sensorPod.position.set(-L.bodyW * 0.5, -L.bodyH * 0.5 - 0.006 * S, L.coverD * 0.62);
    doorOffset.add(sensorPod);

    const lensGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.010 * S]], 10);
    for (const [lTag, lx] of [['l', 0.024 * S], ['r', -0.024 * S]]) {
      const lens = makeMesh(`ir_sensor_lens_${lTag}`, lensGeo, matGlass, false);
      lens.rotation.x = Math.PI;
      lens.position.set(-L.bodyW * 0.5 + lx, -L.bodyH * 0.5 - 0.018 * S, L.coverD * 0.64);
      doorOffset.add(lens);
    }
    lensGeo.dispose();

    const waveBar = makeMesh('ir_wave_indicator', makeRoundedBox(L.bodyW * 0.24, 0.007 * S, 0.009 * S, 0.003 * S, 1, 2.4), matLed, false);
    waveBar.position.set(-L.bodyW * 0.5, -L.bodyH * 0.5 - 0.006 * S, L.coverD * 0.62 + 0.020 * S);
    doorOffset.add(waveBar);
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.rollY, L.rollZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.baseY, 0.026 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', doorOffset, [-L.bodyW * 0.5, L.bodyH * 0.5 + 0.020 * S, L.coverD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dispenser_body',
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