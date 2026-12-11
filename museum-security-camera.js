// Asset: museum_security_camera | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Architectural gallery pan-tilt security camera with brass gimbal yoke, multi-element optical barrel,
// IR night ring, rear service panel, and optional asymmetric PIR/laser motion sensor pod + glare hood.

export const meta = {
  id: 'museum_security_camera',
  name: 'Museum Security Camera',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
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
  affordances: ['wall_mounted', 'pan_tilt_surveillance', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'security', 'camera', 'cctv', 'surveillance', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Optical lens front axis for attaching scan cone, laser sight, or spotlight VFX',
    wall_mount: 'Rear wall mounting plate center for flush architectural attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gallery_brass',
      options: ['gallery_brass', 'architectural_ivory', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.18,
      max: 0.38,
      step: 0.02
    },
    hasSensorPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panDeg: {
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
      label: 'Curator Brass Camera',
      values: { colorway: 'gallery_brass', accentColor: '', armLength: 0.26, hasSensorPod: true, panDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gallery Cam',
      values: { colorway: 'architectural_ivory', accentColor: '', armLength: 0.18, hasSensorPod: false, panDeg: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Extended Vault Monitor',
      values: { colorway: 'obsidian_vault', accentColor: '', armLength: 0.38, hasSensorPod: true, panDeg: 30, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Patrol IR Active',
      values: { colorway: 'obsidian_vault', accentColor: '#FF3B6B', armLength: 0.28, hasSensorPod: true, panDeg: -25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Ivory Wall Cam',
      values: { colorway: 'architectural_ivory', accentColor: '#00E5FF', armLength: 0.30, hasSensorPod: false, panDeg: 20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_vitrine',
    'museum_laser_alarm_emitter',
    'museum_curator_plaque_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gallery_brass', 'architectural_ivory', 'obsidian_vault'], 'gallery_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.18, 0.38, 0.26);
  const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
  const panDeg = clamp(options.panDeg, -65, 65, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasSensorPod, panDeg, nightMode, scale: scaleVal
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
    gallery_brass: {
      body: '#EFE7D8',
      trim: '#D4A24C',
      darkMetal: '#343A44',
      rubber: '#252930',
      glass: '#8FD3F4',
      led: '#FF3B6B',
      ir: '#FF2A4A'
    },
    architectural_ivory: {
      body: '#F2F4F7',
      trim: '#B8C4D0',
      darkMetal: '#48505C',
      rubber: '#2E333B',
      glass: '#8FD3F4',
      led: '#00E5FF',
      ir: '#FF3B6B'
    },
    obsidian_vault: {
      body: '#2E333C',
      trim: '#C99A45',
      darkMetal: '#1E2229',
      rubber: '#1A1D22',
      glass: '#8FD3F4',
      led: '#FF3B6B',
      ir: '#FF2A4A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gallery_brass;
  const ledHex = resolveHex(accentColor, pal.led);
  const irHex = resolveHex(accentColor, pal.ir);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);
  const plateW = 0.155 * S;
  const plateH = 0.195 * S;
  const plateD = 0.024 * S;
  const armLen = armLength * S;
  const panPivotY = 0.088 * S;
  const yokeHalfW = 0.072 * S;
  const tiltRelY = 0.092 * S;
  const bodyW = 0.118 * S;
  const bodyH = 0.104 * S;
  const bodyD = 0.210 * S;
  const bodyZ = 0.012 * S;
  const barrelLen = 0.068 * S;
  const lensTipZ = bodyZ + bodyD * 0.5 + barrelLen + 0.016 * S;
  const panRad = (panDeg * Math.PI) / 180;
  const tiltRestRad = 0.22;

  const L = strictLayout({
    S, smooth, plateW, plateH, plateD, armLen, panPivotY, yokeHalfW, tiltRelY,
    bodyW, bodyH, bodyD, bodyZ, barrelLen, lensTipZ, panRad, tiltRestRad,
    hasSensorPod: hasSensorPod ? 1 : 0
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.06,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_cam_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cam_dark', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matOpticCore = makeMat('mat_cam_optic_core', 'secondary_trim', {
    color: '#11161F',
    roughness: 0.14,
    metalness: 0.38
  });
  const matGlass = makeMat('mat_cam_lens_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matLed = makeMat('mat_cam_rec_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matIr = makeMat('mat_cam_ir_ring', 'emissive_core', {
    color: '#3B1822',
    roughness: 0.16,
    metalness: 0.12,
    emissive: irHex,
    emissiveIntensity: nightMode ? 1.35 : 0.04,
    dayEmissive: irHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: irHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gallery_brass;
    const lHex = rHex(applied.accentColor, p.led);
    const iHex = rHex(applied.accentColor, p.ir);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_dark) matByName.mat_cam_dark.color.set(p.darkMetal);
    if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
    if (matByName.mat_cam_rec_led) {
      matByName.mat_cam_rec_led.color.set(lHex);
      setDayEmissive(matByName.mat_cam_rec_led, lHex, 0.28);
      setNightEmissive(matByName.mat_cam_rec_led, lHex, 1.55);
    }
    if (matByName.mat_cam_ir_ring) {
      setDayEmissive(matByName.mat_cam_ir_ring, iHex, 0.04);
      setNightEmissive(matByName.mat_cam_ir_ring, iHex, 1.35);
    }
  });

  // ---- 1. Static Wall Mount & Cantilevered Boom Arm ----
  const mountGroup = makeGroup('cam_wall_mount_group');
  animGroup.add(mountGroup);

  const gasketGeo = makeRoundedBox(L.plateW + 0.014 * S, L.plateH + 0.014 * S, 0.012 * S, 0.014 * S, 2, L.smooth);
  const gasketMesh = makeMesh('cam_wall_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0, 0.006 * S);
  mountGroup.add(gasketMesh);
  gasketGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.016 * S, 2, L.smooth));
  const plateMesh = markNamedPart(makeMesh('cam_wall_plate', plateGeo, matBody));
  plateMesh.position.set(0, 0, 0.012 * S + L.plateD * 0.5);
  mountGroup.add(plateMesh);
  plateGeo.dispose();

  const rBolt = 0.009 * S;
  const boltGeo = makeLatheProfile([
    [0, 0], [rBolt * 1.35, 0], [rBolt * 1.35, 0.004 * S],
    [rBolt, 0.004 * S], [rBolt, 0.013 * S], [rBolt * 0.72, 0.015 * S], [0, 0.015 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`cam_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.plateW * 0.5 - 0.024 * S), sy * (L.plateH * 0.5 - 0.024 * S), 0.012 * S + L.plateD - 0.002 * S);
      mountGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('cam_wall_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, -L.plateH * 0.34, 0.012 * S + L.plateD + 0.003 * S);
  mountGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cam_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GAL-04 SEC', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('cam_plaque_label', plaqueMesh, matPlaqueDecal, [0.078 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: mountGroup
  });

  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.042 * S, 0.008 * S, 2, 2.5));
  const conduitBox = markNamedPart(makeMesh('cam_conduit_box', conduitBoxGeo, matDark));
  conduitBox.position.set(0, -L.plateH * 0.5 - 0.012 * S, 0.028 * S);
  mountGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0.016 * S, 0.016 * S],
    [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const glandMesh = makeMesh('cam_conduit_gland', glandGeo, matTrim);
  glandMesh.position.set(0, -L.plateH * 0.5 - 0.052 * S, 0.028 * S);
  mountGroup.add(glandMesh);
  glandGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.012 * S],
    [0.032 * S, 0.032 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('cam_arm_collar', collarGeo, matTrim));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, 0.018 * S, 0.012 * S + L.plateD - 0.006 * S);
  mountGroup.add(collarMesh);
  collarGeo.dispose();

  const armPts = [
    [0, 0.018 * S, 0.026 * S],
    [0, 0.030 * S, L.armLen * 0.42],
    [0, 0.038 * S, L.armLen * 0.78],
    [0, 0.046 * S, L.armLen]
  ];
  const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.019 * S, 0.018 * S, 0.020 * S], 14, 12, { capEnds: true });
  const armMesh = markNamedPart(makeMesh('cam_wall_arm', armGeo, matDark));
  mountGroup.add(armMesh);
  armGeo.dispose();

  makeStrutBetween(
    'cam_arm_gusset',
    [0, -0.028 * S, 0.026 * S],
    [0, 0.032 * S, L.armLen * 0.58],
    [0.011 * S, 0.009 * S],
    matTrim,
    { parent: mountGroup, embed: 0.014 * S, radialSeg: 10 }
  );

  const knuckleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.034 * S, 0.012 * S], [0.034 * S, 0.044 * S],
    [0.038 * S, 0.048 * S], [0.038 * S, 0.058 * S], [0.030 * S, 0.062 * S], [0, 0.062 * S]
  ], 16);
  const knuckleMesh = markNamedPart(makeMesh('cam_arm_knuckle', knuckleGeo, matDark));
  knuckleMesh.position.set(0, L.panPivotY - 0.058 * S, L.armLen);
  mountGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const rCable = 0.007 * S;
  const cablePts = [
    [0, -L.plateH * 0.5 - 0.010 * S, 0.042 * S],
    [0.014 * S, -0.075 * S, L.armLen * 0.36],
    [0.010 * S, -0.028 * S, L.armLen * 0.74],
    [0, L.panPivotY - 0.048 * S, L.armLen]
  ];
  const cableGeo = makeTaperedTube(cablePts, rCable, 14, 8, { capEnds: true });
  const cableMesh = makeMesh('cam_power_cable', cableGeo, matRubber);
  mountGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- 2. Pan Turret (turret_yaw_pivot, strictly zeroed rest pose) ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.panPivotY, L.armLen], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-75, 75] }
  }));
  const panOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, L.panRad, 0] });

  const turntableGeo = makeLatheProfile([
    [0, -0.008 * S], [0.034 * S, -0.008 * S], [0.038 * S, 0.002 * S],
    [0.038 * S, 0.014 * S], [0.030 * S, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const turntableMesh = markNamedPart(makeMesh('cam_pan_turntable', turntableGeo, matTrim));
  panOffset.add(turntableMesh);
  turntableGeo.dispose();

  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.026 * S, 0.024 * S, 0.056 * S, 0.008 * S, 2, 2.5));
  const yokeBaseMesh = markNamedPart(makeMesh('cam_yoke_base', yokeBaseGeo, matDark));
  yokeBaseMesh.position.set(0, 0.022 * S, 0);
  panOffset.add(yokeBaseMesh);
  yokeBaseGeo.dispose();

  const yokeCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.020 * S, L.tiltRelY + 0.004 * S], [-0.020 * S, L.tiltRelY + 0.004 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const trunnionCapGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S],
    [0.014 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cam_yoke_arm_${tag}`, yokeCheekGeo, matDark));
    cheek.position.set(sgn * L.yokeHalfW, 0.018 * S, 0);
    panOffset.add(cheek);

    const cap = makeMesh(`cam_trunnion_cap_${tag}`, trunnionCapGeo, matTrim);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (L.yokeHalfW + 0.008 * S), L.tiltRelY, 0);
    panOffset.add(cap);
  }
  yokeCheekGeo.dispose();
  trunnionCapGeo.dispose();

  // ---- 3. Tilt Camera Head (barrel_pitch_pivot, strictly zeroed rest pose) ----
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', panOffset, [0, L.tiltRelY, 0], {
    role: 'turret_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 55] }
  }));
  const tiltOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.tiltRestRad, 0, 0] });

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, 2, L.smooth, 0.96));
  const bodyMesh = markNamedPart(makeMesh('cam_body_main', bodyGeo, matBody));
  bodyMesh.position.set(0, 0, L.bodyZ);
  tiltOffset.add(bodyMesh);
  bodyGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.020 * S, L.bodyD * 0.86, 0.008 * S, 2, 2.5));
  const topCapMesh = markNamedPart(makeMesh('cam_body_top_cap', topCapGeo, matTrim));
  topCapMesh.position.set(0, L.bodyH * 0.5 + 0.006 * S, L.bodyZ - 0.006 * S);
  tiltOffset.add(topCapMesh);
  topCapGeo.dispose();

  const ventRibGeo = makeRoundedBox(L.bodyW * 0.62, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const vz = L.bodyZ - 0.056 * S + i * 0.024 * S;
    const rib = makeMesh(`cam_top_vent_${i + 1}`, ventRibGeo, matDark);
    rib.position.set(0, L.bodyH * 0.5 + 0.017 * S, vz);
    tiltOffset.add(rib);
  }
  ventRibGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.030 * S, L.bodyD * 0.64, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = makeMesh(`cam_side_rail_${tag}`, sideRailGeo, matTrim);
    rail.position.set(sgn * (L.bodyW * 0.5 + 0.003 * S), 0, L.bodyZ);
    tiltOffset.add(rail);

    makeStrutBetween(
      `cam_trunnion_axle_${tag}`,
      [sgn * (L.bodyW * 0.42), 0, 0],
      [sgn * (L.yokeHalfW + 0.006 * S), 0, 0],
      0.012 * S,
      matTrim,
      { parent: tiltOffset, embed: 0.008 * S, radialSeg: 10 }
    );
  }
  sideRailGeo.dispose();

  // Rear Service Panel & Connector (Back 3/4 Detail)
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.72, 0.022 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanelMesh = markNamedPart(makeMesh('cam_rear_panel', rearPanelGeo, matDark));
  rearPanelMesh.position.set(0, 0, L.bodyZ - L.bodyD * 0.5 - 0.004 * S);
  tiltOffset.add(rearPanelMesh);
  rearPanelGeo.dispose();

  const rearJackGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.007 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const rearJackMesh = makeMesh('cam_rear_bnc_jack', rearJackGeo, matTrim);
  rearJackMesh.rotation.x = -Math.PI * 0.5;
  rearJackMesh.position.set(-0.022 * S, -0.014 * S, L.bodyZ - L.bodyD * 0.5 - 0.010 * S);
  tiltOffset.add(rearJackMesh);
  rearJackGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_cam_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EAECEF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MUSEUM OPTICS', w * 0.5, h * 0.34, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SN-0419-A', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('cam_rear_serial', rearPanelMesh, matRearDecal, [L.bodyW * 0.54, L.bodyH * 0.36], {
    face: '-z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.004 * S,
    parent: tiltOffset
  });

  // Front Optical Faceplate & Multi-Element Telephoto Lens
  const frontZ = L.bodyZ + L.bodyD * 0.5;
  const frontBezelGeo = makeRecessedPanel(L.bodyW * 0.86, L.bodyH * 0.82, 0.024 * S, 0.013 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const frontBezelMesh = markNamedPart(makeMesh('cam_front_bezel', frontBezelGeo, matDark));
  frontBezelMesh.position.set(0, 0, frontZ + 0.004 * S);
  tiltOffset.add(frontBezelMesh);
  frontBezelGeo.dispose();

  const rBarrel = 0.037 * S;
  const barrelGeo = makeLatheProfile([
    [0, 0], [rBarrel * 1.12, 0], [rBarrel * 1.12, 0.012 * S],
    [rBarrel, 0.016 * S], [rBarrel, L.barrelLen * 0.68],
    [rBarrel * 0.92, L.barrelLen * 0.72], [rBarrel * 0.92, L.barrelLen],
    [rBarrel * 0.74, L.barrelLen], [rBarrel * 0.72, L.barrelLen * 0.78], [0, L.barrelLen * 0.78]
  ], 18);
  const barrelMesh = markNamedPart(makeMesh('cam_lens_barrel', barrelGeo, matDark));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, -0.002 * S, frontZ + 0.006 * S);
  tiltOffset.add(barrelMesh);
  barrelGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, 0], [rBarrel * 1.07, 0], [rBarrel * 1.09, 0.004 * S],
    [rBarrel * 1.09, 0.022 * S], [rBarrel * 1.07, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const focusRingMesh = markNamedPart(makeMesh('cam_lens_focus_ring', focusRingGeo, matTrim));
  focusRingMesh.rotation.x = Math.PI * 0.5;
  focusRingMesh.position.set(0, -0.002 * S, frontZ + 0.024 * S);
  tiltOffset.add(focusRingMesh);
  focusRingGeo.dispose();

  const rLens = rBarrel * 0.72;
  const opticCoreGeo = makeLatheProfile([
    [0, 0], [rLens * 0.96, 0], [rLens * 0.96, 0.010 * S],
    [rLens * 0.55, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const opticCoreMesh = makeMesh('cam_lens_optic_core', opticCoreGeo, matOpticCore);
  opticCoreMesh.rotation.x = Math.PI * 0.5;
  opticCoreMesh.position.set(0, -0.002 * S, frontZ + L.barrelLen * 0.74);
  tiltOffset.add(opticCoreMesh);
  opticCoreGeo.dispose();

  const glassGeo = new THREE.SphereGeometry(rLens * 0.96, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const glassMesh = markNamedPart(makeMesh('cam_lens_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.scale.set(1, 0.55, 1);
  glassMesh.position.set(0, -0.002 * S, frontZ + L.barrelLen * 0.92);
  tiltOffset.add(glassMesh);
  glassGeo.dispose();

  // 6 Infrared Night-Vision LEDs around Lens Collar
  const rIr = 0.0045 * S;
  const irGeo = new THREE.SphereGeometry(rIr, 8, 6);
  const rIrOrbit = rBarrel * 0.84;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const irLed = makeMesh(`cam_ir_led_${i + 1}`, irGeo, matIr, false);
    irLed.position.set(Math.cos(ang) * rIrOrbit, -0.002 * S + Math.sin(ang) * rIrOrbit, frontZ + L.barrelLen * 0.98);
    tiltOffset.add(irLed);
  }
  irGeo.dispose();

  // REC Status Tally Indicator
  const recBezelGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0, 0.007 * S]
  ], 10);
  const recBezel = makeMesh('cam_rec_bezel', recBezelGeo, matTrim);
  recBezel.rotation.x = Math.PI * 0.5;
  recBezel.position.set(-L.bodyW * 0.30, L.bodyH * 0.28, frontZ + 0.012 * S);
  const recLedGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const recLed = markNamedPart(makeMesh('cam_rec_led', recLedGeo, matLed, false));
  recLed.position.set(-L.bodyW * 0.30, L.bodyH * 0.28, frontZ + 0.019 * S);
  tiltOffset.add(recBezel, recLed);
  recBezelGeo.dispose();
  recLedGeo.dispose();

  // ---- 4. Conditional Glare Sunshield Hood & Asymmetric PIR/Laser Sensor Pod ----
  if (hasSensorPod) {
    const hw = L.bodyW * 0.54;
    const hh = L.bodyH * 0.54;
    const hoodPts = [
      [-hw, 0.008 * S], [-hw, hh], [hw, hh], [hw, 0.008 * S],
      [hw - 0.012 * S, 0.008 * S], [hw - 0.012 * S, hh - 0.012 * S],
      [-hw + 0.012 * S, hh - 0.012 * S], [-hw + 0.012 * S, 0.008 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.bodyD * 0.62, 0.004 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const hoodMesh = markNamedPart(makeMesh('cam_glare_hood', hoodGeo, matBody));
    hoodMesh.position.set(0, 0.006 * S, frontZ - L.bodyD * 0.14);
    tiltOffset.add(hoodMesh);
    hoodGeo.dispose();

    const podX = L.bodyW * 0.5 + 0.036 * S;
    const podBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.022 * S, 0.044 * S, 0.004 * S, 1, 2.6));
    const podBracket = makeMesh('cam_sensor_bracket', podBracketGeo, matTrim);
    podBracket.position.set(L.bodyW * 0.5 + 0.014 * S, 0.008 * S, L.bodyZ + 0.020 * S);
    tiltOffset.add(podBracket);
    podBracketGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.046 * S, 0.092 * S, 0.012 * S, 2, 2.4));
    const podMesh = markNamedPart(makeMesh('cam_sensor_pod', podGeo, matDark));
    podMesh.position.set(podX, 0.008 * S, L.bodyZ + 0.024 * S);
    tiltOffset.add(podMesh);
    podGeo.dispose();

    const rPodLens = 0.014 * S;
    const podLensGeo = makeLatheProfile([
      [0, 0], [rPodLens, 0], [rPodLens, 0.012 * S], [rPodLens * 0.72, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const podLens = makeMesh('cam_sensor_lens', podLensGeo, matTrim);
    podLens.rotation.x = Math.PI * 0.5;
    podLens.position.set(podX, 0.008 * S, L.bodyZ + 0.066 * S);
    const podDotGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const podDot = makeMesh('cam_sensor_emitter', podDotGeo, matLed, false);
    podDot.position.set(podX, 0.008 * S, L.bodyZ + 0.081 * S);
    tiltOffset.add(podLens, podDot);
    podLensGeo.dispose();
    podDotGeo.dispose();

    const antPts = [
      [podX, 0.026 * S, L.bodyZ - 0.006 * S],
      [podX + 0.008 * S, 0.082 * S, L.bodyZ - 0.022 * S],
      [podX + 0.012 * S, 0.132 * S, L.bodyZ - 0.032 * S]
    ];
    const antGeo = makeTaperedTube(antPts, [0.0055 * S, 0.0038 * S, 0.0026 * S], 10, 8, { capEnds: true });
    const antMesh = markNamedPart(makeMesh('cam_sensor_antenna', antGeo, matDark));
    tiltOffset.add(antMesh);
    antGeo.dispose();

    const jumperPts = [
      [podX, 0.004 * S, L.bodyZ - 0.020 * S],
      [podX - 0.004 * S, -0.008 * S, L.bodyZ - 0.068 * S],
      [0.026 * S, -0.012 * S, L.bodyZ - L.bodyD * 0.5 - 0.008 * S]
    ];
    const jumperGeo = makeTaperedTube(jumperPts, 0.0045 * S, 10, 8, { capEnds: true });
    const jumperMesh = makeMesh('cam_sensor_wire', jumperGeo, matRubber);
    tiltOffset.add(jumperMesh);
    jumperGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', tiltOffset, [0, -0.002 * S, L.lensTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });

  addAutoCollider(mountGroup, {
    name: 'col_cam_wall_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_cam_head',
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