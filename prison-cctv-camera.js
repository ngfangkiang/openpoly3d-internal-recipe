// Asset: prison_cctv_camera | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted pan-tilt penitentiary surveillance camera with optional anti-tamper steel cage & IR night-vision array.
// Rig: rotary_mechanism (turret_yaw_pivot -> camera_pitch_pivot) | Align: wall-back (+Z forward)

export const meta = {
  id: 'prison_cctv_camera',
  name: 'Prison CCTV Camera',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'pan_tilt_surveillance', 'stealth_trigger', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['prison', 'cctv', 'camera', 'security', 'surveillance', 'industrial', 'trigger', 'stealth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical lens aperture for surveillance vision-cone VFX or infrared spotlight beam',
    port_a: 'Bottom conduit gland on junction box for armored power and data cable runs',
    top_stack: 'Top of weatherproof rain hood for optional siren beacon or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_steel',
      options: ['penitentiary_steel', 'hazard_block', 'max_sec_black']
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
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -65,
      max: 65,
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
      label: 'Cellblock Standard CCTV',
      values: { colorway: 'penitentiary_steel', accentColor: '', armLength: 0.36, hasProtectiveCage: true, panAngleDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Cam',
      values: { colorway: 'max_sec_black', accentColor: '', armLength: 0.24, hasProtectiveCage: false, panAngleDeg: -20, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Yard Watchtower Cam',
      values: { colorway: 'hazard_block', accentColor: '', armLength: 0.50, hasProtectiveCage: true, panAngleDeg: 25, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Lockdown IR Alert',
      values: { colorway: 'max_sec_black', accentColor: '#FF2A3C', armLength: 0.40, hasProtectiveCage: true, panAngleDeg: -30, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unarmored Long-Reach Cam',
      values: { colorway: 'hazard_block', accentColor: '#FF9E2C', armLength: 0.46, hasProtectiveCage: false, panAngleDeg: 35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_alarm_siren',
    'security_keycard_terminal',
    'prison_cell_intercom',
    'corridor_floodlight_bar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_steel', 'hazard_block', 'max_sec_black'], 'penitentiary_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.24, 0.52, 0.36);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const panAngleDeg = clamp(options.panAngleDeg, -65, 65, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasProtectiveCage, panAngleDeg, nightMode, scale: scaleVal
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
      housing: '#8E99A8',
      dark: '#3A414A',
      trim: '#B4BFC9',
      brass: '#D4A24C',
      rubber: '#262B32',
      led: '#FF3B4E',
      optic: '#182438'
    },
    hazard_block: {
      housing: '#D69A2D',
      dark: '#2E333B',
      trim: '#8A95A3',
      brass: '#E2B44B',
      rubber: '#23272E',
      led: '#FF5E1A',
      optic: '#162235'
    },
    max_sec_black: {
      housing: '#464F5C',
      dark: '#232830',
      trim: '#9BA6B4',
      brass: '#C49A48',
      rubber: '#1C2026',
      led: '#FF2A3C',
      optic: '#121C2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const plateW = 0.22 * S;
  const plateH = 0.28 * S;
  const plateD = 0.026 * S;
  const jboxW = 0.135 * S;
  const jboxH = 0.115 * S;
  const jboxD = 0.068 * S;
  const jboxY = -0.055 * S;
  const boomY = 0.058 * S;
  const armLen = armLength * S;
  const rBoom = 0.022 * S;
  const rPanDrum = 0.056 * S;
  const panDrumH = 0.072 * S;
  const yokeBaseY = boomY + panDrumH * 0.5;
  const yokeHalfW = 0.072 * S;
  const trunnionY = 0.088 * S;
  const camW = 0.128 * S;
  const camH = 0.112 * S;
  const camD = 0.245 * S;
  const hoodOverhang = 0.072 * S;
  const rLensOuter = 0.042 * S;
  const lensProj = 0.048 * S;
  const panRad = THREE.MathUtils.degToRad(panAngleDeg);
  const tiltRestRad = THREE.MathUtils.degToRad(14);

  const L = strictLayout({
    S, plateW, plateH, plateD, jboxW, jboxH, jboxD, jboxY,
    boomY, armLen, rBoom, rPanDrum, panDrumH,
    yokeBaseY, yokeHalfW, trunnionY,
    camW, camH, camD, hoodOverhang, rLensOuter, lensProj,
    panRad, tiltRestRad, hasProtectiveCage
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matHousing = makeMat('mat_cctv_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.48, metalness: 0.28, hdrMetalness: 0.56,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_cctv_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cctv_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_cctv_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cctv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matOpticCore = makeMat('mat_cctv_optic_core', 'glass_clear', {
    color: pal.optic, roughness: 0.10, metalness: 0.38, hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_cctv_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLed = makeMat('mat_cctv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cctv_housing) matByName.mat_cctv_housing.color.set(p.housing);
    if (matByName.mat_cctv_dark) matByName.mat_cctv_dark.color.set(p.dark);
    if (matByName.mat_cctv_trim) matByName.mat_cctv_trim.color.set(p.trim);
    if (matByName.mat_cctv_brass) matByName.mat_cctv_brass.color.set(p.brass);
    if (matByName.mat_cctv_rubber) matByName.mat_cctv_rubber.color.set(p.rubber);
    if (matByName.mat_cctv_optic_core) matByName.mat_cctv_optic_core.color.set(p.optic);
    if (matByName.mat_cctv_led) {
      matByName.mat_cctv_led.color.set(lHex);
      setDayEmissive(matByName.mat_cctv_led, lHex, 0.32);
      setNightEmissive(matByName.mat_cctv_led, lHex, 1.65);
    }
  });

  // ---- 1. Static Wall Mount Plate, Junction Box & Cantilever Boom ----
  const pw = L.plateW * 0.5;
  const ph = L.plateH * 0.5;
  const ch = 0.032 * S;
  const platePts = [
    [-pw + ch, ph], [pw - ch, ph], [pw, ph - ch], [pw, -ph + ch],
    [pw - ch, -ph], [-pw + ch, -ph], [-pw, -ph + ch], [-pw, ph - ch]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const wallPlate = markNamedPart(makeMesh('cctv_wall_plate', plateGeo, matDark));
  wallPlate.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const boltHeadGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
  boltHeadGeo.rotateX(Math.PI / 2);
  const washerGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.006 * S, lodSeg(10, 6));
  washerGeo.rotateX(Math.PI / 2);
  for (const [bi, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const bx = sx * (pw - 0.034 * S);
    const by = sy * (ph - 0.036 * S);
    const washer = makeMesh(`cctv_wall_washer_${bi}`, washerGeo, matTrim);
    washer.position.set(bx, by, L.plateD + 0.002 * S);
    animGroup.add(washer);
    const bolt = makeMesh(`cctv_wall_bolt_${bi}`, boltHeadGeo, matBrass);
    bolt.position.set(bx, by, L.plateD + 0.009 * S);
    animGroup.add(bolt);
  }
  boltHeadGeo.dispose();
  washerGeo.dispose();

  const jboxGeo = makeRecessedPanel(L.jboxW, L.jboxH, L.jboxD, 0.014 * S, 0.010 * S, 0.008 * S, { face: '+z' });
  const jboxMesh = markNamedPart(makeMesh('cctv_junction_box', jboxGeo, matHousing));
  jboxMesh.position.set(0, L.jboxY, L.plateD + L.jboxD * 0.5 - 0.010 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.019 * S, 0.014 * S],
    [0.019 * S, 0.026 * S], [0.015 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(12, 8));
  const bottomGland = makeMesh('cctv_conduit_gland', glandGeo, matBrass);
  bottomGland.rotation.x = Math.PI;
  bottomGland.position.set(0, L.jboxY - L.jboxH * 0.5 + 0.008 * S, L.plateD + L.jboxD * 0.45);
  animGroup.add(bottomGland);
  glandGeo.dispose();

  const matWallDecal = makeCanvasDecal('mat_cctv_wall_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B43C';
    ctx2d.fillRect(0, 0, w, 20);
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.fillStyle = '#1E2229';
    for (let x = -20; x < w + 20; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 12, 0);
      ctx2d.lineTo(x + 2, 20); ctx2d.lineTo(x - 10, 20);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 20); ctx2d.lineTo(x + 12, h - 20);
      ctx2d.lineTo(x + 2, h); ctx2d.lineTo(x - 10, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // CCTV', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('cctv_jbox_stencil', jboxMesh, matWallDecal, [L.jboxW * 0.72, L.jboxH * 0.58], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const wallCollarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.033 * S, 0.022 * S],
    [0.030 * S, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(14, 10));
  wallCollarGeo.rotateX(Math.PI / 2);
  const wallCollar = makeMesh('cctv_boom_collar', wallCollarGeo, matTrim);
  wallCollar.position.set(0, L.boomY, L.plateD - 0.008 * S);
  animGroup.add(wallCollar);
  wallCollarGeo.dispose();

  const boomTubeGeo = makeTaperedTube(
    [[0, L.boomY, L.plateD - 0.006 * S], [0, L.boomY, L.armLen * 0.5], [0, L.boomY, L.armLen]],
    [L.rBoom * 1.08, L.rBoom, L.rBoom * 0.96],
    lodSeg(10, 6), lodSeg(12, 8)
  );
  const boomTube = markNamedPart(makeMesh('cctv_boom_arm', boomTubeGeo, matDark));
  animGroup.add(boomTube);
  boomTubeGeo.dispose();

  const gussetStrut = makeStrutBetween(
    'cctv_boom_gusset',
    [0, L.jboxY + L.jboxH * 0.42, L.plateD + 0.012 * S],
    [0, L.boomY - L.rBoom * 0.35, L.armLen * 0.64],
    [0.014 * S, 0.012 * S],
    matDark,
    { embed: 0.016 * S, radialSeg: lodSeg(10, 6), parent: animGroup }
  );
  markNamedPart(gussetStrut);

  const cableWhipGeo = makeTaperedTube([
    [L.jboxW * 0.46, L.jboxY + 0.012 * S, L.plateD + L.jboxD * 0.42],
    [L.jboxW * 0.68, L.jboxY - 0.022 * S, L.armLen * 0.36],
    [L.rPanDrum * 0.92, L.boomY - 0.036 * S, L.armLen * 0.78],
    [L.rPanDrum * 0.76, L.boomY - 0.008 * S, L.armLen]
  ], 0.011 * S, lodSeg(16, 10), lodSeg(8, 6));
  const cableWhip = makeMesh('cctv_flex_conduit', cableWhipGeo, matRubber);
  animGroup.add(cableWhip);
  cableWhipGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -L.panDrumH * 0.5],
    [L.rPanDrum * 0.76, -L.panDrumH * 0.5],
    [L.rPanDrum * 0.96, -L.panDrumH * 0.38],
    [L.rPanDrum, -L.panDrumH * 0.18],
    [L.rPanDrum * 1.06, -L.panDrumH * 0.08],
    [L.rPanDrum * 1.06, L.panDrumH * 0.08],
    [L.rPanDrum, L.panDrumH * 0.18],
    [L.rPanDrum * 0.94, L.panDrumH * 0.44],
    [L.rPanDrum * 0.82, L.panDrumH * 0.5],
    [0, L.panDrumH * 0.5]
  ], lodSeg(18, 12));
  const panDrum = markNamedPart(makeMesh('cctv_pan_drum', drumGeo, matDark));
  panDrum.position.set(0, L.boomY, L.armLen);
  animGroup.add(panDrum);
  drumGeo.dispose();

  // ---- 2. Articulated Pan Mechanism (turret_yaw_pivot) ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yokeBaseY, L.armLen], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-75, 75] },
    idleMotion: { swayAmpDeg: 35, swayHz: 0.16 }
  }));
  const turretYawOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, L.panRad, 0] });

  const turntableGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rPanDrum * 0.88, -0.010 * S],
    [L.rPanDrum * 0.92, 0.012 * S], [L.rPanDrum * 0.80, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(16, 10));
  const turntable = makeMesh('cctv_yoke_turntable', turntableGeo, matTrim);
  turretYawOffset.add(turntable);
  turntableGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.026 * S, 0.022 * S, 0.048 * S, 0.006 * S, 2, 2.6));
  const yokeBar = makeMesh('cctv_yoke_base', yokeBarGeo, matDark);
  yokeBar.position.set(0, 0.022 * S, 0);
  turretYawOffset.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmPts = [
    [-0.026 * S, 0], [0.026 * S, 0],
    [0.020 * S, L.trunnionY + 0.018 * S], [-0.020 * S, L.trunnionY + 0.018 * S]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeArmPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  const trunnionKnobGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const armMesh = makeMesh(`cctv_yoke_arm_${sideTag}`, yokeArmGeo, matDark);
    armMesh.position.set(sx * (L.yokeHalfW + 0.006 * S), 0.014 * S, 0);
    turretYawOffset.add(armMesh);

    const knob = makeMesh(`cctv_trunnion_knob_${sideTag}`, trunnionKnobGeo, matBrass);
    knob.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    knob.position.set(sx * (L.yokeHalfW + 0.013 * S), L.trunnionY, 0);
    turretYawOffset.add(knob);
  }
  yokeArmGeo.dispose();
  trunnionKnobGeo.dispose();

  // ---- 3. Articulated Tilt Mechanism (camera_pitch_pivot) ----
  const cameraPitchPivot = markNamedPart(mountPivotAtLocal('camera_pitch_pivot', turretYawOffset, [0, L.trunnionY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 45] }
  }));
  const cameraPitchOffset = makeOffsetGroup(cameraPitchPivot, 'camera_pitch_offset', { rot: [L.tiltRestRad, 0, 0] });

  const trunnionAxle = makeStrutBetween(
    'cctv_trunnion_axle',
    [-L.yokeHalfW - 0.004 * S, 0, 0],
    [L.yokeHalfW + 0.004 * S, 0, 0],
    0.012 * S,
    matTrim,
    { embed: 0.006 * S, radialSeg: lodSeg(10, 6), parent: cameraPitchOffset }
  );
  markNamedPart(trunnionAxle);

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.016 * S, 2, smoothVal, 0.94));
  const bodyMesh = markNamedPart(makeMesh('cctv_body_shell', bodyGeo, matHousing));
  bodyMesh.position.set(0, 0.018 * S, 0.022 * S);
  cameraPitchOffset.add(bodyMesh);
  bodyGeo.dispose();

  const ventGeoL = makeRecessedPanel(0.016 * S, 0.044 * S, 0.095 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' });
  const ventL = makeMesh('cctv_vent_l', ventGeoL, matDark);
  ventL.position.set(L.camW * 0.5 - 0.002 * S, 0.014 * S, -0.024 * S);
  cameraPitchOffset.add(ventL);
  ventGeoL.dispose();

  const ventGeoR = makeRecessedPanel(0.016 * S, 0.044 * S, 0.095 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '-x' });
  const ventR = makeMesh('cctv_vent_r', ventGeoR, matDark);
  ventR.position.set(-L.camW * 0.5 + 0.002 * S, 0.014 * S, -0.024 * S);
  cameraPitchOffset.add(ventR);
  ventGeoR.dispose();

  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.88, L.camH * 0.84, 0.022 * S, 0.008 * S, 1, 2.8));
  const rearCap = markNamedPart(makeMesh('cctv_rear_bulkhead', rearCapGeo, matDark));
  rearCap.position.set(0, 0.018 * S, 0.022 * S - L.camD * 0.5 - 0.004 * S);
  cameraPitchOffset.add(rearCap);
  rearCapGeo.dispose();

  const finGeo = makeRoundedBox(L.camW * 0.70, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`cctv_rear_fin_${fi + 1}`, finGeo, matTrim);
    fin.position.set(0, -0.012 * S + fi * 0.019 * S, 0.022 * S - L.camD * 0.5 - 0.016 * S);
    cameraPitchOffset.add(fin);
  }
  finGeo.dispose();

  const hw = L.camW * 0.5 + 0.015 * S;
  const hhTop = 0.018 * S + L.camH * 0.5 + 0.016 * S;
  const hhMid = 0.018 * S + L.camH * 0.14;
  const hoodThick = 0.013 * S;
  const hoodPts = [
    [-hw, hhMid],
    [-hw, hhTop - 0.018 * S],
    [-hw + 0.022 * S, hhTop],
    [hw - 0.022 * S, hhTop],
    [hw, hhTop - 0.018 * S],
    [hw, hhMid],
    [hw - hoodThick, hhMid],
    [hw - hoodThick, hhTop - 0.022 * S],
    [hw - 0.026 * S, hhTop - hoodThick],
    [-hw + 0.026 * S, hhTop - hoodThick],
    [-hw + hoodThick, hhTop - 0.022 * S],
    [-hw + hoodThick, hhMid]
  ];
  const hoodLen = L.camD + L.hoodOverhang;
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, hoodLen, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const rainHood = markNamedPart(makeMesh('cctv_rain_hood', hoodGeo, matHousing));
  rainHood.position.set(0, 0, 0.022 * S + L.hoodOverhang * 0.5);
  cameraPitchOffset.add(rainHood);
  hoodGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, hoodLen * 0.78, 0.004 * S, 1, 2.8));
  const topRidge = makeMesh('cctv_hood_ridge', ridgeGeo, matTrim);
  topRidge.position.set(0, hhTop + 0.004 * S, 0.022 * S + L.hoodOverhang * 0.35);
  cameraPitchOffset.add(topRidge);
  ridgeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [ri, sx, rz] of [[1, -1, -0.055], [2, -1, 0.075], [3, 1, -0.055], [4, 1, 0.075]]) {
    const rv = makeMesh(`cctv_hood_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(sx * (hw + 0.002 * S), hhMid + 0.016 * S, rz * S);
    cameraPitchOffset.add(rv);
  }
  rivetGeo.dispose();

  const matUnitDecal = makeCanvasDecal('mat_cctv_unit_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5B43C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLOCK-B // 04', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('cctv_side_unit_tag', bodyMesh, matUnitDecal, [0.105 * S, 0.028 * S], {
    face: '+x',
    offsetUV: [0.055 * S, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: cameraPitchOffset
  });

  // ---- 4. Multi-Stage Optical Lens & IR Night-Vision Array ----
  const frontFaceZ = 0.022 * S + L.camD * 0.5;
  const lensCenterY = 0.014 * S;

  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.88, L.camH * 0.84, 0.014 * S, 0.006 * S, 1, 2.8));
  const frontPlate = makeMesh('cctv_front_bezel_plate', frontPlateGeo, matDark);
  frontPlate.position.set(0, 0.018 * S, frontFaceZ + 0.003 * S);
  cameraPitchOffset.add(frontPlate);
  frontPlateGeo.dispose();

  const lensBarrelGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rLensOuter * 1.12, -0.008 * S],
    [L.rLensOuter * 1.12, 0.014 * S],
    [L.rLensOuter * 1.02, 0.018 * S],
    [L.rLensOuter * 1.02, L.lensProj * 0.72],
    [L.rLensOuter * 0.92, L.lensProj],
    [L.rLensOuter * 0.76, L.lensProj],
    [L.rLensOuter * 0.72, L.lensProj * 0.42],
    [0, L.lensProj * 0.42]
  ], lodSeg(20, 14));
  lensBarrelGeo.rotateX(Math.PI / 2);
  const lensBarrel = markNamedPart(makeMesh('cctv_lens_barrel', lensBarrelGeo, matTrim));
  lensBarrel.position.set(0, lensCenterY, frontFaceZ + 0.004 * S);
  cameraPitchOffset.add(lensBarrel);
  lensBarrelGeo.dispose();

  const opticCoreGeo = new THREE.CylinderGeometry(L.rLensOuter * 0.68, L.rLensOuter * 0.68, 0.012 * S, lodSeg(16, 12));
  opticCoreGeo.rotateX(Math.PI / 2);
  const opticCore = makeMesh('cctv_optic_core', opticCoreGeo, matOpticCore);
  opticCore.position.set(0, lensCenterY, frontFaceZ + L.lensProj * 0.64);
  cameraPitchOffset.add(opticCore);
  opticCoreGeo.dispose();

  const glassDomeGeo = new THREE.SphereGeometry(L.rLensOuter * 0.72, lodSeg(16, 12), lodSeg(10, 8), 0, Math.PI * 2, 0, Math.PI * 0.48);
  glassDomeGeo.rotateX(Math.PI / 2);
  glassDomeGeo.scale(1, 1, 0.46);
  const glassDome = markNamedPart(makeMesh('cctv_lens_glass', glassDomeGeo, matGlass, false));
  glassDome.position.set(0, lensCenterY, frontFaceZ + L.lensProj * 0.74);
  cameraPitchOffset.add(glassDome);
  glassDomeGeo.dispose();

  const irLedGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const rIrRing = L.rLensOuter * 0.86;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const irLed = makeMesh(`cctv_ir_led_${i + 1}`, irLedGeo, matLed, false);
    irLed.position.set(Math.cos(ang) * rIrRing, lensCenterY + Math.sin(ang) * rIrRing, frontFaceZ + L.lensProj * 0.94);
    cameraPitchOffset.add(irLed);
  }
  irLedGeo.dispose();

  const statusHousingGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.016 * S, lodSeg(10, 8));
  statusHousingGeo.rotateX(Math.PI / 2);
  const statusHousing = makeMesh('cctv_status_collar', statusHousingGeo, matTrim);
  statusHousing.position.set(L.camW * 0.34, 0.018 * S + L.camH * 0.30, frontFaceZ + 0.012 * S);
  cameraPitchOffset.add(statusHousing);
  statusHousingGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('cctv_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(L.camW * 0.34, 0.018 * S + L.camH * 0.30, frontFaceZ + 0.021 * S);
  cameraPitchOffset.add(statusLed);
  statusLedGeo.dispose();

  // ---- 5. Conditional Structure: Anti-Tamper Protective Steel Guard Cage ----
  if (L.hasProtectiveCage) {
    const cageZ = frontFaceZ + L.hoodOverhang + 0.012 * S;
    const cageBackZ = frontFaceZ - 0.032 * S;
    const cw = hw + 0.014 * S;
    const cyTop = hhTop + 0.010 * S;
    const cyBot = 0.018 * S - L.camH * 0.5 - 0.014 * S;
    const rCageBar = 0.0065 * S;

    const cageRingPts = [
      [-cw * 0.72, cyTop, cageZ], [cw * 0.72, cyTop, cageZ],
      [cw, cyTop - 0.026 * S, cageZ], [cw, cyBot + 0.026 * S, cageZ],
      [cw * 0.72, cyBot, cageZ], [-cw * 0.72, cyBot, cageZ],
      [-cw, cyBot + 0.026 * S, cageZ], [-cw, cyTop - 0.026 * S, cageZ]
    ];
    const cageRingGeo = makeTaperedTube(cageRingPts, rCageBar, lodSeg(24, 16), lodSeg(8, 6), { closed: true });
    const cageRing = markNamedPart(makeMesh('cctv_cage_front_frame', cageRingGeo, matDark));
    cameraPitchOffset.add(cageRing);
    cageRingGeo.dispose();

    const cornerAnchors = [
      ['tl', -cw * 0.74, cyTop - 0.004 * S, -L.camW * 0.44, 0.018 * S + L.camH * 0.42],
      ['tr', cw * 0.74, cyTop - 0.004 * S, L.camW * 0.44, 0.018 * S + L.camH * 0.42],
      ['bl', -cw * 0.74, cyBot + 0.004 * S, -L.camW * 0.44, 0.018 * S - L.camH * 0.42],
      ['br', cw * 0.74, cyBot + 0.004 * S, L.camW * 0.44, 0.018 * S - L.camH * 0.42]
    ];
    for (const [tag, fx, fy, bx, by] of cornerAnchors) {
      makeStrutBetween(
        `cctv_cage_rail_${tag}`,
        [bx, by, cageBackZ],
        [fx, fy, cageZ],
        rCageBar * 0.92,
        matDark,
        { embed: 0.014 * S, radialSeg: 8, parent: cameraPitchOffset }
      );
    }

    makeStrutBetween(
      'cctv_cage_bar_v1',
      [-cw * 0.36, cyBot + 0.006 * S, cageZ],
      [-cw * 0.36, cyTop - 0.006 * S, cageZ],
      rCageBar * 0.78,
      matDark,
      { embed: 0.008 * S, radialSeg: 8, parent: cameraPitchOffset }
    );
    makeStrutBetween(
      'cctv_cage_bar_v2',
      [cw * 0.36, cyBot + 0.006 * S, cageZ],
      [cw * 0.36, cyTop - 0.006 * S, cageZ],
      rCageBar * 0.78,
      matDark,
      { embed: 0.008 * S, radialSeg: 8, parent: cameraPitchOffset }
    );
    makeStrutBetween(
      'cctv_cage_bar_h1',
      [-cw + 0.006 * S, lensCenterY, cageZ + 0.008 * S],
      [cw - 0.006 * S, lensCenterY, cageZ + 0.008 * S],
      rCageBar * 0.76,
      matDark,
      { embed: 0.008 * S, radialSeg: 8, parent: cameraPitchOffset }
    );

    const antennaBaseGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.010 * S, 0.018 * S], [0.005 * S, 0.026 * S],
      [0.004 * S, 0.088 * S], [0.007 * S, 0.095 * S], [0, 0.098 * S]
    ], lodSeg(10, 8));
    const antenna = makeMesh('cctv_wireless_antenna', antennaBaseGeo, matRubber);
    antenna.position.set(-L.camW * 0.34, hhTop - 0.006 * S, -0.055 * S);
    antenna.rotation.z = 0.14;
    cameraPitchOffset.add(antenna);
    antennaBaseGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', cameraPitchOffset, [0, lensCenterY, frontFaceZ + L.lensProj + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, [0, L.jboxY - L.jboxH * 0.5 - 0.024 * S, L.plateD + L.jboxD * 0.45], [Math.PI / 2, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', cameraPitchOffset, [0, hhTop + 0.010 * S, 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([wallPlate, jboxMesh, boomTube, panDrum], {
    name: 'col_cctv_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(cameraPitchOffset, {
    name: 'col_cctv_head',
    type: 'box',
    parentNode: cameraPitchOffset,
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