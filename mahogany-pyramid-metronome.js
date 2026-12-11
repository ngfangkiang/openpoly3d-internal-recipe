// Asset: mahogany_pyramid_metronome | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mahogany_pyramid_metronome',
  name: 'Mahogany Pyramid Metronome',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'kinetic_pendulum', 'windup_mechanism', 'customizable_colorway'],
  sceneTags: ['metronome', 'mahogany', 'music', 'clockwork', 'retro', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed tempo bay center for musical status VFX or tiny charm pickups',
    top_stack: 'Pyramid crown cap for small tabletop props or status indicators',
    slot_1: 'Front plinth ledge for resting a tuning fork or spare key'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'ebony_concert', 'walnut_antique']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasBellChime: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pendulumSwing: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: -1.0,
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Concert',
      values: { colorway: 'royal_mahogany', accentColor: '', caseHeight: 0.44, hasBellChime: true, pendulumSwing: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Walnut',
      values: { colorway: 'walnut_antique', accentColor: '', caseHeight: 0.36, hasBellChime: false, pendulumSwing: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ebony Conservatory',
      values: { colorway: 'ebony_concert', accentColor: '', caseHeight: 0.54, hasBellChime: true, pendulumSwing: -0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nocturne Stage Tempo',
      values: { colorway: 'ebony_concert', accentColor: '#FF9E2C', caseHeight: 0.46, hasBellChime: true, pendulumSwing: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Studio Walnut Minimal',
      values: { colorway: 'walnut_antique', accentColor: '#00E5FF', caseHeight: 0.42, hasBellChime: false, pendulumSwing: -0.45, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'brass_tuning_fork_stand',
    'vintage_sheet_music_stand',
    'antique_gramophone_player',
    'pocket_brass_stopwatch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'ebony_concert', 'walnut_antique'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseHeight = clamp(options.caseHeight, 0.36, 0.54, 0.44);
  const hasBellChime = options.hasBellChime !== undefined ? Boolean(options.hasBellChime) : true;
  const pendulumSwing = clamp(options.pendulumSwing, -1.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseHeight, hasBellChime, pendulumSwing, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany: { wood: '#6E2E1E', darkWood: '#3A1912', trim: '#D6A44B', steel: '#C2CCD6', velvet: '#2E1A18', jewel: '#FF9E2C' },
    ebony_concert:  { wood: '#2B2D34', darkWood: '#191B20', trim: '#E0B556', steel: '#CFD8E2', velvet: '#4A1E28', jewel: '#00E5FF' },
    walnut_antique: { wood: '#8A5A36', darkWood: '#4E311C', trim: '#C49548', steel: '#B6C0CA', velvet: '#23382E', jewel: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.38);
  const footH = 0.018 * S;
  const plinthH = 0.032 * S;
  const coveH = 0.018 * S;
  const plinthW = 0.255 * S;
  const plinthD = 0.245 * S;
  const plinthTopY = footH + plinthH + coveH;

  const bodyH = caseHeight * S;
  const lowerH = bodyH * 0.27;
  const bayH = bodyH * 0.61;
  const capH = bodyH * 0.12;

  const baseW = 0.215 * S;
  const baseD = 0.205 * S;
  const taperTopRatio = 0.44;
  const topW = baseW * taperTopRatio;
  const topD = baseD * taperTopRatio;

  const bayFracBot = lowerH / bodyH;
  const bayFracTop = (lowerH + bayH) / bodyH;
  const bayBotY = plinthTopY + lowerH;
  const bayTopY = bayBotY + bayH;
  const bayMidY = bayBotY + bayH * 0.5;
  const capTopY = bayTopY + capH;

  const bayBotW = baseW + (topW - baseW) * bayFracBot;
  const bayTopW = baseW + (topW - baseW) * bayFracTop;
  const bayBotD = baseD + (topD - baseD) * bayFracBot;
  const bayTopD = baseD + (topD - baseD) * bayFracTop;

  const slopeX = Math.atan2((baseW - topW) * 0.5, bodyH);
  const slopeZ = Math.atan2((baseD - topD) * 0.5, bodyH);
  const wallT = 0.022 * S;

  const pendulumY = bayBotY + 0.016 * S;
  const pendulumZ = 0.016 * S;
  const rodLen = bayH * 0.90;
  const swingRad = pendulumSwing * 0.46;
  const weightPosFrac = 0.48 + 0.18 * Math.abs(pendulumSwing);
  const weightY = rodLen * weightPosFrac;
  const topCapY = capTopY + (hasBellChime ? 0.038 * S : 0.012 * S);

  const L = strictLayout({
    S, smooth, footH, plinthH, coveH, plinthW, plinthD, plinthTopY,
    bodyH, lowerH, bayH, capH, baseW, baseD, topW, topD,
    bayBotY, bayTopY, bayMidY, capTopY, bayBotW, bayTopW, bayBotD, bayTopD,
    slopeX, slopeZ, wallT, pendulumY, pendulumZ, rodLen, swingRad, weightY, topCapY
  });

  const matWood = makeMat('mat_mahogany_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.03, microKind: 'wood', clearcoat: 0.25, clearcoatRoughness: 0.32
  });
  const matDarkWood = makeMat('mat_ebony_trim', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_bay_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
    color: '#262930', roughness: 0.90, metalness: 0.01, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_aged_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pendulum_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matJewel = makeMat('mat_tempo_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.15,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.16,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBayLamp = makeMat('mat_bay_lamp', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.16, metalness: 0.05,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.08,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_mahogany_wood) matByName.mat_mahogany_wood.color.set(p.wood);
    if (matByName.mat_ebony_trim) matByName.mat_ebony_trim.color.set(p.darkWood);
    if (matByName.mat_bay_velvet) matByName.mat_bay_velvet.color.set(p.velvet);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.trim);
    if (matByName.mat_pendulum_steel) matByName.mat_pendulum_steel.color.set(p.steel);
    if (matByName.mat_tempo_jewel) {
      matByName.mat_tempo_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_tempo_jewel, jHex, 0.16);
      setNightEmissive(matByName.mat_tempo_jewel, jHex, 1.45);
    }
    if (matByName.mat_bay_lamp) {
      setDayEmissive(matByName.mat_bay_lamp, '#FFF4DC', 0.08);
      setNightEmissive(matByName.mat_bay_lamp, jHex, 1.15);
    }
  });

  // 1. Stepped Plinth & Four Turned Brass/Rubber Feet
  const rFoot = 0.017 * S;
  const footPadGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot * 0.98, 0.005 * S], [rFoot * 0.88, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const footBrassGeo = makeLatheProfile([
    [0, 0.005 * S], [rFoot * 0.86, 0.005 * S], [rFoot * 1.05, 0.011 * S],
    [rFoot * 0.78, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.028 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.028 * S);
      const pad = makeMesh(`metronome_foot_pad_${tag}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      const brassFoot = makeMesh(`metronome_foot_brass_${tag}`, footBrassGeo, matBrass);
      brassFoot.position.set(fx, 0, fz);
      animGroup.add(pad, brassFoot);
    }
  }
  footPadGeo.dispose();
  footBrassGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.95, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('metronome_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coveGeo = makeRoundedBox(L.plinthW * 0.90, L.coveH + 0.006 * S, L.plinthD * 0.90, 0.007 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.92, taperAnchor: 'bottom'
  });
  const coveMesh = makeMesh('metronome_plinth_cove', coveGeo, matDarkWood);
  coveMesh.position.set(0, L.footH + L.plinthH + L.coveH * 0.5 - 0.002 * S, 0);
  animGroup.add(coveMesh);
  coveGeo.dispose();

  // 2. Lower Solid Tapered Mahogany Case
  const lowerTaper = L.bayBotW / L.baseW;
  const lowerCaseGeo = makeRoundedBox(L.baseW, L.lowerH + 0.010 * S, L.baseD, 0.011 * S, {
    segments: 2, smoothness: L.smooth, taper: lowerTaper, taperAnchor: 'bottom'
  });
  const lowerCaseMesh = markNamedPart(makeMesh('metronome_lower_case', lowerCaseGeo, matWood));
  lowerCaseMesh.position.set(0, L.plinthTopY + L.lowerH * 0.5 - 0.003 * S, 0);
  animGroup.add(lowerCaseMesh);
  lowerCaseGeo.dispose();

  // Brass waist molding collar separating lower case from tempo bay
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayBotW + 0.012 * S, 0.012 * S, L.bayBotD + 0.012 * S, 0.004 * S, 1, 2.6));
  const collarMesh = makeMesh('metronome_waist_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.bayBotY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Upper Hollow-Front Pyramid Shell (Sloped Back Wall + Side Cheeks + Cap)
  const upperTaper = L.bayTopW / L.bayBotW;
  const backWallH = L.bayH / Math.cos(L.slopeZ) + 0.010 * S;
  const backWallZ = -0.25 * (L.bayBotD + L.bayTopD) + L.wallT * 0.45;
  const backWallGeo = makeRoundedBox(L.bayBotW, backWallH, L.wallT, 0.007 * S, {
    segments: 2, smoothness: L.smooth, taper: upperTaper, taperAnchor: 'bottom'
  });
  const backWallMesh = markNamedPart(makeMesh('metronome_back_wall', backWallGeo, matWood));
  backWallMesh.position.set(0, L.bayMidY, backWallZ);
  backWallMesh.rotation.x = L.slopeZ;
  animGroup.add(backWallMesh);
  backWallGeo.dispose();

  const cheekShape = [
    [-L.bayBotD * 0.5, -0.004 * S],
    [L.bayBotD * 0.5, -0.004 * S],
    [L.bayTopD * 0.5, L.bayH + 0.006 * S],
    [-L.bayTopD * 0.5, L.bayH + 0.006 * S]
  ];
  const cheekGeo = makeBeveledExtrude(cheekShape, L.wallT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheekX = sgn * (0.25 * (L.bayBotW + L.bayTopW) - L.wallT * 0.45);
    const cheek = markNamedPart(makeMesh(`metronome_side_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(cheekX, L.bayBotY, 0);
    cheek.rotation.z = sgn * L.slopeX;
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Interior dark velvet backplane inside the tempo bay
  const bayInnerBotW = L.bayBotW - L.wallT * 2.1;
  const bayInnerTopW = L.bayTopW - L.wallT * 2.1;
  const bayBackGeo = makeRoundedBox(bayInnerBotW, L.bayH - 0.008 * S, 0.012 * S, 0.003 * S, {
    segments: 1, smoothness: 2.5, taper: bayInnerTopW / bayInnerBotW, taperAnchor: 'bottom'
  });
  const bayBackMesh = makeMesh('metronome_bay_velvet_back', bayBackGeo, matVelvet);
  bayBackMesh.position.set(0, L.bayMidY, -0.012 * S);
  animGroup.add(bayBackMesh);
  bayBackGeo.dispose();

  // Recessed tempo bay brass scale plate + 512px Italian Tempo Markings Decal
  const plateW = bayInnerBotW * 0.64;
  const plateH = L.bayH * 0.88;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.008 * S, 0.003 * S, {
    segments: 1, smoothness: 2.6, taper: 0.54, taperAnchor: 'bottom'
  }));
  const tempoPlateMesh = markNamedPart(makeMesh('metronome_tempo_plate', plateGeo, matBrass));
  tempoPlateMesh.position.set(0, L.bayMidY + 0.004 * S, -0.003 * S);
  animGroup.add(tempoPlateMesh);
  plateGeo.dispose();

  const matTempoScale = makeCanvasDecal('mat_tempo_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EBD7A7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3114';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#7A5424';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#2B1B0C';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAELZEL', w * 0.5, 44, w - 48);

    ctx2d.strokeStyle = '#3A2410';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 58);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.stroke();

    const marks = [
      ['40', 'LARGO'], ['56', 'LARGHETTO'], ['66', 'ADAGIO'], ['80', 'ANDANTE'],
      ['104', 'MODERATO'], ['126', 'ALLEGRO'], ['168', 'PRESTO'], ['208', 'PRESTISSIMO']
    ];
    for (let i = 0; i < marks.length; i++) {
      const y = 84 + i * ((h - 126) / (marks.length - 1));
      ctx2d.strokeStyle = '#2B1B0C';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 - 26, y);
      ctx2d.lineTo(w * 0.5 + 26, y);
      ctx2d.stroke();

      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(marks[i][0], w * 0.5 - 32, y + 6, w * 0.34);

      ctx2d.font = 'bold 13px serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(marks[i][1], w * 0.5 + 32, y + 5, w * 0.36);
    }
  }, { width: 256, height: 512, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('metronome_tempo_scale_face', tempoPlateMesh, matTempoScale, [plateW * 0.72, plateH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top Mahogany Pyramid Cap + Recessed Night Bay Lamp Strip
  const capTaper = L.topW / L.bayTopW;
  const capGeo = makeRoundedBox(L.bayTopW + 0.006 * S, L.capH + 0.006 * S, L.bayTopD + 0.006 * S, 0.009 * S, {
    segments: 2, smoothness: L.smooth, taper: capTaper, taperAnchor: 'bottom'
  });
  const capMesh = markNamedPart(makeMesh('metronome_pyramid_cap', capGeo, matWood));
  capMesh.position.set(0, L.bayTopY + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const bayLampGeo = makeRoundedBox(bayInnerTopW * 0.78, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  const bayLampMesh = makeMesh('metronome_bay_lamp', bayLampGeo, matBayLamp, false);
  bayLampMesh.position.set(0, L.bayTopY - 0.005 * S, 0.018 * S);
  animGroup.add(bayLampMesh);
  bayLampGeo.dispose();

  // Pendulum rest catch hook inside upper-right bay
  const hookGeo = makeTaperedTube([
    [bayInnerTopW * 0.34, L.bayTopY - 0.022 * S, -0.002 * S],
    [bayInnerTopW * 0.30, L.bayTopY - 0.024 * S, 0.018 * S],
    [bayInnerTopW * 0.16, L.bayTopY - 0.028 * S, 0.022 * S]
  ], 0.0028 * S, 8, 6);
  const hookMesh = makeMesh('metronome_pendulum_catch', hookGeo, matBrass);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // 4. Articulated Swinging Pendulum (lever_pivot -> pendulum_sway_offset -> weight_slide_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pendulumY, L.pendulumZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    idleMotion: { swayAmpDeg: 24, swayHz: 1.0 }
  }));
  const pendulumOff = makeOffsetGroup(leverPivot, 'pendulum_sway_offset', { rot: [0, 0, L.swingRad] });

  const rBoss = 0.015 * S;
  const bossGeo = makeLatheProfile([
    [0, -0.016 * S], [rBoss, -0.016 * S], [rBoss * 1.08, -0.004 * S],
    [rBoss * 0.85, 0.008 * S], [0, 0.010 * S]
  ], 12);
  const bossMesh = markNamedPart(makeMesh('metronome_pendulum_boss', bossGeo, matBrass));
  bossMesh.rotation.x = Math.PI * 0.5;
  pendulumOff.add(bossMesh);
  bossGeo.dispose();

  const rodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0065 * S, L.rodLen, 0.0038 * S, 0.0012 * S, 1, 2.6));
  const rodMesh = markNamedPart(makeMesh('metronome_pendulum_rod', rodGeo, matSteel));
  rodMesh.position.set(0, L.rodLen * 0.5, 0);
  pendulumOff.add(rodMesh);
  rodGeo.dispose();

  const rodTipGeo = makeLatheProfile([
    [0, 0], [0.0045 * S, 0], [0.0062 * S, 0.008 * S], [0.0018 * S, 0.020 * S], [0, 0.022 * S]
  ], 10);
  const rodTipMesh = makeMesh('metronome_pendulum_tip', rodTipGeo, matBrass);
  rodTipMesh.position.set(0, L.rodLen - 0.002 * S, 0);
  pendulumOff.add(rodTipMesh);
  rodTipGeo.dispose();

  // Sliding Brass Tempo Weight (prismatic_slide along Y on pendulum rod)
  const weightPivot = markNamedPart(mountPivotAtLocal('weight_slide_pivot', pendulumOff, [0, 0, 0], {
    role: 'tempo_weight_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0.045 * S, L.rodLen - 0.050 * S] },
    defaultOpenRatio: L.weightY / L.rodLen
  }));
  const weightOff = makeOffsetGroup(weightPivot, 'weight_slide_offset', { pos: [0, L.weightY, 0] });

  const weightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, -0.020 * S], [0.014 * S, -0.020 * S],
    [0.020 * S, 0.018 * S], [-0.020 * S, 0.018 * S]
  ], 0.016 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));
  const weightMesh = markNamedPart(makeMesh('metronome_tempo_weight', weightGeo, matBrass));
  weightMesh.position.set(0, 0, 0.002 * S);
  weightOff.add(weightMesh);
  weightGeo.dispose();

  const weightGem = makeMesh('metronome_tempo_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0))), matJewel, false);
  weightGem.position.set(0, 0.002 * S, 0.012 * S);
  weightOff.add(weightGem);

  // 5. Right-Side (-X) Brass Butterfly Winding Key (winder_pivot)
  const winderY = L.plinthTopY + L.lowerH * 0.52;
  const winderWallX = -(L.baseW * 0.5 - Math.tan(L.slopeX) * (L.lowerH * 0.52));
  const winderEscGeo = makeLatheProfile([
    [0, -0.008 * S], [0.014 * S, -0.008 * S], [0.016 * S, 0.003 * S], [0.010 * S, 0.007 * S], [0, 0.007 * S]
  ], 12);
  const winderEsc = makeMesh('metronome_winder_escutcheon', winderEscGeo, matBrass);
  winderEsc.position.set(winderWallX, winderY, 0);
  winderEsc.rotation.z = Math.PI * 0.5;
  animGroup.add(winderEsc);
  winderEscGeo.dispose();

  const winderPivot = markNamedPart(mountPivotAtLocal('winder_pivot', animGroup, [winderWallX - 0.006 * S, winderY, 0], {
    role: 'windup_key',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const winderOff = makeOffsetGroup(winderPivot, 'winder_rest_offset', { rot: [0.35, 0, 0] });
  makeStrutBetween('metronome_winder_shaft', [0.010 * S, 0, 0], [-0.026 * S, 0, 0], 0.0045 * S, matBrass, {
    parent: winderOff, embed: 0.004 * S
  });
  const keyWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, -0.026 * S], [0.012 * S, -0.022 * S], [0.015 * S, -0.008 * S],
    [0.008 * S, 0], [0.015 * S, 0.008 * S], [0.012 * S, 0.022 * S],
    [-0.006 * S, 0.026 * S], [-0.012 * S, 0.010 * S], [-0.007 * S, 0], [-0.012 * S, -0.010 * S]
  ], 0.0055 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const keyWingMesh = markNamedPart(makeMesh('metronome_winder_wings', keyWingGeo, matBrass));
  keyWingMesh.position.set(-0.028 * S, 0, 0);
  winderOff.add(keyWingMesh);
  keyWingGeo.dispose();

  // 6. Front Maker's Brass Nameplate Plaque on Lower Case (+Z)
  const frontPlaqueZ = L.baseD * 0.5 - Math.tan(L.slopeZ) * (L.lowerH * 0.50) + 0.004 * S;
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const frontPlaqueMesh = markNamedPart(makeMesh('metronome_front_plaque', frontPlaqueGeo, matBrass));
  frontPlaqueMesh.position.set(0, L.plinthTopY + L.lowerH * 0.50, frontPlaqueZ);
  frontPlaqueMesh.rotation.x = -L.slopeZ;
  animGroup.add(frontPlaqueMesh);
  frontPlaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_front_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1A10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B556';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D080';
    ctx2d.font = 'bold 22px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAKTMEISTER', w * 0.5, h * 0.52, w - 28);
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('PRECISION CHRONO', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.28 });

  mountSurfaceDecal('metronome_front_plaque_face', frontPlaqueMesh, matFrontDecal, [0.076 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Rear Acoustic Resonance Panel & Serial Badge (-Z Back-3/4 Polish)
  const rearRecessZ = -L.baseD * 0.5 + Math.tan(L.slopeZ) * (L.lowerH * 0.50) - 0.002 * S;
  const rearPanelGeo = makeRecessedPanel(L.baseW * 0.66, L.lowerH * 0.68, 0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanelMesh = markNamedPart(makeMesh('metronome_rear_panel', rearPanelGeo, matDarkWood));
  rearPanelMesh.position.set(0, L.plinthTopY + L.lowerH * 0.50, rearRecessZ);
  rearPanelMesh.rotation.x = L.slopeZ;
  animGroup.add(rearPanelMesh);
  rearPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.46, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const ly = L.plinthTopY + L.lowerH * (0.36 + i * 0.14);
    const lz = -L.baseD * 0.5 + Math.tan(L.slopeZ) * (ly - L.plinthTopY) - 0.005 * S;
    const louver = makeMesh(`metronome_rear_louver_${i + 1}`, louverGeo, matBrass);
    louver.position.set(0, ly, lz);
    louver.rotation.x = L.slopeZ;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.007 * S, 0.002 * S, 1, 2.6));
  const rearBadgeMesh = makeMesh('metronome_rear_serial_badge', rearBadgeGeo, matBrass);
  rearBadgeMesh.position.set(0, L.bayMidY - 0.020 * S, backWallZ - L.wallT * 0.52);
  rearBadgeMesh.rotation.x = L.slopeZ;
  animGroup.add(rearBadgeMesh);
  rearBadgeGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A44B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EBD08A';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO. 1815-A', w * 0.5, h * 0.62, w - 20);
  }, { width: 192, height: 80, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('metronome_rear_serial_face', rearBadgeMesh, matRearDecal, [0.056 * S, 0.020 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Conditional Structure: Bell-Chime Pull Mechanism, Crown Acorn Finial & Brass Corner Guards
  if (hasBellChime) {
    const bellWallX = L.baseW * 0.5 - Math.tan(L.slopeX) * (L.lowerH * 0.52);
    const bellPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.036 * S, 0.036 * S, 0.003 * S, 1, 2.6));
    const bellPlate = markNamedPart(makeMesh('metronome_bell_plate', bellPlateGeo, matBrass));
    bellPlate.position.set(bellWallX + 0.002 * S, winderY, 0);
    bellPlate.rotation.z = L.slopeX;
    animGroup.add(bellPlate);
    bellPlateGeo.dispose();

    const bellPullPivot = markNamedPart(mountPivotAtLocal('bell_pull_pivot', animGroup, [bellWallX + 0.004 * S, winderY, 0], {
      role: 'bell_selector_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [0, 0.024 * S] },
      defaultOpenRatio: 0.4
    }));
    const bellPullOff = makeOffsetGroup(bellPullPivot, 'bell_pull_offset', { pos: [0.010 * S, 0, 0] });
    makeStrutBetween('metronome_bell_rod', [-0.012 * S, 0, 0], [0.016 * S, 0, 0], 0.0032 * S, matSteel, {
      parent: bellPullOff, embed: 0.003 * S
    });
    const rKnob = 0.0095 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 0.65, 0], [rKnob, 0.006 * S], [rKnob * 0.92, 0.012 * S], [0, 0.014 * S]
    ], 12);
    const knobMesh = makeMesh('metronome_bell_knob', knobGeo, matBrass);
    knobMesh.position.set(0.014 * S, 0, 0);
    knobMesh.rotation.z = -Math.PI * 0.5;
    bellPullOff.add(knobMesh);
    knobGeo.dispose();

    // Crown Brass Plinth & Turned Acorn Finial (Top-Down Focal Detail)
    const crownCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.72, 0.010 * S, L.topD * 0.72, 0.004 * S, 1, 2.6));
    const crownCollar = makeMesh('metronome_crown_collar', crownCollarGeo, matBrass);
    crownCollar.position.set(0, L.capTopY + 0.003 * S, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const rFinial = 0.015 * S;
    const finialGeo = makeLatheProfile([
      [0, 0], [rFinial * 0.92, 0], [rFinial * 0.55, 0.008 * S],
      [rFinial, 0.018 * S], [rFinial * 0.72, 0.028 * S], [0, 0.036 * S]
    ], 14);
    const finialMesh = markNamedPart(makeMesh('metronome_crown_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.capTopY + 0.006 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // Four Brass Corner Edge Straps along the Pyramid Ribs
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `metronome_corner_rib_${tag}`,
          [sx * (L.bayBotW * 0.5 - 0.003 * S), L.bayBotY + 0.004 * S, sz * (L.bayBotD * 0.5 - 0.003 * S)],
          [sx * (L.bayTopW * 0.5 - 0.003 * S), L.bayTopY - 0.004 * S, sz * (L.bayTopD * 0.5 - 0.003 * S)],
          0.0042 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
        );
      }
    }
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bayMidY, 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topCapY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.plinthD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_metronome_body',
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