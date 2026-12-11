// Asset: laboratory_optical_scope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Persona: clinical_lab_pro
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
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'laboratory', 'microscope', 'optical', 'education', 'clinical', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above optical head for floating telemetry callouts or educational labels',
    slot_1: 'Specimen stage center under the active objective lens for slides or samples'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'vintage_brass', 'obsidian_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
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
    hasDigitalModule: {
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
      label: 'Clinical Pro Binocular',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.56, objectiveCount: 3, hasDigitalModule: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Student Scope',
      values: { colorway: 'clinical_white', accentColor: '', armHeight: 0.48, objectiveCount: 2, hasDigitalModule: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Research Trinocular Rig',
      values: { colorway: 'obsidian_lab', accentColor: '', armHeight: 0.68, objectiveCount: 4, hasDigitalModule: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Fluorescence Darkroom Mode',
      values: { colorway: 'obsidian_lab', accentColor: '#00E5FF', armHeight: 0.58, objectiveCount: 3, hasDigitalModule: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Brass Optical',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', armHeight: 0.60, objectiveCount: 4, hasDigitalModule: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dna_double_helix_stand',
    'laboratory_beaker_rack',
    'digital_centrifuge_unit',
    'atomic_orbital_model'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'vintage_brass', 'obsidian_lab'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armHeight = clamp(options.armHeight, 0.48, 0.68, 0.56);
  const objectiveCount = clampInt(options.objectiveCount, 2, 4, 3);
  const hasDigitalModule = options.hasDigitalModule !== undefined ? Boolean(options.hasDigitalModule) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armHeight, objectiveCount, hasDigitalModule, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#E8EEF4', rubber: '#2B313B', steel: '#B8C4D0', trim: '#2F6FD6', glow: '#00E5FF' },
    vintage_brass:  { body: '#D4A24C', rubber: '#332A24', steel: '#C8B99B', trim: '#8F6224', glow: '#FF9E2C' },
    obsidian_lab:   { body: '#363E4A', rubber: '#1F242C', steel: '#A8B5C4', trim: '#D4A24C', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const baseW = 0.52 * S;
  const baseH = 0.145 * S;
  const baseD = 0.64 * S;
  const baseTopY = footH + baseH;
  const opticZ = 0.08 * S;
  const spineZ = -0.20 * S;
  const armH = armHeight * S;
  const armW = 0.135 * S;
  const stageY = baseTopY + armH * 0.44;
  const stageH = 0.028 * S;
  const stageTopY = stageY + stageH * 0.5;
  const headBaseY = baseTopY + armH;
  const turretY = headBaseY - 0.055 * S;
  const topAnchorY = headBaseY + (hasDigitalModule ? 0.44 * S : 0.34 * S);

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    opticZ, spineZ, armH, armW, stageY, stageH, stageTopY,
    headBaseY, turretY, topAnchorY
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.10, hdrClearcoat: 0.58
  });
  const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_scope_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matTrim = makeMat('mat_scope_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: '#9BE0FA', roughness: 0.08, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_scope_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OPTICAL LAB-X', 28, 66, w - 160);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('1000X · LED', 28, 118, w - 160);
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#384659';
      ctx2d.fillRect(w - 118 + i * 18, 46, 12, 68);
    }
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matScreen = hasDigitalModule ? makeCanvasDecal('mat_scope_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#243548';
    ctx2d.lineWidth = 2;
    for (let g = 32; g < w; g += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(g, 0); ctx2d.lineTo(g, h); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.moveTo(0, g); ctx2d.lineTo(w, g); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.48, 56, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath(); ctx2d.arc(w * 0.46, h * 0.45, 16, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.beginPath(); ctx2d.arc(w * 0.58, h * 0.54, 10, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LIVE 400X', 18, h - 22, w - 36);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  }) : null;

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
    if (matByName.mat_scope_steel) matByName.mat_scope_steel.color.set(p.steel);
    if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scope_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_scope_glow, gHex, 1.45);
    }
    if (matByName.mat_scope_plaque_decal) {
      setDayEmissive(matByName.mat_scope_plaque_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_scope_plaque_decal, gHex, 1.15);
    }
    if (matByName.mat_scope_screen_decal) {
      setDayEmissive(matByName.mat_scope_screen_decal, gHex, 0.30);
      setNightEmissive(matByName.mat_scope_screen_decal, gHex, 1.25);
    }
  });

  // 1. Base Plinth, Leveling Feet, Front Telemetry Plaque & Rear Vent Panel
  const footGeo = makeRoundedBox(0.092 * S, L.footH, 0.092 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scope_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.38), L.footH * 0.5, sz * (L.baseD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.034 * S, 3, roleProfile.smoothness, 0.94);
  const baseMesh = markNamedPart(makeMesh('scope_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckGeo = makeRoundedBox(L.baseW * 0.84, 0.030 * S, L.baseD * 0.84, 0.012 * S, 2, roleProfile.smoothness);
  const deckMesh = makeMesh('scope_base_deck', deckGeo, matRubber);
  deckMesh.position.set(0, L.baseTopY + 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const controlBezelGeo = makeRoundedBox(0.28 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6);
  const controlBezel = markNamedPart(makeMesh('scope_control_bezel', controlBezelGeo, matRubber));
  mountOnBounds(controlBezel, baseMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  controlBezelGeo.dispose();
  mountSurfaceDecal('scope_control_plaque', controlBezel, matPlaque, [0.235 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearVentGeo = makeRecessedPanel(0.26 * S, 0.084 * S, 0.038 * S, 0.020 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('scope_rear_panel', rearVentGeo, matRubber));
  rearVent.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 + 0.010 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rockerGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  const powerRocker = makeMesh('scope_power_switch', rockerGeo, matTrim);
  powerRocker.position.set(0.065 * S, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.006 * S);
  powerRocker.rotation.x = 0.25;
  animGroup.add(powerRocker);
  rockerGeo.dispose();

  const dimmerGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.018 * S], [0.030 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const dimmerDial = markNamedPart(makeMesh('scope_dimmer_dial', dimmerGeo, matSteel));
  dimmerDial.rotation.z = -Math.PI * 0.5;
  dimmerDial.position.set(L.baseW * 0.5 - 0.010 * S, L.footH + L.baseH * 0.52, 0.14 * S);
  animGroup.add(dimmerDial);
  dimmerGeo.dispose();

  // 2. Sub-Stage Illuminator & Condenser
  const illumHousingGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.028 * S], [0.068 * S, 0.056 * S],
    [0.068 * S, 0.082 * S], [0.056 * S, 0.086 * S], [0, 0.086 * S]
  ], 20);
  const illumHousing = markNamedPart(makeMesh('scope_illuminator_housing', illumHousingGeo, matRubber));
  illumHousing.position.set(0, L.baseTopY + 0.012 * S, L.opticZ);
  animGroup.add(illumHousing);
  illumHousingGeo.dispose();

  const illumCoreGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.014 * S], [0.036 * S, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const illumCore = makeMesh('scope_illuminator_core', illumCoreGeo, matGlow, false);
  illumCore.position.set(0, L.baseTopY + 0.088 * S, L.opticZ);
  animGroup.add(illumCore);
  illumCoreGeo.dispose();

  const illumGlassGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.050 * S, 0.010 * S], [0.032 * S, 0.020 * S], [0, 0.024 * S]
  ], 16);
  const illumGlass = makeMesh('scope_illuminator_lens', illumGlassGeo, matGlass, false);
  illumGlass.position.set(0, L.baseTopY + 0.096 * S, L.opticZ);
  animGroup.add(illumGlass);
  illumGlassGeo.dispose();

  // 3. Sculpted C-Arm Spine & Rear Cooling Rib Detail
  const armPts2D = [
    [-0.12 * S, L.baseTopY - 0.025 * S],
    [-0.25 * S, L.baseTopY - 0.025 * S],
    [-0.28 * S, L.baseTopY + L.armH * 0.42],
    [-0.22 * S, L.headBaseY + 0.035 * S],
    [0.12 * S, L.headBaseY + 0.035 * S],
    [0.12 * S, L.headBaseY - 0.065 * S],
    [-0.08 * S, L.headBaseY - 0.075 * S],
    [-0.15 * S, L.baseTopY + L.armH * 0.42]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts2D, L.armW, 0.018 * S, {
    axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const armMesh = markNamedPart(makeMesh('scope_c_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  const spineTrimGeo = makeRoundedBox(0.048 * S, L.armH * 0.56, 0.036 * S, 0.010 * S, 2, 2.5);
  const spineTrim = makeMesh('scope_spine_trim', spineTrimGeo, matTrim);
  spineTrim.position.set(0, L.baseTopY + L.armH * 0.46, -0.265 * S);
  animGroup.add(spineTrim);
  spineTrimGeo.dispose();

  for (const sx of [-1, 1]) {
    const sidePlateGeo = makeRecessedPanel(0.024 * S, L.armH * 0.34, 0.078 * S, 0.014 * S, 0.010 * S, 0.004 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sidePlate = makeMesh(`scope_arm_panel_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matRubber);
    sidePlate.position.set(sx * (L.armW * 0.5 + 0.008 * S), L.baseTopY + L.armH * 0.52, -0.205 * S);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();
  }

  // 4. Coaxial Coarse & Fine Focus Knobs
  const focusY = L.baseTopY + L.armH * 0.28;
  const focusZ = -0.195 * S;
  animGroup.add(makeStrutBetween('scope_focus_axle', [-0.145 * S, focusY, focusZ], [0.145 * S, focusY, focusZ], 0.022 * S, matSteel));

  const coarseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.012 * S], [0.072 * S, 0.036 * S], [0.064 * S, 0.044 * S], [0, 0.044 * S]
  ], 20);
  const fineGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.010 * S], [0.044 * S, 0.030 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]
  ], 18);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const coarse = markNamedPart(makeMesh(`scope_focus_coarse_${tag}`, coarseGeo, matRubber));
    coarse.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    coarse.position.set(sx * (L.armW * 0.5 + 0.016 * S), focusY, focusZ);
    animGroup.add(coarse);

    const fine = makeMesh(`scope_focus_fine_${tag}`, fineGeo, matTrim);
    fine.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fine.position.set(sx * (L.armW * 0.5 + 0.056 * S), focusY, focusZ);
    animGroup.add(fine);
  }
  coarseGeo.dispose();
  fineGeo.dispose();

  // 5. Mechanical Specimen Stage, Glass Slide, Clips & Fluorescent Sample Core
  const stageBracketGeo = makeRoundedBox(0.11 * S, 0.048 * S, 0.14 * S, 0.010 * S, 2, 2.5);
  const stageBracket = makeMesh('scope_stage_bracket', stageBracketGeo, matSteel);
  stageBracket.position.set(0, L.stageY - 0.018 * S, -0.095 * S);
  animGroup.add(stageBracket);
  stageBracketGeo.dispose();

  const stageGeo = makeRoundedBox(0.34 * S, L.stageH, 0.32 * S, 0.008 * S, 2, 2.6);
  const stageMesh = markNamedPart(makeMesh('scope_stage_plate', stageGeo, matRubber));
  stageMesh.position.set(0, L.stageY, L.opticZ);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  const stageAperture = makeMesh('scope_stage_aperture_ring', new THREE.TorusGeometry(0.046 * S, 0.008 * S, 8, 20), matSteel);
  stageAperture.rotation.x = Math.PI * 0.5;
  stageAperture.position.set(0, L.stageTopY + 0.002 * S, L.opticZ);
  animGroup.add(stageAperture);

  const slideGeo = makeRoundedBox(0.19 * S, 0.008 * S, 0.072 * S, 0.002 * S, 1, 2.5);
  const slideMesh = markNamedPart(makeMesh('scope_specimen_slide', slideGeo, matGlass, false));
  slideMesh.position.set(0, L.stageTopY + 0.006 * S, L.opticZ);
  animGroup.add(slideMesh);
  slideGeo.dispose();

  const clipGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.088 * S, 0.002 * S, 1, 2.5);
  const clipStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clip = makeMesh(`scope_stage_clip_${tag}`, clipGeo, matSteel);
    clip.position.set(sx * 0.072 * S, L.stageTopY + 0.014 * S, L.opticZ - 0.014 * S);
    animGroup.add(clip);

    const stud = makeMesh(`scope_stage_stud_${tag}`, clipStudGeo, matTrim);
    stud.position.set(sx * 0.072 * S, L.stageTopY + 0.018 * S, L.opticZ - 0.056 * S);
    animGroup.add(stud);
  }
  clipGeo.dispose();
  clipStudGeo.dispose();

  // Asymmetric Right-Side Stage X-Y Vernier Drop Rod
  animGroup.add(makeStrutBetween(
    'scope_stage_vernier_rod',
    [-0.145 * S, L.stageY, L.opticZ - 0.06 * S],
    [-0.145 * S, L.stageY - 0.135 * S, L.opticZ - 0.06 * S],
    0.009 * S, matSteel
  ));
  const vernierKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.026 * S], [0.016 * S, 0.034 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const vernierKnob = makeMesh('scope_stage_vernier_knob', vernierKnobGeo, matRubber);
  vernierKnob.position.set(-0.145 * S, L.stageY - 0.165 * S, L.opticZ - 0.06 * S);
  animGroup.add(vernierKnob);
  vernierKnobGeo.dispose();

  // Glowing Fluorescent Specimen Core Pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stageTopY + 0.018 * S, L.opticZ], {
    role: 'energy_core', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
  }));
  const sampleCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const sampleCore = makeMesh('scope_specimen_core', sampleCoreGeo, matGlow, false);
  sampleCore.scale.set(1.2, 0.55, 1.2);
  corePivot.add(sampleCore);
  sampleCoreGeo.dispose();

  // 6. Revolving Objective Nosepiece Turret (ring_1_pivot)
  const turretPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.turretY, L.opticZ], {
    role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const turretDiscGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.094 * S, 0.016 * S], [0.086 * S, 0.036 * S], [0.062 * S, 0.052 * S], [0, 0.052 * S]
  ], 24);
  const turretDisc = markNamedPart(makeMesh('scope_turret_disc', turretDiscGeo, matRubber));
  turretDisc.position.set(0, -0.022 * S, 0);
  turretPivot.add(turretDisc);
  turretDiscGeo.dispose();

  const objLengths = [0.082 * S, 0.102 * S, 0.118 * S, 0.092 * S];
  const rObjRing = 0.050 * S;
  for (let i = 0; i < objectiveCount; i++) {
    const ang = (i / objectiveCount) * Math.PI * 2;
    const len = objLengths[i % objLengths.length];
    const objGroup = new THREE.Group();
    objGroup.name = `scope_objective_${i + 1}`;
    objGroup.position.set(Math.sin(ang) * rObjRing, -0.016 * S, Math.cos(ang) * rObjRing);
    objGroup.rotation.order = 'YXZ';
    objGroup.rotation.y = ang;
    objGroup.rotation.x = -0.22;

    const barrelGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, -len * 0.55], [0.017 * S, -len * 0.78], [0.013 * S, -len], [0, -len]
    ], 16);
    const barrelMesh = makeMesh(`scope_obj_barrel_${i + 1}`, barrelGeo, matSteel);
    objGroup.add(barrelMesh);
    barrelGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(0.0225 * S, 0.0045 * S, 8, 16);
    const bandMesh = makeMesh(`scope_obj_band_${i + 1}`, bandGeo, i === 0 ? matGlow : matTrim, i !== 0);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(0, -len * 0.34, 0);
    objGroup.add(bandMesh);
    bandGeo.dispose();

    const tipLensGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const tipLens = makeMesh(`scope_obj_lens_${i + 1}`, tipLensGeo, matGlass, false);
    tipLens.position.set(0, -len - 0.002 * S, 0);
    objGroup.add(tipLens);
    tipLensGeo.dispose();

    turretPivot.add(objGroup);
  }

  // 7. Optical Prism Head & Binocular Eyepiece Tubes
  const neckCollarGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.076 * S, 0.028 * S], [0.068 * S, 0.062 * S], [0, 0.062 * S]
  ], 20);
  const neckCollar = makeMesh('scope_head_collar', neckCollarGeo, matSteel);
  neckCollar.position.set(0, L.headBaseY + 0.010 * S, L.opticZ);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const prismHeadGeo = makeRoundedBox(0.24 * S, 0.135 * S, 0.27 * S, 0.026 * S, 3, roleProfile.smoothness, 0.92);
  const prismHead = markNamedPart(makeMesh('scope_prism_head', prismHeadGeo, matBody));
  prismHead.position.set(0, L.headBaseY + 0.115 * S, L.opticZ + 0.015 * S);
  prismHead.rotation.x = 0.20;
  animGroup.add(prismHead);
  prismHeadGeo.dispose();

  const eyeTubeGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.135 * S], [0.036 * S, 0.145 * S], [0.034 * S, 0.175 * S], [0, 0.175 * S]
  ], 18);
  const eyecupGeo = makeLatheProfile([
    [0, 0], [0.035 * S, 0], [0.042 * S, 0.026 * S], [0.038 * S, 0.038 * S], [0.026 * S, 0.030 * S], [0, 0.026 * S]
  ], 18);
  const ocularLensGeo = new THREE.SphereGeometry(0.024 * S, 12, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeGroup = new THREE.Group();
    eyeGroup.name = `scope_eyepiece_${tag}`;
    eyeGroup.position.set(sx * 0.062 * S, L.headBaseY + 0.165 * S, L.opticZ + 0.105 * S);
    eyeGroup.rotation.set(0.76, sx * 0.08, 0);

    const tube = markNamedPart(makeMesh(`scope_ocular_tube_${tag}`, eyeTubeGeo, matSteel));
    eyeGroup.add(tube);

    const cup = makeMesh(`scope_eyecup_${tag}`, eyecupGeo, matRubber);
    cup.position.set(0, 0.168 * S, 0);
    eyeGroup.add(cup);

    const lens = makeMesh(`scope_ocular_lens_${tag}`, ocularLensGeo, matGlass, false);
    lens.scale.set(1, 0.35, 1);
    lens.position.set(0, 0.194 * S, 0);
    eyeGroup.add(lens);

    animGroup.add(eyeGroup);
  }
  eyeTubeGeo.dispose();
  eyecupGeo.dispose();
  ocularLensGeo.dispose();

  const bridgeGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.5);
  const eyeBridge = makeMesh('scope_ocular_bridge', bridgeGeo, matTrim);
  eyeBridge.position.set(0, L.headBaseY + 0.178 * S, L.opticZ + 0.120 * S);
  animGroup.add(eyeBridge);
  bridgeGeo.dispose();

  // 8. Optional Digital Trinocular Camera & Side Telemetry Monitor
  if (hasDigitalModule && matScreen) {
    const photoTubeGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.038 * S, 0.088 * S], [0.046 * S, 0.105 * S], [0, 0.105 * S]
    ], 18);
    const photoTube = makeMesh('scope_trinocular_riser', photoTubeGeo, matSteel);
    photoTube.position.set(0, L.headBaseY + 0.165 * S, L.opticZ - 0.015 * S);
    animGroup.add(photoTube);
    photoTubeGeo.dispose();

    const camGeo = makeRoundedBox(0.145 * S, 0.105 * S, 0.145 * S, 0.022 * S, 2, 2.6);
    const camBody = markNamedPart(makeMesh('scope_camera_module', camGeo, matBody));
    camBody.position.set(0, L.headBaseY + 0.312 * S, L.opticZ - 0.015 * S);
    animGroup.add(camBody);
    camGeo.dispose();

    const camRing = makeMesh('scope_camera_trim_ring', new THREE.TorusGeometry(0.048 * S, 0.008 * S, 8, 20), matTrim);
    camRing.rotation.x = Math.PI * 0.5;
    camRing.position.set(0, L.headBaseY + 0.260 * S, L.opticZ - 0.015 * S);
    animGroup.add(camRing);

    const camLed = makeMesh('scope_camera_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    camLed.position.set(0.045 * S, L.headBaseY + 0.335 * S, L.opticZ + 0.056 * S);
    animGroup.add(camLed);

    const monY = L.baseTopY + L.armH * 0.68;
    const monX = 0.255 * S;
    const monZ = -0.145 * S;
    animGroup.add(makeStrutBetween(
      'scope_monitor_arm',
      [L.armW * 0.42, monY, -0.195 * S],
      [monX - 0.06 * S, monY, monZ - 0.01 * S],
      0.014 * S, matSteel
    ));

    const monGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.034 * S, 0.012 * S, 2, 2.6);
    const monHousing = markNamedPart(makeMesh('scope_telemetry_monitor', monGeo, matRubber));
    monHousing.position.set(monX, monY, monZ);
    animGroup.add(monHousing);
    monGeo.dispose();

    mountSurfaceDecal('scope_monitor_screen', monHousing, matScreen, [0.184 * S, 0.126 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.stageTopY + 0.012 * S, L.opticZ], [0, 0, 0], {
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