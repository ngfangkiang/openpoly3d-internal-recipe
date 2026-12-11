// Asset: studio_photo_umbrella | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Studio photography bounce/shoot-through umbrella on 3-stage telescoping tripod stand with monolight strobe head.
// Zeroed head_tilt_pivot + core_pivot, 8-rib parabolic canopy, optional sandbag & power pack ballast, day/night emissives.

export const meta = {
  id: 'studio_photo_umbrella',
  name: 'Studio Photo Umbrella',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'adjustable_tilt', 'customizable_colorway'],
  sceneTags: ['studio', 'photography', 'umbrella', 'lighting', 'strobe', 'lamp', 'tripod'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Cold-shoe accessory mount on top of the strobe monolight housing',
    vfx_emitter: 'Strobe xenon flash tube center inside the reflector dish for flash burst VFX',
    interior_socket: 'Floor center between tripod legs for optional sandbags or power packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'shoot_through_white', 'warm_gold_bounce']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.35,
      step: 0.10
    },
    canopyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.34,
      max: 0.64,
      step: 0.04
    },
    hasStudioBallast: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltDeg: {
      type: 'number',
      group: 'state',
      default: 15,
      min: -25,
      max: 35,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Key Light',
      values: { colorway: 'studio_silver', accentColor: '', standHeight: 1.85, canopyRadius: 0.48, hasStudioBallast: true, tiltDeg: 15, nightMode: false }
    },
    compact_min: {
      label: 'Compact Tabletop Fill',
      values: { colorway: 'shoot_through_white', accentColor: '', standHeight: 1.35, canopyRadius: 0.34, hasStudioBallast: false, tiltDeg: 5, nightMode: false }
    },
    grand_max: {
      label: 'Grand Parabolic Rig',
      values: { colorway: 'warm_gold_bounce', accentColor: '', standHeight: 2.35, canopyRadius: 0.64, hasStudioBallast: true, tiltDeg: 25, nightMode: false }
    },
    night_or_state: {
      label: 'Active Strobe Flash',
      values: { colorway: 'studio_silver', accentColor: '#00E5FF', standHeight: 1.95, canopyRadius: 0.52, hasStudioBallast: true, tiltDeg: 20, nightMode: true }
    },
    alt_silhouette: {
      label: 'High-Angle Shoot-Through',
      values: { colorway: 'shoot_through_white', accentColor: '#FF9E2C', standHeight: 2.15, canopyRadius: 0.56, hasStudioBallast: false, tiltDeg: -15, nightMode: false }
    }
  },
  relatedAssets: [
    'studio_softbox_light',
    'cinema_c_stand',
    'studio_backdrop_frame',
    'dslr_tripod_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'shoot_through_white', 'warm_gold_bounce'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 2.35, 1.85);
  const canopyRadius = clamp(options.canopyRadius, 0.34, 0.64, 0.48);
  const hasStudioBallast = options.hasStudioBallast !== undefined ? Boolean(options.hasStudioBallast) : true;
  const tiltDeg = clamp(options.tiltDeg, -25, 35, 15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, canopyRadius, hasStudioBallast, tiltDeg, nightMode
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
    studio_silver: {
      stand: '#2F353F',
      outer: '#232830',
      inner: '#DCE4EE',
      innerRough: 0.28,
      innerMetal: 0.52,
      bright: '#C4CDD8',
      hardware: '#D4A24C',
      rubber: '#1E2228',
      sandbag: '#454D59',
      strobe: '#FFF4DC',
      led: '#FF9E2C'
    },
    shoot_through_white: {
      stand: '#39404A',
      outer: '#F2EFE8',
      inner: '#FFFBF2',
      innerRough: 0.72,
      innerMetal: 0.02,
      bright: '#C8D1DC',
      hardware: '#D4A24C',
      rubber: '#232830',
      sandbag: '#5A4A3B',
      strobe: '#E8F7FF',
      led: '#00E5FF'
    },
    warm_gold_bounce: {
      stand: '#2A2F38',
      outer: '#20242E',
      inner: '#E6B64E',
      innerRough: 0.26,
      innerMetal: 0.56,
      bright: '#B8C2CE',
      hardware: '#DFB04C',
      rubber: '#1C2026',
      sandbag: '#3E4652',
      strobe: '#FFC470',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const ledHex = resolveHex(accentColor, pal.led);
  const strobeHex = resolveHex(accentColor, pal.strobe);

  const rTripod = clamp(0.36 + (standHeight - 1.35) * 0.10, 0.36, 0.48, 0.42);
  const footH = 0.036;
  const rFoot = 0.022;
  const spiderY = 0.14;
  const collarLowY = 0.48;
  const stage1TopY = standHeight * 0.46;
  const stage2TopY = standHeight * 0.74;
  const standTopY = standHeight;
  const rMast1 = 0.022;
  const rMast2 = 0.017;
  const rMast3 = 0.013;
  const strobeW = 0.135;
  const strobeH = 0.135;
  const strobeD = 0.215;
  const strobeY = 0.095;
  const strobeZ = 0.055;
  const rCanopy = canopyRadius;
  const canopyDepth = canopyRadius * 0.56;
  const canopyRimZ = -0.065;
  const canopyApexZ = canopyRimZ - canopyDepth;
  const shaftY = strobeY - 0.042;
  const shaftFrontZ = strobeZ + 0.125;
  const runnerZ = canopyRimZ - canopyDepth * 0.36;
  const flashZ = strobeZ - strobeD * 0.5 - 0.055;
  const tiltRad = (tiltDeg * Math.PI) / 180;

  const L = strictLayout({
    rTripod, footH, rFoot, spiderY, collarLowY,
    stage1TopY, stage2TopY, standTopY,
    rMast1, rMast2, rMast3,
    strobeW, strobeH, strobeD, strobeY, strobeZ,
    rCanopy, canopyDepth, canopyRimZ, canopyApexZ,
    shaftY, shaftFrontZ, runnerZ, flashZ, tiltRad,
    hasStudioBallast
  });

  const matStand = makeMat('mat_stand_dark', 'primary_surface', {
    color: pal.stand, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, weathering: roleProfile.weatheringPreset
  });
  const matCanopyOuter = makeMat('mat_canopy_outer', 'cloth_accent', {
    color: pal.outer, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCanopyInner = makeMat('mat_canopy_inner', 'secondary_trim', {
    color: pal.inner, roughness: pal.innerRough, metalness: pal.innerMetal, hdrMetalness: 0.86, side: THREE.DoubleSide
  });
  const matMetalBright = makeMat('mat_metal_bright', 'metal_hardware', {
    color: pal.bright, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_hardware_accent', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_sandbag_cloth', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: '#EAF6FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matStrobeCore = makeMat('mat_strobe_core', 'emissive_core', {
    color: strobeHex, roughness: 0.14, metalness: 0.10,
    emissive: strobeHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: strobeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: strobeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_strobe_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B82A6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1/4  5600K', w * 0.5, h * 0.48, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PRO-400 · CH 04', w * 0.5, h * 0.78, w - 32);
  }, {
    width: 256, height: 160, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#38B6FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const sHex = rHex(applied.accentColor, p.strobe);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.stand);
    if (matByName.mat_canopy_outer) matByName.mat_canopy_outer.color.set(p.outer);
    if (matByName.mat_canopy_inner) {
      matByName.mat_canopy_inner.color.set(p.inner);
      setBasePbr(matByName.mat_canopy_inner, { roughness: p.innerRough, metalness: p.innerMetal });
    }
    if (matByName.mat_metal_bright) matByName.mat_metal_bright.color.set(p.bright);
    if (matByName.mat_hardware_accent) matByName.mat_hardware_accent.color.set(p.hardware);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_sandbag_cloth) matByName.mat_sandbag_cloth.color.set(p.sandbag);
    if (matByName.mat_strobe_core) {
      matByName.mat_strobe_core.color.set(sHex);
      setDayEmissive(matByName.mat_strobe_core, sHex, 0.22);
      setNightEmissive(matByName.mat_strobe_core, sHex, 1.55);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.25);
      setNightEmissive(matByName.mat_status_led, lHex, 1.35);
    }
  });

  // ---- 1. Tripod Light Stand Base & 3-Stage Telescoping Column ----
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.55],
    [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 12);

  const legAngles = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3];
  for (const [idx, ang] of legAngles.entries()) {
    const fx = Math.sin(ang) * L.rTripod;
    const fz = Math.cos(ang) * L.rTripod;

    const foot = makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    makeStrutBetween(
      `tripod_leg_${idx + 1}`,
      [fx, L.footH * 0.75, fz],
      [0, L.collarLowY, 0],
      [0.013, 0.013],
      matStand,
      { embed: 0.016, radialSeg: 10, parent: animGroup }
    );

    const midX = fx * 0.48;
    const midY = L.footH * 0.75 + (L.collarLowY - L.footH * 0.75) * 0.52;
    const midZ = fz * 0.48;
    makeStrutBetween(
      `tripod_spreader_${idx + 1}`,
      [midX, midY, midZ],
      [0, L.spiderY, 0],
      [0.0085, 0.0085],
      matMetalBright,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.028], [0.036, -0.028], [0.040, -0.014],
    [0.040, 0.018], [0.032, 0.030], [0, 0.030]
  ], 14);
  const spiderHub = markNamedPart(makeMesh('stand_spider_hub', hubGeo, matStand));
  spiderHub.position.set(0, L.spiderY, 0);
  animGroup.add(spiderHub);

  const legCollar = markNamedPart(makeMesh('stand_leg_collar', hubGeo, matStand));
  legCollar.position.set(0, L.collarLowY, 0);
  animGroup.add(legCollar);
  hubGeo.dispose();

  const stage1Geo = makeLatheProfile([
    [0, L.spiderY - 0.02], [L.rMast1, L.spiderY - 0.02],
    [L.rMast1, L.stage1TopY], [0, L.stage1TopY]
  ], 14);
  const stage1Mesh = markNamedPart(makeMesh('stand_mast_lower', stage1Geo, matStand));
  animGroup.add(stage1Mesh);
  stage1Geo.dispose();

  const stage2Geo = makeLatheProfile([
    [0, L.stage1TopY - 0.02], [L.rMast2, L.stage1TopY - 0.02],
    [L.rMast2, L.stage2TopY], [0, L.stage2TopY]
  ], 12);
  const stage2Mesh = markNamedPart(makeMesh('stand_mast_mid', stage2Geo, matStand));
  animGroup.add(stage2Mesh);
  stage2Geo.dispose();

  const stage3Geo = makeLatheProfile([
    [0, L.stage2TopY - 0.02], [L.rMast3, L.stage2TopY - 0.02],
    [L.rMast3, L.standTopY - 0.045], [0, L.standTopY - 0.045]
  ], 12);
  const stage3Mesh = markNamedPart(makeMesh('stand_mast_upper', stage3Geo, matMetalBright));
  animGroup.add(stage3Mesh);
  stage3Geo.dispose();

  const spigotGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.014, 0.016], [0.010, 0.020],
    [0.010, 0.042], [0.013, 0.046], [0.013, 0.062], [0, 0.062]
  ], 12);
  const spigotMesh = makeMesh('stand_baby_spigot', spigotGeo, matHardware);
  spigotMesh.position.set(0, L.standTopY - 0.052, 0);
  animGroup.add(spigotMesh);
  spigotGeo.dispose();

  const clampCollarGeo = makeLatheProfile([
    [0, -0.026], [0.030, -0.026], [0.033, -0.012],
    [0.033, 0.016], [0.026, 0.028], [0, 0.028]
  ], 12);
  const wingKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.022, 0.020, 0.006, 2, 2.4));
  const collarSpecs = [
    { name: 'collar_leg_lock', y: L.collarLowY, side: 1 },
    { name: 'collar_stage1_lock', y: L.stage1TopY, side: 1 },
    { name: 'collar_stage2_lock', y: L.stage2TopY, side: -1 }
  ];
  for (const cs of collarSpecs) {
    if (cs.y > L.collarLowY + 0.05) {
      const cMesh = makeMesh(cs.name, clampCollarGeo, matStand);
      cMesh.position.set(0, cs.y, 0);
      animGroup.add(cMesh);
    }
    const knob = makeMesh(`${cs.name}_knob`, wingKnobGeo, matRubber);
    knob.position.set(cs.side * 0.042, cs.y, 0);
    animGroup.add(knob);
    const screw = makeMesh(`${cs.name}_screw`, new THREE.CylinderGeometry(0.006, 0.006, 0.026, 8), matHardware);
    screw.rotation.z = Math.PI / 2;
    screw.position.set(cs.side * 0.026, cs.y, 0);
    animGroup.add(screw);
  }
  clampCollarGeo.dispose();
  wingKnobGeo.dispose();

  // ---- 2. Optional Studio Ballast (Saddle Sandbag + Floor Power Pack + Sync Cable) ----
  if (L.hasStudioBallast) {
    const bagY = 0.145;
    const bagZ = -L.rTripod * 0.56;
    const pouchGeo = makeSmoothBlob(0.072, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 0.78, scaleY: 1.25, scaleZ: 1.35, seed: 19
    });
    for (const [si, sx] of [-1, 1].entries()) {
      const pouch = makeMesh(`sandbag_pouch_${si + 1}`, pouchGeo, matSandbag);
      pouch.position.set(sx * 0.062, bagY, bagZ);
      pouch.rotation.z = -sx * 0.22;
      animGroup.add(pouch);
    }
    pouchGeo.dispose();

    const bridgeGeo = makeTaperedTube([
      [-0.062, bagY + 0.072, bagZ],
      [0, bagY + 0.115, bagZ],
      [0.062, bagY + 0.072, bagZ]
    ], 0.018, 12, 8, { profile: 'strap', aspect: 2.4 });
    const sandbagBridge = markNamedPart(makeMesh('sandbag_saddle_strap', bridgeGeo, matRubber));
    animGroup.add(sandbagBridge);
    bridgeGeo.dispose();

    const packW = 0.17;
    const packH = 0.14;
    const packD = 0.12;
    const packX = -0.19;
    const packZ = -0.15;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.014, 2, 2.4));
    const packMesh = markNamedPart(makeMesh('studio_power_pack', packGeo, matStand));
    packMesh.position.set(packX, packH * 0.5 + 0.012, packZ);
    packMesh.rotation.y = 0.42;
    animGroup.add(packMesh);
    packGeo.dispose();

    const bumperGeo = makeRoundedBox(packW + 0.012, 0.022, packD + 0.012, 0.008, 1, 2.4);
    const packFoot = makeMesh('power_pack_bumper', bumperGeo, matRubber);
    packFoot.position.set(packX, 0.012, packZ);
    packFoot.rotation.y = 0.42;
    animGroup.add(packFoot);
    bumperGeo.dispose();

    const packLed = makeMesh('power_pack_led', new THREE.SphereGeometry(0.009, 8, 6), matLed, false);
    packLed.position.set(packX + 0.035, packH * 0.72, packZ + 0.056);
    animGroup.add(packLed);

    const cablePts = [
      [packX + 0.03, packH + 0.01, packZ + 0.02],
      [packX * 0.45, L.collarLowY * 0.65, packZ * 0.5],
      [-0.035, L.collarLowY, -0.025],
      [0.032, L.stage1TopY * 0.85, 0.02],
      [-0.030, L.stage1TopY + (L.stage2TopY - L.stage1TopY) * 0.55, -0.022],
      [0.024, L.stage2TopY, 0.018],
      [-0.018, L.standTopY - 0.08, -0.012],
      [0, L.standTopY - 0.03, 0]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0065, 32, 8);
    const cableMesh = markNamedPart(makeMesh('power_sync_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // ---- 3. Tilting Strobe Monolight & Umbrella Bracket (Zeroed Rest Pose) ----
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.standTopY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 45] }
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const bracketBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.095, 0.064, 0.010, 2, 2.4));
  const bracketBase = markNamedPart(makeMesh('tilt_bracket_housing', bracketBaseGeo, matStand));
  bracketBase.position.set(0, 0.018, 0);
  headTiltOffset.add(bracketBase);
  bracketBaseGeo.dispose();

  const ratchetGeo = makeLatheProfile([
    [0, -0.042], [0.030, -0.042], [0.034, -0.034],
    [0.034, 0.034], [0.030, 0.042], [0, 0.042]
  ], 14);
  const ratchetDrum = makeMesh('tilt_ratchet_drum', ratchetGeo, matMetalBright);
  ratchetDrum.rotation.z = Math.PI / 2;
  ratchetDrum.position.set(0, 0.012, 0);
  headTiltOffset.add(ratchetDrum);
  ratchetGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.11, 0.024, 0.007, 2, 2.4));
  const ratchetLever = markNamedPart(makeMesh('tilt_ratchet_handle', leverGeo, matRubber));
  ratchetLever.position.set(0.052, -0.025, 0.012);
  ratchetLever.rotation.x = 0.25;
  headTiltOffset.add(ratchetLever);
  leverGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.042, 0.068, 0.008, 2, 2.4));
  const umbClamp = makeMesh('umbrella_shaft_clamp', clampGeo, matStand);
  umbClamp.position.set(0, L.shaftY, 0.012);
  headTiltOffset.add(umbClamp);
  clampGeo.dispose();

  const clampScrew = makeMesh('umbrella_clamp_screw', new THREE.CylinderGeometry(0.010, 0.010, 0.038, 10), matHardware);
  clampScrew.rotation.z = Math.PI / 2;
  clampScrew.position.set(-0.032, L.shaftY, 0.012);
  headTiltOffset.add(clampScrew);

  // Strobe Monolight Body
  const strobeBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strobeW, L.strobeH, L.strobeD, 0.020, 2, 2.3));
  const strobeBody = markNamedPart(makeMesh('strobe_head_body', strobeBodyGeo, matStand));
  strobeBody.position.set(0, L.strobeY, L.strobeZ);
  headTiltOffset.add(strobeBody);
  strobeBodyGeo.dispose();

  // Side Cooling Louver Panels
  const ventGeoL = makeRecessedPanel(0.018, 0.068, 0.115, 0.012, 0.009, 0.004, { upAxis: '+x' });
  const ventL = makeMesh('strobe_vent_l', ventGeoL, matRubber);
  ventL.position.set(L.strobeW * 0.5 + 0.004, L.strobeY, L.strobeZ);
  headTiltOffset.add(ventL);
  ventGeoL.dispose();

  const ventGeoR = makeRecessedPanel(0.018, 0.068, 0.115, 0.012, 0.009, 0.004, { upAxis: '-x' });
  const ventR = makeMesh('strobe_vent_r', ventGeoR, matRubber);
  ventR.position.set(-L.strobeW * 0.5 - 0.004, L.strobeY, L.strobeZ);
  headTiltOffset.add(ventR);
  ventGeoR.dispose();

  // Top Ergonomic Carry Handle + Cold Shoe
  const handleGeo = makeTaperedTube([
    [0, L.strobeY + L.strobeH * 0.45, L.strobeZ - 0.062],
    [0, L.strobeY + L.strobeH * 0.82, L.strobeZ - 0.048],
    [0, L.strobeY + L.strobeH * 0.84, L.strobeZ + 0.048],
    [0, L.strobeY + L.strobeH * 0.45, L.strobeZ + 0.062]
  ], 0.011, 18, 8);
  const topHandle = makeMesh('strobe_carry_handle', handleGeo, matRubber);
  headTiltOffset.add(topHandle);
  handleGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.014, 0.038, 0.004, 1, 2.4));
  const coldShoe = makeMesh('strobe_cold_shoe', shoeGeo, matMetalBright);
  coldShoe.position.set(0, L.strobeY + L.strobeH * 0.5 + 0.005, L.strobeZ - 0.075);
  headTiltOffset.add(coldShoe);
  shoeGeo.dispose();

  // Rear Control Bezel + LCD Decal + Dimmer Dial + Ready LED (faces +Z)
  const lcdBezelGeo = makeRecessedPanel(0.098, 0.064, 0.018, 0.010, 0.008, 0.004, { upAxis: '+z' });
  const lcdBezel = markNamedPart(makeMesh('strobe_rear_panel', lcdBezelGeo, matRubber));
  lcdBezel.position.set(0, L.strobeY + 0.016, L.strobeZ + L.strobeD * 0.5 + 0.004);
  headTiltOffset.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('strobe_lcd_screen', lcdBezel, matLcdDecal, [0.074, 0.044], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: headTiltOffset
  });

  const dialGeo = makeLatheProfile([
    [0, 0], [0.018, 0], [0.018, 0.016], [0.015, 0.020], [0, 0.020]
  ], 12);
  const dimmerDial = makeMesh('strobe_dimmer_dial', dialGeo, matHardware);
  dimmerDial.rotation.x = Math.PI / 2;
  dimmerDial.position.set(-0.028, L.strobeY - 0.036, L.strobeZ + L.strobeD * 0.5);
  headTiltOffset.add(dimmerDial);
  dialGeo.dispose();

  const readyLed = makeMesh('strobe_ready_led', new THREE.SphereGeometry(0.009, 10, 8), matLed, false);
  readyLed.position.set(0.028, L.strobeY - 0.036, L.strobeZ + L.strobeD * 0.5 + 0.006);
  headTiltOffset.add(readyLed);

  // Bowens Reflector Dish (faces -Z into umbrella interior)
  const dishGeo = makeLatheProfile([
    [0, 0], [0.048, 0], [0.056, 0.015], [0.088, 0.085],
    [0.094, 0.088], [0.094, 0.094], [0.084, 0.094],
    [0.048, 0.022], [0, 0.022]
  ], 18);
  const reflectorDish = markNamedPart(makeMesh('strobe_reflector_dish', dishGeo, matMetalBright));
  reflectorDish.rotation.x = -Math.PI / 2;
  reflectorDish.position.set(0, L.strobeY, L.strobeZ - L.strobeD * 0.5 + 0.008);
  headTiltOffset.add(reflectorDish);
  dishGeo.dispose();

  // Standard Energy Core Node (Xenon Flash Tube + Modeling Bulb)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltOffset, [0, L.strobeY, L.flashZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const flashRing = markNamedPart(makeMesh('strobe_flash_tube', new THREE.TorusGeometry(0.034, 0.0085, 10, 20), matStrobeCore, false));
  corePivot.add(flashRing);

  const bulbCore = makeMesh('strobe_modeling_core', new THREE.SphereGeometry(0.016, 10, 8), matStrobeCore, false);
  bulbCore.position.set(0, 0, -0.008);
  corePivot.add(bulbCore);

  const glassDomeGeo = makeLatheProfile([
    [0, -0.024], [0.024, -0.024], [0.026, 0.004],
    [0.020, 0.022], [0.008, 0.032], [0, 0.034]
  ], 14);
  const glassDome = makeMesh('strobe_pyrex_dome', glassDomeGeo, matGlass, false);
  glassDome.rotation.x = -Math.PI / 2;
  glassDome.position.set(0, 0, 0.010);
  corePivot.add(glassDome);
  glassDomeGeo.dispose();

  // ---- 4. 8-Rib Parabolic Photo Umbrella Canopy & Structural Stretchers ----
  const shaftLen = L.shaftFrontZ - L.canopyApexZ + 0.055;
  const shaftGeo = makeLatheProfile([
    [0, 0], [0.0065, 0], [0.0065, shaftLen], [0, shaftLen]
  ], 10);
  const umbrellaShaft = markNamedPart(makeMesh('umbrella_center_shaft', shaftGeo, matMetalBright));
  umbrellaShaft.rotation.x = Math.PI / 2;
  umbrellaShaft.position.set(0, L.shaftY, L.canopyApexZ - 0.035);
  headTiltOffset.add(umbrellaShaft);
  shaftGeo.dispose();

  const shaftEndCap = makeMesh('umbrella_shaft_endcap', new THREE.SphereGeometry(0.009, 8, 6), matRubber);
  shaftEndCap.position.set(0, L.shaftY, L.shaftFrontZ + 0.020);
  headTiltOffset.add(shaftEndCap);

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.022, 0.018], [0.012, 0.036],
    [0.008, 0.068], [0, 0.072]
  ], 12);
  const apexFerrule = markNamedPart(makeMesh('umbrella_apex_ferrule', ferruleGeo, matHardware));
  apexFerrule.rotation.x = -Math.PI / 2;
  apexFerrule.position.set(0, L.shaftY, L.canopyApexZ + 0.006);
  headTiltOffset.add(apexFerrule);
  ferruleGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, -0.024], [0.020, -0.024], [0.024, -0.010],
    [0.024, 0.014], [0.018, 0.024], [0, 0.024]
  ], 12);
  const runnerHub = markNamedPart(makeMesh('umbrella_runner_hub', runnerGeo, matStand));
  runnerHub.rotation.x = Math.PI / 2;
  runnerHub.position.set(0, L.shaftY, L.runnerZ);
  headTiltOffset.add(runnerHub);
  runnerGeo.dispose();

  // Parabolic 8-gore outer shell (points ascend y = 0 at rim -> y = canopyDepth at apex)
  const outerPts = [];
  const innerPts = [];
  const profileSteps = 7;
  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    const rOut = L.rCanopy * (1 - t);
    const yOut = L.canopyDepth * (1 - Math.pow(1 - t, 1.85));
    outerPts.push([Math.max(0.001, rOut), yOut]);
  }
  outerPts.push([0, L.canopyDepth + 0.004]);

  // Nested inner reflective lining offset inward by 0.014m (zero coplanar Z-fighting)
  for (let i = profileSteps; i >= 0; i--) {
    const t = i / profileSteps;
    const rIn = Math.max(0.001, (L.rCanopy - 0.014) * (1 - t));
    const yIn = (L.canopyDepth - 0.014) * (1 - Math.pow(1 - t, 1.85)) + 0.006;
    innerPts.push([rIn, yIn]);
  }

  const canopyOuterGeo = makeLatheProfile(outerPts, 8, null, 20);
  const canopyOuter = markNamedPart(makeMesh('umbrella_canopy_outer', canopyOuterGeo, matCanopyOuter));
  canopyOuter.rotation.x = -Math.PI / 2;
  canopyOuter.position.set(0, L.shaftY, L.canopyRimZ);
  headTiltOffset.add(canopyOuter);
  canopyOuterGeo.dispose();

  const canopyInnerGeo = makeLatheProfile(innerPts, 8, null, 20);
  const canopyInner = markNamedPart(makeMesh('umbrella_canopy_inner', canopyInnerGeo, matCanopyInner, false));
  canopyInner.rotation.x = -Math.PI / 2;
  canopyInner.position.set(0, L.shaftY, L.canopyRimZ);
  headTiltOffset.add(canopyInner);
  canopyInnerGeo.dispose();

  // 8 Radial Internal Ribs, Stretcher Struts & Rim Tip Ferrules
  const ribTipGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const midT = 0.48;
  const midR = (L.rCanopy - 0.020) * (1 - midT);
  const midZ = L.canopyRimZ - (L.canopyDepth - 0.020) * (1 - Math.pow(1 - midT, 1.85)) - 0.006;

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const cx = Math.sin(ang);
    const cy = Math.cos(ang);

    const rimPt = [cx * (L.rCanopy - 0.012), L.shaftY + cy * (L.rCanopy - 0.012), L.canopyRimZ - 0.004];
    const midPt = [cx * midR, L.shaftY + cy * midR, midZ];
    const apexPt = [cx * 0.016, L.shaftY + cy * 0.016, L.canopyApexZ + 0.018];
    const runPt = [cx * 0.018, L.shaftY + cy * 0.018, L.runnerZ];

    makeStrutBetween(`umbrella_stretcher_${i + 1}`, runPt, midPt, [0.0042, 0.0042], matMetalBright, {
      embed: 0.008, radialSeg: 6, shadow: false, parent: headTiltOffset
    });
    makeStrutBetween(`umbrella_rib_upper_${i + 1}`, apexPt, midPt, [0.0045, 0.0045], matMetalBright, {
      embed: 0.008, radialSeg: 6, shadow: false, parent: headTiltOffset
    });
    makeStrutBetween(`umbrella_rib_lower_${i + 1}`, midPt, rimPt, [0.0042, 0.0036], matMetalBright, {
      embed: 0.008, radialSeg: 6, shadow: false, parent: headTiltOffset
    });

    const tip = makeMesh(`umbrella_rib_tip_${i + 1}`, ribTipGeo, matHardware, false);
    tip.position.set(cx * L.rCanopy, L.shaftY + cy * L.rCanopy, L.canopyRimZ + 0.003);
    headTiltOffset.add(tip);
  }
  ribTipGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', headTiltOffset, [0, L.strobeY + L.strobeH * 0.5 + 0.014, L.strobeZ - 0.075], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, -0.015], [0, Math.PI, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('interior_socket', animGroup, [0, 0.01, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([spiderHub, stage1Mesh, stage2Mesh, stage3Mesh], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.06,
    layer: 'prop'
  });
  addAutoCollider([strobeBody, canopyOuter], {
    name: 'col_umbrella_head',
    type: 'box',
    parentNode: headTiltOffset,
    pad: 0.02,
    layer: 'prop'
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