// Asset: floating_sheet_ghost | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi floating sheet ghost with rippled 7-pleat drape, recessed cutouts,
// swinging brass lantern or crooked witch hat, stitched patches, and spectral floor mist.

export const meta = {
  id: 'floating_sheet_ghost',
  name: 'Floating Sheet Ghost',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'ambient_light', 'animated_float', 'customizable_colorway'],
  sceneTags: ['holiday', 'halloween', 'ghost', 'sheet', 'floating', 'spooky', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    head_top: 'Crown of the draped ghost sheet for mounting hats, halos, or seasonal toppers',
    hand_r: 'Right outstretched sleeve tip for holding lanterns, candy pails, or small props',
    vfx_emitter: 'Spectral core beneath the rippled hem for ectoplasm trails or aura particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_linen',
      options: ['classic_linen', 'phantom_mint', 'midnight_lavender']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ghostHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    accessoryStyle: {
      type: 'select',
      group: 'structure',
      default: 'lantern',
      options: ['none', 'lantern', 'witch_hat']
    },
    hasPatchwork: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Lantern Ghost',
      values: { colorway: 'classic_linen', accentColor: '', ghostHeight: 1.15, accessoryStyle: 'lantern', hasPatchwork: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Sheet Sprite',
      values: { colorway: 'classic_linen', accentColor: '', ghostHeight: 0.85, accessoryStyle: 'none', hasPatchwork: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Witch-Hat Phantom',
      values: { colorway: 'midnight_lavender', accentColor: '', ghostHeight: 1.45, accessoryStyle: 'witch_hat', hasPatchwork: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ectoplasm Haunt',
      values: { colorway: 'phantom_mint', accentColor: '#00E5FF', ghostHeight: 1.20, accessoryStyle: 'lantern', hasPatchwork: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bewitched Specter',
      values: { colorway: 'midnight_lavender', accentColor: '#FF9E2C', ghostHeight: 1.05, accessoryStyle: 'witch_hat', hasPatchwork: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern',
    'mossy_gothic_tombstone',
    'spooky_candy_cauldron',
    'wrought_iron_graveyard_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_linen', 'phantom_mint', 'midnight_lavender'], 'classic_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ghostHeight = clamp(options.ghostHeight, 0.85, 1.50, 1.15);
  const accessoryStyle = pick(options.accessoryStyle, ['none', 'lantern', 'witch_hat'], 'lantern');
  const hasPatchwork = options.hasPatchwork !== undefined ? Boolean(options.hasPatchwork) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ghostHeight, accessoryStyle, hasPatchwork, nightMode, scale: scaleVal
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
    classic_linen: {
      sheet: '#F4EFE6',
      trim: '#DFD2BE',
      patch: '#C9B59C',
      inner: '#262136',
      hat: '#3B2B4F',
      ribbon: '#C93B4B',
      iron: '#3A414A',
      brass: '#D4A24C',
      blush: '#FF8A80',
      mist: '#9CD8E8',
      glow: '#FF9E2C'
    },
    phantom_mint: {
      sheet: '#E1F5F0',
      trim: '#B7E2D8',
      patch: '#8AC5B8',
      inner: '#183038',
      hat: '#243B46',
      ribbon: '#2F8F83',
      iron: '#323E48',
      brass: '#C9B06A',
      blush: '#FF9E94',
      mist: '#74F0DC',
      glow: '#00E5FF'
    },
    midnight_lavender: {
      sheet: '#EAE3F6',
      trim: '#CBBBE6',
      patch: '#A894CE',
      inner: '#231A38',
      hat: '#2F2047',
      ribbon: '#D48A3B',
      iron: '#3B374A',
      brass: '#E0B252',
      blush: '#F48FB1',
      mist: '#C09BFF',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hoverY = 0.24 * S;
  const shroudH = ghostHeight * S;
  const rHead = 0.255 * S;
  const rWaist = 0.275 * S;
  const rHem = 0.365 * S;
  const rMist = 0.38 * S;
  const mistH = 0.022 * S;
  const shoulderY = shroudH * 0.61;
  const shoulderX = rWaist * 0.84;
  const headCenterY = shroudH - rHead * 0.96;
  const eyeY = headCenterY + 0.015 * S;
  const eyeX = rHead * 0.36;
  const rEye = 0.044 * S;
  const mouthY = headCenterY - 0.088 * S;
  const armLen = 0.28 * S;
  const rLantern = 0.072 * S;
  const lanternH = 0.175 * S;

  const L = strictLayout({
    S, hoverY, shroudH, rHead, rWaist, rHem, rMist, mistH,
    shoulderY, shoulderX, headCenterY, eyeY, eyeX, rEye, mouthY,
    armLen, rLantern, lanternH
  });

  const markFloat = (mesh) => {
    mesh.userData.allowFloat = true;
    return mesh;
  };

  const matSheet = makeMat('mat_ghost_sheet', 'cloth_accent', {
    color: pal.sheet,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.38,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_ghost_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.32
  });
  const matPatch = makeMat('mat_ghost_patch', 'cloth_accent', {
    color: pal.patch,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.42
  });
  const matInner = makeMat('mat_ghost_inner', 'primary_surface', {
    color: pal.inner,
    roughness: 0.90,
    metalness: 0.0
  });
  const matEyeVoid = makeMat('mat_ghost_eye_void', 'glass_clear', {
    color: '#181A24',
    roughness: 0.12,
    metalness: 0.12
  });
  const matBlush = makeMat('mat_ghost_blush', 'organic_skin', {
    color: pal.blush,
    roughness: 0.50,
    metalness: 0.0
  });
  const matHat = makeMat('mat_ghost_hat', 'cloth_accent', {
    color: pal.hat,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.45
  });
  const matRibbon = makeMat('mat_ghost_ribbon', 'secondary_trim', {
    color: pal.ribbon,
    roughness: 0.62,
    metalness: 0.04
  });
  const matIron = makeMat('mat_ghost_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_ghost_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_ghost_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matMist = makeMat('mat_ghost_mist', 'glass_clear', {
    color: pal.mist,
    roughness: 0.22,
    metalness: 0.04,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.48 : 0.08,
    dayEmissive: pal.mist,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_linen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ghost_sheet) matByName.mat_ghost_sheet.color.set(p.sheet);
    if (matByName.mat_ghost_trim) matByName.mat_ghost_trim.color.set(p.trim);
    if (matByName.mat_ghost_patch) matByName.mat_ghost_patch.color.set(p.patch);
    if (matByName.mat_ghost_inner) matByName.mat_ghost_inner.color.set(p.inner);
    if (matByName.mat_ghost_blush) matByName.mat_ghost_blush.color.set(p.blush);
    if (matByName.mat_ghost_hat) matByName.mat_ghost_hat.color.set(p.hat);
    if (matByName.mat_ghost_ribbon) matByName.mat_ghost_ribbon.color.set(p.ribbon);
    if (matByName.mat_ghost_iron) matByName.mat_ghost_iron.color.set(p.iron);
    if (matByName.mat_ghost_brass) matByName.mat_ghost_brass.color.set(p.brass);
    if (matByName.mat_ghost_core) {
      matByName.mat_ghost_core.color.set(gHex);
      setDayEmissive(matByName.mat_ghost_core, gHex, 0.24);
      setNightEmissive(matByName.mat_ghost_core, gHex, 1.45);
    }
    if (matByName.mat_ghost_mist) {
      matByName.mat_ghost_mist.color.set(p.mist);
      setDayEmissive(matByName.mat_ghost_mist, p.mist, 0.08);
      setNightEmissive(matByName.mat_ghost_mist, gHex, 0.48);
    }
  });

  // ---- 1. Ground Spectral Mist Puddle (seated at y = 0) ----
  const mistDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rMist * 0.72, 0],
    [L.rMist, L.mistH * 0.35],
    [L.rMist * 0.90, L.mistH * 0.85],
    [L.rMist * 0.42, L.mistH],
    [0, L.mistH * 0.92]
  ], lodSeg(24, 14));
  const mistDisc = markNamedPart(makeMesh('spectral_mist_puddle', mistDiscGeo, matMist, false));
  animGroup.add(mistDisc);
  mistDiscGeo.dispose();

  const floorRuneGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rMist * 0.42, 0.002 * S],
    [L.rMist * 0.45, L.mistH * 1.15],
    [L.rMist * 0.18, L.mistH * 1.30],
    [0, L.mistH * 1.25]
  ], lodSeg(18, 12));
  const floorRune = makeMesh('spectral_mist_core', floorRuneGeo, matCore, false);
  animGroup.add(floorRune);
  floorRuneGeo.dispose();

  for (let wi = 0; wi < 2; wi++) {
    const swPts = [];
    const ang0 = wi * Math.PI + 0.35;
    for (let k = 0; k <= 10; k++) {
      const f = k / 10;
      const a = ang0 + f * Math.PI * 1.15;
      const rad = L.rMist * (0.58 + 0.32 * f);
      swPts.push([Math.cos(a) * rad, L.mistH * (0.75 + 0.35 * Math.sin(f * Math.PI)), Math.sin(a) * rad]);
    }
    const swGeo = makeTaperedTube(swPts, [0.005 * S, 0.015 * S, 0.006 * S], lodSeg(14, 8), 6, {
      profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0]
    });
    const swMesh = makeMesh(`spectral_floor_swirl_${wi + 1}`, swGeo, matMist, false);
    animGroup.add(swMesh);
    swGeo.dispose();
  }

  // ---- 2. Floating Ghost Root & Zeroed Pose Offset ----
  const ghostFloatPivot = markNamedPart(mountPivotAtLocal('ghost_float_pivot', animGroup, [0, L.hoverY, 0], {
    role: 'float_root',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-15, 15], y: [-35, 35], z: [-15, 15] },
    idleMotion: { bobAmpMeters: 0.075 * S, bobHz: 0.65, swayAmpDeg: 5, swayHz: 0.42 }
  }));
  const ghostPoseOffset = makeOffsetGroup(ghostFloatPivot, 'ghost_pose_offset', { rot: [-0.055, 0, 0] });

  // ---- 3. Sculpted 7-Pleat Draped Sheet Shroud ----
  const buildPleatedRing = (baseRx, baseRz, pleatAmp, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const fold = 1 + pleatAmp * (0.72 * Math.cos(7 * a + 0.25) + 0.28 * Math.cos(3 * a - 0.6));
      pts.push([Math.cos(a) * baseRx * fold, Math.sin(a) * baseRz * fold]);
    }
    return pts;
  };

  const ringSegs = lodSeg(28, 20);
  const shroudPath = [
    [0, 0.00, -0.075 * S],
    [0, L.shroudH * 0.20, -0.042 * S],
    [0, L.shroudH * 0.44, -0.014 * S],
    [0, L.shroudH * 0.68, 0.006 * S],
    [0, L.headCenterY, 0.012 * S],
    [0, L.shroudH * 0.93, 0.006 * S],
    [0, L.shroudH, -0.004 * S]
  ];
  const shroudStations = [
    { t: 0.00, profile: buildPleatedRing(L.rHem, L.rHem * 1.04, 0.19, ringSegs), scale: 1.0 },
    { t: 0.16, profile: buildPleatedRing(L.rHem * 0.90, L.rHem * 0.92, 0.15, ringSegs), scale: 1.0 },
    { t: 0.36, profile: buildPleatedRing(L.rWaist * 1.05, L.rWaist * 1.04, 0.10, ringSegs), scale: 1.0 },
    { t: 0.56, profile: buildPleatedRing(L.rWaist * 0.98, L.rWaist * 0.98, 0.05, ringSegs), scale: 1.0 },
    { t: 0.74, profile: buildPleatedRing(L.rHead * 1.02, L.rHead * 1.00, 0.012, ringSegs), scale: 1.0 },
    { t: 0.88, profile: buildPleatedRing(L.rHead * 0.88, L.rHead * 0.86, 0.0, ringSegs), scale: 1.0 },
    { t: 0.96, profile: buildPleatedRing(L.rHead * 0.52, L.rHead * 0.52, 0.0, ringSegs), scale: 1.0 },
    { t: 1.00, profile: buildPleatedRing(L.rHead * 0.09, L.rHead * 0.09, 0.0, ringSegs), scale: 1.0 }
  ];
  const shroudGeo = makeLoftSurface(shroudPath, shroudStations, {
    tubularSeg: lodSeg(26, 16),
    radialSeg: ringSegs,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: true
  });
  const shroudMesh = markFloat(markNamedPart(makeMesh('ghost_shroud', shroudGeo, matSheet)));
  ghostPoseOffset.add(shroudMesh);
  shroudGeo.dispose();

  // Chunky scalloped vinyl hem bead tracing the 7-pleat bottom edge
  const hemPts = [];
  const hemSamples = lodSeg(36, 24);
  for (let i = 0; i < hemSamples; i++) {
    const a = (i / hemSamples) * Math.PI * 2;
    const fold = 1 + 0.19 * (0.72 * Math.cos(7 * a + 0.25) + 0.28 * Math.cos(3 * a - 0.6));
    const waveY = 0.018 * S * Math.sin(7 * a + 0.25);
    hemPts.push([
      Math.cos(a) * L.rHem * fold,
      0.012 * S + waveY,
      -0.075 * S + Math.sin(a) * L.rHem * 1.04 * fold
    ]);
  }
  const hemBeadGeo = makeTaperedTube(hemPts, 0.022 * S, hemSamples, 8, { closed: true, profile: 'round' });
  const hemBead = markFloat(markNamedPart(makeMesh('ghost_hem_ruffle', hemBeadGeo, matTrim)));
  ghostPoseOffset.add(hemBead);
  hemBeadGeo.dispose();

  // Deep shadowy inner cavity tucked under the draped hem (prevents empty hollow undersides)
  const innerDomeGeo = makeLatheProfile([
    [0, 0.04 * S],
    [L.rHem * 0.68, 0.045 * S],
    [L.rHem * 0.72, 0.12 * S],
    [L.rWaist * 0.64, 0.30 * S],
    [0, 0.34 * S]
  ], lodSeg(18, 12));
  const innerDome = markFloat(makeMesh('ghost_under_shadow', innerDomeGeo, matInner, false));
  innerDome.position.set(0, 0, -0.065 * S);
  ghostPoseOffset.add(innerDome);
  innerDomeGeo.dispose();

  // Trailing spectral ectoplasm tail curling gracefully from beneath the hem
  const tailGeo = makeTaperedTube([
    [0, 0.16 * S, -0.06 * S],
    [0.02 * S, 0.03 * S, -0.15 * S],
    [-0.03 * S, -0.07 * S, -0.28 * S],
    [0.01 * S, -0.10 * S, -0.40 * S]
  ], [0.072 * S, 0.048 * S, 0.022 * S, 0.005 * S], lodSeg(16, 10), 8, { profile: 'round' });
  const tailWisp = markFloat(markNamedPart(makeMesh('ghost_ectoplasm_tail', tailGeo, matMist, false)));
  ghostPoseOffset.add(tailWisp);
  tailGeo.dispose();

  // ---- 4. Expressive Spooky-Cute Face (Front +Z) ----
  const faceZ = L.rHead * 0.96 + 0.010 * S;
  const eyeGeo = new THREE.SphereGeometry(L.rEye, lodSeg(14, 10), lodSeg(10, 8));
  eyeGeo.scale(0.84, 1.24, 0.44);
  const eyeRimGeo = new THREE.TorusGeometry(L.rEye * 1.04, 0.006 * S, 6, 14);
  eyeRimGeo.scale(0.84, 1.24, 0.60);
  const catchGeo = new THREE.SphereGeometry(L.rEye * 0.24, 8, 6);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ex = sx * L.eyeX;
    const ez = faceZ - Math.abs(ex) * 0.16;

    const eye = markFloat(markNamedPart(makeMesh(`ghost_eye_${side}`, eyeGeo, matEyeVoid, false)));
    eye.position.set(ex, L.eyeY, ez);
    eye.rotation.y = sx * 0.22;
    eye.userData.aoOccluder = false;
    eye.userData.aoReceiver = false;
    ghostPoseOffset.add(eye);

    const eyeRim = markFloat(makeMesh(`ghost_eye_rim_${side}`, eyeRimGeo, matTrim, false));
    eyeRim.position.set(ex, L.eyeY, ez - 0.004 * S);
    eyeRim.rotation.y = sx * 0.22;
    ghostPoseOffset.add(eyeRim);

    const pupilGlow = markFloat(makeMesh(`ghost_eye_spark_${side}`, catchGeo, matCore, false));
    pupilGlow.position.set(ex + sx * 0.011 * S, L.eyeY + 0.016 * S, ez + L.rEye * 0.34);
    ghostPoseOffset.add(pupilGlow);

    const blushGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    blushGeo.scale(1.25, 0.72, 0.34);
    const blush = markFloat(makeMesh(`ghost_cheek_${side}`, blushGeo, matBlush, false));
    blush.position.set(sx * (L.eyeX + 0.056 * S), L.mouthY + 0.022 * S, faceZ - 0.042 * S);
    blush.rotation.y = sx * 0.46;
    blush.userData.aoOccluder = false;
    ghostPoseOffset.add(blush);
    blushGeo.dispose();
  }
  eyeGeo.dispose(); eyeRimGeo.dispose(); catchGeo.dispose();

  // Mischievous asymmetric brow crease over left eye
  const browGeo = makeTaperedTube([
    [L.eyeX - 0.042 * S, L.eyeY + 0.068 * S, faceZ - 0.008 * S],
    [L.eyeX + 0.004 * S, L.eyeY + 0.082 * S, faceZ - 0.014 * S],
    [L.eyeX + 0.046 * S, L.eyeY + 0.066 * S, faceZ - 0.028 * S]
  ], [0.006 * S, 0.011 * S, 0.005 * S], 8, 6);
  const browMesh = markFloat(makeMesh('ghost_brow_fold_l', browGeo, matTrim, false));
  ghostPoseOffset.add(browMesh);
  browGeo.dispose();

  // Classic "Oooo" mouth cutout
  const mouthGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
  mouthGeo.scale(0.86, 1.18, 0.42);
  const mouth = markFloat(markNamedPart(makeMesh('ghost_mouth', mouthGeo, matEyeVoid, false)));
  mouth.position.set(0, L.mouthY, faceZ + 0.002 * S);
  mouth.userData.aoOccluder = false;
  ghostPoseOffset.add(mouth);
  mouthGeo.dispose();

  const mouthRimGeo = new THREE.TorusGeometry(0.038 * S, 0.0055 * S, 6, 14);
  mouthRimGeo.scale(0.86, 1.18, 0.55);
  const mouthRim = markFloat(makeMesh('ghost_mouth_rim', mouthRimGeo, matTrim, false));
  mouthRim.position.set(0, L.mouthY, faceZ - 0.002 * S);
  ghostPoseOffset.add(mouthRim);
  mouthRimGeo.dispose();

  // ---- 5. Articulated Draped Ghost Arms (arm_l_pivot, arm_r_pivot) ----
  const armLPivot = markNamedPart(mountPivotAtLocal('arm_l_pivot', ghostPoseOffset, [L.shoulderX, L.shoulderY, 0.03 * S], {
    role: 'arm_wave',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-40, 40], z: [-35, 35] }
  }));
  const armLGeo = makeTaperedTube([
    [-0.04 * S, 0, -0.02 * S],
    [0.09 * S, 0.02 * S, 0.08 * S],
    [0.18 * S, 0.06 * S, 0.16 * S],
    [0.22 * S, 0.08 * S, 0.21 * S]
  ], [0.082 * S, 0.064 * S, 0.048 * S, 0.036 * S], lodSeg(12, 8), lodSeg(10, 8));
  const armLMesh = markFloat(makeMesh('ghost_sleeve_l', armLGeo, matSheet));
  armLPivot.add(armLMesh);
  armLGeo.dispose();

  const sleeveDrapeL = markFloat(makeMesh(
    'ghost_sleeve_fold_l',
    makeTaperedTube([
      [0.03 * S, -0.03 * S, 0.03 * S],
      [0.12 * S, -0.06 * S, 0.10 * S],
      [0.18 * S, -0.02 * S, 0.16 * S]
    ], [0.038 * S, 0.028 * S, 0.016 * S], 8, 6),
    matTrim
  ));
  armLPivot.add(sleeveDrapeL);

  const armRPivot = markNamedPart(mountPivotAtLocal('arm_r_pivot', ghostPoseOffset, [-L.shoulderX, L.shoulderY, 0.03 * S], {
    role: 'arm_hold',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-40, 40], z: [-35, 35] }
  }));
  const armRTipPos = [-0.18 * S, 0.04 * S, L.armLen * 0.86];
  const armRGeo = makeTaperedTube([
    [0.04 * S, 0, -0.02 * S],
    [-0.07 * S, 0.01 * S, 0.09 * S],
    [-0.14 * S, 0.03 * S, 0.18 * S],
    armRTipPos
  ], [0.082 * S, 0.064 * S, 0.048 * S, 0.038 * S], lodSeg(12, 8), lodSeg(10, 8));
  const armRMesh = markFloat(makeMesh('ghost_sleeve_r', armRGeo, matSheet));
  armRPivot.add(armRMesh);
  armRGeo.dispose();

  const sleeveDrapeR = markFloat(makeMesh(
    'ghost_sleeve_fold_r',
    makeTaperedTube([
      [-0.03 * S, -0.03 * S, 0.03 * S],
      [-0.11 * S, -0.05 * S, 0.11 * S],
      [-0.16 * S, -0.01 * S, 0.19 * S]
    ], [0.038 * S, 0.028 * S, 0.016 * S], 8, 6),
    matTrim
  ));
  armRPivot.add(sleeveDrapeR);

  // ---- 6. Structure Knob 1: Accessory ('lantern' | 'witch_hat' | 'none') ----
  if (accessoryStyle === 'lantern') {
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', armRPivot, [
      armRTipPos[0], armRTipPos[1] - 0.028 * S, armRTipPos[2]
    ], {
      role: 'lantern_pendulum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-30, 30], z: [-30, 30] },
      idleMotion: { swayAmpDeg: 7, swayHz: 0.85 }
    }));

    const bailGeo = makeTaperedTube([
      [-L.rLantern * 0.72, -0.072 * S, 0],
      [-L.rLantern * 0.60, -0.020 * S, 0],
      [0, 0.008 * S, 0],
      [L.rLantern * 0.60, -0.020 * S, 0],
      [L.rLantern * 0.72, -0.072 * S, 0]
    ], 0.0075 * S, 12, 6);
    lanternPivot.add(markFloat(makeMesh('lantern_bail_handle', bailGeo, matBrass)));
    bailGeo.dispose();

    const capY = -0.072 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0.052 * S],
      [0.016 * S, 0.048 * S],
      [0.024 * S, 0.032 * S],
      [L.rLantern * 0.96, 0.008 * S],
      [L.rLantern * 1.12, 0],
      [L.rLantern * 0.88, -0.014 * S],
      [0, -0.014 * S]
    ], 8);
    const lanternCap = markFloat(markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matIron)));
    lanternCap.position.set(0, capY, 0);
    lanternPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const coreY = capY - L.lanternH * 0.52;
    const coreGlassGeo = makeLatheProfile([
      [0, L.lanternH * 0.44],
      [L.rLantern * 0.66, L.lanternH * 0.42],
      [L.rLantern * 0.76, 0],
      [L.rLantern * 0.62, -L.lanternH * 0.42],
      [0, -L.lanternH * 0.44]
    ], 8);
    const coreGlass = markFloat(markNamedPart(makeMesh('lantern_glow_core', coreGlassGeo, matCore, false)));
    coreGlass.position.set(0, coreY, 0);
    lanternPivot.add(coreGlass);
    coreGlassGeo.dispose();

    const baseY = capY - L.lanternH;
    const lanternFootGeo = makeLatheProfile([
      [0, 0.016 * S],
      [L.rLantern * 0.96, 0.016 * S],
      [L.rLantern * 1.06, 0],
      [L.rLantern * 0.72, -0.024 * S],
      [0.018 * S, -0.036 * S],
      [0, -0.056 * S]
    ], 8);
    const lanternFoot = markFloat(makeMesh('lantern_bottom_cap', lanternFootGeo, matIron));
    lanternFoot.position.set(0, baseY, 0);
    lanternPivot.add(lanternFoot);
    lanternFootGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rLantern * 0.88;
      const cz = Math.sin(ang) * L.rLantern * 0.88;
      const bar = makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, capY - 0.008 * S, cz],
        [cx * 0.92, baseY + 0.008 * S, cz * 0.92],
        0.0065 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
      );
      markFloat(bar);
    }
  } else if (accessoryStyle === 'witch_hat') {
    const hatPivot = markNamedPart(mountPivotAtLocal('hat_pivot', ghostPoseOffset, [0, L.shroudH - 0.045 * S, 0.005 * S], {
      role: 'hat_wobble',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));
    const hatOffset = makeOffsetGroup(hatPivot, 'hat_tilt_offset', { rot: [-0.08, 0.14, -0.17] });

    const brimGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rHead * 1.02, -0.012 * S],
      [L.rHead * 1.48, 0.004 * S],
      [L.rHead * 1.62, 0.024 * S],
      [L.rHead * 1.46, 0.034 * S],
      [L.rHead * 0.96, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(24, 16));
    hatOffset.add(markFloat(markNamedPart(makeMesh('witch_hat_brim', brimGeo, matHat))));
    brimGeo.dispose();

    const crownGeo = makeLoftSurface([
      [0, 0.00, 0],
      [-0.01 * S, 0.12 * S, -0.01 * S],
      [-0.05 * S, 0.25 * S, -0.04 * S],
      [-0.14 * S, 0.34 * S, -0.10 * S],
      [-0.22 * S, 0.31 * S, -0.16 * S]
    ], [
      { t: 0.00, profile: 'circle', scale: L.rHead * 0.88 },
      { t: 0.30, profile: 'circle', scale: L.rHead * 0.64 },
      { t: 0.62, profile: 'circle', scale: L.rHead * 0.38 },
      { t: 0.85, profile: 'circle', scale: L.rHead * 0.16 },
      { t: 1.00, profile: 'circle', scale: 0.014 * S }
    ], { tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(16, 10), smoothCapNormals: true });
    hatOffset.add(markFloat(markNamedPart(makeMesh('witch_hat_crown', crownGeo, matHat))));
    crownGeo.dispose();

    const bandGeo = makeLatheProfile([
      [L.rHead * 0.86, 0.014 * S],
      [L.rHead * 0.93, 0.018 * S],
      [L.rHead * 0.85, 0.078 * S],
      [L.rHead * 0.78, 0.076 * S]
    ], lodSeg(20, 14));
    hatOffset.add(markFloat(makeMesh('witch_hat_band', bandGeo, matRibbon)));
    bandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, -0.036 * S], [0.044 * S, -0.036 * S], [0.044 * S, 0.036 * S], [-0.044 * S, 0.036 * S]],
      0.018 * S, 0.005 * S,
      {
        axis: 'z',
        cornerRadius: 0.008 * S,
        bevelSegments: 1,
        holes: [[[-0.022 * S, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, 0.016 * S], [-0.022 * S, 0.016 * S]]]
      }
    ));
    const buckle = markFloat(markNamedPart(makeMesh('witch_hat_buckle', buckleGeo, matBrass)));
    buckle.position.set(0, 0.048 * S, L.rHead * 0.89);
    hatOffset.add(buckle);
    buckleGeo.dispose();
  }

  // ---- 7. Structure Knob 2: Patchwork Stitches, Back Seam & Orbiting Spirit Wisps ----
  if (hasPatchwork) {
    const matStitchDecal = makeCanvasDecal('mat_ghost_patch_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#B89E82';
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#4A3828';
      ctx2d.lineWidth = 7;
      ctx2d.setLineDash([14, 10]);
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.setLineDash([]);
      ctx2d.lineWidth = 6;
      const corners = [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]];
      for (const [cx, cy] of corners) {
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 12, cy - 12);
        ctx2d.lineTo(cx + 12, cy + 12);
        ctx2d.moveTo(cx + 12, cy - 12);
        ctx2d.lineTo(cx - 12, cy + 12);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#4A3828';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOO!', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.02 });

    const frontPatchGeo = makeCurvedPatch(0.135 * S, 0.135 * S, 0.012 * S, 2.2 / S, 0.6 / S, { segX: 6, segY: 6 });
    const frontPatch = markFloat(markNamedPart(makeMesh('ghost_patch_front_l', frontPatchGeo, matPatch)));
    frontPatch.position.set(L.rWaist * 0.66, L.shroudH * 0.34, L.rWaist * 0.72);
    frontPatch.rotation.set(0.06, 0.68, -0.18);
    ghostPoseOffset.add(frontPatch);
    frontPatchGeo.dispose();

    const frontDecal = mountSurfaceDecal('ghost_patch_front_stitch', frontPatch, matStitchDecal, [0.118 * S, 0.118 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: frontPatch
    });
    if (frontDecal) markFloat(frontDecal);

    // Back-3/4 sculpted cloth patch & vertical stitched seam down the back (-Z)
    const backPatchGeo = makeCurvedPatch(0.16 * S, 0.14 * S, 0.012 * S, 2.0 / S, 0.5 / S, { segX: 6, segY: 6 });
    const backPatch = markFloat(markNamedPart(makeMesh('ghost_patch_back_r', backPatchGeo, matPatch)));
    backPatch.position.set(-L.rWaist * 0.42, L.shroudH * 0.42, -L.rWaist * 0.90);
    backPatch.rotation.set(-0.08, Math.PI + 0.42, 0.16);
    ghostPoseOffset.add(backPatch);
    backPatchGeo.dispose();

    const stitchBarGeo = makeRoundedBox(0.044 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    for (let si = 0; si < 5; si++) {
      const f = si / 4;
      const sy = L.shroudH * (0.28 + 0.42 * f);
      const sz = -(L.rHem * (0.94 - 0.16 * f) + 0.018 * S);
      const st = markFloat(makeMesh(`ghost_back_stitch_${si + 1}`, stitchBarGeo, matIron));
      st.position.set(0.02 * S * Math.sin(si * 1.4), sy, sz);
      st.rotation.z = (si % 2 === 0 ? 1 : -1) * 0.18;
      ghostPoseOffset.add(st);
    }
    stitchBarGeo.dispose();

    // 3 orbiting floating spectral spirit wisps (silhouette magic from all 4 views)
    const wispGeo = makeLatheProfile([
      [0, -0.028 * S],
      [0.026 * S, -0.018 * S],
      [0.032 * S, 0.004 * S],
      [0.018 * S, 0.032 * S],
      [0, 0.068 * S]
    ], 10);
    const wispSpecs = [
      [1, 0.40 * S, L.shroudH * 0.84, 0.06 * S, 1.0],
      [2, -0.38 * S, L.shroudH * 0.36, -0.26 * S, 0.88],
      [3, 0.34 * S, L.shroudH * 0.18, 0.24 * S, 0.78]
    ];
    for (const [wi, wx, wy, wz, ws] of wispSpecs) {
      const wisp = markFloat(markNamedPart(makeMesh(`ghost_spirit_wisp_${wi}`, wispGeo, matCore, false)));
      wisp.position.set(wx, wy, wz);
      wisp.scale.setScalar(ws);
      ghostPoseOffset.add(wisp);
    }
    wispGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('head_top', ghostPoseOffset, [0, L.shroudH, 0], [0, 0, 0], {
    accepts: ['hat', 'vfx_status']
  });
  addSocket('hand_r', armRPivot, armRTipPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('vfx_emitter', ghostPoseOffset, [0, 0.05 * S, -0.05 * S], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ghost_bounds',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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