// Asset: giant_spool_of_thread | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Oversized artisan wooden spool of wound thread with helical yarn coils, vintage circular paper label,
// loose floor-coiled tail, optional giant diagonal sewing needle with dressmaker pins, and tailor's measuring tape.

export const meta = {
  id: 'giant_spool_of_thread',
  name: 'Giant Spool of Thread',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station_prop', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'tailor', 'spool', 'thread', 'artisan', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper wooden flange for stacking small crafting props or candles',
    interior_socket: 'Recessed central spindle bore at the top of the spool for pins, rods, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_silk',
      options: ['crimson_silk', 'royal_indigo', 'emerald_linen', 'golden_bobbin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.85,
      max: 1.75,
      step: 0.05
    },
    threadFill: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.45,
      max: 1.00,
      step: 0.05
    },
    hasSewingNeedle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMeasuringTape: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Tailor Spool',
      values: { colorway: 'crimson_silk', accentColor: '', spoolHeight: 1.28, threadFill: 0.90, hasSewingNeedle: true, hasMeasuringTape: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Half-Wound Bobbin',
      values: { colorway: 'emerald_linen', accentColor: '', spoolHeight: 0.85, threadFill: 0.50, hasSewingNeedle: false, hasMeasuringTape: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Silk Spool',
      values: { colorway: 'golden_bobbin', accentColor: '', spoolHeight: 1.70, threadFill: 1.00, hasSewingNeedle: true, hasMeasuringTape: true, nightMode: false }
    },
    night_or_state: {
      label: 'Enchanted Indigo Spool',
      values: { colorway: 'royal_indigo', accentColor: '#00E5FF', spoolHeight: 1.35, threadFill: 0.85, hasSewingNeedle: true, hasMeasuringTape: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low Spool With Tape',
      values: { colorway: 'crimson_silk', accentColor: '#FF9E2C', spoolHeight: 1.05, threadFill: 0.60, hasSewingNeedle: false, hasMeasuringTape: true, nightMode: false }
    }
  },
  relatedAssets: [
    'giant_tailor_scissors',
    'vintage_pincushion_stand',
    'wooden_sewing_box',
    'brass_thimble_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    mountPivotAtLocal, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_silk', 'royal_indigo', 'emerald_linen', 'golden_bobbin'], 'crimson_silk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolHeight = clamp(options.spoolHeight, 0.85, 1.75, 1.28);
  const threadFill = clamp(options.threadFill, 0.45, 1.00, 0.90);
  const hasSewingNeedle = options.hasSewingNeedle !== undefined ? Boolean(options.hasSewingNeedle) : true;
  const hasMeasuringTape = options.hasMeasuringTape !== undefined ? Boolean(options.hasMeasuringTape) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, spoolHeight, threadFill, hasSewingNeedle, hasMeasuringTape, nightMode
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
    crimson_silk:  { wood: '#A47141', woodDark: '#6E4726', thread: '#C93B4B', strand: '#DE5464', brass: '#D4A24C', steel: '#C2CEDB', pearl: '#FFF6E5', tape: '#F0CB5A', gem: '#FF9E2C', labelInk: '#7E1E2B' },
    royal_indigo:  { wood: '#8E623B', woodDark: '#593A21', thread: '#2F6FD6', strand: '#4E8AE6', brass: '#D9AE59', steel: '#C8D4E0', pearl: '#EBF5FF', tape: '#F2D672', gem: '#00E5FF', labelInk: '#1D448A' },
    emerald_linen: { wood: '#9C6B3F', woodDark: '#634022', thread: '#3B8C5A', strand: '#53A874', brass: '#CFA049', steel: '#BCC8D4', pearl: '#FFF8EB', tape: '#EBC860', gem: '#3FB950', labelInk: '#1F5936' },
    golden_bobbin: { wood: '#7E502B', woodDark: '#4D2F18', thread: '#D99B2B', strand: '#EBB549', brass: '#E2B652', steel: '#CBD6E2', pearl: '#FFF5DC', tape: '#E66756', gem: '#FF3B6B', labelInk: '#7A4E10' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_silk;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rFlange = 0.50;
  const flangeH = 0.14;
  const rCore = 0.21;
  const rBore = 0.095;
  const rThreadMax = rFlange - 0.045;
  const rThread = rCore + (rThreadMax - rCore) * threadFill;
  const barrelH = spoolHeight - flangeH * 2;
  const yBotFlangeTop = flangeH;
  const yTopFlangeBot = spoolHeight - flangeH;
  const yMid = spoolHeight * 0.5;
  const rStrand = 0.017;
  const rNeedle = 0.023;
  const rThimble = 0.095;
  const thimbleH = 0.17;
  const L = strictLayout({
    spoolHeight, threadFill, hasSewingNeedle, hasMeasuringTape,
    rFlange, flangeH, rCore, rBore, rThreadMax, rThread,
    barrelH, yBotFlangeTop, yTopFlangeBot, yMid, rStrand, rNeedle, rThimble, thimbleH
  });

  const matWood = makeMat('mat_spool_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_spool_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matThread = makeMat('mat_thread_main', 'cloth_accent', {
    color: pal.thread, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matStrand = makeMat('mat_thread_strand', 'cloth_accent', {
    color: pal.strand, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_spool_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPearl = makeMat('mat_pin_pearl', 'primary_surface', {
    color: pal.pearl, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matTape = makeMat('mat_measuring_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.60, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matGem = makeMat('mat_charm_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matLabel = makeCanvasDecal('mat_spool_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#F6ECD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C6923A';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 20, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL SILK', cx, cy - 62, w * 0.62);

    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('NO. 40 · 500M', cx, cy + 64, w * 0.58);

    ctx2d.fillStyle = '#C6923A';
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + sx * 82, cy, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#3A2616';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.64, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_silk;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_spool_wood) matByName.mat_spool_wood.color.set(p.wood);
    if (matByName.mat_spool_wood_dark) matByName.mat_spool_wood_dark.color.set(p.woodDark);
    if (matByName.mat_thread_main) matByName.mat_thread_main.color.set(p.thread);
    if (matByName.mat_thread_strand) matByName.mat_thread_strand.color.set(p.strand);
    if (matByName.mat_spool_brass) matByName.mat_spool_brass.color.set(p.brass);
    if (matByName.mat_needle_steel) matByName.mat_needle_steel.color.set(p.steel);
    if (matByName.mat_pin_pearl) matByName.mat_pin_pearl.color.set(p.pearl);
    if (matByName.mat_measuring_tape) matByName.mat_measuring_tape.color.set(p.tape);
    if (matByName.mat_charm_gem) {
      matByName.mat_charm_gem.color.set(gHex);
      setDayEmissive(matByName.mat_charm_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_charm_gem, gHex, 1.35);
    }
  });

  const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [0, 0, 0], {
    role: 'spool_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const radialSeg = lodSeg(30, 18);

  const botFlangeGeo = makeLatheProfile([
    [0, 0.014],
    [L.rBore * 0.90, 0.014],
    [L.rBore, 0.0],
    [L.rFlange * 0.92, 0.0],
    [L.rFlange * 0.985, 0.016],
    [L.rFlange, 0.044],
    [L.rFlange * 0.976, 0.070],
    [L.rFlange, 0.098],
    [L.rFlange * 0.962, L.flangeH - 0.016],
    [L.rFlange * 0.89, L.flangeH],
    [L.rCore + 0.022, L.flangeH],
    [0, L.flangeH]
  ], radialSeg);
  const botFlangeMesh = markNamedPart(makeMesh('spool_flange_bottom', botFlangeGeo, matWood));
  spoolPivot.add(botFlangeMesh);
  botFlangeGeo.dispose();

  const topFlangeGeo = makeLatheProfile([
    [0, L.yTopFlangeBot],
    [L.rCore + 0.022, L.yTopFlangeBot],
    [L.rFlange * 0.89, L.yTopFlangeBot],
    [L.rFlange * 0.962, L.yTopFlangeBot + 0.016],
    [L.rFlange, L.yTopFlangeBot + 0.042],
    [L.rFlange * 0.976, L.yTopFlangeBot + 0.070],
    [L.rFlange, L.yTopFlangeBot + 0.096],
    [L.rFlange * 0.985, L.spoolHeight - 0.016],
    [L.rFlange * 0.92, L.spoolHeight],
    [L.rBore + 0.018, L.spoolHeight],
    [L.rBore, L.spoolHeight - 0.036],
    [0, L.spoolHeight - 0.036]
  ], radialSeg);
  const topFlangeMesh = markNamedPart(makeMesh('spool_flange_top', topFlangeGeo, matWood));
  spoolPivot.add(topFlangeMesh);
  topFlangeGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, L.yBotFlangeTop - 0.02],
    [L.rCore, L.yBotFlangeTop - 0.02],
    [L.rCore, L.yTopFlangeBot + 0.02],
    [0, L.yTopFlangeBot + 0.02]
  ], lodSeg(20, 14));
  const coreMesh = markNamedPart(makeMesh('spool_core_barrel', coreGeo, matWoodDark));
  spoolPivot.add(coreMesh);
  coreGeo.dispose();

  const evalThreadRadius = (_y, t) => {
    const bulge = 0.022 * Math.sin(Math.PI * t);
    const ripple = 0.0055 * Math.sin(t * Math.PI * 18);
    return L.rThread + bulge + ripple;
  };
  const threadPts = [[0, L.yBotFlangeTop - 0.008]];
  const threadSteps = 22;
  for (let i = 0; i <= threadSteps; i++) {
    const t = i / threadSteps;
    const y = (L.yBotFlangeTop - 0.008) + (L.barrelH + 0.016) * t;
    threadPts.push([evalThreadRadius(y, t), y]);
  }
  threadPts.push([0, L.yTopFlangeBot + 0.008]);
  const threadBodyGeo = makeLatheProfile(threadPts, radialSeg);
  const threadBodyMesh = markNamedPart(makeMesh('spool_thread_body', threadBodyGeo, matThread));
  spoolPivot.add(threadBodyMesh);
  threadBodyGeo.dispose();

  const coilAGeo = wrapRibbonOnSurface(evalThreadRadius, L.yBotFlangeTop + 0.032, L.yTopFlangeBot - 0.032, {
    turns: 4.5, samples: lodSeg(72, 42), thickness: L.rStrand * 1.35, width: L.rStrand * 1.45, embed: 0.009, startDeg: 0, profile: 'round'
  });
  const coilAMesh = markNamedPart(makeMesh('thread_coil_a', coilAGeo, matStrand));
  spoolPivot.add(coilAMesh);
  coilAGeo.dispose();

  const coilBGeo = wrapRibbonOnSurface(evalThreadRadius, L.yBotFlangeTop + 0.052, L.yTopFlangeBot - 0.052, {
    turns: -3.5, samples: lodSeg(64, 36), thickness: L.rStrand * 1.2, width: L.rStrand * 1.3, embed: 0.010, startDeg: 140, profile: 'round'
  });
  const coilBMesh = markNamedPart(makeMesh('thread_coil_b', coilBGeo, matThread));
  spoolPivot.add(coilBMesh);
  coilBGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rBore + 0.014, 0.016, 10, lodSeg(24, 14));
  const topGrommet = markNamedPart(makeMesh('spool_top_grommet', grommetGeo, matBrass));
  topGrommet.rotation.x = Math.PI * 0.5;
  topGrommet.position.set(0, L.spoolHeight + 0.008, 0);
  spoolPivot.add(topGrommet);

  const botGrommet = makeMesh('spool_bot_grommet', grommetGeo, matBrass);
  botGrommet.rotation.x = Math.PI * 0.5;
  botGrommet.position.set(0, L.flangeH + 0.002, 0);
  spoolPivot.add(botGrommet);
  grommetGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.016, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.26;
    const sx = Math.cos(ang) * (L.rFlange - 0.004);
    const sz = Math.sin(ang) * (L.rFlange - 0.004);
    const topStud = makeMesh(`spool_top_stud_${i + 1}`, studGeo, matBrass);
    topStud.position.set(sx, L.yTopFlangeBot + L.flangeH * 0.5, sz);
    spoolPivot.add(topStud);

    const botStud = makeMesh(`spool_bot_stud_${i + 1}`, studGeo, matBrass);
    botStud.position.set(sx, L.flangeH * 0.5, sz);
    spoolPivot.add(botStud);
  }
  studGeo.dispose();

  mountSurfaceDecal('spool_top_label', topFlangeMesh, matLabel, [L.rFlange * 1.60, L.rFlange * 1.60], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: spoolPivot
  });

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.044, 0.042, 0.009, 1, 2.8));
  const cleatMesh = markNamedPart(makeMesh('spool_thread_cleat', cleatGeo, matBrass));
  cleatMesh.position.set(L.rFlange * 0.62, L.flangeH * 0.52, L.rFlange * 0.76);
  cleatMesh.rotation.y = 0.66;
  spoolPivot.add(cleatMesh);
  cleatGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024, 0)));
  const charmGemMesh = markNamedPart(makeMesh('spool_charm_gem', charmGemGeo, matGem, false));
  charmGemMesh.position.set(L.rFlange * 0.65, L.flangeH * 0.52, L.rFlange * 0.79);
  charmGemMesh.rotation.set(0.25, 0.66, 0.18);
  spoolPivot.add(charmGemMesh);
  charmGemGeo.dispose();

  const loosePts = [
    [L.rThread * 0.76, L.yMid + L.barrelH * 0.12, L.rThread * 0.54],
    [L.rThread * 0.90, L.yMid - L.barrelH * 0.06, L.rThread * 0.62],
    [L.rFlange * 0.68, L.flangeH + 0.035, L.rFlange * 0.80],
    [L.rFlange * 0.74, L.flangeH * 0.48, L.rFlange * 0.86],
    [L.rFlange * 0.82, 0.022, L.rFlange * 0.96],
    [L.rFlange * 0.52, 0.018, L.rFlange * 1.18],
    [L.rFlange * 0.14, 0.018, L.rFlange * 1.14],
    [L.rFlange * 0.02, 0.018, L.rFlange * 1.30]
  ];
  const looseTailGeo = makeTaperedTube(loosePts, L.rStrand * 0.92, lodSeg(34, 20), 8, { profile: 'round' });
  const looseTailMesh = markNamedPart(makeMesh('thread_loose_tail', looseTailGeo, matStrand));
  spoolPivot.add(looseTailMesh);
  looseTailGeo.dispose();

  if (L.hasSewingNeedle) {
    const needleGroup = new THREE.Group();
    needleGroup.name = 'sewing_needle_assembly';
    needleGroup.position.set(L.rThread * 0.36, L.yMid + L.barrelH * 0.24, L.rThread * 0.30);
    needleGroup.rotation.set(0.26, 0.34, -0.50);
    spoolPivot.add(needleGroup);

    const shaftLen = Math.min(0.86, L.spoolHeight * 0.62);
    const shaftGeo = makeLatheProfile([
      [0, -shaftLen * 0.42],
      [L.rNeedle * 0.35, -shaftLen * 0.28],
      [L.rNeedle * 0.88, -shaftLen * 0.04],
      [L.rNeedle, shaftLen * 0.42],
      [L.rNeedle * 0.84, shaftLen * 0.50],
      [0, shaftLen * 0.50]
    ], lodSeg(16, 10));
    const needleShaftMesh = markNamedPart(makeMesh('needle_shaft', shaftGeo, matSteel));
    needleGroup.add(needleShaftMesh);
    shaftGeo.dispose();

    const eyeOuter = [
      [-0.028, 0.0],
      [-0.036, 0.065],
      [-0.032, 0.145],
      [0.0, 0.185],
      [0.032, 0.145],
      [0.036, 0.065],
      [0.028, 0.0]
    ];
    const eyeHole = [
      [-0.011, 0.052],
      [0.011, 0.052],
      [0.013, 0.125],
      [-0.013, 0.125]
    ];
    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeOuter, 0.018, 0.005, {
      axis: 'z', cornerRadius: 0.006, bevelSegments: 1, holes: [eyeHole]
    }));
    const needleEyeMesh = markNamedPart(makeMesh('needle_eye_head', eyeGeo, matSteel));
    needleEyeMesh.position.set(0, shaftLen * 0.47, 0);
    needleGroup.add(needleEyeMesh);
    eyeGeo.dispose();

    const eyeY = shaftLen * 0.47 + 0.090;
    const eyeThreadGeo = makeTaperedTube([
      [0.0, eyeY, -0.055],
      [0.0, eyeY, 0.0],
      [0.022, eyeY + 0.028, 0.072],
      [0.088, eyeY - 0.085, 0.115],
      [0.045, shaftLen * 0.06, 0.065],
      [-0.04, -shaftLen * 0.08, -0.02]
    ], L.rStrand * 0.82, lodSeg(24, 16), 8, { profile: 'round' });
    const eyeThreadMesh = markNamedPart(makeMesh('needle_eye_thread', eyeThreadGeo, matStrand));
    needleGroup.add(eyeThreadMesh);
    eyeThreadGeo.dispose();

    const eyeBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020, 0)));
    const eyeBeadMesh = makeMesh('needle_shimmer_bead', eyeBeadGeo, matGem, false);
    eyeBeadMesh.position.set(0.022, eyeY + 0.028, 0.072);
    needleGroup.add(eyeBeadMesh);
    eyeBeadGeo.dispose();

    const pinShaftGeo = new THREE.CylinderGeometry(0.006, 0.005, 0.22, 8);
    const pinHeadGeo = new THREE.SphereGeometry(0.036, 12, 10);
    const pinConfigs = [
      { id: 1, az: -2.15, yFrac: 0.76, tiltX: -0.35, tiltZ: 0.42 },
      { id: 2, az: 2.35, yFrac: 0.68, tiltX: 0.28, tiltZ: -0.38 },
      { id: 3, az: -1.15, yFrac: 0.80, tiltX: 0.22, tiltZ: 0.48 }
    ];
    for (const pc of pinConfigs) {
      const pY = L.yBotFlangeTop + L.barrelH * pc.yFrac;
      const pR = evalThreadRadius(pY, pc.yFrac) - 0.015;
      const pinGrp = new THREE.Group();
      pinGrp.name = `dress_pin_${pc.id}_grp`;
      pinGrp.position.set(Math.cos(pc.az) * pR, pY, Math.sin(pc.az) * pR);
      pinGrp.rotation.set(pc.tiltX + (rand() - 0.5) * 0.06, -pc.az, pc.tiltZ + (rand() - 0.5) * 0.06);
      spoolPivot.add(pinGrp);

      const pShaft = makeMesh(`dress_pin_shaft_${pc.id}`, pinShaftGeo, matSteel);
      pShaft.position.set(0, 0.04, 0);
      pinGrp.add(pShaft);

      const pHead = makeMesh(`dress_pin_head_${pc.id}`, pinHeadGeo, matPearl);
      pHead.position.set(0, 0.15, 0);
      pinGrp.add(pHead);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();
  }

  let thimbleMesh = null;
  if (L.hasMeasuringTape) {
    const tapeY0 = L.yBotFlangeTop + 0.028;
    const tapeY1 = Math.min(L.yBotFlangeTop + 0.22, L.yTopFlangeBot - 0.08);
    const evalTapeR = (y, t) => evalThreadRadius(y, (y - L.yBotFlangeTop) / L.barrelH) + 0.016 + 0.004 * t;
    const tapeCoilGeo = wrapRibbonOnSurface(evalTapeR, tapeY0, tapeY1, {
      turns: 1.15, samples: lodSeg(48, 28), thickness: 0.010, width: 0.064, embed: 0.002, startDeg: 215, profile: 'strap'
    });
    const tapeCoilMesh = markNamedPart(makeMesh('measuring_tape_band', tapeCoilGeo, matTape));
    spoolPivot.add(tapeCoilMesh);
    tapeCoilGeo.dispose();

    const tapeEndPts = [
      [-L.rThread * 0.72, tapeY0 + 0.018, L.rThread * 0.68],
      [-L.rFlange * 0.78, L.flangeH + 0.018, L.rFlange * 0.72],
      [-L.rFlange * 0.84, L.flangeH * 0.45, L.rFlange * 0.80],
      [-L.rFlange * 0.72, 0.014, L.rFlange * 1.02],
      [-L.rFlange * 0.48, 0.012, L.rFlange * 1.16]
    ];
    const tapeTailGeo = makeTaperedTube(tapeEndPts, 0.032, lodSeg(22, 14), 8, {
      profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0]
    });
    const tapeTailMesh = markNamedPart(makeMesh('measuring_tape_tail', tapeTailGeo, matTape));
    spoolPivot.add(tapeTailMesh);
    tapeTailGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.016, 0.042, 0.004, 1, 2.8));
    const ferruleMesh = makeMesh('tape_brass_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(-L.rFlange * 0.47, 0.012, L.rFlange * 1.17);
    ferruleMesh.rotation.y = 0.56;
    spoolPivot.add(ferruleMesh);
    ferruleGeo.dispose();

    const thimbleGeo = makeLatheProfile([
      [0, 0.006],
      [L.rThimble * 0.88, 0.006],
      [L.rThimble * 1.04, 0.0],
      [L.rThimble * 1.08, 0.016],
      [L.rThimble * 0.96, 0.028],
      [L.rThimble * 0.86, L.thimbleH * 0.55],
      [L.rThimble * 0.74, L.thimbleH * 0.88],
      [L.rThimble * 0.52, L.thimbleH * 0.98],
      [0, L.thimbleH]
    ], lodSeg(18, 12));
    thimbleMesh = markNamedPart(makeMesh('tailor_thimble', thimbleGeo, matBrass));
    thimbleMesh.position.set(-(L.rFlange + L.rThimble + 0.045), 0, L.rFlange * 0.36);
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();

    const thimbleRingGeo = new THREE.TorusGeometry(L.rThimble * 0.95, 0.010, 8, 18);
    const thimbleRing = makeMesh('tailor_thimble_rim', thimbleRingGeo, matSteel);
    thimbleRing.rotation.x = Math.PI * 0.5;
    thimbleRing.position.set(-(L.rFlange + L.rThimble + 0.045), 0.022, L.rFlange * 0.36);
    animGroup.add(thimbleRing);
    thimbleRingGeo.dispose();
  }

  addSocket('top_stack', spoolPivot, [0, L.spoolHeight, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', spoolPivot, [0, L.spoolHeight - 0.032, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(spoolPivot, {
    name: 'col_spool_body',
    type: 'capsule',
    axis: 'y',
    parentNode: spoolPivot,
    layer: 'prop'
  });
  if (thimbleMesh) {
    addAutoCollider(thimbleMesh, {
      name: 'col_tailor_thimble',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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