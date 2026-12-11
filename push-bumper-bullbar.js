// Asset: push_bumper_bullbar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty welded steel push bumper bullbar with ribbed rubber push pads,
// optional wrap-around headlight brush guards, recessed recovery winch kit, and top LED strobe bar.

export const meta = {
  id: 'push_bumper_bullbar',
  name: 'Push Bumper Bullbar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vehicle_upgrade_part', 'mountable_lights', 'customizable_colorway'],
  sceneTags: ['bullbar', 'push_bumper', 'vehicle_part', 'tactical', 'offroad', 'industrial', 'metal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crossbar rail for auxiliary LED lightbars, sirens, or beacon pods',
    slot_1: 'Front winch cradle mount for recovery hooks or tactical accessories',
    slot_2: 'Rear chassis mounting interface for attaching to vehicle front frame rails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_matte',
      options: ['tactical_matte', 'chrome_cruiser', 'rescue_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 1.92,
      step: 0.06
    },
    hasBrushGuards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWinchKit: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Patrol Push Bumper',
      values: { colorway: 'tactical_matte', accentColor: '', barWidth: 1.56, hasBrushGuards: true, hasWinchKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Interceptor Bar',
      values: { colorway: 'chrome_cruiser', accentColor: '', barWidth: 1.24, hasBrushGuards: false, hasWinchKit: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Overland Bullbar',
      values: { colorway: 'rescue_hazard', accentColor: '', barWidth: 1.88, hasBrushGuards: true, hasWinchKit: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Pursuit Strobe Bar',
      values: { colorway: 'tactical_matte', accentColor: '#00E5FF', barWidth: 1.62, hasBrushGuards: true, hasWinchKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Utility Push Frame',
      values: { colorway: 'chrome_cruiser', accentColor: '#FF9E2C', barWidth: 1.76, hasBrushGuards: true, hasWinchKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'roof_led_lightbar',
    'heavy_recovery_winch',
    'offroad_spare_wheel_carrier',
    'tactical_skid_plate_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_matte', 'chrome_cruiser', 'rescue_hazard'], 'tactical_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barWidth = clamp(options.barWidth, 1.20, 1.92, 1.56);
  const hasBrushGuards = options.hasBrushGuards !== undefined ? Boolean(options.hasBrushGuards) : true;
  const hasWinchKit = options.hasWinchKit !== undefined ? Boolean(options.hasWinchKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barWidth, hasBrushGuards, hasWinchKit, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    tactical_matte: { frame: '#353C46', trim: '#7F8B99', hardware: '#B8C4D0', rubber: '#22262C', shackle: '#C93B4B', ledMain: '#00E5FF', ledAlt: '#FF3B6B' },
    chrome_cruiser: { frame: '#B2BECB', trim: '#434C58', hardware: '#D4A24C', rubber: '#252930', shackle: '#D4A24C', ledMain: '#00E5FF', ledAlt: '#FF9E2C' },
    rescue_hazard:  { frame: '#444C56', trim: '#D4A24C', hardware: '#B8C4D0', rubber: '#23272D', shackle: '#FF9E2C', ledMain: '#FF9E2C', ledAlt: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_matte;
  const ledMainHex = resolveHex(accentColor, pal.ledMain);
  const ledAltHex = pal.ledAlt;

  const S = scaleVal;
  const totalW = barWidth * S;
  const coreW = Math.min(totalW * 0.54, 0.90 * S);
  const uprightX = coreW * 0.5;
  const uprightH = 0.64 * S;
  const uprightT = 0.056 * S;
  const baseY = 0.045 * S;
  const lowerBarY = 0.21 * S;
  const midBarY = 0.43 * S;
  const upperBarY = 0.63 * S;
  const rMainTube = 0.032 * S;
  const rGuardTube = 0.023 * S;
  const rBolt = 0.011 * S;
  const rShackle = 0.029 * S;
  const rDrum = 0.056 * S;
  const wingOuterX = totalW * 0.5;
  const wingSweepZ = -0.17 * S;
  const bracketBackZ = -0.25 * S;
  const skidH = 0.165 * S;
  const winchY = 0.29 * S;
  const lightbarY = upperBarY + rMainTube + 0.044 * S;
  const L = strictLayout({
    S, totalW, coreW, uprightX, uprightH, uprightT, baseY,
    lowerBarY, midBarY, upperBarY, rMainTube, rGuardTube, rBolt, rShackle, rDrum,
    wingOuterX, wingSweepZ, bracketBackZ, skidH, winchY, lightbarY
  });

  const matFrame = makeMat('mat_bullbar_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bullbar_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_bullbar_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matShackle = makeMat('mat_bullbar_shackle', 'metal_hardware', {
    color: pal.shackle, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_bullbar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matGlass = makeMat('mat_bullbar_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLedMain = makeMat('mat_bullbar_led_main', 'emissive_core', {
    color: ledMainHex, roughness: 0.12, metalness: 0.14,
    emissive: ledMainHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledMainHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledMainHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedAlt = makeMat('mat_bullbar_led_alt', 'emissive_core', {
    color: ledAltHex, roughness: 0.12, metalness: 0.14,
    emissive: ledAltHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledAltHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledAltHex, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_matte;
    const mainHex = rHex(applied.accentColor, p.ledMain);
    if (matByName.mat_bullbar_frame) matByName.mat_bullbar_frame.color.set(p.frame);
    if (matByName.mat_bullbar_trim) matByName.mat_bullbar_trim.color.set(p.trim);
    if (matByName.mat_bullbar_hardware) matByName.mat_bullbar_hardware.color.set(p.hardware);
    if (matByName.mat_bullbar_shackle) matByName.mat_bullbar_shackle.color.set(p.shackle);
    if (matByName.mat_bullbar_rubber) matByName.mat_bullbar_rubber.color.set(p.rubber);
    if (matByName.mat_bullbar_led_main) {
      matByName.mat_bullbar_led_main.color.set(mainHex);
      setDayEmissive(matByName.mat_bullbar_led_main, mainHex, 0.18);
      setNightEmissive(matByName.mat_bullbar_led_main, mainHex, 1.45);
    }
    if (matByName.mat_bullbar_led_alt) {
      matByName.mat_bullbar_led_alt.color.set(p.ledAlt);
      setDayEmissive(matByName.mat_bullbar_led_alt, p.ledAlt, 0.16);
      setNightEmissive(matByName.mat_bullbar_led_alt, p.ledAlt, 1.35);
    }
  });

  const uprightPts = [
    [-0.12 * S, 0.0],
    [0.06 * S, 0.0],
    [0.145 * S, 0.16 * S],
    [0.155 * S, 0.42 * S],
    [0.085 * S, L.uprightH],
    [-0.035 * S, L.uprightH],
    [-0.075 * S, 0.44 * S],
    [-0.12 * S, 0.16 * S]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uprightPts, L.uprightT, 0.009 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const padBaseGeo = makeRoundedBox(L.uprightT + 0.014 * S, 0.36 * S, 0.036 * S, 0.010 * S, 2, 2.5);
  const padRibGeo = makeRoundedBox(L.uprightT + 0.020 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.13 * S, 0.18 * S, 0.008 * S, 1, 2.8));
  const rearFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.15 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const gussetPts = [
    [-0.09 * S, 0.0],
    [0.04 * S, 0.0],
    [0.04 * S, 0.11 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.014 * S], [L.rBolt * 0.7, 0.018 * S], [0, 0.018 * S]
  ], 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const ux = sx * L.uprightX;

    const upright = markNamedPart(makeMesh(`bullbar_upright_${tag}`, uprightGeo, matFrame));
    upright.position.set(ux, L.baseY, 0);
    animGroup.add(upright);

    const pad = markNamedPart(makeMesh(`push_pad_${tag}`, padBaseGeo, matRubber));
    pad.position.set(ux, L.baseY + 0.31 * S, 0.152 * S);
    pad.rotation.x = -0.06;
    animGroup.add(pad);

    for (let ri = 0; ri < 5; ri++) {
      const rib = makeMesh(`push_pad_rib_${tag}_${ri}`, padRibGeo, matRubber);
      rib.position.set(ux, L.baseY + 0.175 * S + ri * 0.068 * S, 0.170 * S - ri * 0.004 * S);
      rib.rotation.x = -0.06;
      animGroup.add(rib);
    }

    const rBracket = markNamedPart(makeMesh(`rear_bracket_${tag}`, rearBracketGeo, matFrame));
    rBracket.position.set(ux, L.baseY + 0.105 * S, L.bracketBackZ + 0.09 * S);
    animGroup.add(rBracket);

    const rFlange = makeMesh(`rear_flange_${tag}`, rearFlangeGeo, matTrim);
    rFlange.position.set(ux, L.baseY + 0.105 * S, L.bracketBackZ);
    animGroup.add(rFlange);

    const gusset = makeMesh(`rear_gusset_${tag}`, gussetGeo, matTrim);
    gusset.position.set(ux, L.baseY + 0.165 * S, -0.11 * S);
    animGroup.add(gusset);

    for (const [bi, bxOff, byOff] of [[0, -0.032, 0.042], [1, 0.032, 0.042], [2, -0.032, -0.042], [3, 0.032, -0.042]]) {
      const bolt = makeMesh(`rear_bolt_${tag}_${bi}`, boltGeo, matHardware);
      bolt.rotation.x = -Math.PI / 2;
      bolt.position.set(ux + bxOff * S, L.baseY + 0.105 * S + byOff * S, L.bracketBackZ - 0.010 * S);
      animGroup.add(bolt);
    }

    const sideBolt = makeMesh(`upright_bolt_${tag}_${sideIdx}`, boltGeo, matHardware);
    sideBolt.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    sideBolt.position.set(ux + sx * (L.uprightT * 0.5 - 0.002 * S), L.baseY + 0.50 * S, 0.03 * S);
    animGroup.add(sideBolt);
  }
  uprightGeo.dispose(); padBaseGeo.dispose(); padRibGeo.dispose();
  rearBracketGeo.dispose(); rearFlangeGeo.dispose(); gussetGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rMainTube + 0.011 * S, -0.016 * S], [L.rMainTube + 0.013 * S, 0],
    [L.rMainTube + 0.011 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const barSpecs = [
    ['upper_crossbar', L.upperBarY, 0.025 * S, L.rMainTube, matFrame],
    ['mid_crossbar', L.midBarY, 0.088 * S, L.rMainTube * 0.92, matTrim],
    ['lower_crossbar', L.lowerBarY, 0.095 * S, L.rMainTube * 1.05, matFrame]
  ];
  for (const [bName, by, bz, br, bMat] of barSpecs) {
    const barGeo = makeTaperedTube([
      [-L.uprightX - 0.012 * S, by, bz],
      [0, by, bz + 0.018 * S],
      [L.uprightX + 0.012 * S, by, bz]
    ], br, { tubularSeg: 14, radialSeg: 12, capEnds: true });
    const barMesh = markNamedPart(makeMesh(bName, barGeo, bMat));
    animGroup.add(barMesh);
    barGeo.dispose();

    for (const sx of [-1, 1]) {
      const collar = makeMesh(`${bName}_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matHardware);
      collar.rotation.z = Math.PI / 2;
      collar.position.set(sx * (L.uprightX - L.uprightT * 0.5 - 0.008 * S), by, bz + 0.004 * S);
      animGroup.add(collar);
    }
  }
  collarGeo.dispose();

  const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW + 0.06 * S, 0.055 * S, 0.048 * S, 0.009 * S, 1, 2.8));
  const rearTie = markNamedPart(makeMesh('rear_tie_beam', rearTieGeo, matFrame));
  rearTie.position.set(0, L.baseY + 0.095 * S, L.bracketBackZ + 0.075 * S);
  animGroup.add(rearTie);
  rearTieGeo.dispose();

  const skidW = L.coreW - L.uprightT - 0.016 * S;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.skidH, 0.032 * S, 0.008 * S, 2, 2.8));
  const skidMesh = markNamedPart(makeMesh('lower_skid_plate', skidGeo, matTrim));
  skidMesh.position.set(0, L.baseY + L.skidH * 0.44, 0.088 * S);
  skidMesh.rotation.x = -0.34;
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const ventGeo = makeRoundedBox(skidW * 0.22, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  for (const [vi, vx] of [-skidW * 0.28, 0, skidW * 0.28].entries()) {
    const vent = makeMesh(`skid_vent_${vi}`, ventGeo, matRubber);
    vent.position.set(vx, L.baseY + L.skidH * 0.28, 0.112 * S);
    vent.rotation.x = -0.34;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_bullbar_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HD-4X4 PUSH', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('skid_spec_plate', skidMesh, matHazardDecal, [skidW * 0.54, L.skidH * 0.38], {
    face: '+z',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasWinchKit) {
    const trayW = L.coreW - L.uprightT - 0.012 * S;
    const trayGeo = makeRecessedPanel(trayW, 0.064 * S, 0.18 * S, 0.026 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('winch_cradle_tray', trayGeo, matFrame));
    trayMesh.position.set(0, L.winchY - 0.042 * S, 0.015 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, -0.12 * S], [L.rDrum * 1.18, -0.12 * S], [L.rDrum * 1.18, -0.102 * S],
      [L.rDrum, -0.102 * S], [L.rDrum * 1.03, -0.05 * S], [L.rDrum, 0],
      [L.rDrum * 1.03, 0.05 * S], [L.rDrum, 0.102 * S],
      [L.rDrum * 1.18, 0.102 * S], [L.rDrum * 1.18, 0.12 * S], [0, 0.12 * S]
    ], 18);
    const drumMesh = markNamedPart(makeMesh('winch_cable_drum', drumGeo, matHardware));
    drumMesh.rotation.z = Math.PI / 2;
    drumMesh.position.set(0, L.winchY + 0.024 * S, 0.012 * S);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const motorGeo = makeLatheProfile([
      [0, -0.065 * S], [0.052 * S, -0.065 * S], [0.058 * S, -0.048 * S],
      [0.058 * S, 0.048 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]
    ], 14);
    const motorMesh = markNamedPart(makeMesh('winch_motor_housing', motorGeo, matFrame));
    motorMesh.rotation.z = Math.PI / 2;
    motorMesh.position.set(0.175 * S, L.winchY + 0.024 * S, 0.012 * S);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const gearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.108 * S, 0.108 * S, 0.016 * S, 2, 2.6));
    const gearMesh = makeMesh('winch_gearbox_r', gearGeo, matTrim);
    gearMesh.position.set(-0.158 * S, L.winchY + 0.024 * S, 0.012 * S);
    animGroup.add(gearMesh);
    gearGeo.dispose();

    const fairleadGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.088 * S, 0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }));
    const fairlead = markNamedPart(makeMesh('winch_roller_fairlead', fairleadGeo, matTrim));
    fairlead.position.set(0, L.winchY + 0.016 * S, 0.118 * S);
    animGroup.add(fairlead);
    fairleadGeo.dispose();

    const rollerGeo = makeLatheProfile([
      [0, -0.082 * S], [0.013 * S, -0.082 * S], [0.013 * S, 0.082 * S], [0, 0.082 * S]
    ], 10);
    for (const [ri, ry] of [-0.024 * S, 0.024 * S].entries()) {
      const roller = makeMesh(`fairlead_roller_${ri}`, rollerGeo, matHardware);
      roller.rotation.z = Math.PI / 2;
      roller.position.set(0, L.winchY + 0.016 * S + ry, 0.132 * S);
      animGroup.add(roller);
    }
    rollerGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.062 * S, 0.007 * S, 1, 2.8));
    const shackleGeo = new THREE.TorusGeometry(L.rShackle, 0.010 * S, 8, 16);
    const pinGeo = makeLatheProfile([[0, -0.036 * S], [0.009 * S, -0.036 * S], [0.009 * S, 0.036 * S], [0, 0.036 * S]], 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const shx = sx * (L.uprightX * 0.64);
      const tab = makeMesh(`recovery_tab_${tag}`, tabGeo, matFrame);
      tab.position.set(shx, L.lowerBarY - 0.042 * S, 0.125 * S);
      animGroup.add(tab);

      const shackle = markNamedPart(makeMesh(`recovery_shackle_${tag}`, shackleGeo, matShackle));
      shackle.rotation.y = Math.PI / 2;
      shackle.position.set(shx, L.lowerBarY - 0.078 * S, 0.146 * S);
      animGroup.add(shackle);

      const pin = makeMesh(`shackle_pin_${tag}`, pinGeo, matHardware);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(shx, L.lowerBarY - 0.056 * S, 0.146 * S);
      animGroup.add(pin);
    }
    tabGeo.dispose(); shackleGeo.dispose(); pinGeo.dispose();
  }

  if (hasBrushGuards) {
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.max(0.14 * S, L.wingOuterX - L.uprightX - 0.08 * S), 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.8));
    const fogHousingGeo = makeRecessedPanel(0.115 * S, 0.082 * S, 0.068 * S, 0.014 * S, 0.028 * S, 0.007 * S, { upAxis: '+z' });
    const fogCoreGeo = makeRoundedBox(0.082 * S, 0.050 * S, 0.016 * S, 0.005 * S, 1, 2.6);
    const fogLensGeo = makeRoundedBox(0.086 * S, 0.054 * S, 0.008 * S, 0.003 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xIn = sx * (L.uprightX - 0.012 * S);
      const xMid = sx * (L.uprightX + (L.wingOuterX - L.uprightX) * 0.56);
      const xOut = sx * L.wingOuterX;
      const xEnd = sx * (L.wingOuterX - 0.035 * S);

      const upperWingPts = [
        [xIn, L.upperBarY - 0.055 * S, 0.032 * S],
        [xMid, L.upperBarY - 0.060 * S, 0.022 * S],
        [xOut, L.upperBarY - 0.075 * S, -0.045 * S],
        [xEnd, L.upperBarY - 0.085 * S, L.wingSweepZ]
      ];
      const upperWingGeo = makeTaperedTube(upperWingPts, L.rGuardTube, { tubularSeg: 16, radialSeg: 10, capEnds: true });
      const upperWing = markNamedPart(makeMesh(`brush_guard_upper_${tag}`, upperWingGeo, matFrame));
      animGroup.add(upperWing);
      upperWingGeo.dispose();

      const lowerWingPts = [
        [xIn, L.lowerBarY + 0.025 * S, 0.075 * S],
        [xMid, L.lowerBarY + 0.020 * S, 0.052 * S],
        [xOut, L.lowerBarY + 0.015 * S, -0.035 * S],
        [xEnd, L.lowerBarY + 0.015 * S, L.wingSweepZ]
      ];
      const lowerWingGeo = makeTaperedTube(lowerWingPts, L.rGuardTube * 1.08, { tubularSeg: 16, radialSeg: 10, capEnds: true });
      const lowerWing = markNamedPart(makeMesh(`brush_guard_lower_${tag}`, lowerWingGeo, matFrame));
      animGroup.add(lowerWing);
      lowerWingGeo.dispose();

      makeStrutBetween(
        `brush_guard_post_${tag}`,
        [xEnd, L.lowerBarY + 0.015 * S, L.wingSweepZ],
        [xEnd, L.upperBarY - 0.085 * S, L.wingSweepZ],
        L.rGuardTube * 0.96,
        matFrame,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      );

      makeStrutBetween(
        `brush_guard_corner_${tag}`,
        [xOut * 0.985, L.lowerBarY + 0.016 * S, -0.032 * S],
        [xOut * 0.985, L.upperBarY - 0.074 * S, -0.042 * S],
        L.rGuardTube * 0.84,
        matTrim,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      );

      const slatX = sx * (L.uprightX + (L.wingOuterX - L.uprightX) * 0.48);
      for (const [si, sy] of [L.lowerBarY + 0.14 * S, L.lowerBarY + 0.24 * S].entries()) {
        const slat = makeMesh(`headlight_slat_${tag}_${si}`, slatGeo, matTrim);
        slat.position.set(slatX, sy, 0.024 * S);
        slat.rotation.y = -sx * 0.16;
        animGroup.add(slat);
      }

      const fogX = sx * (L.uprightX + (L.wingOuterX - L.uprightX) * 0.42);
      const fogY = L.lowerBarY + 0.074 * S;
      const fogZ = 0.042 * S;
      const fogPod = markNamedPart(makeMesh(`fog_pod_${tag}`, fogHousingGeo, matFrame));
      fogPod.position.set(fogX, fogY, fogZ);
      fogPod.rotation.y = -sx * 0.14;
      animGroup.add(fogPod);

      const fogCore = makeMesh(`fog_core_${tag}`, fogCoreGeo, matLedMain, false);
      fogCore.position.set(fogX + sx * 0.002 * S, fogY, fogZ + 0.018 * S);
      fogCore.rotation.y = -sx * 0.14;
      animGroup.add(fogCore);

      const fogLens = makeMesh(`fog_lens_${tag}`, fogLensGeo, matGlass, false);
      fogLens.position.set(fogX + sx * 0.004 * S, fogY, fogZ + 0.034 * S);
      fogLens.rotation.y = -sx * 0.14;
      animGroup.add(fogLens);
    }
    slatGeo.dispose(); fogHousingGeo.dispose(); fogCoreGeo.dispose(); fogLensGeo.dispose();
  }

  const lbW = Math.min(L.coreW * 0.72, 0.56 * S);
  const lbH = 0.068 * S;
  const lbD = 0.076 * S;
  const lbHousingGeo = makeRecessedPanel(lbW, lbH, lbD, 0.012 * S, 0.024 * S, 0.007 * S, { upAxis: '+z' });
  const lbHousing = markNamedPart(makeMesh('top_lightbar_housing', lbHousingGeo, matFrame));
  lbHousing.position.set(0, L.lightbarY, 0.036 * S);
  animGroup.add(lbHousing);
  lbHousingGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clampMesh = makeMesh(`lightbar_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
    clampMesh.position.set(sx * (lbW * 0.34), L.upperBarY + L.rMainTube * 0.82, 0.036 * S);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  const finGeo = makeRoundedBox(lbW * 0.88, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`lightbar_heatsink_${fi}`, finGeo, matTrim);
    fin.position.set(0, L.lightbarY - 0.018 * S + fi * 0.018 * S, 0.036 * S - lbD * 0.5 - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const cellW = (lbW - 0.044 * S) / 4;
  const cellGeo = makeRoundedBox(cellW * 0.84, lbH * 0.58, 0.014 * S, 0.004 * S, 1, 2.6);
  for (let ci = 0; ci < 4; ci++) {
    const cx = -lbW * 0.5 + 0.022 * S + cellW * (ci + 0.5);
    const cellMat = ci < 2 ? matLedMain : matLedAlt;
    const cell = makeMesh(`lightbar_led_${ci}`, cellGeo, cellMat, false);
    cell.position.set(cx, L.lightbarY, 0.036 * S + lbD * 0.5 - 0.018 * S);
    animGroup.add(cell);
  }
  cellGeo.dispose();

  const lbLensGeo = makeRoundedBox(lbW - 0.022 * S, lbH - 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const lbLens = markNamedPart(makeMesh('top_lightbar_lens', lbLensGeo, matGlass, false));
  lbLens.position.set(0, L.lightbarY, 0.036 * S + lbD * 0.5 - 0.002 * S);
  animGroup.add(lbLens);
  lbLensGeo.dispose();

  const antTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const antTab = markNamedPart(makeMesh('comms_antenna_tab', antTabGeo, matTrim));
  antTab.position.set(L.uprightX + 0.014 * S, L.baseY + L.uprightH - 0.014 * S, 0.012 * S);
  animGroup.add(antTab);
  antTabGeo.dispose();

  const springGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.014 * S], [0.012 * S, 0.022 * S],
    [0.016 * S, 0.034 * S], [0.012 * S, 0.046 * S], [0.015 * S, 0.056 * S], [0, 0.058 * S]
  ], 10);
  const springMesh = makeMesh('comms_antenna_spring', springGeo, matHardware);
  springMesh.position.set(L.uprightX + 0.024 * S, L.baseY + L.uprightH - 0.008 * S, 0.012 * S);
  animGroup.add(springMesh);
  springGeo.dispose();

  const whipGeo = makeTaperedTube([
    [L.uprightX + 0.024 * S, L.baseY + L.uprightH + 0.044 * S, 0.012 * S],
    [L.uprightX + 0.028 * S, L.baseY + L.uprightH + 0.16 * S, -0.004 * S],
    [L.uprightX + 0.034 * S, L.baseY + L.uprightH + 0.27 * S, -0.026 * S]
  ], [0.008 * S, 0.006 * S, 0.005 * S], { tubularSeg: 10, radialSeg: 8, capEnds: true });
  const whipMesh = markNamedPart(makeMesh('comms_antenna_whip', whipGeo, matRubber));
  animGroup.add(whipMesh);
  whipGeo.dispose();

  boltGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.lightbarY + lbH * 0.5, 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.winchY + 0.02 * S, 0.145 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.baseY + 0.105 * S, L.bracketBackZ], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bullbar_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}