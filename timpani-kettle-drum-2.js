// Asset: timpani_kettle_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Orchestral copper kettle timpani with 6 T-handle tension lugs, suspension frame, pitch gauge, and hinged foot pedal.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'timpani_kettle_drum',
  name: 'Timpani Kettle Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'playable_instrument', 'hinged_pedal', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'orchestra', 'percussion', 'timpani', 'drum', 'copper', 'concert'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the taut timpani drumhead for mallet strike VFX or resting accessories',
    slot_1: 'Side counterhoop mallet cradle for hanging percussion mallets',
    top_stack: 'Drumhead top plane for small stage props or tuning accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'symphonic_copper',
      options: ['symphonic_copper', 'concert_brass', 'obsidian_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kettleDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasMalletPair: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pedalPress: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Symphonic Copper Timpani',
      values: { colorway: 'symphonic_copper', accentColor: '', kettleDiameter: 0.72, hasMalletPair: true, pedalPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact High-Pitch 23"',
      values: { colorway: 'concert_brass', accentColor: '', kettleDiameter: 0.58, hasMalletPair: false, pedalPress: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Bass 32" Kettle',
      values: { colorway: 'symphonic_copper', accentColor: '', kettleDiameter: 0.86, hasMalletPair: true, pedalPress: 0.6, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Concert Pit Spotlight',
      values: { colorway: 'obsidian_stage', accentColor: '#FF9E2C', kettleDiameter: 0.76, hasMalletPair: true, pedalPress: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass Pit Timpani Solo',
      values: { colorway: 'concert_brass', accentColor: '#00E5FF', kettleDiameter: 0.80, hasMalletPair: false, pedalPress: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concert_grand_piano',
    'orchestra_music_stand',
    'stage_condenser_mic',
    'percussion_mallet_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['symphonic_copper', 'concert_brass', 'obsidian_stage'], 'symphonic_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kettleDiameter = clamp(options.kettleDiameter, 0.58, 0.86, 0.72);
  const hasMalletPair = options.hasMalletPair !== undefined ? Boolean(options.hasMalletPair) : true;
  const pedalPress = clamp(options.pedalPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, kettleDiameter, hasMalletPair, pedalPress, nightMode, scale: scaleVal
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
    symphonic_copper: {
      kettle: '#C86D3B',
      trim: '#D8B268',
      frame: '#343A44',
      head: '#F5EBD8',
      rubber: '#262A30',
      wood: '#C59A62',
      felt: '#FAF4E8',
      glow: '#FF9E2C'
    },
    concert_brass: {
      kettle: '#D4A24C',
      trim: '#C4CFD8',
      frame: '#2D343E',
      head: '#F2E7D0',
      rubber: '#23272E',
      wood: '#9C6B3F',
      felt: '#FFF6E5',
      glow: '#FFF2A6'
    },
    obsidian_stage: {
      kettle: '#3A414E',
      trim: '#C6D2DE',
      frame: '#22262E',
      head: '#ECE4D6',
      rubber: '#1C2026',
      wood: '#7A4F2B',
      felt: '#E64B58',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.symphonic_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rKettle = kettleDiameter * 0.5 * S;
  const drumHeadY = 0.80 * S;
  const kettleBotY = 0.25 * S;
  const rRim = rKettle + 0.030 * S;
  const suspRingY = drumHeadY - 0.115 * S;
  const rSusp = rRim + 0.008 * S;
  const casterH = 0.068 * S;
  const rCaster = 0.028 * S;
  const baseRingY = casterH + 0.024 * S;
  const rBase = rKettle * 0.72;
  const pedalPivotY = baseRingY + 0.056 * S;
  const pedalPivotZ = rBase + 0.055 * S;
  const pedalLen = 0.23 * S;
  const pedalW = 0.102 * S;
  const pedalTiltRad = (pedalPress - 0.35) * 0.42;

  const L = strictLayout({
    S,
    rKettle,
    drumHeadY,
    kettleBotY,
    rRim,
    suspRingY,
    rSusp,
    casterH,
    rCaster,
    baseRingY,
    rBase,
    pedalPivotY,
    pedalPivotZ,
    pedalLen,
    pedalW,
    pedalTiltRad,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matKettle = makeMat('mat_timpani_kettle', 'primary_surface', {
    color: pal.kettle,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.18
  });
  const matTrim = makeMat('mat_timpani_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_timpani_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.44,
    metalness: 0.46,
    hdrMetalness: 0.78
  });
  const matHead = makeMat('mat_timpani_head', 'organic_skin', {
    color: pal.head,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.22
  });
  const matRubber = makeMat('mat_timpani_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.30
  });
  const matWood = makeMat('mat_timpani_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matFelt = makeMat('mat_timpani_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.90,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matGlow = makeMat('mat_timpani_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.symphonic_copper;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_timpani_kettle) matByName.mat_timpani_kettle.color.set(p.kettle);
    if (matByName.mat_timpani_trim) matByName.mat_timpani_trim.color.set(p.trim);
    if (matByName.mat_timpani_frame) matByName.mat_timpani_frame.color.set(p.frame);
    if (matByName.mat_timpani_head) matByName.mat_timpani_head.color.set(p.head);
    if (matByName.mat_timpani_rubber) matByName.mat_timpani_rubber.color.set(p.rubber);
    if (matByName.mat_timpani_wood) matByName.mat_timpani_wood.color.set(p.wood);
    if (matByName.mat_timpani_felt) matByName.mat_timpani_felt.color.set(p.felt);
    if (matByName.mat_timpani_glow) {
      matByName.mat_timpani_glow.color.set(gHex);
      setDayEmissive(matByName.mat_timpani_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_timpani_glow, gHex, 1.45);
    }
  });

  // 1. Parabolic Hammered Copper Kettle Bowl (watertight closed lathe)
  const bowlH = L.drumHeadY - 0.022 * S - L.kettleBotY;
  const bowlPairs = [[0, L.kettleBotY]];
  const bowlSteps = 10;
  for (let i = 1; i <= bowlSteps; i++) {
    const t = i / bowlSteps;
    const y = L.kettleBotY + bowlH * t;
    const r = L.rKettle * Math.pow(Math.sin(t * Math.PI * 0.5), 0.72);
    bowlPairs.push([r, y]);
  }
  bowlPairs.push([L.rKettle + 0.008 * S, L.drumHeadY - 0.014 * S]);
  bowlPairs.push([L.rKettle - 0.012 * S, L.drumHeadY - 0.018 * S]);
  bowlPairs.push([0, L.drumHeadY - 0.036 * S]);

  const kettleGeo = makeLatheProfile(bowlPairs, lodSeg(24, 14));
  const kettleMesh = markNamedPart(makeMesh('timpani_kettle_bowl', kettleGeo, matKettle));
  animGroup.add(kettleMesh);
  kettleGeo.dispose();

  // Bottom vent boss & central spider pedestal column
  const bossGeo = makeLatheProfile([
    [0, L.kettleBotY - 0.032 * S],
    [0.088 * S, L.kettleBotY - 0.030 * S],
    [0.105 * S, L.kettleBotY + 0.004 * S],
    [0.095 * S, L.kettleBotY + 0.026 * S],
    [0, L.kettleBotY + 0.028 * S]
  ], lodSeg(14, 10));
  const bossMesh = markNamedPart(makeMesh('timpani_kettle_boss', bossGeo, matTrim));
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.baseRingY - 0.014 * S],
    [0.072 * S, L.baseRingY - 0.014 * S],
    [0.068 * S, L.baseRingY + 0.028 * S],
    [0.044 * S, L.baseRingY + 0.048 * S],
    [0.042 * S, L.kettleBotY - 0.015 * S],
    [0.064 * S, L.kettleBotY + 0.006 * S],
    [0, L.kettleBotY + 0.008 * S]
  ], lodSeg(14, 10));
  const centerCol = markNamedPart(makeMesh('timpani_center_column', colGeo, matFrame));
  animGroup.add(centerCol);
  colGeo.dispose();

  // 2. Taut Calfskin/Mylar Drumhead + Top-Down Circular Tonal Decal
  const headGeo = makeLatheProfile([
    [0, L.drumHeadY - 0.020 * S],
    [L.rKettle - 0.004 * S, L.drumHeadY - 0.018 * S],
    [L.rKettle - 0.002 * S, L.drumHeadY - 0.002 * S],
    [L.rKettle * 0.82, L.drumHeadY + 0.002 * S],
    [0, L.drumHeadY + 0.003 * S]
  ], lodSeg(24, 14));
  const headMesh = markNamedPart(makeMesh('timpani_drumhead', headGeo, matHead));
  animGroup.add(headMesh);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_timpani_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 98, 62, 0.34)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(130, 98, 62, 0.22)';
    ctx2d.lineWidth = 2.5;
    ctx2d.setLineDash([10, 8]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = 'rgba(110, 74, 42, 0.52)';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SYMPHONY', cx, cy - rad * 0.68, w * 0.52);
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('CONCERT TIMPANI', cx, cy - rad * 0.56, w * 0.54);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, clipCircle: true });

  const headDecalDia = L.rKettle * 1.78;
  mountSurfaceDecal('timpani_head_graphic', headMesh, matHeadDecal, [headDecalDia, headDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Counterhoop, Lower Suspension Ring, and Base Ring
  const ringSegs = lodSeg(24, 14);
  const makeCirclePts = (r, y, count) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.sin(a) * r, y, Math.cos(a) * r]);
    }
    return pts;
  };

  const hoopGeo = makeTaperedTube(makeCirclePts(L.rRim, L.drumHeadY - 0.004 * S, ringSegs), 0.017 * S, ringSegs, 8, {
    closed: true, profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0]
  });
  const counterhoop = markNamedPart(makeMesh('timpani_counterhoop', hoopGeo, matTrim));
  animGroup.add(counterhoop);
  hoopGeo.dispose();

  const suspGeo = makeTaperedTube(makeCirclePts(L.rSusp, L.suspRingY, ringSegs), 0.014 * S, ringSegs, 8, {
    closed: true, profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0]
  });
  const suspRing = markNamedPart(makeMesh('timpani_suspension_ring', suspGeo, matFrame));
  animGroup.add(suspRing);
  suspGeo.dispose();

  const baseRingGeo = makeTaperedTube(makeCirclePts(L.rBase, L.baseRingY, ringSegs), 0.018 * S, ringSegs, 8, {
    closed: true, profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0]
  });
  const baseRing = markNamedPart(makeMesh('timpani_base_ring', baseRingGeo, matFrame));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // 4. Six Vertical Suspension Struts, Tension Rods & Stylized T-Handle Tuning Lugs
  const lugHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.015 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const hoopEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (let i = 0; i < 6; i++) {
    const ang = ((i * 60 + 30) * Math.PI) / 180;
    const sn = Math.sin(ang);
    const cs = Math.cos(ang);
    const idx = i + 1;

    makeStrutBetween(
      `timpani_strut_${idx}`,
      [sn * L.rBase, L.baseRingY, cs * L.rBase],
      [sn * L.rSusp, L.suspRingY, cs * L.rSusp],
      [0.013 * S, 0.011 * S],
      matFrame,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );

    // Kettle-to-suspension-ring radial support tab
    makeStrutBetween(
      `timpani_kettle_tab_${idx}`,
      [sn * (L.rKettle * 0.92), L.suspRingY, cs * (L.rKettle * 0.92)],
      [sn * L.rSusp, L.suspRingY, cs * L.rSusp],
      0.010 * S,
      matTrim,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 6 }
    );

    const lugX = sn * (L.rSusp + 0.012 * S);
    const lugZ = cs * (L.rSusp + 0.012 * S);
    const lug = makeMesh(`timpani_lug_${idx}`, lugHousingGeo, matFrame);
    lug.position.set(lugX, L.suspRingY + 0.016 * S, lugZ);
    lug.rotation.y = ang;
    animGroup.add(lug);

    const ear = makeMesh(`timpani_hoop_ear_${idx}`, hoopEarGeo, matTrim);
    ear.position.set(sn * (L.rRim + 0.014 * S), L.drumHeadY - 0.002 * S, cs * (L.rRim + 0.014 * S));
    ear.rotation.y = ang;
    animGroup.add(ear);

    makeStrutBetween(
      `timpani_tension_rod_${idx}`,
      [lugX, L.suspRingY + 0.020 * S, lugZ],
      [sn * (L.rRim + 0.018 * S), L.drumHeadY + 0.044 * S, cs * (L.rRim + 0.018 * S)],
      0.0065 * S,
      matTrim,
      { parent: animGroup, embed: 0.010 * S, radialSeg: 6 }
    );

    const tHandle = markNamedPart(makeMesh(`timpani_thandle_${idx}`, tBarGeo, matTrim));
    tHandle.position.set(sn * (L.rRim + 0.018 * S), L.drumHeadY + 0.048 * S, cs * (L.rRim + 0.018 * S));
    tHandle.rotation.y = ang;
    animGroup.add(tHandle);

    const lugRivet = makeMesh(`timpani_lug_rivet_${idx}`, rivetGeo, matTrim);
    lugRivet.position.set(sn * (L.rSusp + 0.032 * S), L.suspRingY + 0.016 * S, cs * (L.rSusp + 0.032 * S));
    animGroup.add(lugRivet);
  }
  lugHousingGeo.dispose();
  tBarGeo.dispose();
  hoopEarGeo.dispose();
  rivetGeo.dispose();

  // 5. Three Base Spider Arms & Three Locking Stage Casters (y = 0 contact)
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.casterH * 0.72, 0.046 * S, 0.007 * S, 1, 2.5));
  const casterWheelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCaster * 0.86, -0.014 * S],
    [L.rCaster, -0.008 * S],
    [L.rCaster, 0.008 * S],
    [L.rCaster * 0.86, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  casterWheelGeo.rotateZ(Math.PI * 0.5);

  const casterAngles = [62, -62, 180];
  for (let i = 0; i < casterAngles.length; i++) {
    const ang = (casterAngles[i] * Math.PI) / 180;
    const sn = Math.sin(ang);
    const cs = Math.cos(ang);
    const idx = i + 1;
    const cx = sn * L.rBase;
    const cz = cs * L.rBase;

    makeStrutBetween(
      `timpani_spider_arm_${idx}`,
      [0, L.baseRingY, 0],
      [cx, L.baseRingY, cz],
      0.017 * S,
      matFrame,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );

    const fork = markNamedPart(makeMesh(`timpani_caster_fork_${idx}`, casterForkGeo, matFrame));
    fork.position.set(cx, L.casterH * 0.68, cz);
    fork.rotation.y = ang;
    animGroup.add(fork);

    const wheel = makeMesh(`timpani_caster_wheel_${idx}`, casterWheelGeo, matRubber);
    wheel.position.set(cx, L.rCaster, cz);
    wheel.rotation.y = ang;
    animGroup.add(wheel);
  }
  casterForkGeo.dispose();
  casterWheelGeo.dispose();

  // 6. Articulated Foot Tuning Pedal (hinge_mechanism contract: zeroed pedal_pivot)
  makeStrutBetween(
    'timpani_pedal_bridge',
    [0, L.baseRingY, 0],
    [0, L.baseRingY, L.pedalPivotZ - 0.02 * S],
    0.020 * S,
    matFrame,
    { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
  );

  const pedalHousing = markNamedPart(makeMesh(
    'timpani_pedal_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.105 * S, 0.115 * S, 0.014 * S, 2, L.smoothness)),
    matFrame
  ));
  pedalHousing.position.set(0, L.baseRingY + 0.036 * S, L.pedalPivotZ - 0.042 * S);
  animGroup.add(pedalHousing);

  makeStrutBetween(
    'timpani_pedal_linkage',
    [0, L.baseRingY + 0.068 * S, L.pedalPivotZ - 0.055 * S],
    [0, L.kettleBotY - 0.015 * S, 0.015 * S],
    0.010 * S,
    matTrim,
    { parent: animGroup, embed: 0.014 * S, radialSeg: 6 }
  );

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
    role: 'pedal_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 22] },
    defaultOpenRatio: pedalPress
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [L.pedalTiltRad, 0, 0] });

  const pedalPlate = markNamedPart(makeMesh(
    'timpani_pedal_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, 0.022 * S, L.pedalLen, 0.008 * S, 2, 2.5)),
    matTrim
  ));
  pedalPlate.position.set(0, 0, L.pedalLen * 0.28);
  pedalOffset.add(pedalPlate);

  const pedalGrip = makeMesh(
    'timpani_pedal_grip',
    makeRoundedBox(L.pedalW * 0.80, 0.008 * S, L.pedalLen * 0.72, 0.003 * S, 1, 2.4),
    matRubber
  );
  pedalGrip.position.set(0, 0.013 * S, L.pedalLen * 0.30);
  pedalOffset.add(pedalGrip);

  const heelStop = makeMesh(
    'timpani_pedal_heel_stop',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW * 0.86, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4)),
    matFrame
  );
  heelStop.position.set(0, 0.012 * S, -L.pedalLen * 0.18);
  pedalOffset.add(heelStop);

  // 7. Signature Orchestral Pitch Tuning Gauge (right-front rim + 512px note decal + localized night backlight)
  const gaugeAng = -0.52;
  const gx = Math.sin(gaugeAng) * (L.rRim + 0.042 * S);
  const gz = Math.cos(gaugeAng) * (L.rRim + 0.042 * S);
  const gy = L.drumHeadY - 0.056 * S;

  makeStrutBetween(
    'timpani_gauge_arm',
    [Math.sin(gaugeAng) * L.rSusp, L.suspRingY + 0.01 * S, Math.cos(gaugeAng) * L.rSusp],
    [gx, gy, gz],
    0.009 * S,
    matFrame,
    { parent: animGroup, embed: 0.014 * S, radialSeg: 6 }
  );

  const gaugeBody = markNamedPart(makeMesh(
    'timpani_tuning_gauge',
    makeRecessedPanel(0.185 * S, 0.054 * S, 0.028 * S, 0.008 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' }),
    matFrame
  ));
  gaugeBody.position.set(gx, gy, gz);
  gaugeBody.rotation.y = gaugeAng;
  animGroup.add(gaugeBody);

  const matGaugeDecal = makeCanvasDecal('mat_timpani_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const notes = ['F', 'G', 'A', 'B', 'C', 'D'];
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let ni = 0; ni < notes.length; ni++) {
      const nx = 32 + ni * ((w - 64) / (notes.length - 1));
      ctx2d.fillText(notes[ni], nx, h * 0.42, 42);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(nx - 2, h * 0.68, 4, h * 0.20);
      ctx2d.fillStyle = '#FFF6E5';
    }
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.12 });

  mountSurfaceDecal('timpani_gauge_scale', gaugeBody, matGaugeDecal, [0.162 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: gaugeBody
  });

  const pointerX = (-0.064 + pedalPress * 0.128) * S;
  const gaugePointer = makeMesh(
    'timpani_gauge_pointer',
    bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.044 * S, 0.014 * S, 0.003 * S, 1, 2.4)),
    matGlow,
    false
  );
  gaugePointer.position.set(pointerX, 0.004 * S, 0.016 * S);
  gaugeBody.add(gaugePointer);

  const gaugeStrip = makeMesh(
    'timpani_gauge_backlight',
    makeRoundedBox(0.160 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4),
    matGlow,
    false
  );
  gaugeStrip.position.set(0, 0.025 * S, 0.013 * S);
  gaugeBody.add(gaugeStrip);

  // 8. Back-3/4 Polish: Rear Master Fine-Tuner Handwheel & Maker's Crest Plaque
  const rearKnobGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.038 * S],
    [0.038 * S, 0.042 * S],
    [0.040 * S, 0.056 * S],
    [0.032 * S, 0.062 * S],
    [0, 0.062 * S]
  ], 12);
  rearKnobGeo.rotateX(-Math.PI * 0.5);
  const rearTuner = markNamedPart(makeMesh('timpani_rear_finetuner', rearKnobGeo, matTrim));
  rearTuner.position.set(0, L.suspRingY, -L.rSusp + 0.006 * S);
  animGroup.add(rearTuner);
  rearKnobGeo.dispose();

  const rearPlaque = markNamedPart(makeMesh(
    'timpani_rear_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.4)),
    matTrim
  ));
  rearPlaque.position.set(0, L.drumHeadY - 0.24 * S, -(L.rKettle * 0.90));
  rearPlaque.rotation.x = 0.24;
  animGroup.add(rearPlaque);

  const matRearDecal = makeCanvasDecal('mat_timpani_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8B268';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5EBD8';
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASTER SERIES', w * 0.5, h * 0.5, w * 0.82);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('timpani_rear_badge', rearPlaque, matRearDecal, [0.125 * S, 0.042 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: rearPlaque
  });

  // 9. Optional Side Mallet Holder Cradle & Felt-Tipped Mallet Pair (Structure Knob)
  const cradleX = L.rRim + 0.036 * S;
  if (hasMalletPair) {
    const holderBracket = markNamedPart(makeMesh(
      'timpani_mallet_holder',
      bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.135 * S, 0.008 * S, 1, 2.4)),
      matFrame
    ));
    holderBracket.position.set(cradleX, L.suspRingY + 0.012 * S, 0.04 * S);
    animGroup.add(holderBracket);

    makeStrutBetween(
      'timpani_holder_clamp',
      [L.rSusp - 0.006 * S, L.suspRingY, 0.04 * S],
      [cradleX, L.suspRingY + 0.012 * S, 0.04 * S],
      0.010 * S,
      matTrim,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
    );

    const shaftGeo = makeLatheProfile([
      [0, 0],
      [0.0065 * S, 0.004 * S],
      [0.0060 * S, 0.34 * S],
      [0.0050 * S, 0.36 * S],
      [0, 0.365 * S]
    ], 8);
    const feltHeadGeo = makeSmoothBlob(0.025 * S, {
      wSeg: 12, hSeg: 8, amp: 0.03, freq: 2.4, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 11
    });

    for (const [mIdx, mz, tiltZ, tiltX] of [[1, 0.005 * S, -0.09, 0.05], [2, 0.075 * S, -0.14, -0.04]]) {
      const mGroup = mountPivotAtLocal(`mallet_rest_${mIdx}`, animGroup, [cradleX + 0.010 * S, L.suspRingY - 0.14 * S, mz]);
      mGroup.rotation.set(tiltX, 0, tiltZ);
      const shaft = markNamedPart(makeMesh(`timpani_mallet_shaft_${mIdx}`, shaftGeo, matWood));
      const head = markNamedPart(makeMesh(`timpani_mallet_felt_${mIdx}`, feltHeadGeo, matFelt));
      head.position.set(0, 0.36 * S, 0);
      mGroup.add(shaft, head);
    }
    shaftGeo.dispose();
    feltHeadGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.drumHeadY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.drumHeadY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [cradleX + 0.012 * S, L.suspRingY + 0.024 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_timpani_kettle',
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