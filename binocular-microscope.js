// Asset: binocular_microscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'binocular_microscope',
  name: 'Binocular Laboratory Microscope',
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
  affordances: ['web3d_showcase', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'microscope', 'lab', 'optics', 'education', 'clinical', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above binocular eyepieces for floating magnification or lab telemetry label',
    stage_specimen: 'Center of the mechanical stage for placing glass slides or specimen dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cobalt_lab', 'vintage_brass']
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
      max: 1.18,
      step: 0.05
    },
    objectiveCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSpecimenSlide: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Binocular Lab',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 1.0, objectiveCount: 4, hasSpecimenSlide: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Student Scope',
      values: { colorway: 'cobalt_lab', accentColor: '', armHeight: 0.85, objectiveCount: 3, hasSpecimenSlide: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Research',
      values: { colorway: 'vintage_brass', accentColor: '', armHeight: 1.15, objectiveCount: 5, hasSpecimenSlide: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Fluorescence Darkroom',
      values: { colorway: 'cobalt_lab', accentColor: '#00E5FF', armHeight: 1.05, objectiveCount: 4, hasSpecimenSlide: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Trio Optics',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', armHeight: 0.95, objectiveCount: 3, hasSpecimenSlide: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'glass_beaker_rack',
    'dna_double_helix_stand',
    'laboratory_centrifuge',
    'petri_dish_specimen_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cobalt_lab', 'vintage_brass'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.85, 1.18, 1.0);
  const objectiveCount = clampInt(options.objectiveCount, 3, 5, 4);
  const hasSpecimenSlide = options.hasSpecimenSlide !== undefined ? Boolean(options.hasSpecimenSlide) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, objectiveCount, hasSpecimenSlide, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#EEF3F7', trim: '#2E343E', rubber: '#1F232A', metal: '#C4CFD9', accentMetal: '#2F6FD6', glow: '#00E5FF', specimen: '#3FB950' },
    cobalt_lab:     { body: '#D9E5F2', trim: '#253142', rubber: '#1C222B', metal: '#B8C4D0', accentMetal: '#2F6FD6', glow: '#00E5FF', specimen: '#FF3B6B' },
    vintage_brass:  { body: '#2C3038', trim: '#221E1B', rubber: '#1A1816', metal: '#D4A24C', accentMetal: '#B88432', glow: '#FF9E2C', specimen: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const H = armHeight;
  const footH = 0.036 * S;
  const baseW = 0.48 * S;
  const baseH = 0.135 * S;
  const baseD = 0.70 * S;
  const baseTopY = footH + baseH;
  const armZ = -0.20 * S;
  const armW = 0.19 * S;
  const armD = 0.17 * S;
  const armTopY = baseTopY + 0.65 * H * S;
  const opticZ = 0.10 * S;
  const stageW = 0.36 * S;
  const stageH = 0.036 * S;
  const stageD = 0.34 * S;
  const stageY = baseTopY + 0.27 * H * S;
  const condenserY = stageY - 0.072 * S;
  const nosepieceY = armTopY - 0.105 * S;
  const headY = armTopY + 0.055 * S;
  const focusY = baseTopY + 0.20 * H * S;
  const focusZ = armZ + 0.025 * S;
  const rFocusCoarse = 0.068 * S;
  const rFocusFine = 0.042 * S;
  const rNoseTurret = 0.108 * S;
  const rIlluminator = 0.072 * S;
  const rEyeTube = 0.038 * S;

  const L = strictLayout({
    S, H, footH, baseW, baseH, baseD, baseTopY,
    armZ, armW, armD, armTopY, opticZ,
    stageW, stageH, stageD, stageY, condenserY,
    nosepieceY, headY, focusY, focusZ,
    rFocusCoarse, rFocusFine, rNoseTurret, rIlluminator, rEyeTube
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matTrim = makeMat('mat_scope_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccentMetal = makeMat('mat_scope_accent_metal', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: '#9EE0FA', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.54, depthWrite: false
  });
  const matLamp = makeMat('mat_scope_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSpecimen = makeMat('mat_scope_specimen', 'emissive_core', {
    color: pal.specimen, roughness: 0.18, metalness: 0.04,
    emissive: pal.specimen, emissiveIntensity: nightMode ? 1.20 : 0.16,
    dayEmissive: pal.specimen, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.specimen, nightEmissiveIntensity: 1.20
  });
  const matSwitchRed = makeMat('mat_scope_switch', 'cloth_accent', {
    color: '#D93B3B', roughness: 0.42, metalness: 0.05
  });

  const OBJ_BAND_HEXES = ['#D93B3B', '#E8B830', '#2F6FD6', '#3FB950', '#EEF3F7'];
  const objBandMats = OBJ_BAND_HEXES.map((hex, i) =>
    makeMat(`mat_scope_obj_band_${i + 1}`, 'cloth_accent', { color: hex, roughness: 0.38, metalness: 0.12 })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
    if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
    if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
    if (matByName.mat_scope_accent_metal) matByName.mat_scope_accent_metal.color.set(p.accentMetal);
    if (matByName.mat_scope_lamp) {
      matByName.mat_scope_lamp.color.set(g);
      setDayEmissive(matByName.mat_scope_lamp, g, 0.30);
      setNightEmissive(matByName.mat_scope_lamp, g, 1.55);
    }
    if (matByName.mat_scope_specimen) {
      matByName.mat_scope_specimen.color.set(p.specimen);
      setDayEmissive(matByName.mat_scope_specimen, p.specimen, 0.16);
      setNightEmissive(matByName.mat_scope_specimen, p.specimen, 1.20);
    }
  });

  // 1. Heavy Laboratory Optical Base + 4 Rubber Leveling Feet
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, {
    segments: 3, smoothness: roleProfile.smoothness, taper: 0.90, taperAnchor: 'bottom'
  });
  const baseMesh = markNamedPart(makeMesh('microscope_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const basePlinthTrimGeo = makeRoundedBox(L.baseW * 1.03, 0.028 * S, L.baseD * 1.02, 0.014 * S, 2, 2.5);
  const basePlinthTrim = makeMesh('microscope_base_rim', basePlinthTrimGeo, matTrim);
  basePlinthTrim.position.set(0, L.footH + 0.016 * S, 0);
  animGroup.add(basePlinthTrim);
  basePlinthTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.010 * S], [0.042 * S, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`microscope_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.38), 0, sz * (L.baseD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front Illumination Telemetry Bezel + Canvas Decal + Dimmer Dial
  const consoleBezel = markNamedPart(makeMesh(
    'microscope_front_console',
    makeRoundedBox(0.24 * S, 0.082 * S, 0.036 * S, 0.012 * S, 2, 2.6),
    matTrim
  ));
  mountOnBounds(consoleBezel, baseMesh, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);

  const matTelemetry = makeCanvasDecal('mat_scope_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F151F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F4FA';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('LED 5600K · 1000X', 28, 62, w - 56);
    ctx2d.fillStyle = '#7E96AD';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('KOHLER ILLUM', 28, 102, 220);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? glowHex : '#283645';
      ctx2d.fillRect(268 + i * 26, 78, 18, 44);
    }
  }, {
    width: 512, height: 160, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('microscope_telemetry_screen', consoleBezel, matTelemetry, [0.205 * S, 0.060 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dimmerGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const dimmerKnob = makeMesh('microscope_dimmer_knob', dimmerGeo, matRubber);
  dimmerKnob.rotation.z = -Math.PI * 0.5;
  dimmerKnob.position.set(L.baseW * 0.48, L.footH + L.baseH * 0.52, L.baseD * 0.22);
  animGroup.add(dimmerKnob);
  dimmerGeo.dispose();

  // Rear Power Panel + Rocker Switch (Back 3/4 Polish)
  const rearPanel = makeMesh(
    'microscope_rear_power_bay',
    makeRecessedPanel(0.22 * S, 0.088 * S, 0.034 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
    matTrim
  );
  rearPanel.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(rearPanel);

  const powerSwitch = makeMesh('microscope_power_switch', makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSwitchRed);
  powerSwitch.position.set(-0.048 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006 * S);
  const iecSocket = makeMesh('microscope_power_socket', makeRoundedBox(0.058 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.5), matRubber);
  iecSocket.position.set(0.042 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(powerSwitch, iecSocket);

  // 2. Bottom Köhler LED Illuminator + Core Pivot
  const illumHousingGeo = makeLatheProfile([
    [0, 0], [L.rIlluminator * 1.18, 0], [L.rIlluminator * 1.12, 0.024 * S],
    [L.rIlluminator * 0.96, 0.046 * S], [L.rIlluminator * 0.78, 0.046 * S], [0, 0.036 * S]
  ], 18);
  const illumHousing = markNamedPart(makeMesh('microscope_illuminator_housing', illumHousingGeo, matTrim));
  illumHousing.position.set(0, L.baseTopY - 0.008 * S, L.opticZ);
  animGroup.add(illumHousing);
  illumHousingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseTopY + 0.040 * S, L.opticZ], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.8 }
  }));
  const lampCoreGeo = makeLatheProfile([
    [0, 0], [L.rIlluminator * 0.72, 0], [L.rIlluminator * 0.68, 0.012 * S], [0, 0.016 * S]
  ], 16);
  corePivot.add(makeMesh('microscope_illuminator_led', lampCoreGeo, matLamp, false));
  lampCoreGeo.dispose();

  const collectorLensGeo = makeLatheProfile([
    [0, 0], [L.rIlluminator * 0.80, 0], [L.rIlluminator * 0.74, 0.012 * S], [0, 0.020 * S]
  ], 16);
  const collectorLens = makeMesh('microscope_collector_lens', collectorLensGeo, matGlass, false);
  collectorLens.position.set(0, L.baseTopY + 0.042 * S, L.opticZ);
  animGroup.add(collectorLens);
  collectorLensGeo.dispose();

  // 3. Sculpted Curved C-Arm Optical Column + Rear Cooling Louvers
  const armPath = [
    [0, L.baseTopY - 0.02 * S, L.armZ - 0.02 * S],
    [0, L.baseTopY + 0.16 * H * S, L.armZ - 0.05 * S],
    [0, L.baseTopY + 0.42 * H * S, L.armZ - 0.03 * S],
    [0, L.armTopY - 0.06 * S, L.armZ + 0.06 * S],
    [0, L.armTopY + 0.01 * S, L.opticZ - 0.04 * S]
  ];
  const armGeo = makeTaperedTube(
    armPath,
    [0.105 * S, 0.094 * S, 0.088 * S, 0.084 * S, 0.078 * S],
    18, 12,
    { profile: 'rect', aspect: 0.92, squareness: 0.78, capEnds: true, widthHint: [1, 0, 0] }
  );
  const armMesh = markNamedPart(makeMesh('microscope_c_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  const armBaseCollar = makeMesh(
    'microscope_arm_base_collar',
    makeRoundedBox(L.armW * 1.18, 0.055 * S, L.armD * 1.24, 0.016 * S, 2, 2.5),
    matTrim
  );
  armBaseCollar.position.set(0, L.baseTopY + 0.012 * S, L.armZ - 0.02 * S);
  animGroup.add(armBaseCollar);

  const armRearVent = makeMesh(
    'microscope_arm_rear_vent',
    makeRecessedPanel(0.115 * S, 0.22 * H * S, 0.032 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
    matTrim
  );
  armRearVent.position.set(0, L.baseTopY + 0.34 * H * S, L.armZ - 0.115 * S);
  animGroup.add(armRearVent);

  // Side Calibration Plate on C-Arm (+X)
  const sidePlate = makeMesh(
    'microscope_side_badge_housing',
    makeRoundedBox(0.020 * S, 0.12 * S, 0.095 * S, 0.006 * S, 2, 2.5),
    matTrim
  );
  sidePlate.position.set(0.094 * S, L.baseTopY + 0.42 * H * S, L.armZ - 0.025 * S);
  animGroup.add(sidePlate);

  const matSideDecal = makeCanvasDecal('mat_scope_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accentMetal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('OP-1000', 24, 78, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('INF OPTICS', 24, 134, w - 48);
  }, { width: 256, height: 192, transparent: false, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('microscope_side_badge_face', sidePlate, matSideDecal, [0.078 * S, 0.098 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Coaxial Coarse & Fine Focus Knobs (Both Sides of Lower Arm)
  const coarseGeo = makeLatheProfile([
    [0, 0], [L.rFocusCoarse * 0.85, 0], [L.rFocusCoarse, 0.012 * S],
    [L.rFocusCoarse, 0.044 * S], [L.rFocusCoarse * 0.88, 0.052 * S], [0, 0.052 * S]
  ], 18);
  const fineGeo = makeLatheProfile([
    [0, 0], [L.rFocusFine, 0], [L.rFocusFine, 0.036 * S], [L.rFocusFine * 0.84, 0.042 * S], [0, 0.042 * S]
  ], 16);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rFocusFine * 0.56, 0], [L.rFocusFine * 0.56, 0.010 * S], [0, 0.012 * S]
  ], 12);

  const focusAxle = makeStrutBetween(
    'microscope_focus_axle',
    [-0.14 * S, L.focusY, L.focusZ],
    [0.14 * S, L.focusY, L.focusZ],
    0.022 * S, matMetal, { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
  );
  void focusAxle;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const coarse = markNamedPart(makeMesh(`microscope_focus_coarse_${tag}`, coarseGeo, matRubber));
    coarse.rotation.z = rotZ;
    coarse.position.set(sx * 0.095 * S, L.focusY, L.focusZ);
    const fine = makeMesh(`microscope_focus_fine_${tag}`, fineGeo, matMetal);
    fine.rotation.z = rotZ;
    fine.position.set(sx * 0.142 * S, L.focusY, L.focusZ);
    const cap = makeMesh(`microscope_focus_cap_${tag}`, capGeo, matAccentMetal);
    cap.rotation.z = rotZ;
    cap.position.set(sx * 0.180 * S, L.focusY, L.focusZ);
    animGroup.add(coarse, fine, cap);
  }
  coarseGeo.dispose(); fineGeo.dispose(); capGeo.dispose();

  // 5. Mechanical Stage, Substage Condenser, Coaxial X-Y Drive & Optional Specimen Slide
  const stageBracket = makeMesh(
    'microscope_stage_bracket',
    makeRoundedBox(0.14 * S, 0.068 * S, 0.22 * S, 0.012 * S, 2, 2.4),
    matTrim
  );
  stageBracket.position.set(0, L.stageY - 0.026 * S, (L.armZ + L.opticZ) * 0.5 - 0.01 * S);
  animGroup.add(stageBracket);

  const stageHalfW = L.stageW * 0.5;
  const stageHalfD = L.stageD * 0.5;
  const holeR = 0.048 * S;
  const holePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    holePts.push([Math.cos(a) * holeR, Math.sin(a) * holeR]);
  }
  const stageGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-stageHalfW, -stageHalfD], [stageHalfW, -stageHalfD], [stageHalfW, stageHalfD], [-stageHalfW, stageHalfD]],
    L.stageH, 0.008 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [holePts] }
  ));
  const stageMesh = markNamedPart(makeMesh('microscope_stage', stageGeo, matTrim));
  stageMesh.position.set(0, L.stageY, L.opticZ);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  // Substage Abbe Condenser + Iris Diaphragm Lever
  const condenserGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.074 * S, 0.016 * S], [0.074 * S, 0.046 * S],
    [0.062 * S, 0.058 * S], [0, 0.058 * S]
  ], 18);
  const condenserMesh = markNamedPart(makeMesh('microscope_condenser', condenserGeo, matTrim));
  condenserMesh.position.set(0, L.condenserY - 0.012 * S, L.opticZ);
  animGroup.add(condenserMesh);
  condenserGeo.dispose();

  const condenserRing = makeMesh('microscope_condenser_ring', new THREE.TorusGeometry(0.074 * S, 0.007 * S, 8, 20), matMetal);
  condenserRing.rotation.x = Math.PI * 0.5;
  condenserRing.position.set(0, L.condenserY + 0.018 * S, L.opticZ);
  const irisLever = makeStrutBetween(
    'microscope_iris_lever',
    [0.055 * S, L.condenserY + 0.018 * S, L.opticZ + 0.040 * S],
    [0.105 * S, L.condenserY + 0.018 * S, L.opticZ + 0.082 * S],
    0.007 * S, matMetal, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  void irisLever;
  animGroup.add(condenserRing);

  // Hanging Coaxial X-Y Stage Vernier Drive Knobs (Right Side, -X)
  const xyRod = makeStrutBetween(
    'microscope_xy_drive_rod',
    [-L.stageW * 0.42, L.stageY - 0.005 * S, L.opticZ - 0.02 * S],
    [-L.stageW * 0.42, L.stageY - 0.145 * S, L.opticZ - 0.02 * S],
    0.011 * S, matMetal, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
  );
  void xyRod;
  const xyKnobGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.024 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const xyKnobTop = makeMesh('microscope_xy_knob_upper', xyKnobGeo, matRubber);
  xyKnobTop.position.set(-L.stageW * 0.42, L.stageY - 0.115 * S, L.opticZ - 0.02 * S);
  const xyKnobBot = makeMesh('microscope_xy_knob_lower', xyKnobGeo, matAccentMetal);
  xyKnobBot.scale.set(0.82, 0.85, 0.82);
  xyKnobBot.position.set(-L.stageW * 0.42, L.stageY - 0.148 * S, L.opticZ - 0.02 * S);
  animGroup.add(xyKnobTop, xyKnobBot);
  xyKnobGeo.dispose();

  if (hasSpecimenSlide) {
    const slideY = L.stageY + L.stageH * 0.5 + 0.005 * S;
    const slideMesh = markNamedPart(makeMesh(
      'microscope_specimen_slide',
      makeRoundedBox(0.22 * S, 0.009 * S, 0.088 * S, 0.002 * S, 1, 2.2),
      matGlass, false
    ));
    slideMesh.position.set(0, slideY, L.opticZ);
    animGroup.add(slideMesh);

    const cellMesh = makeMesh(
      'microscope_specimen_cells',
      makeRoundedBox(0.056 * S, 0.006 * S, 0.056 * S, 0.002 * S, 1, 2.2),
      matSpecimen, false
    );
    cellMesh.position.set(0, slideY + 0.006 * S, L.opticZ);
    animGroup.add(cellMesh);

    const vernierRail = makeMesh(
      'microscope_stage_vernier_rail',
      makeRoundedBox(0.26 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4),
      matMetal
    );
    vernierRail.position.set(0, L.stageY + L.stageH * 0.5 + 0.007 * S, L.opticZ - 0.105 * S);
    animGroup.add(vernierRail);

    for (const sx of [-1, 1]) {
      const clip = makeStrutBetween(
        `microscope_stage_clip_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.085 * S, L.stageY + L.stageH * 0.5 + 0.014 * S, L.opticZ - 0.095 * S],
        [sx * 0.072 * S, slideY + 0.008 * S, L.opticZ + 0.018 * S],
        0.006 * S, matMetal, { embed: 0.005 * S, radialSeg: 8, parent: animGroup }
      );
      void clip;
    }
  }

  // 6. Revolving Nosepiece Turret (ring_1_pivot) + 3..5 Color-Coded Objective Lenses
  const noseMount = makeMesh(
    'microscope_nosepiece_mount',
    makeLatheProfile([
      [0, 0], [0.082 * S, 0], [0.092 * S, 0.036 * S], [0.088 * S, 0.068 * S], [0, 0.068 * S]
    ], 18),
    matTrim
  );
  noseMount.position.set(0, L.nosepieceY + 0.028 * S, L.opticZ);
  animGroup.add(noseMount);

  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.nosepieceY, L.opticZ], {
    role: 'rotary_turret', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turretGeo = makeLatheProfile([
    [0, 0], [L.rNoseTurret * 0.90, 0], [L.rNoseTurret, 0.016 * S],
    [L.rNoseTurret * 0.96, 0.044 * S], [L.rNoseTurret * 0.78, 0.056 * S], [0, 0.056 * S]
  ], 20);
  const turretDisc = markNamedPart(makeMesh('microscope_nosepiece_turret', turretGeo, matRubber));
  turretDisc.position.set(0, -0.012 * S, 0);
  ringPivot.add(turretDisc);
  turretGeo.dispose();

  const OBJ_LENS_SPECS = [
    { len: 0.136, rBody: 0.026, bandIdx: 2 },
    { len: 0.118, rBody: 0.024, bandIdx: 1 },
    { len: 0.102, rBody: 0.023, bandIdx: 0 },
    { len: 0.144, rBody: 0.027, bandIdx: 3 },
    { len: 0.128, rBody: 0.025, bandIdx: 4 }
  ];

  for (let i = 0; i < objectiveCount; i++) {
    const spec = OBJ_LENS_SPECS[i % OBJ_LENS_SPECS.length];
    const angle = (i / objectiveCount) * Math.PI * 2;
    const objGroup = makeGroup(`microscope_objective_slot_${i + 1}`);
    const radialDist = L.rNoseTurret * 0.56;
    objGroup.position.set(Math.sin(angle) * radialDist, -0.002 * S, Math.cos(angle) * radialDist);
    // Tilt outward slightly from the turret center (first lens at +Z points nearly vertical for active inspection)
    const tiltAmt = i === 0 ? 0.08 : 0.24;
    objGroup.rotation.set(Math.cos(angle) * tiltAmt, 0, -Math.sin(angle) * tiltAmt);

    const lenM = spec.len * S;
    const rB = spec.rBody * S;
    const barrelGeo = makeLatheProfile([
      [0, -lenM], [rB * 0.62, -lenM], [rB * 0.78, -lenM * 0.78],
      [rB, -lenM * 0.68], [rB, -0.008 * S], [rB * 0.88, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const barrel = makeMesh(`microscope_objective_${i + 1}`, barrelGeo, matMetal);
    objGroup.add(barrel);
    barrelGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(rB * 1.02, 0.0055 * S, 8, 16);
    const band = makeMesh(`microscope_objective_band_${i + 1}`, bandGeo, objBandMats[spec.bandIdx]);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, -lenM * 0.36, 0);
    objGroup.add(band);
    bandGeo.dispose();

    const tipLensGeo = new THREE.SphereGeometry(rB * 0.50, 10, 8);
    const tipLens = makeMesh(`microscope_objective_lens_${i + 1}`, tipLensGeo, matGlass, false);
    tipLens.scale.set(1, 0.45, 1);
    tipLens.position.set(0, -lenM - 0.002 * S, 0);
    objGroup.add(tipLens);
    tipLensGeo.dispose();

    ringPivot.add(objGroup);
  }

  // 7. Siedentopf Binocular Head Prism Housing + Twin Angled Eyepieces
  const headPrismGeo = makeRoundedBox(0.24 * S, 0.145 * S, 0.28 * S, 0.036 * S, {
    segments: 3, smoothness: 2.5, taper: 0.92, taperAnchor: 'bottom'
  });
  const headPrism = markNamedPart(makeMesh('microscope_binocular_head', headPrismGeo, matBody));
  headPrism.position.set(0, L.headY, L.opticZ - 0.03 * S);
  headPrism.rotation.x = 0.22;
  animGroup.add(headPrism);
  headPrismGeo.dispose();

  const headCollar = makeMesh(
    'microscope_head_swivel_collar',
    makeLatheProfile([
      [0, 0], [0.098 * S, 0], [0.102 * S, 0.022 * S], [0.094 * S, 0.036 * S], [0, 0.036 * S]
    ], 18),
    matMetal
  );
  headCollar.position.set(0, L.armTopY - 0.022 * S, L.opticZ - 0.01 * S);
  animGroup.add(headCollar);

  const ipdBridge = makeMesh(
    'microscope_ipd_bridge',
    makeRoundedBox(0.18 * S, 0.056 * S, 0.075 * S, 0.014 * S, 2, 2.5),
    matTrim
  );
  ipdBridge.position.set(0, L.headY + 0.068 * S, L.opticZ + 0.072 * S);
  ipdBridge.rotation.x = 0.65;
  animGroup.add(ipdBridge);

  const tubeLen = 0.24 * S;
  const eyeTubeGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rEyeTube * 1.12, -0.02 * S], [L.rEyeTube * 1.06, 0.04 * S],
    [L.rEyeTube * 0.94, 0.055 * S], [L.rEyeTube * 0.92, tubeLen * 0.72],
    [L.rEyeTube * 1.04, tubeLen * 0.78], [L.rEyeTube * 1.04, tubeLen],
    [L.rEyeTube * 0.80, tubeLen], [0, tubeLen * 0.94]
  ], 18);
  const eyecupGeo = makeLatheProfile([
    [L.rEyeTube * 0.84, 0], [L.rEyeTube * 1.12, 0], [L.rEyeTube * 1.24, 0.036 * S],
    [L.rEyeTube * 1.14, 0.044 * S], [L.rEyeTube * 0.86, 0.036 * S], [L.rEyeTube * 0.80, 0.008 * S],
    [0, 0.008 * S], [0, 0]
  ], 18);
  const ocularLensGeo = makeLatheProfile([
    [0, 0], [L.rEyeTube * 0.78, 0], [L.rEyeTube * 0.74, 0.012 * S], [0, 0.018 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeGroup = makeGroup(`microscope_eyepiece_assembly_${tag}`);
    eyeGroup.position.set(sx * 0.068 * S, L.headY + 0.062 * S, L.opticZ + 0.072 * S);
    eyeGroup.rotation.set(0.66, sx * 0.06, -sx * 0.04);

    const tube = markNamedPart(makeMesh(`microscope_eyepiece_tube_${tag}`, eyeTubeGeo, matTrim));
    const diopterRing = makeMesh(
      `microscope_diopter_ring_${tag}`,
      new THREE.TorusGeometry(L.rEyeTube * 0.98, 0.0065 * S, 8, 18),
      matAccentMetal
    );
    diopterRing.rotation.x = Math.PI * 0.5;
    diopterRing.position.set(0, tubeLen * 0.58, 0);

    const eyecup = makeMesh(`microscope_eyecup_${tag}`, eyecupGeo, matRubber);
    eyecup.position.set(0, tubeLen - 0.006 * S, 0);

    const ocular = makeMesh(`microscope_ocular_lens_${tag}`, ocularLensGeo, matGlass, false);
    ocular.position.set(0, tubeLen + 0.004 * S, 0);

    eyeGroup.add(tube, diopterRing, eyecup, ocular);
    animGroup.add(eyeGroup);
  }
  eyeTubeGeo.dispose(); eyecupGeo.dispose(); ocularLensGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  const topAnchorY = L.headY + 0.062 * S + tubeLen * Math.cos(0.66) + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, topAnchorY, L.opticZ + 0.16 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('stage_specimen', animGroup, [0, L.stageY + L.stageH * 0.5 + 0.008 * S, L.opticZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_binocular_microscope',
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