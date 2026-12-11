// Asset: flask_clamp_stand | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Laboratory retort stand with cast baseplate, bosshead clamp, rubber-sleeved jaws, borosilicate boiling flask, swirling reagent core, and optional Bunsen burner assembly.
export const meta = {
  id: 'flask_clamp_stand',
  name: 'Laboratory Flask Clamp Stand',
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
  affordances: ['web3d_showcase', 'science_apparatus', 'customizable_colorway'],
  sceneTags: ['science', 'chemistry', 'lab', 'flask', 'retort_stand', 'clamp', 'edu'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the flask assembly for floating chemical formula callouts or telemetry labels',
    vfx_vapor: 'At the top of the flask stopper tube for rising steam or reaction vapor VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_cobalt',
      options: ['clinical_cobalt', 'classic_brass', 'emerald_alchemist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.88,
      max: 1.32,
      step: 0.04
    },
    hasBurnerUnit: {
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
      label: 'Clinical Cobalt Lab Rig',
      values: { colorway: 'clinical_cobalt', accentColor: '', rodHeight: 1.08, hasBurnerUnit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cold Retort Stand',
      values: { colorway: 'clinical_cobalt', accentColor: '', rodHeight: 0.88, hasBurnerUnit: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Tall Brass Distillation Rig',
      values: { colorway: 'classic_brass', accentColor: '', rodHeight: 1.32, hasBurnerUnit: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Bioluminescent Synthesis',
      values: { colorway: 'emerald_alchemist', accentColor: '#00E5FF', rodHeight: 1.12, hasBurnerUnit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Unheated Flask Stand',
      values: { colorway: 'classic_brass', accentColor: '#FF9E2C', rodHeight: 1.00, hasBurnerUnit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_beaker_set',
    'optical_microscope_showcase',
    'molecular_dna_helix',
    'digital_lab_centrifuge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_cobalt', 'classic_brass', 'emerald_alchemist'], 'clinical_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodHeight = clamp(options.rodHeight, 0.88, 1.32, 1.08);
  const hasBurnerUnit = options.hasBurnerUnit !== undefined ? Boolean(options.hasBurnerUnit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rodHeight, hasBurnerUnit, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_cobalt:   { base: '#34495E', trim: '#232B35', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#262C34', cork: '#B8895B', reagent: '#00E5FF', flame: '#3FA7FF' },
    classic_brass:     { base: '#3B3632', trim: '#252220', steel: '#B6C0CA', brass: '#DFAA46', rubber: '#2B2624', cork: '#A9784C', reagent: '#FF9E2C', flame: '#FF7B29' },
    emerald_alchemist: { base: '#273D38', trim: '#1C2926', steel: '#BAC7C4', brass: '#D8B256', rubber: '#222A28', cork: '#9F744A', reagent: '#3FB950', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_cobalt;
  const reagentHex = resolveHex(accentColor, pal.reagent);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.022 * S;
  const baseW = 0.68 * S;
  const baseH = 0.082 * S;
  const baseD = 0.52 * S;
  const baseTopY = footH + baseH;
  const rodH = rodHeight * S;
  const rodX = -0.21 * S;
  const rodZ = -0.05 * S;
  const rRod = 0.022 * S;
  const flaskX = 0.08 * S;
  const flaskZ = 0.02 * S;
  const clampY = baseTopY + rodH * 0.68;
  const rBelly = 0.155 * S;
  const rNeck = 0.044 * S;
  const flaskBellyY = clampY - 0.22 * S;
  const flaskBotY = flaskBellyY - 0.145 * S;
  const flaskTopY = clampY + 0.125 * S;
  const ringY = flaskBotY - 0.010 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY, rodH, rodX, rodZ, rRod,
    flaskX, flaskZ, clampY, rBelly, rNeck, flaskBellyY, flaskBotY, flaskTopY, ringY,
    hasBurnerUnit
  });

  const matBase = makeMat('mat_stand_base', 'primary_surface', {
    color: pal.base, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.28, hdrMetalness: 0.62
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCork = makeMat('mat_flask_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.82, metalness: 0.02, microKind: 'cork'
  });
  const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
  });
  const matReagent = makeMat('mat_flask_reagent', 'emissive_core', {
    color: reagentHex, roughness: 0.12, metalness: 0.08,
    emissive: reagentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: reagentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: reagentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_burner_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.04,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.55
  });

  const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = reagentHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('LAB-04  500 mL', 34, 68, w - 68);
    ctx2d.fillStyle = reagentHex;
    ctx2d.fillRect(34, 92, w * 0.56, 20);
    ctx2d.fillStyle = '#6C7D90';
    ctx2d.fillRect(34 + w * 0.58, 92, w * 0.26, 20);
  }, {
    width: 512, height: 144, roughness: 0.30, metalness: 0.12, transparent: false,
    dayEmissive: reagentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: reagentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_cobalt;
    const rColor = rHex(applied.accentColor, p.reagent);
    if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.base);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_flask_cork) matByName.mat_flask_cork.color.set(p.cork);
    if (matByName.mat_flask_reagent) {
      matByName.mat_flask_reagent.color.set(rColor);
      setDayEmissive(matByName.mat_flask_reagent, rColor, 0.28);
      setNightEmissive(matByName.mat_flask_reagent, rColor, 1.45);
    }
    if (matByName.mat_burner_flame) {
      matByName.mat_burner_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_burner_flame, p.flame, 0.42);
      setNightEmissive(matByName.mat_burner_flame, p.flame, 1.55);
    }
    if (matByName.mat_stand_plaque_decal) {
      setDayEmissive(matByName.mat_stand_plaque_decal, rColor, 0.22);
      setNightEmissive(matByName.mat_stand_plaque_decal, rColor, 1.15);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 3, roleProfile.smoothness));
  const baseMesh = markNamedPart(makeMesh('retort_baseplate', baseGeo, matBase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.008 * S], [0.038 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`retort_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.39), 0, sz * (L.baseD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayGeo = makeRecessedPanel(0.38 * S, 0.022 * S, 0.34 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('base_drip_tray', trayGeo, matTrim));
  trayMesh.position.set(L.flaskX, L.baseTopY + 0.004 * S, L.flaskZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.29 * S, 0.062 * S, 0.030 * S, 0.008 * S, 2, roleProfile.smoothness));
  const plaqueHousing = markNamedPart(makeMesh('stand_plaque_bezel', plaqueBezelGeo, matTrim));
  mountOnBounds(plaqueHousing, baseMesh, '+z', 0.010 * S, [0.06 * S, 0, 0], animGroup);
  plaqueBezelGeo.dispose();
  mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.245 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPlateGeo = makeRecessedPanel(0.28 * S, 0.048 * S, 0.024 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = makeMesh('stand_rear_vent', rearPlateGeo, matTrim);
  rearPlate.position.set(0.05 * S, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.066 * S, 0], [0.066 * S, 0.020 * S], [0.046 * S, 0.032 * S],
    [0.040 * S, 0.064 * S], [0.028 * S, 0.072 * S], [0, 0.072 * S]
  ], 18));
  const rodCollar = markNamedPart(makeMesh('rod_socket_collar', collarGeo, matTrim));
  rodCollar.position.set(L.rodX, L.baseTopY - 0.010 * S, L.rodZ);
  animGroup.add(rodCollar);
  collarGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.014 * S]], 6);
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`rod_flange_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(L.rodX + Math.cos(ang) * 0.050 * S, L.baseTopY + 0.008 * S, L.rodZ + Math.sin(ang) * 0.050 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const rodGeo = makeLatheProfile([
    [0, 0], [L.rRod, 0], [L.rRod, L.rodH - 0.014 * S], [L.rRod * 0.72, L.rodH], [0, L.rodH]
  ], 16);
  const rodMesh = markNamedPart(makeMesh('retort_vertical_rod', rodGeo, matSteel));
  rodMesh.position.set(L.rodX, L.baseTopY - 0.012 * S, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.098 * S, 0.082 * S, 0.014 * S, 2, roleProfile.smoothness));
  const bossHead = markNamedPart(makeMesh('upper_bosshead_block', bossGeo, matTrim));
  bossHead.position.set(L.rodX, L.clampY, L.rodZ);
  animGroup.add(bossHead);
  bossGeo.dispose();

  const thumbStemGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.052 * S], [0, 0.052 * S]], 10);
  const thumbKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4));

  const rearScrew = makeMesh('bosshead_rear_screw', thumbStemGeo, matSteel);
  rearScrew.rotation.z = Math.PI * 0.5;
  rearScrew.position.set(L.rodX - 0.036 * S, L.clampY, L.rodZ);
  const rearKnob = markNamedPart(makeMesh('bosshead_rear_knob', thumbKnobGeo, matBrass));
  rearKnob.rotation.y = Math.PI * 0.5;
  rearKnob.position.set(L.rodX - 0.088 * S, L.clampY, L.rodZ);
  animGroup.add(rearScrew, rearKnob);

  const topScrew = makeMesh('bosshead_top_screw', thumbStemGeo, matSteel);
  topScrew.position.set(L.rodX + 0.010 * S, L.clampY + 0.040 * S, L.rodZ);
  const topKnob = makeMesh('bosshead_top_knob', thumbKnobGeo, matBrass);
  topKnob.position.set(L.rodX + 0.010 * S, L.clampY + 0.092 * S, L.rodZ);
  animGroup.add(topScrew, topKnob);

  const yokeX = L.flaskX - 0.115 * S;
  makeStrutBetween('clamp_extension_arm', [L.rodX, L.clampY, L.rodZ], [yokeX, L.clampY, L.flaskZ], 0.013 * S, matSteel, {
    embed: 0.020 * S, radialSeg: 12, parent: animGroup
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness));
  const yokeMesh = markNamedPart(makeMesh('clamp_jaw_yoke', yokeGeo, matTrim));
  yokeMesh.position.set(yokeX, L.clampY, L.flaskZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const yokeKnob = makeMesh('clamp_yoke_knob', thumbKnobGeo, matBrass);
  yokeKnob.position.set(yokeX, L.clampY + 0.044 * S, L.flaskZ);
  animGroup.add(yokeKnob);
  thumbStemGeo.dispose();
  thumbKnobGeo.dispose();

  const rJaw = L.rNeck + 0.014 * S;
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const jawPts = [
      [yokeX + 0.010 * S, L.clampY, L.flaskZ + sz * 0.020 * S],
      [L.flaskX - rJaw * 0.78, L.clampY, L.flaskZ + sz * (rJaw * 0.85)],
      [L.flaskX, L.clampY, L.flaskZ + sz * rJaw],
      [L.flaskX + rJaw * 0.72, L.clampY, L.flaskZ + sz * (rJaw * 0.62)]
    ];
    const jawGeo = makeTaperedTube(jawPts, [0.011 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8, {
      profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0]
    });
    const jawMesh = markNamedPart(makeMesh(`clamp_jaw_${tag}`, jawGeo, matSteel));
    animGroup.add(jawMesh);
    jawGeo.dispose();

    const sleevePts = [
      [L.flaskX - rJaw * 0.50, L.clampY, L.flaskZ + sz * (rJaw * 0.94)],
      [L.flaskX, L.clampY, L.flaskZ + sz * (rJaw * 0.96)],
      [L.flaskX + rJaw * 0.56, L.clampY, L.flaskZ + sz * (rJaw * 0.74)]
    ];
    const sleeveGeo = makeTaperedTube(sleevePts, 0.0135 * S, 10, 8, {
      profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0]
    });
    const sleeveMesh = makeMesh(`clamp_rubber_sleeve_${tag}`, sleeveGeo, matRubber);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();
  }

  const flaskRelBellyY = L.flaskBellyY - L.flaskBotY;
  const flaskTotalH = L.flaskTopY - L.flaskBotY;
  const neckStartY = flaskRelBellyY + L.rBelly * 0.84;
  const flaskGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.52, 0],
    [L.rBelly * 0.78, 0.022 * S],
    [L.rBelly * 0.98, flaskRelBellyY * 0.58],
    [L.rBelly, flaskRelBellyY],
    [L.rBelly * 0.86, flaskRelBellyY + L.rBelly * 0.52],
    [L.rNeck * 1.18, neckStartY],
    [L.rNeck, neckStartY + 0.036 * S],
    [L.rNeck, flaskTotalH - 0.018 * S],
    [L.rNeck * 1.32, flaskTotalH - 0.008 * S],
    [L.rNeck * 1.32, flaskTotalH],
    [0, flaskTotalH]
  ], 24);
  const flaskMesh = markNamedPart(makeMesh('boiling_flask_glass', flaskGeo, matGlass, false));
  flaskMesh.position.set(L.flaskX, L.flaskBotY, L.flaskZ);
  animGroup.add(flaskMesh);
  flaskGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.flaskX, L.flaskBotY + 0.014 * S, L.flaskZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rLiq = L.rBelly - 0.014 * S;
  const liqH = flaskRelBellyY * 1.12;
  const liquidGeo = makeLatheProfile([
    [0, 0],
    [rLiq * 0.50, 0],
    [rLiq * 0.78, 0.018 * S],
    [rLiq * 0.98, flaskRelBellyY * 0.52],
    [rLiq, flaskRelBellyY * 0.92],
    [rLiq * 0.92, liqH],
    [0, liqH]
  ], 22);
  const liquidMesh = markNamedPart(makeMesh('flask_reagent_liquid', liquidGeo, matReagent, false));
  corePivot.add(liquidMesh);
  liquidGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const bubbleCoords = [
    [0.042 * S, liqH + 0.018 * S, 0.025 * S, 1.0],
    [-0.036 * S, liqH + 0.044 * S, -0.022 * S, 0.78],
    [0.014 * S, liqH + 0.068 * S, -0.032 * S, 0.62],
    [-0.018 * S, liqH + 0.012 * S, 0.044 * S, 0.85]
  ];
  for (let i = 0; i < bubbleCoords.length; i++) {
    const [bx, by, bz, bScale] = bubbleCoords[i];
    const bub = makeMesh(`reagent_bubble_${i + 1}`, bubbleGeo, matReagent, false);
    bub.position.set(bx, by, bz);
    bub.scale.setScalar(bScale);
    corePivot.add(bub);
  }
  bubbleGeo.dispose();

  const stopperGeo = makeLatheProfile([
    [0, 0], [L.rNeck * 0.76, 0], [L.rNeck * 0.98, 0.068 * S], [L.rNeck * 0.90, 0.076 * S], [0, 0.076 * S]
  ], 16);
  const stopperMesh = markNamedPart(makeMesh('flask_cork_stopper', stopperGeo, matCork));
  stopperMesh.position.set(L.flaskX, L.flaskTopY - 0.026 * S, L.flaskZ);
  animGroup.add(stopperMesh);
  stopperGeo.dispose();

  const thermoPts = [
    [L.flaskX, L.flaskTopY + 0.035 * S, L.flaskZ],
    [L.flaskX, L.flaskTopY + 0.145 * S, L.flaskZ],
    [L.flaskX + 0.045 * S, L.flaskTopY + 0.178 * S, L.flaskZ],
    [L.flaskX + 0.095 * S, L.flaskTopY + 0.155 * S, L.flaskZ]
  ];
  const thermoGeo = makeTaperedTube(thermoPts, 0.010 * S, 14, 10, { profile: 'round' });
  const thermoMesh = markNamedPart(makeMesh('flask_vapor_tube', thermoGeo, matGlass, false));
  animGroup.add(thermoMesh);
  thermoGeo.dispose();

  const stopperCollarGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.016 * S], [0, 0.016 * S]], 12);
  const stopperCollar = makeMesh('flask_stopper_grommet', stopperCollarGeo, matBrass);
  stopperCollar.position.set(L.flaskX, L.flaskTopY + 0.046 * S, L.flaskZ);
  animGroup.add(stopperCollar);
  stopperCollarGeo.dispose();

  if (L.hasBurnerUnit) {
    const lowBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.074 * S, 0.072 * S, 0.012 * S, 2, roleProfile.smoothness));
    const lowBoss = markNamedPart(makeMesh('lower_ring_bosshead', lowBossGeo, matTrim));
    lowBoss.position.set(L.rodX, L.ringY, L.rodZ);
    animGroup.add(lowBoss);
    lowBossGeo.dispose();

    const rRing = 0.105 * S;
    makeStrutBetween('support_ring_arm', [L.rodX, L.ringY, L.rodZ], [L.flaskX - rRing, L.ringY, L.flaskZ], 0.010 * S, matSteel, {
      embed: 0.016 * S, radialSeg: 10, parent: animGroup
    });

    const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 10, 24);
    const ringMesh = markNamedPart(makeMesh('support_ring_hoop', ringGeo, matSteel));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(L.flaskX, L.ringY, L.flaskZ);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const gauzeGeo = makeRoundedBox(0.22 * S, 0.012 * S, 0.22 * S, 0.004 * S, 1, 2.5);
    const gauzeMesh = markNamedPart(makeMesh('ceramic_wire_gauze', gauzeGeo, matBase));
    gauzeMesh.position.set(L.flaskX, L.ringY + 0.009 * S, L.flaskZ);
    animGroup.add(gauzeMesh);
    gauzeGeo.dispose();

    const gauzePadGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.008 * S], [0, 0.008 * S]], 16);
    const gauzePad = makeMesh('ceramic_gauze_center', gauzePadGeo, matSteel);
    gauzePad.position.set(L.flaskX, L.ringY + 0.012 * S, L.flaskZ);
    animGroup.add(gauzePad);
    gauzePadGeo.dispose();

    const burnerBaseY = L.baseTopY + 0.002 * S;
    const burnerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.082 * S, 0], [0.080 * S, 0.018 * S], [0.048 * S, 0.036 * S],
      [0.030 * S, 0.058 * S], [0.030 * S, 0.095 * S], [0.022 * S, 0.100 * S],
      [0.022 * S, 0.158 * S], [0.026 * S, 0.164 * S], [0, 0.164 * S]
    ], 18));
    const burnerMesh = markNamedPart(makeMesh('bunsen_burner_body', burnerGeo, matBrass));
    burnerMesh.position.set(L.flaskX, burnerBaseY, L.flaskZ);
    animGroup.add(burnerMesh);
    burnerGeo.dispose();

    const airCollarGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.032 * S], [0, 0.032 * S]], 14);
    const airCollar = makeMesh('bunsen_air_collar', airCollarGeo, matTrim);
    airCollar.position.set(L.flaskX, burnerBaseY + 0.056 * S, L.flaskZ);
    animGroup.add(airCollar);
    airCollarGeo.dispose();

    makeStrutBetween('bunsen_gas_inlet', [L.flaskX + 0.024 * S, burnerBaseY + 0.036 * S, L.flaskZ], [L.flaskX + 0.125 * S, burnerBaseY + 0.036 * S, L.flaskZ], 0.011 * S, matBrass, {
      embed: 0.010 * S, radialSeg: 10, parent: animGroup
    });

    const flameH = Math.max(0.042 * S, (L.ringY - (burnerBaseY + 0.160 * S)) * 0.82);
    const flameGeo = makeFaceted(makeLatheProfile([
      [0, 0], [0.020 * S, 0.008 * S], [0.024 * S, flameH * 0.35], [0.012 * S, flameH * 0.78], [0, flameH]
    ], 10));
    const flameMesh = markNamedPart(makeMesh('bunsen_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(L.flaskX, burnerBaseY + 0.158 * S, L.flaskZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [L.flaskX, L.flaskTopY + 0.24 * S, L.flaskZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('vfx_vapor', animGroup, [L.flaskX + 0.095 * S, L.flaskTopY + 0.155 * S, L.flaskZ], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_flask_stand_main',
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