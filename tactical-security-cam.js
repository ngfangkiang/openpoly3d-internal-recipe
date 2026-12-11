// Asset: tactical_security_cam | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted pan-tilt tactical surveillance camera with armored shroud, IR night-vision ring, and wireless module.
// Rig: rotary_mechanism (turret_yaw_pivot [Y] -> barrel_pitch_pivot [X]) | Align: wall-back (+Z forward).

export const meta = {
  id: 'tactical_security_cam',
  name: 'Tactical Security Camera',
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
  affordances: ['placeable_wall', 'pan_tilt_gimbal', 'stealth_sensor', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['tactical', 'security', 'camera', 'cctv', 'stealth', 'trigger', 'surveillance', 'military'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical lens center for attaching vision cone, laser scanner, or IR beam VFX',
    port_a: 'Bottom conduit gland on wall junction box for routing armored power or data pipes',
    top_stack: 'Top camera accessory rail for mounting strobe beacons or directional microphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_ops',
      options: ['obsidian_ops', 'arctic_sentinel', 'desert_recon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.22,
      max: 0.50,
      step: 0.02
    },
    hasArmoredShroud: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWirelessModule: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Tactical Cam',
      values: {
        colorway: 'obsidian_ops',
        accentColor: '',
        armLength: 0.34,
        hasArmoredShroud: true,
        hasWirelessModule: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Interior Cam',
      values: {
        colorway: 'arctic_sentinel',
        accentColor: '',
        armLength: 0.22,
        hasArmoredShroud: false,
        hasWirelessModule: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Perimeter Overwatch',
      values: {
        colorway: 'desert_recon',
        accentColor: '',
        armLength: 0.50,
        hasArmoredShroud: true,
        hasWirelessModule: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night-Vision Alert Mode',
      values: {
        colorway: 'obsidian_ops',
        accentColor: '#FF3B6B',
        armLength: 0.36,
        hasArmoredShroud: true,
        hasWirelessModule: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Short-Arm Recon Beacon',
      values: {
        colorway: 'arctic_sentinel',
        accentColor: '#00E5FF',
        armLength: 0.26,
        hasArmoredShroud: false,
        hasWirelessModule: true,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'tactical_keypad_terminal',
    'laser_tripwire_emitter',
    'wall_alarm_strobe',
    'armored_security_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_ops', 'arctic_sentinel', 'desert_recon'], 'obsidian_ops');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.22, 0.50, 0.34);
  const hasArmoredShroud = options.hasArmoredShroud !== undefined ? Boolean(options.hasArmoredShroud) : true;
  const hasWirelessModule = options.hasWirelessModule !== undefined ? Boolean(options.hasWirelessModule) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasArmoredShroud, hasWirelessModule, nightMode, scale: scaleVal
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
    obsidian_ops:    { chassis: '#3A414A', trim: '#525964', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262B31', accent: '#FF3B6B' },
    arctic_sentinel: { chassis: '#DDE4EC', trim: '#4A5563', metal: '#9AA8B8', brass: '#D4A24C', rubber: '#2B313A', accent: '#00E5FF' },
    desert_recon:    { chassis: '#B59E7A', trim: '#5A4F41', metal: '#8C857B', brass: '#D4A24C', rubber: '#2E2B27', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_ops;
  const accHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const plateW = 0.22 * S;
  const plateH = 0.24 * S;
  const plateD = 0.024 * S;
  const jboxW = 0.145 * S;
  const jboxH = 0.155 * S;
  const jboxD = 0.072 * S;
  const jboxZ = plateD + jboxD * 0.5 - 0.006 * S;
  const turretZ = armLength * S;
  const armY = 0.025 * S;
  const armH = 0.048 * S;
  const armW = 0.056 * S;
  const rPedestal = 0.048 * S;
  const pedestalH = 0.046 * S;
  const yawY = armY - armH * 0.5 - pedestalH + 0.008 * S;
  const yokeHalfW = 0.088 * S;
  const pitchLocalY = -0.118 * S;
  const camW = 0.132 * S;
  const camH = 0.112 * S;
  const camD = 0.235 * S;
  const rLens = 0.040 * S;
  const lensLen = 0.056 * S;
  const lensFrontZ = camD * 0.5 + lensLen - 0.010 * S;
  const rIrRing = 0.048 * S;
  const rBolt = 0.012 * S;
  const rConduit = 0.011 * S;
  const topStackY = hasArmoredShroud ? camH * 0.5 + 0.042 * S : camH * 0.5 + 0.006 * S;

  const L = strictLayout({
    S, smooth, plateW, plateH, plateD,
    jboxW, jboxH, jboxD, jboxZ,
    turretZ, armY, armH, armW,
    rPedestal, pedestalH, yawY, yokeHalfW, pitchLocalY,
    camW, camH, camD, rLens, lensLen, lensFrontZ, rIrRing, rBolt, rConduit, topStackY
  });

  const matChassis = makeMat('mat_cam_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.56, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.32,
    microTexture: true, microKind: 'knurled_grip', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_cam_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLensCore = makeMat('mat_cam_lens_core', 'metal_hardware', {
    color: '#111824', roughness: 0.08, metalness: 0.48, hdrMetalness: 0.85,
    aoAxis: 'radial_z'
  });
  const matLensGlass = makeMat('mat_cam_lens_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_cam_beacon', 'emissive_core', {
    color: accHex, roughness: 0.14, metalness: 0.10,
    emissive: accHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matIrLed = makeMat('mat_cam_ir', 'emissive_core', {
    color: '#7A1A26', roughness: 0.16, metalness: 0.12,
    emissive: '#FF2A4B', emissiveIntensity: nightMode ? 1.35 : 0.06,
    dayEmissive: '#66111B', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FF2A4B', nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_ops;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cam_chassis) matByName.mat_cam_chassis.color.set(p.chassis);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_brass) matByName.mat_cam_brass.color.set(p.brass);
    if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
    if (matByName.mat_cam_beacon) {
      matByName.mat_cam_beacon.color.set(aHex);
      setDayEmissive(matByName.mat_cam_beacon, aHex, 0.22);
      setNightEmissive(matByName.mat_cam_beacon, aHex, 1.45);
    }
    if (matByName.mat_cam_ir) {
      setDayEmissive(matByName.mat_cam_ir, '#66111B', 0.06);
      setNightEmissive(matByName.mat_cam_ir, '#FF2A4B', 1.35);
    }
  });

  const pw = L.plateW * 0.5;
  const ph = L.plateH * 0.5;
  const ch = 0.036 * S;
  const platePts = [
    [-pw + ch, ph], [pw - ch, ph], [pw, ph - ch], [pw, -ph + ch],
    [pw - ch, -ph], [-pw + ch, -ph], [-pw, -ph + ch], [-pw, ph - ch]
  ];
  const wallPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const wallPlate = markNamedPart(makeMesh('wall_mount_plate', wallPlateGeo, matTrim));
  wallPlate.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const gasketGeo = makeRoundedBox(L.plateW * 0.86, L.plateH * 0.86, 0.008 * S, 0.014 * S, 2, L.smooth);
  const gasket = makeMesh('wall_gasket', gasketGeo, matRubber);
  gasket.position.set(0, 0, 0.004 * S);
  animGroup.add(gasket);
  gasketGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6));
  boltGeo.rotateX(Math.PI / 2);
  let boltIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      boltIdx++;
      const bolt = makeMesh(`wall_bolt_${boltIdx}`, boltGeo, matMetal);
      bolt.position.set(sx * (pw - 0.034 * S), sy * (ph - 0.036 * S), L.plateD + 0.005 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jboxW, L.jboxH, L.jboxD, 0.014 * S, 2, L.smooth));
  const junctionBox = markNamedPart(makeMesh('junction_box', jboxGeo, matChassis));
  junctionBox.position.set(0, 0, L.jboxZ);
  animGroup.add(junctionBox);
  jboxGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S],
    [0.016 * S, 0.018 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(12, 8));
  const conduitGland = markNamedPart(makeMesh('conduit_gland', glandGeo, matBrass));
  conduitGland.rotation.x = Math.PI;
  conduitGland.position.set(0, -L.jboxH * 0.5 + 0.008 * S, L.jboxZ);
  animGroup.add(conduitGland);
  glandGeo.dispose();

  const matBoxDecal = makeCanvasDecal('mat_cam_box_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -h; i < w; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i + 14 - h * 0.45, h * 0.34);
      ctx2d.lineTo(i - h * 0.45, h * 0.34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('24V OPTIC-NET', w * 0.5, h * 0.78, w - 24);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('junction_top_decal', junctionBox, matBoxDecal, [L.jboxW * 0.78, L.jboxD * 0.72], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const armSpan = L.turretZ - (L.jboxZ + L.jboxD * 0.35);
  const armCenterZ = L.jboxZ + L.jboxD * 0.35 + armSpan * 0.5;
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, armSpan + 0.036 * S, 0.011 * S, 2, L.smooth));
  const boomArm = markNamedPart(makeMesh('boom_arm_main', boomGeo, matChassis));
  boomArm.position.set(0, L.armY, armCenterZ);
  animGroup.add(boomArm);
  boomGeo.dispose();

  makeStrutBetween('boom_gusset_top',
    [0, L.jboxH * 0.34, L.jboxZ + L.jboxD * 0.32],
    [0, L.armY + L.armH * 0.15, Math.min(L.turretZ - 0.04 * S, L.jboxZ + L.jboxD * 0.5 + 0.11 * S)],
    [0.013 * S, 0.011 * S], matTrim, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween('boom_gusset_bot',
    [0, -L.jboxH * 0.30, L.jboxZ + L.jboxD * 0.32],
    [0, L.armY - L.armH * 0.15, Math.min(L.turretZ - 0.04 * S, L.jboxZ + L.jboxD * 0.5 + 0.11 * S)],
    [0.014 * S, 0.012 * S], matTrim, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );

  const pedGeo = makeLatheProfile([
    [0, 0], [L.rPedestal * 0.92, 0], [L.rPedestal, 0.010 * S],
    [L.rPedestal, L.pedestalH - 0.008 * S], [L.rPedestal * 0.86, L.pedestalH], [0, L.pedestalH]
  ], lodSeg(18, 12));
  const slewPedestal = markNamedPart(makeMesh('slew_pedestal', pedGeo, matMetal));
  slewPedestal.position.set(0, L.yawY, L.turretZ);
  animGroup.add(slewPedestal);
  pedGeo.dispose();

  if (hasWirelessModule) {
    const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.105 * S, 0.056 * S, 0.009 * S, 2, L.smooth));
    const transceiver = markNamedPart(makeMesh('wireless_transceiver', transGeo, matTrim));
    transceiver.position.set(-L.jboxW * 0.5 - 0.016 * S, 0.012 * S, L.jboxZ - 0.002 * S);
    animGroup.add(transceiver);
    transGeo.dispose();

    const antGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.009 * S, 0.020 * S],
      [0.005 * S, 0.024 * S], [0.0035 * S, 0.145 * S],
      [0.006 * S, 0.152 * S], [0, 0.156 * S]
    ], lodSeg(10, 8));
    const ant1 = markNamedPart(makeMesh('comms_antenna_main', antGeo, matRubber));
    ant1.position.set(-L.jboxW * 0.5 - 0.018 * S, 0.056 * S, L.jboxZ - 0.008 * S);
    ant1.rotation.set(-0.18, 0, 0.14);
    animGroup.add(ant1);

    const ant2 = makeMesh('comms_antenna_aux', antGeo, matRubber);
    ant2.scale.set(0.82, 0.72, 0.82);
    ant2.position.set(-L.jboxW * 0.5 - 0.018 * S, 0.056 * S, L.jboxZ + 0.014 * S);
    ant2.rotation.set(0.14, 0, 0.24);
    animGroup.add(ant2);
    antGeo.dispose();

    const conduitPts = [
      [0.028 * S, -L.jboxH * 0.36, L.jboxZ + 0.012 * S],
      [0.036 * S, -L.jboxH * 0.48, L.jboxZ + armSpan * 0.32],
      [0.032 * S, L.yawY + 0.018 * S, L.turretZ - 0.055 * S],
      [0.018 * S, L.yawY + 0.022 * S, L.turretZ - 0.018 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, lodSeg(16, 10), 8, { profile: 'round' });
    const flexConduit = markNamedPart(makeMesh('armored_flex_conduit', conduitGeo, matRubber));
    animGroup.add(flexConduit);
    conduitGeo.dispose();
  }

  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, L.turretZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-120, 120] },
    idleMotion: { swayAmpDeg: 28, swayHz: 0.18 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rPedestal * 0.84, -0.026 * S],
    [L.rPedestal * 0.94, -0.016 * S], [L.rPedestal * 0.94, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(18, 12));
  const yawHub = markNamedPart(makeMesh('yaw_turret_hub', hubGeo, matTrim));
  turretYawPivot.add(yawHub);
  hubGeo.dispose();

  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.024 * S, 0.024 * S, 0.054 * S, 0.008 * S, 2, L.smooth));
  const yokeBridge = markNamedPart(makeMesh('gimbal_yoke_bridge', yokeBridgeGeo, matTrim));
  yokeBridge.position.set(0, -0.028 * S, 0);
  turretYawPivot.add(yokeBridge);
  yokeBridgeGeo.dispose();

  const yokeArmH = Math.abs(L.pitchLocalY) - 0.010 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, yokeArmH, 0.044 * S, 0.007 * S, 2, L.smooth));
  const trunnionCapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const arm = makeMesh(`gimbal_arm_${sideTag}`, yokeArmGeo, matTrim);
    arm.position.set(sx * L.yokeHalfW, -0.026 * S - yokeArmH * 0.5, 0);
    turretYawPivot.add(arm);

    const cap = makeMesh(`trunnion_cap_${sideTag}`, trunnionCapGeo, matBrass);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * (L.yokeHalfW + 0.008 * S), L.pitchLocalY, 0);
    turretYawPivot.add(cap);
  }
  yokeArmGeo.dispose();
  trunnionCapGeo.dispose();

  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, 0], {
    role: 'camera_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 65] }
  }));
  const pitchOffset = makeOffsetGroup(barrelPitchPivot, 'pitch_rest_offset', { rot: [0.24, 0, 0] });

  const trunnionAxleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.yokeHalfW * 2.02, 10);
  trunnionAxleGeo.rotateZ(Math.PI * 0.5);
  const trunnionAxle = makeMesh('pitch_trunnion_axle', trunnionAxleGeo, matMetal);
  pitchOffset.add(trunnionAxle);
  trunnionAxleGeo.dispose();

  const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.018 * S, 2, L.smooth, 0.96));
  const camBody = markNamedPart(makeMesh('cam_body_main', camBodyGeo, matChassis));
  camBody.position.set(0, 0, 0.012 * S);
  pitchOffset.add(camBody);
  camBodyGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.camW * 0.78, L.camH * 0.74, 0.024 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('cam_rear_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, 0, 0.012 * S - L.camD * 0.5 - 0.004 * S);
  pitchOffset.add(rearPlate);
  rearPlateGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.62, 0.008 * S, 0.016 * S, 0.0025 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`cam_heatsink_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, (-0.027 + i * 0.018) * S, 0.012 * S - L.camD * 0.5 - 0.008 * S);
    pitchOffset.add(fin);
  }
  finGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, L.lensLen * 0.55],
    [L.rLens * 1.06, L.lensLen * 0.68], [L.rLens * 1.06, L.lensLen],
    [L.rLens * 0.84, L.lensLen], [L.rLens * 0.84, L.lensLen * 0.42],
    [0, L.lensLen * 0.42]
  ], lodSeg(22, 14));
  bezelGeo.rotateX(Math.PI * 0.5);
  const lensBezel = markNamedPart(makeMesh('cam_lens_bezel', bezelGeo, matTrim));
  lensBezel.position.set(0, 0, 0.012 * S + L.camD * 0.5 - 0.010 * S);
  pitchOffset.add(lensBezel);
  bezelGeo.dispose();

  const opticCoreGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.80, 0], [L.rLens * 0.80, 0.016 * S],
    [L.rLens * 0.52, 0.024 * S], [0, 0.026 * S]
  ], lodSeg(18, 12));
  opticCoreGeo.rotateX(Math.PI * 0.5);
  const lensCore = markNamedPart(makeMesh('cam_lens_core', opticCoreGeo, matLensCore));
  lensCore.position.set(0, 0, 0.012 * S + L.camD * 0.5 + 0.010 * S);
  pitchOffset.add(lensCore);
  opticCoreGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.82, lodSeg(18, 12), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.42);
  lensGlassGeo.rotateX(Math.PI * 0.5);
  const lensGlass = markNamedPart(makeMesh('cam_lens_glass', lensGlassGeo, matLensGlass, false));
  lensGlass.position.set(0, 0, 0.012 * S + L.camD * 0.5 + 0.014 * S);
  pitchOffset.add(lensGlass);
  lensGlassGeo.dispose();

  const irGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const led = makeMesh(`ir_led_${i + 1}`, irGeo, matIrLed, false);
    led.position.set(
      Math.cos(ang) * L.rIrRing,
      Math.sin(ang) * L.rIrRing,
      0.012 * S + L.camD * 0.5 + 0.004 * S
    );
    pitchOffset.add(led);
  }
  irGeo.dispose();

  const beaconCollarGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.008 * S, 10);
  beaconCollarGeo.rotateX(Math.PI * 0.5);
  const beaconCollar = makeMesh('status_beacon_collar', beaconCollarGeo, matMetal);
  beaconCollar.position.set(L.camW * 0.34, L.camH * 0.32, 0.012 * S + L.camD * 0.5 + 0.002 * S);
  pitchOffset.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const statusBeacon = markNamedPart(makeMesh('status_beacon', beaconDomeGeo, matBeacon, false));
  statusBeacon.position.set(L.camW * 0.34, L.camH * 0.32, 0.012 * S + L.camD * 0.5 + 0.007 * S);
  pitchOffset.add(statusBeacon);
  beaconDomeGeo.dispose();

  const matSideDecal = makeCanvasDecal('mat_cam_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7A89';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(14, 16, 12, h - 32);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CAM-04', 38, 46, w - 52);
    ctx2d.fillStyle = '#9AA8B8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('OPTIC / IR-TAC', 38, 76, w - 52);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('cam_side_decal_l', camBody, matSideDecal, [L.camD * 0.52, L.camH * 0.44], {
    face: '+x',
    offsetUV: [0.01 * S, 0],
    surfaceOffset: 0.004 * S,
    parent: pitchOffset
  });
  mountSurfaceDecal('cam_side_decal_r', camBody, matSideDecal, [L.camD * 0.52, L.camH * 0.44], {
    face: '-x',
    offsetUV: [-0.01 * S, 0],
    surfaceOffset: 0.004 * S,
    parent: pitchOffset
  });

  if (hasArmoredShroud) {
    const hoodW = L.camW + 0.032 * S;
    const hoodTopY = L.camH * 0.5 + 0.018 * S;
    const hoodPts = [
      [-L.camD * 0.46, hoodTopY - 0.014 * S],
      [-L.camD * 0.46, hoodTopY],
      [L.camD * 0.52 + 0.072 * S, hoodTopY + 0.006 * S],
      [L.camD * 0.52 + 0.050 * S, hoodTopY - 0.022 * S],
      [L.camD * 0.52 + 0.010 * S, hoodTopY - 0.014 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, hoodW, 0.006 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const armoredHood = markNamedPart(makeMesh('cam_armored_hood', hoodGeo, matTrim));
    armoredHood.position.set(0, 0, 0.012 * S);
    pitchOffset.add(armoredHood);
    hoodGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.camH * 0.52, L.camD * 0.86, 0.005 * S, 2, L.smooth));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const cheek = makeMesh(`cam_hood_cheek_${tag}`, cheekGeo, matTrim);
      cheek.position.set(sx * (L.camW * 0.5 + 0.007 * S), L.camH * 0.24, 0.022 * S);
      pitchOffset.add(cheek);
    }
    cheekGeo.dispose();

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, L.camD * 0.68, 0.003 * S, 1, 2.6));
    const topRail = markNamedPart(makeMesh('cam_top_rail', railBaseGeo, matMetal));
    topRail.position.set(0, hoodTopY + 0.010 * S, 0.012 * S);
    pitchOffset.add(topRail);
    railBaseGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
      const lug = makeMesh(`cam_rail_lug_${i + 1}`, lugGeo, matTrim);
      lug.position.set(0, hoodTopY + 0.017 * S, (-0.052 + i * 0.036) * S);
      pitchOffset.add(lug);
    }
    lugGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.034 * S, 0.112 * S, 0.008 * S, 2, L.smooth));
    const laserPod = markNamedPart(makeMesh('cam_laser_pod', podGeo, matTrim));
    laserPod.position.set(0, -L.camH * 0.5 - 0.018 * S, 0.036 * S);
    pitchOffset.add(laserPod);
    podGeo.dispose();

    const laserDotGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 10);
    laserDotGeo.rotateX(Math.PI * 0.5);
    const laserEmitter = makeMesh('cam_laser_emitter', laserDotGeo, matBeacon, false);
    laserEmitter.position.set(0, -L.camH * 0.5 - 0.018 * S, 0.036 * S + 0.056 * S);
    pitchOffset.add(laserEmitter);
    laserDotGeo.dispose();
  }

  addSocket('turret_muzzle', pitchOffset, [0, 0, L.lensFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, -L.jboxH * 0.5 - 0.024 * S, L.jboxZ], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', pitchOffset, [0, L.topStackY, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([wallPlate, junctionBox, boomArm, slewPedestal], {
    name: 'col_cam_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(barrelPitchPivot, {
    name: 'col_cam_head',
    type: 'box',
    parentNode: barrelPitchPivot,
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