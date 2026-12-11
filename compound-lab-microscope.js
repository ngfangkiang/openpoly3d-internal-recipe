// Asset: compound_lab_microscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Persona: clinical_lab_pro
// Features: Sculpted C-arm, revolving objective turret, coaxial focus, mechanical stage, telemetry console

export const meta = {
  id: 'compound_lab_microscope',
  name: 'Compound Lab Microscope',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'clinical_lab_instrument', 'rotary_turret', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'microscope', 'biology', 'medical', 'education', 'clinical', 'optics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating anchor above eyepiece head for telemetry or UI callout labels',
    slot_1: 'Center of the mechanical stage for mounting custom glass specimen slides or petri dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'university_teal', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    eyepieceMode: {
      type: 'select',
      group: 'structure',
      default: 'binocular',
      options: ['binocular', 'monocular', 'trinocular']
    },
    objectiveCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Binocular Lab',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 1.0, eyepieceMode: 'binocular', objectiveCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Student Monocular',
      values: { colorway: 'university_teal', accentColor: '', armHeight: 0.85, eyepieceMode: 'monocular', objectiveCount: 3, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Research Trinocular Pro',
      values: { colorway: 'obsidian_pro', accentColor: '', armHeight: 1.20, eyepieceMode: 'trinocular', objectiveCount: 5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Fluorescence Darkroom',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', armHeight: 1.05, eyepieceMode: 'binocular', objectiveCount: 4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'University Camera Rig',
      values: { colorway: 'university_teal', accentColor: '#FF9E2C', armHeight: 1.10, eyepieceMode: 'trinocular', objectiveCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_centrifuge_unit',
    'glass_beaker_rack',
    'dna_double_helix_model',
    'digital_analytical_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'university_teal', 'obsidian_pro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.85, 1.20, 1.0);
  const eyepieceMode = pick(options.eyepieceMode, ['binocular', 'monocular', 'trinocular'], 'binocular');
  const objectiveCount = clampInt(options.objectiveCount, 3, 5, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, eyepieceMode, objectiveCount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_white:  { body: '#EBF0F5', trim: '#252B33', stage: '#2E3540', metal: '#B8C4D0', brass: '#3B82F6', glow: '#00E5FF' },
    university_teal: { body: '#DCEAE7', trim: '#1F3036', stage: '#27383E', metal: '#B5C2CC', brass: '#D4A24C', glow: '#38BDF8' },
    obsidian_pro:    { body: '#343C47', trim: '#1B2028', stage: '#232932', metal: '#C2CDD8', brass: '#E09F3E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.028 * S;
  const baseW = 0.54 * S;
  const baseH = 0.145 * S;
  const baseD = 0.68 * S;
  const baseTopY = footH + baseH;
  const opticalZ = 0.11 * S;
  const armSpanH = 0.66 * armHeight * S;
  const headBaseY = baseTopY + armSpanH;
  const stageY = baseTopY + armSpanH * 0.42;
  const turretY = headBaseY - 0.048 * S;
  const focusY = baseTopY + armSpanH * 0.27;
  const focusZ = -0.215 * S;
  const rCoarse = 0.062 * S;
  const rFine = 0.036 * S;
  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, opticalZ,
    armSpanH, headBaseY, stageY, turretY, focusY, focusZ, rCoarse, rFine
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matStage = makeMat('mat_scope_stage', 'secondary_trim', {
    color: pal.stage, roughness: 0.64, metalness: 0.18, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_scope_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_scope_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_scope_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matLed, { pulseHz: 0.55, pulseAmpRange: [0.88, 1.12] });

  const matTelemetry = makeCanvasDecal('mat_scope_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('400X  OPTICAL', 28, 66, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LED 85%   0.65 NA', 28, 114, w - 56);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? glowHex : '#253345';
      ctx2d.fillRect(w - 148 + i * 16, 124, 10, 18);
    }
  }, {
    width: 512, height: 160, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  const matVernierDial = makeCanvasDecal('mat_scope_vernier', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#1D242D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r0 = i % 4 === 0 ? r * 0.56 : r * 0.70;
      ctx2d.strokeStyle = i % 4 === 0 ? glowHex : '#B8C4D0';
      ctx2d.lineWidth = i % 4 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.trim);
    if (matByName.mat_scope_stage) matByName.mat_scope_stage.color.set(p.stage);
    if (matByName.mat_scope_steel) matByName.mat_scope_steel.color.set(p.metal);
    if (matByName.mat_scope_accent) matByName.mat_scope_accent.color.set(p.brass);
    if (matByName.mat_scope_led) {
      matByName.mat_scope_led.color.set(gHex);
      setDayEmissive(matByName.mat_scope_led, gHex, 0.32);
      setNightEmissive(matByName.mat_scope_led, gHex, 1.55);
    }
    if (matByName.mat_scope_telemetry) {
      setDayEmissive(matByName.mat_scope_telemetry, gHex, 0.25);
      setNightEmissive(matByName.mat_scope_telemetry, gHex, 1.35);
    }
  });

  // 1. Base Plinth, Rubber Feet, Front Telemetry Console & Rear Power Bay
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.040 * S, { segments: 3, smoothness: roleProfile.smoothness, taper: 0.94 });
  const baseMesh = markNamedPart(makeMesh('microscope_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, L.footH * 0.65], [0.040 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.36), 0, sz * (L.baseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const deckGeo = makeRoundedBox(L.baseW * 0.78, 0.018 * S, L.baseD * 0.78, 0.008 * S, 2, 2.5);
  const deckMesh = makeMesh('base_deck_inlay', deckGeo, matStage);
  deckMesh.position.set(0, L.baseTopY + 0.005 * S, 0.01 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const consoleHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.088 * S, 0.044 * S, 0.012 * S, 2, 2.6));
  const consoleHousing = markNamedPart(makeMesh('base_telemetry_console', consoleHousingGeo, matRubber));
  mountOnBounds(consoleHousing, baseMesh, '+z', 0.012 * S, [0, -0.004 * S, 0], animGroup);
  consoleHousingGeo.dispose();

  mountSurfaceDecal('base_telemetry_screen', consoleHousing, matTelemetry, [0.25 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBayGeo = makeRecessedPanel(0.28 * S, 0.082 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S);
  const rearBay = markNamedPart(makeMesh('base_rear_power_bay', rearBayGeo, matRubber));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 + 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const powerSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const powerSwitch = makeMesh('base_power_switch', powerSwitchGeo, matLed, false);
  powerSwitch.position.set(0.065 * S, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  const acPortGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.8);
  const acPort = makeMesh('base_ac_inlet', acPortGeo, matSteel);
  acPort.position.set(-0.055 * S, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(acPort);
  acPortGeo.dispose();

  // 2. Substage Illuminator & Glowing Optical Core
  const lampCollarGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.084 * S, 0.028 * S], [0.072 * S, 0.056 * S], [0.062 * S, 0.066 * S], [0, 0.066 * S]
  ], 20);
  const lampCollar = markNamedPart(makeMesh('illuminator_housing', lampCollarGeo, matRubber));
  lampCollar.position.set(0, L.baseTopY - 0.006 * S, L.opticalZ);
  animGroup.add(lampCollar);
  lampCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + 0.062 * S, L.opticalZ], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ledCoreGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.050 * S, 0.012 * S], [0.036 * S, 0.022 * S], [0, 0.026 * S]], 18);
  const ledCore = makeMesh('illuminator_led_lens', ledCoreGeo, matLed, false);
  corePivot.add(ledCore);
  ledCoreGeo.dispose();

  // 3. Sculpted C-Arm Spine, Gusset Collar, Rear Spine Rib & Coaxial Focus Knobs
  const armBaseY = L.baseTopY - 0.024 * S;
  const armPts = [
    [0, armBaseY, -0.175 * S],
    [0, armBaseY + L.armSpanH * 0.18, -0.215 * S],
    [0, armBaseY + L.armSpanH * 0.44, -0.248 * S],
    [0, armBaseY + L.armSpanH * 0.70, -0.218 * S],
    [0, armBaseY + L.armSpanH * 0.89, -0.125 * S],
    [0, L.headBaseY, 0.025 * S],
    [0, L.headBaseY + 0.012 * S, L.opticalZ]
  ];
  const armRadii = [0.092 * S, 0.080 * S, 0.070 * S, 0.066 * S, 0.066 * S, 0.070 * S, 0.068 * S];
  const armGeo = makeTaperedTube(armPts, armRadii, 28, 14, {
    profile: 'rect', aspect: 0.82, squareness: 0.44, widthHint: [1, 0, 0], capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('microscope_c_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.072 * S, 0.21 * S, 0.020 * S, 2, 2.5));
  const armCollar = makeMesh('arm_base_collar', armCollarGeo, matStage);
  armCollar.position.set(0, L.baseTopY + 0.032 * S, -0.185 * S);
  animGroup.add(armCollar);
  armCollarGeo.dispose();

  const spineRibPts = [
    [0, armBaseY + L.armSpanH * 0.15, -0.275 * S],
    [0, armBaseY + L.armSpanH * 0.44, -0.312 * S],
    [0, armBaseY + L.armSpanH * 0.72, -0.278 * S]
  ];
  const spineRibGeo = makeTaperedTube(spineRibPts, [0.026 * S, 0.030 * S, 0.024 * S], 14, 10, {
    profile: 'rect', aspect: 0.65, widthHint: [1, 0, 0], capEnds: true
  });
  const spineRib = makeMesh('arm_rear_carry_rib', spineRibGeo, matRubber);
  animGroup.add(spineRib);
  spineRibGeo.dispose();

  makeStrutBetween('focus_axle_shaft', [-0.175 * S, L.focusY, L.focusZ], [0.175 * S, L.focusY, L.focusZ], 0.024 * S, matSteel, {
    embed: 0.010 * S, radialSeg: 12, parent: animGroup
  });

  const coarseGeo = makeLatheProfile([
    [0, 0], [L.rCoarse * 0.86, 0], [L.rCoarse, 0.008 * S], [L.rCoarse, 0.038 * S],
    [L.rCoarse * 0.92, 0.046 * S], [0, 0.046 * S]
  ], 20);
  const fineGeo = makeLatheProfile([
    [0, 0], [L.rFine * 0.92, 0], [L.rFine, 0.006 * S], [L.rFine, 0.034 * S],
    [L.rFine * 0.88, 0.040 * S], [0, 0.040 * S]
  ], 18);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const coarseKnob = markNamedPart(makeMesh(`focus_coarse_${tag}`, coarseGeo, matRubber));
    coarseKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    coarseKnob.position.set(sx * 0.095 * S, L.focusY, L.focusZ);
    animGroup.add(coarseKnob);

    const fineKnob = markNamedPart(makeMesh(`focus_fine_${tag}`, fineGeo, matSteel));
    fineKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fineKnob.position.set(sx * 0.138 * S, L.focusY, L.focusZ);
    animGroup.add(fineKnob);

    mountSurfaceDecal(`focus_vernier_dial_${tag}`, fineKnob, matVernierDial, [L.rFine * 1.62, L.rFine * 1.62], {
      face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }
  coarseGeo.dispose();
  fineGeo.dispose();

  // 4. Mechanical Stage, Specimen Slide, Stage Clips, XY Translator & Substage Condenser
  const stageBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.28 * S, 0.012 * S, 2, 2.5));
  const stageBracket = makeMesh('stage_carrier_bracket', stageBracketGeo, matSteel);
  stageBracket.position.set(0, L.stageY - 0.024 * S, -0.095 * S);
  animGroup.add(stageBracket);
  stageBracketGeo.dispose();

  const stageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.028 * S, 0.30 * S, 0.010 * S, 2, 2.6));
  const stageMesh = markNamedPart(makeMesh('microscope_stage', stageGeo, matStage));
  stageMesh.position.set(0, L.stageY, L.opticalZ);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  const apertureGeo = new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 20);
  const apertureRing = makeMesh('stage_aperture_ring', apertureGeo, matSteel);
  apertureRing.rotation.x = Math.PI * 0.5;
  apertureRing.position.set(0, L.stageY + 0.015 * S, L.opticalZ);
  animGroup.add(apertureRing);
  apertureGeo.dispose();

  const slideGeo = makeRoundedBox(0.165 * S, 0.008 * S, 0.064 * S, 0.002 * S, 1, 2.4);
  const slideMesh = markNamedPart(makeMesh('specimen_glass_slide', slideGeo, matGlass, false));
  slideMesh.position.set(0, L.stageY + 0.018 * S, L.opticalZ);
  animGroup.add(slideMesh);
  slideGeo.dispose();

  const sampleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.006 * S], [0, 0.008 * S]], 14);
  const sampleMesh = makeMesh('specimen_stained_sample', sampleGeo, matLed, false);
  sampleMesh.position.set(0, L.stageY + 0.021 * S, L.opticalZ);
  animGroup.add(sampleMesh);
  sampleGeo.dispose();

  for (const sx of [-1, 1]) {
    const clipPts = [
      [sx * 0.088 * S, L.stageY + 0.012 * S, L.opticalZ - 0.115 * S],
      [sx * 0.075 * S, L.stageY + 0.036 * S, L.opticalZ - 0.068 * S],
      [sx * 0.056 * S, L.stageY + 0.025 * S, L.opticalZ - 0.015 * S],
      [sx * 0.056 * S, L.stageY + 0.024 * S, L.opticalZ + 0.016 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 8, {
      profile: 'strap', aspect: 0.30, widthHint: [1, 0, 0], capEnds: true
    });
    const clipMesh = makeMesh(`stage_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matSteel);
    animGroup.add(clipMesh);
    clipGeo.dispose();
  }

  // Asymmetric coaxial XY stage translator controls on right side (-X)
  makeStrutBetween('stage_xy_drop_rod', [-0.155 * S, L.stageY, L.opticalZ - 0.055 * S], [-0.185 * S, L.stageY - 0.125 * S, L.opticalZ - 0.055 * S], 0.011 * S, matSteel, {
    embed: 0.010 * S, radialSeg: 10, parent: animGroup
  });
  const xyKnobTopGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.028 * S], [0, 0.028 * S]], 14);
  const xyKnobTop = makeMesh('stage_xy_knob_x', xyKnobTopGeo, matRubber);
  xyKnobTop.position.set(-0.174 * S, L.stageY - 0.082 * S, L.opticalZ - 0.055 * S);
  animGroup.add(xyKnobTop);
  xyKnobTopGeo.dispose();

  const xyKnobBotGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.026 * S], [0, 0.026 * S]], 14);
  const xyKnobBot = makeMesh('stage_xy_knob_y', xyKnobBotGeo, matAccent);
  xyKnobBot.position.set(-0.184 * S, L.stageY - 0.122 * S, L.opticalZ - 0.055 * S);
  animGroup.add(xyKnobBot);
  xyKnobBotGeo.dispose();

  // Abbe substage condenser
  const condGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.056 * S, 0.024 * S], [0.064 * S, 0.058 * S], [0.058 * S, 0.072 * S], [0, 0.072 * S]
  ], 18);
  const condMesh = markNamedPart(makeMesh('substage_condenser', condGeo, matRubber));
  condMesh.position.set(0, L.stageY - 0.078 * S, L.opticalZ);
  animGroup.add(condMesh);
  condGeo.dispose();

  makeStrutBetween('condenser_iris_lever', [0.045 * S, L.stageY - 0.045 * S, L.opticalZ], [0.105 * S, L.stageY - 0.045 * S, L.opticalZ + 0.025 * S], 0.007 * S, matSteel, {
    embed: 0.008 * S, radialSeg: 8, parent: animGroup
  });

  // 5. Revolving Objective Nosepiece Turret (ring_1_pivot) & 3..5 Objective Lenses
  const turretPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.turretY, L.opticalZ], {
    role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turretDiscGeo = makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.098 * S, 0.018 * S], [0.088 * S, 0.040 * S], [0.068 * S, 0.060 * S], [0, 0.060 * S]
  ], 22);
  const turretDisc = markNamedPart(makeMesh('objective_turret_disc', turretDiscGeo, matSteel));
  turretDisc.position.set(0, -0.012 * S, 0);
  turretPivot.add(turretDisc);
  turretDiscGeo.dispose();

  const turretGripGeo = new THREE.TorusGeometry(0.098 * S, 0.010 * S, 8, 24);
  const turretGrip = makeMesh('objective_turret_grip', turretGripGeo, matRubber);
  turretGrip.rotation.x = Math.PI * 0.5;
  turretGrip.position.set(0, 0.008 * S, 0);
  turretPivot.add(turretGrip);
  turretGripGeo.dispose();

  const objLengths = [0.108 * S, 0.132 * S, 0.156 * S, 0.176 * S, 0.144 * S];
  const objBaseR = 0.022 * S;
  for (let i = 0; i < objectiveCount; i++) {
    const ang = (i / objectiveCount) * Math.PI * 2;
    const objLen = objLengths[i % objLengths.length];
    const objMount = new THREE.Group();
    objMount.name = `objective_mount_${i + 1}`;
    objMount.position.set(Math.sin(ang) * 0.056 * S, -0.006 * S, Math.cos(ang) * 0.056 * S);
    objMount.rotation.y = ang;
    objMount.rotation.x = -0.26;
    turretPivot.add(objMount);

    const barrelGeo = makeLatheProfile([
      [0, -objLen], [objBaseR * 0.62, -objLen], [objBaseR * 0.85, -objLen * 0.72],
      [objBaseR, -objLen * 0.25], [objBaseR * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const barrelMesh = makeMesh(`objective_barrel_${i + 1}`, barrelGeo, matSteel);
    objMount.add(barrelMesh);
    barrelGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(objBaseR * 0.98, 0.005 * S, 8, 16);
    const bandMesh = makeMesh(`objective_band_${i + 1}`, bandGeo, i === 2 ? matLed : matAccent, false);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(0, -objLen * 0.36, 0);
    objMount.add(bandMesh);
    bandGeo.dispose();

    const tipGeo = makeLatheProfile([[0, -0.012 * S], [objBaseR * 0.56, -0.012 * S], [objBaseR * 0.62, 0], [0, 0]], 12);
    const tipMesh = makeMesh(`objective_tip_${i + 1}`, tipGeo, matRubber);
    tipMesh.position.set(0, -objLen + 0.004 * S, 0);
    objMount.add(tipMesh);
    tipGeo.dispose();
  }

  // 6. Seidentopf Prism Head & Eyepiece Assembly (monocular | binocular | trinocular)
  const headCollarGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.076 * S, 0.022 * S], [0.068 * S, 0.044 * S], [0, 0.044 * S]
  ], 18);
  const headCollar = makeMesh('head_rotary_collar', headCollarGeo, matSteel);
  headCollar.position.set(0, L.headBaseY + 0.010 * S, L.opticalZ);
  animGroup.add(headCollar);
  headCollarGeo.dispose();

  const headY = L.headBaseY + 0.095 * S;
  const headZ = L.opticalZ - 0.012 * S;
  const headBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.125 * S, 0.215 * S, 0.036 * S, 3, roleProfile.smoothness));
  const headMesh = markNamedPart(makeMesh('prism_head_housing', headBoxGeo, matBody));
  headMesh.position.set(0, headY, headZ);
  headMesh.rotation.x = 0.26;
  animGroup.add(headMesh);
  headBoxGeo.dispose();

  const buildOcularAssembly = (namePrefix, xOffset) => {
    const ocularGroup = new THREE.Group();
    ocularGroup.name = `${namePrefix}_group`;
    ocularGroup.position.set(xOffset, headY + 0.048 * S, headZ + 0.072 * S);
    ocularGroup.rotation.x = 0.68;
    animGroup.add(ocularGroup);

    const tubeGeo = makeLatheProfile([
      [0, -0.025 * S], [0.034 * S, -0.025 * S], [0.034 * S, 0.095 * S],
      [0.038 * S, 0.115 * S], [0.032 * S, 0.155 * S], [0, 0.155 * S]
    ], 16);
    const tubeMesh = markNamedPart(makeMesh(`${namePrefix}_tube`, tubeGeo, matSteel));
    ocularGroup.add(tubeMesh);
    tubeGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0.140 * S], [0.036 * S, 0.140 * S], [0.044 * S, 0.168 * S],
      [0.046 * S, 0.195 * S], [0.034 * S, 0.198 * S], [0.030 * S, 0.172 * S], [0, 0.172 * S]
    ], 18);
    const cupMesh = makeMesh(`${namePrefix}_eyecup`, cupGeo, matRubber);
    ocularGroup.add(cupMesh);
    cupGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.008 * S], [0, 0.012 * S]], 14);
    const lensMesh = makeMesh(`${namePrefix}_lens`, lensGeo, matGlass, false);
    lensMesh.position.set(0, 0.174 * S, 0);
    ocularGroup.add(lensMesh);
    lensGeo.dispose();
  };

  if (eyepieceMode === 'monocular') {
    buildOcularAssembly('eyepiece_center', 0);
  } else {
    const bridgeGeo = makeRoundedBox(0.18 * S, 0.056 * S, 0.075 * S, 0.018 * S, 2, 2.5);
    const bridgeMesh = makeMesh('binocular_ipd_bridge', bridgeGeo, matStage);
    bridgeMesh.position.set(0, headY + 0.044 * S, headZ + 0.072 * S);
    bridgeMesh.rotation.x = 0.68;
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    buildOcularAssembly('eyepiece_l', 0.068 * S);
    buildOcularAssembly('eyepiece_r', -0.068 * S);
  }

  let topAnchorY = headY + 0.25 * S;
  if (eyepieceMode === 'trinocular') {
    const photoTubeGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.036 * S, 0.095 * S], [0.042 * S, 0.115 * S], [0, 0.115 * S]
    ], 16);
    const photoTube = markNamedPart(makeMesh('trinocular_phototube', photoTubeGeo, matSteel));
    photoTube.position.set(0, headY + 0.048 * S, headZ - 0.028 * S);
    animGroup.add(photoTube);
    photoTubeGeo.dispose();

    const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.115 * S, 0.018 * S, 2, 2.6));
    const camBody = markNamedPart(makeMesh('trinocular_camera_body', camBodyGeo, matRubber));
    camBody.position.set(0, headY + 0.195 * S, headZ - 0.028 * S);
    animGroup.add(camBody);
    camBodyGeo.dispose();

    const camLedGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const camLed = makeMesh('trinocular_status_led', camLedGeo, matLed, false);
    camLed.position.set(0.032 * S, headY + 0.205 * S, headZ + 0.030 * S);
    animGroup.add(camLed);
    camLedGeo.dispose();

    topAnchorY = headY + 0.30 * S;
  }

  // 7. Sockets & Colliders
  addSocket('label_anchor', animGroup, [0, topAnchorY + 0.10 * S, L.opticalZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.stageY + 0.024 * S, L.opticalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_microscope_main',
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