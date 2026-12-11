// Asset: antique_brass_microscope | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Victorian compound brass microscope with inclination trunnion hinge, revolving objective turret, and sub-stage mirror.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'antique_brass_microscope',
  name: 'Antique Brass Microscope',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_instrument', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['antique', 'brass', 'microscope', 'victorian', 'science', 'retro_tech', 'instrument', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Specimen stage center for glass slides, petri dishes, or glowing sample pickups',
    top_stack: 'Front mahogany plinth deck in front of the horseshoe base for small vials or slide boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_brass',
      options: ['victorian_brass', 'oxidized_verdigris', 'royal_mahogany']
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    objectiveCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSpecimenSlide: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Victorian Brass Hero',
      values: { colorway: 'victorian_brass', tubeHeight: 0.34, objectiveCount: 3, hasSpecimenSlide: true, tiltAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Scope',
      values: { colorway: 'oxidized_verdigris', tubeHeight: 0.26, objectiveCount: 2, hasSpecimenSlide: false, tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Observatory Scope',
      values: { colorway: 'royal_mahogany', tubeHeight: 0.42, objectiveCount: 4, hasSpecimenSlide: true, tiltAmount: 0.45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Night Lab',
      values: { colorway: 'victorian_brass', tubeHeight: 0.36, objectiveCount: 3, hasSpecimenSlide: true, tiltAmount: 0.35, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Upright Bare Stage',
      values: { colorway: 'royal_mahogany', tubeHeight: 0.30, objectiveCount: 4, hasSpecimenSlide: false, tiltAmount: 0.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_specimen_slide_box',
    'brass_apothecary_scale',
    'glass_reagent_bottle_rack',
    'vintage_brass_oil_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_brass', 'oxidized_verdigris', 'royal_mahogany'], 'victorian_brass');
  const tubeHeight = clamp(options.tubeHeight, 0.26, 0.42, 0.34);
  const objectiveCount = clampInt(options.objectiveCount, 2, 4, 3);
  const hasSpecimenSlide = options.hasSpecimenSlide !== undefined ? Boolean(options.hasSpecimenSlide) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, tubeHeight, objectiveCount, hasSpecimenSlide, tiltAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    victorian_brass:    { brass: '#D4A24C', brassDark: '#8A6528', enamel: '#23272E', wood: '#6E3F24', felt: '#6B1E28', glow: '#FF9E2C' },
    oxidized_verdigris: { brass: '#B89852', brassDark: '#4E7A6E', enamel: '#2A3438', wood: '#5A4634', felt: '#264640', glow: '#00E5FF' },
    royal_mahogany:     { brass: '#E2B454', brassDark: '#7C4D25', enamel: '#281C1A', wood: '#5A2519', felt: '#1D3557', glow: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_brass;

  const S = scaleVal;
  const footH = 0.018 * S;
  const plinthW = 0.36 * S;
  const plinthH = 0.044 * S;
  const plinthD = 0.42 * S;
  const shoeH = 0.036 * S;
  const pillarZ = -0.088 * S;
  const pillarH = 0.125 * S;
  const trunnionY = footH + plinthH + shoeH + pillarH;
  const opticLocalZ = 0.118 * S;
  const stageLocalY = 0.056 * S;
  const stageW = 0.175 * S;
  const stageD = 0.175 * S;
  const stageThick = 0.014 * S;
  const rStageHole = 0.026 * S;
  const noseLocalY = stageLocalY + 0.115 * S;
  const tubeH = tubeHeight * S;
  const armTopY = noseLocalY + tubeH * 0.46;
  const mirrorLocalY = -0.036 * S;
  const rMirror = 0.044 * S;
  const rTube = 0.031 * S;
  const rCoarseWheel = 0.044 * S;
  const rFineWheel = 0.022 * S;
  const rTurret = 0.042 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, shoeH, pillarZ, pillarH, trunnionY,
    opticLocalZ, stageLocalY, stageW, stageD, stageThick, rStageHole,
    noseLocalY, tubeH, armTopY, mirrorLocalY, rMirror, rTube, rCoarseWheel, rFineWheel, rTurret
  });

  const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrassDark = makeMat('mat_scope_brass_dark', 'secondary_trim', {
    color: pal.brassDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matEnamel = makeMat('mat_scope_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.44, metalness: 0.24, hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.22
  });
  const matWood = makeMat('mat_scope_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matFelt = makeMat('mat_scope_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matMirror = makeMat('mat_scope_mirror', 'metal_hardware', {
    color: '#DCEAF2', roughness: 0.10, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
    if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
    if (matByName.mat_scope_brass_dark) matByName.mat_scope_brass_dark.color.set(p.brassDark);
    if (matByName.mat_scope_enamel) matByName.mat_scope_enamel.color.set(p.enamel);
    if (matByName.mat_scope_wood) matByName.mat_scope_wood.color.set(p.wood);
    if (matByName.mat_scope_felt) matByName.mat_scope_felt.color.set(p.felt);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_scope_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_scope_glow, p.glow, 1.45);
    }
  });

  // 1. Mahogany Display Plinth, Feet, Felt Inlay & Engraved Brass Nameplate
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, roleProfile.smoothness, 0.94);
  const plinthMesh = markNamedPart(makeMesh('microscope_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const feltGeo = makeRoundedBox(L.plinthW * 0.84, 0.008 * S, L.plinthD * 0.84, 0.003 * S, 1, 2.4);
  const feltPad = makeMesh('microscope_plinth_felt', feltGeo, matFelt);
  feltPad.position.set(0, L.footH + L.plinthH + 0.002 * S, 0);
  animGroup.add(feltPad);
  feltGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, L.footH * 0.45], [0.015 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`microscope_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('microscope_nameplate', plaqueGeo, matBrass));
  mountOnBounds(plaqueMesh, plinthMesh, '+z', 0.006 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_scope_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F8DE94';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL OPTICS 1889', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('microscope_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.142 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 2. Cast-Iron Victorian Horseshoe Base (axis: 'y', v > 0 -> -Z heel, v < 0 -> +Z open toes)
  const horseshoePts = [
    [-0.088 * S, -0.132 * S],
    [-0.122 * S, -0.055 * S],
    [-0.108 * S,  0.075 * S],
    [-0.055 * S,  0.136 * S],
    [ 0.055 * S,  0.136 * S],
    [ 0.108 * S,  0.075 * S],
    [ 0.122 * S, -0.055 * S],
    [ 0.088 * S, -0.132 * S],
    [ 0.054 * S, -0.126 * S],
    [ 0.068 * S, -0.042 * S],
    [ 0.048 * S,  0.048 * S],
    [-0.048 * S,  0.048 * S],
    [-0.068 * S, -0.042 * S],
    [-0.054 * S, -0.126 * S]
  ];
  const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horseshoePts, L.shoeH, 0.007 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const shoeMesh = markNamedPart(makeMesh('microscope_horseshoe', shoeGeo, matEnamel));
  shoeMesh.position.set(0, L.footH + L.plinthH + L.shoeH * 0.5 + 0.002 * S, 0);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const toeCapGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const toeCap = makeMesh(`microscope_toe_rivet_${sx > 0 ? 'l' : 'r'}`, toeCapGeo, matBrass);
    toeCap.position.set(sx * 0.072 * S, L.footH + L.plinthH + L.shoeH + 0.005 * S, 0.118 * S);
    animGroup.add(toeCap);
  }
  toeCapGeo.dispose();

  // 3. Twin Trunnion Pillar Cheeks & Inclination Hinge Axle
  const pillarBaseY = L.footH + L.plinthH + L.shoeH - 0.004 * S;
  const pillarBaseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.048 * S, 0.022 * S], [0.036 * S, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const pillarPedestal = makeMesh('microscope_pillar_pedestal', pillarBaseGeo, matBrassDark);
  pillarPedestal.position.set(0, pillarBaseY, L.pillarZ);
  animGroup.add(pillarPedestal);
  pillarBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.pillarH + 0.018 * S, 0.048 * S, 0.007 * S, 2, 2.5, 0.86));
  const pillarL = markNamedPart(makeMesh('microscope_pillar_l', cheekGeo, matBrass));
  pillarL.position.set(0.024 * S, pillarBaseY + L.pillarH * 0.5 + 0.008 * S, L.pillarZ);
  const pillarR = markNamedPart(makeMesh('microscope_pillar_r', cheekGeo, matBrass));
  pillarR.position.set(-0.024 * S, pillarBaseY + L.pillarH * 0.5 + 0.008 * S, L.pillarZ);
  animGroup.add(pillarL, pillarR);
  cheekGeo.dispose();

  makeStrutBetween('microscope_trunnion_axle', [-0.048 * S, L.trunnionY, L.pillarZ], [0.048 * S, L.trunnionY, L.pillarZ], 0.011 * S, matBrassDark, {
    embed: 0.006 * S, radialSeg: 10, parent: animGroup
  });

  const trunnionKnobGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tKnob = makeMesh(`microscope_trunnion_knob_${sx > 0 ? 'l' : 'r'}`, trunnionKnobGeo, matBrass);
    tKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    tKnob.position.set(sx * 0.036 * S, L.trunnionY, L.pillarZ);
    animGroup.add(tKnob);
  }
  trunnionKnobGeo.dispose();

  // 4. Articulated Upper Assembly (Zeroed Rest Pose `lever_pivot` + Preview `arm_tilt_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, L.pillarZ], {
    role: 'inclination_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 5] },
    defaultOpenRatio: tiltAmount
  }));
  const armOffset = makeOffsetGroup(leverPivot, 'arm_tilt_offset', { rot: [-tiltAmount * 0.52, 0, 0] });

  // 4a. Sweeping Victorian Brass C-Arm
  const armPath = [
    [0, -0.010 * S, 0],
    [0,  0.035 * S, -0.028 * S],
    [0,  0.105 * S, -0.056 * S],
    [0,  0.195 * S, -0.052 * S],
    [0,  L.armTopY - 0.018 * S, -0.012 * S],
    [0,  L.armTopY, L.opticLocalZ - 0.038 * S]
  ];
  const armRadii = [0.019 * S, 0.021 * S, 0.020 * S, 0.019 * S, 0.018 * S, 0.017 * S];
  const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPath, armRadii, 24, 10, {
    profile: 'rect', squareness: 0.72, aspect: 1.45, normalHint: [0, 0, 1], widthHint: [1, 0, 0], capEnds: true
  }));
  const armMesh = markNamedPart(makeMesh('microscope_c_arm', armGeo, matBrass));
  armOffset.add(armMesh);
  armGeo.dispose();

  // Back-3/4 decorative brass spine crest & side collar bosses on C-arm
  const spineCrestGeo = makeRoundedBox(0.014 * S, 0.12 * S, 0.016 * S, 0.005 * S, 2, 2.4);
  const spineCrest = makeMesh('microscope_arm_spine', spineCrestGeo, matBrassDark);
  spineCrest.position.set(0, 0.145 * S, -0.072 * S);
  armOffset.add(spineCrest);
  spineCrestGeo.dispose();

  // 4b. Sub-Stage Tail Rod & Articulated Gimbal Mirror (`mirror_pivot`)
  makeStrutBetween('microscope_tail_rod', [0, -0.005 * S, 0.004 * S], [0, L.mirrorLocalY, L.opticLocalZ], [0.011 * S, 0.009 * S], matBrassDark, {
    embed: 0.010 * S, radialSeg: 10, parent: armOffset
  });

  const mirrorPivot = markNamedPart(mountPivotAtLocal('mirror_pivot', armOffset, [0, L.mirrorLocalY, L.opticLocalZ], {
    role: 'mirror_gimbal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const mirrorOffset = makeOffsetGroup(mirrorPivot, 'mirror_tilt_offset', { rot: [0.52, 0, 0] });

  const mirrorBezelGeo = makeLatheProfile([
    [0, -0.009 * S], [L.rMirror * 0.92, -0.009 * S], [L.rMirror, -0.003 * S],
    [L.rMirror, 0.008 * S], [L.rMirror * 0.88, 0.010 * S], [L.rMirror * 0.84, 0.004 * S], [0, 0.002 * S]
  ], 18);
  const mirrorBezel = markNamedPart(makeMesh('microscope_mirror_bezel', mirrorBezelGeo, matBrass));
  mirrorOffset.add(mirrorBezel);
  mirrorBezelGeo.dispose();

  const mirrorDiscGeo = makeLatheProfile([
    [0, 0.002 * S], [L.rMirror * 0.82, 0.004 * S], [L.rMirror * 0.82, 0.007 * S], [0, 0.005 * S]
  ], 16);
  const mirrorDisc = makeMesh('microscope_mirror_glass', mirrorDiscGeo, matMirror);
  mirrorOffset.add(mirrorDisc);
  mirrorDiscGeo.dispose();

  const lampRingGeo = new THREE.TorusGeometry(L.rMirror * 0.62, 0.0045 * S, 8, 18);
  const lampRing = makeMesh('microscope_condenser_glow', lampRingGeo, matGlow, false);
  lampRing.rotation.x = Math.PI * 0.5;
  lampRing.position.set(0, 0.009 * S, 0);
  mirrorOffset.add(lampRing);
  lampRingGeo.dispose();

  // 4c. Stage Support Bracket, Perforated Mechanical Stage & Clips
  makeStrutBetween('microscope_stage_bracket', [0, L.stageLocalY - 0.012 * S, -0.025 * S], [0, L.stageLocalY - 0.006 * S, L.opticLocalZ - 0.032 * S], 0.014 * S, matBrassDark, {
    embed: 0.012 * S, radialSeg: 10, parent: armOffset
  });

  const hw = L.stageW * 0.5;
  const hd = L.stageD * 0.5;
  const stageOuter = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
  const holeSegs = 12;
  const stageHole = [];
  for (let i = 0; i < holeSegs; i++) {
    const a = (i / holeSegs) * Math.PI * 2;
    stageHole.push([Math.cos(a) * L.rStageHole, Math.sin(a) * L.rStageHole]);
  }
  const stageGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stageOuter, L.stageThick, 0.003 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1, holes: [stageHole]
  }));
  const stageMesh = markNamedPart(makeMesh('microscope_stage', stageGeo, matEnamel));
  stageMesh.position.set(0, L.stageLocalY, L.opticLocalZ);
  armOffset.add(stageMesh);
  stageGeo.dispose();

  const condenserGeo = makeLatheProfile([
    [0, 0], [L.rStageHole * 1.45, 0], [L.rStageHole * 1.55, 0.012 * S], [L.rStageHole * 1.25, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const condenserRing = makeMesh('microscope_substage_condenser', condenserGeo, matBrassDark);
  condenserRing.position.set(0, L.stageLocalY - L.stageThick * 0.5 - 0.020 * S, L.opticLocalZ);
  armOffset.add(condenserRing);
  condenserGeo.dispose();

  const clipGeo = makeRoundedBox(0.012 * S, 0.005 * S, 0.068 * S, 0.002 * S, 1, 2.4);
  const clipKnobGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`microscope_stage_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
    clip.position.set(sx * 0.044 * S, L.stageLocalY + L.stageThick * 0.5 + 0.006 * S, L.opticLocalZ - 0.010 * S);
    clip.rotation.y = sx * 0.14;
    armOffset.add(clip);

    const clipKnob = makeMesh(`microscope_clip_post_${sx > 0 ? 'l' : 'r'}`, clipKnobGeo, matBrass);
    clipKnob.position.set(sx * 0.048 * S, L.stageLocalY + L.stageThick * 0.5 + 0.008 * S, L.opticLocalZ - 0.042 * S);
    armOffset.add(clipKnob);
  }
  clipGeo.dispose();
  clipKnobGeo.dispose();

  // Vernier stage micrometer screws on right side (-X)
  makeStrutBetween('microscope_vernier_screw', [-hw + 0.005 * S, L.stageLocalY, L.opticLocalZ + 0.032 * S], [-hw - 0.036 * S, L.stageLocalY, L.opticLocalZ + 0.032 * S], 0.006 * S, matBrass, {
    embed: 0.004 * S, radialSeg: 8, parent: armOffset
  });
  const vernierKnob = makeMesh('microscope_vernier_knob', makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.5), matBrassDark);
  vernierKnob.position.set(-hw - 0.038 * S, L.stageLocalY, L.opticLocalZ + 0.032 * S);
  armOffset.add(vernierKnob);

  if (hasSpecimenSlide) {
    const slideGeo = makeRoundedBox(0.115 * S, 0.004 * S, 0.042 * S, 0.0015 * S, 1, 2.2);
    const slideMesh = markNamedPart(makeMesh('microscope_specimen_slide', slideGeo, matGlass, false));
    slideMesh.position.set(0, L.stageLocalY + L.stageThick * 0.5 + 0.003 * S, L.opticLocalZ);
    armOffset.add(slideMesh);
    slideGeo.dispose();

    const cellGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.015 * S, 0.0045 * S], [0, 0.006 * S]
    ], 12);
    const cellMesh = makeMesh('microscope_specimen_cell', cellGeo, matGlow, false);
    cellMesh.position.set(0, L.stageLocalY + L.stageThick * 0.5 + 0.0045 * S, L.opticLocalZ);
    armOffset.add(cellMesh);
    cellGeo.dispose();
  }

  // 4d. Rack-and-Pinion Focus Block, Coarse Knurled Wheels & Fine Micrometer Drums
  const focusBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.095 * S, 0.056 * S, 0.009 * S, 2, 2.5));
  const focusBlock = markNamedPart(makeMesh('microscope_focus_block', focusBlockGeo, matBrassDark));
  focusBlock.position.set(0, L.armTopY, L.opticLocalZ - 0.042 * S);
  armOffset.add(focusBlock);
  focusBlockGeo.dispose();

  const rackSpineGeo = makeRoundedBox(0.016 * S, L.tubeH * 0.52, 0.016 * S, 0.004 * S, 1, 2.4);
  const rackSpine = makeMesh('microscope_rack_spine', rackSpineGeo, matBrass);
  rackSpine.position.set(0, L.armTopY + 0.010 * S, L.opticLocalZ - L.rTube - 0.004 * S);
  armOffset.add(rackSpine);
  rackSpineGeo.dispose();

  makeStrutBetween('microscope_coarse_axle', [-0.068 * S, L.armTopY, L.opticLocalZ - 0.046 * S], [0.068 * S, L.armTopY, L.opticLocalZ - 0.046 * S], 0.009 * S, matBrass, {
    embed: 0.006 * S, radialSeg: 10, parent: armOffset
  });

  const coarseCogPts = makeCogPoints(22, L.rCoarseWheel, L.rCoarseWheel * 0.90, 0.55);
  const coarseWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coarseCogPts, 0.015 * S, 0.003 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const wheelHubGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const cWheel = markNamedPart(makeMesh(`microscope_coarse_wheel_${sx > 0 ? 'l' : 'r'}`, coarseWheelGeo, matBrass));
    cWheel.position.set(sx * 0.064 * S, L.armTopY, L.opticLocalZ - 0.046 * S);
    armOffset.add(cWheel);

    const hub = makeMesh(`microscope_coarse_hub_${sx > 0 ? 'l' : 'r'}`, wheelHubGeo, matBrassDark);
    hub.position.set(sx * 0.072 * S, L.armTopY, L.opticLocalZ - 0.046 * S);
    armOffset.add(hub);
  }
  coarseWheelGeo.dispose();
  wheelHubGeo.dispose();

  const fineDrumGeo = makeLatheProfile([
    [0, 0], [L.rFineWheel, 0], [L.rFineWheel, 0.014 * S], [L.rFineWheel * 0.72, 0.020 * S], [0, 0.020 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const fDrum = makeMesh(`microscope_fine_wheel_${sx > 0 ? 'l' : 'r'}`, fineDrumGeo, matBrassDark);
    fDrum.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fDrum.position.set(sx * 0.026 * S, L.armTopY - 0.056 * S, L.opticLocalZ - 0.066 * S);
    armOffset.add(fDrum);
  }
  fineDrumGeo.dispose();

  // 4e. Main Stepped Brass Optical Body Tube, Drawtube & Huygenian Eyepiece
  const tubeProfile = [
    [0, 0],
    [L.rTube * 0.78, 0],
    [L.rTube * 0.88, 0.018 * S],
    [L.rTube * 1.06, 0.026 * S],
    [L.rTube * 1.06, 0.042 * S],
    [L.rTube * 0.96, 0.048 * S],
    [L.rTube * 0.96, L.tubeH * 0.66],
    [L.rTube * 1.08, L.tubeH * 0.68],
    [L.rTube * 1.08, L.tubeH * 0.73],
    [L.rTube * 0.80, L.tubeH * 0.75],
    [L.rTube * 0.80, L.tubeH * 0.90],
    [L.rTube * 1.12, L.tubeH * 0.94],
    [L.rTube * 1.16, L.tubeH],
    [L.rTube * 0.72, L.tubeH],
    [0, L.tubeH - 0.006 * S]
  ];
  const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile(tubeProfile, 22));
  const tubeMesh = markNamedPart(makeMesh('microscope_body_tube', tubeGeo, matBrass));
  tubeMesh.position.set(0, L.noseLocalY, L.opticLocalZ);
  armOffset.add(tubeMesh);
  tubeGeo.dispose();

  const eyeCupGeo = makeLatheProfile([
    [0, 0], [L.rTube * 1.16, 0], [L.rTube * 1.22, 0.012 * S], [L.rTube * 0.92, 0.016 * S], [0, 0.012 * S]
  ], 18);
  const eyeCup = markNamedPart(makeMesh('microscope_eyepiece_rim', eyeCupGeo, matEnamel));
  eyeCup.position.set(0, L.noseLocalY + L.tubeH - 0.002 * S, L.opticLocalZ);
  armOffset.add(eyeCup);
  eyeCupGeo.dispose();

  const ocularLensGeo = new THREE.SphereGeometry(L.rTube * 0.68, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const ocularLens = makeMesh('microscope_ocular_lens', ocularLensGeo, matGlass, false);
  ocularLens.scale.set(1, 0.35, 1);
  ocularLens.position.set(0, L.noseLocalY + L.tubeH + 0.008 * S, L.opticLocalZ);
  armOffset.add(ocularLens);
  ocularLensGeo.dispose();

  // 4f. Revolving Objective Nosepiece Turret (`turret_pivot`) & Variable Objective Lenses
  const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', armOffset, [0, L.noseLocalY + 0.004 * S, L.opticLocalZ], {
    role: 'objective_turret',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S], [L.rTurret * 0.85, -0.018 * S], [L.rTurret, -0.008 * S],
    [L.rTurret, 0.004 * S], [L.rTurret * 0.72, 0.012 * S], [0, 0.012 * S]
  ], 18));
  const turretMesh = markNamedPart(makeMesh('microscope_nosepiece', turretGeo, matBrassDark));
  turretPivot.add(turretMesh);
  turretGeo.dispose();

  const objLengths = [0.068 * S, 0.052 * S, 0.042 * S, 0.058 * S];
  for (let i = 0; i < objectiveCount; i++) {
    const objLen = objLengths[i % objLengths.length];
    const objProfile = [
      [0, -objLen], [0.007 * S, -objLen], [0.010 * S, -objLen * 0.65],
      [0.013 * S, -objLen * 0.25], [0.014 * S, 0], [0, 0]
    ];
    const objGeo = bakeConvexEdgeHighlight(makeLatheProfile(objProfile, 12));
    const objMesh = makeMesh(`microscope_objective_${i + 1}`, objGeo, i === 0 ? matBrass : matBrassDark);
    const tipGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const tipLens = makeMesh(`microscope_objective_lens_${i + 1}`, tipGeo, matGlass, false);

    if (i === 0) {
      objMesh.position.set(0, -0.014 * S, 0);
      tipLens.position.set(0, -0.014 * S - objLen, 0);
    } else {
      const ang = ((i - 1) / Math.max(1, objectiveCount - 1)) * Math.PI * 1.4 - Math.PI * 0.7;
      const radOff = L.rTurret * 0.56;
      const ox = Math.sin(ang) * radOff;
      const oz = Math.cos(ang) * radOff;
      objMesh.position.set(ox, -0.012 * S, oz);
      objMesh.rotation.set(-Math.cos(ang) * 0.28, 0, Math.sin(ang) * 0.28);
      tipLens.position.set(
        ox + Math.sin(ang) * (objLen * 0.28),
        -0.012 * S - objLen * 0.96,
        oz + Math.cos(ang) * (objLen * 0.28)
      );
    }
    turretPivot.add(objMesh, tipLens);
    objGeo.dispose();
    tipGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('slot_1', armOffset, [0, L.stageLocalY + L.stageThick * 0.5 + 0.005 * S, L.opticLocalZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.plinthH + 0.005 * S, 0.168 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, shoeMesh, pillarL, pillarR], {
    name: 'col_microscope_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([armMesh, stageMesh, tubeMesh, turretMesh], {
    name: 'col_microscope_arm',
    type: 'box',
    parentNode: armOffset,
    layer: 'mechanism'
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