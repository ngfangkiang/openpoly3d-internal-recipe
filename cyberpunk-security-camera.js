// Asset: cyberpunk_security_camera | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted pan/tilt cyberpunk surveillance camera with armored shroud, recessed optics, and night alert LEDs.
export const meta = {
  id: 'cyberpunk_security_camera',
  name: 'Cyberpunk Security Camera',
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
  affordances: ['placeable_wall', 'pan_tilt_gimbal', 'stealth_trigger', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'security', 'camera', 'surveillance', 'stealth', 'scifi', 'trigger', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical lens aperture for attaching scanning cones, laser beams, or alert VFX',
    port_a: 'Lower conduit port on wall junction box for modular power cables or pipes',
    top_stack: 'Upper housing rail mount for status beacons or auxiliary micro-sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_corp',
      options: ['neo_corp', 'hazard_yellow', 'stealth_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    hasArmoredShroud: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -60,
      max: 60,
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neo-Corp Sentinel',
      values: { colorway: 'neo_corp', accentColor: '', housingLength: 0.42, hasArmoredShroud: true, panAngleDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Cam',
      values: { colorway: 'stealth_noir', accentColor: '', housingLength: 0.32, hasArmoredShroud: false, panAngleDeg: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Sector Scanner',
      values: { colorway: 'hazard_yellow', accentColor: '', housingLength: 0.56, hasArmoredShroud: true, panAngleDeg: 25, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Alert Overwatch',
      values: { colorway: 'stealth_noir', accentColor: '#FF3B6B', housingLength: 0.46, hasArmoredShroud: true, panAngleDeg: -20, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Bare Optical Unit',
      values: { colorway: 'neo_corp', accentColor: '#00E5FF', housingLength: 0.48, hasArmoredShroud: false, panAngleDeg: 15, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cyberpunk_laser_tripwire',
    'wall_access_keypad',
    'neon_warning_beacon',
    'armored_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_corp', 'hazard_yellow', 'stealth_noir'], 'neo_corp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingLength = clamp(options.housingLength, 0.32, 0.56, 0.42);
  const hasArmoredShroud = options.hasArmoredShroud !== undefined ? Boolean(options.hasArmoredShroud) : true;
  const panAngleDeg = clamp(options.panAngleDeg, -60, 60, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingLength, hasArmoredShroud, panAngleDeg, nightMode, scale: scaleVal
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
    neo_corp:      { armor: '#D6DDE6', chassis: '#2C333D', metal: '#6E7A8A', brass: '#D4A24C', cable: '#232830', glow: '#00E5FF' },
    hazard_yellow: { armor: '#E0A82E', chassis: '#2B2F36', metal: '#586270', brass: '#B8C4D0', cable: '#1F2329', glow: '#FF9E2C' },
    stealth_noir:  { armor: '#343B46', chassis: '#1E232B', metal: '#768394', brass: '#C46A3B', cable: '#181C22', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_corp;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plateW = 0.24 * S;
  const plateH = 0.30 * S;
  const plateD = 0.036 * S;
  const camW = 0.19 * S;
  const camH = 0.16 * S;
  const camLen = housingLength * S;
  const camZOff = camLen * 0.06;
  const armEndZ = plateD + 0.22 * S + camLen * 0.30;
  const armEndY = 0.052 * S;
  const panPivotY = armEndY - 0.044 * S;
  const yokeDrop = 0.115 * S;
  const yokeHalfW = camW * 0.5 + 0.024 * S;
  const rSlew = 0.044 * S;
  const rTrunnion = 0.026 * S;
  const rLensOuter = camH * 0.39;
  const rLensInner = rLensOuter * 0.72;
  const rIris = rLensInner * 0.62;
  const rBolt = 0.013 * S;
  const rAux = 0.020 * S;
  const lensLen = 0.068 * S;
  const camFrontZ = camZOff + camLen * 0.5;
  const camRearZ = camZOff - camLen * 0.5;
  const lensFrontZ = camFrontZ + lensLen;
  const panAngleRad = (panAngleDeg * Math.PI) / 180;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, plateW, plateH, plateD, camW, camH, camLen, camZOff,
    armEndZ, armEndY, panPivotY, yokeDrop, yokeHalfW,
    rSlew, rTrunnion, rLensOuter, rLensInner, rIris, rBolt, rAux,
    lensLen, camFrontZ, camRearZ, lensFrontZ, panAngleRad, smooth
  });

  const matArmor = makeMat('mat_cam_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_cam_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_cam_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_cam_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'carbon_weave'
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cam_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_corp;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cam_armor) matByName.mat_cam_armor.color.set(p.armor);
    if (matByName.mat_cam_chassis) matByName.mat_cam_chassis.color.set(p.chassis);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_brass) matByName.mat_cam_brass.color.set(p.brass);
    if (matByName.mat_cam_cable) matByName.mat_cam_cable.color.set(p.cable);
    if (matByName.mat_cam_emissive) {
      matByName.mat_cam_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_cam_emissive, gHex, 0.35);
      setNightEmissive(matByName.mat_cam_emissive, gHex, 1.65);
    }
  });

  // ---- Wall Mount Base & Power Conduit (Static on animGroup) ----
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, L.smooth));
  const wallPlate = markNamedPart(makeMesh('wall_mount_plate', plateGeo, matChassis));
  wallPlate.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.76, L.plateH * 0.56, 0.026 * S, 0.010 * S, 2, L.smooth));
  const wallFlange = makeMesh('wall_mount_flange', flangeGeo, matArmor);
  wallFlange.position.set(0, 0.028 * S, L.plateD + 0.008 * S);
  animGroup.add(wallFlange);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.020 * S, 6));
  for (const [bIdx, bx, by] of [
    [1, -L.plateW * 0.38,  L.plateH * 0.38],
    [2,  L.plateW * 0.38,  L.plateH * 0.38],
    [3, -L.plateW * 0.38, -L.plateH * 0.38],
    [4,  L.plateW * 0.38, -L.plateH * 0.38]
  ]) {
    const bolt = makeMesh(`wall_anchor_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(bx, by, L.plateD + 0.006 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const jBoxGeo = makeRecessedPanel(0.112 * S, 0.088 * S, 0.056 * S, 0.015 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const jBox = markNamedPart(makeMesh('wall_junction_box', jBoxGeo, matMetal));
  jBox.position.set(0, -L.plateH * 0.31, L.plateD + 0.022 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const matWallDecal = makeCanvasDecal('mat_cam_wall_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillStyle = '#1E232B';
    for (let x = -16; x < w + 16; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 18); ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAM-09', w * 0.5, 58, w - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('24V OPTIC BUS', w * 0.5, 86, w - 24);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('wall_junction_placard', jBox, matWallDecal, [0.076 * S, 0.052 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const conduitGeo = makeTaperedTube([
    [0, -L.plateH * 0.38, L.plateD + 0.022 * S],
    [0, -L.plateH * 0.52, L.plateD + 0.018 * S],
    [0, -L.plateH * 0.62, 0.022 * S]
  ], 0.016 * S, 12, 8);
  const conduitPipe = makeMesh('power_conduit_pipe', conduitGeo, matCable);
  animGroup.add(conduitPipe);
  conduitGeo.dispose();

  const portCollarGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.019 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const portCollar = makeMesh('power_port_collar', portCollarGeo, matBrass);
  portCollar.position.set(0, -L.plateH * 0.635, 0.022 * S);
  animGroup.add(portCollar);
  portCollarGeo.dispose();

  const wallLedGeo = makeRoundedBox(0.014 * S, 0.058 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const wallLed = makeMesh('wall_status_led', wallLedGeo, matGlow, false);
  wallLed.position.set(L.plateW * 0.30, 0.056 * S, L.plateD + 0.020 * S);
  animGroup.add(wallLed);
  wallLedGeo.dispose();

  // ---- Cantilevered Support Boom & Slew Ring ----
  const armLen = L.armEndZ - (L.plateD + 0.004 * S);
  const armBoomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-armLen * 0.5, -0.024 * S],
    [ armLen * 0.5, -0.016 * S],
    [ armLen * 0.5,  0.026 * S],
    [-armLen * 0.5,  0.036 * S]
  ], 0.064 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const armBoom = markNamedPart(makeMesh('cantilever_boom', armBoomGeo, matArmor));
  armBoom.position.set(0, L.armEndY, L.plateD + 0.004 * S + armLen * 0.5);
  animGroup.add(armBoom);
  armBoomGeo.dispose();

  makeStrutBetween('boom_gusset_strut',
    [0, -0.044 * S, L.plateD + 0.014 * S],
    [0, L.armEndY - 0.008 * S, L.armEndZ - 0.055 * S],
    [0.018 * S, 0.014 * S], matMetal, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const slewBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSlew * 1.12, 0],
    [L.rSlew * 1.18, 0.012 * S],
    [L.rSlew * 1.04, 0.036 * S],
    [L.rSlew * 0.88, 0.048 * S],
    [0, 0.048 * S]
  ], 16));
  const slewBase = markNamedPart(makeMesh('slew_ring_housing', slewBaseGeo, matMetal));
  slewBase.position.set(0, L.panPivotY - 0.006 * S, L.armEndZ);
  animGroup.add(slewBase);
  slewBaseGeo.dispose();

  // ---- Pan Gimbal (turret_yaw_pivot -> pan_offset) ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.panPivotY, L.armEndZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-75, 75] }
  }));
  const panOffset = makeOffsetGroup(turretYawPivot, 'pan_offset', { rot: [0, L.panAngleRad, 0] });

  const yokeCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rSlew * 0.92, -0.024 * S],
    [L.rSlew * 0.98, -0.008 * S],
    [L.rSlew * 0.82,  0.014 * S],
    [0,  0.014 * S]
  ], 16));
  const yokeCrown = makeMesh('gimbal_yoke_crown', yokeCrownGeo, matChassis);
  panOffset.add(yokeCrown);
  yokeCrownGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.022 * S, 0.028 * S, 0.056 * S, 0.008 * S, 2, L.smooth));
  const yokeBar = makeMesh('gimbal_yoke_crossbar', yokeBarGeo, matMetal);
  yokeBar.position.set(0, -0.024 * S, 0);
  panOffset.add(yokeBar);
  yokeBarGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.yokeDrop + 0.014 * S, 0.054 * S, 0.008 * S, 2, L.smooth));
  const trunnionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rTrunnion, 0], [L.rTrunnion, 0.016 * S], [L.rTrunnion * 0.72, 0.022 * S], [0, 0.022 * S]
  ], 12));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const fork = makeMesh(`gimbal_fork_${side}`, cheekGeo, matMetal);
    fork.position.set(sx * L.yokeHalfW, -0.024 * S - (L.yokeDrop - 0.012 * S) * 0.5, 0);
    panOffset.add(fork);

    const cap = makeMesh(`gimbal_trunnion_${side}`, trunnionGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(sx * (L.yokeHalfW + 0.008 * S), -L.yokeDrop, 0);
    panOffset.add(cap);
  }
  cheekGeo.dispose(); trunnionGeo.dispose();

  // ---- Tilt Camera Assembly (barrel_pitch_pivot -> tilt_offset) ----
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', panOffset, [0, -L.yokeDrop, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 30] }
  }));
  const tiltOffset = makeOffsetGroup(barrelPitchPivot, 'tilt_offset', { rot: [0.22, 0, 0] });

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camLen, 0.022 * S, 2, L.smooth, 0.94));
  const camBody = markNamedPart(makeMesh('camera_chassis', bodyGeo, matArmor));
  camBody.position.set(0, 0, L.camZOff);
  tiltOffset.add(camBody);
  bodyGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.56, 0.026 * S, L.camLen * 0.78, 0.008 * S, 2, L.smooth));
  const topRail = makeMesh('camera_top_rail', topRailGeo, matChassis);
  topRail.position.set(0, L.camH * 0.5 + 0.008 * S, L.camZOff - 0.012 * S);
  tiltOffset.add(topRail);
  topRailGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.44, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.3));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`camera_cooling_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.camH * 0.5 + 0.022 * S, L.camRearZ + (0.048 + i * 0.036) * S);
    tiltOffset.add(fin);
  }
  finGeo.dispose();

  const rearSinkGeo = makeRecessedPanel(L.camW * 0.78, L.camH * 0.72, 0.032 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearSink = markNamedPart(makeMesh('camera_rear_heatsink', rearSinkGeo, matChassis));
  rearSink.position.set(0, 0, L.camRearZ - 0.008 * S);
  tiltOffset.add(rearSink);
  rearSinkGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ventGeo = makeRecessedPanel(0.020 * S, L.camH * 0.46, L.camLen * 0.46, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const vent = makeMesh(`camera_side_vent_${side}`, ventGeo, matChassis);
    vent.position.set(sx * (L.camW * 0.5 + 0.002 * S), -0.006 * S, L.camZOff - 0.018 * S);
    tiltOffset.add(vent);
    ventGeo.dispose();

    const rearCableGeo = makeTaperedTube([
      [sx * (L.camW * 0.28), -L.camH * 0.16, L.camRearZ - 0.006 * S],
      [sx * (L.camW * 0.46), -L.camH * 0.20, L.camRearZ - 0.042 * S],
      [sx * (L.camW * 0.48),  0.006 * S,     -0.012 * S]
    ], 0.009 * S, 10, 6);
    const rearCable = makeMesh(`camera_rear_cable_${side}`, rearCableGeo, matCable);
    tiltOffset.add(rearCable);
    rearCableGeo.dispose();
  }

  // ---- Front Optical Barrel, Glass Dome & Energy Core ----
  const lensOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLensOuter * 1.10, 0],
    [L.rLensOuter * 1.08, L.lensLen * 0.42],
    [L.rLensOuter * 0.98, L.lensLen * 0.88],
    [L.rLensOuter * 0.86, L.lensLen],
    [0, L.lensLen]
  ], 20));
  const lensOuter = markNamedPart(makeMesh('lens_barrel_outer', lensOuterGeo, matChassis));
  lensOuter.rotation.x = Math.PI / 2;
  lensOuter.position.set(0, 0.004 * S, L.camFrontZ - 0.012 * S);
  tiltOffset.add(lensOuter);
  lensOuterGeo.dispose();

  const lensInnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLensInner * 1.08, 0],
    [L.rLensInner * 1.02, 0.022 * S],
    [L.rLensInner * 0.84, 0.026 * S],
    [0, 0.026 * S]
  ], 18));
  const lensInner = makeMesh('lens_barrel_inner', lensInnerGeo, matMetal);
  lensInner.rotation.x = Math.PI / 2;
  lensInner.position.set(0, 0.004 * S, L.lensFrontZ - 0.022 * S);
  tiltOffset.add(lensInner);
  lensInnerGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rLensInner * 0.88, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.48);
  const lensGlass = markNamedPart(makeMesh('lens_glass_dome', domeGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI / 2;
  lensGlass.position.set(0, 0.004 * S, L.lensFrontZ - 0.014 * S);
  tiltOffset.add(lensGlass);
  domeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tiltOffset, [0, 0.004 * S, L.lensFrontZ - 0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 14, spinAxis: 'z' }
  }));

  const irisGeo = new THREE.TorusGeometry(L.rIris, 0.0065 * S, 8, 20);
  const irisRing = makeMesh('optic_iris_ring', irisGeo, matGlow, false);
  corePivot.add(irisRing);
  irisGeo.dispose();

  const coreEyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rIris * 0.42, 0)));
  const coreEye = makeMesh('scanner_core_eye', coreEyeGeo, matGlow, false);
  coreEye.position.set(0, 0, 0.006 * S);
  corePivot.add(coreEye);
  coreEyeGeo.dispose();

  // ---- Asymmetric Auxiliary IR Sensor Pod & Status Strip ----
  const auxPodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rAux, 0], [L.rAux * 0.94, 0.036 * S], [L.rAux * 0.72, 0.042 * S], [0, 0.042 * S]
  ], 12));
  const auxPod = markNamedPart(makeMesh('aux_ir_sensor_pod', auxPodGeo, matMetal));
  auxPod.rotation.x = Math.PI / 2;
  auxPod.position.set(-L.camW * 0.34, -L.camH * 0.28, L.camFrontZ - 0.010 * S);
  tiltOffset.add(auxPod);
  auxPodGeo.dispose();

  const auxLedGeo = new THREE.SphereGeometry(L.rAux * 0.48, 8, 6);
  const auxLed = makeMesh('aux_ir_led', auxLedGeo, matGlow, false);
  auxLed.position.set(-L.camW * 0.34, -L.camH * 0.28, L.camFrontZ + 0.032 * S);
  tiltOffset.add(auxLed);
  auxLedGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.056 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const statusBar = makeMesh('camera_status_led_bar', statusBarGeo, matGlow, false);
  statusBar.position.set(L.camW * 0.26, -L.camH * 0.32, L.camFrontZ + 0.004 * S);
  tiltOffset.add(statusBar);
  statusBarGeo.dispose();

  // ---- Conditional Structure: Armored Shroud, Cheek Plates & Telemetry Antennas ----
  let decalHostL = camBody;
  let decalHostR = camBody;

  if (hasArmoredShroud) {
    const hoodLen = L.camLen * 0.92 + 0.072 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-hoodLen * 0.46,  0.002 * S],
      [ hoodLen * 0.48,  0.002 * S],
      [ hoodLen * 0.54,  0.026 * S],
      [ hoodLen * 0.38,  0.044 * S],
      [-hoodLen * 0.42,  0.044 * S],
      [-hoodLen * 0.50,  0.022 * S]
    ], L.camW + 0.038 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const visorHood = markNamedPart(makeMesh('armored_visor_hood', hoodGeo, matArmor));
    visorHood.position.set(0, L.camH * 0.5 + 0.008 * S, L.camZOff + 0.036 * S);
    tiltOffset.add(visorHood);
    hoodGeo.dispose();

    const cheekPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.camH * 0.64, L.camLen * 0.68, 0.008 * S, 2, L.smooth));
    const shroudRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cheek = markNamedPart(makeMesh(`shroud_cheek_armor_${side}`, cheekPlateGeo, matArmor));
      cheek.position.set(sx * (L.camW * 0.5 + 0.012 * S), 0.008 * S, L.camZOff + 0.014 * S);
      tiltOffset.add(cheek);
      if (side === 'l') decalHostL = cheek; else decalHostR = cheek;

      for (const [rIdx, rz] of [[1, -L.camLen * 0.24], [2, L.camLen * 0.24]]) {
        const rivet = makeMesh(`shroud_rivet_${side}_${rIdx}`, shroudRivetGeo, matBrass);
        rivet.position.set(sx * (L.camW * 0.5 + 0.024 * S), 0.034 * S, L.camZOff + 0.014 * S + rz);
        tiltOffset.add(rivet);
      }
    }
    cheekPlateGeo.dispose(); shroudRivetGeo.dispose();

    const antWhipGeo = makeTaperedTube([
      [L.camW * 0.36, L.camH * 0.5 + 0.042 * S, L.camRearZ + 0.045 * S],
      [L.camW * 0.42, L.camH * 0.5 + 0.145 * S, L.camRearZ + 0.015 * S],
      [L.camW * 0.44, L.camH * 0.5 + 0.225 * S, L.camRearZ - 0.015 * S]
    ], [0.008 * S, 0.005 * S, 0.003 * S], 10, 6);
    const antWhip = markNamedPart(makeMesh('telemetry_antenna_l', antWhipGeo, matMetal));
    tiltOffset.add(antWhip);
    antWhipGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const antTip = makeMesh('telemetry_antenna_tip', antTipGeo, matGlow, false);
    antTip.position.set(L.camW * 0.44, L.camH * 0.5 + 0.225 * S, L.camRearZ - 0.015 * S);
    tiltOffset.add(antTip);
    antTipGeo.dispose();

    const antStubGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.011 * S, 0.056 * S], [0.008 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const antStub = makeMesh('telemetry_stub_r', antStubGeo, matBrass);
    antStub.position.set(-L.camW * 0.34, L.camH * 0.5 + 0.042 * S, L.camRearZ + 0.052 * S);
    tiltOffset.add(antStub);
    antStubGeo.dispose();
  }

  // ---- Side Identification Stencil Decals ----
  const matSideDecal = makeCanvasDecal('mat_cam_side_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(24, 28, 36, 0.88)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E0A82E';
    ctx2d.fillRect(20, 22, 22, h - 44);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SEC-09', 58, 72, w - 82);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OPTIC // OVERWATCH', 58, 106, w - 82);
  }, { width: 320, height: 128, roughness: 0.36, metalness: 0.18 });

  const decalW = (hasArmoredShroud ? L.camLen * 0.44 : L.camLen * 0.38);
  const decalH = L.camH * 0.34;
  mountSurfaceDecal('cam_stencil_l', decalHostL, matSideDecal, [decalW, decalH], {
    face: '+x',
    offsetUV: [0, hasArmoredShroud ? 0.0 : 0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });
  mountSurfaceDecal('cam_stencil_r', decalHostR, matSideDecal, [decalW, decalH], {
    face: '-x',
    offsetUV: [0, hasArmoredShroud ? 0.0 : 0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  // ---- Sockets & Colliders ----
  addSocket('turret_muzzle', tiltOffset, [0, 0.004 * S, L.lensFrontZ + 0.014 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, -L.plateH * 0.635, 0.022 * S], [Math.PI / 2, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', tiltOffset, [0, L.camH * 0.5 + (hasArmoredShroud ? 0.054 : 0.028) * S, L.camZOff], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([wallPlate, jBox, armBoom, slewBase], {
    name: 'col_camera_wall_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([camBody, lensOuter], {
    name: 'col_camera_head',
    type: 'box',
    parentNode: tiltOffset,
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