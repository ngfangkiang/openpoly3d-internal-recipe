// Asset: security_camera_dome | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// PTZ Security Camera Dome with gooseneck junction pedestal, 360° yaw gimbal, tilt optic & IR night ring.
export const meta = {
  id: 'security_camera_dome',
  name: 'Security Camera Dome',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'surveillance_sensor', 'pipe_ports', 'night_vision_ir'],
  sceneTags: ['security', 'camera', 'dome', 'cctv', 'surveillance', 'factory', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left armored conduit entry port on junction base for power/data piping',
    port_b: 'Right armored conduit entry port on junction base for power/data piping',
    turret_muzzle: 'Optical lens focal axis for scan-cone or laser-sight VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'security_white',
      options: ['security_white', 'tactical_slate', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasWeatherShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard White Dome',
      values: { colorway: 'security_white', accentColor: '', domeSize: 1.0, hasWeatherShield: true, hasGuardCage: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Indoor Stealth',
      values: { colorway: 'tactical_slate', accentColor: '', domeSize: 0.80, hasWeatherShield: false, hasGuardCage: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Armored Heavy PTZ',
      values: { colorway: 'hazard_yellow', accentColor: '', domeSize: 1.25, hasWeatherShield: true, hasGuardCage: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night IR Active Dome',
      values: { colorway: 'tactical_slate', accentColor: '#FF2A4B', domeSize: 1.05, hasWeatherShield: true, hasGuardCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Industrial Dome',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', domeSize: 1.10, hasWeatherShield: false, hasGuardCage: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mount_keypad_terminal',
    'industrial_alarm_beacon',
    'armored_conduit_junction_box',
    'security_control_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferHeroMechVehicleRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['security_white', 'tactical_slate', 'hazard_yellow'], 'security_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeSize = clamp(options.domeSize, 0.80, 1.25, 1.0);
  const hasWeatherShield = options.hasWeatherShield !== undefined ? Boolean(options.hasWeatherShield) : true;
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeSize, hasWeatherShield, hasGuardCage, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    security_white: { housing: '#DCE3EC', trim: '#39414C', dark: '#232830', chrome: '#C6D1DC', glass: '#1B2530', glow: '#FF2A4B', ir: '#FF1F3D' },
    tactical_slate: { housing: '#434C59', trim: '#29303A', dark: '#1B2028', chrome: '#9BA8B8', glass: '#141B24', glow: '#00E5FF', ir: '#FF2A4B' },
    hazard_yellow:  { housing: '#D9A226', trim: '#323842', dark: '#1F242C', chrome: '#BCC7D4', glass: '#1B232E', glow: '#FF9E2C', ir: '#FF2A4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.security_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const irHex = resolveHex(accentColor, pal.ir);

  const S = scaleVal;
  const D = domeSize;
  const padH = 0.028 * S;
  const baseW = 0.38 * S;
  const baseH = 0.25 * S;
  const baseD = 0.28 * S;
  const baseCenterY = padH + baseH * 0.5 - 0.008 * S;
  const baseTopY = padH + baseH - 0.008 * S;
  const rDome = 0.148 * S * D;
  const rFlange = rDome + 0.032 * S;
  const rCrown = rDome + 0.022 * S;
  const crownH = 0.115 * S * Math.max(0.88, D * 0.92);
  const domeZ = 0.28 * S + 0.065 * S * D;
  const domeCenterY = baseTopY + rDome + 0.14 * S;
  const domeCrownTopY = domeCenterY + crownH;
  const gimbalDropY = -0.040 * S * D;
  const lensLen = 0.072 * S * D;
  const rLens = 0.042 * S * D;
  const rCage = rDome + 0.025 * S;

  const L = strictLayout({
    S, D, padH, baseW, baseH, baseD, baseCenterY, baseTopY,
    rDome, rFlange, rCrown, crownH, domeZ, domeCenterY, domeCrownTopY,
    gimbalDropY, lensLen, rLens, rCage
  });

  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_cam_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cam_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matGimbal = makeMat('mat_cam_gimbal', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
  });
  const matChrome = makeMat('mat_cam_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matOpticGlass = makeMat('mat_cam_optic', 'glass_clear', {
    color: '#1E4668', roughness: 0.08, metalness: 0.24, hdrMetalness: 0.45
  });
  const matDomeGlass = makeMat('mat_cam_dome_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matStatusLed = makeMat('mat_cam_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matIrLed = makeMat('mat_cam_ir_led', 'emissive_core', {
    color: irHex, roughness: 0.14, metalness: 0.10,
    emissive: irHex, emissiveIntensity: nightMode ? 1.50 : 0.14,
    dayEmissive: irHex, dayEmissiveIntensity: 0.14,
    nightEmissive: irHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.security_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const iHex = rHex(applied.accentColor, p.ir);
    if (matByName.mat_cam_housing) matByName.mat_cam_housing.color.set(p.housing);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_gimbal) matByName.mat_cam_gimbal.color.set(p.dark);
    if (matByName.mat_cam_chrome) matByName.mat_cam_chrome.color.set(p.chrome);
    if (matByName.mat_cam_dome_glass) matByName.mat_cam_dome_glass.color.set(p.glass);
    if (matByName.mat_cam_status_led) {
      matByName.mat_cam_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_cam_status_led, gHex, 0.35);
      setNightEmissive(matByName.mat_cam_status_led, gHex, 1.65);
    }
    if (matByName.mat_cam_ir_led) {
      matByName.mat_cam_ir_led.color.set(iHex);
      setDayEmissive(matByName.mat_cam_ir_led, iHex, 0.14);
      setNightEmissive(matByName.mat_cam_ir_led, iHex, 1.50);
    }
  });

  // 1. Junction Base & Isolation Pad
  const rubberPad = markNamedPart(makeMesh(
    'cam_rubber_pad',
    makeRoundedBox(L.baseW + 0.036 * S, L.padH, L.baseD + 0.036 * S, 0.008 * S, 2, 2.4),
    matRubber
  ));
  rubberPad.position.set(0, L.padH * 0.5, 0);
  animGroup.add(rubberPad);

  const junctionBase = markNamedPart(makeMesh(
    'cam_junction_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, 2.55)),
    matHousing
  ));
  junctionBase.position.set(0, L.baseCenterY, 0);
  animGroup.add(junctionBase);

  const boltGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`cam_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.padH - 0.004 * S, sz * (L.baseD * 0.5 + 0.002 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const portGeo = makeLatheProfile([
    [0.024 * S, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S],
    [0.034 * S, 0.018 * S], [0.034 * S, 0.068 * S], [0.024 * S, 0.068 * S]
  ], lodSeg(12, 8));
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`cam_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matTrim);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.baseW * 0.5 - 0.008 * S), L.baseCenterY, 0);
    animGroup.add(port);
  }
  portGeo.dispose();

  const finGeo = makeRoundedBox(L.baseW * 0.74, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`cam_rear_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(0, L.padH + 0.055 * S + i * 0.056 * S, -L.baseD * 0.5 - 0.010 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_cam_front_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('PTZ-360', 34, 92, w - 68);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(34, 122, 160, 18);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SEC-DOME IP67', 34, 198, w - 68);
  }, {
    width: 512, height: 256, roughness: 0.34, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('cam_front_plate', junctionBase, matPlateDecal, [0.22 * S, 0.11 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Gooseneck Cantilever Arm & Structural Gussets
  const armPts = [
    [0, L.baseTopY - 0.04 * S, -0.02 * S],
    [0, L.baseTopY + 0.14 * S, -0.02 * S],
    [0, L.domeCrownTopY + 0.065 * S, 0.04 * S],
    [0, L.domeCrownTopY + 0.055 * S, L.domeZ * 0.72],
    [0, L.domeCrownTopY - 0.025 * S, L.domeZ]
  ];
  const armRadii = [0.042 * S, 0.038 * S, 0.036 * S, 0.034 * S, 0.038 * S];
  const armGeo = makeTaperedTube(armPts, armRadii, lodSeg(18, 12), lodSeg(12, 8), {
    profile: 'round', capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('cam_arm_tube', armGeo, matHousing));
  animGroup.add(armMesh);
  armGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.066 * S, 0], [0.066 * S, 0.024 * S], [0.052 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(14, 10));
  const armCollarBase = makeMesh('cam_arm_collar_base', collarGeo, matTrim);
  armCollarBase.position.set(0, L.baseTopY - 0.006 * S, -0.02 * S);
  const armCollarTop = makeMesh('cam_arm_collar_top', collarGeo, matTrim);
  armCollarTop.position.set(0, L.domeCrownTopY - 0.012 * S, L.domeZ);
  animGroup.add(armCollarBase, armCollarTop);
  collarGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `cam_arm_gusset_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.085 * S, L.baseTopY - 0.008 * S, 0.065 * S],
      [sgn * 0.024 * S, L.baseTopY + 0.19 * S, 0.018 * S],
      [0.014 * S, 0.011 * S],
      matTrim,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Upper Dome Crown, Bezel Flange & Status Beacon
  const domeAssembly = makeGroup('cam_dome_assembly');
  domeAssembly.position.set(0, L.domeCenterY, L.domeZ);
  animGroup.add(domeAssembly);

  const crownGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rDome * 0.96, 0.012 * S],
    [L.rCrown, 0.018 * S],
    [L.rCrown, L.crownH * 0.55],
    [L.rCrown * 0.78, L.crownH * 0.92],
    [L.rCrown * 0.45, L.crownH],
    [0, L.crownH]
  ], lodSeg(20, 14));
  const domeCrown = markNamedPart(makeMesh('cam_dome_crown', crownGeo, matHousing));
  domeAssembly.add(domeCrown);
  crownGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [L.rDome * 0.97, -0.018 * S],
    [L.rFlange, -0.018 * S],
    [L.rFlange, 0.022 * S],
    [L.rDome * 0.97, 0.022 * S]
  ], lodSeg(20, 14));
  const domeFlange = markNamedPart(makeMesh('cam_dome_flange', flangeGeo, matTrim));
  domeAssembly.add(domeFlange);
  flangeGeo.dispose();

  const flangeBoltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 6);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
    const fBolt = makeMesh(`cam_flange_bolt_${b + 1}`, flangeBoltGeo, matChrome);
    fBolt.position.set(Math.sin(ang) * (L.rDome + 0.018 * S), -0.018 * S, Math.cos(ang) * (L.rDome + 0.018 * S));
    domeAssembly.add(fBolt);
  }
  flangeBoltGeo.dispose();

  const statusBezel = makeMesh('cam_status_bezel', makeRoundedBox(0.044 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.5), matTrim);
  statusBezel.position.set(0, L.crownH * 0.36, L.rCrown + 0.002 * S);
  const statusLed = markNamedPart(makeMesh('cam_status_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matStatusLed, false));
  statusLed.position.set(0, L.crownH * 0.36, L.rCrown + 0.011 * S);
  domeAssembly.add(statusBezel, statusLed);

  const matSealDecal = makeCanvasDecal('mat_cam_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('24/7', w * 0.5, h * 0.46, w * 0.65);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('REC', w * 0.5, h * 0.66, w * 0.65);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.20 });
  mountSurfaceDecal('cam_side_seal', junctionBase, matSealDecal, [0.11 * S, 0.11 * S], {
    face: '+y', shape: 'circle', offsetUV: [0.10 * S, 0.05 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Rotary PTZ Gimbal (`turret_yaw_pivot` -> `barrel_pitch_pivot`)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.domeCenterY, L.domeZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const turretPanOffset = makeOffsetGroup(turretYawPivot, 'turret_pan_offset', { rot: [0, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S * D], [0.068 * S * D, -0.022 * S * D],
    [0.072 * S * D, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));
  turretPanOffset.add(markNamedPart(makeMesh('cam_gimbal_hub', hubGeo, matGimbal)));
  hubGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S * D, 0.068 * S * D, 0.044 * S * D, 0.004 * S, 1, 2.4));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`cam_gimbal_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matGimbal);
    cheek.position.set(sgn * (L.rLens + 0.014 * S * D), L.gimbalDropY * 0.55, 0);
    turretPanOffset.add(cheek);
  }
  cheekGeo.dispose();

  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPanOffset, [0, L.gimbalDropY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 72] }
  }));
  const barrelTiltOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_tilt_offset', { rot: [0.32, 0, 0] });

  const barrelGeo = makeLatheProfile([
    [0, -0.036 * S * D],
    [L.rLens * 0.92, -0.036 * S * D],
    [L.rLens, -0.024 * S * D],
    [L.rLens, L.lensLen * 0.65],
    [L.rLens * 0.86, L.lensLen * 0.72],
    [L.rLens * 0.86, L.lensLen],
    [0, L.lensLen]
  ], lodSeg(16, 12));
  barrelGeo.rotateX(Math.PI * 0.5);
  barrelTiltOffset.add(markNamedPart(makeMesh('cam_lens_barrel', barrelGeo, matGimbal)));
  barrelGeo.dispose();

  const lensRingGeo = new THREE.TorusGeometry(L.rLens * 0.88, 0.006 * S * D, 8, 16);
  const lensCollar = makeMesh('cam_lens_collar', lensRingGeo, matChrome);
  lensCollar.position.set(0, 0, L.lensLen * 0.74);
  barrelTiltOffset.add(lensCollar);
  lensRingGeo.dispose();

  const opticGeo = new THREE.SphereGeometry(L.rLens * 0.62, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
  opticGeo.rotateX(Math.PI * 0.5);
  const opticMesh = markNamedPart(makeMesh('cam_lens_optic', opticGeo, matOpticGlass, false));
  opticMesh.position.set(0, 0, L.lensLen - 0.012 * S * D);
  barrelTiltOffset.add(opticMesh);
  opticGeo.dispose();

  const rearBlock = makeMesh('cam_lens_heatsink', makeRoundedBox(L.rLens * 1.4, L.rLens * 1.2, 0.022 * S * D, 0.005 * S, 1, 2.5), matTrim);
  rearBlock.position.set(0, 0, -0.038 * S * D);
  barrelTiltOffset.add(rearBlock);

  const irGeo = new THREE.SphereGeometry(0.0052 * S * D, 6, 6);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const irLed = makeMesh(`cam_ir_led_${k + 1}`, irGeo, matIrLed, false);
    irLed.position.set(Math.cos(a) * L.rLens * 0.70, Math.sin(a) * L.rLens * 0.70, L.lensLen + 0.002 * S * D);
    barrelTiltOffset.add(irLed);
  }
  irGeo.dispose();

  // 5. Smoked Polycarbonate Protective Dome Bubble
  const domeGlassGeo = new THREE.SphereGeometry(L.rDome, lodSeg(22, 14), lodSeg(12, 8), 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
  const domeGlass = markNamedPart(makeMesh('cam_dome_glass', domeGlassGeo, matDomeGlass, false));
  domeAssembly.add(domeGlass);
  domeGlassGeo.dispose();

  // 6. Optional Structure: Weather Shield Hood
  if (hasWeatherShield) {
    const visorGeo = makeCurvedPatch(L.rFlange * 2.15, L.rFlange * 1.25, 0.014 * S, 2.2, 0.65, { segX: 14, segY: 8, oval: 0.35 });
    const visorMesh = markNamedPart(makeMesh('cam_weather_shield', visorGeo, matHousing));
    visorMesh.rotation.x = -Math.PI * 0.44;
    visorMesh.position.set(0, L.crownH * 0.86, 0.045 * S * D);
    domeAssembly.add(visorMesh);
    visorGeo.dispose();

    const shieldTrimGeo = makeRoundedBox(0.022 * S, 0.028 * S, L.rFlange * 0.95, 0.005 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
      const rib = makeMesh(`cam_shield_rib_${sgn > 0 ? 'l' : 'r'}`, shieldTrimGeo, matTrim);
      rib.position.set(sgn * L.rCrown * 0.72, L.crownH * 0.72, 0.02 * S * D);
      domeAssembly.add(rib);
    }
    shieldTrimGeo.dispose();
  }

  // 7. Optional Structure: Anti-Vandal Steel Guard Cage
  if (hasGuardCage) {
    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [sa * (L.rFlange - 0.008 * S), 0.004 * S, ca * (L.rFlange - 0.008 * S)],
        [sa * L.rCage * 0.98, -L.rCage * 0.30, ca * L.rCage * 0.98],
        [sa * L.rCage * 0.80, -L.rCage * 0.64, ca * L.rCage * 0.80],
        [sa * L.rCage * 0.34, -L.rCage * 0.93, ca * L.rCage * 0.34]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 10, 6, { capEnds: true });
      domeAssembly.add(makeMesh(`cam_cage_rib_${c + 1}`, ribGeo, matTrim));
      ribGeo.dispose();
    }
    const eqRingGeo = new THREE.TorusGeometry(L.rCage * 0.82, 0.0075 * S, 8, 20);
    eqRingGeo.rotateX(Math.PI * 0.5);
    const eqRing = markNamedPart(makeMesh('cam_cage_ring_mid', eqRingGeo, matTrim));
    eqRing.position.set(0, -L.rCage * 0.58, 0);
    domeAssembly.add(eqRing);
    eqRingGeo.dispose();

    const botRingGeo = new THREE.TorusGeometry(L.rCage * 0.34, 0.0075 * S, 8, 14);
    botRingGeo.rotateX(Math.PI * 0.5);
    const botRing = makeMesh('cam_cage_ring_bot', botRingGeo, matTrim);
    botRing.position.set(0, -L.rCage * 0.93, 0);
    domeAssembly.add(botRing);
    botRingGeo.dispose();
  }

  // 8. Sockets & Colliders
  addSocket('port_a', animGroup, [-L.baseW * 0.5 - 0.062 * S, L.baseCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.062 * S, L.baseCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('turret_muzzle', barrelTiltOffset, [0, 0, L.lensLen + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(junctionBase, { name: 'col_camera_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(domeAssembly, { name: 'col_camera_dome', type: 'sphere', parentNode: animGroup, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}