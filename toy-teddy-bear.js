// Asset: toy_teddy_bear | Pack: holiday | OpenPoly3D V1.0 Recipe
// Seated vinyl-chibi plush teddy bear with articulated head/arms, optional satin bow & nightlight heart charm, and asymmetric festive cap + stitched patch.

export const meta = {
  id: 'toy_teddy_bear',
  name: 'Toy Teddy Bear',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_shelf', 'collectible_toy', 'customizable_colorway', 'night_light'],
  sceneTags: ['holiday', 'toy', 'teddy_bear', 'plush', 'gift', 'cozy', 'nursery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of teddy bear head for miniature hats or holiday ornaments',
    front_hug: 'Chest center between paws for holding small gift boxes, hearts, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_honey',
      options: ['classic_honey', 'cocoa_velvet', 'strawberry_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chubbiness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasBowTie: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPatchAndHat: {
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
      min: 0.70,
      max: 1.50,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Honey Teddy',
      values: { colorway: 'classic_honey', accentColor: '', chubbiness: 1.0, hasBowTie: true, hasPatchAndHat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Cocoa Plush',
      values: { colorway: 'cocoa_velvet', accentColor: '', chubbiness: 0.88, hasBowTie: false, hasPatchAndHat: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Gift Bear',
      values: { colorway: 'classic_honey', accentColor: '', chubbiness: 1.18, hasBowTie: true, hasPatchAndHat: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Bedtime Nightlight Bear',
      values: { colorway: 'cocoa_velvet', accentColor: '#00E5FF', chubbiness: 1.04, hasBowTie: true, hasPatchAndHat: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Berry Patchwork Teddy',
      values: { colorway: 'strawberry_cream', accentColor: '#FF3B6B', chubbiness: 0.94, hasBowTie: false, hasPatchAndHat: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wrapped_gift_box',
    'wooden_rocking_horse',
    'toy_train_engine',
    'cozy_nightlight_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    buildStylizedEye, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_honey', 'cocoa_velvet', 'strawberry_cream'], 'classic_honey');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chubbiness = clamp(options.chubbiness, 0.85, 1.20, 1.0);
  const hasBowTie = options.hasBowTie !== undefined ? Boolean(options.hasBowTie) : true;
  const hasPatchAndHat = options.hasPatchAndHat !== undefined ? Boolean(options.hasPatchAndHat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.50, 1.0);

  setAppliedOptions({
    colorway, accentColor, chubbiness, hasBowTie, hasPatchAndHat, nightMode, scale: scaleVal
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
    classic_honey: {
      fur: '#A96E3E',
      cream: '#F5E2C4',
      ribbon: '#C93B4B',
      patch: '#6D9169',
      stitch: '#4A2C18',
      nose: '#361E11',
      blush: '#F28B82',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      hat: '#2F6FD6'
    },
    cocoa_velvet: {
      fur: '#6E472D',
      cream: '#EAD3B3',
      ribbon: '#2F6FD6',
      patch: '#C6844E',
      stitch: '#331D10',
      nose: '#23140B',
      blush: '#E58A8A',
      brass: '#C4CDD8',
      glow: '#00E5FF',
      hat: '#C93B4B'
    },
    strawberry_cream: {
      fur: '#D68695',
      cream: '#FFF2E6',
      ribbon: '#E0A638',
      patch: '#8EB3C4',
      stitch: '#5C2C38',
      nose: '#46212C',
      blush: '#FF7B8E',
      brass: '#D4A24C',
      glow: '#FF3B6B',
      hat: '#6B8E78'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_honey;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const W = chubbiness;
  const torsoBaseY = 0.045 * S;
  const torsoH = 0.245 * S;
  const rTorsoX = 0.118 * S * W;
  const rTorsoZ = 0.106 * S * W;
  const neckY = torsoH - 0.052 * S;
  const headH = 0.215 * S;
  const rHeadX = 0.116 * S * Math.sqrt(W);
  const rHeadZ = 0.108 * S * Math.sqrt(W);
  const rEar = 0.044 * S;
  const rArm = 0.042 * S * Math.sqrt(W);
  const armLen = 0.155 * S;
  const rLeg = 0.050 * S * Math.sqrt(W);
  const legLen = 0.145 * S;
  const rEye = 0.017 * S;

  const L = strictLayout({
    S, W, torsoBaseY, torsoH, rTorsoX, rTorsoZ, neckY,
    headH, rHeadX, rHeadZ, rEar, rArm, armLen, rLeg, legLen, rEye
  });

  const matFur = makeMat('mat_teddy_fur', 'primary_surface', {
    color: pal.fur,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.42,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matCream = makeMat('mat_teddy_cream', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.87,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.30,
    aoMode: 'warm'
  });
  const matRibbon = makeMat('mat_teddy_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.44,
    metalness: 0.06,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.18
  });
  const matPatch = makeMat('mat_teddy_patch', 'cloth_accent', {
    color: pal.patch,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.35
  });
  const matHat = makeMat('mat_teddy_hat', 'cloth_accent', {
    color: pal.hat,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.28
  });
  const matStitch = makeMat('mat_teddy_stitch', 'secondary_trim', {
    color: pal.stitch,
    roughness: 0.82,
    metalness: 0.02
  });
  const matNose = makeMat('mat_teddy_nose', 'organic_skin', {
    color: pal.nose,
    roughness: 0.14,
    metalness: 0.12
  });
  const matBlush = makeMat('mat_teddy_blush', 'organic_skin', {
    color: pal.blush,
    roughness: 0.86,
    metalness: 0.0
  });
  const matBrass = makeMat('mat_teddy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHeartGlow = makeMat('mat_teddy_heart_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_honey;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_teddy_fur) matByName.mat_teddy_fur.color.set(p.fur);
    if (matByName.mat_teddy_cream) matByName.mat_teddy_cream.color.set(p.cream);
    if (matByName.mat_teddy_ribbon) matByName.mat_teddy_ribbon.color.set(p.ribbon);
    if (matByName.mat_teddy_patch) matByName.mat_teddy_patch.color.set(p.patch);
    if (matByName.mat_teddy_hat) matByName.mat_teddy_hat.color.set(p.hat);
    if (matByName.mat_teddy_stitch) matByName.mat_teddy_stitch.color.set(p.stitch);
    if (matByName.mat_teddy_nose) matByName.mat_teddy_nose.color.set(p.nose);
    if (matByName.mat_teddy_blush) matByName.mat_teddy_blush.color.set(p.blush);
    if (matByName.mat_teddy_brass) matByName.mat_teddy_brass.color.set(p.brass);
    if (matByName.mat_teddy_heart_glow) {
      matByName.mat_teddy_heart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_teddy_heart_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_teddy_heart_glow, gHex, 1.35);
    }
  });

  // Root torso pivot (Zeroed Rest Pose)
  const torsoPivot = markNamedPart(mountPivotAtLocal('torso_pivot', animGroup, [0, L.torsoBaseY, 0], {
    role: 'torso_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 12], y: [-20, 20], z: [-14, 14] }
  }));

  // 1. Primary Torso (watertight pear-shaped plush body)
  const torsoGeo = makeLatheProfile([
    [0, -L.torsoBaseY],
    [0.068 * S * L.W, -L.torsoBaseY + 0.004 * S],
    [L.rTorsoX * 0.96, 0.005 * S],
    [L.rTorsoX, 0.055 * S],
    [L.rTorsoX * 0.88, 0.120 * S],
    [L.rTorsoX * 0.68, 0.172 * S],
    [0.058 * S, L.torsoH - L.torsoBaseY],
    [0, L.torsoH - L.torsoBaseY + 0.006 * S]
  ], 20, [1.0, 1.0, L.rTorsoZ / L.rTorsoX]);
  const torsoMesh = markNamedPart(makeMesh('teddy_torso', torsoGeo, matFur));
  torsoPivot.add(torsoMesh);
  torsoGeo.dispose();

  // Cream plush belly oval
  const bellyGeo = makeSmoothBlob(0.072 * S * Math.sqrt(L.W), {
    wSeg: 16, hSeg: 12, amp: 0.012, freq: 2.2, scaleX: 1.04, scaleY: 1.18, scaleZ: 0.46, seed: 3
  });
  const bellyMesh = markNamedPart(makeMesh('teddy_belly', bellyGeo, matCream));
  bellyMesh.position.set(0, 0.068 * S, L.rTorsoZ * 0.78);
  torsoPivot.add(bellyMesh);
  bellyGeo.dispose();

  // Cute round plush tail puff (back_34 detail)
  const tailGeo = makeSmoothBlob(0.036 * S, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 3.4, scaleX: 1.06, scaleY: 0.96, scaleZ: 0.96, seed: 11
  });
  const tailMesh = markNamedPart(makeMesh('teddy_tail', tailGeo, matFur));
  tailMesh.position.set(0, 0.008 * S, -(L.rTorsoZ - 0.010 * S));
  torsoPivot.add(tailMesh);
  tailGeo.dispose();

  // Back center plush seam piping (back_34 detail)
  const backSeamGeo = makeTaperedTube([
    [0, 0.025 * S, -(L.rTorsoZ * 0.97)],
    [0, 0.085 * S, -(L.rTorsoZ * 0.92)],
    [0, 0.145 * S, -(L.rTorsoZ * 0.76)],
    [0, 0.188 * S, -(L.rTorsoZ * 0.56)]
  ], [0.0045 * S, 0.0045 * S, 0.004 * S, 0.0035 * S], 12, 6);
  const backSeam = makeMesh('teddy_back_seam', backSeamGeo, matStitch, false);
  torsoPivot.add(backSeam);
  backSeamGeo.dispose();

  // 2. Seated Plush Legs & Paw Pads (flat grounded at world y = 0)
  const legProfileGeo = makeLatheProfile([
    [0, 0],
    [L.rLeg * 0.82, 0.006 * S],
    [L.rLeg * 0.98, L.legLen * 0.25],
    [L.rLeg * 0.90, L.legLen * 0.65],
    [L.rLeg * 1.04, L.legLen * 0.88],
    [L.rLeg * 0.84, L.legLen * 0.98],
    [0, L.legLen]
  ], 16, [1.0, 1.0, 1.08]);

  const solePadGeo = makeSmoothBlob(0.036 * S * Math.sqrt(L.W), {
    wSeg: 14, hSeg: 10, amp: 0.01, freq: 2.0, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.30, seed: 5
  });
  const toeBeanGeo = makeSmoothBlob(0.0115 * S, {
    wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, scaleX: 0.95, scaleY: 1.08, scaleZ: 0.42, seed: 9
  });

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const legGroup = new THREE.Group();
    legGroup.name = `teddy_leg_${sideTag}_grp`;
    legGroup.position.set(sx * (L.rTorsoX * 0.72), 0.006 * S, 0.038 * S);
    legGroup.rotation.set(0, sx * 0.34, 0);
    torsoPivot.add(legGroup);

    const legMesh = markNamedPart(makeMesh(`teddy_leg_${sideTag}`, legProfileGeo, matFur));
    legMesh.rotation.x = Math.PI * 0.5;
    legGroup.add(legMesh);

    const solePad = makeMesh(`teddy_paw_sole_${sideTag}`, solePadGeo, matCream);
    solePad.position.set(0, -0.006 * S, L.legLen - 0.003 * S);
    legGroup.add(solePad);

    for (const [ti, tx, ty] of [[1, -0.021, 0.031], [2, 0.0, 0.038], [3, 0.021, 0.031]]) {
      const toe = makeMesh(`teddy_toe_${sideTag}_${ti}`, toeBeanGeo, matCream);
      toe.position.set(tx * S, ty * S, L.legLen - 0.002 * S);
      legGroup.add(toe);
    }
  }
  legProfileGeo.dispose();
  solePadGeo.dispose();
  toeBeanGeo.dispose();

  // 3. Articulated Plush Arms (Zeroed Rest Pose + friendly huggable offset)
  const armProfileGeo = makeLatheProfile([
    [0, 0.015 * S],
    [L.rArm * 0.92, 0.002 * S],
    [L.rArm * 0.96, -L.armLen * 0.32],
    [L.rArm * 0.88, -L.armLen * 0.70],
    [L.rArm * 0.96, -L.armLen * 0.90],
    [L.rArm * 0.62, -L.armLen * 0.98],
    [0, -L.armLen]
  ], 16, [1.0, 1.0, 0.96]);
  const handPadGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, scaleX: 0.42, scaleY: 1.05, scaleZ: 0.95, seed: 13
  });

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const armPivot = markNamedPart(mountPivotAtLocal(`arm_${sideTag}_pivot`, torsoPivot, [
      sx * (L.rTorsoX * 0.80), L.torsoH - 0.095 * S, 0.018 * S
    ], {
      role: 'arm_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-110, 45], z: sx > 0 ? [-15, 75] : [-75, 15] }
    }));
    const armOffset = makeOffsetGroup(armPivot, `arm_${sideTag}_offset`, {
      rot: [-0.52, sx * 0.16, sx * 0.38]
    });

    const armMesh = markNamedPart(makeMesh(`teddy_arm_${sideTag}`, armProfileGeo, matFur));
    armOffset.add(armMesh);

    const handPad = makeMesh(`teddy_hand_pad_${sideTag}`, handPadGeo, matCream);
    handPad.position.set(-sx * (L.rArm * 0.76), -L.armLen * 0.84, 0.006 * S);
    armOffset.add(handPad);
  }
  armProfileGeo.dispose();
  handPadGeo.dispose();

  // 4. Articulated Head Pivot (Zeroed Rest Pose + cute head tilt in offset)
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', torsoPivot, [0, L.neckY, 0.004 * S], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-22, 26], y: [-45, 45], z: [-18, 18] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_tilt_offset', {
    rot: [0.04, 0, -0.07]
  });

  // Plush Bear Head (chubby cheeks & rounded crown)
  const headGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.062 * S, -0.006 * S],
    [L.rHeadX * 0.96, 0.045 * S],
    [L.rHeadX, 0.098 * S],
    [L.rHeadX * 0.92, 0.152 * S],
    [L.rHeadX * 0.66, 0.194 * S],
    [0.038 * S, L.headH - 0.004 * S],
    [0, L.headH]
  ], 22, [1.0, 1.0, L.rHeadZ / L.rHeadX]);
  const headMesh = markNamedPart(makeMesh('teddy_head', headGeo, matFur));
  headOffset.add(headMesh);
  headGeo.dispose();

  // Head crown plush seam (top_down & back_34 detail)
  const headSeamGeo = makeTaperedTube([
    [0, L.headH * 0.86, 0.048 * S],
    [0, L.headH * 0.995, 0.0],
    [0, L.headH * 0.78, -(L.rHeadZ * 0.86)],
    [0, L.headH * 0.32, -(L.rHeadZ * 0.98)],
    [0, 0.015 * S, -(L.rHeadZ * 0.68)]
  ], [0.0032 * S, 0.0036 * S, 0.0038 * S, 0.004 * S, 0.0035 * S], 16, 6);
  const headSeam = makeMesh('teddy_head_seam', headSeamGeo, matStitch, false);
  headOffset.add(headSeam);
  headSeamGeo.dispose();

  // Cream Plush Muzzle
  const muzzleGeo = makeSmoothBlob(0.050 * S, {
    wSeg: 16, hSeg: 12, amp: 0.015, freq: 2.2, scaleX: 1.18, scaleY: 0.86, scaleZ: 0.90, seed: 17
  });
  const muzzleMesh = markNamedPart(makeMesh('teddy_muzzle', muzzleGeo, matCream));
  muzzleMesh.position.set(0, L.headH * 0.36, L.rHeadZ * 0.82);
  headOffset.add(muzzleMesh);
  muzzleGeo.dispose();

  // Glossy Button Nose
  const noseGeo = makeRoundedBox(0.036 * S, 0.025 * S, 0.022 * S, 0.010 * S, {
    segments: 2, smoothness: 2.3, taper: 1.16
  });
  const noseMesh = markNamedPart(makeMesh('teddy_nose', noseGeo, matNose));
  noseMesh.position.set(0, L.headH * 0.44, L.rHeadZ * 0.82 + 0.040 * S);
  headOffset.add(noseMesh);
  noseGeo.dispose();

  // Stitched Philtrum & Friendly Smile
  const philtrumGeo = makeTaperedTube([
    [0, L.headH * 0.42, L.rHeadZ * 0.82 + 0.044 * S],
    [0, L.headH * 0.34, L.rHeadZ * 0.82 + 0.044 * S]
  ], 0.0032 * S, 6, 6);
  headOffset.add(makeMesh('teddy_philtrum', philtrumGeo, matStitch, false));
  philtrumGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const smileGeo = makeTaperedTube([
      [0, L.headH * 0.34, L.rHeadZ * 0.82 + 0.044 * S],
      [sx * 0.014 * S, L.headH * 0.312, L.rHeadZ * 0.82 + 0.040 * S],
      [sx * 0.028 * S, L.headH * 0.338, L.rHeadZ * 0.82 + 0.028 * S]
    ], [0.0032 * S, 0.0032 * S, 0.0024 * S], 10, 6);
    headOffset.add(makeMesh(`teddy_smile_${sideTag}`, smileGeo, matStitch, false));
    smileGeo.dispose();
  }

  // Glossy Safety-Button Eyes + Rosy Cheek Blush
  const blushGeo = makeSmoothBlob(0.017 * S, {
    wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.36, seed: 21
  });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const eyeRes = buildStylizedEye(`teddy_eye_${sideTag}`, {
      radius: L.rEye,
      irisColor: '#1E1109',
      scleraColor: '#2B190E',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.68,
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(sx * 0.046 * S, L.headH * 0.56, L.rHeadZ * 0.86);
    eyeRes.group.rotation.set(-0.08, sx * 0.24, 0);
    headOffset.add(eyeRes.group);

    const blush = makeMesh(`teddy_blush_${sideTag}`, blushGeo, matBlush, false);
    blush.position.set(sx * 0.068 * S, L.headH * 0.42, L.rHeadZ * 0.78);
    blush.rotation.set(0, sx * 0.44, 0);
    headOffset.add(blush);
  }
  blushGeo.dispose();

  // Round Plush Ears with Inset Cream Inner Cups
  const earOuterGeo = makeSmoothBlob(L.rEar, {
    wSeg: 14, hSeg: 12, amp: 0.02, freq: 2.4, scaleX: 1.05, scaleY: 1.02, scaleZ: 0.52, seed: 29
  });
  const earInnerGeo = makeSmoothBlob(L.rEar * 0.62, {
    wSeg: 12, hSeg: 10, amp: 0.01, freq: 2.0, scaleX: 1.02, scaleY: 1.0, scaleZ: 0.36, seed: 31
  });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const earGrp = new THREE.Group();
    earGrp.name = `teddy_ear_${sideTag}_grp`;
    earGrp.position.set(sx * (L.rHeadX * 0.78), L.headH * 0.84, -0.008 * S);
    earGrp.rotation.set(0.06, sx * 0.16, -sx * 0.42);
    headOffset.add(earGrp);

    earGrp.add(markNamedPart(makeMesh(`teddy_ear_${sideTag}`, earOuterGeo, matFur)));

    const earInner = makeMesh(`teddy_ear_inner_${sideTag}`, earInnerGeo, matCream);
    earInner.position.set(0, -0.003 * S, L.rEar * 0.34);
    earGrp.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // 5. Structure Knob A: Satin Bow Tie Collar & Nightlight Heart Charm
  if (hasBowTie) {
    const collarGeo = new THREE.TorusGeometry(0.064 * S, 0.011 * S, 10, 22);
    const collarMesh = markNamedPart(makeMesh('teddy_ribbon_collar', collarGeo, matRibbon));
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, L.neckY + 0.002 * S, 0.004 * S);
    torsoPivot.add(collarMesh);
    collarGeo.dispose();

    const bowLoopGeo = makeSmoothBlob(0.030 * S, {
      wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.4, scaleX: 1.38, scaleY: 0.88, scaleZ: 0.52, seed: 41
    });
    const bowTailGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.009 * S, 0.004 * S, {
      segments: 1, smoothness: 2.4, taper: 0.74
    });
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const loop = makeMesh(`teddy_bow_loop_${sideTag}`, bowLoopGeo, matRibbon);
      loop.position.set(sx * 0.036 * S, L.neckY - 0.002 * S, 0.072 * S);
      loop.rotation.set(0.14, sx * 0.24, sx * 0.16);
      torsoPivot.add(loop);

      const tail = makeMesh(`teddy_bow_tail_${sideTag}`, bowTailGeo, matRibbon);
      tail.position.set(sx * 0.022 * S, L.neckY - 0.038 * S, 0.070 * S);
      tail.rotation.set(-0.22, 0, sx * 0.30);
      torsoPivot.add(tail);
    }
    bowLoopGeo.dispose();
    bowTailGeo.dispose();

    const knotGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const knotMesh = markNamedPart(makeMesh('teddy_bow_knot', knotGeo, matRibbon));
    knotMesh.position.set(0, L.neckY - 0.003 * S, 0.076 * S);
    torsoPivot.add(knotMesh);
    knotGeo.dispose();

    // Brass charm bail + glowing heart charm
    const bailGeo = new THREE.TorusGeometry(0.009 * S, 0.0026 * S, 8, 12);
    const bailMesh = makeMesh('teddy_charm_bail', bailGeo, matBrass);
    bailMesh.position.set(0, L.neckY - 0.020 * S, 0.080 * S);
    torsoPivot.add(bailMesh);
    bailGeo.dispose();

    const heartPts = [
      [0, -0.018 * S],
      [0.017 * S, -0.002 * S],
      [0.018 * S, 0.012 * S],
      [0.009 * S, 0.018 * S],
      [0, 0.010 * S],
      [-0.009 * S, 0.018 * S],
      [-0.018 * S, 0.012 * S],
      [-0.017 * S, -0.002 * S]
    ];
    const heartGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heartPts, 0.010 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const heartMesh = markNamedPart(makeMesh('teddy_heart_charm', heartGeo, matHeartGlow, false));
    heartMesh.position.set(0, L.neckY - 0.038 * S, 0.083 * S);
    torsoPivot.add(heartMesh);
    heartGeo.dispose();
  } else {
    // Simple stitched plush collar seam + brass button stud
    const simpleBtnGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.008 * S, 12);
    const simpleBtn = markNamedPart(makeMesh('teddy_chest_button', simpleBtnGeo, matBrass));
    simpleBtn.rotation.x = Math.PI * 0.5;
    simpleBtn.position.set(0, L.neckY - 0.028 * S, L.rTorsoZ * 0.86);
    torsoPivot.add(simpleBtn);
    simpleBtnGeo.dispose();
  }

  // 6. Structure Knob B: Asymmetric Festive Cap, Stitched Patch & Collector's Hip Tag
  if (hasPatchAndHat) {
    // Tilted festive nightcap on left-top crown (Hero Asymmetry)
    const hatGrp = new THREE.Group();
    hatGrp.name = 'teddy_hat_grp';
    hatGrp.position.set(0.044 * S, L.headH * 0.88, -0.008 * S);
    hatGrp.rotation.set(-0.14, 0.12, -0.38);
    headOffset.add(hatGrp);

    const brimGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 10, 18);
    const brimMesh = makeMesh('teddy_hat_brim', brimGeo, matCream);
    brimMesh.rotation.x = Math.PI * 0.5;
    hatGrp.add(brimMesh);
    brimGeo.dispose();

    const coneGeo = makeTaperedTube([
      [0, 0.0, 0],
      [0.006 * S, 0.045 * S, -0.006 * S],
      [0.026 * S, 0.086 * S, -0.018 * S],
      [0.056 * S, 0.102 * S, -0.026 * S]
    ], [0.046 * S, 0.032 * S, 0.018 * S, 0.007 * S], 14, 12);
    hatGrp.add(markNamedPart(makeMesh('teddy_hat_cone', coneGeo, matHat)));
    coneGeo.dispose();

    const pomGeo = makeSmoothBlob(0.020 * S, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.6, seed: 53
    });
    const pomMesh = makeMesh('teddy_hat_pom', pomGeo, matCream);
    pomMesh.position.set(0.060 * S, 0.102 * S, -0.028 * S);
    hatGrp.add(pomMesh);
    pomGeo.dispose();

    // Stitched patchwork square on right torso flank
    const patchGrp = new THREE.Group();
    patchGrp.name = 'teddy_patch_grp';
    patchGrp.position.set(-(L.rTorsoX * 0.68), 0.082 * S, L.rTorsoZ * 0.64);
    patchGrp.rotation.set(-0.08, -0.78, 0.14);
    torsoPivot.add(patchGrp);

    const patchGeo = makeRoundedBox(0.048 * S, 0.044 * S, 0.010 * S, 0.005 * S, 2, 2.5);
    patchGrp.add(markNamedPart(makeMesh('teddy_belly_patch', patchGeo, matPatch)));
    patchGeo.dispose();

    for (const [si, ax, ay, bx, by] of [
      [1, -0.028, 0.014, -0.018, 0.014],
      [2, 0.018, 0.014, 0.028, 0.014],
      [3, -0.028, -0.014, -0.018, -0.014],
      [4, 0.018, -0.014, 0.028, -0.014]
    ]) {
      makeStrutBetween(`teddy_patch_stitch_${si}`, [ax * S, ay * S, 0.0055 * S], [bx * S, by * S, 0.0055 * S], 0.0022 * S, matStitch, {
        embed: 0.001 * S, radialSeg: 6, shadow: false, parent: patchGrp
      });
    }

    // Woven collector's hip label tag with 256px canvas decal
    const tagGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.8);
    const tagMesh = markNamedPart(makeMesh('teddy_hip_tag', tagGeo, matCream));
    tagMesh.position.set(L.rTorsoX * 0.94, 0.018 * S, -0.022 * S);
    tagMesh.rotation.set(0.06, 0.35, -0.22);
    torsoPivot.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_teddy_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#4A2C18';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TEDDY', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.0 });
    mountSurfaceDecal('teddy_tag_label', tagMesh, matTagDecal, [0.032 * S, 0.020 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: torsoPivot
    });
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', headOffset, [0, L.headH, 0], [0, 0, 0], {
    accepts: ['hat', 'prop_small']
  });
  addSocket('front_hug', torsoPivot, [0, 0.085 * S, L.rTorsoZ + 0.032 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(torsoPivot, {
    name: 'col_teddy_body',
    type: 'box',
    parentNode: torsoPivot,
    layer: 'prop'
  });
  addAutoCollider(headPivot, {
    name: 'col_teddy_head',
    type: 'sphere',
    parentNode: headPivot,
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