// Asset: laboratory_optical_scope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical-grade stylized laboratory compound optical microscope with revolving turret,
// binocular/monocular head switch, backlit specimen stage, and front OLED telemetry bezel.

export const meta = {
  id: 'laboratory_optical_scope',
  name: 'Laboratory Optical Scope',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'laboratory', 'microscope', 'optical', 'scope', 'clinical', 'edu'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the optical head for floating telemetry labels or scientific callouts',
    slot_1: 'Center of the illuminated specimen stage for glass slides or sample dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'obsidian_lab', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.02,
      step: 0.05
    },
    objectiveCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Binocular Scope',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.86, objectiveCount: 3, hasBinocularHead: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Student Monocular',
      values: { colorway: 'vintage_brass', accentColor: '', armHeight: 0.72, objectiveCount: 3, hasBinocularHead: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Research Quad-Turret Scope',
      values: { colorway: 'obsidian_lab', accentColor: '', armHeight: 1.02, objectiveCount: 4, hasBinocularHead: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Fluorescence Night Scope',
      values: { colorway: 'obsidian_lab', accentColor: '#00E5FF', armHeight: 0.90, objectiveCount: 4, hasBinocularHead: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Brass Monocular Classic',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', armHeight: 0.82, objectiveCount: 4, hasBinocularHead: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'glass_beaker_rack',
    'dna_helix_model',
    'lab_centrifuge_unit',
    'specimen_slide_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'obsidian_lab', 'vintage_brass'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.72, 1.02, 0.86);
  const objectiveCount = clampInt(options.objectiveCount, 3, 4, 3);
  const hasBinocularHead = options.hasBinocularHead !== undefined ? Boolean(options.hasBinocularHead) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, objectiveCount, hasBinocularHead, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#EEF3F8', trim: '#2E3540', metal: '#B8C4D0', rubber: '#22272F', glass: '#8FD3F4', glow: '#00E5FF' },
    obsidian_lab:   { body: '#343B46', trim: '#1F242C', metal: '#C4CFD9', rubber: '#181C22', glass: '#7CE0F8', glow: '#38BDF8' },
    vintage_brass:  { body: '#2B3538', trim: '#3D2E22', metal: '#D4A24C', rubber: '#26201B', glass: '#9CE3F2', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const armH = armHeight * S;
  const footH = 0.032 * S;
  const baseW = 0.56 * S;
  const baseH = 0.145 * S;
  const baseD = 0.70 * S;
  const baseTopY = footH + baseH;
  const optZ = 0.10 * S;
  const stageY = baseTopY + armH * 0.34;
  const stageW = 0.38 * S;
  const stageD = 0.34 * S;
  const stageThick = 0.034 * S;
  const headY = baseTopY + armH * 0.88;
  const turretY = headY - 0.112 * S;
  const focusY = baseTopY + armH * 0.22;
  const focusZ = -0.245 * S;

  const L = strictLayout({
    S, armH, footH, baseW, baseH, baseD, baseTopY, optZ,
    stageY, stageW, stageD, stageThick, headY, turretY, focusY, focusZ,
    rFoot: 0.052 * S,
    rCoarse: 0.072 * S,
    rFine: 0.044 * S,
    rTurret: 0.112 * S,
    rObjOrbit: 0.062 * S,
    objectiveCount,
    hasBinocularHead
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.65
  });
  const matTrim = makeMat('mat_scope_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const ringColors = ['#E04F5F', '#E6B84C', '#2F6FD6', '#3B8C5A'];
  const ringMats = ringColors.map((hex, i) =>
    makeMat(`mat_scope_obj_ring_${i + 1}`, 'cloth_accent', { color: hex, roughness: 0.38, metalness: 0.12 })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
    if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
    if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
    if (matByName.mat_scope_glass) matByName.mat_scope_glass.color.set(p.glass);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scope_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_scope_glow, gHex, 1.55);
    }
    if (matByName.mat_scope_display) {
      setDayEmissive(matByName.mat_scope_display, gHex, 0.28);
      setNightEmissive(matByName.mat_scope_display, gHex, 1.25);
    }
  });

  // 1. Heavy Stabilizer Base, Rubber Feet & Front Telemetry Bezel
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.042 * S, 3, roleProfile.smoothness, 0.92);
  const baseMesh = markNamedPart(makeMesh('scope_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padGeo = makeRoundedBox(L.baseW * 0.90, 0.026 * S, L.baseD * 0.90, 0.012 * S, 2, roleProfile.smoothness);
  const basePad = makeMesh('scope_base_rubber_pad', padGeo, matRubber);
  basePad.position.set(0, L.footH + 0.006 * S, 0);
  animGroup.add(basePad);
  padGeo.dispose();

  const footGeo = makeLatheProfile(
    [[0, 0], [L.rFoot, 0], [L.rFoot * 0.95, L.footH * 0.65], [L.rFoot * 0.78, L.footH], [0, L.footH]],
    14
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scope_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.36), 0, sz * (L.baseD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const consoleBezelGeo = makeRoundedBox(0.30 * S, 0.088 * S, 0.048 * S, 0.012 * S, 2, roleProfile.smoothness);
  const consoleBezel = markNamedPart(makeMesh('scope_telemetry_bezel', consoleBezelGeo, matTrim));
  mountOnBounds(consoleBezel, baseMesh, '+z', 0.012 * S, [0, 0, 0], animGroup);
  consoleBezelGeo.dispose();

  const matDisplay = makeCanvasDecal('mat_scope_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('400X OPTIC', 28, 68, 250);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LED 520nm', 28, 118, 220);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#263445';
      ctx2d.fillRect(320 + i * 26, 42, 18, 76);
    }
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('scope_telemetry_screen', consoleBezel, matDisplay, [0.25 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Power Vent & Switch (back_34 detail)
  const rearVentGeo = makeRecessedPanel(0.26 * S, 0.076 * S, 0.044 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = makeMesh('scope_rear_vent', rearVentGeo, matTrim);
  rearVent.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.014 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const powerSwitchGeo = makeRoundedBox(0.042 * S, 0.048 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  const powerSwitch = makeMesh('scope_power_switch', powerSwitchGeo, ringMats[0]);
  powerSwitch.position.set(0.16 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  const powerSocketGeo = makeLatheProfile(
    [[0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.016 * S, 0.030 * S], [0, 0.030 * S]],
    12
  );
  const powerSocket = makeMesh('scope_power_port', powerSocketGeo, matMetal);
  powerSocket.rotation.x = -Math.PI * 0.5;
  powerSocket.position.set(-0.16 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.008 * S);
  animGroup.add(powerSocket);
  powerSocketGeo.dispose();

  // 2. Sub-Stage LED Illuminator & Condenser
  const lampGeo = makeLatheProfile(
    [
      [0, 0], [0.115 * S, 0], [0.115 * S, 0.028 * S],
      [0.092 * S, 0.048 * S], [0.088 * S, 0.082 * S], [0.076 * S, 0.094 * S], [0, 0.094 * S]
    ],
    18
  );
  const lampMesh = markNamedPart(makeMesh('scope_illuminator_housing', lampGeo, matTrim));
  lampMesh.position.set(0, L.baseTopY - 0.014 * S, L.optZ);
  animGroup.add(lampMesh);
  lampGeo.dispose();

  const lampLensGeo = makeLatheProfile(
    [[0, 0], [0.068 * S, 0], [0.064 * S, 0.014 * S], [0.042 * S, 0.024 * S], [0, 0.028 * S]],
    16
  );
  const lampLens = makeMesh('scope_condenser_lens', lampLensGeo, matGlass, false);
  lampLens.position.set(0, L.baseTopY + 0.074 * S, L.optZ);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(0.056 * S, 0.010 * S, 8, 20);
  const emitterRing = makeMesh('scope_led_emitter_ring', emitterRingGeo, matGlow, false);
  emitterRing.rotation.x = Math.PI * 0.5;
  emitterRing.position.set(0, L.baseTopY + 0.078 * S, L.optZ);
  animGroup.add(emitterRing);
  emitterRingGeo.dispose();

  // 3. Sculpted Curved C-Arm Optical Column & Focus Knobs
  const armPts = [
    [0, L.baseTopY - 0.036 * S, -0.215 * S],
    [0, L.baseTopY + L.armH * 0.18, -0.265 * S],
    [0, L.baseTopY + L.armH * 0.48, -0.260 * S],
    [0, L.baseTopY + L.armH * 0.76, -0.165 * S],
    [0, L.headY - 0.015 * S, L.optZ - 0.030 * S]
  ];
  const armRadii = [0.088 * S, 0.076 * S, 0.068 * S, 0.064 * S, 0.072 * S];
  const armGeo = makeTaperedTube(armPts, armRadii, 20, 12, {
    profile: 'rect', aspect: 0.88, widthHint: [1, 0, 0], capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('scope_optical_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  const spinePts = [
    [0, L.baseTopY + L.armH * 0.10, -0.298 * S],
    [0, L.baseTopY + L.armH * 0.46, -0.308 * S],
    [0, L.baseTopY + L.armH * 0.78, -0.205 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.026 * S, 0.024 * S, 0.020 * S], 14, 8, {
    profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true
  });
  animGroup.add(makeMesh('scope_arm_spine_trim', spineGeo, matMetal));
  spineGeo.dispose();

  const focusAxle = makeStrutBetween(
    'scope_focus_axle',
    [-0.145 * S, L.focusY, L.focusZ],
    [0.145 * S, L.focusY, L.focusZ],
    0.024 * S, matMetal, { embed: 0.012 * S, radialSeg: 12, parent: animGroup }
  );
  markNamedPart(focusAxle);

  const coarseKnobGeo = makeLatheProfile(
    [
      [0, 0], [L.rCoarse * 0.82, 0], [L.rCoarse, 0.010 * S],
      [L.rCoarse, 0.044 * S], [L.rCoarse * 0.86, 0.054 * S], [0, 0.054 * S]
    ],
    18
  );
  const fineKnobGeo = makeLatheProfile(
    [
      [0, 0], [L.rFine, 0], [L.rFine, 0.030 * S],
      [L.rFine * 0.84, 0.038 * S], [0, 0.038 * S]
    ],
    16
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const coarse = makeMesh(`scope_focus_coarse_${tag}`, coarseKnobGeo, matTrim);
    coarse.rotation.z = rotZ;
    coarse.position.set(sx * 0.090 * S, L.focusY, L.focusZ);
    animGroup.add(coarse);

    const fine = makeMesh(`scope_focus_fine_${tag}`, fineKnobGeo, matMetal);
    fine.rotation.z = rotZ;
    fine.position.set(sx * 0.140 * S, L.focusY, L.focusZ);
    animGroup.add(fine);
  }
  coarseKnobGeo.dispose();
  fineKnobGeo.dispose();

  // 4. Mechanical Specimen Stage, Slide & Core Pivot
  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.13 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness));
  const rackBlock = makeMesh('scope_stage_rack', rackGeo, matTrim);
  rackBlock.position.set(0, L.stageY - 0.036 * S, -0.14 * S);
  animGroup.add(rackBlock);
  rackGeo.dispose();

  const stageDeckGeo = makeRoundedBox(L.stageW, L.stageThick, L.stageD, 0.014 * S, 2, roleProfile.smoothness);
  const stageDeck = markNamedPart(makeMesh('scope_specimen_stage', stageDeckGeo, matTrim));
  stageDeck.position.set(0, L.stageY, L.optZ);
  animGroup.add(stageDeck);
  stageDeckGeo.dispose();

  const apertureRingGeo = new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 20);
  const apertureRing = makeMesh('scope_stage_aperture', apertureRingGeo, matMetal);
  apertureRing.rotation.x = Math.PI * 0.5;
  apertureRing.position.set(0, L.stageY + L.stageThick * 0.5 + 0.004 * S, L.optZ);
  animGroup.add(apertureRing);
  apertureRingGeo.dispose();

  const slideGeo = makeRoundedBox(0.22 * S, 0.010 * S, 0.084 * S, 0.002 * S, 1, 2.2);
  const slideMesh = markNamedPart(makeMesh('scope_specimen_slide', slideGeo, matGlass, false));
  slideMesh.position.set(0, L.stageY + L.stageThick * 0.5 + 0.009 * S, L.optZ);
  animGroup.add(slideMesh);
  slideGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stageY + L.stageThick * 0.5 + 0.020 * S, L.optZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
  }));
  const specimenGeo = makeLatheProfile(
    [[0, 0], [0.034 * S, 0], [0.034 * S, 0.008 * S], [0.026 * S, 0.014 * S], [0, 0.015 * S]],
    14
  );
  corePivot.add(makeMesh('scope_specimen_sample', specimenGeo, matGlow, false));
  specimenGeo.dispose();

  const clipGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.11 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`scope_stage_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matMetal);
    clip.position.set(sx * 0.085 * S, L.stageY + L.stageThick * 0.5 + 0.018 * S, L.optZ - 0.032 * S);
    clip.rotation.x = 0.06;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // Asymmetric XY Micrometer Drop-Stem (Right Side -X)
  makeStrutBetween(
    'scope_xy_micrometer_stem',
    [-L.stageW * 0.42, L.stageY - 0.010 * S, L.optZ - 0.06 * S],
    [-L.stageW * 0.42, L.stageY - 0.125 * S, L.optZ - 0.06 * S],
    0.014 * S, matMetal, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
  );
  const microKnobGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.026 * S, 0.028 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]],
    12
  );
  const microKnobTop = makeMesh('scope_xy_knob_upper', microKnobGeo, matTrim);
  microKnobTop.position.set(-L.stageW * 0.42, L.stageY - 0.092 * S, L.optZ - 0.06 * S);
  const microKnobBot = makeMesh('scope_xy_knob_lower', microKnobGeo, matMetal);
  microKnobBot.position.set(-L.stageW * 0.42, L.stageY - 0.132 * S, L.optZ - 0.06 * S);
  animGroup.add(microKnobTop, microKnobBot);
  microKnobGeo.dispose();

  // 5. Revolving Objective Nosepiece Turret (ring_1_pivot)
  const turretPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.turretY, L.optZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turretDiscGeo = makeLatheProfile(
    [
      [0, 0.042 * S], [L.rTurret * 0.72, 0.042 * S], [L.rTurret, 0.022 * S],
      [L.rTurret, -0.018 * S], [L.rTurret * 0.88, -0.032 * S], [0, -0.032 * S]
    ],
    20
  );
  turretPivot.add(makeMesh('scope_nosepiece_disc', turretDiscGeo, matTrim));
  turretDiscGeo.dispose();

  const objLengths = [0.088 * S, 0.108 * S, 0.126 * S, 0.142 * S];
  for (let i = 0; i < L.objectiveCount; i++) {
    const ang = (i / L.objectiveCount) * Math.PI * 2;
    const objLen = objLengths[i % objLengths.length];
    const objHolder = makeGroup(`scope_objective_holder_${i + 1}`);
    objHolder.rotation.y = ang;
    turretPivot.add(objHolder);

    const barrelGeo = makeLatheProfile(
      [
        [0, 0.012 * S], [0.024 * S, 0.012 * S], [0.024 * S, -objLen * 0.72],
        [0.018 * S, -objLen * 0.90], [0.014 * S, -objLen], [0, -objLen]
      ],
      14
    );
    const barrel = makeMesh(`scope_objective_barrel_${i + 1}`, barrelGeo, matMetal);
    barrel.position.set(0, -0.020 * S, L.rObjOrbit);
    barrel.rotation.x = -0.16;
    objHolder.add(barrel);
    barrelGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(0.0245 * S, 0.0055 * S, 8, 16);
    const band = makeMesh(`scope_objective_band_${i + 1}`, bandGeo, ringMats[i % ringMats.length]);
    band.rotation.x = Math.PI * 0.5 - 0.16;
    band.position.set(0, -0.020 * S - objLen * 0.45 * Math.cos(0.16), L.rObjOrbit + objLen * 0.45 * Math.sin(0.16));
    objHolder.add(band);
    bandGeo.dispose();

    const tipLensGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const tipLens = makeMesh(`scope_objective_lens_${i + 1}`, tipLensGeo, matGlass, false);
    tipLens.position.set(0, -0.020 * S - objLen * Math.cos(0.16), L.rObjOrbit + objLen * Math.sin(0.16));
    objHolder.add(tipLens);
    tipLensGeo.dispose();
  }

  // 6. Optical Prism Head, Top Calibration Dial, Side Sensor Pod & Eyepiece(s)
  const headHousingGeo = makeRoundedBox(0.22 * S, 0.145 * S, 0.24 * S, 0.032 * S, 3, roleProfile.smoothness, 0.94);
  const headHousing = markNamedPart(makeMesh('scope_prism_head', headHousingGeo, matBody));
  headHousing.position.set(0, L.headY, L.optZ - 0.01 * S);
  animGroup.add(headHousing);
  headHousingGeo.dispose();

  const headCollarGeo = makeLatheProfile(
    [[0, 0], [0.088 * S, 0], [0.092 * S, 0.028 * S], [0.084 * S, 0.036 * S], [0, 0.036 * S]],
    18
  );
  const headCollar = makeMesh('scope_head_collar', headCollarGeo, matMetal);
  headCollar.position.set(0, L.headY - 0.092 * S, L.optZ);
  animGroup.add(headCollar);
  headCollarGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_scope_top_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4DCE6';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.72), cy + Math.sin(a) * (r * 0.72));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPT-1', cx, cy + 12, 120);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('scope_head_dial', headHousing, matDialDecal, [0.115 * S, 0.115 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric Side Digital Camera Sensor Pod (+X Cheek)
  const sensorPodGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.088 * S, 0.014 * S, 2, roleProfile.smoothness);
  const sensorPod = markNamedPart(makeMesh('scope_camera_pod', sensorPodGeo, matTrim));
  sensorPod.position.set(0.132 * S, L.headY + 0.008 * S, L.optZ - 0.01 * S);
  animGroup.add(sensorPod);
  sensorPodGeo.dispose();

  const sensorLedGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const sensorLed = makeMesh('scope_camera_led', sensorLedGeo, matGlow, false);
  sensorLed.position.set(0.168 * S, L.headY + 0.022 * S, L.optZ + 0.018 * S);
  animGroup.add(sensorLed);
  sensorLedGeo.dispose();

  const eyeTubeLen = L.hasBinocularHead ? 0.20 * S : 0.24 * S;
  const eyeTiltX = L.hasBinocularHead ? 0.62 : 0.56;
  const eyeTubeGeo = makeLatheProfile(
    [
      [0, -0.020 * S], [0.032 * S, -0.020 * S], [0.030 * S, eyeTubeLen * 0.68],
      [0.038 * S, eyeTubeLen * 0.78], [0.038 * S, eyeTubeLen], [0, eyeTubeLen]
    ],
    16
  );
  const eyecupGeo = makeLatheProfile(
    [
      [0, 0], [0.042 * S, 0], [0.046 * S, 0.026 * S],
      [0.040 * S, 0.032 * S], [0, 0.024 * S]
    ],
    16
  );
  const ocularLensGeo = new THREE.SphereGeometry(0.028 * S, 12, 8);

  if (L.hasBinocularHead) {
    const bridgeGeo = makeRoundedBox(0.19 * S, 0.066 * S, 0.082 * S, 0.018 * S, 2, roleProfile.smoothness);
    const bridge = markNamedPart(makeMesh('scope_binocular_bridge', bridgeGeo, matTrim));
    bridge.position.set(0, L.headY + 0.036 * S, L.optZ + 0.095 * S);
    bridge.rotation.x = eyeTiltX;
    animGroup.add(bridge);
    bridgeGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const eyeGroup = makeGroup(`scope_eyepiece_${tag}`);
      eyeGroup.position.set(sx * 0.066 * S, L.headY + 0.040 * S, L.optZ + 0.092 * S);
      eyeGroup.rotation.x = eyeTiltX;
      animGroup.add(eyeGroup);

      eyeGroup.add(makeMesh(`scope_ocular_tube_${tag}`, eyeTubeGeo, matMetal));
      const cup = makeMesh(`scope_eyecup_${tag}`, eyecupGeo, matRubber);
      cup.position.set(0, eyeTubeLen - 0.004 * S, 0);
      eyeGroup.add(cup);

      const lens = makeMesh(`scope_ocular_lens_${tag}`, ocularLensGeo, matGlass, false);
      lens.scale.set(1, 0.45, 1);
      lens.position.set(0, eyeTubeLen + 0.010 * S, 0);
      eyeGroup.add(lens);
    }
  } else {
    const monoGroup = makeGroup('scope_eyepiece_mono');
    monoGroup.position.set(0, L.headY + 0.042 * S, L.optZ + 0.072 * S);
    monoGroup.rotation.x = eyeTiltX;
    animGroup.add(monoGroup);

    monoGroup.add(markNamedPart(makeMesh('scope_ocular_tube_mono', eyeTubeGeo, matMetal)));
    const monoCollarGeo = makeLatheProfile(
      [[0, 0], [0.042 * S, 0], [0.042 * S, 0.042 * S], [0, 0.042 * S]],
      16
    );
    const monoCollar = makeMesh('scope_ocular_collar_mono', monoCollarGeo, matTrim);
    monoCollar.position.set(0, eyeTubeLen * 0.36, 0);
    monoGroup.add(monoCollar);
    monoCollarGeo.dispose();

    const cup = makeMesh('scope_eyecup_mono', eyecupGeo, matRubber);
    cup.position.set(0, eyeTubeLen - 0.004 * S, 0);
    monoGroup.add(cup);

    const lens = makeMesh('scope_ocular_lens_mono', ocularLensGeo, matGlass, false);
    lens.scale.set(1, 0.45, 1);
    lens.position.set(0, eyeTubeLen + 0.010 * S, 0);
    monoGroup.add(lens);
  }
  eyeTubeGeo.dispose();
  eyecupGeo.dispose();
  ocularLensGeo.dispose();

  // 7. Sockets & Analytical Colliders
  const labelY = L.headY + 0.042 * S + eyeTubeLen * Math.cos(eyeTiltX) + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, labelY, L.optZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.stageY + L.stageThick * 0.5 + 0.016 * S, L.optZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_scope_main',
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