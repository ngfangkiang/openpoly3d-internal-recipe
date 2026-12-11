// Asset: bay_work_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial tripod-mounted telescoping bay work lamp with articulated floodlight head(s),
// rear heatsink fins, wire rock guard, magnetic tool tray, and day/night COB LED emitter.

export const meta = {
  id: 'bay_work_lamp',
  name: 'Bay Work Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'adjustable_head', 'customizable_colorway'],
  sceneTags: ['lamp', 'worklight', 'bay', 'garage', 'hangar', 'industrial', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of lamp yoke/handle for mounting warning beacons or status markers',
    slot_1: 'Mid-mast clamp tray shelf for resting wrenches, bolts, or small workshop tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hangar_orange', 'stealth_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.25,
      max: 2.45,
      step: 0.1
    },
    dualHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasToolTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    headTilt: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -0.45,
      max: 0.55,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Dual-Head Bay Lamp',
      values: { colorway: 'safety_yellow', accentColor: '', mastHeight: 1.85, dualHead: true, hasToolTray: true, headTilt: 0.15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Floor Worklight',
      values: { colorway: 'stealth_slate', accentColor: '', mastHeight: 1.25, dualHead: false, hasToolTray: false, headTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Hangar Floodlight',
      values: { colorway: 'hangar_orange', accentColor: '', mastHeight: 2.40, dualHead: true, hasToolTray: true, headTilt: 0.25, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift LED Flood',
      values: { colorway: 'safety_yellow', accentColor: '#FFF3D1', mastHeight: 1.95, dualHead: true, hasToolTray: false, headTilt: 0.20, nightMode: true }
    },
    alt_silhouette: {
      label: 'Single-Head Service Lamp',
      values: { colorway: 'hangar_orange', accentColor: '#FF9E2C', mastHeight: 1.60, dualHead: false, hasToolTray: true, headTilt: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'overhead_bay_pendant',
    'portable_floor_floodlight',
    'workshop_cable_reel',
    'rolling_tool_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hangar_orange', 'stealth_slate'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.25, 2.45, 1.85);
  const dualHead = options.dualHead !== undefined ? Boolean(options.dualHead) : true;
  const hasToolTray = options.hasToolTray !== undefined ? Boolean(options.hasToolTray) : true;
  const headTilt = clamp(options.headTilt, -0.45, 0.55, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mastHeight, dualHead, hasToolTray, headTilt, nightMode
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
    safety_yellow: { primary: '#E8B228', frame: '#323842', metal: '#B8C4D0', rubber: '#262A30', brass: '#D4A24C', emitter: '#FFF4D4', status: '#3FB950' },
    hangar_orange: { primary: '#E06424', frame: '#2E343D', metal: '#BDC8D4', rubber: '#23272D', brass: '#D4A24C', emitter: '#FFDF9E', status: '#00E5FF' },
    stealth_slate: { primary: '#4D5A6B', frame: '#292E36', metal: '#C4CFD9', rubber: '#1F2329', brass: '#C99744', emitter: '#D6F5FF', status: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const emitterHex = resolveHex(accentColor, pal.emitter);

  const footH = 0.042;
  const tripodRadius = 0.44 + (mastHeight - 1.25) * 0.07;
  const hubY = 0.42;
  const spreaderCollarY = 0.19;
  const lowerMastTopY = mastHeight * 0.56;
  const swivelY = mastHeight;
  const tBarW = dualHead ? 0.56 : 0.24;
  const headW = dualHead ? 0.27 : 0.36;
  const headH = dualHead ? 0.21 : 0.26;
  const headD = 0.145;
  const yokeArmH = headH * 0.5 + 0.068;
  const headPivotLocalY = 0.055 + yokeArmH;
  const trayY = Math.min(lowerMastTopY - 0.12, Math.max(hubY + 0.22, mastHeight * 0.44));
  const rMastOuter = 0.026;
  const rMastInner = 0.018;
  const rHub = 0.062;
  const rKnob = 0.026;
  const rCord = 0.0085;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    mastHeight, footH, tripodRadius, hubY, spreaderCollarY, lowerMastTopY, swivelY,
    tBarW, headW, headH, headD, yokeArmH, headPivotLocalY, trayY,
    rMastOuter, rMastInner, rHub, rKnob, rCord, smoothness,
    tiltRad: headTilt,
    dualHead: dualHead ? 1 : 0,
    hasToolTray: hasToolTray ? 1 : 0
  });

  const matPrimary = makeMat('mat_lamp_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_lamp_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_lamp_chrome', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_lamp_emitter', 'emissive_core', {
    color: emitterHex, roughness: 0.18, metalness: 0.08,
    emissive: emitterHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: emitterHex, dayEmissiveIntensity: 0.20,
    nightEmissive: emitterHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_lamp_status', 'emissive_core', {
    color: pal.status, roughness: 0.14, metalness: 0.10,
    emissive: pal.status, emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: pal.status, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.status, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const eHex = rHex(applied.accentColor, p.emitter);
    if (matByName.mat_lamp_primary) matByName.mat_lamp_primary.color.set(p.primary);
    if (matByName.mat_lamp_frame) matByName.mat_lamp_frame.color.set(p.frame);
    if (matByName.mat_lamp_chrome) matByName.mat_lamp_chrome.color.set(p.metal);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_emitter) {
      matByName.mat_lamp_emitter.color.set(eHex);
      setDayEmissive(matByName.mat_lamp_emitter, eHex, 0.20);
      setNightEmissive(matByName.mat_lamp_emitter, eHex, 1.55);
    }
    if (matByName.mat_lamp_status) {
      matByName.mat_lamp_status.color.set(p.status);
      setDayEmissive(matByName.mat_lamp_status, p.status, 0.30);
      setNightEmissive(matByName.mat_lamp_status, p.status, 1.35);
    }
  });

  // ---- Primary Base: Tripod Legs, Rubber Feet, Spreaders & Center Hub ----
  const hubGeo = makeLatheProfile([
    [0, -0.055], [L.rHub * 0.86, -0.055], [L.rHub, -0.036], [L.rHub, 0.038],
    [L.rHub * 0.84, 0.058], [L.rMastOuter * 1.35, 0.072], [0, 0.072]
  ], lodSeg(16, 10));
  const hubMesh = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matFrame));
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, -0.036], [L.rHub * 0.72, -0.036], [L.rHub * 0.78, -0.022],
    [L.rHub * 0.78, 0.022], [L.rHub * 0.72, 0.036], [0, 0.036]
  ], lodSeg(14, 10));
  const lowerCollar = makeMesh('tripod_spreader_collar', lowerCollarGeo, matFrame);
  lowerCollar.position.set(0, L.spreaderCollarY, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.footH, 0.11, 0.014, 2, L.smoothness));
  const legAngles = [Math.PI * 0.5, Math.PI * 0.5 + (Math.PI * 2) / 3, Math.PI * 0.5 + (Math.PI * 4) / 3];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const fx = cosA * L.tripodRadius;
    const fz = sinA * L.tripodRadius;

    const foot = makeMesh(`tripod_foot_${i + 1}`, footPadGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, fz);
    foot.rotation.y = Math.atan2(fx, fz);
    animGroup.add(foot);

    const pTop = [cosA * (L.rHub * 0.65), L.hubY - 0.01, sinA * (L.rHub * 0.65)];
    const pBot = [fx, L.footH * 0.65, fz];
    makeStrutBetween(`tripod_leg_${i + 1}`, pTop, pBot, [0.017, 0.015], matPrimary, {
      embed: 0.022, radialSeg: lodSeg(10, 6), parent: animGroup
    });

    const midT = 0.52;
    const pMid = [
      pTop[0] + (pBot[0] - pTop[0]) * midT,
      pTop[1] + (pBot[1] - pTop[1]) * midT,
      pTop[2] + (pBot[2] - pTop[2]) * midT
    ];
    const pCol = [cosA * (L.rHub * 0.58), L.spreaderCollarY, sinA * (L.rHub * 0.58)];
    makeStrutBetween(`tripod_spreader_${i + 1}`, pCol, pMid, [0.011, 0.011], matFrame, {
      embed: 0.016, radialSeg: lodSeg(8, 6), parent: animGroup
    });
  }
  footPadGeo.dispose();

  // ---- Telescoping Mast, Twist-Lock Collar & Ballast Switch Box ----
  const outerMastLen = L.lowerMastTopY - L.spreaderCollarY + 0.04;
  const outerMastGeo = makeLatheProfile([
    [0, 0], [L.rMastOuter, 0], [L.rMastOuter, outerMastLen], [0, outerMastLen]
  ], lodSeg(14, 10));
  const outerMast = markNamedPart(makeMesh('mast_outer_tube', outerMastGeo, matPrimary));
  outerMast.position.set(0, L.spreaderCollarY - 0.02, 0);
  animGroup.add(outerMast);
  outerMastGeo.dispose();

  const clampCollarGeo = makeLatheProfile([
    [0, -0.042], [L.rMastOuter * 1.48, -0.042], [L.rMastOuter * 1.62, -0.028],
    [L.rMastOuter * 1.62, 0.028], [L.rMastOuter * 1.42, 0.042], [0, 0.042]
  ], lodSeg(14, 10));
  const clampCollar = markNamedPart(makeMesh('mast_lock_collar', clampCollarGeo, matRubber));
  clampCollar.position.set(0, L.lowerMastTopY, 0);
  animGroup.add(clampCollar);
  clampCollarGeo.dispose();

  const lockKnobStem = makeStrutBetween('mast_lock_stem', [0, L.lowerMastTopY, 0], [L.rMastOuter * 1.62 + 0.036, L.lowerMastTopY, 0], 0.009, matChrome, {
    embed: 0.012, radialSeg: 8, parent: animGroup
  });
  const lockKnobHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.068, 0.026, 0.007, 1, 2.6));
  const lockKnobHead = makeMesh('mast_lock_handle', lockKnobHeadGeo, matFrame);
  lockKnobHead.position.set(L.rMastOuter * 1.62 + 0.040, L.lowerMastTopY, 0);
  animGroup.add(lockKnobHead);
  lockKnobHeadGeo.dispose();

  const innerMastStart = L.lowerMastTopY - 0.06;
  const innerMastLen = L.swivelY - innerMastStart + 0.03;
  const innerMastGeo = makeLatheProfile([
    [0, 0], [L.rMastInner, 0], [L.rMastInner, innerMastLen], [0, innerMastLen]
  ], lodSeg(14, 10));
  const innerMast = markNamedPart(makeMesh('mast_inner_pole', innerMastGeo, matChrome));
  innerMast.position.set(0, innerMastStart, 0);
  animGroup.add(innerMast);
  innerMastGeo.dispose();

  // Power ballast / switch box mounted asymmetrically on lower mast (-X side)
  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.17, 0.095, 0.014, 2, L.smoothness));
  const ballastBox = markNamedPart(makeMesh('power_ballast_box', ballastGeo, matFrame));
  ballastBox.position.set(-0.072, L.hubY + 0.14, 0);
  animGroup.add(ballastBox);
  ballastGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.040, 0.018, 0.004, 1, 2.5));
  const rockerSwitch = markNamedPart(makeMesh('power_rocker_switch', rockerGeo, matPrimary));
  rockerSwitch.position.set(-0.072, L.hubY + 0.175, 0.050);
  rockerSwitch.rotation.x = nightMode ? -0.18 : 0.18;
  animGroup.add(rockerSwitch);
  rockerGeo.dispose();

  const statusLed = makeMesh('power_status_led', new THREE.SphereGeometry(0.010, 8, 6), matStatus, false);
  statusLed.position.set(-0.042, L.hubY + 0.175, 0.048);
  animGroup.add(statusLed);

  const matHazardDecal = makeCanvasDecal('mat_bay_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B228';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 24, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8B228';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 30, w - 12, h - 36);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAY-04 · 240V', w * 0.5, 68, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('IP65 WORKLAMP', w * 0.5, 102, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('ballast_hazard_plate', ballastBox, matHazardDecal, [0.088, 0.046], {
    face: '+z',
    offsetUV: [0, -0.042],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Draped power cord along +X side of mast with cord-wrap cleats
  const cordPts = [
    [-0.072, L.hubY + 0.06, -0.015],
    [0.015, L.hubY + 0.02, -0.052],
    [0.058, L.hubY + 0.18, -0.025],
    [0.048, L.lowerMastTopY - 0.06, -0.032],
    [0.044, L.lowerMastTopY + 0.14, -0.036],
    [0.036, L.swivelY - 0.06, -0.032],
    [0.0, L.swivelY + 0.02, -0.018]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(24, 14), lodSeg(8, 6));
  const cordMesh = makeMesh('power_feed_cable', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const clipGeo = new THREE.TorusGeometry(L.rMastOuter + 0.012, 0.0055, 6, 12);
  for (let c = 0; c < 2; c++) {
    const cy = L.hubY + 0.22 + c * (L.lowerMastTopY - L.hubY - 0.28);
    const clip = makeMesh(`mast_cable_clip_${c + 1}`, clipGeo, matBrass);
    clip.rotation.x = Math.PI * 0.5;
    clip.position.set(0.006, cy, -0.006);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // Optional mid-mast clamped magnetic tool tray + spare hardware (structure knob)
  if (hasToolTray) {
    const trayClampGeo = makeLatheProfile([
      [0, -0.024], [L.rMastOuter * 1.48, -0.024], [L.rMastOuter * 1.48, 0.024], [0, 0.024]
    ], lodSeg(12, 8));
    const trayClamp = makeMesh('tool_tray_clamp', trayClampGeo, matFrame);
    trayClamp.position.set(0, L.trayY, 0);
    animGroup.add(trayClamp);
    trayClampGeo.dispose();

    makeStrutBetween('tool_tray_arm', [0, L.trayY, 0], [0.14, L.trayY, 0.06], 0.012, matFrame, {
      embed: 0.014, radialSeg: 8, parent: animGroup
    });

    const trayGeo = makeRecessedPanel(0.22, 0.034, 0.16, 0.016, 0.020, 0.006, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('magnetic_tool_tray', trayGeo, matPrimary));
    trayMesh.position.set(0.165, L.trayY + 0.012, 0.072);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const canisterGeo = makeLatheProfile([
      [0, 0], [0.024, 0], [0.026, 0.012], [0.026, 0.072], [0.020, 0.082], [0, 0.082]
    ], lodSeg(12, 8));
    const canister = makeMesh('tray_bulb_canister', canisterGeo, matChrome);
    canister.position.set(0.115, L.trayY + 0.010, 0.055);
    animGroup.add(canister);
    canisterGeo.dispose();

    const wrenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.010, 0.024, 0.003, 1, 2.4));
    const wrench = makeMesh('tray_utility_wrench', wrenchGeo, matBrass);
    wrench.position.set(0.19, L.trayY + 0.015, 0.095);
    wrench.rotation.y = 0.28;
    animGroup.add(wrench);
    wrenchGeo.dispose();
  }

  // ---- Upper Articulated Assembly: Swivel Yaw Pivot -> T-Bar & Yoke -> Lamp Head Pitch Pivot ----
  const mastSwivelPivot = markNamedPart(mountPivotAtLocal('mast_swivel_pivot', animGroup, [0, L.swivelY, 0], {
    role: 'head_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const swivelCollarGeo = makeLatheProfile([
    [0, -0.028], [0.036, -0.028], [0.042, 0.0], [0.038, 0.044], [0, 0.044]
  ], lodSeg(14, 10));
  const swivelCollar = makeMesh('mast_swivel_collar', swivelCollarGeo, matFrame);
  mastSwivelPivot.add(swivelCollar);
  swivelCollarGeo.dispose();

  const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tBarW, 0.046, 0.056, 0.010, 2, L.smoothness));
  const tBarMesh = markNamedPart(makeMesh('lamp_tbar_crossbeam', tBarGeo, matPrimary));
  tBarMesh.position.set(0, 0.044, 0);
  mastSwivelPivot.add(tBarMesh);
  tBarGeo.dispose();

  // Top carry handle arch anchored to T-bar
  const handleTopY = 0.044 + L.yokeArmH + L.headH * 0.5 + 0.088;
  const handleHalfW = dualHead ? 0.105 : 0.095;
  const handleGripGeo = makeLatheProfile([
    [0, -handleHalfW * 0.72], [0.016, -handleHalfW * 0.72], [0.018, -handleHalfW * 0.55],
    [0.018, handleHalfW * 0.55], [0.016, handleHalfW * 0.72], [0, handleHalfW * 0.72]
  ], lodSeg(10, 8));
  const handleGrip = markNamedPart(makeMesh('lamp_carry_grip', handleGripGeo, matRubber));
  handleGrip.rotation.z = Math.PI * 0.5;
  handleGrip.position.set(0, handleTopY, -0.012);
  mastSwivelPivot.add(handleGrip);
  handleGripGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `carry_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (handleHalfW * 0.65), 0.052, -0.012],
      [sx * handleHalfW, handleTopY - 0.006, -0.012],
      0.009, matFrame, { embed: 0.014, radialSeg: 8, parent: mastSwivelPivot }
    );
  }

  const headCentersX = dualHead ? [-0.165, 0.165] : [0];
  const yokeSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, L.yokeArmH + 0.024, 0.036, 0.005, 1, 2.6));
  const knobGeo = makeLatheProfile([
    [0, -0.014], [L.rKnob * 0.65, -0.014], [L.rKnob, -0.004],
    [L.rKnob, 0.010], [L.rKnob * 0.75, 0.018], [0, 0.018]
  ], lodSeg(12, 8));

  for (let hi = 0; hi < headCentersX.length; hi++) {
    const cx = headCentersX[hi];
    const yokeHalfSpan = L.headW * 0.5 + 0.026;
    for (const sx of [-1, 1]) {
      const arm = makeMesh(`yoke_arm_${hi + 1}_${sx > 0 ? 'l' : 'r'}`, yokeSideGeo, matFrame);
      arm.position.set(cx + sx * yokeHalfSpan, 0.055 + L.yokeArmH * 0.5, 0);
      mastSwivelPivot.add(arm);

      const knob = makeMesh(`yoke_knob_${hi + 1}_${sx > 0 ? 'l' : 'r'}`, knobGeo, matRubber);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(cx + sx * (yokeHalfSpan + 0.020), L.headPivotLocalY, 0);
      mastSwivelPivot.add(knob);
    }
  }
  yokeSideGeo.dispose();
  knobGeo.dispose();

  // Zeroed lamp head tilt pivot + offset sink for headTilt preview
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', mastSwivelPivot, [0, L.headPivotLocalY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 55] },
    defaultOpenRatio: (L.tiltRad + 0.45) / 1.0
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [L.tiltRad, 0, 0] });

  // Standard energy core pivot hosting the COB LED emitter(s)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampHeadOffset, [0, 0, L.headD * 0.5 - 0.036], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));

  const recessDepth = 0.052;
  const bezelBorder = 0.024;
  const housingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.headW, L.headH, L.headD, bezelBorder, recessDepth, 0.014, { upAxis: '+z' }));
  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW - bezelBorder * 2.1, L.headH - bezelBorder * 2.1, 0.010, 0.003, 1, 2.5));
  const emitterGeo = makeRoundedBox(L.headW * 0.54, L.headH * 0.48, 0.012, 0.004, 1, 2.4);
  const glassGeo = makeRoundedBox(L.headW - bezelBorder * 1.85, L.headH - bezelBorder * 1.85, 0.008, 0.003, 1, 2.6);
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, L.headH * 0.72, 0.024, 0.003, 1, 2.8));

  for (let hi = 0; hi < headCentersX.length; hi++) {
    const cx = headCentersX[hi];
    const tag = dualHead ? `_${hi === 0 ? 'r' : 'l'}` : '';

    const housing = markNamedPart(makeMesh(`lamp_housing${tag}`, housingGeo, matPrimary));
    housing.position.set(cx, 0, 0);
    lampHeadOffset.add(housing);

    const reflector = makeMesh(`lamp_reflector${tag}`, reflectorGeo, matChrome);
    reflector.position.set(cx, 0, L.headD * 0.5 - recessDepth + 0.008);
    lampHeadOffset.add(reflector);

    const emitter = markNamedPart(makeMesh(`lamp_cob_emitter${tag}`, emitterGeo, matEmitter, false));
    emitter.position.set(cx, 0, 0.004);
    corePivot.add(emitter);

    const lens = markNamedPart(makeMesh(`lamp_front_lens${tag}`, glassGeo, matGlass, false));
    lens.position.set(cx, 0, L.headD * 0.5 - 0.009);
    lampHeadOffset.add(lens);

    // Rear heatsink fins for crisp back-3/4 silhouette
    const finCount = dualHead ? 5 : 7;
    const finSpan = L.headW * 0.68;
    for (let fi = 0; fi < finCount; fi++) {
      const fx = cx - finSpan * 0.5 + (finSpan * fi) / (finCount - 1);
      const fin = makeMesh(`lamp_heatsink${tag}_${fi + 1}`, finGeo, matFrame);
      fin.position.set(fx, 0, -L.headD * 0.5 - 0.008);
      lampHeadOffset.add(fin);
    }

    // Chunky wire rock guard cage proud of front bezel
    const cageZ = L.headD * 0.5 + 0.018;
    const cageW = L.headW - bezelBorder * 1.2;
    const cageH = L.headH - bezelBorder * 1.2;
    for (const sy of [-1, 0, 1]) {
      const barY = sy * (cageH * 0.34);
      makeStrutBetween(
        `lamp_cage_h${tag}_${sy + 2}`,
        [cx - cageW * 0.5, barY, cageZ],
        [cx + cageW * 0.5, barY, cageZ],
        0.0048, matFrame, { embed: 0.004, radialSeg: 6, parent: lampHeadOffset }
      );
    }
    for (const sx of [-1, 1]) {
      const barX = cx + sx * (cageW * 0.5);
      makeStrutBetween(
        `lamp_cage_v${tag}_${sx > 0 ? 'l' : 'r'}`,
        [barX, -cageH * 0.42, cageZ],
        [barX, cageH * 0.42, cageZ],
        0.0052, matFrame, { embed: 0.005, radialSeg: 6, parent: lampHeadOffset }
      );
      for (const sy of [-1, 1]) {
        makeStrutBetween(
          `lamp_cage_standoff${tag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
          [barX, sy * (cageH * 0.38), L.headD * 0.5 - 0.004],
          [barX, sy * (cageH * 0.38), cageZ],
          0.0048, matFrame, { embed: 0.006, radialSeg: 6, parent: lampHeadOffset }
        );
      }
    }
  }
  housingGeo.dispose();
  reflectorGeo.dispose();
  emitterGeo.dispose();
  glassGeo.dispose();
  finGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', mastSwivelPivot, [0, handleTopY + 0.022, -0.012], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.165, L.trayY + 0.028, 0.072], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addCollider({
    name: 'col_tripod_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.hubY * 0.55, 0],
    halfExtents: [L.tripodRadius * 0.92, L.hubY * 0.55, L.tripodRadius * 0.92],
    layer: 'prop'
  });
  const totalHeadSpanX = dualHead ? 0.33 + L.headW : L.headW + 0.08;
  addCollider({
    name: 'col_mast_head',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.hubY + L.swivelY + handleTopY) * 0.5, 0],
    halfExtents: [totalHeadSpanX * 0.5, (L.swivelY + handleTopY - L.hubY) * 0.5, Math.max(0.14, L.headD * 0.85)],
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