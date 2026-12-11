// Asset: bench_microscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Clinical Lab Pro Optics

export const meta = {
  id: 'bench_microscope',
  name: 'Bench Microscope',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'microscope', 'optics', 'education', 'clinical', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the eyepiece assembly for floating educational callouts or status indicators',
    slide_slot: 'Center of the mechanical specimen stage for glass slides or sample dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'vintage_brass', 'cobalt_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.92,
      step: 0.04
    },
    objectiveCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBinocularHead: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Binocular Scope',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.78, objectiveCount: 3, hasBinocularHead: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Student Monocular Scope',
      values: { colorway: 'cobalt_lab', accentColor: '', armHeight: 0.66, objectiveCount: 2, hasBinocularHead: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Research Quad-Turret Scope',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.92, objectiveCount: 4, hasBinocularHead: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Fluorescence Night Lab',
      values: { colorway: 'cobalt_lab', accentColor: '#00E5FF', armHeight: 0.82, objectiveCount: 4, hasBinocularHead: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Brass Monocular',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', armHeight: 0.74, objectiveCount: 3, hasBinocularHead: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'glass_beaker_set',
    'lab_centrifuge',
    'petri_dish_tray',
    'dna_helix_model'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'vintage_brass', 'cobalt_lab'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.66, 0.92, 0.78);
  const objectiveCount = clampInt(options.objectiveCount, 2, 4, 3);
  const hasBinocularHead = options.hasBinocularHead !== undefined ? Boolean(options.hasBinocularHead) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, objectiveCount, hasBinocularHead, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#EEF3F8', trim: '#272D36', metal: '#B8C4D0', darkMetal: '#3A414A', glow: '#00E5FF' },
    vintage_brass:  { body: '#313740', trim: '#2B221C', metal: '#D4A24C', darkMetal: '#4E3C26', glow: '#FF9E2C' },
    cobalt_lab:     { body: '#2F6FD6', trim: '#1F2631', metal: '#C4D0DC', darkMetal: '#323B48', glow: '#38E8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.032 * S;
  const baseW = 0.54 * S;
  const baseH = 0.125 * S;
  const baseD = 0.68 * S;
  const baseTopY = footH + baseH;
  const stageZ = 0.10 * S;
  const armBaseZ = -0.21 * S;
  const armTopY = baseTopY + armHeight * S;
  const stageW = 0.36 * S;
  const stageH = 0.028 * S;
  const stageD = 0.34 * S;
  const stageY = baseTopY + 0.27 * S;
  const stageTopY = stageY + stageH * 0.5;
  const focusY = baseTopY + 0.17 * S;
  const focusZ = -0.195 * S;
  const turretY = armTopY - 0.14 * S;
  const rObjRing = 0.056 * S;
  const turretZ = stageZ - rObjRing;
  const headY = armTopY + 0.02 * S;
  const headZ = stageZ - 0.015 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    stageZ, armBaseZ, armTopY,
    stageW, stageH, stageD, stageY, stageTopY,
    focusY, focusZ, turretY, rObjRing, turretZ, headY, headZ,
    objectiveCount, hasBinocularHead
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.58
  });
  const matTrim = makeMat('mat_scope_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_scope_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: '#9BE2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_scope_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const objRingColors = ['#D94646', '#E8B838', '#2F82E8', '#22C7A9'];
  const objRingMats = objRingColors.map((hex, i) => makeMat(`mat_scope_obj_ring_${i + 1}`, 'cloth_accent', {
    color: hex, roughness: 0.44, metalness: 0.06
  }));

  const matTelemetryDecal = makeCanvasDecal('mat_scope_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('OPTICS 400X', 30, 68, w - 60);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('LED 5500K  READY', 30, 118, w - 60);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_scope_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D4E0';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 10; i++) {
      const x = 36 + (w - 72) * (i / 10);
      const tickH = i % 5 === 0 ? 34 : 20;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18);
      ctx2d.lineTo(x, h - 18 - tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8F2FC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('55   65   75 mm', 44, 44, w - 88);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
    if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
    if (matByName.mat_scope_dark_metal) matByName.mat_scope_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_scope_lamp) {
      matByName.mat_scope_lamp.color.set(g);
      setDayEmissive(matByName.mat_scope_lamp, g, 0.28);
      setNightEmissive(matByName.mat_scope_lamp, g, 1.55);
    }
    if (matByName.mat_scope_telemetry_decal) {
      setDayEmissive(matByName.mat_scope_telemetry_decal, g, 0.24);
      setNightEmissive(matByName.mat_scope_telemetry_decal, g, 1.25);
    }
  });

  // --- Primary Base, Rubber Feet, Rear Vent & Front Telemetry Console ---
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.042 * S, {
    segments: 3, smoothness: roleProfile.smoothness, taper: 0.92
  });
  const baseMesh = markNamedPart(makeMesh('microscope_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.054 * S, 0.012 * S], [0.046 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`microscope_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.36), 0, sz * (L.baseD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const powerPodGeo = makeRoundedBox(L.baseW * 0.68, 0.088 * S, 0.22 * S, 0.022 * S, 2, roleProfile.smoothness);
  const powerPod = makeMesh('microscope_rear_power_pod', powerPodGeo, matBody);
  powerPod.position.set(0, L.baseTopY + 0.030 * S, -L.baseD * 0.31);
  animGroup.add(powerPod);
  powerPodGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.baseW * 0.44, 0.064 * S, 0.026 * S, 0.014 * S, 0.016 * S, 0.005 * S);
  const rearVent = makeMesh('microscope_rear_vent', rearVentGeo, matTrim);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.footH + L.baseH * 0.56, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const powerSwitch = makeMesh('microscope_rear_switch', makeRoundedBox(0.036 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.6), matLamp, false);
  powerSwitch.position.set(L.baseW * 0.28, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(powerSwitch);

  const consoleHousing = markNamedPart(makeMesh(
    'microscope_front_console',
    makeRoundedBox(0.28 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, 2.6),
    matDarkMetal
  ));
  mountOnBounds(consoleHousing, baseMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
  mountSurfaceDecal('microscope_telemetry_face', consoleHousing, matTelemetryDecal, [0.23 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dimmerGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.018 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const dimmerDial = makeMesh('microscope_dimmer_dial', dimmerGeo, matDarkMetal);
  dimmerDial.rotation.z = Math.PI * 0.5;
  dimmerDial.position.set(-L.baseW * 0.48, L.footH + L.baseH * 0.52, 0.08 * S);
  animGroup.add(dimmerDial);
  dimmerGeo.dispose();

  // --- Sub-Stage LED Condenser & Collector Lamp (core_pivot) ---
  const lampHousingGeo = makeLatheProfile([
    [0, -0.012 * S], [0.095 * S, -0.012 * S], [0.092 * S, 0.026 * S],
    [0.074 * S, 0.052 * S], [0.068 * S, 0.068 * S], [0, 0.068 * S]
  ], 20);
  const lampHousing = markNamedPart(makeMesh('microscope_condenser_base', lampHousingGeo, matDarkMetal));
  lampHousing.position.set(0, L.baseTopY, L.stageZ);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + 0.068 * S, L.stageZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const emitterGeo = makeLatheProfile([
    [0, -0.006 * S], [0.048 * S, -0.006 * S], [0.046 * S, 0.012 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]
  ], 18);
  corePivot.add(makeMesh('microscope_led_emitter', emitterGeo, matLamp, false));
  emitterGeo.dispose();

  const collectorLensGeo = makeLatheProfile([
    [0, 0.022 * S], [0.058 * S, 0.022 * S], [0.054 * S, 0.032 * S], [0.028 * S, 0.042 * S], [0, 0.045 * S]
  ], 18);
  corePivot.add(makeMesh('microscope_collector_lens', collectorLensGeo, matGlass, false));
  collectorLensGeo.dispose();

  const lampTrimRing = makeMesh('microscope_condenser_ring', new THREE.TorusGeometry(0.064 * S, 0.010 * S, 8, 22), matMetal);
  lampTrimRing.rotation.x = Math.PI * 0.5;
  lampTrimRing.position.set(0, L.baseTopY + 0.070 * S, L.stageZ);
  animGroup.add(lampTrimRing);

  // --- Curved C-Arm Spine & Base Anchor Collar ---
  const armPoints = [
    [0, L.baseTopY - 0.018 * S, L.armBaseZ],
    [0, L.baseTopY + (L.armTopY - L.baseTopY) * 0.26, L.armBaseZ - 0.035 * S],
    [0, L.baseTopY + (L.armTopY - L.baseTopY) * 0.62, L.armBaseZ - 0.018 * S],
    [0, L.armTopY - 0.045 * S, -0.08 * S],
    [0, L.armTopY - 0.015 * S, L.headZ - 0.015 * S]
  ];
  const armRadii = [0.088 * S, 0.076 * S, 0.072 * S, 0.068 * S, 0.064 * S];
  const armGeo = makeTaperedTube(armPoints, armRadii, 22, 12, {
    profile: 'rect', aspect: 0.88, squareness: 0.45, widthHint: [1, 0, 0], capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('microscope_c_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.046 * S, 0.20 * S, 0.014 * S, 2, roleProfile.smoothness));
  const armCollar = makeMesh('microscope_arm_collar', armCollarGeo, matMetal);
  armCollar.position.set(0, L.baseTopY + 0.012 * S, L.armBaseZ);
  animGroup.add(armCollar);
  armCollarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`microscope_collar_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matDarkMetal);
      bolt.position.set(sx * 0.072 * S, L.baseTopY + 0.036 * S, L.armBaseZ + sz * 0.072 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // --- Coaxial Focus Mechanism (focus_knob_pivot) ---
  const focusRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.28 * S, 0.048 * S, 0.010 * S, 2, 2.5));
  const focusRail = makeMesh('microscope_focus_rail', focusRailGeo, matMetal);
  focusRail.position.set(0, L.stageY - 0.04 * S, L.armBaseZ + 0.072 * S);
  animGroup.add(focusRail);
  focusRailGeo.dispose();

  const focusPivot = markNamedPart(mountPivotAtLocal('focus_knob_pivot', animGroup, [0, L.focusY, L.focusZ], {
    role: 'focus_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const coarseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.010 * S], [0.056 * S, 0.032 * S], [0.048 * S, 0.040 * S], [0, 0.040 * S]
  ], 18);
  const fineGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.010 * S], [0.032 * S, 0.034 * S], [0.024 * S, 0.040 * S], [0, 0.040 * S]
  ], 16);
  const axleSpan = 0.22 * S;
  const focusAxle = makeStrutBetween('microscope_focus_axle', [-axleSpan * 0.5, 0, 0], [axleSpan * 0.5, 0, 0], 0.016 * S, matMetal, {
    embed: 0.010 * S, radialSeg: 10, parent: focusPivot
  });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const coarse = makeMesh(`microscope_coarse_knob_${tag}`, coarseGeo, matTrim);
    coarse.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    coarse.position.set(sx * 0.076 * S, 0, 0);
    focusPivot.add(coarse);

    const fine = makeMesh(`microscope_fine_knob_${tag}`, fineGeo, matMetal);
    fine.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fine.position.set(sx * 0.112 * S, 0, 0);
    focusPivot.add(fine);
  }
  coarseGeo.dispose();
  fineGeo.dispose();

  // --- Mechanical Specimen Stage, Clips, Slide & XY Vernier ---
  const stageBracketGeo = makeRoundedBox(0.11 * S, 0.044 * S, 0.24 * S, 0.010 * S, 2, 2.5);
  const stageBracket = makeMesh('microscope_stage_bracket', stageBracketGeo, matDarkMetal);
  stageBracket.position.set(0, L.stageY - 0.020 * S, (L.armBaseZ + 0.06 * S + L.stageZ) * 0.5);
  animGroup.add(stageBracket);
  stageBracketGeo.dispose();

  const stageDeckGeo = makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.014 * S, 2, 2.5);
  const stageDeck = markNamedPart(makeMesh('microscope_stage_deck', stageDeckGeo, matTrim));
  stageDeck.position.set(0, L.stageY, L.stageZ);
  animGroup.add(stageDeck);
  stageDeckGeo.dispose();

  const apertureRing = makeMesh('microscope_stage_aperture_ring', new THREE.TorusGeometry(0.048 * S, 0.008 * S, 8, 20), matMetal);
  apertureRing.rotation.x = Math.PI * 0.5;
  apertureRing.position.set(0, L.stageTopY + 0.003 * S, L.stageZ);
  animGroup.add(apertureRing);

  const subStageCondenserGeo = makeLatheProfile([
    [0, -0.052 * S], [0.044 * S, -0.052 * S], [0.058 * S, -0.022 * S], [0.054 * S, 0.006 * S], [0, 0.006 * S]
  ], 18);
  const subStageCondenser = makeMesh('microscope_abbe_condenser', subStageCondenserGeo, matDarkMetal);
  subStageCondenser.position.set(0, L.stageY - L.stageH * 0.5, L.stageZ);
  animGroup.add(subStageCondenser);
  subStageCondenserGeo.dispose();

  const slideGeo = makeRoundedBox(0.19 * S, 0.009 * S, 0.066 * S, 0.003 * S, 1, 2.5);
  const specimenSlide = markNamedPart(makeMesh('microscope_specimen_slide', slideGeo, matGlass, false));
  specimenSlide.position.set(0, L.stageTopY + 0.007 * S, L.stageZ);
  animGroup.add(specimenSlide);
  slideGeo.dispose();

  const specimenCell = makeMesh('microscope_specimen_sample', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.005 * S, 12), matLamp, false);
  specimenCell.position.set(0, L.stageTopY + 0.013 * S, L.stageZ);
  animGroup.add(specimenCell);

  const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, -0.055 * S], [0.010 * S, -0.055 * S], [0.008 * S, 0.048 * S], [0, 0.062 * S], [-0.008 * S, 0.048 * S]],
    0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`microscope_stage_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matMetal);
    clip.position.set(sx * 0.072 * S, L.stageTopY + 0.014 * S, L.stageZ - 0.042 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const vernierRod = makeStrutBetween(
    'microscope_stage_vernier_rod',
    [-L.stageW * 0.42, L.stageY - 0.004 * S, L.stageZ - 0.06 * S],
    [-L.stageW * 0.46, L.stageY - 0.115 * S, L.stageZ - 0.04 * S],
    0.011 * S, matMetal, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  const vernierKnobGeo = makeLatheProfile([
    [0, -0.042 * S], [0.022 * S, -0.042 * S], [0.024 * S, -0.022 * S], [0.018 * S, -0.016 * S],
    [0.020 * S, 0], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const vernierKnob = makeMesh('microscope_stage_vernier_knob', vernierKnobGeo, matDarkMetal);
  vernierKnob.position.set(-L.stageW * 0.46, L.stageY - 0.115 * S, L.stageZ - 0.04 * S);
  animGroup.add(vernierKnob);
  vernierKnobGeo.dispose();

  // --- Revolving Objective Nosepiece Turret (ring_1_pivot) ---
  const neckBridgeGeo = makeLatheProfile([
    [0, -0.025 * S], [0.056 * S, -0.025 * S], [0.064 * S, 0.025 * S], [0.068 * S, 0.125 * S], [0, 0.125 * S]
  ], 20);
  const neckBridge = makeMesh('microscope_head_neck', neckBridgeGeo, matBody);
  neckBridge.position.set(0, L.turretY + 0.032 * S, L.turretZ);
  animGroup.add(neckBridge);
  neckBridgeGeo.dispose();

  const turretPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.turretY, L.turretZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const nosepieceGeo = makeLatheProfile([
    [0, -0.026 * S], [0.072 * S, -0.026 * S], [0.092 * S, -0.008 * S],
    [0.094 * S, 0.018 * S], [0.076 * S, 0.032 * S], [0, 0.032 * S]
  ], 22);
  turretPivot.add(makeMesh('microscope_nosepiece_disc', nosepieceGeo, matDarkMetal));
  nosepieceGeo.dispose();

  const objLengths = [0.135 * S, 0.105 * S, 0.122 * S, 0.092 * S];
  for (let i = 0; i < L.objectiveCount; i++) {
    const ang = (i / L.objectiveCount) * Math.PI * 2;
    const len = objLengths[i % objLengths.length];
    const objGroup = makeOffsetGroup(turretPivot, `objective_slot_${i + 1}`, {
      pos: [Math.sin(ang) * L.rObjRing, -0.018 * S, Math.cos(ang) * L.rObjRing],
      rot: i === 0 ? [0, 0, 0] : [Math.cos(ang) * 0.22, 0, -Math.sin(ang) * 0.22]
    });

    const barrelGeo = makeLatheProfile([
      [0, -len], [0.012 * S, -len], [0.019 * S, -len * 0.72],
      [0.024 * S, -len * 0.35], [0.025 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    objGroup.add(makeMesh(`microscope_objective_barrel_${i + 1}`, barrelGeo, matMetal));
    barrelGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(0.0255 * S, 0.0045 * S, 6, 16);
    const band = makeMesh(`microscope_objective_band_${i + 1}`, bandGeo, objRingMats[i % objRingMats.length]);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, -len * 0.34, 0);
    objGroup.add(band);
    bandGeo.dispose();

    const tipLens = makeMesh(`microscope_objective_lens_${i + 1}`, new THREE.SphereGeometry(0.010 * S, 10, 8), matGlass, false);
    tipLens.position.set(0, -len + 0.002 * S, 0);
    objGroup.add(tipLens);
  }

  // --- Rotatable Optical Head & Binocular / Monocular Eyepieces ---
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headY, L.headZ], {
    role: 'optical_head_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const headCollarGeo = makeLatheProfile([
    [0, -0.020 * S], [0.072 * S, -0.020 * S], [0.076 * S, 0.014 * S], [0.068 * S, 0.028 * S], [0, 0.028 * S]
  ], 20);
  headPivot.add(makeMesh('microscope_head_collar', headCollarGeo, matMetal));
  headCollarGeo.dispose();

  const headTilt = makeOffsetGroup(headPivot, 'head_ergonomic_offset', { rot: [0.64, 0, 0], pos: [0, 0.024 * S, 0] });

  const eyepieceGeo = makeLatheProfile([
    [0, -0.015 * S], [0.032 * S, -0.015 * S], [0.034 * S, 0.145 * S],
    [0.038 * S, 0.165 * S], [0.038 * S, 0.195 * S], [0.030 * S, 0.205 * S], [0, 0.205 * S]
  ], 18);
  const eyecupGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 18);
  const ocularLensGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.008 * S, 16);

  if (L.hasBinocularHead) {
    const prismBodyGeo = makeRoundedBox(0.24 * S, 0.105 * S, 0.15 * S, 0.028 * S, 3, roleProfile.smoothness);
    const prismBody = markNamedPart(makeMesh('microscope_binocular_prism', prismBodyGeo, matBody));
    prismBody.position.set(0, 0.056 * S, 0.018 * S);
    headTilt.add(prismBody);
    prismBodyGeo.dispose();

    mountSurfaceDecal('microscope_ipd_scale', prismBody, matScaleDecal, [0.13 * S, 0.052 * S], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: headTilt
    });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const tube = makeMesh(`microscope_eyepiece_${tag}`, eyepieceGeo, matDarkMetal);
      tube.position.set(sx * 0.068 * S, 0.092 * S, 0.022 * S);
      headTilt.add(tube);

      const cup = makeMesh(`microscope_eyecup_${tag}`, eyecupGeo, matTrim);
      cup.rotation.x = Math.PI * 0.5;
      cup.position.set(sx * 0.068 * S, 0.295 * S, 0.022 * S);
      headTilt.add(cup);

      const lens = makeMesh(`microscope_ocular_lens_${tag}`, ocularLensGeo, matGlass, false);
      lens.position.set(sx * 0.068 * S, 0.298 * S, 0.022 * S);
      headTilt.add(lens);
    }
  } else {
    const monoHousingGeo = makeLatheProfile([
      [0, -0.010 * S], [0.062 * S, -0.010 * S], [0.058 * S, 0.068 * S], [0.044 * S, 0.095 * S], [0, 0.095 * S]
    ], 18);
    const monoHousing = markNamedPart(makeMesh('microscope_monocular_prism', monoHousingGeo, matBody));
    monoHousing.position.set(0, 0.012 * S, 0);
    headTilt.add(monoHousing);
    monoHousingGeo.dispose();

    const monoTube = makeMesh('microscope_eyepiece_center', eyepieceGeo, matMetal);
    monoTube.position.set(0, 0.085 * S, 0);
    headTilt.add(monoTube);

    const monoCup = makeMesh('microscope_eyecup_center', eyecupGeo, matTrim);
    monoCup.rotation.x = Math.PI * 0.5;
    monoCup.position.set(0, 0.288 * S, 0);
    headTilt.add(monoCup);

    const monoLens = makeMesh('microscope_ocular_lens_center', ocularLensGeo, matGlass, false);
    monoLens.position.set(0, 0.291 * S, 0);
    headTilt.add(monoLens);
  }
  eyepieceGeo.dispose();
  eyecupGeo.dispose();
  ocularLensGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  addSocket('label_anchor', animGroup, [0, L.headY + 0.36 * S, L.headZ + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slide_slot', animGroup, [0, L.stageTopY + 0.008 * S, L.stageZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_microscope_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}