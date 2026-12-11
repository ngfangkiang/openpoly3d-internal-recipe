// Asset: prison_wall_camera | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot) | Wall-Back Pivot
// Stylized industrial prison wall CCTV surveillance camera with optional anti-vandal cage

export const meta = {
  id: 'prison_wall_camera',
  name: 'Prison Wall Security Camera',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'surveillance_trigger', 'pan_tilt_gimbal', 'customizable_colorway'],
  sceneTags: ['prison', 'security', 'camera', 'cctv', 'surveillance', 'wall_mounted', 'stealth', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical lens center facing +Z for vision cone, spotlight beam, or laser scan VFX',
    port_a: 'Side armored conduit entry port on the wall junction box for electrical piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_steel',
      options: ['penitentiary_steel', 'hazard_block', 'blackout_maxsec']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.52,
      step: 0.02
    },
    hasArmoredCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panAngle: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -45,
      max: 45,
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
      label: 'Cellblock Caged CCTV',
      values: { colorway: 'penitentiary_steel', accentColor: '', armLength: 0.36, hasArmoredCage: true, panAngle: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Cam',
      values: { colorway: 'blackout_maxsec', accentColor: '', armLength: 0.24, hasArmoredCage: false, panAngle: -20, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Yard Boom CCTV',
      values: { colorway: 'hazard_block', accentColor: '', armLength: 0.50, hasArmoredCage: true, panAngle: 25, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Vision Alert Cam',
      values: { colorway: 'blackout_maxsec', accentColor: '#FF2A4B', armLength: 0.38, hasArmoredCage: true, panAngle: -30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Reach Uncaged Cam',
      values: { colorway: 'hazard_block', accentColor: '#FF9E2C', armLength: 0.44, hasArmoredCage: false, panAngle: 35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_cell_intercom',
    'security_alarm_beacon',
    'wall_junction_breaker_box',
    'prison_guard_control_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_steel', 'hazard_block', 'blackout_maxsec'], 'penitentiary_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.24, 0.52, 0.36);
  const hasArmoredCage = options.hasArmoredCage !== undefined ? Boolean(options.hasArmoredCage) : true;
  const panAngle = clamp(options.panAngle, -45, 45, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasArmoredCage, panAngle, nightMode, scale: scaleVal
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
    penitentiary_steel: {
      body: '#C4CBD4',
      steel: '#3A414A',
      trim: '#D49B2A',
      rubber: '#262B31',
      bolt: '#B8C4D0',
      led: '#FF3B4E'
    },
    hazard_block: {
      body: '#D99B26',
      steel: '#2E333B',
      trim: '#3A414A',
      rubber: '#22262C',
      bolt: '#D4A24C',
      led: '#FF9E2C'
    },
    blackout_maxsec: {
      body: '#434B56',
      steel: '#252A32',
      trim: '#6A7585',
      rubber: '#1E2228',
      bolt: '#9AA5B4',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const plateW = 0.24 * S;
  const plateH = 0.30 * S;
  const plateD = 0.026 * S;
  const juncW = 0.145 * S;
  const juncH = 0.115 * S;
  const juncD = 0.072 * S;
  const juncY = -0.078 * S;
  const boomY = 0.056 * S;
  const armLen = armLength * S;
  const boomTipZ = plateD + armLen;
  const gimbalY = boomY + 0.042 * S;
  const camW = 0.156 * S;
  const camH = 0.122 * S;
  const camD = 0.285 * S;
  const camCenterZ = 0.024 * S;
  const camFrontZ = camCenterZ + camD * 0.5;
  const camRearZ = camCenterZ - camD * 0.5;
  const yokeSpan = camW + 0.022 * S;
  const yokeH = 0.140 * S;
  const pitchLocalY = 0.042 * S + yokeH - 0.022 * S;
  const lensFrontZ = camFrontZ + 0.054 * S;
  const panRad = (panAngle * Math.PI) / 180;
  const tiltRad = 0.20;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const conduitPortX = -juncW * 0.5 - 0.058 * S;
  const conduitPortY = juncY;
  const conduitPortZ = plateD + juncD * 0.44;

  const L = strictLayout({
    S, plateW, plateH, plateD, juncW, juncH, juncD, juncY,
    boomY, armLen, boomTipZ, gimbalY,
    camW, camH, camD, camCenterZ, camFrontZ, camRearZ,
    yokeSpan, yokeH, pitchLocalY, lensFrontZ, panRad, tiltRad, smoothVal,
    conduitPortX, conduitPortY, conduitPortZ, hasArmoredCage
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.36,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_cam_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.08, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBolt = makeMat('mat_cam_bolt', 'metal_hardware', {
    color: pal.bolt, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_cam_lens_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.28,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cam_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_steel) matByName.mat_cam_steel.color.set(p.steel);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
    if (matByName.mat_cam_bolt) matByName.mat_cam_bolt.color.set(p.bolt);
    if (matByName.mat_cam_led) {
      matByName.mat_cam_led.color.set(lHex);
      setDayEmissive(matByName.mat_cam_led, lHex, 0.30);
      setNightEmissive(matByName.mat_cam_led, lHex, 1.65);
    }
  });

  // 1. Static Wall Mount Plate, Junction Box, Conduit & Cantilever Boom
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const cut = 0.028 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-hw + cut, hh], [hw - cut, hh], [hw, hh - cut], [hw, -hh + cut],
      [hw - cut, -hh], [-hw + cut, -hh], [-hw, -hh + cut], [-hw, hh - cut]
    ],
    L.plateD, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const wallPlate = markNamedPart(makeMesh('wall_anchor_plate', plateGeo, matSteel));
  wallPlate.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const rBolt = 0.011 * S;
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6));
  const washerGeo = new THREE.CylinderGeometry(rBolt * 1.42, rBolt * 1.42, 0.006 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (hw - 0.032 * S);
      const by = sy * (hh - 0.034 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const washer = makeMesh(`wall_washer_${tag}`, washerGeo, matRubber);
      washer.rotation.x = Math.PI / 2;
      washer.position.set(bx, by, L.plateD + 0.002 * S);
      animGroup.add(washer);

      const bolt = makeMesh(`wall_bolt_${tag}`, boltGeo, matBolt);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(bx, by, L.plateD + 0.010 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  const juncGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.juncW, L.juncH, L.juncD, 0.010 * S, 2, L.smoothVal));
  const junctionBox = markNamedPart(makeMesh('wall_junction_box', juncGeo, matSteel));
  junctionBox.position.set(0, L.juncY, L.plateD + L.juncD * 0.5 - 0.008 * S);
  animGroup.add(junctionBox);
  juncGeo.dispose();

  const juncLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.juncW * 0.88, L.juncH * 0.84, 0.014 * S, 0.005 * S, 2, L.smoothVal));
  const juncLid = makeMesh('junction_box_cover', juncLidGeo, matBody);
  juncLid.position.set(0, L.juncY, L.plateD + L.juncD - 0.005 * S);
  animGroup.add(juncLid);
  juncLidGeo.dispose();

  const matWarnDecal = makeCanvasDecal('mat_cam_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, 20);
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -20; x < w + 20; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 2, 20);
      ctx2d.lineTo(x - 12, 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-B // CCTV', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('junction_warning_plate', juncLid, matWarnDecal, [L.juncW * 0.72, L.juncH * 0.46], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const conduitGeo = makeTaperedTube(
    [[-L.juncW * 0.42, L.conduitPortY, L.conduitPortZ], [L.conduitPortX, L.conduitPortY, L.conduitPortZ]],
    0.015 * S, 8, 10, { capEnds: true }
  );
  const conduitStub = markNamedPart(makeMesh('conduit_entry_pipe', conduitGeo, matSteel));
  animGroup.add(conduitStub);
  conduitGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.022 * S, 0.020 * S], [0.017 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const leftGland = makeMesh('conduit_gland_l', glandGeo, matBolt);
  leftGland.rotation.z = Math.PI / 2;
  leftGland.position.set(-L.juncW * 0.5 + 0.002 * S, L.conduitPortY, L.conduitPortZ);
  animGroup.add(leftGland);

  const rightGland = makeMesh('conduit_gland_r', glandGeo, matBolt);
  rightGland.rotation.z = -Math.PI / 2;
  rightGland.position.set(L.juncW * 0.5 - 0.002 * S, L.conduitPortY, L.conduitPortZ);
  animGroup.add(rightGland);
  glandGeo.dispose();

  const boomFlangeGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.044 * S, 0.022 * S], [0.036 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const boomFlange = makeMesh('boom_wall_flange', boomFlangeGeo, matSteel);
  boomFlange.rotation.x = Math.PI / 2;
  boomFlange.position.set(0, L.boomY, L.plateD - 0.006 * S);
  animGroup.add(boomFlange);
  boomFlangeGeo.dispose();

  const boomArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, L.armLen + 0.018 * S, 0.011 * S, 2, L.smoothVal));
  const boomArm = markNamedPart(makeMesh('boom_cantilever_arm', boomArmGeo, matSteel));
  boomArm.position.set(0, L.boomY, L.plateD + L.armLen * 0.5);
  animGroup.add(boomArm);
  boomArmGeo.dispose();

  makeStrutBetween(
    'boom_gusset_brace',
    [0, L.juncY + L.juncH * 0.36, L.plateD + 0.012 * S],
    [0, L.boomY - 0.016 * S, L.plateD + L.armLen * 0.64],
    [0.017 * S, 0.014 * S],
    matSteel,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const boomCollarGeo = makeLatheProfile([
    [0, -0.032 * S], [0.036 * S, -0.032 * S], [0.044 * S, -0.020 * S],
    [0.044 * S, 0.028 * S], [0.048 * S, 0.036 * S], [0.044 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const boomCollar = markNamedPart(makeMesh('boom_turret_collar', boomCollarGeo, matSteel));
  boomCollar.position.set(0, L.boomY, L.boomTipZ);
  animGroup.add(boomCollar);
  boomCollarGeo.dispose();

  const flexCableGeo = makeTaperedTube([
    [L.juncW * 0.5 + 0.014 * S, L.conduitPortY, L.conduitPortZ],
    [L.juncW * 0.5 + 0.052 * S, L.juncY - 0.018 * S, L.plateD + L.armLen * 0.36],
    [0.048 * S, L.boomY - 0.034 * S, L.plateD + L.armLen * 0.72],
    [0.024 * S, L.boomY - 0.012 * S, L.boomTipZ - 0.012 * S]
  ], 0.010 * S, 16, 8, { capEnds: true });
  const flexCable = markNamedPart(makeMesh('armored_flex_conduit', flexCableGeo, matRubber));
  animGroup.add(flexCable);
  flexCableGeo.dispose();

  // 2. Rotary Pan Gimbal (turret_yaw_pivot -> turret_yaw_offset)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.gimbalY, L.boomTipZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-65, 65] },
    idleMotion: { swayAmpDeg: 45, swayHz: 0.16 }
  }));
  const turretYawOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, L.panRad, 0] });

  const turntableGeo = makeLatheProfile([
    [0, -0.010 * S], [0.040 * S, -0.010 * S], [0.046 * S, 0.004 * S],
    [0.046 * S, 0.028 * S], [0.040 * S, 0.038 * S], [0, 0.038 * S]
  ], 16);
  const turntable = markNamedPart(makeMesh('gimbal_pan_turntable', turntableGeo, matSteel));
  turretYawOffset.add(turntable);
  turntableGeo.dispose();

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeSpan + 0.032 * S, 0.024 * S, 0.068 * S, 0.007 * S, 2, L.smoothVal));
  const yokeBase = makeMesh('gimbal_yoke_base', yokeBaseGeo, matSteel);
  yokeBase.position.set(0, 0.042 * S, 0);
  turretYawOffset.add(yokeBase);
  yokeBaseGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.yokeH, 0.056 * S, 0.006 * S, 2, L.smoothVal));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.022 * S, 0.016 * S],
    [0.022 * S, 0.028 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const axlePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.042 * S, 10);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.yokeSpan * 0.5 + 0.009 * S);
    const arm = makeMesh(`gimbal_yoke_arm_${sideTag}`, yokeArmGeo, matSteel);
    arm.position.set(armX, 0.042 * S + L.yokeH * 0.5, 0);
    turretYawOffset.add(arm);

    const pin = makeMesh(`gimbal_trunnion_pin_${sideTag}`, axlePinGeo, matBolt);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(sx * (L.yokeSpan * 0.5 - 0.006 * S), L.pitchLocalY, 0);
    turretYawOffset.add(pin);

    const thumbKnob = makeMesh(`gimbal_lock_knob_${sideTag}`, knobGeo, matBolt);
    thumbKnob.rotation.z = -sx * (Math.PI / 2);
    thumbKnob.position.set(armX + sx * 0.007 * S, L.pitchLocalY, 0);
    turretYawOffset.add(thumbKnob);
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();
  axlePinGeo.dispose();

  // 3. Tilt Pitch Camera Head (barrel_pitch_pivot -> barrel_pitch_offset)
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawOffset, [0, L.pitchLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 45] }
  }));
  const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.tiltRad, 0, 0] });

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.016 * S, 2, L.smoothVal, 0.95));
  const cameraHousing = markNamedPart(makeMesh('camera_main_housing', housingGeo, matBody));
  cameraHousing.position.set(0, 0, L.camCenterZ);
  barrelPitchOffset.add(cameraHousing);
  housingGeo.dispose();

  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW + 0.012 * S, 0.020 * S, L.camD * 0.62, 0.004 * S, 1, 2.8));
  const accentStripe = makeMesh('camera_trim_band', stripeGeo, matTrim);
  accentStripe.position.set(0, 0.022 * S, L.camCenterZ - 0.014 * S);
  barrelPitchOffset.add(accentStripe);
  stripeGeo.dispose();

  const visorW = L.camW + 0.028 * S;
  const visorD = L.camD + 0.092 * S;
  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorW, 0.022 * S, visorD, 0.007 * S, 2, L.smoothVal));
  const sunVisor = markNamedPart(makeMesh('camera_sun_visor_hood', visorGeo, matBody));
  sunVisor.position.set(0, L.camH * 0.5 + 0.012 * S, L.camCenterZ + 0.036 * S);
  barrelPitchOffset.add(sunVisor);
  visorGeo.dispose();

  const visorCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.048 * S, 0.095 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`visor_side_flap_${sx > 0 ? 'l' : 'r'}`, visorCheekGeo, matTrim);
    cheek.position.set(sx * (visorW * 0.5 - 0.008 * S), L.camH * 0.5 - 0.016 * S, L.camFrontZ + 0.028 * S);
    barrelPitchOffset.add(cheek);
  }
  visorCheekGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (let fi = 0; fi < 3; fi++) {
      const fin = makeMesh(`cooling_fin_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matSteel);
      fin.position.set(sx * (L.camW * 0.5 + 0.004 * S), -0.012 * S, L.camRearZ + (0.042 + fi * 0.026) * S);
      barrelPitchOffset.add(fin);
    }
  }
  finGeo.dispose();

  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.88, L.camH * 0.84, 0.024 * S, 0.008 * S, 2, L.smoothVal));
  const rearCap = markNamedPart(makeMesh('camera_rear_bulkhead', rearCapGeo, matSteel));
  rearCap.position.set(0, 0, L.camRearZ - 0.006 * S);
  barrelPitchOffset.add(rearCap);
  rearCapGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const grommet = makeMesh(`rear_cable_grommet_${sx > 0 ? 'l' : 'r'}`, grommetGeo, matRubber);
    grommet.rotation.x = -Math.PI / 2;
    grommet.position.set(sx * 0.036 * S, -0.022 * S, L.camRearZ - 0.016 * S);
    barrelPitchOffset.add(grommet);
  }
  grommetGeo.dispose();

  const antGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.016 * S], [0.005 * S, 0.022 * S],
    [0.004 * S, 0.112 * S], [0.007 * S, 0.120 * S], [0, 0.124 * S]
  ], 10);
  const antenna = markNamedPart(makeMesh('telemetry_whip_antenna', antGeo, matRubber));
  antenna.position.set(-L.camW * 0.34, L.camH * 0.5 + 0.018 * S, L.camRearZ + 0.044 * S);
  antenna.rotation.x = -0.14;
  barrelPitchOffset.add(antenna);
  antGeo.dispose();

  // Front Recessed Optical Face, Multi-Step Lens, IR Ring & Tally LED
  const bezelGeo = makeRecessedPanel(L.camW * 0.88, L.camH * 0.84, 0.026 * S, 0.016 * S, 0.015 * S, 0.005 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('camera_front_bezel', bezelGeo, matSteel));
  frontBezel.position.set(0, 0, L.camFrontZ + 0.006 * S);
  barrelPitchOffset.add(frontBezel);
  bezelGeo.dispose();

  const lensBarrelGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.020 * S], [0.038 * S, 0.024 * S],
    [0.038 * S, 0.048 * S], [0.041 * S, 0.052 * S], [0.034 * S, 0.056 * S], [0, 0.056 * S]
  ], 18);
  const lensBarrel = markNamedPart(makeMesh('camera_optical_barrel', lensBarrelGeo, matSteel));
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, -0.004 * S, L.camFrontZ - 0.002 * S);
  barrelPitchOffset.add(lensBarrel);
  lensBarrelGeo.dispose();

  const apertureGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.012 * S, 16);
  const apertureCore = makeMesh('camera_lens_aperture', apertureGeo, matRubber);
  apertureCore.rotation.x = Math.PI / 2;
  apertureCore.position.set(0, -0.004 * S, L.lensFrontZ - 0.005 * S);
  barrelPitchOffset.add(apertureCore);
  apertureGeo.dispose();

  const rGlass = 0.029 * S;
  const lensGlassGeo = new THREE.SphereGeometry(rGlass, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const lensGlass = markNamedPart(makeMesh('camera_lens_glass', lensGlassGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI / 2;
  lensGlass.position.set(0, -0.004 * S, L.lensFrontZ - 0.014 * S);
  barrelPitchOffset.add(lensGlass);
  lensGlassGeo.dispose();

  const rIrLed = 0.0055 * S;
  const irLedGeo = new THREE.SphereGeometry(rIrLed, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const diode = makeMesh(`ir_emitter_led_${i + 1}`, irLedGeo, matLed, false);
    diode.position.set(Math.cos(ang) * 0.049 * S, -0.004 * S + Math.sin(ang) * 0.044 * S, L.camFrontZ + 0.014 * S);
    barrelPitchOffset.add(diode);
  }
  irLedGeo.dispose();

  const tallyGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const tallyLed = markNamedPart(makeMesh('recording_tally_led', tallyGeo, matLed, false));
  tallyLed.position.set(0.048 * S, 0.036 * S, L.camFrontZ + 0.016 * S);
  barrelPitchOffset.add(tallyLed);
  tallyGeo.dispose();

  // Under-Slung Auxiliary IR Floodlight Pod
  const podMountGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.068 * S, 0.004 * S, 1, 2.8);
  const podMount = makeMesh('ir_pod_neck', podMountGeo, matSteel);
  podMount.position.set(0, -L.camH * 0.5 - 0.006 * S, L.camCenterZ + 0.048 * S);
  barrelPitchOffset.add(podMount);
  podMountGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.034 * S, 0.096 * S, 0.008 * S, 2, L.smoothVal));
  const irPod = markNamedPart(makeMesh('ir_floodlight_pod', podGeo, matSteel));
  irPod.position.set(0, -L.camH * 0.5 - 0.026 * S, L.camCenterZ + 0.056 * S);
  barrelPitchOffset.add(irPod);
  podGeo.dispose();

  const podLensGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 12);
  for (const sx of [-1, 1]) {
    const pLens = makeMesh(`ir_pod_emitter_${sx > 0 ? 'l' : 'r'}`, podLensGeo, matLed, false);
    pLens.rotation.x = Math.PI / 2;
    pLens.position.set(sx * 0.024 * S, -L.camH * 0.5 - 0.026 * S, L.camCenterZ + 0.104 * S);
    barrelPitchOffset.add(pLens);
  }
  podLensGeo.dispose();

  // Side Asset Tag Decals
  const matSideTag = makeCanvasDecal('mat_cam_side_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B31';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D49B2A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAM-04', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 96, roughness: 0.40, metalness: 0.15 });
  mountSurfaceDecal('camera_tag_l', cameraHousing, matSideTag, [0.11 * S, 0.042 * S], {
    face: '+x',
    offsetUV: [0.032 * S, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: barrelPitchOffset
  });
  mountSurfaceDecal('camera_tag_r', cameraHousing, matSideTag, [0.11 * S, 0.042 * S], {
    face: '-x',
    offsetUV: [-0.032 * S, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: barrelPitchOffset
  });

  // 4. Optional Heavy Anti-Vandal Armored Steel Cage (Structure Knob)
  if (L.hasArmoredCage) {
    const cw = L.camW * 0.5 + 0.028 * S;
    const chTop = L.camH * 0.5 + 0.032 * S;
    const chBot = -L.camH * 0.5 - 0.052 * S;
    const czFront = L.lensFrontZ + 0.034 * S;
    const czBack = L.camCenterZ + 0.020 * S;
    const rCage = 0.0065 * S;

    const frontFrameGeo = makeTaperedTube([
      [-cw, chTop, czFront], [cw, chTop, czFront],
      [cw, chBot, czFront], [-cw, chBot, czFront]
    ], rCage, 24, 8, { closed: true });
    const frontFrame = markNamedPart(makeMesh('cage_front_frame', frontFrameGeo, matSteel));
    barrelPitchOffset.add(frontFrame);
    frontFrameGeo.dispose();

    const sideRailGeo = makeTaperedTube([
      [0, 0, czBack], [0, 0, czFront]
    ], rCage, 8, 8, { capEnds: true });
    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.024 * S, 0.004 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      for (const [ri, ry] of [[1, chTop], [2, chBot]]) {
        const rail = makeMesh(`cage_side_rail_${sTag}_${ri}`, sideRailGeo, matSteel);
        rail.position.set(sx * cw, ry, 0);
        barrelPitchOffset.add(rail);
      }
      const rearPost = makeStrutBetween(
        `cage_rear_post_${sTag}`,
        [sx * cw, chBot, czBack],
        [sx * cw, chTop, czBack],
        rCage,
        matSteel,
        { embed: 0.008 * S, radialSeg: 8, parent: barrelPitchOffset }
      );
      void rearPost;

      const mountTab = makeMesh(`cage_mount_tab_${sTag}`, tabGeo, matBolt);
      mountTab.position.set(sx * (L.camW * 0.5 + 0.012 * S), -0.010 * S, czBack);
      barrelPitchOffset.add(mountTab);
    }
    sideRailGeo.dispose();
    tabGeo.dispose();

    for (const [bi, bx] of [[1, -0.056 * S], [2, 0.056 * S]]) {
      makeStrutBetween(
        `cage_guard_bar_${bi}`,
        [bx, chBot, czFront],
        [bx, chTop, czFront],
        rCage * 0.85,
        matSteel,
        { embed: 0.008 * S, radialSeg: 8, parent: barrelPitchOffset }
      );
    }
    makeStrutBetween(
      'cage_cross_bar_top',
      [-cw, chTop - 0.038 * S, czFront],
      [cw, chTop - 0.038 * S, czFront],
      rCage * 0.85,
      matSteel,
      { embed: 0.008 * S, radialSeg: 8, parent: barrelPitchOffset }
    );
    makeStrutBetween(
      'cage_cross_bar_bot',
      [-cw, chBot + 0.036 * S, czFront],
      [cw, chBot + 0.036 * S, czFront],
      rCage * 0.85,
      matSteel,
      { embed: 0.008 * S, radialSeg: 8, parent: barrelPitchOffset }
    );
  }

  // 5. Sockets & Analytical Colliders
  addSocket('turret_muzzle', barrelPitchOffset, [0, -0.004 * S, L.lensFrontZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [L.conduitPortX, L.conduitPortY, L.conduitPortZ], [0, -Math.PI / 2, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([wallPlate, junctionBox, boomArm], {
    name: 'col_wall_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([cameraHousing, sunVisor, irPod], {
    name: 'col_camera_head',
    type: 'box',
    parentNode: barrelPitchOffset,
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