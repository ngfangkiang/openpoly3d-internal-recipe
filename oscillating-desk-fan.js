// Asset: oscillating_desk_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> head_pitch_pivot -> rotor_pivot + osc_pin_pivot)
// Proportions: Stylized vinyl-chibi tabletop oscillating fan (~0.46 m tall, zeroed rest pose)

export const meta = {
  id: 'oscillating_desk_fan',
  name: 'Oscillating Desk Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'rotary_mechanism', 'oscillating_head', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'desk', 'fan', 'appliance', 'office', 'prop', 'oscillating'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    airflow_origin: 'Front center of the fan guard cage emitting directional airflow VFX along +Z',
    power_port: 'Rear pedestal cord grommet for power cable or desk conduit attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_retro',
      options: ['mint_retro', 'ivory_brass', 'cobalt_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltDeg: {
      type: 'number',
      group: 'state',
      default: 8,
      min: -10,
      max: 25,
      step: 5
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
      label: 'Mint Retro Desk Fan',
      values: { colorway: 'mint_retro', accentColor: '', bladeCount: 4, hasCarryHandle: true, tiltDeg: 8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Blade Ivory',
      values: { colorway: 'ivory_brass', accentColor: '', bladeCount: 3, hasCarryHandle: false, tiltDeg: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Studio 5-Blade Heavy',
      values: { colorway: 'cobalt_studio', accentColor: '', bladeCount: 5, hasCarryHandle: true, tiltDeg: 15, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Desk Breeze',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', bladeCount: 4, hasCarryHandle: false, tiltDeg: 10, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Brass 5-Blade Tilted',
      values: { colorway: 'ivory_brass', accentColor: '#FF9E2C', bladeCount: 5, hasCarryHandle: false, tiltDeg: 20, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'retro_desk_lamp',
    'mechanical_flip_clock',
    'vintage_rotary_phone',
    'crt_desktop_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_retro', 'ivory_brass', 'cobalt_studio'], 'mint_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeCount = clampInt(options.bladeCount, 3, 5, 4);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const tiltDeg = clamp(options.tiltDeg, -10, 25, 8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeCount, hasCarryHandle, tiltDeg, nightMode, scale: scaleVal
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
    mint_retro:    { body: '#6BB8A8', trim: '#F4EDE0', chrome: '#C6D1DC', blade: '#9ED4C8', rubber: '#2F353D', led: '#FF9E2C', offKey: '#C94B4B' },
    ivory_brass:   { body: '#EFE5D1', trim: '#5B4636', chrome: '#D4A24C', blade: '#C89B4B', rubber: '#3A322C', led: '#FF9E2C', offKey: '#B8443A' },
    cobalt_studio: { body: '#2F5FA8', trim: '#E5ECF4', chrome: '#BCC8D6', blade: '#5A8CD4', rubber: '#262C35', led: '#00E5FF', offKey: '#D64550' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_retro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.012 * S;
  const baseW = 0.215 * S;
  const baseH = 0.054 * S;
  const baseD = 0.245 * S;
  const collarH = 0.016 * S;
  const neckH = 0.145 * S;
  const neckZ = -0.026 * S;
  const rNeckBot = 0.032 * S;
  const rNeckTop = 0.022 * S;
  const neckTopY = footH + baseH + collarH + neckH - 0.008 * S;
  const yokeH = 0.044 * S;
  const yokeHalfW = 0.028 * S;
  const motorCenterRelY = 0.068 * S;
  const rMotor = 0.056 * S;
  const motorLen = 0.128 * S;
  const motorFrontZ = 0.020 * S;
  const rotorLocalZ = 0.056 * S;
  const rCage = 0.162 * S;
  const rBladeTip = rCage - 0.020 * S;
  const rHub = 0.026 * S;
  const rBadge = 0.038 * S;
  const rWire = 0.0034 * S;
  const cageRearZ = rotorLocalZ - 0.036 * S;
  const cageFrontZ = rotorLocalZ + 0.040 * S;
  const tiltRad = (tiltDeg * Math.PI) / 180;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, collarH, neckH, neckZ,
    rNeckBot, rNeckTop, neckTopY, yokeH, yokeHalfW,
    motorCenterRelY, rMotor, motorLen, motorFrontZ, rotorLocalZ,
    rCage, rBladeTip, rHub, rBadge, rWire, cageRearZ, cageFrontZ,
    tiltRad, bladeCount, hasCarryHandle
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.08,
    clearcoat: 0.35, clearcoatRoughness: 0.24, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04
  });
  const matChrome = makeMat('mat_fan_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_fan_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_fan_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matOffKey = makeMat('mat_fan_off_key', 'cloth_accent', {
    color: pal.offKey, roughness: 0.42, metalness: 0.04
  });
  const matLed = makeMat('mat_fan_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_retro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
    if (matByName.mat_fan_chrome) matByName.mat_fan_chrome.color.set(p.chrome);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_rubber) matByName.mat_fan_rubber.color.set(p.rubber);
    if (matByName.mat_fan_off_key) matByName.mat_fan_off_key.color.set(p.offKey);
    if (matByName.mat_fan_led) {
      matByName.mat_fan_led.color.set(lHex);
      setDayEmissive(matByName.mat_fan_led, lHex, 0.22);
      setNightEmissive(matByName.mat_fan_led, lHex, 1.55);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, {
    segments: 2, smoothness: 2.35, taper: 0.88, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('fan_base_body', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, L.collarH, L.baseD * 0.76, 0.010 * S, {
    segments: 2, smoothness: 2.4, taper: 0.90, taperAnchor: 'bottom'
  }));
  const collarMesh = makeMesh('fan_base_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.footH + L.baseH + L.collarH * 0.5 - 0.005 * S, -0.012 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footGeo = new THREE.CylinderGeometry(0.018 * S, 0.021 * S, L.footH + 0.008 * S, lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fan_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.36), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const consoleW = L.baseW * 0.64;
  const consoleH = 0.024 * S;
  const consoleD = 0.056 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const consoleMesh = markNamedPart(makeMesh('fan_control_console', consoleGeo, matRubber));
  consoleMesh.position.set(0, L.footH + L.baseH + 0.004 * S, L.baseD * 0.25);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.026 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  for (let i = 0; i < 4; i++) {
    const kx = (-1.5 + i) * 0.028 * S;
    const isOff = i === 0;
    const isDepressed = i === 2;
    const keyMesh = makeMesh(`fan_speed_key_${i}`, keyGeo, isOff ? matOffKey : matTrim);
    keyMesh.position.set(kx, L.footH + L.baseH + (isDepressed ? 0.009 : 0.013) * S, L.baseD * 0.25 + 0.002 * S);
    keyMesh.rotation.x = isDepressed ? 0.14 : -0.05;
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.008 * S, 10);
  const ledBezel = makeMesh('fan_led_bezel', ledBezelGeo, matChrome);
  ledBezel.position.set(L.baseW * 0.26, L.footH + L.baseH + 0.008 * S, L.baseD * 0.36);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0058 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('fan_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.baseW * 0.26, L.footH + L.baseH + 0.012 * S, L.baseD * 0.36);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const matSpeedPlate = makeCanvasDecal('mat_fan_speed_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['0', '1', '2', '3'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i === 0 ? '#E86A6A' : '#F2EFE9';
      ctx2d.fillText(labels[i], w * (0.18 + i * 0.215), h * 0.52, 40);
    }
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('fan_speed_label', baseMesh, matSpeedPlate, [consoleW * 0.88, 0.022 * S], {
    face: '+y',
    offsetUV: [0, -L.baseD * 0.38],
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const matSpecPlate = makeCanvasDecal('mat_fan_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AERO-74  220V', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = '20px monospace';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('50Hz  45W  CLASS II', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('fan_rear_spec_plate', baseMesh, matSpecPlate, [0.088 * S, 0.032 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const grommetGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.022 * S, 10);
  const grommet = makeMesh('fan_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = Math.PI * 0.5;
  grommet.position.set(L.baseW * 0.28, L.footH + L.baseH * 0.42, -L.baseD * 0.48);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [L.baseW * 0.28, L.footH + L.baseH * 0.42, -L.baseD * 0.47],
    [L.baseW * 0.30, L.footH + L.baseH * 0.36, -L.baseD * 0.58],
    [L.baseW * 0.16, L.footH + 0.012 * S, -L.baseD * 0.65],
    [-L.baseW * 0.06, L.footH + 0.008 * S, -L.baseD * 0.62],
    [-L.baseW * 0.18, L.footH + 0.008 * S, -L.baseD * 0.55]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0052 * S, lodSeg(14, 10), 6, { capEnds: true });
  const cordMesh = makeMesh('fan_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeckBot * 1.18, 0],
    [L.rNeckBot * 1.12, 0.016 * S],
    [L.rNeckBot, 0.028 * S],
    [L.rNeckBot * 0.84, L.neckH * 0.52],
    [L.rNeckTop * 1.08, L.neckH * 0.88],
    [L.rNeckTop, L.neckH + 0.008 * S],
    [0, L.neckH + 0.008 * S]
  ], lodSeg(16, 12));
  const neckMesh = markNamedPart(makeMesh('fan_neck_column', neckGeo, matBody));
  neckMesh.position.set(0, L.footH + L.baseH + L.collarH - 0.014 * S, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const neckRingGeo = new THREE.TorusGeometry(L.rNeckTop * 1.12, 0.0055 * S, 8, lodSeg(16, 12));
  const neckRing = makeMesh('fan_neck_chrome_ring', neckRingGeo, matChrome);
  neckRing.rotation.x = Math.PI * 0.5;
  neckRing.position.set(0, L.neckTopY - 0.006 * S, L.neckZ);
  animGroup.add(neckRing);
  neckRingGeo.dispose();

  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.neckTopY, L.neckZ], {
    role: 'oscillate_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-55, 55] },
    idleMotion: { swayAmpDeg: 40, swayHz: 0.18 }
  }));
  const yawOffset = makeOffsetGroup(turretYawPivot, 'yaw_offset', { rot: [0, 0, 0] });

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.35, 0.022 * S, 0.036 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  const yokeBase = makeMesh('fan_yoke_base', yokeBaseGeo, matChrome);
  yokeBase.position.set(0, 0.004 * S, 0);
  yawOffset.add(yokeBase);
  yokeBaseGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.yokeH + 0.014 * S, 0.026 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`fan_yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matChrome);
    arm.position.set(sx * L.yokeHalfW, L.yokeH * 0.5 + 0.004 * S, 0);
    yawOffset.add(arm);
  }
  yokeArmGeo.dispose();

  const pivotBoltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, L.yokeHalfW * 2.75, 10);
  const pivotBolt = makeMesh('fan_tilt_bolt', pivotBoltGeo, matChrome);
  pivotBolt.rotation.z = Math.PI * 0.5;
  pivotBolt.position.set(0, L.yokeH, 0);
  yawOffset.add(pivotBolt);
  pivotBoltGeo.dispose();

  const tiltKnobGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.018 * S, 0.008 * S],
    [0.017 * S, 0.020 * S],
    [0.011 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const tiltKnob = markNamedPart(makeMesh('fan_tilt_lock_knob', tiltKnobGeo, matRubber));
  tiltKnob.rotation.z = Math.PI * 0.5;
  tiltKnob.position.set(-L.yokeHalfW - 0.006 * S, L.yokeH, 0);
  yawOffset.add(tiltKnob);
  tiltKnobGeo.dispose();

  const headPitchPivot = markNamedPart(mountPivotAtLocal('head_pitch_pivot', yawOffset, [0, L.yokeH, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 18] }
  }));
  const pitchOffset = makeOffsetGroup(headPitchPivot, 'head_pitch_offset', { rot: [-L.tiltRad, 0, 0] });

  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.48, L.motorCenterRelY - L.rMotor * 0.35, 0.032 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const trunnion = makeMesh('fan_motor_trunnion', trunnionGeo, matBody);
  trunnion.position.set(0, (L.motorCenterRelY - L.rMotor * 0.35) * 0.5 - 0.004 * S, 0);
  pitchOffset.add(trunnion);
  trunnionGeo.dispose();

  const motorGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 0.88, 0],
    [L.rMotor * 0.98, 0.012 * S],
    [L.rMotor * 1.02, L.motorLen * 0.32],
    [L.rMotor * 0.96, L.motorLen * 0.64],
    [L.rMotor * 0.78, L.motorLen * 0.84],
    [L.rMotor * 0.44, L.motorLen * 0.96],
    [0, L.motorLen]
  ], lodSeg(20, 14));
  const motorMesh = markNamedPart(makeMesh('fan_motor_housing', motorGeo, matBody));
  motorMesh.rotation.x = -Math.PI * 0.5;
  motorMesh.position.set(0, L.motorCenterRelY, L.motorFrontZ);
  pitchOffset.add(motorMesh);
  motorGeo.dispose();

  const motorTrimRingGeo = new THREE.TorusGeometry(L.rMotor * 0.99, 0.0045 * S, 8, lodSeg(20, 14));
  const motorTrimRing = makeMesh('fan_motor_trim_ring', motorTrimRingGeo, matChrome);
  motorTrimRing.position.set(0, L.motorCenterRelY, L.motorFrontZ - 0.012 * S);
  pitchOffset.add(motorTrimRing);
  motorTrimRingGeo.dispose();

  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.022 * S, 0.036 * S, 0.0018 * S, { segments: 1, smoothness: 2.5 }));
  for (let vi = 0; vi < 6; vi++) {
    const vang = (vi / 6) * Math.PI * 2 + Math.PI / 6;
    const vx = Math.cos(vang) * L.rMotor * 0.52;
    const vy = Math.sin(vang) * L.rMotor * 0.52;
    const vent = makeMesh(`fan_rear_vent_${vi + 1}`, ventFinGeo, matRubber);
    vent.position.set(vx, L.motorCenterRelY + vy, L.motorFrontZ - L.motorLen * 0.78);
    vent.rotation.z = vang + Math.PI * 0.5;
    pitchOffset.add(vent);
  }
  ventFinGeo.dispose();

  const oscPinPivot = markNamedPart(mountPivotAtLocal('osc_pin_pivot', pitchOffset, [0, L.motorCenterRelY + L.rMotor * 0.92, L.motorFrontZ - L.motorLen * 0.42], {
    role: 'oscillate_clutch',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.020 * S] }
  }));
  const oscStemGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.026 * S, 8);
  const oscStem = makeMesh('fan_osc_pin_stem', oscStemGeo, matChrome);
  oscStem.position.set(0, 0.006 * S, 0);
  oscPinPivot.add(oscStem);
  oscStemGeo.dispose();

  const oscCapGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.012 * S, 0.007 * S],
    [0.009 * S, 0.013 * S],
    [0, 0.014 * S]
  ], 12);
  const oscCap = makeMesh('fan_osc_pin_cap', oscCapGeo, matTrim);
  oscCap.position.set(0, 0.015 * S, 0);
  oscPinPivot.add(oscCap);
  oscCapGeo.dispose();

  if (L.hasCarryHandle) {
    const handlePts = [
      [0, L.motorCenterRelY + L.rMotor * 0.84, L.motorFrontZ - 0.016 * S],
      [0, L.motorCenterRelY + L.rMotor * 1.48, L.motorFrontZ - 0.020 * S],
      [0, L.motorCenterRelY + L.rMotor * 1.54, L.motorFrontZ - L.motorLen * 0.46],
      [0, L.motorCenterRelY + L.rMotor * 1.38, L.motorFrontZ - L.motorLen * 0.78],
      [0, L.motorCenterRelY + L.rMotor * 0.72, L.motorFrontZ - L.motorLen * 0.80]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0052 * S, lodSeg(14, 10), 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('fan_carry_handle', handleGeo, matChrome));
    pitchOffset.add(handleMesh);
    handleGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.012 * S, 10);
    const fFront = makeMesh('fan_handle_ferrule_f', ferruleGeo, matChrome);
    fFront.position.set(0, L.motorCenterRelY + L.rMotor * 0.94, L.motorFrontZ - 0.016 * S);
    pitchOffset.add(fFront);
    const fRear = makeMesh('fan_handle_ferrule_b', ferruleGeo, matChrome);
    fRear.position.set(0, L.motorCenterRelY + L.rMotor * 0.78, L.motorFrontZ - L.motorLen * 0.79);
    fRear.rotation.x = -0.35;
    pitchOffset.add(fRear);
    ferruleGeo.dispose();
  }

  const cageGroup = makeGroup('fan_cage_assembly');
  cageGroup.position.set(0, L.motorCenterRelY, 0);
  pitchOffset.add(cageGroup);

  const outerRimGeo = new THREE.TorusGeometry(L.rCage, 0.0072 * S, lodSeg(10, 8), lodSeg(28, 20));
  const outerRim = markNamedPart(makeMesh('fan_cage_outer_rim', outerRimGeo, matChrome));
  outerRim.position.set(0, 0, L.rotorLocalZ);
  cageGroup.add(outerRim);
  outerRimGeo.dispose();

  const ringSpecs = [
    ['fan_cage_ring_rear_outer', L.rCage * 0.92, L.cageRearZ + 0.006 * S, L.rWire],
    ['fan_cage_ring_rear_mid', L.rCage * 0.62, L.cageRearZ + 0.001 * S, L.rWire * 0.9],
    ['fan_cage_ring_front_outer', L.rCage * 0.90, L.rotorLocalZ + 0.028 * S, L.rWire],
    ['fan_cage_ring_front_mid', L.rCage * 0.62, L.rotorLocalZ + 0.036 * S, L.rWire * 0.9],
    ['fan_cage_ring_front_inner', L.rCage * 0.36, L.cageFrontZ - 0.001 * S, L.rWire * 0.85]
  ];
  for (const [rName, rRad, rZ, tubeR] of ringSpecs) {
    const rGeo = new THREE.TorusGeometry(rRad, tubeR, 6, lodSeg(24, 18));
    const rMesh = makeMesh(rName, rGeo, matChrome);
    rMesh.position.set(0, 0, rZ);
    cageGroup.add(rMesh);
    rGeo.dispose();
  }

  const spokeCount = 12;
  for (let si = 0; si < spokeCount; si++) {
    const ang = (si / spokeCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * L.rMotor * 0.72, sa * L.rMotor * 0.72, L.motorFrontZ - 0.004 * S],
      [ca * L.rCage * 0.62, sa * L.rCage * 0.62, L.cageRearZ],
      [ca * L.rCage * 0.92, sa * L.rCage * 0.92, L.cageRearZ + 0.006 * S],
      [ca * L.rCage, sa * L.rCage, L.rotorLocalZ],
      [ca * L.rCage * 0.90, sa * L.rCage * 0.90, L.rotorLocalZ + 0.028 * S],
      [ca * L.rCage * 0.62, sa * L.rCage * 0.62, L.rotorLocalZ + 0.036 * S],
      [ca * L.rBadge * 0.82, sa * L.rBadge * 0.82, L.cageFrontZ]
    ];
    const ribGeo = makeTaperedTube(ribPts, L.rWire * 0.92, lodSeg(12, 8), 5, { capEnds: false });
    const ribMesh = makeMesh(`fan_cage_rib_${si + 1}`, ribGeo, matChrome);
    cageGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.022 * S, 0.020 * S, 0.003 * S, { segments: 1, smoothness: 2.5 }));
  for (let ci = 0; ci < 4; ci++) {
    const cang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
    const clip = makeMesh(`fan_cage_clip_${ci + 1}`, clipGeo, matBody);
    clip.position.set(Math.cos(cang) * (L.rCage + 0.004 * S), Math.sin(cang) * (L.rCage + 0.004 * S), L.rotorLocalZ);
    clip.rotation.z = cang;
    cageGroup.add(clip);
  }
  clipGeo.dispose();

  for (let li = 0; li < 4; li++) {
    const lang = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
    const pA = [Math.cos(lang) * L.rMotor * 0.62, Math.sin(lang) * L.rMotor * 0.62, L.motorFrontZ - 0.012 * S];
    const pB = [Math.cos(lang) * L.rCage * 0.62, Math.sin(lang) * L.rCage * 0.62, L.cageRearZ + 0.001 * S];
    makeStrutBetween(`fan_guard_strut_${li + 1}`, pA, pB, 0.0048 * S, matChrome, { embed: 0.008 * S, radialSeg: 6, parent: cageGroup });
  }

  const badgePts = [];
  for (let bi = 0; bi < 16; bi++) {
    const bang = (bi / 16) * Math.PI * 2;
    badgePts.push([Math.cos(bang) * L.rBadge, Math.sin(bang) * L.rBadge]);
  }
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(badgePts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const frontBadge = markNamedPart(makeMesh('fan_front_badge', badgeGeo, matBody));
  frontBadge.position.set(0, 0, L.cageFrontZ + 0.001 * S);
  cageGroup.add(frontBadge);
  badgeGeo.dispose();

  const badgeRimGeo = new THREE.TorusGeometry(L.rBadge * 1.01, 0.0032 * S, 8, 20);
  const badgeRim = makeMesh('fan_badge_rim', badgeRimGeo, matChrome);
  badgeRim.position.set(0, 0, L.cageFrontZ + 0.003 * S);
  cageGroup.add(badgeRim);
  badgeRimGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_fan_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2832';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6C36A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7F2E7';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO', cx, cy - 10, w * 0.66);
    ctx2d.fillStyle = '#E6C36A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('1974', cx, cy + 36, w * 0.50);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });
  mountSurfaceDecal('fan_badge_emblem', frontBadge, matBadgeDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: cageGroup
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', pitchOffset, [0, L.motorCenterRelY, L.rotorLocalZ], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 380, spinAxis: 'z' }
  }));

  const shaftGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.052 * S, 10);
  const shaftMesh = makeMesh('fan_rotor_shaft', shaftGeo, matChrome);
  shaftMesh.rotation.x = Math.PI * 0.5;
  shaftMesh.position.set(0, 0, -0.022 * S);
  rotorPivot.add(shaftMesh);
  shaftGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rHub * 0.92, -0.012 * S],
    [L.rHub, 0],
    [L.rHub * 0.88, 0.014 * S],
    [L.rHub * 0.54, 0.024 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 12));
  const hubMesh = markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matChrome));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeLen = L.rBladeTip - L.rHub * 0.45;
  const bladePts = [
    [-0.014 * S, 0],
    [0.014 * S, 0],
    [0.036 * S, bladeLen * 0.36],
    [0.044 * S, bladeLen * 0.72],
    [0.028 * S, bladeLen * 0.96],
    [0.0, bladeLen],
    [-0.026 * S, bladeLen * 0.94],
    [-0.038 * S, bladeLen * 0.68],
    [-0.026 * S, bladeLen * 0.34]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0042 * S, 0.0018 * S, {
    axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1
  }));
  for (let i = 0; i < L.bladeCount; i++) {
    const bAng = (i / L.bladeCount) * Math.PI * 2;
    const bHolder = makeGroup(`fan_blade_arm_${i + 1}`);
    bHolder.rotation.z = bAng;
    const bMesh = markNamedPart(makeMesh(`fan_blade_${i + 1}`, bladeGeo, matBlade));
    bMesh.position.set(0, L.rHub * 0.45, 0);
    bMesh.rotation.y = 0.44;
    bHolder.add(bMesh);
    rotorPivot.add(bHolder);
  }
  bladeGeo.dispose();

  addSocket('airflow_origin', pitchOffset, [0, L.motorCenterRelY, L.cageFrontZ + 0.016 * S], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });
  addSocket('power_port', animGroup, [L.baseW * 0.28, L.footH + L.baseH * 0.42, -L.baseD * 0.50], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([baseMesh, collarMesh, neckMesh], {
    name: 'col_fan_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([outerRim, motorMesh], {
    name: 'col_fan_head',
    type: 'sphere',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}