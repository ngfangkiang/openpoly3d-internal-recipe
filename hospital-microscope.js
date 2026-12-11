// Asset: hospital_microscope | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical compound microscope with articulated prismatic focus stage, revolving nosepiece turret, and optional trinocular camera.
// Persona: clinical_lab_pro | Zeroed Rest Pose | 4-View Detailed (Front 3/4, Back 3/4, Top-Down, Night Fluorescence)

export const meta = {
  id: 'hospital_microscope',
  name: 'Hospital Compound Microscope',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_equipment', 'focus_stage_slide', 'revolving_turret', 'illuminator_light'],
  sceneTags: ['hospital', 'clinic', 'microscope', 'laboratory', 'medical', 'science', 'diagnostic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of mechanical stage over condenser aperture for specimen slides or petri dishes',
    top_stack: 'Top trinocular optical port for mounting external cameras or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_mint', 'research_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.48,
      step: 0.02
    },
    hasDigitalCamera: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    objectiveCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    focusLift: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Trinocular Pro',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.42, hasDigitalCamera: true, objectiveCount: 4, focusLift: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Binocular',
      values: { colorway: 'surgical_mint', accentColor: '', armHeight: 0.36, hasDigitalCamera: false, objectiveCount: 3, focusLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Research Lab Workstation',
      values: { colorway: 'research_graphite', accentColor: '', armHeight: 0.48, hasDigitalCamera: true, objectiveCount: 4, focusLift: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Darkroom Fluorescence Mode',
      values: { colorway: 'research_graphite', accentColor: '#00E5FF', armHeight: 0.44, hasDigitalCamera: true, objectiveCount: 4, focusLift: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Surgical Binocular Quad',
      values: { colorway: 'surgical_mint', accentColor: '#FF9E2C', armHeight: 0.40, hasDigitalCamera: false, objectiveCount: 4, focusLift: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_lab_centrifuge',
    'hospital_specimen_rack',
    'hospital_medical_cart',
    'hospital_diagnostic_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'research_graphite'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.36, 0.48, 0.42);
  const hasDigitalCamera = options.hasDigitalCamera !== undefined ? Boolean(options.hasDigitalCamera) : true;
  const objectiveCount = clampInt(options.objectiveCount, 3, 4, 4);
  const focusLift = clamp(options.focusLift, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, hasDigitalCamera, objectiveCount, focusLift, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white:    { body: '#EBF0F5', trim: '#2E3A48', stage: '#232931', chrome: '#C5D0DC', rubber: '#1F242B', accent: '#2F80ED', glow: '#D8F3FF' },
    surgical_mint:     { body: '#D8EFE8', trim: '#254246', stage: '#1E2A2D', chrome: '#C2CFD8', rubber: '#1C2426', accent: '#26A69A', glow: '#98FFE8' },
    research_graphite: { body: '#454D59', trim: '#20252D', stage: '#181C22', chrome: '#B8C4D0', rubber: '#16191E', accent: '#FF8A3D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const footH = 0.014 * S;
  const baseW = 0.225 * S;
  const baseD = 0.325 * S;
  const baseH = 0.056 * S;
  const baseTopY = footH + baseH;
  const opticZ = 0.055 * S;
  const totalH = armHeight * S;
  const armY0 = footH + baseH * 0.44;
  const armTopY = totalH * 0.82;
  const armSpan = armTopY - armY0;
  const armW = 0.068 * S;
  const uBack = -baseD * 0.43;
  const uThroat = -0.050 * S;
  const stageW = 0.148 * S;
  const stageD = 0.138 * S;
  const stageThick = 0.016 * S;
  const stageBaseY = armY0 + armSpan * 0.36;
  const stageStroke = armSpan * 0.12;
  const turretY = armTopY - 0.050 * S;
  const objLen = armSpan * 0.19;
  const headMountY = armTopY - 0.008 * S;
  const rKnobCoarse = 0.025 * S;
  const rKnobFine = 0.014 * S;
  const rTurret = 0.038 * S;
  const rLensBezel = 0.026 * S;

  const L = strictLayout({
    S, footH, baseW, baseD, baseH, baseTopY, opticZ, totalH,
    armY0, armTopY, armSpan, armW, uBack, uThroat,
    stageW, stageD, stageThick, stageBaseY, stageStroke,
    turretY, objLen, headMountY, rKnobCoarse, rKnobFine, rTurret, rLensBezel,
    hasDigitalCamera, objectiveCount, focusLift
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_scope_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.14,
    microKind: 'panel_lines'
  });
  const matStage = makeMat('mat_scope_stage', 'secondary_trim', {
    color: pal.stage, roughness: 0.56, metalness: 0.22
  });
  const matChrome = makeMat('mat_scope_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_scope_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.36, metalness: 0.12
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSpecimen = makeMat('mat_scope_specimen', 'emissive_core', {
    color: '#FF4F8B', roughness: 0.22, metalness: 0.04,
    emissive: '#FF4F8B', emissiveIntensity: nightMode ? 0.95 : 0.12,
    dayEmissive: '#FF4F8B', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF4F8B', nightEmissiveIntensity: 0.95
  });

  const OBJ_BAND_COLORS = ['#D9434E', '#E8B738', '#2F80ED', '#34B37A'];
  const objBandMats = OBJ_BAND_COLORS.map((hex, i) =>
    makeMat(`mat_obj_band_${i}`, 'cloth_accent', { color: hex, roughness: 0.34, metalness: 0.18 })
  );

  const matFrontBadge = makeCanvasDecal('mat_scope_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#52B4FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CLINIC-OPTIX 400X', 16, 40, w - 32);
    ctx2d.fillStyle = '#7CCBFF';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('LED KOEHLER · ISO-13485', 16, 68, w - 32);
  }, { width: 256, height: 84, roughness: 0.30, metalness: 0.15, transparent: false });

  const matRearPlate = makeCanvasDecal('mat_scope_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD8E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#33404F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#1E2733';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SN: MD-2026-8841', w * 0.5, 36, w - 24);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('100-240V ~ 50/60Hz 18W', w * 0.5, 64, w - 24);
  }, { width: 256, height: 84, roughness: 0.32, metalness: 0.40, transparent: false });

  const matLcdDecal = makeCanvasDecal('mat_scope_lcd_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F4B6E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#16364D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.48, h * 0.52, h * 0.34, 0, Math.PI * 2);
    ctx2d.fill();
    const cells = [[0.42, 0.46, 26, '#FF5C93'], [0.54, 0.56, 20, '#3BE8B0'], [0.46, 0.62, 16, '#5EC8FF']];
    for (const [cx, cy, cr, col] of cells) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(w * cx, h * cy, cr, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(w * cx - cr * 0.25, h * cy - cr * 0.25, cr * 0.25, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#9CE8FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('400x LIVE', 16, 30, w * 0.5);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('50 um', w - 16, h - 18, w * 0.4);
    ctx2d.fillStyle = '#9CE8FF';
    ctx2d.fillRect(w - 84, h - 36, 68, 4);
  }, {
    width: 256, height: 180, roughness: 0.14, metalness: 0.05, transparent: false,
    emissive: '#38B6FF', emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#38B6FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
    if (matByName.mat_scope_stage) matByName.mat_scope_stage.color.set(p.stage);
    if (matByName.mat_scope_chrome) matByName.mat_scope_chrome.color.set(p.chrome);
    if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
    if (matByName.mat_scope_accent) matByName.mat_scope_accent.color.set(aHex);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scope_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_scope_glow, gHex, 1.65);
    }
    if (matByName.mat_scope_specimen) {
      setDayEmissive(matByName.mat_scope_specimen, '#FF4F8B', 0.12);
      setNightEmissive(matByName.mat_scope_specimen, '#FF4F8B', 0.95);
    }
    if (matByName.mat_scope_lcd_screen) {
      setDayEmissive(matByName.mat_scope_lcd_screen, '#38B6FF', 0.30);
      setNightEmissive(matByName.mat_scope_lcd_screen, '#38B6FF', 1.15);
    }
  });

  // 1. Sculpted Clinical Base & Rubber Leveling Feet
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.92 });
  const baseMesh = markNamedPart(makeMesh('microscope_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, 0.014 * S, L.baseD * 0.94, 0.008 * S, 2, 2.5));
  const basePlinth = makeMesh('microscope_base_trim', basePlinthGeo, matTrim);
  basePlinth.position.set(0, L.footH + 0.009 * S, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, L.footH * 0.45], [0.015 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.36), 0, sz * (L.baseD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  mountSurfaceDecal('base_front_badge', baseMesh, matFrontBadge, [0.105 * S, 0.032 * S], {
    face: '+z', offsetUV: [0, 0.002 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Base Koehler LED Illuminator Dome
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [L.rLensBezel * 1.18, 0], [L.rLensBezel * 1.12, 0.014 * S],
    [L.rLensBezel * 0.92, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(18, 12));
  const lampBezel = markNamedPart(makeMesh('illuminator_bezel', lampBezelGeo, matTrim));
  lampBezel.position.set(0, L.baseTopY - 0.006 * S, L.opticZ);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampCoreGeo = makeLatheProfile([
    [0, 0], [L.rLensBezel * 0.72, 0], [L.rLensBezel * 0.68, 0.008 * S], [0, 0.010 * S]
  ], lodSeg(14, 10));
  const lampCore = markNamedPart(makeMesh('illuminator_led_core', lampCoreGeo, matGlow, false));
  lampCore.position.set(0, L.baseTopY + 0.013 * S, L.opticZ);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampLensGeo = makeLatheProfile([
    [0, 0], [L.rLensBezel * 0.80, 0], [L.rLensBezel * 0.74, 0.007 * S], [0.001 * S, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(16, 10));
  const lampLens = makeMesh('illuminator_lens', lampLensGeo, matGlass, false);
  lampLens.position.set(0, L.baseTopY + 0.016 * S, L.opticZ);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // Asymmetric Base Controls: Right Dimmer Wheel + Left Status LED & Power Rocker
  const dimmerGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.015 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));
  const dimmerKnob = markNamedPart(makeMesh('illuminator_dimmer_knob', dimmerGeo, matRubber));
  dimmerKnob.rotation.z = Math.PI * 0.5;
  dimmerKnob.position.set(-L.baseW * 0.48, L.footH + L.baseH * 0.52, L.baseD * 0.18);
  animGroup.add(dimmerKnob);
  dimmerGeo.dispose();

  const powerSwitch = makeMesh('base_power_rocker', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.5)), matAccent);
  powerSwitch.position.set(L.baseW * 0.47, L.footH + L.baseH * 0.52, L.baseD * 0.16);
  animGroup.add(powerSwitch);

  const statusLed = makeMesh('base_status_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
  statusLed.position.set(L.baseW * 0.34, L.baseTopY + 0.002 * S, L.baseD * 0.34);
  animGroup.add(statusLed);

  // 2. Sweeping Clinical C-Arm Spine & Back-3/4 Service Details
  const uHeadFront = L.opticZ + 0.044 * S;
  const armPoints = [
    [L.uBack, L.armY0],
    [-0.020 * S, L.armY0],
    [L.uThroat + 0.012 * S, L.armY0 + L.armSpan * 0.32],
    [L.uThroat, L.armY0 + L.armSpan * 0.72],
    [uHeadFront - 0.012 * S, L.armTopY - 0.052 * S],
    [uHeadFront, L.armTopY - 0.024 * S],
    [uHeadFront - 0.018 * S, L.armTopY],
    [L.uBack + 0.016 * S, L.armTopY - 0.012 * S],
    [L.uBack - 0.014 * S, L.armY0 + L.armSpan * 0.54]
  ];
  const armGeo = makeBeveledExtrude(armPoints, L.armW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const armMesh = markNamedPart(makeMesh('microscope_c_arm', armGeo, matBody));
  armMesh.position.set(0, 0, 0);
  animGroup.add(armMesh);
  armGeo.dispose();

  // Accent Stripe Along C-Arm Flanks
  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.008 * S, L.armSpan * 0.38, 0.018 * S, 0.005 * S, 1, 2.5));
  const armStripe = makeMesh('c_arm_accent_band', stripeGeo, matAccent);
  armStripe.position.set(0, L.armY0 + L.armSpan * 0.56, L.uBack + 0.022 * S);
  armStripe.rotation.x = 0.08;
  animGroup.add(armStripe);
  stripeGeo.dispose();

  // Rear Service Panel, Vent Louvers, IEC Power Port & Serial Plate (Back 3/4 Polish)
  const rearBay = markNamedPart(makeMesh('rear_service_bay', makeRecessedPanel(
    L.armW * 0.76, L.armSpan * 0.34, 0.022 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }
  ), matTrim));
  rearBay.position.set(0, L.armY0 + L.armSpan * 0.24, L.uBack - 0.004 * S);
  animGroup.add(rearBay);

  const ventGeo = makeRoundedBox(L.armW * 0.54, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`rear_vent_slat_${vi + 1}`, ventGeo, matChrome);
    vent.position.set(0, L.armY0 + L.armSpan * (0.17 + vi * 0.042), L.uBack - 0.010 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const powerPort = makeMesh('rear_iec_power_port', makeRoundedBox(0.032 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.6), matRubber);
  powerPort.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.49);
  animGroup.add(powerPort);

  const rearPlateHost = makeMesh('rear_serial_plate_frame', makeRoundedBox(L.armW * 0.82, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.6), matTrim);
  rearPlateHost.position.set(0, L.armY0 + L.armSpan * 0.58, L.uBack - 0.014 * S);
  animGroup.add(rearPlateHost);
  mountSurfaceDecal('rear_serial_decal', rearPlateHost, matRearPlate, [L.armW * 0.74, 0.022 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Coaxial Coarse & Fine Focus Knobs (Both Sides of Lower C-Arm)
  const coarseKnobGeo = makeLatheProfile([
    [0, 0], [L.rKnobCoarse * 0.88, 0], [L.rKnobCoarse, 0.006 * S],
    [L.rKnobCoarse, 0.022 * S], [L.rKnobCoarse * 0.82, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(18, 12));
  const fineKnobGeo = makeLatheProfile([
    [0, 0], [L.rKnobFine, 0], [L.rKnobFine, 0.018 * S], [L.rKnobFine * 0.80, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(16, 10));
  const focusY = L.armY0 + L.armSpan * 0.24;
  const focusZ = L.uBack + 0.044 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const coarse = markNamedPart(makeMesh(`focus_knob_coarse_${tag}`, coarseKnobGeo, matRubber));
    coarse.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    coarse.position.set(sgn * (L.armW * 0.5 - 0.004 * S), focusY, focusZ);
    const fine = makeMesh(`focus_knob_fine_${tag}`, fineKnobGeo, matChrome);
    fine.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fine.position.set(sgn * (L.armW * 0.5 + 0.018 * S), focusY, focusZ);
    animGroup.add(coarse, fine);
  }
  coarseKnobGeo.dispose(); fineKnobGeo.dispose();

  // Vertical Dovetail Focus Rail on Front of C-Arm
  const railMesh = makeMesh('stage_focus_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.armSpan * 0.44, 0.024 * S, 0.005 * S, 1, 2.6)), matChrome);
  railMesh.position.set(0, L.stageBaseY + L.stageStroke * 0.45, L.uThroat + 0.010 * S);
  animGroup.add(railMesh);

  // 3. Articulated Prismatic Mechanical Stage (stage_focus_pivot)
  const stagePivot = markNamedPart(mountPivotAtLocal('stage_focus_pivot', animGroup, [0, L.stageBaseY, L.opticZ], {
    role: 'focus_stage_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.stageStroke] },
    defaultOpenRatio: focusLift
  }));
  const stageOff = makeOffsetGroup(stagePivot, 'stage_focus_offset', { pos: [0, focusLift * L.stageStroke, 0] });

  // Stage Carrier Bracket Bridging Back to Focus Rail
  const carrierBracket = makeMesh('stage_carrier_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, L.opticZ - L.uThroat + 0.012 * S, 0.006 * S, 1, 2.5)), matTrim);
  carrierBracket.position.set(0, -0.012 * S, -(L.opticZ - L.uThroat) * 0.5);
  stageOff.add(carrierBracket);

  // Mechanical XY Stage Deck
  const stageDeck = markNamedPart(makeMesh('mechanical_stage_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.stageW, L.stageThick, L.stageD, 0.006 * S, 2, 2.6)), matStage));
  stageDeck.position.set(0, 0, 0);
  stageOff.add(stageDeck);

  // Center Optical Aperture Ring & Abbe Sub-Stage Condenser
  const apertureRingGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.005 * S], [0, 0.005 * S]
  ], lodSeg(16, 10));
  const apertureRing = makeMesh('stage_aperture_ring', apertureRingGeo, matChrome);
  apertureRing.position.set(0, L.stageThick * 0.5 - 0.001 * S, 0);
  stageOff.add(apertureRing);
  apertureRingGeo.dispose();

  const condenserGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(16, 10));
  const condenser = markNamedPart(makeMesh('abbe_condenser', condenserGeo, matTrim));
  condenser.position.set(0, -L.stageThick * 0.5 - 0.026 * S, 0);
  stageOff.add(condenser);
  condenserGeo.dispose();

  // Glass Specimen Slide, Stained Sample & Chrome Spring Clips
  const slideGlass = markNamedPart(makeMesh('specimen_glass_slide', makeRoundedBox(0.076 * S, 0.003 * S, 0.026 * S, 0.001 * S, 1, 2.5), matGlass, false));
  slideGlass.position.set(0, L.stageThick * 0.5 + 0.0035 * S, 0);
  const specimenSpot = makeMesh('specimen_stained_sample', makeRoundedBox(0.018 * S, 0.002 * S, 0.018 * S, 0.002 * S, 1, 2.5), matSpecimen, false);
  specimenSpot.position.set(0, L.stageThick * 0.5 + 0.0055 * S, 0);
  stageOff.add(slideGlass, specimenSpot);

  const clipGeo = makeRoundedBox(0.012 * S, 0.005 * S, 0.044 * S, 0.002 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`stage_slide_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matChrome);
    clip.position.set(sx * 0.032 * S, L.stageThick * 0.5 + 0.006 * S, -0.010 * S);
    stageOff.add(clip);
  }
  clipGeo.dispose();

  // Asymmetric Coaxial XY Stage Translation Rod & Knobs (Right Side -X)
  const xyX = -L.stageW * 0.48;
  const xyZ = -0.018 * S;
  makeStrutBetween('stage_xy_rod', [xyX, -0.002 * S, xyZ], [xyX, -0.056 * S, xyZ], 0.005 * S, matChrome, { parent: stageOff, embed: 0.006 * S });
  const xyKnobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.012 * S, 0.016 * S], [0.009 * S, 0.030 * S], [0, 0.030 * S]
  ], lodSeg(12, 8));
  const xyKnob = makeMesh('stage_xy_vernier_knob', xyKnobGeo, matRubber);
  xyKnob.position.set(xyX, -0.072 * S, xyZ);
  stageOff.add(xyKnob);
  xyKnobGeo.dispose();

  // 4. Articulated Revolving Objective Nosepiece Turret (turret_pivot)
  const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', animGroup, [0, L.turretY, L.opticZ], {
    role: 'nosepiece_turret',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const turretOff = makeOffsetGroup(turretPivot, 'turret_rot_offset', { rot: [0, 0, 0] });

  const turretDiscGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rTurret * 0.82, -0.018 * S], [L.rTurret, -0.008 * S],
    [L.rTurret * 0.96, 0.006 * S], [L.rTurret * 0.65, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(20, 12));
  const turretDisc = markNamedPart(makeMesh('nosepiece_turret_disc', turretDiscGeo, matTrim));
  turretOff.add(turretDisc);
  turretDiscGeo.dispose();

  const objBarrelGeo = makeLatheProfile([
    [0, -L.objLen], [0.0065 * S, -L.objLen], [0.0085 * S, -L.objLen * 0.68],
    [0.0105 * S, -L.objLen * 0.25], [0.011 * S, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(14, 10));
  const objBandGeo = makeLatheProfile([
    [0, -L.objLen * 0.42], [0.0114 * S, -L.objLen * 0.42], [0.0114 * S, -L.objLen * 0.28], [0, -L.objLen * 0.28]
  ], lodSeg(14, 10));
  for (let oi = 0; oi < L.objectiveCount; oi++) {
    const ang = (oi / L.objectiveCount) * Math.PI * 2;
    const isActive = oi === 0;
    const radialDist = isActive ? 0.004 * S : L.rTurret * 0.56;
    const ox = Math.sin(ang) * radialDist;
    const oz = Math.cos(ang) * radialDist;
    const objGroup = makeOffsetGroup(turretOff, `objective_mount_${oi + 1}`, {
      pos: [ox, -0.014 * S, oz],
      rot: isActive ? [0, 0, 0] : [Math.cos(ang) * 0.26, 0, -Math.sin(ang) * 0.26]
    });
    const barrel = markNamedPart(makeMesh(`objective_lens_${oi + 1}`, objBarrelGeo, matChrome));
    const band = makeMesh(`objective_band_${oi + 1}`, objBandGeo, objBandMats[oi % objBandMats.length]);
    objGroup.add(barrel, band);
  }
  objBarrelGeo.dispose(); objBandGeo.dispose();

  // 5. Articulated Inclined Binocular Optical Head (head_pivot)
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headMountY, L.opticZ], {
    role: 'optical_head_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const headOff = makeOffsetGroup(headPivot, 'head_rot_offset', { rot: [0, 0, 0] });

  const headCollarGeo = makeLatheProfile([
    [0, -0.010 * S], [0.032 * S, -0.010 * S], [0.034 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(18, 12));
  const headCollar = makeMesh('head_dovetail_collar', headCollarGeo, matTrim);
  headOff.add(headCollar);
  headCollarGeo.dispose();

  const prismBody = markNamedPart(makeMesh('binocular_prism_housing', makeRoundedBox(0.096 * S, 0.062 * S, 0.088 * S, 0.016 * S, 2, 2.4), matBody));
  prismBody.position.set(0, 0.038 * S, 0.012 * S);
  prismBody.rotation.x = 0.22;
  headOff.add(prismBody);

  const eyeTubeGeo = makeLatheProfile([
    [0, -0.012 * S], [0.0145 * S, -0.012 * S], [0.0145 * S, 0.062 * S],
    [0.0165 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(16, 10));
  const eyeCupGeo = makeLatheProfile([
    [0, 0], [0.0175 * S, 0], [0.0195 * S, 0.014 * S], [0.0155 * S, 0.016 * S], [0, 0.012 * S]
  ], lodSeg(16, 10));
  const ocularLensGeo = new THREE.SphereGeometry(0.012 * S, 12, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyeHolder = makeOffsetGroup(headOff, `eyepiece_holder_${tag}`, {
      pos: [sgn * 0.031 * S, 0.056 * S, 0.044 * S],
      rot: [0.68, 0, 0]
    });
    const tube = markNamedPart(makeMesh(`eyepiece_tube_${tag}`, eyeTubeGeo, matTrim));
    const cup = makeMesh(`eyepiece_cup_${tag}`, eyeCupGeo, matRubber);
    cup.position.set(0, 0.068 * S, 0);
    const lens = makeMesh(`eyepiece_lens_${tag}`, ocularLensGeo, matGlass, false);
    lens.scale.set(1, 0.35, 1);
    lens.position.set(0, 0.076 * S, 0);
    eyeHolder.add(tube, cup, lens);
  }
  eyeTubeGeo.dispose(); eyeCupGeo.dispose(); ocularLensGeo.dispose();

  // 6. Optional Trinocular Digital Camera & Live LCD Preview Module (Structure Knob)
  let topSocketY = 0.072 * S;
  if (L.hasDigitalCamera) {
    const photoTubeGeo = makeLatheProfile([
      [0, -0.008 * S], [0.019 * S, -0.008 * S], [0.019 * S, 0.044 * S],
      [0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(16, 10));
    const photoTube = markNamedPart(makeMesh('trinocular_photo_tube', photoTubeGeo, matChrome));
    photoTube.position.set(0, 0.062 * S, -0.004 * S);
    headOff.add(photoTube);
    photoTubeGeo.dispose();

    const camBody = markNamedPart(makeMesh('digital_camera_body', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matTrim));
    camBody.position.set(0, 0.128 * S, -0.004 * S);
    headOff.add(camBody);

    const camRing = makeMesh('digital_camera_accent_ring', makeRoundedBox(0.072 * S, 0.008 * S, 0.060 * S, 0.003 * S, 1, 2.6), matAccent);
    camRing.position.set(0, 0.136 * S, -0.004 * S);
    headOff.add(camRing);

    const camLed = makeMesh('digital_camera_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
    camLed.position.set(0.024 * S, 0.142 * S, 0.025 * S);
    headOff.add(camLed);

    // Side-Mounted Tilted LCD Live Preview Display
    makeStrutBetween('lcd_arm_strut', [-0.030 * S, 0.128 * S, -0.004 * S], [-0.064 * S, 0.134 * S, 0.012 * S], 0.006 * S, matChrome, { parent: headOff, embed: 0.006 * S });
    const lcdBezel = markNamedPart(makeMesh('lcd_preview_bezel', makeRecessedPanel(0.094 * S, 0.068 * S, 0.014 * S, 0.007 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' }), matTrim));
    lcdBezel.position.set(-0.096 * S, 0.138 * S, 0.018 * S);
    lcdBezel.rotation.set(-0.18, 0.24, 0);
    headOff.add(lcdBezel);

    mountSurfaceDecal('lcd_preview_screen', lcdBezel, matLcdDecal, [0.078 * S, 0.052 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.004 * S, surfaceOffset: 0.002 * S, parent: lcdBezel
    });

    topSocketY = 0.152 * S;
  }

  // Sockets & Analytical Colliders
  addSocket('slot_1', stageOff, [0, L.stageThick * 0.5 + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', headOff, [0, topSocketY, -0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_microscope_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_microscope_envelope',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}