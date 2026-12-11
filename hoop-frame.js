// Asset: hoop_frame | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Cantilevered streetball hoop frame with weighted wheeled base, braced steel mast, clear glass backboard, LED bezel, shot clock, and breakaway rim with woven net.

export const meta = {
  id: 'hoop_frame',
  name: 'Streetball Hoop Frame',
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
  affordances: ['placeable_floor', 'minigame_target', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['basketball', 'hoop', 'frame', 'sports', 'streetball', 'minigame', 'court', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    rim_center: 'Center of the hoop rim opening for ball scoring detection and swish VFX',
    top_stack: 'Top edge of the backboard or shot clock for mounting banners or status beacons',
    base_rear_slot: 'Rear deck of the weighted base for sandbags, ball racks, or small court props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_court',
      options: ['classic_court', 'street_neon', 'pro_arena']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.40,
      max: 3.60,
      step: 0.05
    },
    backboardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasShotClockAndPad: {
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Court Hoop',
      values: { colorway: 'classic_court', accentColor: '', poleHeight: 3.05, backboardWidth: 1.48, hasShotClockAndPad: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arcade Hoop',
      values: { colorway: 'classic_court', accentColor: '', poleHeight: 2.40, backboardWidth: 1.12, hasShotClockAndPad: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Arena Stanchion',
      values: { colorway: 'pro_arena', accentColor: '', poleHeight: 3.55, backboardWidth: 1.82, hasShotClockAndPad: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Streetball Court',
      values: { colorway: 'street_neon', accentColor: '#00E5FF', poleHeight: 3.05, backboardWidth: 1.52, hasShotClockAndPad: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Park Hoop',
      values: { colorway: 'street_neon', accentColor: '#FF9E2C', poleHeight: 2.85, backboardWidth: 1.32, hasShotClockAndPad: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'court_basketball',
    'court_bleacher_bench',
    'portable_ball_rack',
    'court_floodlight_pole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_court', 'street_neon', 'pro_arena'], 'classic_court');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.40, 3.60, 3.05);
  const backboardWidth = clamp(options.backboardWidth, 1.10, 1.85, 1.48);
  const hasShotClockAndPad = options.hasShotClockAndPad !== undefined ? Boolean(options.hasShotClockAndPad) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, backboardWidth, hasShotClockAndPad, nightMode, scale: scaleVal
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
    classic_court: {
      base: '#3E4550',
      pole: '#343B46',
      hardware: '#B8C4D0',
      pad: '#2F6FD6',
      rim: '#E85D24',
      net: '#F2EDE2',
      glass: '#A8DCF4',
      led: '#FF9E2C',
      rubber: '#262A30'
    },
    street_neon: {
      base: '#313742',
      pole: '#282D36',
      hardware: '#A8B6C8',
      pad: '#C93B4B',
      rim: '#FF5733',
      net: '#DCE4EC',
      glass: '#96D8F8',
      led: '#00E5FF',
      rubber: '#1F2329'
    },
    pro_arena: {
      base: '#26354D',
      pole: '#4A5462',
      hardware: '#C6D1DC',
      pad: '#B8293A',
      rim: '#E64E1E',
      net: '#F7F9FC',
      glass: '#B4E2F8',
      led: '#FF3B4E',
      rubber: '#22262C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_court;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rimH = poleHeight * S;
  const boardW = backboardWidth * S;
  const boardH = boardW * 0.64;
  const boardThick = 0.056 * S;
  const frameRailW = 0.064 * S;
  const skidH = 0.022 * S;
  const baseW = Math.max(0.88 * S, boardW * 0.62);
  const baseH = 0.24 * S;
  const baseD = 1.24 * S;
  const baseCenterZ = -0.32 * S;
  const baseTopY = skidH + baseH;
  const poleZ = -0.58 * S;
  const poleW = 0.128 * S;
  const poleJointY = Math.min(rimH * 0.64, 1.98 * S);
  const boardFrontZ = 0.28 * S;
  const boardCenterZ = boardFrontZ - boardThick * 0.5;
  const boardBackZ = boardFrontZ - boardThick;
  const boardBotY = rimH - 0.16 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const rRim = 0.23 * S;
  const rRimTube = 0.015 * S;
  const rimArmLen = 0.125 * S;
  const rimHingeZ = boardFrontZ + 0.016 * S;
  const rimCenterZ = rimHingeZ + rimArmLen + rRim;
  const netLen = 0.42 * S;
  const rWheel = 0.068 * S;
  const shotClockW = 0.44 * S;
  const shotClockH = 0.26 * S;
  const shotClockD = 0.14 * S;
  const shotClockCenterY = boardTopY + 0.08 * S + shotClockH * 0.5;
  const shotClockTopY = shotClockCenterY + shotClockH * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rimH, boardW, boardH, boardThick, frameRailW,
    skidH, baseW, baseH, baseD, baseCenterZ, baseTopY,
    poleZ, poleW, poleJointY,
    boardFrontZ, boardCenterZ, boardBackZ, boardBotY, boardCenterY, boardTopY,
    rRim, rRimTube, rimArmLen, rimHingeZ, rimCenterZ, netLen, rWheel,
    shotClockW, shotClockH, shotClockD, shotClockCenterY, shotClockTopY,
    smooth, hasShotClockAndPad
  });

  const matBase = makeMat('mat_hoop_base', 'primary_surface', {
    color: pal.base, roughness: 0.78, metalness: 0.04, weathering: 'subtle'
  });
  const matPole = makeMat('mat_hoop_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_hoop_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.28, metalness: 0.44, hdrMetalness: 0.74
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: pal.net, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_hoop_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_hoop_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matBoardDecal = makeCanvasDecal('mat_backboard_lines', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    const boxW = Math.round(w * 0.34);
    const boxH = Math.round(h * 0.42);
    const boxX = Math.round((w - boxW) * 0.5);
    const boxY = Math.round(h - boxH - 42);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(boxX, boxY, boxW, boxH);
    ctx2d.fillStyle = 'rgba(255,255,255,0.92)';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STREETBALL PRO', w * 0.5, 70, w - 120);
  }, { width: 512, height: 320, roughness: 0.22, metalness: 0.05, alphaTest: 0.15, transparent: true });

  const matShotClockDecal = makeCanvasDecal('mat_shot_clock_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334054';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SHOT CLOCK', w * 0.5, 42, w - 48);
    ctx2d.fillStyle = '#FF4D38';
    ctx2d.font = 'bold 124px monospace';
    ctx2d.fillText('24', w * 0.5, 168, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(56, h - 26, w - 112, 8);
  }, {
    width: 256, height: 192, roughness: 0.18, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matPadDecal = makeCanvasDecal('mat_pole_pad_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1F2630';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1F2630';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COURT', w * 0.5, 76, w - 56);
    ctx2d.fillStyle = '#E85D24';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.fillText('01', w * 0.5, 144, w - 56);
  }, { width: 192, height: 192, roughness: 0.52, metalness: 0.04, alphaTest: 0.2, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_court;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_hoop_base) matByName.mat_hoop_base.color.set(p.base);
    if (matByName.mat_hoop_pole) matByName.mat_hoop_pole.color.set(p.pole);
    if (matByName.mat_hoop_hardware) matByName.mat_hoop_hardware.color.set(p.hardware);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_net) matByName.mat_hoop_net.color.set(p.net);
    if (matByName.mat_hoop_glass) matByName.mat_hoop_glass.color.set(p.glass);
    if (matByName.mat_hoop_rubber) matByName.mat_hoop_rubber.color.set(p.rubber);
    if (matByName.mat_hoop_led) {
      matByName.mat_hoop_led.color.set(lHex);
      setDayEmissive(matByName.mat_hoop_led, lHex, 0.18);
      setNightEmissive(matByName.mat_hoop_led, lHex, 1.55);
    }
    if (matByName.mat_shot_clock_screen) {
      setDayEmissive(matByName.mat_shot_clock_screen, lHex, 0.28);
      setNightEmissive(matByName.mat_shot_clock_screen, lHex, 1.25);
    }
  });

  // 1. Weighted Portable Base, Skids, Transport Wheels & Fill Cap
  const skidGeo = makeRoundedBox(0.11 * S, L.skidH, L.baseD * 0.88, 0.006 * S, { segments: 1, smoothness: 2.6 });
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
    skid.position.set(sx * (L.baseW * 0.34), L.skidH * 0.5, L.baseCenterZ);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.048 * S, { segments: 2, smoothness: L.smooth, taper: 0.86 });
  const baseMesh = markNamedPart(makeMesh('hoop_base', baseGeo, matBase));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, L.baseH * 0.42, 0.068 * S, 0.018 * S, { segments: 2, smoothness: 2.3 }));
  const frontBumper = makeMesh('base_front_bumper', bumperGeo, matRubber);
  frontBumper.position.set(0, L.skidH + L.baseH * 0.36, L.baseCenterZ + L.baseD * 0.5 + 0.012 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  const wheelProf = [
    [0, -0.024 * S], [L.rWheel * 0.92, -0.024 * S], [L.rWheel, -0.014 * S],
    [L.rWheel, 0.014 * S], [L.rWheel * 0.92, 0.024 * S], [0, 0.024 * S]
  ];
  const wheelGeo = makeLatheProfile(wheelProf, lodSeg(14, 10));
  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, 0.056 * S, lodSeg(10, 8));
  const wheelZ = L.baseCenterZ + L.baseD * 0.34;
  const wheelY = L.rWheel + 0.012 * S;
  for (const sx of [-1, 1]) {
    const wheel = makeMesh(`base_wheel_${sx > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(sx * (L.baseW * 0.5 + 0.018 * S), wheelY, wheelZ);
    animGroup.add(wheel);

    const hub = makeMesh(`base_wheel_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matHardware);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(sx * (L.baseW * 0.5 + 0.018 * S), wheelY, wheelZ);
    animGroup.add(hub);
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  const axleMesh = makeStrutBetween(
    'base_wheel_axle',
    [-(L.baseW * 0.5 + 0.018 * S), wheelY, wheelZ],
    [L.baseW * 0.5 + 0.018 * S, wheelY, wheelZ],
    0.016 * S, matHardware, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(axleMesh);

  const capProf = [
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.016 * S], [0.058 * S, 0.038 * S], [0.044 * S, 0.044 * S], [0, 0.044 * S]
  ];
  const capGeo = makeLatheProfile(capProf, lodSeg(12, 8));
  const fillCap = markNamedPart(makeMesh('base_fill_cap', capGeo, matRim));
  fillCap.position.set(L.baseW * 0.24, L.baseTopY - 0.008 * S, L.baseCenterZ - L.baseD * 0.30);
  animGroup.add(fillCap);
  capGeo.dispose();

  const rearHandlePts = [
    [-L.baseW * 0.22, L.skidH + L.baseH * 0.56, L.baseCenterZ - L.baseD * 0.48],
    [-L.baseW * 0.22, L.skidH + L.baseH * 0.56, L.baseCenterZ - L.baseD * 0.56],
    [L.baseW * 0.22, L.skidH + L.baseH * 0.56, L.baseCenterZ - L.baseD * 0.56],
    [L.baseW * 0.22, L.skidH + L.baseH * 0.56, L.baseCenterZ - L.baseD * 0.48]
  ];
  const rearHandleGeo = makeTaperedTube(rearHandlePts, 0.014 * S, 12, 6, { capEnds: true });
  const rearHandle = makeMesh('base_rear_handle', rearHandleGeo, matHardware);
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW * 2.1, 0.036 * S, L.poleW * 2.1, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const flangePlate = markNamedPart(makeMesh('pole_base_flange', flangeGeo, matPole));
  flangePlate.position.set(0, L.baseTopY + 0.008 * S, L.poleZ);
  animGroup.add(flangePlate);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * L.poleW * 0.78, L.baseTopY + 0.028 * S, L.poleZ + sz * L.poleW * 0.78);
      animGroup.add(bolt);
    }
  }

  // 2. Main Telescopic Steel Mast, Collar, Braces & Optional Vinyl Pole Pad
  const lowerPoleBotY = L.skidH + L.baseH * 0.45;
  const lowerPoleH = L.poleJointY - lowerPoleBotY;
  const lowerPoleGeo = makeRoundedBox(L.poleW, lowerPoleH, L.poleW, L.poleW * 0.34, { segments: 2, smoothness: 2.35 });
  const lowerPole = markNamedPart(makeMesh('pole_lower_mast', lowerPoleGeo, matPole));
  lowerPole.position.set(0, lowerPoleBotY + lowerPoleH * 0.5, L.poleZ);
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW * 1.24, 0.12 * S, L.poleW * 1.24, 0.018 * S, { segments: 2, smoothness: 2.5 }));
  const poleCollar = markNamedPart(makeMesh('pole_telescopic_collar', collarGeo, matHardware));
  poleCollar.position.set(0, L.poleJointY, L.poleZ);
  animGroup.add(poleCollar);
  collarGeo.dispose();

  const crankPts = [
    [0, L.poleJointY, L.poleZ - L.poleW * 0.60],
    [0, L.poleJointY, L.poleZ - L.poleW * 0.60 - 0.08 * S],
    [0.06 * S, L.poleJointY - 0.06 * S, L.poleZ - L.poleW * 0.60 - 0.08 * S],
    [0.06 * S, L.poleJointY - 0.06 * S, L.poleZ - L.poleW * 0.60 - 0.16 * S]
  ];
  const crankGeo = makeTaperedTube(crankPts, 0.012 * S, 10, 6, { capEnds: true });
  const adjustCrank = markNamedPart(makeMesh('pole_adjust_crank', crankGeo, matRim));
  animGroup.add(adjustCrank);
  crankGeo.dispose();

  const upperPoleW = L.poleW * 0.86;
  const upperPoleTopY = L.boardCenterY + L.boardH * 0.28;
  const upperPoleH = upperPoleTopY - (L.poleJointY - 0.04 * S);
  const upperPoleGeo = makeRoundedBox(upperPoleW, upperPoleH, upperPoleW, upperPoleW * 0.32, { segments: 2, smoothness: 2.35 });
  const upperPole = markNamedPart(makeMesh('pole_upper_mast', upperPoleGeo, matPole));
  upperPole.position.set(0, (L.poleJointY - 0.04 * S) + upperPoleH * 0.5, L.poleZ);
  animGroup.add(upperPole);
  upperPoleGeo.dispose();

  const poleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(upperPoleW * 1.12, 0.036 * S, upperPoleW * 1.12, 0.012 * S, { segments: 1, smoothness: 2.6 }));
  const poleCap = makeMesh('pole_top_cap', poleCapGeo, matRubber);
  poleCap.position.set(0, upperPoleTopY + 0.012 * S, L.poleZ);
  animGroup.add(poleCap);
  poleCapGeo.dispose();

  const bracePoleY = L.baseTopY + Math.min(0.86 * S, lowerPoleH * 0.56);
  const braceClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW * 1.18, 0.075 * S, L.poleW * 1.18, 0.014 * S, { segments: 1, smoothness: 2.6 }));
  const braceClamp = makeMesh('pole_brace_clamp', braceClampGeo, matHardware);
  braceClamp.position.set(0, bracePoleY, L.poleZ);
  animGroup.add(braceClamp);
  braceClampGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `base_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.34), L.baseTopY - 0.015 * S, L.baseCenterZ + L.baseD * 0.30],
      [sx * (L.poleW * 0.45), bracePoleY, L.poleZ + L.poleW * 0.28],
      0.020 * S, matPole, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }

  if (L.hasShotClockAndPad) {
    const padBotY = L.baseTopY + 0.032 * S;
    const padTopY = Math.min(L.poleJointY - 0.09 * S, 1.72 * S);
    const padH = Math.max(0.45 * S, padTopY - padBotY);
    const padW = L.poleW + 0.088 * S;
    const padGeo = makeRoundedBox(padW, padH, padW, 0.042 * S, { segments: 2, smoothness: 2.2 });
    const polePad = markNamedPart(makeMesh('pole_safety_pad', padGeo, matPad));
    polePad.position.set(0, padBotY + padH * 0.5, L.poleZ);
    animGroup.add(polePad);
    padGeo.dispose();

    const strapGeo = makeRoundedBox(padW + 0.016 * S, 0.036 * S, padW + 0.016 * S, 0.010 * S, { segments: 1, smoothness: 2.5 });
    for (const [idx, frac] of [0.22, 0.50, 0.78].entries()) {
      const strap = makeMesh(`pole_pad_strap_${idx + 1}`, strapGeo, matRubber);
      strap.position.set(0, padBotY + padH * frac, L.poleZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    mountSurfaceDecal('pole_pad_logo_decal', polePad, matPadDecal, [padW * 0.72, padW * 0.72], {
      face: '+z',
      offsetUV: [0, padH * 0.14],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Cantilever Extension Boom & Rear Backboard H-Frame
  const hFrameZ = L.boardBackZ - 0.024 * S;
  const hRailHalfX = L.boardW * 0.28;
  const hRailTopY = L.boardCenterY + L.boardH * 0.26;
  const hRailBotY = L.boardCenterY - L.boardH * 0.26;

  const boomUpper = makeStrutBetween(
    'boom_upper_arm',
    [0, upperPoleTopY - 0.08 * S, L.poleZ],
    [0, hRailTopY, hFrameZ],
    [0.034 * S, 0.030 * S], matPole, { embed: 0.032 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(boomUpper);

  const boomLower = makeStrutBetween(
    'boom_lower_arm',
    [0, upperPoleTopY - 0.42 * S, L.poleZ],
    [0, hRailBotY, hFrameZ],
    [0.036 * S, 0.032 * S], matPole, { embed: 0.032 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(boomLower);

  const gussetPts = [
    [0, 0], [0.22 * S, 0.08 * S], [0.22 * S, -0.02 * S], [0, -0.18 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
  const boomGusset = makeMesh('boom_pole_gusset', gussetGeo, matHardware);
  boomGusset.position.set(0, upperPoleTopY - 0.14 * S, L.poleZ + upperPoleW * 0.42);
  animGroup.add(boomGusset);
  gussetGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `boom_diag_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * (upperPoleW * 0.36), upperPoleTopY - 0.26 * S, L.poleZ + 0.02 * S],
      [sx * hRailHalfX, L.boardCenterY, hFrameZ],
      0.018 * S, matHardware, { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const hVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boardH * 0.64, 0.040 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    const hVert = makeMesh(`hframe_vert_${sx > 0 ? 'l' : 'r'}`, hVertGeo, matPole);
    hVert.position.set(sx * hRailHalfX, L.boardCenterY, hFrameZ);
    animGroup.add(hVert);
  }
  hVertGeo.dispose();

  const hHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(hRailHalfX * 2 + 0.06 * S, 0.048 * S, 0.048 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const hTopBar = markNamedPart(makeMesh('hframe_bar_top', hHorizGeo, matPole));
  hTopBar.position.set(0, hRailTopY, hFrameZ - 0.008 * S);
  animGroup.add(hTopBar);

  const hBotBar = markNamedPart(makeMesh('hframe_bar_bot', hHorizGeo, matPole));
  hBotBar.position.set(0, hRailBotY, hFrameZ - 0.008 * S);
  animGroup.add(hBotBar);
  hHorizGeo.dispose();

  // 4. Backboard Perimeter Frame, Clear Tempered Glass, LED Bezel & Shooter's Square
  const innerW = L.boardW - L.frameRailW * 2;
  const innerH = L.boardH - L.frameRailW * 2;

  const hFrameRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameRailW, L.boardThick, 0.012 * S, { segments: 2, smoothness: 2.5 }));
  const frameTop = markNamedPart(makeMesh('backboard_frame_top', hFrameRailGeo, matHardware));
  frameTop.position.set(0, L.boardTopY - L.frameRailW * 0.5, L.boardCenterZ);
  animGroup.add(frameTop);

  const frameBot = markNamedPart(makeMesh('backboard_frame_bot', hFrameRailGeo, matHardware));
  frameBot.position.set(0, L.boardBotY + L.frameRailW * 0.5, L.boardCenterZ);
  animGroup.add(frameBot);
  hFrameRailGeo.dispose();

  const vFrameRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailW, innerH + 0.012 * S, L.boardThick * 0.92, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  for (const sx of [-1, 1]) {
    const frameSide = makeMesh(`backboard_frame_${sx > 0 ? 'l' : 'r'}`, vFrameRailGeo, matHardware);
    frameSide.position.set(sx * (L.boardW * 0.5 - L.frameRailW * 0.5), L.boardCenterY, L.boardCenterZ);
    animGroup.add(frameSide);
  }
  vFrameRailGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailW * 1.24, L.frameRailW * 1.24, L.boardThick + 0.014 * S, 0.014 * S, { segments: 1, smoothness: 2.6 }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`backboard_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerCapGeo, matPole);
      cap.position.set(
        sx * (L.boardW * 0.5 - L.frameRailW * 0.45),
        L.boardCenterY + sy * (L.boardH * 0.5 - L.frameRailW * 0.45),
        L.boardCenterZ
      );
      animGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  const glassGeo = makeRoundedBox(innerW + 0.016 * S, innerH + 0.016 * S, 0.018 * S, 0.004 * S, { segments: 1, smoothness: 2.8 });
  const glassMesh = markNamedPart(makeMesh('backboard_glass_panel', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardCenterY, L.boardCenterZ + 0.008 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('backboard_court_lines', glassMesh, matBoardDecal, [innerW * 0.96, innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Slim LED perimeter accent strips along inner bezel (<= 10% surface area)
  const ledStripThick = 0.014 * S;
  const ledZ = L.boardFrontZ + 0.004 * S;
  const ledHorizGeo = makeRoundedBox(innerW * 0.94, ledStripThick, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.6 });
  for (const sy of [-1, 1]) {
    const strip = makeMesh(`backboard_led_${sy > 0 ? 'top' : 'bot'}`, ledHorizGeo, matLed, false);
    strip.position.set(0, L.boardCenterY + sy * (innerH * 0.5 + 0.006 * S), ledZ);
    animGroup.add(strip);
  }
  ledHorizGeo.dispose();

  const ledVertGeo = makeRoundedBox(ledStripThick, innerH * 0.94, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.6 });
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`backboard_led_${sx > 0 ? 'l' : 'r'}`, ledVertGeo, matLed, false);
    strip.position.set(sx * (innerW * 0.5 + 0.006 * S), L.boardCenterY, ledZ);
    animGroup.add(strip);
  }
  ledVertGeo.dispose();

  // Optional Bottom Backboard Safety Bumper & Top Shot Clock Assembly
  if (L.hasShotClockAndPad) {
    const botPadGeo = makeRoundedBox(L.boardW + 0.048 * S, 0.072 * S, L.boardThick + 0.044 * S, 0.024 * S, { segments: 2, smoothness: 2.2 });
    const botPad = markNamedPart(makeMesh('backboard_bottom_pad', botPadGeo, matPad));
    botPad.position.set(0, L.boardBotY - 0.016 * S, L.boardCenterZ);
    animGroup.add(botPad);
    botPadGeo.dispose();

    const sidePadGeo = makeRoundedBox(0.068 * S, L.boardH * 0.24, L.boardThick + 0.036 * S, 0.020 * S, { segments: 2, smoothness: 2.2 });
    for (const sx of [-1, 1]) {
      const sPad = makeMesh(`backboard_side_pad_${sx > 0 ? 'l' : 'r'}`, sidePadGeo, matPad);
      sPad.position.set(sx * (L.boardW * 0.5 + 0.008 * S), L.boardBotY + L.boardH * 0.12, L.boardCenterZ);
      animGroup.add(sPad);
    }
    sidePadGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `shot_clock_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.shotClockW * 0.30, L.boardTopY - 0.015 * S, L.boardCenterZ],
        [sx * L.shotClockW * 0.30, L.shotClockCenterY - L.shotClockH * 0.42, L.boardCenterZ],
        0.018 * S, matPole, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const scGeo = makeRecessedPanel(L.shotClockW, L.shotClockH, L.shotClockD, 0.032 * S, 0.032 * S, 0.012 * S, { face: '+z' });
    const scHousing = markNamedPart(makeMesh('shot_clock_housing', scGeo, matPole));
    scHousing.position.set(0, L.shotClockCenterY, L.boardCenterZ);
    animGroup.add(scHousing);
    scGeo.dispose();

    mountSurfaceDecal('shot_clock_display', scHousing, matShotClockDecal, [L.shotClockW - 0.072 * S, L.shotClockH - 0.072 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.028 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shotClockW * 0.72, L.shotClockH * 0.58, 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.6 }));
    const scRearVent = makeMesh('shot_clock_rear_vent', ventGeo, matHardware);
    scRearVent.position.set(0, L.shotClockCenterY, L.boardCenterZ - L.shotClockD * 0.5 - 0.006 * S);
    animGroup.add(scRearVent);
    ventGeo.dispose();
  }

  // 5. Breakaway Hoop Rim Assembly & Sculpted Diamond-Weave Net
  const rimPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rimPlate = markNamedPart(makeMesh('rim_mount_plate', rimPlateGeo, matRim));
  rimPlate.position.set(0, L.rimH - 0.024 * S, L.boardFrontZ + 0.010 * S);
  animGroup.add(rimPlate);
  rimPlateGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rBolt = makeMesh(`rim_plate_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
      rBolt.rotation.x = Math.PI * 0.5;
      rBolt.position.set(sx * 0.062 * S, L.rimH - 0.024 * S + sy * 0.044 * S, L.boardFrontZ + 0.024 * S);
      animGroup.add(rBolt);
    }
  }
  boltGeo.dispose();

  const springBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.076 * S, 0.012 * S, { segments: 1, smoothness: 2.6 }));
  const springBox = makeMesh('rim_spring_housing', springBoxGeo, matPole);
  springBox.position.set(0, L.rimH - 0.028 * S, L.boardFrontZ + 0.044 * S);
  animGroup.add(springBox);
  springBoxGeo.dispose();

  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimH, L.rimHingeZ], {
    role: 'rim_breakaway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] }
  }));

  const rimLocalZ = L.rimArmLen + L.rRim;
  const rimRingGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, lodSeg(10, 8), lodSeg(24, 16));
  const rimRing = markNamedPart(makeMesh('hoop_rim_ring', rimRingGeo, matRim));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, 0, rimLocalZ);
  rimPivot.add(rimRing);
  rimRingGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rim_gusset_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.042 * S, -0.022 * S, 0.015 * S],
      [sx * 0.088 * S, -0.004 * S, L.rimArmLen + 0.024 * S],
      0.014 * S, matRim, { embed: 0.014 * S, radialSeg: 8, parent: rimPivot }
    );
  }

  // 12 Net Hooks & Diamond-Weave Sculpted Net
  const hookCount = 12;
  const rNetTop = L.rRim * 0.94;
  const rNetMid = L.rRim * 0.68;
  const rNetBot = L.rRim * 0.72;
  const hookGeo = new THREE.TorusGeometry(0.012 * S, 0.004 * S, 6, 8);
  const netCordR = 0.0052 * S;

  for (let i = 0; i < hookCount; i++) {
    const a0 = (i / hookCount) * Math.PI * 2;
    const aNext = ((i + 1) / hookCount) * Math.PI * 2;
    const aPrev = ((i - 1 + hookCount) / hookCount) * Math.PI * 2;

    const hx = Math.cos(a0) * rNetTop;
    const hz = rimLocalZ + Math.sin(a0) * rNetTop;
    const hook = makeMesh(`rim_hook_${i + 1}`, hookGeo, matHardware, false);
    hook.position.set(hx, -L.rRimTube - 0.004 * S, hz);
    hook.rotation.y = -a0;
    rimPivot.add(hook);

    const ptsCW = [
      [Math.cos(a0) * rNetTop, -0.012 * S, rimLocalZ + Math.sin(a0) * rNetTop],
      [Math.cos((a0 + aNext) * 0.5) * (rNetTop * 0.84), -L.netLen * 0.34, rimLocalZ + Math.sin((a0 + aNext) * 0.5) * (rNetTop * 0.84)],
      [Math.cos(aNext) * rNetMid, -L.netLen * 0.68, rimLocalZ + Math.sin(aNext) * rNetMid],
      [Math.cos(aNext + (Math.PI / hookCount)) * rNetBot, -L.netLen, rimLocalZ + Math.sin(aNext + (Math.PI / hookCount)) * rNetBot]
    ];
    const cordGeoA = makeTaperedTube(ptsCW, netCordR, 5, 5, { capEnds: true });
    const cordA = makeMesh(`net_strand_a_${i + 1}`, cordGeoA, matNet, false);
    rimPivot.add(cordA);
    cordGeoA.dispose();

    const ptsCCW = [
      [Math.cos(a0) * rNetTop, -0.012 * S, rimLocalZ + Math.sin(a0) * rNetTop],
      [Math.cos((a0 + aPrev) * 0.5) * (rNetTop * 0.84), -L.netLen * 0.34, rimLocalZ + Math.sin((a0 + aPrev) * 0.5) * (rNetTop * 0.84)],
      [Math.cos(aPrev) * rNetMid, -L.netLen * 0.68, rimLocalZ + Math.sin(aPrev) * rNetMid],
      [Math.cos(aPrev - (Math.PI / hookCount)) * rNetBot, -L.netLen, rimLocalZ + Math.sin(aPrev - (Math.PI / hookCount)) * rNetBot]
    ];
    const cordGeoB = makeTaperedTube(ptsCCW, netCordR, 5, 5, { capEnds: true });
    const cordB = makeMesh(`net_strand_b_${i + 1}`, cordGeoB, matNet, false);
    rimPivot.add(cordB);
    cordGeoB.dispose();
  }
  hookGeo.dispose();

  const midRingGeo = new THREE.TorusGeometry(rNetMid, netCordR * 1.15, 6, lodSeg(18, 12));
  const netMidRing = markNamedPart(makeMesh('net_waist_ring', midRingGeo, matNet, false));
  netMidRing.rotation.x = Math.PI * 0.5;
  netMidRing.position.set(0, -L.netLen * 0.68, rimLocalZ);
  rimPivot.add(netMidRing);
  midRingGeo.dispose();

  const botRingGeo = new THREE.TorusGeometry(rNetBot, netCordR * 1.2, 6, lodSeg(18, 12));
  const netBotRing = markNamedPart(makeMesh('net_hem_ring', botRingGeo, matNet, false));
  netBotRing.rotation.x = Math.PI * 0.5;
  netBotRing.position.set(0, -L.netLen, rimLocalZ);
  rimPivot.add(netBotRing);
  botRingGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('rim_center', rimPivot, [0, 0, rimLocalZ], [0, 0, 0], {
    accepts: ['pickup', 'projectile', 'vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasShotClockAndPad ? L.shotClockTopY : L.boardTopY, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('base_rear_slot', animGroup, [0, L.baseTopY, L.baseCenterZ - L.baseD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseTopY * 0.5, L.baseCenterZ],
    halfExtents: [L.baseW * 0.52, L.baseTopY * 0.5, L.baseD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_pole',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.baseTopY + upperPoleTopY) * 0.5, L.poleZ],
    halfExtents: [L.poleW * 0.85, (upperPoleTopY - L.baseTopY) * 0.5, L.poleW * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardCenterZ + L.rRim * 0.45],
    halfExtents: [L.boardW * 0.52, L.boardH * 0.54, L.rRim + L.rimArmLen],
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