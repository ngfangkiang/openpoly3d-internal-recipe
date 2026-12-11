// Asset: bracket_security_camera | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted pan/tilt surveillance camera with articulated bracket, recessed IR optics & armored conduit
export const meta = {
  id: 'bracket_security_camera',
  name: 'Bracket Security Camera',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'pan_tilt_surveillance', 'stealth_trigger', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['security', 'camera', 'cctv', 'surveillance', 'stealth', 'trigger', 'wall', 'industrial', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Optical lens front center for attaching detection vision cones or laser scan VFX',
    port_a: 'Bottom wall-plate conduit port for routing power or data cables along the wall'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'security_white',
      options: ['security_white', 'tactical_matte', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bracketLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.22,
      max: 0.50,
      step: 0.02
    },
    hasWeatherHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTelemetryAntenna: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard CCTV Unit',
      values: { colorway: 'security_white', accentColor: '', bracketLength: 0.34, hasWeatherHood: true, hasTelemetryAntenna: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Cam',
      values: { colorway: 'tactical_matte', accentColor: '', bracketLength: 0.22, hasWeatherHood: false, hasTelemetryAntenna: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Extended Hazard Cam',
      values: { colorway: 'hazard_amber', accentColor: '', bracketLength: 0.50, hasWeatherHood: true, hasTelemetryAntenna: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Vision Alert',
      values: { colorway: 'tactical_matte', accentColor: '#FF2A4B', bracketLength: 0.38, hasWeatherHood: true, hasTelemetryAntenna: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Telemetry Patrol Unit',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', bracketLength: 0.44, hasWeatherHood: false, hasTelemetryAntenna: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_keypad_terminal',
    'wall_alarm_strobe_siren',
    'laser_tripwire_emitter',
    'junction_breaker_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['security_white', 'tactical_matte', 'hazard_amber'], 'security_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bracketLength = clamp(options.bracketLength, 0.22, 0.50, 0.34);
  const hasWeatherHood = options.hasWeatherHood !== undefined ? Boolean(options.hasWeatherHood) : true;
  const hasTelemetryAntenna = options.hasTelemetryAntenna !== undefined ? Boolean(options.hasTelemetryAntenna) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bracketLength, hasWeatherHood, hasTelemetryAntenna, nightMode, scale: scaleVal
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
    security_white: { body: '#DDE3EA', hood: '#EEF2F6', bracket: '#4A525E', hardware: '#B8C4D0', rubber: '#262B33', led: '#FF3B4E', ir: '#FF2442' },
    tactical_matte: { body: '#3B424D', hood: '#2C313A', bracket: '#252A32', hardware: '#8E9AA8', rubber: '#1C2026', led: '#FF3B4E', ir: '#FF1E3C' },
    hazard_amber:   { body: '#E09B2D', hood: '#333942', bracket: '#3A414A', hardware: '#C8D0D8', rubber: '#232830', led: '#00E5FF', ir: '#FF3B4E' }
  };
  const pal = PALETTES[colorway] || PALETTES.security_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const irHex = resolveHex(accentColor, pal.ir);

  const S = scaleVal;
  const plateW = 0.175 * S;
  const plateH = 0.235 * S;
  const plateD = 0.032 * S;
  const gasketD = 0.010 * S;
  const armW = 0.068 * S;
  const armH = 0.056 * S;
  const armY = 0.025 * S;
  const armTipZ = plateD + bracketLength * S;
  const rDrum = 0.046 * S;
  const drumH = 0.052 * S;
  const panY = armY + armH * 0.5 + drumH;
  const yokeBaseH = 0.024 * S;
  const yokeThick = 0.020 * S;
  const yokeClear = 0.012 * S;
  const bodyW = 0.148 * S;
  const bodyH = 0.128 * S;
  const bodyL = 0.265 * S;
  const bodyCenterZ = 0.028 * S;
  const tiltRelY = yokeBaseH + bodyH * 0.62;
  const bezelD = 0.034 * S;
  const rLensOuter = 0.044 * S;
  const rLensGlass = 0.034 * S;
  const lensLen = 0.048 * S;
  const bodyFrontZ = bodyCenterZ + bodyL * 0.5;
  const bodyRearZ = bodyCenterZ - bodyL * 0.5;
  const lensFrontZ = bodyFrontZ + bezelD * 0.65 + lensLen;
  const tiltPreviewRad = 0.30;

  const L = strictLayout({
    S, plateW, plateH, plateD, gasketD,
    armW, armH, armY, armTipZ,
    rDrum, drumH, panY,
    yokeBaseH, yokeThick, yokeClear,
    bodyW, bodyH, bodyL, bodyCenterZ, tiltRelY,
    bezelD, rLensOuter, rLensGlass, lensLen,
    bodyFrontZ, bodyRearZ, lensFrontZ, tiltPreviewRad,
    hasWeatherHood, hasTelemetryAntenna
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
    weathering: roleProfile.weatheringPreset
  });
  const matHood = makeMat('mat_cam_hood', 'primary_surface', {
    color: pal.hood, roughness: 0.38, metalness: 0.10,
    weathering: roleProfile.weatheringPreset
  });
  const matBracket = makeMat('mat_cam_bracket', 'secondary_trim', {
    color: pal.bracket, roughness: 0.68, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matHardware = makeMat('mat_cam_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLensDark = makeMat('mat_cam_lens_dark', 'metal_hardware', {
    color: '#1E232B', roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.09, metalness: 0.18,
    transparent: true, opacity: 0.44, depthWrite: false,
    hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.08
  });
  const matLed = makeMat('mat_cam_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matIr = makeMat('mat_cam_ir', 'emissive_core', {
    color: '#3A1820', roughness: 0.16, metalness: 0.12,
    emissive: irHex, emissiveIntensity: nightMode ? 1.45 : 0.05,
    dayEmissive: irHex, dayEmissiveIntensity: 0.05,
    nightEmissive: irHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.security_white;
    const lHex = rHex(applied.accentColor, p.led);
    const iHex = rHex(applied.accentColor, p.ir);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_hood) matByName.mat_cam_hood.color.set(p.hood);
    if (matByName.mat_cam_bracket) matByName.mat_cam_bracket.color.set(p.bracket);
    if (matByName.mat_cam_hardware) matByName.mat_cam_hardware.color.set(p.hardware);
    if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
    if (matByName.mat_cam_led) {
      matByName.mat_cam_led.color.set(lHex);
      setDayEmissive(matByName.mat_cam_led, lHex, 0.35);
      setNightEmissive(matByName.mat_cam_led, lHex, 1.65);
    }
    if (matByName.mat_cam_ir) {
      setDayEmissive(matByName.mat_cam_ir, iHex, 0.05);
      setNightEmissive(matByName.mat_cam_ir, iHex, 1.45);
    }
  });

  // --- 1. Wall Mounting Plate, Gasket, Bolts & Conduit (animGroup) ---
  const wallGasketGeo = makeRoundedBox(L.plateW + 0.016 * S, L.plateH + 0.016 * S, L.gasketD, 0.014 * S, 2, 2.4);
  const wallGasket = makeMesh('wall_gasket', wallGasketGeo, matRubber);
  wallGasket.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(wallGasket);
  wallGasketGeo.dispose();

  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, 2.35));
  const wallPlate = markNamedPart(makeMesh('wall_mount_plate', wallPlateGeo, matBracket));
  wallPlate.position.set(0, 0, L.plateD * 0.5 + 0.002 * S);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const rBolt = 0.011 * S;
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.014 * S, 6));
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.plateW * 0.5 - 0.028 * S), sy * (L.plateH * 0.5 - 0.028 * S), L.plateD + 0.006 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const conduitBossGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.012 * S], [0.016 * S, 0.024 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const conduitBoss = makeMesh('conduit_port_collar', conduitBossGeo, matHardware);
  conduitBoss.position.set(0, -L.plateH * 0.5 - 0.026 * S, L.plateD * 0.55);
  animGroup.add(conduitBoss);
  conduitBossGeo.dispose();

  // --- 2. Cantilevered Support Arm & Gusset Web ---
  const armLenActual = L.armTipZ - L.plateD * 0.45;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, armLenActual, 0.012 * S, 2, 2.4));
  const armMesh = markNamedPart(makeMesh('bracket_arm', armGeo, matBracket));
  armMesh.position.set(0, L.armY, L.plateD * 0.45 + armLenActual * 0.5);
  animGroup.add(armMesh);
  armGeo.dispose();

  const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.024 * S, L.armH + 0.024 * S, 0.030 * S, 0.010 * S, 2, 2.4));
  const armCollar = makeMesh('arm_root_collar', armCollarGeo, matHardware);
  armCollar.position.set(0, L.armY, L.plateD + 0.010 * S);
  animGroup.add(armCollar);
  armCollarGeo.dispose();

  const gussetLen = Math.min(armLenActual * 0.68, 0.20 * S);
  const gussetH = 0.092 * S;
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [gussetLen, 0],
    [gussetLen * 0.22, -gussetH * 0.68],
    [0, -gussetH]
  ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const gusset = markNamedPart(makeMesh('bracket_gusset_web', gussetGeo, matBracket));
  gusset.position.set(0, L.armY - L.armH * 0.32, L.plateD * 0.65);
  animGroup.add(gusset);
  gussetGeo.dispose();

  const conduitTubeGeo = makeTaperedTube([
    [0, -L.plateH * 0.34, L.plateD * 0.72],
    [0, L.armY - L.armH * 0.95, L.plateD + gussetLen * 0.45],
    [0, L.armY - L.armH * 0.72, L.armTipZ - 0.032 * S],
    [0, L.armY - L.armH * 0.15, L.armTipZ - 0.018 * S]
  ], 0.011 * S, 16, 8, { capEnds: true });
  const conduitTube = makeMesh('arm_power_conduit', conduitTubeGeo, matRubber);
  animGroup.add(conduitTube);
  conduitTubeGeo.dispose();

  const tipHubGeo = makeLatheProfile([
    [0, 0], [L.rDrum * 1.08, 0], [L.rDrum * 1.12, L.armH * 0.25],
    [L.rDrum * 1.12, L.armH * 0.95], [L.rDrum * 0.95, L.armH * 1.08], [0, L.armH * 1.08]
  ], 16);
  const tipHub = makeMesh('arm_tip_boss', tipHubGeo, matBracket);
  tipHub.position.set(0, L.armY - L.armH * 0.52, L.armTipZ);
  animGroup.add(tipHub);
  tipHubGeo.dispose();

  const bracketParts = [wallGasket, wallPlate, armMesh, armCollar, gusset, tipHub];

  // --- 3. Pan Pivot (turret_yaw_pivot) & Swivel Yoke ---
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.panY, L.armTipZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-75, 75] },
    idleMotion: { swayAmpDeg: 45, swayHz: 0.16 }
  }));
  const yawOffset = makeOffsetGroup(turretYawPivot, 'camera_yaw_offset', { rot: [0, 0, 0] });

  const panDrumGeo = makeLatheProfile([
    [0, -L.drumH - 0.012 * S], [L.rDrum * 0.84, -L.drumH - 0.012 * S],
    [L.rDrum, -L.drumH * 0.85], [L.rDrum, -L.drumH * 0.15],
    [L.rDrum * 1.06, -0.004 * S], [L.rDrum * 1.06, 0.008 * S], [0, 0.008 * S]
  ], 16);
  const panDrum = markNamedPart(makeMesh('pan_turret_drum', panDrumGeo, matHardware));
  yawOffset.add(panDrum);
  panDrumGeo.dispose();

  const yokeSpanW = L.bodyW + (L.yokeClear + L.yokeThick) * 2;
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeSpanW, L.yokeBaseH, 0.064 * S, 0.008 * S, 2, 2.3));
  const yokeBase = markNamedPart(makeMesh('tilt_yoke_base', yokeBaseGeo, matBracket));
  yokeBase.position.set(0, L.yokeBaseH * 0.5, 0);
  yawOffset.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekH = L.tiltRelY + 0.022 * S;
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThick, cheekH, 0.056 * S, 0.008 * S, 2, 2.3));
  const rKnob = 0.018 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.75, 0], [rKnob, 0.006 * S], [rKnob, 0.020 * S], [rKnob * 0.82, 0.024 * S], [0, 0.024 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const cx = sx * (L.bodyW * 0.5 + L.yokeClear + L.yokeThick * 0.5);
    const cheek = makeMesh(`yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBracket);
    cheek.position.set(cx, cheekH * 0.5 + L.yokeBaseH * 0.25, 0);
    yawOffset.add(cheek);

    const knob = makeMesh(`tilt_tension_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matHardware);
    knob.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    knob.position.set(cx + sx * (L.yokeThick * 0.42), L.tiltRelY, 0);
    yawOffset.add(knob);
  }
  cheekGeo.dispose();
  knobGeo.dispose();

  // --- 4. Tilt Pivot (camera_pitch_pivot) & Camera Housing ---
  const cameraPitchPivot = markNamedPart(mountPivotAtLocal('camera_pitch_pivot', yawOffset, [0, L.tiltRelY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 55] }
  }));
  const pitchOffset = makeOffsetGroup(cameraPitchPivot, 'camera_pitch_offset', { rot: [L.tiltPreviewRad, 0, 0] });

  const trunnionShaft = makeStrutBetween(
    'tilt_trunnion_axle',
    [-(L.bodyW * 0.5 + L.yokeClear + L.yokeThick * 0.5), 0, 0],
    [(L.bodyW * 0.5 + L.yokeClear + L.yokeThick * 0.5), 0, 0],
    0.014 * S,
    matHardware,
    { embed: 0.006 * S, radialSeg: 10, parent: pitchOffset }
  );

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyL, 0.022 * S, 2, 2.35, 0.96));
  const bodyMesh = markNamedPart(makeMesh('camera_housing', bodyGeo, matBody));
  bodyMesh.position.set(0, 0, L.bodyCenterZ);
  pitchOffset.add(bodyMesh);
  bodyGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.bodyH + 0.012 * S, 0.036 * S, 0.012 * S, 2, 2.35));
  const trimBand = makeMesh('camera_mid_band', trimBandGeo, matBracket);
  trimBand.position.set(0, 0, L.bodyCenterZ - 0.035 * S);
  pitchOffset.add(trimBand);
  trimBandGeo.dispose();

  // --- 5. Recessed Front Face, Optical Lens Barrel & IR LED Ring ---
  const bezelGeo = makeRecessedPanel(L.bodyW * 0.90, L.bodyH * 0.88, L.bezelD, 0.016 * S, L.bezelD * 0.65, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('camera_front_bezel', bezelGeo, matLensDark));
  bezelMesh.position.set(0, 0, L.bodyFrontZ + L.bezelD * 0.35);
  pitchOffset.add(bezelMesh);
  bezelGeo.dispose();

  const lensBarrelGeo = makeLatheProfile([
    [0, 0],
    [L.rLensOuter * 1.08, 0],
    [L.rLensOuter * 1.08, L.lensLen * 0.35],
    [L.rLensOuter * 0.98, L.lensLen * 0.42],
    [L.rLensOuter * 0.98, L.lensLen * 0.88],
    [L.rLensOuter * 0.88, L.lensLen],
    [L.rLensGlass * 0.92, L.lensLen],
    [L.rLensGlass * 0.84, L.lensLen * 0.72],
    [0, L.lensLen * 0.72]
  ], 18);
  lensBarrelGeo.rotateX(Math.PI / 2);
  const lensBarrel = markNamedPart(makeMesh('camera_lens_barrel', lensBarrelGeo, matLensDark));
  lensBarrel.position.set(0, -0.006 * S, L.bodyFrontZ + L.bezelD * 0.50);
  pitchOffset.add(lensBarrel);
  lensBarrelGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, 0], [L.rLensOuter * 1.05, 0], [L.rLensOuter * 1.05, 0.014 * S], [0, 0.014 * S]
  ], 18);
  focusRingGeo.rotateX(Math.PI / 2);
  const focusRing = makeMesh('lens_focus_ring', focusRingGeo, matHardware);
  focusRing.position.set(0, -0.006 * S, L.bodyFrontZ + L.bezelD * 0.50 + L.lensLen * 0.45);
  pitchOffset.add(focusRing);
  focusRingGeo.dispose();

  const opticCoreGeo = new THREE.SphereGeometry(L.rLensGlass * 0.84, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
  opticCoreGeo.rotateX(Math.PI / 2);
  const opticCore = makeMesh('lens_aperture_core', opticCoreGeo, matRubber, false);
  opticCore.position.set(0, -0.006 * S, L.lensFrontZ - 0.018 * S);
  pitchOffset.add(opticCore);
  opticCoreGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLensGlass * 0.92, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
  lensGlassGeo.scale(1, 1, 0.42);
  lensGlassGeo.rotateX(Math.PI / 2);
  const lensGlass = markNamedPart(makeMesh('camera_lens_glass', lensGlassGeo, matGlass, false));
  lensGlass.position.set(0, -0.006 * S, L.lensFrontZ - 0.008 * S);
  pitchOffset.add(lensGlass);
  lensGlassGeo.dispose();

  const rIrLed = 0.0048 * S;
  const irLedGeo = new THREE.SphereGeometry(rIrLed, 8, 6);
  const rIrRing = L.rLensOuter * 0.93;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const irMesh = makeMesh(`ir_led_${i + 1}`, irLedGeo, matIr, false);
    irMesh.position.set(
      Math.cos(ang) * rIrRing,
      -0.006 * S + Math.sin(ang) * rIrRing,
      L.bodyFrontZ + L.bezelD * 0.65 + 0.004 * S
    );
    pitchOffset.add(irMesh);
  }
  irLedGeo.dispose();

  const tallyBezelGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const tallyBezel = makeMesh('status_led_bezel', tallyBezelGeo, matHardware);
  tallyBezel.position.set(-L.bodyW * 0.28, L.bodyH * 0.34, L.bodyFrontZ + L.bezelD * 0.68);
  pitchOffset.add(tallyBezel);
  tallyBezelGeo.dispose();

  const tallyLedGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const tallyLed = markNamedPart(makeMesh('status_tally_led', tallyLedGeo, matLed, false));
  tallyLed.position.set(-L.bodyW * 0.28, L.bodyH * 0.34, L.bodyFrontZ + L.bezelD * 0.76);
  pitchOffset.add(tallyLed);
  tallyLedGeo.dispose();

  // --- 6. Top Vents, Rear Heatsink Fins & Armored Pigtail (Top & Back-3/4 Polish) ---
  const ventGeo = makeRoundedBox(L.bodyW * 0.56, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.6);
  for (const [vi, vz] of [[1, -0.028 * S], [2, 0.010 * S], [3, 0.048 * S]]) {
    const vent = makeMesh(`top_vent_louver_${vi}`, ventGeo, matBracket);
    vent.position.set(0, L.bodyH * 0.5 + 0.002 * S, L.bodyCenterZ + vz);
    pitchOffset.add(vent);
  }
  ventGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  for (let fi = 0; fi < 5; fi++) {
    const fy = (-0.036 + fi * 0.018) * S;
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matBracket);
    fin.position.set(0, fy, L.bodyRearZ - 0.006 * S);
    pitchOffset.add(fin);
  }
  finGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  glandGeo.rotateX(-Math.PI / 2);
  const rearGland = makeMesh('rear_cable_gland', glandGeo, matHardware);
  rearGland.position.set(0, -L.bodyH * 0.28, L.bodyRearZ - 0.004 * S);
  pitchOffset.add(rearGland);
  glandGeo.dispose();

  const pigtailGeo = makeTaperedTube([
    [0, -L.bodyH * 0.28, L.bodyRearZ - 0.020 * S],
    [0, -L.bodyH * 0.48, L.bodyRearZ - 0.046 * S],
    [0, -L.bodyH * 0.56, L.bodyRearZ + 0.025 * S],
    [0, -L.bodyH * 0.42, L.bodyCenterZ - 0.035 * S]
  ], 0.0085 * S, 14, 8, { capEnds: true });
  const pigtail = makeMesh('rear_pigtail_cable', pigtailGeo, matRubber);
  pitchOffset.add(pigtail);
  pigtailGeo.dispose();

  // --- 7. Structure Knob A: Weatherproof Sun-Shield Rain Hood ---
  const headParts = [trunnionShaft, bodyMesh, trimBand, bezelMesh, lensBarrel, focusRing, opticCore, lensGlass, tallyBezel, tallyLed, rearGland, pigtail];

  if (L.hasWeatherHood) {
    const hoodW = L.bodyW + 0.032 * S;
    const hoodH = L.bodyH * 0.68;
    const hoodL = L.bodyL + 0.088 * S;
    const hoodWall = 0.012 * S;
    const hw = hoodW * 0.5;
    const ihw = hw - hoodWall;
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-hw, -hoodH * 0.35],
      [-hw, hoodH * 0.35],
      [-hw * 0.72, hoodH * 0.62],
      [hw * 0.72, hoodH * 0.62],
      [hw, hoodH * 0.35],
      [hw, -hoodH * 0.35],
      [ihw, -hoodH * 0.35],
      [ihw, hoodH * 0.28],
      [ihw * 0.70, hoodH * 0.50],
      [-ihw * 0.70, hoodH * 0.50],
      [-ihw, hoodH * 0.28],
      [-ihw, -hoodH * 0.35]
    ], hoodL, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const weatherHood = markNamedPart(makeMesh('camera_weather_hood', hoodGeo, matHood));
    weatherHood.position.set(0, L.bodyH * 0.22, L.bodyCenterZ + 0.034 * S);
    pitchOffset.add(weatherHood);
    hoodGeo.dispose();
    headParts.push(weatherHood);

    const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 8);
    screwGeo.rotateZ(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const screw = makeMesh(`hood_mount_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matHardware);
      screw.position.set(sx * (hw + 0.002 * S), L.bodyH * 0.14, L.bodyCenterZ + 0.02 * S);
      pitchOffset.add(screw);
      headParts.push(screw);
    }
    screwGeo.dispose();
  }

  // --- 8. Structure Knob B: Asymmetric Wireless Telemetry Pod & Antenna ---
  if (L.hasTelemetryAntenna) {
    const podW = 0.032 * S;
    const podH = 0.064 * S;
    const podD = 0.092 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.008 * S, 2, 2.3));
    const podMesh = markNamedPart(makeMesh('telemetry_transceiver_pod', podGeo, matBracket));
    podMesh.position.set(-(L.bodyW * 0.5 + podW * 0.36), -0.004 * S, L.bodyCenterZ - 0.042 * S);
    pitchOffset.add(podMesh);
    podGeo.dispose();
    headParts.push(podMesh);

    const smaGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const smaMesh = makeMesh('antenna_sma_connector', smaGeo, matHardware);
    smaMesh.position.set(-(L.bodyW * 0.5 + podW * 0.42), podH * 0.45, L.bodyCenterZ - 0.062 * S);
    pitchOffset.add(smaMesh);
    smaGeo.dispose();

    const antGeo = makeLatheProfile([
      [0, 0], [0.0075 * S, 0], [0.0068 * S, 0.085 * S], [0.0052 * S, 0.155 * S], [0.0082 * S, 0.168 * S], [0, 0.175 * S]
    ], 10);
    const antMesh = markNamedPart(makeMesh('telemetry_antenna_mast', antGeo, matRubber));
    antMesh.position.set(-(L.bodyW * 0.5 + podW * 0.42), podH * 0.45 + 0.014 * S, L.bodyCenterZ - 0.062 * S);
    antMesh.rotation.x = -0.18;
    pitchOffset.add(antMesh);
    antGeo.dispose();
    headParts.push(smaMesh, antMesh);
  }

  // --- 9. Industrial Asset Tag & Side Telemetry Decals ---
  const matIdDecal = makeCanvasDecal('mat_cam_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E09B2D';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E09B2D';
    ctx2d.fillRect(14, 14, 24, h - 28);
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAM-04 // SEC', 50, h * 0.36, w - 66);
    ctx2d.fillStyle = '#9BA7B6';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('24V IP67 OPTIC', 50, h * 0.70, w - 66);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  mountSurfaceDecal('camera_side_plate_decal', bodyMesh, matIdDecal, [0.105 * S, 0.048 * S], {
    face: '+x',
    offsetUV: [-0.018 * S, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: pitchOffset
  });

  // --- 10. Sockets & Analytical Colliders ---
  addSocket('turret_muzzle', pitchOffset, [0, -0.006 * S, L.lensFrontZ + 0.005 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, -L.plateH * 0.5 - 0.026 * S, L.plateD * 0.55], [Math.PI / 2, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(bracketParts, {
    name: 'col_wall_bracket',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headParts, {
    name: 'col_camera_head',
    type: 'box',
    parentNode: pitchOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}