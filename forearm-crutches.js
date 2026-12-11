// Asset: forearm_crutches | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Pair of ergonomic Lofstrand forearm crutches with hinged cuffs, telescopic height lock, and optional clinic dock.

export const meta = {
  id: 'forearm_crutches',
  name: 'Forearm Crutches',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mobility_aid', 'articulated_cuff', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'crutches', 'mobility', 'ergonomic', 'rehab', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left ergonomic crutch handgrip anchor',
    grip_r: 'Right ergonomic crutch handgrip anchor',
    top_stack: 'Center base tray or upper storage slot for small clinic tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_teal',
      options: ['clinical_teal', 'titanium_cobalt', 'pediatric_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crutchHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.88,
      max: 1.24,
      step: 0.04
    },
    hasClinicStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cuffTilt: {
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
      label: 'Clinical Teal Pair',
      values: { colorway: 'clinical_teal', accentColor: '', crutchHeight: 1.06, hasClinicStand: true, cuffTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pediatric Free-Standing',
      values: { colorway: 'pediatric_coral', accentColor: '', crutchHeight: 0.88, hasClinicStand: false, cuffTilt: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Titanium Docked',
      values: { colorway: 'titanium_cobalt', accentColor: '', crutchHeight: 1.24, hasClinicStand: true, cuffTilt: 0.6, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Safety Beacon',
      values: { colorway: 'titanium_cobalt', accentColor: '#00E5FF', crutchHeight: 1.08, hasClinicStand: true, cuffTilt: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coral Angled Free-Stand',
      values: { colorway: 'pediatric_coral', accentColor: '#FF9E2C', crutchHeight: 1.02, hasClinicStand: false, cuffTilt: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_wheelchair',
    'clinic_iv_stand',
    'medical_exam_stool',
    'rehab_walker_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_teal', 'titanium_cobalt', 'pediatric_coral'], 'clinical_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crutchHeight = clamp(options.crutchHeight, 0.88, 1.24, 1.06);
  const hasClinicStand = options.hasClinicStand !== undefined ? Boolean(options.hasClinicStand) : true;
  const cuffTilt = clamp(options.cuffTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, crutchHeight, hasClinicStand, cuffTilt, nightMode, scale: S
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
    clinical_teal:   { tube: '#DCE4EC', polymer: '#1F8A8C', rubber: '#2C323B', pad: '#9CD9D5', hardware: '#B8C4D0', stand: '#EEF3F7', glow: '#00E5FF' },
    titanium_cobalt: { tube: '#4B5563', polymer: '#2F6FD6', rubber: '#23272F', pad: '#7B8EA8', hardware: '#D4A24C', stand: '#3A424E', glow: '#FF9E2C' },
    pediatric_coral: { tube: '#EFECE6', polymer: '#E05A52', rubber: '#2C364A', pad: '#FFF2DE', hardware: '#C4CFD8', stand: '#F5EFE6', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = crutchHeight * S;
  const crutchBaseY = hasClinicStand ? 0.016 * S : 0;
  const L = strictLayout({
    S,
    totalH,
    crutchBaseY,
    pairHalfX: 0.165 * S,
    ferruleH: 0.056 * S,
    rFootBot: 0.033 * S,
    rFootTop: 0.017 * S,
    rLower: 0.0125 * S,
    rUpper: 0.0155 * S,
    collarY: crutchBaseY + totalH * 0.44,
    gripY: crutchBaseY + totalH * 0.74,
    cuffY: crutchBaseY + totalH * 0.96,
    cuffBackZ: -0.092 * S,
    gripLen: 0.132 * S,
    rCuff: 0.052 * S,
    rPad: 0.045 * S,
    standW: 0.50 * S,
    standH: 0.024 * S,
    standD: 0.21 * S
  });

  const matTube = makeMat('mat_crutch_tube', 'primary_surface', {
    color: pal.tube,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matPolymer = makeMat('mat_crutch_polymer', 'secondary_trim', {
    color: pal.polymer,
    roughness: 0.42,
    metalness: 0.04
  });
  const matRubber = makeMat('mat_crutch_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPad = makeMat('mat_crutch_pad', 'cloth_accent', {
    color: pal.pad,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_crutch_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_crutch_stand', 'primary_surface', {
    color: pal.stand,
    roughness: 0.46,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_crutch_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCuffDecal = makeCanvasDecal('mat_crutch_cuff_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOFSTRAND PRO', w * 0.5, h * 0.36, w - 20);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('MAX 130 KG', w * 0.5, h * 0.70, w - 20);
  }, { width: 192, height: 80, roughness: 0.36, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crutch_tube) matByName.mat_crutch_tube.color.set(p.tube);
    if (matByName.mat_crutch_polymer) matByName.mat_crutch_polymer.color.set(p.polymer);
    if (matByName.mat_crutch_rubber) matByName.mat_crutch_rubber.color.set(p.rubber);
    if (matByName.mat_crutch_pad) matByName.mat_crutch_pad.color.set(p.pad);
    if (matByName.mat_crutch_hardware) matByName.mat_crutch_hardware.color.set(p.hardware);
    if (matByName.mat_crutch_stand) matByName.mat_crutch_stand.color.set(p.stand);
    if (matByName.mat_crutch_glow) {
      matByName.mat_crutch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crutch_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_crutch_glow, gHex, 1.45);
    }
  });

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFootBot, 0],
    [L.rFootBot, 0.010 * S],
    [L.rFootBot * 0.86, 0.016 * S],
    [L.rFootBot * 0.90, 0.024 * S],
    [L.rFootBot * 0.72, 0.034 * S],
    [L.rFootTop, L.ferruleH],
    [0, L.ferruleH]
  ], 14);

  const ferruleRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFootTop * 1.12, 0],
    [L.rFootTop * 1.12, 0.016 * S],
    [L.rLower * 1.12, 0.020 * S],
    [0, 0.020 * S]
  ], 12);

  const lowerTubeLen = (L.collarY - L.crutchBaseY) - L.ferruleH * 0.55 + 0.03 * S;
  const lowerTubeGeo = makeLatheProfile([
    [0, 0],
    [L.rLower, 0],
    [L.rLower, lowerTubeLen],
    [0, lowerTubeLen]
  ], 12);

  const lockCollarGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rLower * 1.38, -0.026 * S],
    [L.rUpper * 1.44, -0.014 * S],
    [L.rUpper * 1.50, 0],
    [L.rUpper * 1.44, 0.016 * S],
    [L.rUpper * 1.18, 0.026 * S],
    [0, 0.026 * S]
  ], 14);

  const upperTubeGeo = makeTaperedTube([
    [0, L.collarY - 0.012 * S, 0],
    [0, L.gripY - 0.028 * S, 0],
    [0, L.gripY + 0.026 * S, -0.008 * S],
    [0, L.cuffY, L.cuffBackZ]
  ], [L.rUpper, L.rUpper, L.rUpper * 0.96, L.rUpper * 0.92], 18, 10, { capEnds: true });

  const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.054 * S, 0.012 * S, 2, 2.4));
  const gripBodyGeo = makeTaperedTube([
    [0, 0, 0.010 * S],
    [0, 0.004 * S, 0.052 * S],
    [0, 0.002 * S, 0.098 * S],
    [0, -0.004 * S, L.gripLen]
  ], [0.0165 * S, 0.0215 * S, 0.0195 * S, 0.0175 * S], 12, 10, { capEnds: true });

  const palmPadGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.074 * S, 0.006 * S, 2, 2.3);
  const reflectorCapGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.014 * S, 0.007 * S],
    [0.008 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 12);

  const wristLoopGeo = makeTaperedTube([
    [0, -0.020 * S, 0.014 * S],
    [0.016 * S, -0.062 * S, 0.024 * S],
    [0, -0.092 * S, 0.008 * S],
    [-0.016 * S, -0.062 * S, -0.006 * S],
    [0, -0.020 * S, 0.002 * S]
  ], 0.0045 * S, 14, 6, { profile: 'strap', aspect: 1.6, capEnds: true });

  const cuffPts = [];
  const cuffRadii = [];
  const cuffSegs = 12;
  const maxAngRad = (118 * Math.PI) / 180;
  for (let i = 0; i <= cuffSegs; i++) {
    const u = i / cuffSegs;
    const ang = -maxAngRad + u * 2 * maxAngRad;
    const x = L.rCuff * Math.sin(ang);
    const z = 0.055 * S - L.rCuff * Math.cos(ang);
    cuffPts.push([x, 0.026 * S, z]);
    const tipFade = 1.0 - 0.18 * Math.pow(Math.abs(u * 2 - 1), 2);
    cuffRadii.push(0.0105 * S * tipFade);
  }
  const cuffShellGeo = makeTaperedTube(cuffPts, cuffRadii, 18, 10, {
    profile: 'strap', aspect: 3.1, normalHint: [0, 1, 0], capEnds: true
  });

  const padPts = [];
  const padSegs = 10;
  const padMaxAng = (92 * Math.PI) / 180;
  for (let i = 0; i <= padSegs; i++) {
    const u = i / padSegs;
    const ang = -padMaxAng + u * 2 * padMaxAng;
    const x = L.rPad * Math.sin(ang);
    const z = 0.055 * S - L.rPad * Math.cos(ang);
    padPts.push([x, 0.026 * S, z]);
  }
  const cuffPadGeo = makeTaperedTube(padPts, 0.0072 * S, 14, 8, {
    profile: 'strap', aspect: 2.4, normalHint: [0, 1, 0], capEnds: true
  });

  const cuffKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.044 * S, 0.042 * S, 0.010 * S, 2, 2.4));
  const cuffBackPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const cuffReflectorGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.050 * S, 6);
  const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.016 * S, 8);
  const detentGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * L.pairHalfX;

    const ferrule = markNamedPart(makeMesh(`crutch_ferrule_${tag}`, ferruleGeo, matRubber));
    ferrule.position.set(cx, L.crutchBaseY, 0);
    animGroup.add(ferrule);

    const fRing = makeMesh(`crutch_ferrule_ring_${tag}`, ferruleRingGeo, matHardware);
    fRing.position.set(cx, L.crutchBaseY + L.ferruleH - 0.006 * S, 0);
    animGroup.add(fRing);

    const lowerTube = markNamedPart(makeMesh(`crutch_lower_tube_${tag}`, lowerTubeGeo, matTube));
    lowerTube.position.set(cx, L.crutchBaseY + L.ferruleH * 0.55, 0);
    animGroup.add(lowerTube);

    const lockCollar = markNamedPart(makeMesh(`crutch_lock_collar_${tag}`, lockCollarGeo, matPolymer));
    lockCollar.position.set(cx, L.collarY, 0);
    animGroup.add(lockCollar);

    const lockPin = makeMesh(`crutch_lock_pin_${tag}`, pinGeo, matHardware);
    lockPin.rotation.x = Math.PI * 0.5;
    lockPin.position.set(cx, L.collarY - 0.044 * S, L.rLower * 0.85);
    animGroup.add(lockPin);

    for (const [dIdx, dOff] of [[1, 0.088], [2, 0.132], [3, 0.176]]) {
      const dy = L.collarY - dOff * S;
      if (dy > L.crutchBaseY + L.ferruleH + 0.025 * S) {
        const dot = makeMesh(`crutch_detent_${tag}_${dIdx}`, detentGeo, matHardware);
        dot.position.set(cx, dy, L.rLower * 0.92);
        animGroup.add(dot);
      }
    }

    const upperTube = markNamedPart(makeMesh(`crutch_upper_tube_${tag}`, upperTubeGeo, matTube));
    upperTube.position.set(cx, 0, 0);
    animGroup.add(upperTube);

    const gripCollar = markNamedPart(makeMesh(`crutch_grip_collar_${tag}`, gripCollarGeo, matPolymer));
    gripCollar.position.set(cx, L.gripY, 0.004 * S);
    animGroup.add(gripCollar);

    const gripBolt = makeMesh(`crutch_grip_bolt_${tag}`, boltGeo, matHardware);
    gripBolt.rotation.z = Math.PI * 0.5;
    gripBolt.position.set(cx, L.gripY, 0.004 * S);
    animGroup.add(gripBolt);

    const gripBody = markNamedPart(makeMesh(`crutch_grip_body_${tag}`, gripBodyGeo, matRubber));
    gripBody.position.set(cx, L.gripY, 0.012 * S);
    animGroup.add(gripBody);

    const palmPad = makeMesh(`crutch_palm_pad_${tag}`, palmPadGeo, matPad);
    palmPad.position.set(cx, L.gripY + 0.017 * S, 0.072 * S);
    animGroup.add(palmPad);

    const gripCap = makeMesh(`crutch_grip_reflector_${tag}`, reflectorCapGeo, matGlow, false);
    gripCap.rotation.x = Math.PI * 0.5;
    gripCap.position.set(cx, L.gripY - 0.004 * S, 0.012 * S + L.gripLen - 0.002 * S);
    animGroup.add(gripCap);

    const wristLoop = makeMesh(`crutch_wrist_loop_${tag}`, wristLoopGeo, matRubber);
    wristLoop.position.set(cx, L.gripY, 0.004 * S);
    animGroup.add(wristLoop);

    const cuffPivot = markNamedPart(mountPivotAtLocal(`cuff_${tag}_pivot`, animGroup, [cx, L.cuffY, L.cuffBackZ], {
      role: 'cuff_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] },
      defaultOpenRatio: cuffTilt
    }));
    const cuffOff = makeOffsetGroup(cuffPivot, `cuff_${tag}_offset`, { rot: [-0.26 + cuffTilt * 0.44, 0, 0] });

    const cuffKnuckle = makeMesh(`crutch_cuff_knuckle_${tag}`, cuffKnuckleGeo, matPolymer);
    const cuffBolt = makeMesh(`crutch_cuff_pin_${tag}`, boltGeo, matHardware);
    cuffBolt.rotation.z = Math.PI * 0.5;

    const cuffShell = markNamedPart(makeMesh(`crutch_cuff_shell_${tag}`, cuffShellGeo, matPolymer));
    const cuffPad = makeMesh(`crutch_cuff_pad_${tag}`, cuffPadGeo, matPad);

    const cuffBackPlate = makeMesh(`crutch_cuff_backplate_${tag}`, cuffBackPlateGeo, matPolymer);
    cuffBackPlate.position.set(0, 0.026 * S, -0.010 * S);

    const cuffReflector = makeMesh(`crutch_cuff_reflector_${tag}`, cuffReflectorGeo, matGlow, false);
    cuffReflector.position.set(0, 0.012 * S, -0.017 * S);

    cuffOff.add(cuffKnuckle, cuffBolt, cuffShell, cuffPad, cuffBackPlate, cuffReflector);

    mountSurfaceDecal(`crutch_cuff_badge_${tag}`, cuffBackPlate, matCuffDecal, [0.050 * S, 0.020 * S], {
      face: '-z',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.0035 * S,
      parent: cuffOff
    });
  }

  ferruleGeo.dispose();
  ferruleRingGeo.dispose();
  lowerTubeGeo.dispose();
  lockCollarGeo.dispose();
  upperTubeGeo.dispose();
  gripCollarGeo.dispose();
  gripBodyGeo.dispose();
  palmPadGeo.dispose();
  reflectorCapGeo.dispose();
  wristLoopGeo.dispose();
  cuffShellGeo.dispose();
  cuffPadGeo.dispose();
  cuffKnuckleGeo.dispose();
  cuffBackPlateGeo.dispose();
  cuffReflectorGeo.dispose();
  boltGeo.dispose();
  pinGeo.dispose();
  detentGeo.dispose();

  if (hasClinicStand) {
    const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.011 * S, 2, 2.5));
    const standBase = markNamedPart(makeMesh('clinic_stand_base', standBaseGeo, matStand));
    standBase.position.set(0, L.standH * 0.5, -0.012 * S);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rFootBot * 1.38, 0],
      [L.rFootBot * 1.32, 0.028 * S],
      [L.rFootBot * 1.04, 0.030 * S],
      [L.rFootBot * 1.02, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    for (const sgn of [1, -1]) {
      const cup = makeMesh(`clinic_stand_cup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matRubber);
      cup.position.set(sgn * L.pairHalfX, L.standH - 0.004 * S, 0);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const railY = 0.088 * S;
    const railZ = -L.standD * 0.5 + 0.022 * S;
    for (const sgn of [1, -1]) {
      makeStrutBetween(
        `clinic_stand_post_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.pairHalfX + 0.045 * S), L.standH * 0.6, railZ],
        [sgn * (L.pairHalfX + 0.045 * S), railY, railZ],
        0.009 * S, matHardware, { parent: animGroup, embed: 0.008 * S }
      );
    }
    makeStrutBetween(
      'clinic_stand_rail_bar',
      [-(L.pairHalfX + 0.045 * S), railY, railZ],
      [L.pairHalfX + 0.045 * S, railY, railZ],
      0.0095 * S, matPolymer, { parent: animGroup, embed: 0.006 * S }
    );

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.5));
    const plaque = makeMesh('clinic_stand_plaque', plaqueGeo, matPolymer);
    plaque.position.set(0, L.standH * 0.52, L.standD * 0.5 - 0.010 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matStandDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#D63B47';
      ctx2d.fillRect(16, h * 0.25, 10, h * 0.50);
      ctx2d.fillRect(8, h * 0.42, 26, h * 0.16);
      ctx2d.fillStyle = '#1E2A38';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CLINIC MOBILITY', 46, h * 0.52, w - 56);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.08 });
    mountSurfaceDecal('clinic_stand_label', plaque, matStandDecal, [0.145 * S, 0.017 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  addSocket('grip_l', animGroup, [L.pairHalfX, L.gripY, 0.072 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'tool'
  });
  addSocket('grip_r', animGroup, [-L.pairHalfX, L.gripY, 0.072 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'tool'
  });
  addSocket('top_stack', animGroup, [0, hasClinicStand ? L.standH : L.gripY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_forearm_crutches',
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