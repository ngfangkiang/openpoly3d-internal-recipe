// Asset: swivel_dome_camera | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted PTZ swivel dome security camera with 360-deg pan yoke, tilt optical barrel, IR ring & smoked dome.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot) | Alignment: wall-back (+Z forward).

export const meta = {
  id: 'swivel_dome_camera',
  name: 'Swivel Dome Camera',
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
  affordances: ['placeable_wall', 'rotary_surveillance', 'pan_tilt_turret', 'night_vision_ir', 'customizable_colorway'],
  sceneTags: ['security', 'camera', 'dome', 'cctv', 'surveillance', 'trigger', 'stealth', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Optical lens tip on tilting camera core for vision-cone or scanner VFX',
    port_a: 'Upper conduit gland entry on wall housing for armored power/data pipe hookup',
    wall_mount: 'Rear wall-flush mounting anchor (+Z outward normal, +Y up)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_white',
      options: ['civic_white', 'tactical_matte', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.52,
      step: 0.04
    },
    hasSunshield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -180,
      max: 180,
      step: 15
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Civic PTZ Dome',
      values: { colorway: 'civic_white', accentColor: '', domeScale: 1.0, armLength: 0.36, hasSunshield: true, panAngleDeg: 0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stealth Dome',
      values: { colorway: 'tactical_matte', accentColor: '', domeScale: 0.80, armLength: 0.24, hasSunshield: false, panAngleDeg: -30, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Industrial PTZ',
      values: { colorway: 'hazard_industrial', accentColor: '', domeScale: 1.30, armLength: 0.52, hasSunshield: true, panAngleDeg: 30, nightMode: false }
    },
    night_or_state: {
      label: 'Night IR Active Patrol',
      values: { colorway: 'tactical_matte', accentColor: '#FF3B4E', domeScale: 1.05, armLength: 0.36, hasSunshield: true, panAngleDeg: -45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Short-Arm Indoor Dome',
      values: { colorway: 'civic_white', accentColor: '#00E5FF', domeScale: 1.15, armLength: 0.28, hasSunshield: false, panAngleDeg: 45, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_keypad_terminal',
    'laser_tripwire_emitter',
    'security_alarm_beacon',
    'floor_pressure_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_white', 'tactical_matte', 'hazard_industrial'], 'civic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeScale = clamp(options.domeScale, 0.80, 1.30, 1.0);
  const armLength = clamp(options.armLength, 0.24, 0.52, 0.36);
  const hasSunshield = options.hasSunshield !== undefined ? Boolean(options.hasSunshield) : true;
  const panAngleDeg = clamp(options.panAngleDeg, -180, 180, 0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, domeScale, armLength, hasSunshield, panAngleDeg, nightMode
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
    civic_white:       { housing: '#E4EAF0', trim: '#4B5563', gimbal: '#272D35', metal: '#B8C4D0', glass: '#79B4D4', led: '#FF3B4E', shield: '#CFD8E3' },
    tactical_matte:    { housing: '#3B424C', trim: '#56606E', gimbal: '#1F242B', metal: '#929EAC', glass: '#567B94', led: '#00E5FF', shield: '#2F3640' },
    hazard_industrial: { housing: '#E5A835', trim: '#343A42', gimbal: '#23282F', metal: '#BFCAD4', glass: '#7BB3CF', led: '#FF9E2C', shield: '#D4922A' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const rDome = 0.145 * domeScale;
  const domeZ = rDome + armLength * 0.68;
  const domeCenterY = 0.20;
  const housingCapH = 0.115 * domeScale;
  const housingRimY = domeCenterY + 0.008 * domeScale;
  const housingTopY = housingRimY + housingCapH;
  const armBaseY = housingTopY - 0.045;
  const plateW = 0.175;
  const plateH = 0.215;
  const plateD = 0.032;
  const rArm = 0.034;
  const yokeHalfW = rDome * 0.56;
  const rLens = rDome * 0.34;
  const lensLen = rDome * 0.62;
  const panRad = (panAngleDeg * Math.PI) / 180;
  const tiltRestRad = 0.38;

  const L = strictLayout({
    rDome, domeZ, domeCenterY, housingCapH, housingRimY, housingTopY,
    armBaseY, plateW, plateH, plateD, rArm, yokeHalfW, rLens, lensLen,
    panRad, tiltRestRad, domeScale, armLength, hasSunshield
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matHousing = makeMat('mat_cam_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
    weathering: 'subtle'
  });
  const matShield = makeMat('mat_cam_shield', 'primary_surface', {
    color: pal.shield, roughness: 0.48, metalness: 0.10,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.12,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matGimbal = makeMat('mat_cam_gimbal', 'secondary_trim', {
    color: pal.gimbal, roughness: 0.84, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.20
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLensOptic = makeMat('mat_cam_optic', 'glass_clear', {
    color: '#13273E', roughness: 0.09, metalness: 0.38, hdrClearcoat: 0.95
  });
  const matDomeGlass = makeMat('mat_cam_dome_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34,
    side: THREE.FrontSide, depthWrite: false, renderOrder: 8,
    transparentLayer: 'outer'
  });
  const matLed = makeMat('mat_cam_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matIr = makeMat('mat_cam_ir', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cam_housing) matByName.mat_cam_housing.color.set(p.housing);
    if (matByName.mat_cam_shield) matByName.mat_cam_shield.color.set(p.shield);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_gimbal) matByName.mat_cam_gimbal.color.set(p.gimbal);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_dome_glass) matByName.mat_cam_dome_glass.color.set(p.glass);
    if (matByName.mat_cam_led) {
      matByName.mat_cam_led.color.set(lHex);
      setDayEmissive(matByName.mat_cam_led, lHex, 0.22);
      setNightEmissive(matByName.mat_cam_led, lHex, 1.55);
    }
    if (matByName.mat_cam_ir) {
      matByName.mat_cam_ir.color.set(lHex);
      setDayEmissive(matByName.mat_cam_ir, lHex, 0.14);
      setNightEmissive(matByName.mat_cam_ir, lHex, 1.45);
    }
  });

  // 1. Wall Mount Backplate & Hardware (Flush at z = 0)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014, 2, smoothVal));
  const wallPlate = markNamedPart(makeMesh('wall_mount_plate', plateGeo, matHousing));
  wallPlate.position.set(0, L.armBaseY, L.plateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const gasketGeo = makeRoundedBox(L.plateW + 0.012, L.plateH + 0.012, 0.010, 0.010, 1, 2.5);
  const wallGasket = makeMesh('wall_mount_gasket', gasketGeo, matTrim);
  wallGasket.position.set(0, L.armBaseY, 0.005);
  animGroup.add(wallGasket);
  gasketGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.115, 0.036, 0.014, 2, smoothVal));
  const mountBoss = makeMesh('wall_mount_boss', bossGeo, matTrim);
  mountBoss.position.set(0, L.armBaseY, L.plateD + 0.010);
  animGroup.add(mountBoss);
  bossGeo.dispose();

  const boltHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.004], [0.008, 0.004], [0.008, 0.011], [0.005, 0.013], [0, 0.013]
  ], 6));
  for (const [bIdx, bx, by] of [
    [1, -L.plateW * 0.36, L.plateH * 0.36],
    [2, L.plateW * 0.36, L.plateH * 0.36],
    [3, -L.plateW * 0.36, -L.plateH * 0.36],
    [4, L.plateW * 0.36, -L.plateH * 0.36]
  ]) {
    const bolt = makeMesh(`mount_bolt_${bIdx}`, boltHeadGeo, matMetal);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, L.armBaseY + by, L.plateD - 0.004);
    animGroup.add(bolt);
  }
  boltHeadGeo.dispose();

  // Asymmetric Status Beacon Pod on -X side of Wall Boss
  const statusPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.044, 0.028, 0.006, 1, 2.4));
  const statusPod = makeMesh('arm_status_pod', statusPodGeo, matTrim);
  statusPod.position.set(-0.058, L.armBaseY + 0.022, L.plateD + 0.014);
  animGroup.add(statusPod);
  statusPodGeo.dispose();

  const statusPipGeo = makeLatheProfile([[0, 0], [0.008, 0], [0.008, 0.008], [0.005, 0.011], [0, 0.011]], 10);
  const statusPip = makeMesh('arm_status_led', statusPipGeo, matLed, false);
  statusPip.rotation.x = Math.PI * 0.5;
  statusPip.position.set(-0.058, L.armBaseY + 0.028, L.plateD + 0.024);
  animGroup.add(statusPip);
  statusPipGeo.dispose();

  // 2. Sculpted Cantilevered Gooseneck Arm & Reinforcement Gusset
  const armPts = [
    [0, L.armBaseY, L.plateD * 0.7],
    [0, L.armBaseY + 0.010, L.plateD + (L.domeZ - L.plateD) * 0.35],
    [0, L.housingTopY + 0.036, L.plateD + (L.domeZ - L.plateD) * 0.72],
    [0, L.housingTopY + 0.032, L.domeZ],
    [0, L.housingTopY - 0.014, L.domeZ]
  ];
  const armRadii = [L.rArm * 1.15, L.rArm * 1.02, L.rArm * 0.96, L.rArm * 1.05, L.rArm * 1.18];
  const armGeo = makeTaperedTube(armPts, armRadii, lodSeg(18, 12), lodSeg(12, 8), {
    profile: 'rect', squareness: 0.52, aspect: 1.08, normalHint: [0, 1, 0], capEnds: true
  });
  const gooseneckArm = markNamedPart(makeMesh('gooseneck_arm', armGeo, matHousing));
  animGroup.add(gooseneckArm);
  armGeo.dispose();

  const gussetPts = [
    [0, 0],
    [0.095, 0],
    [0.095, 0.018],
    [0.024, -0.078],
    [0, -0.078]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.024, 0.005, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 1
  }));
  const armGusset = makeMesh('arm_gusset_rib', gussetGeo, matTrim);
  armGusset.position.set(0, L.armBaseY - 0.016, L.plateD + 0.004);
  animGroup.add(armGusset);
  gussetGeo.dispose();

  const topHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.016, 0.074, 0.005, 1, 2.4));
  const topHatch = makeMesh('arm_top_hatch', topHatchGeo, matTrim);
  topHatch.position.set(0, L.housingTopY + 0.056, L.domeZ - 0.038);
  animGroup.add(topHatch);
  topHatchGeo.dispose();

  // Optional Asymmetric Conduit Box & Flex Cable (Strictly Outside Dome Yaw Cylinder)
  let conduitPortPos = [0, L.armBaseY + L.plateH * 0.5, L.plateD * 0.5];
  if (L.hasSunshield) {
    const jBoxW = 0.068;
    const jBoxH = 0.088;
    const jBoxD = 0.056;
    const jBoxX = L.plateW * 0.5 + jBoxW * 0.32;
    const jBoxY = L.armBaseY + 0.028;
    const jBoxZ = jBoxD * 0.5 + 0.006;

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.009, 2, smoothVal));
    const conduitBox = markNamedPart(makeMesh('conduit_junction_box', jBoxGeo, matTrim));
    conduitBox.position.set(jBoxX, jBoxY, jBoxZ);
    animGroup.add(conduitBox);
    jBoxGeo.dispose();

    const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.019, 0], [0.019, 0.014], [0.015, 0.018], [0.015, 0.034], [0.011, 0.038], [0, 0.038]
    ], 10));
    const conduitGland = makeMesh('conduit_gland_collar', glandGeo, matMetal);
    conduitGland.position.set(jBoxX, jBoxY + jBoxH * 0.5 - 0.006, jBoxZ);
    animGroup.add(conduitGland);
    glandGeo.dispose();

    const flexPts = [
      [jBoxX - jBoxW * 0.35, jBoxY - 0.014, jBoxZ + 0.004],
      [jBoxX - jBoxW * 0.68, jBoxY - 0.022, jBoxZ + 0.032],
      [0.028, L.armBaseY - 0.002, L.plateD + 0.038]
    ];
    const flexGeo = makeTaperedTube(flexPts, 0.011, 10, 8, { capEnds: true });
    const flexCable = makeMesh('conduit_flex_cable', flexGeo, matGimbal);
    animGroup.add(flexCable);
    flexGeo.dispose();

    conduitPortPos = [jBoxX, jBoxY + jBoxH * 0.5 + 0.032, jBoxZ];
  }

  // 3. Upper Dome Weather Housing Cap & Retaining Collar
  const rCapTop = L.rDome * 0.72;
  const rCapRim = L.rDome * 1.12;
  const capProfile = [
    [0, L.housingCapH],
    [rCapTop * 0.85, L.housingCapH],
    [rCapTop, L.housingCapH * 0.90],
    [L.rDome * 0.96, L.housingCapH * 0.62],
    [rCapRim, L.housingCapH * 0.28],
    [rCapRim, 0.014 * L.domeScale],
    [L.rDome * 1.06, 0],
    [0, 0]
  ];
  const capGeo = makeLatheProfile(capProfile, lodSeg(28, 18), null, 38);
  const housingCap = markNamedPart(makeMesh('dome_housing_cap', capGeo, matHousing));
  housingCap.position.set(0, L.housingRimY, L.domeZ);
  animGroup.add(housingCap);
  capGeo.dispose();

  const collarProfile = [
    [L.rDome * 0.94, 0.016 * L.domeScale],
    [rCapRim + 0.009 * L.domeScale, 0.016 * L.domeScale],
    [rCapRim + 0.011 * L.domeScale, -0.006 * L.domeScale],
    [L.rDome * 1.04, -0.020 * L.domeScale],
    [L.rDome * 0.95, -0.020 * L.domeScale],
    [L.rDome * 0.94, 0.016 * L.domeScale]
  ];
  const collarGeo = makeLatheProfile(collarProfile, lodSeg(28, 18), null, 36);
  const retainerRing = markNamedPart(makeMesh('dome_retainer_ring', collarGeo, matTrim));
  retainerRing.position.set(0, L.housingRimY, L.domeZ);
  animGroup.add(retainerRing);
  collarGeo.dispose();

  // 4 Perimeter Retention Clips & Torx Fasteners
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * L.domeScale, 0.032 * L.domeScale, 0.018 * L.domeScale, 0.004 * L.domeScale, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const clip = makeMesh(`dome_clip_${i + 1}`, clipGeo, matMetal);
    const rClip = rCapRim + 0.005 * L.domeScale;
    clip.position.set(Math.sin(ang) * rClip, L.housingRimY + 0.004 * L.domeScale, L.domeZ + Math.cos(ang) * rClip);
    clip.rotation.y = ang;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // Spec Plate Decal on Front-Upper Housing Collar
  const matSpecDecal = makeCanvasDecal('mat_cam_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#92A0B0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PTZ-360 IP67', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, h * 0.64, w - 56, 10);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('wall_plate_spec_decal', wallPlate, matSpecDecal, [0.105, 0.038], {
    face: '+z',
    offsetUV: [0, -0.068],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Optional Weather Sunshield Visor & Louvers (Structure Knob)
  if (L.hasSunshield) {
    const shieldGeo = makeCurvedPatch(L.rDome * 2.38, L.housingCapH * 0.96, 0.014 * L.domeScale, 3.1 / L.domeScale, 0.45 / L.domeScale, {
      segX: 16, segY: 6, oval: 0.18
    });
    const sunshield = markNamedPart(makeMesh('dome_sunshield_hood', shieldGeo, matShield));
    sunshield.position.set(0, L.housingRimY + L.housingCapH * 0.62, L.domeZ + L.rDome * 0.44);
    sunshield.rotation.x = -0.18;
    animGroup.add(sunshield);
    shieldGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * L.domeScale, 0.022 * L.domeScale, L.rDome * 0.85, 0.004 * L.domeScale, 1, 2.5));
    for (const [fTag, sgn] of [['l', 1], ['r', -1]]) {
      const fin = makeMesh(`sunshield_fin_${fTag}`, finGeo, matTrim);
      fin.position.set(sgn * (rCapRim * 0.88), L.housingRimY + L.housingCapH * 0.42, L.domeZ + L.rDome * 0.18);
      fin.rotation.y = sgn * 0.16;
      animGroup.add(fin);
    }
    finGeo.dispose();

    const ventGeo = makeRoundedBox(0.042 * L.domeScale, 0.009 * L.domeScale, 0.016 * L.domeScale, 0.002 * L.domeScale, 1, 2.5);
    for (let vi = 0; vi < 3; vi++) {
      const vent = makeMesh(`sunshield_vent_${vi + 1}`, ventGeo, matGimbal);
      vent.position.set(0, L.housingTopY + 0.006 * L.domeScale, L.domeZ + (0.022 + vi * 0.024) * L.domeScale);
      animGroup.add(vent);
    }
    ventGeo.dispose();
  }

  // 4. Internal 360-deg Pan Turret & Tilt Optical Gimbal (rotary_mechanism)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.domeCenterY, L.domeZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const turretYawOffset = makeOffsetGroup(turretYawPivot, 'turret_yaw_offset', { rot: [0, L.panRad, 0] });

  // Slew Ring Turntable anchored cleanly into upper housing
  const slewY = L.rDome * 0.48;
  const slewGeo = makeLatheProfile([
    [0, 0.036 * L.domeScale],
    [L.rDome * 0.78, 0.036 * L.domeScale],
    [L.rDome * 0.80, 0],
    [L.rDome * 0.72, -0.012 * L.domeScale],
    [0, -0.012 * L.domeScale]
  ], lodSeg(22, 14));
  const slewRing = markNamedPart(makeMesh('gimbal_slew_ring', slewGeo, matGimbal));
  slewRing.position.set(0, slewY, 0);
  turretYawOffset.add(slewRing);
  slewGeo.dispose();

  // Twin Gimbal Yoke Arms & Trunnion Caps
  const yokeH = slewY + 0.018 * L.domeScale;
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * L.domeScale, yokeH, 0.044 * L.domeScale, 0.005 * L.domeScale, 1, 2.5));
  const trunnionGeo = makeLatheProfile([
    [0, 0], [0.020 * L.domeScale, 0], [0.020 * L.domeScale, 0.014 * L.domeScale],
    [0.014 * L.domeScale, 0.018 * L.domeScale], [0, 0.018 * L.domeScale]
  ], 12);

  for (const [yTag, sgn] of [['l', 1], ['r', -1]]) {
    const yokeArm = makeMesh(`gimbal_yoke_${yTag}`, yokeGeo, matGimbal);
    yokeArm.position.set(sgn * L.yokeHalfW, slewY * 0.5, 0);
    turretYawOffset.add(yokeArm);

    const trunnion = makeMesh(`trunnion_cap_${yTag}`, trunnionGeo, matMetal);
    trunnion.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    trunnion.position.set(sgn * (L.yokeHalfW + 0.006 * L.domeScale), 0, 0);
    turretYawOffset.add(trunnion);
  }
  yokeGeo.dispose();
  trunnionGeo.dispose();

  // Rear Heatsink Counterweight Pack (visible through dome from back_34)
  const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.45, 0.048 * L.domeScale, 0.036 * L.domeScale, 0.006 * L.domeScale, 1, 2.5));
  const rearPack = makeMesh('gimbal_rear_pack', rearPackGeo, matTrim);
  rearPack.position.set(0, slewY * 0.55, -L.rDome * 0.36);
  turretYawOffset.add(rearPack);
  rearPackGeo.dispose();

  // Pitch Tilt Pivot inside Yoke
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawOffset, [0, 0, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 75] }
  }));
  const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.tiltRestRad, 0, 0] });

  // Optical Camera Core Housing
  const coreW = L.yokeHalfW * 1.72;
  const coreH = L.rLens * 2.15;
  const coreD = L.rDome * 0.68;
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(coreW, coreH, coreD, 0.012 * L.domeScale, 2, 2.4));
  const camCore = markNamedPart(makeMesh('camera_core_body', coreGeo, matGimbal));
  camCore.position.set(0, 0, -coreD * 0.08);
  barrelPitchOffset.add(camCore);
  coreGeo.dispose();

  // Stepped Telephoto Lens Barrel (pointing +Z)
  const barrelProfile = [
    [0, 0],
    [L.rLens * 1.06, 0],
    [L.rLens * 1.06, L.lensLen * 0.45],
    [L.rLens * 0.94, L.lensLen * 0.52],
    [L.rLens * 0.94, L.lensLen * 0.88],
    [L.rLens * 0.82, L.lensLen],
    [0, L.lensLen]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(22, 14), null, 36);
  const lensBarrel = markNamedPart(makeMesh('camera_lens_barrel', barrelGeo, matTrim));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, 0, coreD * 0.22);
  barrelPitchOffset.add(lensBarrel);
  barrelGeo.dispose();

  // Metallic Focus Bezel Ring
  const bezelGeo = makeLatheProfile([
    [L.rLens * 0.80, 0],
    [L.rLens * 0.99, 0],
    [L.rLens * 0.99, 0.014 * L.domeScale],
    [L.rLens * 0.80, 0.014 * L.domeScale],
    [L.rLens * 0.80, 0]
  ], lodSeg(22, 14));
  const lensBezel = makeMesh('camera_lens_bezel', bezelGeo, matMetal);
  lensBezel.rotation.x = Math.PI * 0.5;
  lensBezel.position.set(0, 0, coreD * 0.22 + L.lensLen * 0.72);
  barrelPitchOffset.add(lensBezel);
  bezelGeo.dispose();

  // Convex Coated Optical Glass Element (Opaque dark sapphire to avoid double-transparency sorting)
  const opticGeo = makeLatheProfile([
    [0, 0.012 * L.domeScale],
    [L.rLens * 0.48, 0.010 * L.domeScale],
    [L.rLens * 0.74, 0.004 * L.domeScale],
    [L.rLens * 0.78, -0.004 * L.domeScale],
    [0, -0.004 * L.domeScale]
  ], lodSeg(20, 12));
  const lensOptic = markNamedPart(makeMesh('camera_lens_optic', opticGeo, matLensOptic, false));
  lensOptic.rotation.x = Math.PI * 0.5;
  lensOptic.position.set(0, 0, coreD * 0.22 + L.lensLen - 0.002 * L.domeScale);
  barrelPitchOffset.add(lensOptic);
  opticGeo.dispose();

  // 6 Discrete IR Night-Vision LEDs Arranged Around Lens Faceplate
  const irGeo = new THREE.SphereGeometry(0.0065 * L.domeScale, 8, 6);
  const rIrRing = L.rLens * 1.18;
  const irZ = coreD * 0.42;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const irLed = makeMesh(`ir_emitter_${i + 1}`, irGeo, matIr, false);
    irLed.position.set(Math.cos(a) * rIrRing, Math.sin(a) * rIrRing, irZ);
    barrelPitchOffset.add(irLed);
  }
  irGeo.dispose();

  // Front Camera Recording Indicator LED Bar
  const recLedGeo = makeRoundedBox(0.022 * L.domeScale, 0.008 * L.domeScale, 0.010 * L.domeScale, 0.002 * L.domeScale, 1, 2.5);
  const recLed = makeMesh('camera_rec_led', recLedGeo, matLed, false);
  recLed.position.set(0, coreH * 0.38, coreD * 0.42);
  barrelPitchOffset.add(recLed);
  recLedGeo.dispose();

  // 5. Outer Smoked Polycarbonate Protective Dome (FrontSide, depthWrite: false)
  const domeSegs = lodSeg(14, 10);
  const domeProfile = [];
  for (let i = 0; i <= domeSegs; i++) {
    const t = i / domeSegs;
    const phi = -Math.PI * 0.5 + t * Math.PI * 0.52;
    const rx = Math.max(0, Math.cos(phi) * L.rDome);
    const ry = Math.sin(phi) * L.rDome;
    domeProfile.push([rx, ry]);
  }
  domeProfile.push([L.rDome * 0.98, 0.024 * L.domeScale]);
  const domeGeo = makeLatheProfile(domeProfile, lodSeg(30, 18), null, 60);
  const domeGlass = markNamedPart(makeMesh('dome_glass_shell', domeGeo, matDomeGlass, false));
  domeGlass.position.set(0, L.domeCenterY, L.domeZ);
  animGroup.add(domeGlass);
  domeGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  const lensTipZ = coreD * 0.22 + L.lensLen + 0.012 * L.domeScale;
  addSocket('turret_muzzle', barrelPitchOffset, [0, 0, lensTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('port_a', animGroup, conduitPortPos, [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('wall_mount', animGroup, [0, L.armBaseY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });

  addAutoCollider([wallPlate, gooseneckArm, housingCap], {
    name: 'col_mount_arm',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(domeGlass, {
    name: 'col_dome_head',
    type: 'sphere',
    parentNode: turretYawPivot,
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