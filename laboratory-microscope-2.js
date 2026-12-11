// Asset: laboratory_microscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Compound Optical Microscope — Clinical Lab Pro Web3D Showcase with revolving objective turret & illuminated stage
export const meta = {
  id: 'laboratory_microscope',
  name: 'Laboratory Optical Microscope',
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
  sceneTags: ['science', 'lab', 'microscope', 'optics', 'education', 'biology', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating magnification callout anchor above the optical head',
    stage_specimen_slot: 'Center of mechanical stage for mounting specimen slides or petri dishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'vintage_brass', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.76,
      step: 0.04
    },
    objectiveCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    isBinocular: {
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
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.62, objectiveCount: 3, isBinocular: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Student Monocular Scope',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.50, objectiveCount: 2, isBinocular: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Research Quad-Turret Pro',
      values: { colorway: 'obsidian_pro', accentColor: '', armHeight: 0.76, objectiveCount: 4, isBinocular: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Fluorescence Night Lab',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', armHeight: 0.66, objectiveCount: 3, isBinocular: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Brass Monocular',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', armHeight: 0.58, objectiveCount: 3, isBinocular: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'glass_beaker_set',
    'dna_double_helix_stand',
    'petri_dish_culture_kit',
    'laboratory_centrifuge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'vintage_brass', 'obsidian_pro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.50, 0.76, 0.62);
  const objectiveCount = clampInt(options.objectiveCount, 2, 4, 3);
  const isBinocular = options.isBinocular !== undefined ? Boolean(options.isBinocular) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, objectiveCount, isBinocular, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#ECEFF4', trim: '#252A34', metal: '#B8C4D0', accent: '#2F6FD6', glass: '#8FD3F4', glow: '#00E5FF' },
    vintage_brass:  { body: '#2D353C', trim: '#342A22', metal: '#D4A24C', accent: '#9C6B3F', glass: '#A8E0F8', glow: '#FF9E2C' },
    obsidian_pro:   { body: '#323846', trim: '#1B1F27', metal: '#A8B6C6', accent: '#FF3B6B', glass: '#7ED4F7', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const baseW = 0.44 * S;
  const baseH = 0.13 * S;
  const baseD = 0.56 * S;
  const baseTopY = footH + baseH;
  const opticalZ = 0.095 * S;
  const spineZ = -0.185 * S;
  const colH = armHeight * S;
  const stageY = baseTopY + colH * 0.42;
  const stageW = 0.27 * S;
  const stageH = 0.030 * S;
  const stageD = 0.27 * S;
  const turretY = baseTopY + colH * 0.78;
  const headY = baseTopY + colH * 0.95;
  const topAnchorY = headY + (isBinocular ? 0.34 : 0.39) * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, opticalZ, spineZ, colH,
    stageY, stageW, stageH, stageD, turretY, headY, topAnchorY,
    objectiveCount, isBinocular
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_scope_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_scope_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.12
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const OBJ_BAND_COLORS = ['#E04F5F', '#F2B83B', '#2F6FD6', '#ECEFF4'];
  const objBandMats = OBJ_BAND_COLORS.map((hex, i) =>
    makeMat(`mat_scope_obj_band_${i + 1}`, 'cloth_accent', { color: hex, roughness: 0.38, metalness: 0.10 })
  );

  const matConsoleDecal = makeCanvasDecal('mat_scope_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('400x LED', 32, 74, w - 180);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPTICAL PRO', 32, 118, w - 180);
    for (let b = 0; b < 5; b++) {
      ctx2d.fillStyle = b < 4 ? glowHex : '#28364A';
      ctx2d.fillRect(w - 138 + b * 22, 124 - (b + 1) * 16, 14, (b + 1) * 16);
    }
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
    if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
    if (matByName.mat_scope_accent) matByName.mat_scope_accent.color.set(p.accent);
    if (matByName.mat_scope_glass) matByName.mat_scope_glass.color.set(p.glass);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scope_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_scope_glow, gHex, 1.55);
    }
    if (matByName.mat_scope_console_decal) {
      setDayEmissive(matByName.mat_scope_console_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_scope_console_decal, gHex, 1.35);
    }
  });

  // 1. Grounded Base Chassis & Vibration-Damping Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.008 * S], [0.036 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scope_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.36), 0, sz * (L.baseD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, {
    segments: 3, smoothness: roleProfile.smoothness, taper: 0.92
  });
  const baseMesh = markNamedPart(makeMesh('scope_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseTrimGeo = makeRoundedBox(L.baseW * 0.96, 0.022 * S, L.baseD * 0.96, 0.010 * S, 2, roleProfile.smoothness);
  const baseTrim = makeMesh('scope_base_skirt', baseTrimGeo, matTrim);
  baseTrim.position.set(0, L.footH + 0.014 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // Front Telemetry Console & Screen Decal (mounted cleanly on +Z bounds)
  const consoleBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.078 * S, 0.034 * S, 0.010 * S, 2, 2.5));
  const consoleBezel = markNamedPart(makeMesh('scope_console_bezel', consoleBezelGeo, matTrim));
  mountOnBounds(consoleBezel, baseMesh, '+z', 0.010 * S, [0, 0.006 * S, 0], animGroup);
  consoleBezelGeo.dispose();

  mountSurfaceDecal('scope_console_screen', consoleBezel, matConsoleDecal, [0.205 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Power Panel, Rocker Switch & Cable Port (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(0.22 * S, 0.072 * S, 0.030 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('scope_rear_power_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rockerGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const rocker = makeMesh('scope_power_switch', rockerGeo, matAccent);
  rocker.position.set(-0.045 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  rocker.rotation.x = 0.22;
  animGroup.add(rocker);
  rockerGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const powerPort = makeMesh('scope_power_port', portGeo, matMetal);
  powerPort.rotation.x = -Math.PI * 0.5;
  powerPort.position.set(0.048 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.008 * S);
  animGroup.add(powerPort);
  portGeo.dispose();

  // Base Side Dimmer Rheostat (-X) & Status LED (+X)
  const dimmerGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.024 * S], [0.028 * S, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const dimmerKnob = markNamedPart(makeMesh('scope_dimmer_dial', dimmerGeo, matMetal));
  dimmerKnob.rotation.z = Math.PI * 0.5;
  dimmerKnob.position.set(-L.baseW * 0.47, L.footH + L.baseH * 0.52, 0.08 * S);
  animGroup.add(dimmerKnob);
  dimmerGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  const statusLed = makeMesh('scope_status_led', ledGeo, matGlow, false);
  statusLed.position.set(L.baseW * 0.48, L.footH + L.baseH * 0.56, 0.12 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // 2. Sub-Stage LED Illuminator Dome
  const illumBaseGeo = makeLatheProfile([
    [0, -0.014 * S], [0.072 * S, -0.014 * S], [0.068 * S, 0.028 * S],
    [0.056 * S, 0.048 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]
  ], 18);
  const illumBase = markNamedPart(makeMesh('scope_illuminator_housing', illumBaseGeo, matTrim));
  illumBase.position.set(0, L.baseTopY, L.opticalZ);
  animGroup.add(illumBase);
  illumBaseGeo.dispose();

  const illumCoreGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.040 * S, 0.014 * S], [0, 0.018 * S]
  ], 16);
  const illumCore = makeMesh('scope_illuminator_led', illumCoreGeo, matGlow, false);
  illumCore.position.set(0, L.baseTopY + 0.048 * S, L.opticalZ);
  animGroup.add(illumCore);
  illumCoreGeo.dispose();

  const illumGlassGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.044 * S, 0.012 * S], [0.028 * S, 0.024 * S], [0, 0.028 * S]
  ], 16);
  const illumGlass = makeMesh('scope_illuminator_lens', illumGlassGeo, matGlass, false);
  illumGlass.position.set(0, L.baseTopY + 0.050 * S, L.opticalZ);
  animGroup.add(illumGlass);
  illumGlassGeo.dispose();

  // 3. Sculpted Ergonomic C-Arm Spine & Coaxial Focus Knobs
  const armPoints = [
    [0, L.baseTopY - 0.025 * S, L.spineZ + 0.03 * S],
    [0, L.baseTopY + L.colH * 0.22, L.spineZ - 0.025 * S],
    [0, L.baseTopY + L.colH * 0.56, L.spineZ - 0.035 * S],
    [0, L.baseTopY + L.colH * 0.84, L.spineZ + 0.035 * S],
    [0, L.headY - 0.02 * S, L.opticalZ - 0.02 * S]
  ];
  const armRadii = [0.068 * S, 0.058 * S, 0.054 * S, 0.058 * S, 0.062 * S];
  const armGeo = makeTaperedTube(armPoints, armRadii, 22, 12, {
    profile: 'rect', aspect: 1.12, squareness: 0.68, widthHint: [1, 0, 0]
  });
  const armMesh = markNamedPart(makeMesh('scope_c_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  // Accent Grip Collar & Rear Cooling Ribs on C-Arm
  const armAccentGeo = makeRoundedBox(0.118 * S, 0.055 * S, 0.102 * S, 0.016 * S, 2, 2.5);
  const armAccent = makeMesh('scope_arm_collar', armAccentGeo, matAccent);
  armAccent.position.set(0, L.baseTopY + L.colH * 0.10, L.spineZ + 0.012 * S);
  animGroup.add(armAccent);
  armAccentGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`scope_rear_rib_${ri + 1}`, ribGeo, matMetal);
    rib.position.set(0, L.baseTopY + L.colH * (0.34 + ri * 0.14), L.spineZ - 0.082 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Coaxial Coarse + Fine Focus Knobs (Left & Right of Lower C-Arm)
  const focusY = L.baseTopY + L.colH * 0.25;
  const focusZ = L.spineZ - 0.018 * S;
  const focusAxle = makeStrutBetween(
    'scope_focus_axle',
    [-0.125 * S, focusY, focusZ],
    [0.125 * S, focusY, focusZ],
    0.018 * S, matMetal, { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(focusAxle);

  const rKnobCoarse = 0.056 * S;
  const rKnobFine = 0.036 * S;
  const coarseGeo = makeLatheProfile([
    [0, 0], [rKnobCoarse, 0], [rKnobCoarse, 0.030 * S], [rKnobCoarse * 0.90, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const fineGeo = makeLatheProfile([
    [0, 0], [rKnobFine, 0], [rKnobFine, 0.024 * S], [rKnobFine * 0.86, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.018 * S, 0.008 * S], [0, 0.010 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const coarse = markNamedPart(makeMesh(`scope_focus_coarse_${tag}`, coarseGeo, matTrim));
    coarse.rotation.z = -sx * Math.PI * 0.5;
    coarse.position.set(sx * 0.072 * S, focusY, focusZ);
    animGroup.add(coarse);

    const fine = makeMesh(`scope_focus_fine_${tag}`, fineGeo, matMetal);
    fine.rotation.z = -sx * Math.PI * 0.5;
    fine.position.set(sx * 0.106 * S, focusY, focusZ);
    animGroup.add(fine);

    const cap = makeMesh(`scope_focus_cap_${tag}`, capGeo, matAccent);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * 0.132 * S, focusY, focusZ);
    animGroup.add(cap);
  }
  coarseGeo.dispose(); fineGeo.dispose(); capGeo.dispose();

  // 4. Mechanical Stage, Abbe Condenser, Clips & Illuminated Specimen Slide
  const railGeo = makeRoundedBox(0.076 * S, L.colH * 0.44, 0.056 * S, 0.010 * S, 2, 2.5);
  const stageRail = makeMesh('scope_stage_rail', railGeo, matMetal);
  stageRail.position.set(0, L.stageY - 0.02 * S, L.spineZ + 0.055 * S);
  animGroup.add(stageRail);
  railGeo.dispose();

  const stageArmBridge = makeStrutBetween(
    'scope_stage_carrier',
    [0, L.stageY - 0.012 * S, L.spineZ + 0.04 * S],
    [0, L.stageY - 0.012 * S, L.opticalZ - 0.06 * S],
    0.028 * S, matTrim, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(stageArmBridge);

  const stageDeckGeo = makeRecessedPanel(L.stageW, L.stageH, L.stageD, 0.028 * S, 0.008 * S, 0.006 * S, { upAxis: '+y' });
  const stageDeck = markNamedPart(makeMesh('scope_mechanical_stage', stageDeckGeo, matTrim));
  stageDeck.position.set(0, L.stageY, L.opticalZ);
  animGroup.add(stageDeck);
  stageDeckGeo.dispose();

  const apertureRingGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 18);
  const apertureRing = makeMesh('scope_stage_aperture_ring', apertureRingGeo, matMetal);
  apertureRing.rotation.x = Math.PI * 0.5;
  apertureRing.position.set(0, L.stageY + L.stageH * 0.5 - 0.003 * S, L.opticalZ);
  animGroup.add(apertureRing);
  apertureRingGeo.dispose();

  // Sub-Stage Abbe Condenser & Iris Lever
  const condGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.050 * S, 0.024 * S], [0.054 * S, 0.058 * S], [0, 0.058 * S]
  ], 16);
  const condenser = markNamedPart(makeMesh('scope_abbe_condenser', condGeo, matTrim));
  condenser.position.set(0, L.stageY - L.stageH * 0.5 - 0.052 * S, L.opticalZ);
  animGroup.add(condenser);
  condGeo.dispose();

  const irisLever = makeStrutBetween(
    'scope_iris_lever',
    [0.036 * S, L.stageY - L.stageH * 0.5 - 0.028 * S, L.opticalZ + 0.01 * S],
    [0.095 * S, L.stageY - L.stageH * 0.5 - 0.032 * S, L.opticalZ + 0.035 * S],
    0.006 * S, matMetal, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
  );
  animGroup.add(irisLever);

  // Coaxial X/Y Stage Control Assembly (Asymmetric Focal Detail on -X)
  const xyX = -L.stageW * 0.5 - 0.028 * S;
  const xyZ = L.opticalZ - 0.055 * S;
  makeStrutBetween(
    'scope_xy_bracket',
    [-L.stageW * 0.44, L.stageY - 0.004 * S, xyZ],
    [xyX, L.stageY - 0.004 * S, xyZ],
    0.012 * S, matMetal, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'scope_xy_shaft',
    [xyX, L.stageY - 0.004 * S, xyZ],
    [xyX, L.stageY - 0.13 * S, xyZ],
    0.009 * S, matMetal, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );
  const xyKnobGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.024 * S], [0.019 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const xyUpper = makeMesh('scope_xy_knob_upper', xyKnobGeo, matTrim);
  xyUpper.position.set(xyX, L.stageY - 0.092 * S, xyZ);
  const xyLower = makeMesh('scope_xy_knob_lower', xyKnobGeo, matMetal);
  xyLower.position.set(xyX, L.stageY - 0.132 * S, xyZ);
  animGroup.add(xyUpper, xyLower);
  xyKnobGeo.dispose();

  // Specimen Glass Slide, Spring Clips & Illuminated Core Sample
  const slideY = L.stageY + L.stageH * 0.5 + 0.004 * S;
  const slideGeo = makeRoundedBox(0.16 * S, 0.009 * S, 0.064 * S, 0.002 * S, 1, 2.2);
  const slideMesh = markNamedPart(makeMesh('scope_specimen_slide', slideGeo, matGlass, false));
  slideMesh.position.set(0, slideY, L.opticalZ);
  animGroup.add(slideMesh);
  slideGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, slideY + 0.007 * S, L.opticalZ], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const sampleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.006 * S], [0, 0.007 * S]
  ], 14);
  corePivot.add(makeMesh('scope_specimen_culture', sampleGeo, matGlow, false));
  sampleGeo.dispose();

  const clipPinGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.018 * S], [0, 0.020 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clipPts = [
      [sx * 0.072 * S, slideY + 0.004 * S, L.opticalZ - 0.088 * S],
      [sx * 0.068 * S, slideY + 0.016 * S, L.opticalZ - 0.044 * S],
      [sx * 0.056 * S, slideY + 0.008 * S, L.opticalZ + 0.008 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, [0.007 * S, 0.006 * S, 0.005 * S], 10, 8, {
      profile: 'strap', widthHint: [1, 0, 0]
    });
    animGroup.add(makeMesh(`scope_stage_clip_${tag}`, clipGeo, matMetal));
    clipGeo.dispose();

    const pin = makeMesh(`scope_clip_pin_${tag}`, clipPinGeo, matMetal);
    pin.position.set(sx * 0.072 * S, L.stageY + L.stageH * 0.5 - 0.004 * S, L.opticalZ - 0.088 * S);
    animGroup.add(pin);
  }
  clipPinGeo.dispose();

  // 5. Revolving Objective Nosepiece Turret (ring_1_pivot)
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.turretY, L.opticalZ], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rTurret = 0.082 * S;
  const turretGeo = makeLatheProfile([
    [0, -0.024 * S], [rTurret * 0.84, -0.024 * S], [rTurret, -0.008 * S],
    [rTurret, 0.018 * S], [rTurret * 0.78, 0.032 * S], [0, 0.032 * S]
  ], 20);
  ringPivot.add(markNamedPart(makeMesh('scope_revolving_nosepiece', turretGeo, matTrim)));
  turretGeo.dispose();

  const turretRingGeo = new THREE.TorusGeometry(rTurret * 0.96, 0.008 * S, 8, 20);
  const turretRing = makeMesh('scope_nosepiece_knurl', turretRingGeo, matMetal);
  turretRing.rotation.x = Math.PI * 0.5;
  turretRing.position.y = 0.004 * S;
  ringPivot.add(turretRing);
  turretRingGeo.dispose();

  for (let oi = 0; oi < L.objectiveCount; oi++) {
    const az = (oi / L.objectiveCount) * Math.PI * 2;
    const isActive = oi === 0;
    const objLen = (isActive ? 0.118 : (0.088 + (oi % 3) * 0.014)) * S;
    const rObj = 0.019 * S;
    const objGroup = new THREE.Group();
    objGroup.name = `scope_objective_slot_${oi + 1}`;

    const radialOff = isActive ? 0.026 * S : 0.044 * S;
    objGroup.position.set(Math.sin(az) * radialOff, -0.014 * S, Math.cos(az) * radialOff);
    if (!isActive) {
      objGroup.rotation.order = 'YXZ';
      objGroup.rotation.y = az;
      objGroup.rotation.x = -0.34;
    }

    const barrelGeo = makeLatheProfile([
      [0, -objLen], [rObj * 0.62, -objLen], [rObj * 0.72, -objLen + 0.022 * S],
      [rObj, -objLen + 0.038 * S], [rObj, 0.012 * S], [0, 0.012 * S]
    ], 14);
    objGroup.add(makeMesh(`scope_objective_barrel_${oi + 1}`, barrelGeo, matMetal));
    barrelGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, -objLen * 0.44], [rObj * 1.08, -objLen * 0.44],
      [rObj * 1.08, -objLen * 0.28], [0, -objLen * 0.28]
    ], 14);
    objGroup.add(makeMesh(`scope_objective_band_${oi + 1}`, bandGeo, objBandMats[oi % objBandMats.length]));
    bandGeo.dispose();

    const tipLensGeo = makeLatheProfile([
      [0, -objLen - 0.004 * S], [rObj * 0.48, -objLen - 0.002 * S], [rObj * 0.48, -objLen + 0.004 * S], [0, -objLen + 0.004 * S]
    ], 12);
    objGroup.add(makeMesh(`scope_objective_lens_${oi + 1}`, tipLensGeo, matGlass, false));
    tipLensGeo.dispose();

    ringPivot.add(objGroup);
  }

  // 6. Optical Prism Head & Binocular / Monocular Eyepieces
  const neckGeo = makeLatheProfile([
    [0, -0.022 * S], [0.062 * S, -0.022 * S], [0.068 * S, 0.024 * S],
    [0.064 * S, 0.072 * S], [0, 0.072 * S]
  ], 18);
  const headNeck = makeMesh('scope_head_collar', neckGeo, matMetal);
  headNeck.position.set(0, L.turretY + 0.038 * S, L.opticalZ);
  animGroup.add(headNeck);
  neckGeo.dispose();

  const prismGeo = makeRoundedBox(0.16 * S, 0.135 * S, 0.21 * S, 0.034 * S, {
    segments: 3, smoothness: roleProfile.smoothness, taper: 0.90
  });
  const prismHead = markNamedPart(makeMesh('scope_prism_head', prismGeo, matBody));
  prismHead.position.set(0, L.headY + 0.032 * S, L.opticalZ + 0.015 * S);
  prismHead.rotation.x = -0.32;
  animGroup.add(prismHead);
  prismGeo.dispose();

  // Top-Down Inspection Cap & Trim Ring
  const topCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0, 0.018 * S]
  ], 16);
  const topCap = makeMesh('scope_head_top_cap', topCapGeo, matMetal);
  topCap.position.set(0, L.headY + 0.095 * S, L.opticalZ - 0.010 * S);
  topCap.rotation.x = -0.32;
  animGroup.add(topCap);
  topCapGeo.dispose();

  const rEyepiece = 0.026 * S;
  const eyeTubeGeo = makeLatheProfile([
    [0, -0.02 * S], [rEyepiece, -0.02 * S], [rEyepiece, 0.145 * S],
    [rEyepiece * 1.18, 0.155 * S], [rEyepiece * 1.18, 0.175 * S], [0, 0.175 * S]
  ], 16);
  const eyeCupGeo = makeLatheProfile([
    [0, 0], [rEyepiece * 1.24, 0], [rEyepiece * 1.38, 0.030 * S],
    [rEyepiece * 1.28, 0.038 * S], [rEyepiece * 0.92, 0.032 * S], [0, 0.022 * S]
  ], 16);
  const ocularLensGeo = makeLatheProfile([
    [0, 0], [rEyepiece * 0.88, 0], [rEyepiece * 0.86, 0.012 * S], [0, 0.016 * S]
  ], 14);

  if (L.isBinocular) {
    const sliderGeo = makeRoundedBox(0.185 * S, 0.062 * S, 0.088 * S, 0.022 * S, 2, 2.5);
    const slider = markNamedPart(makeMesh('scope_binocular_bridge', sliderGeo, matTrim));
    slider.position.set(0, L.headY + 0.072 * S, L.opticalZ + 0.095 * S);
    slider.rotation.x = 0.68;
    animGroup.add(slider);
    sliderGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const epGroup = new THREE.Group();
      epGroup.name = `scope_eyepiece_${tag}_group`;
      epGroup.position.set(sx * 0.056 * S, L.headY + 0.076 * S, L.opticalZ + 0.105 * S);
      epGroup.rotation.set(0.68, 0, -sx * 0.04);

      epGroup.add(markNamedPart(makeMesh(`scope_eyepiece_tube_${tag}`, eyeTubeGeo, matMetal)));
      const cup = makeMesh(`scope_eyepiece_cup_${tag}`, eyeCupGeo, matTrim);
      cup.position.y = 0.168 * S;
      epGroup.add(cup);
      const lens = makeMesh(`scope_ocular_lens_${tag}`, ocularLensGeo, matGlass, false);
      lens.position.y = 0.182 * S;
      epGroup.add(lens);
      animGroup.add(epGroup);
    }
  } else {
    const monoGroup = new THREE.Group();
    monoGroup.name = 'scope_monocular_group';
    monoGroup.position.set(0, L.headY + 0.078 * S, L.opticalZ + 0.075 * S);
    monoGroup.rotation.set(0.56, 0, 0);

    const monoCollarGeo = makeLatheProfile([
      [0, -0.01 * S], [0.044 * S, -0.01 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]
    ], 16);
    monoGroup.add(makeMesh('scope_monocular_collar', monoCollarGeo, matAccent));
    monoCollarGeo.dispose();

    const monoTube = markNamedPart(makeMesh('scope_eyepiece_monocular', eyeTubeGeo, matMetal));
    monoTube.position.y = 0.045 * S;
    monoGroup.add(monoTube);

    const cup = makeMesh('scope_eyepiece_cup_mono', eyeCupGeo, matTrim);
    cup.position.y = 0.213 * S;
    monoGroup.add(cup);

    const lens = makeMesh('scope_ocular_lens_mono', ocularLensGeo, matGlass, false);
    lens.position.y = 0.227 * S;
    monoGroup.add(lens);
    animGroup.add(monoGroup);
  }
  eyeTubeGeo.dispose(); eyeCupGeo.dispose(); ocularLensGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.topAnchorY, L.opticalZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('stage_specimen_slot', animGroup, [0, slideY + 0.008 * S, L.opticalZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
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