// Asset: library_wall_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'library_wall_clock',
  name: 'Library Wall Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'timepiece_display', 'customizable_colorway'],
  sceneTags: ['library', 'clock', 'wall_clock', 'horology', 'vintage', 'study', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged bezel clock housing for hidden keys, notes, or arcane time runes',
    top_stack: 'Upper crest ledge above the dial housing for status effects or tiny perched props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'ebony_silver', 'oak_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.40,
      max: 0.72,
      step: 0.04
    },
    hasPendulum: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Grand Library Regulator',
      values: { colorway: 'mahogany_brass', accentColor: '', dialDiameter: 0.54, hasPendulum: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Wall Dial',
      values: { colorway: 'oak_verdigris', accentColor: '', dialDiameter: 0.40, hasPendulum: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Open Observatory Regulator',
      values: { colorway: 'mahogany_brass', accentColor: '', dialDiameter: 0.72, hasPendulum: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Reading Room',
      values: { colorway: 'ebony_silver', accentColor: '#FF9E2C', dialDiameter: 0.58, hasPendulum: true, openAmount: 0.25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Gallery Schoolhouse Octagon',
      values: { colorway: 'oak_verdigris', accentColor: '#00E5FF', dialDiameter: 0.62, hasPendulum: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'antique_wooden_bookshelf',
    'brass_table_globe',
    'library_reading_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'ebony_silver', 'oak_verdigris'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.40, 0.72, 0.54);
  const hasPendulum = options.hasPendulum !== undefined ? Boolean(options.hasPendulum) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasPendulum, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    mahogany_brass: { wood: '#6E3A24', woodDark: '#472214', brass: '#D4A24C', iron: '#2A3342', dial: '#F6EFE0', glow: '#FF9E2C' },
    ebony_silver:   { wood: '#3A3840', woodDark: '#232228', brass: '#BCC7D4', iron: '#1E2530', dial: '#EEF3F8', glow: '#78D6FF' },
    oak_verdigris:  { wood: '#8E6138', woodDark: '#5D3D20', brass: '#B69354', iron: '#2E4540', dial: '#F3ECD8', glow: '#FFAD42' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDial = dialDiameter * 0.5 * S;
  const rCase = rDial * 1.24;
  const rBezel = rDial * 1.04;
  const caseD = 0.118 * S;
  const backD = 0.036 * S;
  const pendCaseH = hasPendulum ? rDial * 1.55 : 0;
  const pendCaseW = rDial * 1.18;
  const pendCaseD = caseD * 0.88;
  const dialY = hasPendulum ? (pendCaseH + rCase * 0.92 + 0.14 * S) : (rCase + 0.10 * S);
  const dialFaceZ = backD + 0.022 * S;
  const bezelZ = caseD + 0.008 * S;
  const hourZ = dialFaceZ + 0.016 * S;
  const minuteZ = dialFaceZ + 0.028 * S;
  const pendTopY = dialY - rCase * 0.82;
  const pendBotY = pendTopY - pendCaseH;
  const pendPivotY = pendTopY - 0.032 * S;
  const pendLen = pendCaseH * 0.68;
  const rBob = rDial * 0.24;
  const rFinial = 0.024 * S;

  const L = strictLayout({
    S, rDial, rCase, rBezel, caseD, backD, pendCaseH, pendCaseW, pendCaseD,
    dialY, dialFaceZ, bezelZ, hourZ, minuteZ, pendTopY, pendBotY, pendPivotY,
    pendLen, rBob, rFinial, hasPendulum
  });

  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
  });
  const matDial = makeMat('mat_clock_dial', 'primary_surface', {
    color: pal.dial, roughness: 0.50, metalness: 0.02
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.25, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matDialFace = makeCanvasDecal('mat_clock_dial_face', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = '#F7F0E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3B2818';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.95, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.87, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = rad * (isHour ? 0.85 : 0.88);
      const r1 = rad * 0.95;
      ctx2d.strokeStyle = isHour ? '#24180F' : '#5A4432';
      ctx2d.lineWidth = isHour ? 4.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#23170E';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nr = rad * 0.69;
      ctx2d.fillText(numerals[i], cx + Math.cos(a) * nr, cy + Math.sin(a) * nr, 66);
    }

    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.48, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#4B3522';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('BIBLIOTHECA', cx, cy - rad * 0.24, rad * 0.68);
    ctx2d.font = '16px Georgia, serif';
    ctx2d.fillText('REGULATOR', cx, cy + rad * 0.28, rad * 0.62);

    for (const kx of [-rad * 0.22, rad * 0.22]) {
      ctx2d.fillStyle = '#C99842';
      ctx2d.beginPath();
      ctx2d.arc(cx + kx, cy + rad * 0.10, 11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1E1712';
      ctx2d.beginPath();
      ctx2d.arc(cx + kx, cy + rad * 0.10, 5.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.44,
    metalness: 0.04,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_dial) matByName.mat_clock_dial.color.set(p.dial);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.25);
    }
    if (matByName.mat_clock_dial_face) {
      setDayEmissive(matByName.mat_clock_dial_face, gHex, 0.0);
      setNightEmissive(matByName.mat_clock_dial_face, gHex, 0.28);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };
  const makeCirclePts = (radius, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const holeSegs = lodSeg(24, 16);
  const outerOctPts = makeOctagonPts(L.rCase);
  const backOctPts = makeOctagonPts(L.rCase * 0.94);
  const innerHolePts = makeCirclePts(L.rDial * 0.97, holeSegs);

  const outerCaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerOctPts, L.caseD - L.backD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [innerHolePts]
  }));
  const outerCaseMesh = markNamedPart(makeMesh('clock_outer_case', outerCaseGeo, matWood));
  outerCaseMesh.position.set(0, L.dialY, L.backD + (L.caseD - L.backD) * 0.5);
  animGroup.add(outerCaseMesh);
  outerCaseGeo.dispose();

  const backDrumGeo = makeBeveledExtrude(backOctPts, L.backD + 0.012 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const backDrumMesh = markNamedPart(makeMesh('clock_back_drum', backDrumGeo, matWoodDark));
  backDrumMesh.position.set(0, L.dialY, (L.backD + 0.012 * S) * 0.5);
  animGroup.add(backDrumMesh);
  backDrumGeo.dispose();

  const rearHatchGeo = makeRoundedBox(L.rDial * 0.92, 0.014 * S, 0.006 * S, 1, 2.5);
  const rearHatch = makeMesh('clock_rear_hatch', rearHatchGeo, matWood);
  rearHatch.position.set(0, L.dialY, 0.007 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const hangerPlate = makeMesh('clock_rear_hanger', hangerGeo, matBrass);
  hangerPlate.position.set(0, L.dialY + L.rCase * 0.66, 0.006 * S);
  animGroup.add(hangerPlate);
  hangerGeo.dispose();

  const bumperGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.012 * S, 8);
  bumperGeo.rotateX(Math.PI * 0.5);
  for (const [bi, bx, by] of [[1, -0.58, 0.58], [2, 0.58, 0.58], [3, -0.58, -0.58], [4, 0.58, -0.58]]) {
    const bumper = makeMesh(`clock_wall_bumper_${bi}`, bumperGeo, matIron);
    bumper.position.set(bx * L.rCase, L.dialY + by * L.rCase, 0.005 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const innerTrimRingGeo = new THREE.TorusGeometry(L.rDial * 0.985, 0.011 * S, 10, lodSeg(32, 20));
  const innerTrimRing = makeMesh('clock_inner_brass_ring', innerTrimRingGeo, matBrass);
  innerTrimRing.position.set(0, L.dialY, L.caseD - 0.004 * S);
  animGroup.add(innerTrimRing);
  innerTrimRingGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rDial * 0.945, 0.007 * S, 8, lodSeg(28, 18));
  const glowRing = markNamedPart(makeMesh('clock_night_halo_ring', glowRingGeo, matGlow, false));
  glowRing.position.set(0, L.dialY, L.dialFaceZ + 0.012 * S);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.006 * S], [0.013 * S, 0.013 * S], [0, 0.015 * S]
  ], 10));
  bossGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const boss = makeMesh(`clock_corner_boss_${i + 1}`, bossGeo, matBrass);
    boss.position.set(Math.cos(a) * L.rCase * 0.89, L.dialY + Math.sin(a) * L.rCase * 0.89, L.caseD - 0.003 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const crownPts = [
    [-L.rCase * 0.56, 0],
    [-L.rCase * 0.44, 0.068 * S],
    [-L.rCase * 0.22, 0.115 * S],
    [0, 0.145 * S],
    [L.rCase * 0.22, 0.115 * S],
    [L.rCase * 0.44, 0.068 * S],
    [L.rCase * 0.56, 0],
    [L.rCase * 0.50, -0.026 * S],
    [-L.rCase * 0.50, -0.026 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.caseD * 0.72, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('clock_crown_arch', crownGeo, matWood));
  crownMesh.position.set(0, L.dialY + L.rCase * 0.88, L.caseD * 0.44);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFinial * 1.15, 0], [L.rFinial * 0.95, 0.018 * S],
    [L.rFinial * 0.48, 0.036 * S], [L.rFinial * 1.05, 0.068 * S],
    [L.rFinial * 0.52, 0.098 * S], [L.rFinial * 0.26, 0.128 * S], [0, 0.145 * S]
  ], lodSeg(16, 10)));
  const topFinial = markNamedPart(makeMesh('clock_top_finial', finialGeo, matBrass));
  topFinial.position.set(0, L.dialY + L.rCase * 0.88 + 0.132 * S, L.caseD * 0.44);
  animGroup.add(topFinial);

  const rosetteGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 0.78, 0], [L.rFinial * 0.65, 0.022 * S],
    [L.rFinial * 0.82, 0.045 * S], [L.rFinial * 0.35, 0.064 * S], [0, 0.072 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const ros = makeMesh(`clock_crown_rosette_${sx > 0 ? 'l' : 'r'}`, rosetteGeo, matBrass);
    ros.position.set(sx * L.rCase * 0.40, L.dialY + L.rCase * 0.88 + 0.056 * S, L.caseD * 0.44);
    animGroup.add(ros);
  }
  rosetteGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.96, 0], [L.rDial * 0.96, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(32, 20));
  dialPlateGeo.rotateX(Math.PI * 0.5);
  const dialPlateMesh = markNamedPart(makeMesh('clock_dial_plate', dialPlateGeo, matDial));
  dialPlateMesh.position.set(0, L.dialY, L.dialFaceZ - 0.014 * S);
  animGroup.add(dialPlateMesh);
  dialPlateGeo.dispose();

  mountSurfaceDecal('clock_dial_face_decal', dialPlateMesh, matDialFace, [L.rDial * 1.76, L.rDial * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.dialY, L.hourZ], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1 / 720, spinAxis: 'z' }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.92] });
  const hourPts = [
    [-0.010 * S, -L.rDial * 0.14], [0.010 * S, -L.rDial * 0.14],
    [0.012 * S, L.rDial * 0.30], [0.022 * S, L.rDial * 0.39],
    [0, L.rDial * 0.54], [-0.022 * S, L.rDial * 0.39], [-0.012 * S, L.rDial * 0.30]
  ];
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hourPts, 0.006 * S, 0.0015 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const hourMesh = markNamedPart(makeMesh('clock_hour_hand', hourGeo, matIron));
  hourOffset.add(hourMesh);
  hourGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.dialY, L.minuteZ], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -1 / 60, spinAxis: 'z' }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -1.05] });
  const minutePts = [
    [-0.008 * S, -L.rDial * 0.18], [0.008 * S, -L.rDial * 0.18],
    [0.009 * S, L.rDial * 0.56], [0.016 * S, L.rDial * 0.64],
    [0, L.rDial * 0.80], [-0.016 * S, L.rDial * 0.64], [-0.009 * S, L.rDial * 0.56]
  ];
  const minuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(minutePts, 0.005 * S, 0.0012 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const minuteMesh = markNamedPart(makeMesh('clock_minute_hand', minuteGeo, matIron));
  minuteOffset.add(minuteMesh);
  minuteGeo.dispose();

  const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.010 * S], [0.014 * S, 0.022 * S], [0, 0.028 * S]
  ], 14));
  colletGeo.rotateX(Math.PI * 0.5);
  const colletMesh = makeMesh('clock_center_collet', colletGeo, matBrass);
  colletMesh.position.set(0, L.dialY, L.dialFaceZ + 0.014 * S);
  animGroup.add(colletMesh);
  colletGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.rBezel, L.dialY, L.bezelZ], {
    role: 'bezel_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const bezelRingGeo = new THREE.TorusGeometry(L.rBezel, 0.018 * S, 12, lodSeg(36, 22));
  const bezelRing = markNamedPart(makeMesh('clock_bezel_ring', bezelRingGeo, matBrass));
  bezelRing.position.set(L.rBezel, 0, 0);
  doorOffset.add(bezelRing);
  bezelRingGeo.dispose();

  const bezelGlassGeo = new THREE.CylinderGeometry(L.rBezel * 0.96, L.rBezel * 0.96, 0.006 * S, lodSeg(32, 20));
  bezelGlassGeo.rotateX(Math.PI * 0.5);
  const bezelGlass = markNamedPart(makeMesh('clock_bezel_glass', bezelGlassGeo, matGlass, false));
  bezelGlass.position.set(L.rBezel, 0, 0.004 * S);
  doorOffset.add(bezelGlass);
  bezelGlassGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.036 * S, 8);
  for (const [hi, hy] of [[1, 0.048 * S], [2, -0.048 * S]]) {
    const knuckle = makeMesh(`clock_bezel_hinge_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(0, hy, -0.005 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.046 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const latchMesh = makeMesh('clock_bezel_latch', latchGeo, matBrass);
  latchMesh.position.set(L.rBezel * 2 + 0.012 * S, 0, 0.004 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  if (L.hasPendulum) {
    const pendBoxGeo = makeRecessedPanel(L.pendCaseW, L.pendCaseH + 0.04 * S, L.pendCaseD, 0.048 * S, L.pendCaseD * 0.72, 0.012 * S, { upAxis: '+z' });
    const pendBoxMesh = markNamedPart(makeMesh('clock_pendulum_case', pendBoxGeo, matWood));
    pendBoxMesh.position.set(0, L.pendBotY + (L.pendCaseH + 0.04 * S) * 0.5, L.pendCaseD * 0.5);
    animGroup.add(pendBoxMesh);
    pendBoxGeo.dispose();

    const scrollPts = [
      [0, 0], [0.068 * S, 0.02 * S], [0.056 * S, 0.11 * S],
      [0.018 * S, 0.16 * S], [0, 0.15 * S]
    ];
    for (const sx of [-1, 1]) {
      const sPts = sx > 0 ? scrollPts : scrollPts.map(([px, py]) => [-px, py]).reverse();
      const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sPts, L.pendCaseD * 0.72, 0.008 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
      }));
      const scrollMesh = makeMesh(`clock_side_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matWoodDark);
      scrollMesh.position.set(sx * (L.pendCaseW * 0.5 - 0.012 * S), L.pendTopY - 0.14 * S, L.pendCaseD * 0.42);
      animGroup.add(scrollMesh);
      scrollGeo.dispose();
    }

    const winW = L.pendCaseW - 0.085 * S;
    const winH = L.pendCaseH - 0.095 * S;
    const winGlassGeo = new THREE.BoxGeometry(winW, winH, 0.006 * S);
    const winGlass = markNamedPart(makeMesh('clock_pendulum_glass', winGlassGeo, matGlass, false));
    winGlass.position.set(0, L.pendBotY + L.pendCaseH * 0.52, L.pendCaseD - 0.008 * S);
    animGroup.add(winGlass);
    winGlassGeo.dispose();

    const frameBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.026 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const frameBarVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, winH + 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    for (const [fi, fy] of [[1, winH * 0.5], [2, -winH * 0.5]]) {
      const barH = makeMesh(`clock_win_trim_h_${fi}`, frameBarHGeo, matBrass);
      barH.position.set(0, L.pendBotY + L.pendCaseH * 0.52 + fy, L.pendCaseD + 0.002 * S);
      animGroup.add(barH);
    }
    for (const [fi, fx] of [[1, -winW * 0.5], [2, winW * 0.5]]) {
      const barV = makeMesh(`clock_win_trim_v_${fi}`, frameBarVGeo, matBrass);
      barV.position.set(fx, L.pendBotY + L.pendCaseH * 0.52, L.pendCaseD + 0.002 * S);
      animGroup.add(barV);
    }
    frameBarHGeo.dispose();
    frameBarVGeo.dispose();

    const apronPts = [
      [-L.pendCaseW * 0.52, 0.018 * S], [L.pendCaseW * 0.52, 0.018 * S],
      [L.pendCaseW * 0.36, -0.055 * S], [0, -0.088 * S], [-L.pendCaseW * 0.36, -0.055 * S]
    ];
    const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apronPts, L.pendCaseD * 0.86, 0.010 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const apronMesh = markNamedPart(makeMesh('clock_lower_apron', apronGeo, matWoodDark));
    apronMesh.position.set(0, L.pendBotY, L.pendCaseD * 0.46);
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const botFinial = makeMesh('clock_bottom_finial', finialGeo, matBrass);
    botFinial.rotation.z = Math.PI;
    botFinial.position.set(0, L.pendBotY - 0.072 * S, L.pendCaseD * 0.46);
    animGroup.add(botFinial);

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pendCaseW * 0.56, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    const plaqueMesh = makeMesh('clock_maker_plaque', plaqueGeo, matBrass);
    mountOnBounds(plaqueMesh, apronMesh, '+z', 0.002 * S, [0, -0.022 * S, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B8893A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B2814';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#24170B';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('EST. 1894', w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.40 });
    mountSurfaceDecal('clock_plaque_text', plaqueMesh, matPlaqueDecal, [L.pendCaseW * 0.50, 0.028 * S], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    const pendPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pendPivotY, L.pendCaseD * 0.50], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-18, 18] },
      idleMotion: { swayAmpDeg: 9, swayHz: 0.5 }
    }));
    const pendOffset = makeOffsetGroup(pendPivot, 'pendulum_swing_offset', { rot: [0, 0, 0.11] });

    makeStrutBetween('clock_pendulum_rod', [0, 0, 0], [0, -L.pendLen, 0], 0.0055 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 8, parent: pendOffset
    });

    const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S], [L.rBob * 0.62, -0.013 * S], [L.rBob, -0.004 * S],
      [L.rBob, 0.004 * S], [L.rBob * 0.62, 0.013 * S], [0, 0.016 * S]
    ], lodSeg(24, 14)));
    bobGeo.rotateX(Math.PI * 0.5);
    const bobMesh = markNamedPart(makeMesh('clock_pendulum_bob', bobGeo, matBrass));
    bobMesh.position.set(0, -L.pendLen, 0);
    pendOffset.add(bobMesh);
    bobGeo.dispose();

    const nutGeo = new THREE.CylinderGeometry(0.009 * S, 0.007 * S, 0.018 * S, 8);
    const nutMesh = makeMesh('clock_pendulum_nut', nutGeo, matIron);
    nutMesh.position.set(0, -L.pendLen - L.rBob - 0.004 * S, 0);
    pendOffset.add(nutMesh);
    nutGeo.dispose();
  }
  finialGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.dialY, L.dialFaceZ + 0.032 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.dialY + L.rCase * 0.88 + 0.28 * S, L.caseD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_clock_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}