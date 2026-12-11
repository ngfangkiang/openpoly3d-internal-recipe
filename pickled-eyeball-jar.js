// Asset: pickled_eyeball_jar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'pickled_eyeball_jar',
  name: 'Pickled Eyeball Jar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'alchemical_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'alchemy', 'apothecary', 'jar', 'eyeball', 'horror', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside jar brine cavity for floating specimens or glowing VFX',
    top_stack: 'Top crown of the hinged glass lid for stacking small props or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brine',
      options: ['emerald_brine', 'amber_formalin', 'eldritch_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    eyeballCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emerald Brine Jar',
      values: { colorway: 'emerald_brine', accentColor: '', jarHeight: 0.46, eyeballCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Specimen Vial',
      values: { colorway: 'amber_formalin', accentColor: '', jarHeight: 0.36, eyeballCount: 1, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Apothecary Vat',
      values: { colorway: 'eldritch_violet', accentColor: '', jarHeight: 0.58, eyeballCount: 5, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Jar',
      values: { colorway: 'emerald_brine', accentColor: '#00E5FF', jarHeight: 0.48, eyeballCount: 4, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Specimen Jar',
      values: { colorway: 'amber_formalin', accentColor: '#FF3B6B', jarHeight: 0.38, eyeballCount: 2, openAmount: 0.7, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'apothecary_potion_rack',
    'alchemist_mortar_pestle',
    'bubbling_brass_alembic',
    'skull_wax_candle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brine', 'amber_formalin', 'eldritch_violet'], 'emerald_brine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.36, 0.58, 0.46);
  const eyeballCount = clampInt(options.eyeballCount, 1, 5, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, eyeballCount, openAmount, nightMode, scale: scaleVal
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
    emerald_brine: {
      glass: '#AEE8D8',
      brine: '#44B87E',
      glow: '#52FF9A',
      wood: '#6E4726',
      metal: '#D4A24C',
      gasket: '#C94B3B',
      sclera: '#F6F2DE',
      nerve: '#A85568',
      iris: '#34D399',
      wax: '#B82E42'
    },
    amber_formalin: {
      glass: '#E8D8B0',
      brine: '#D69538',
      glow: '#FFAE38',
      wood: '#5A3A22',
      metal: '#8A94A2',
      gasket: '#8C3E2B',
      sclera: '#F5EBD0',
      nerve: '#9E5A50',
      iris: '#FF9E2C',
      wax: '#7E2B3A'
    },
    eldritch_violet: {
      glass: '#C9B8F0',
      brine: '#8248C8',
      glow: '#C259FF',
      wood: '#4B3A4E',
      metal: '#B8C4D0',
      gasket: '#3A414A',
      sclera: '#EDE8F8',
      nerve: '#7C4B8E',
      iris: '#FF3B6B',
      wax: '#5E2468'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brine;
  const accentHex = resolveHex(accentColor, pal.glow);
  const irisHex = resolveHex(accentColor, pal.iris);

  const S = scaleVal;
  const totalH = jarHeight * S;
  const coasterH = 0.028 * S;
  const jarBaseY = coasterH - 0.006 * S;
  const jarBodyH = totalH * 0.80;
  const rBody = clamp(0.145 * S * (0.94 + (jarHeight - 0.46) * 0.25), 0.11 * S, 0.18 * S, 0.145 * S);
  const rCoaster = rBody + 0.022 * S;
  const rNeck = rBody * 0.72;
  const rLip = rNeck + 0.015 * S;
  const wallT = 0.012 * S;
  const rInner = rBody - wallT;
  const mouthY = jarBaseY + jarBodyH;
  const neckY = mouthY - 0.032 * S;
  const innerFloorY = jarBaseY + 0.018 * S;
  const innerH = jarBodyH - 0.048 * S;
  const brineTopY = innerFloorY + innerH * 0.80;
  const hingeY = mouthY + 0.012 * S;
  const hingeZ = -(rLip + 0.012 * S);
  const lidDomeH = totalH * 0.14;
  const lidKnobH = 0.032 * S;
  const lidCrownH = lidDomeH + lidKnobH;
  const labelW = rBody * 1.18;
  const labelH = jarBodyH * 0.34;
  const rEyeBase = rInner * 0.28;

  const L = strictLayout({
    S, totalH, coasterH, jarBaseY, jarBodyH,
    rBody, rCoaster, rNeck, rLip, wallT, rInner,
    mouthY, neckY, innerFloorY, innerH, brineTopY,
    hingeY, hingeZ, lidDomeH, lidKnobH, lidCrownH,
    labelW, labelH, rEyeBase
  });

  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_jar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 6
  });
  const matBrineVol = makeMat('mat_jar_brine_vol', 'glass_clear', {
    color: pal.brine, roughness: 0.14, metalness: 0.06,
    transparent: true, opacity: 0.22, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'inner', renderOrder: 3
  });
  const matBrineGlow = makeMat('mat_jar_brine_glow', 'emissive_core', {
    color: accentHex, roughness: 0.20, metalness: 0.06,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matSclera = makeMat('mat_eyeball_sclera', 'organic_skin', {
    color: pal.sclera, roughness: 0.24, metalness: 0.04
  });
  const matNerve = makeMat('mat_eyeball_nerve', 'organic_skin', {
    color: pal.nerve, roughness: 0.54, metalness: 0.02
  });
  const matIris = makeMat('mat_eyeball_iris', 'emissive_core', {
    color: irisHex, roughness: 0.14, metalness: 0.12,
    emissive: irisHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: irisHex, dayEmissiveIntensity: 0.16,
    nightEmissive: irisHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matPupil = makeMat('mat_eyeball_pupil', 'secondary_trim', {
    color: '#14161A', roughness: 0.08, metalness: 0.15
  });
  const matSpec = makeMat('mat_eyeball_spec', 'primary_surface', {
    color: '#FFFFFF', roughness: 0.10, metalness: 0.05
  });
  const matWax = makeMat('mat_jar_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.44, metalness: 0.04
  });
  const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
    color: '#C7A97B', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brine;
    const gHex = rHex(applied.accentColor, p.glow);
    const iHex = rHex(applied.accentColor, p.iris);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_metal) matByName.mat_jar_metal.color.set(p.metal);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_brine_vol) matByName.mat_jar_brine_vol.color.set(p.brine);
    if (matByName.mat_eyeball_sclera) matByName.mat_eyeball_sclera.color.set(p.sclera);
    if (matByName.mat_eyeball_nerve) matByName.mat_eyeball_nerve.color.set(p.nerve);
    if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
    if (matByName.mat_jar_brine_glow) {
      matByName.mat_jar_brine_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jar_brine_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_jar_brine_glow, gHex, 1.40);
    }
    if (matByName.mat_eyeball_iris) {
      matByName.mat_eyeball_iris.color.set(iHex);
      setDayEmissive(matByName.mat_eyeball_iris, iHex, 0.16);
      setNightEmissive(matByName.mat_eyeball_iris, iHex, 1.15);
    }
  });

  const radialSeg = lodSeg(24, 16);

  // 1. Turned Wooden Apothecary Coaster Base
  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.92, 0],
    [L.rCoaster, 0.008 * S],
    [L.rCoaster, L.coasterH - 0.006 * S],
    [L.rCoaster - 0.008 * S, L.coasterH],
    [L.rBody + 0.006 * S, L.coasterH],
    [L.rBody + 0.004 * S, L.jarBaseY],
    [0, L.jarBaseY]
  ], radialSeg);
  const coasterMesh = markNamedPart(makeMesh('jar_coaster_base', coasterGeo, matWood));
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const stud = makeMesh(`jar_coaster_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(
      Math.cos(ang) * (L.rCoaster - 0.002 * S),
      L.coasterH * 0.52,
      Math.sin(ang) * (L.rCoaster - 0.002 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 2. Watertight Double-Walled Glass Apothecary Jar
  const jarGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.84, 0],
    [L.rBody * 0.96, 0.018 * S],
    [L.rBody, L.jarBodyH * 0.24],
    [L.rBody * 1.02, L.jarBodyH * 0.52],
    [L.rBody * 0.97, L.jarBodyH * 0.74],
    [L.rNeck + 0.012 * S, L.jarBodyH * 0.86],
    [L.rNeck, L.jarBodyH - 0.032 * S],
    [L.rLip, L.jarBodyH - 0.016 * S],
    [L.rLip, L.jarBodyH - 0.004 * S],
    [L.rNeck - L.wallT * 0.4, L.jarBodyH],
    [L.rNeck - L.wallT, L.jarBodyH - 0.012 * S],
    [L.rNeck - L.wallT, L.jarBodyH - 0.034 * S],
    [L.rInner, L.jarBodyH * 0.72],
    [L.rInner, L.jarBodyH * 0.16],
    [L.rInner * 0.82, 0.018 * S],
    [0, 0.018 * S]
  ], radialSeg);
  const jarMesh = markNamedPart(makeMesh('jar_glass_body', jarGeo, matGlass, false));
  jarMesh.position.set(0, L.jarBaseY, 0);
  animGroup.add(jarMesh);
  jarGeo.dispose();

  // 3. Brine Sediment, Translucent Liquid Volume, Meniscus & Bubbles
  const sedimentGeo = makeSmoothBlob(L.rInner * 0.76, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.06, scaleY: 0.22, scaleZ: 1.06, seed: 11
  });
  const sedimentMesh = markNamedPart(makeMesh('jar_brine_sediment', sedimentGeo, matBrineGlow, false));
  sedimentMesh.position.set(0, L.innerFloorY + 0.016 * S, 0);
  animGroup.add(sedimentMesh);
  sedimentGeo.dispose();

  const rBrine = L.rInner - 0.007 * S;
  const brineH = L.brineTopY - (L.innerFloorY + 0.004 * S);
  const brineVolGeo = makeLatheProfile([
    [0, 0],
    [rBrine * 0.84, 0],
    [rBrine, brineH * 0.18],
    [rBrine * 0.99, brineH * 0.82],
    [rBrine * 0.92, brineH],
    [0, brineH]
  ], lodSeg(18, 12));
  const brineVolMesh = markNamedPart(makeMesh('jar_brine_volume', brineVolGeo, matBrineVol, false));
  brineVolMesh.position.set(0, L.innerFloorY + 0.004 * S, 0);
  animGroup.add(brineVolMesh);
  brineVolGeo.dispose();

  const meniscusGeo = new THREE.TorusGeometry(rBrine * 0.90, 0.005 * S, 6, lodSeg(20, 14));
  const meniscusMesh = makeMesh('jar_brine_meniscus', meniscusGeo, matBrineGlow, false);
  meniscusMesh.rotation.x = Math.PI * 0.5;
  meniscusMesh.position.set(0, L.brineTopY - 0.003 * S, 0);
  meniscusMesh.userData.allowFloat = true;
  animGroup.add(meniscusMesh);
  meniscusGeo.dispose();

  const bubbleSpecs = [
    [0.052, 0.36, 0.048, 0.011],
    [-0.064, 0.62, 0.032, 0.008],
    [0.022, 0.78, -0.055, 0.009],
    [-0.038, 0.24, -0.046, 0.007]
  ];
  for (let i = 0; i < bubbleSpecs.length; i++) {
    const [bx, byFrac, bz, br] = bubbleSpecs[i];
    const bGeo = new THREE.SphereGeometry(br * S, 8, 6);
    const bMesh = makeMesh(`jar_bubble_${i + 1}`, bGeo, matBrineGlow, false);
    bMesh.position.set(bx * S, L.innerFloorY + L.innerH * byFrac, bz * S);
    bMesh.userData.allowFloat = true;
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  // 4. Pickled Eyeballs (1..5 dynamic structure meshes)
  const EYE_LAYOUTS = {
    1: [[0.0, 0.44, 0.008, 1.18, 0.08, -0.06]],
    2: [
      [-0.036, 0.34, 0.024, 1.00, 0.28, -0.10],
      [0.034, 0.58, -0.018, 0.94, -0.35, 0.14]
    ],
    3: [
      [-0.042, 0.30, 0.026, 0.96, 0.36, -0.12],
      [0.044, 0.46, 0.016, 0.92, -0.44, 0.06],
      [-0.008, 0.64, -0.026, 0.88, 0.12, 0.20]
    ],
    4: [
      [-0.046, 0.27, 0.024, 0.92, 0.42, -0.14],
      [0.046, 0.34, -0.024, 0.88, -0.62, -0.06],
      [0.016, 0.56, 0.030, 0.90, -0.18, 0.10],
      [-0.036, 0.68, -0.022, 0.84, 0.55, 0.18]
    ],
    5: [
      [-0.048, 0.25, 0.022, 0.88, 0.48, -0.14],
      [0.046, 0.29, -0.022, 0.86, -0.72, -0.08],
      [0.004, 0.46, 0.036, 0.92, 0.06, 0.04],
      [-0.042, 0.62, -0.024, 0.82, 0.64, 0.16],
      [0.038, 0.68, 0.012, 0.80, -0.38, 0.22]
    ]
  };
  const eyeConfigs = EYE_LAYOUTS[eyeballCount] || EYE_LAYOUTS[3];
  const scleraBaseGeo = makeSmoothBlob(L.rEyeBase, {
    wSeg: 12, hSeg: 10, amp: 0.025, freq: 2.6, scaleX: 1.0, scaleY: 0.98, scaleZ: 1.02, seed: 3
  });
  const irisGeo = new THREE.SphereGeometry(L.rEyeBase * 0.52, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const pupilGeo = new THREE.SphereGeometry(L.rEyeBase * 0.26, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.40);
  const specGeo = new THREE.SphereGeometry(L.rEyeBase * 0.10, 6, 5);

  for (let i = 0; i < eyeConfigs.length; i++) {
    const [ex, eyFrac, ez, eScale, yaw, pitch] = eyeConfigs[i];
    const eyeGrp = makeGroup(`eyeball_${i + 1}_group`);
    const maxOffset = Math.max(0.01 * S, rBrine - L.rEyeBase * eScale - 0.010 * S);
    const px = clamp(ex * S, -maxOffset, maxOffset, 0);
    const pz = clamp(ez * S, -maxOffset, maxOffset, 0);
    const py = L.innerFloorY + L.innerH * eyFrac;
    eyeGrp.position.set(px, py, pz);
    eyeGrp.rotation.set(pitch, yaw, (rand() - 0.5) * 0.25);
    eyeGrp.scale.setScalar(eScale);

    const sclera = makeMesh(`eyeball_${i + 1}_sclera`, scleraBaseGeo, matSclera);
    sclera.userData.allowFloat = true;
    eyeGrp.add(sclera);

    const iris = makeMesh(`eyeball_${i + 1}_iris`, irisGeo, matIris, false);
    iris.rotation.x = Math.PI * 0.5;
    iris.position.set(0, 0, L.rEyeBase * 0.58);
    iris.userData.allowFloat = true;
    eyeGrp.add(iris);

    const pupil = makeMesh(`eyeball_${i + 1}_pupil`, pupilGeo, matPupil, false);
    pupil.rotation.x = Math.PI * 0.5;
    pupil.position.set(0, 0, L.rEyeBase * 0.85);
    pupil.userData.allowFloat = true;
    eyeGrp.add(pupil);

    const spec = makeMesh(`eyeball_${i + 1}_spec`, specGeo, matSpec, false);
    spec.position.set(L.rEyeBase * 0.14, L.rEyeBase * 0.16, L.rEyeBase * 1.02);
    spec.userData.allowFloat = true;
    eyeGrp.add(spec);

    const nerveGeo = makeTaperedTube([
      [0, 0, -L.rEyeBase * 0.72],
      [(i % 2 === 0 ? 1 : -1) * L.rEyeBase * 0.28, -L.rEyeBase * 0.35, -L.rEyeBase * 1.38],
      [(i % 2 === 0 ? -1 : 1) * L.rEyeBase * 0.18, -L.rEyeBase * 0.82, -L.rEyeBase * 1.72]
    ], [L.rEyeBase * 0.26, L.rEyeBase * 0.16, L.rEyeBase * 0.06], 8, 6, { capEnds: true });
    const nerve = makeMesh(`eyeball_${i + 1}_nerve`, nerveGeo, matNerve, false);
    nerve.userData.allowFloat = true;
    eyeGrp.add(nerve);
    nerveGeo.dispose();

    animGroup.add(eyeGrp);
  }
  scleraBaseGeo.dispose();
  irisGeo.dispose();
  pupilGeo.dispose();
  specGeo.dispose();

  // 5. Neck Metal Collar, Rubber Gasket, Rear Hinge Knuckle, Front Latch & Hanging Wax Tag
  const neckBandGeo = new THREE.TorusGeometry(L.rNeck + 0.007 * S, 0.008 * S, 8, radialSeg);
  const neckBand = markNamedPart(makeMesh('jar_neck_band', neckBandGeo, matMetal));
  neckBand.rotation.x = Math.PI * 0.5;
  neckBand.position.set(0, L.neckY, 0);
  animGroup.add(neckBand);
  neckBandGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rLip - 0.002 * S, 0.009 * S, 8, radialSeg);
  const gasketMesh = markNamedPart(makeMesh('jar_rubber_gasket', gasketGeo, matGasket));
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.mouthY + 0.004 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const gasketTabGeo = makeRoundedBox(0.034 * S, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  const gasketTab = makeMesh('jar_gasket_tab', gasketTabGeo, matGasket);
  gasketTab.position.set(L.rLip + 0.014 * S, L.mouthY + 0.004 * S, 0);
  animGroup.add(gasketTab);
  gasketTabGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckle = markNamedPart(makeMesh('jar_hinge_knuckle', hingeKnuckleGeo, matMetal));
  hingeKnuckle.position.set(0, L.neckY + 0.016 * S, L.hingeZ + 0.006 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.056 * S, 8);
  const hingePin = makeMesh('jar_hinge_pin', hingePinGeo, matMetal);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const latchBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.030 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const latchBlock = markNamedPart(makeMesh('jar_front_latch_bracket', latchBlockGeo, matMetal));
  latchBlock.position.set(0, L.neckY, L.rNeck + 0.014 * S);
  animGroup.add(latchBlock);
  latchBlockGeo.dispose();

  const latchWireGeo = makeTaperedTube([
    [-0.016 * S, L.neckY, L.rNeck + 0.018 * S],
    [-0.022 * S, L.neckY - 0.042 * S, L.rBody * 0.88 + 0.014 * S],
    [0, L.neckY - 0.058 * S, L.rBody * 0.90 + 0.018 * S],
    [0.022 * S, L.neckY - 0.042 * S, L.rBody * 0.88 + 0.014 * S],
    [0.016 * S, L.neckY, L.rNeck + 0.018 * S]
  ], 0.0045 * S, 14, 6, { capEnds: true });
  const latchWire = markNamedPart(makeMesh('jar_front_latch_lever', latchWireGeo, matMetal));
  animGroup.add(latchWire);
  latchWireGeo.dispose();

  // Twine Cord & Hanging Wax Seal Tag (Macro Asymmetry Accent)
  const twineRingGeo = new THREE.TorusGeometry(L.rNeck + 0.006 * S, 0.005 * S, 6, radialSeg);
  const twineRing = makeMesh('jar_twine_collar', twineRingGeo, matTwine);
  twineRing.rotation.x = Math.PI * 0.5;
  twineRing.position.set(0, L.neckY - 0.014 * S, 0);
  animGroup.add(twineRing);
  twineRingGeo.dispose();

  const twineDropGeo = makeTaperedTube([
    [-L.rNeck * 0.78, L.neckY - 0.014 * S, L.rNeck * 0.64],
    [-L.rBody * 0.82, L.neckY - 0.056 * S, L.rBody * 0.62],
    [-L.rBody * 0.80, L.neckY - 0.098 * S, L.rBody * 0.60]
  ], 0.0038 * S, 10, 6, { capEnds: true });
  const twineDrop = makeMesh('jar_twine_drop', twineDropGeo, matTwine);
  animGroup.add(twineDrop);
  twineDropGeo.dispose();

  const waxSealGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.36, seed: 19
  });
  const waxSeal = markNamedPart(makeMesh('jar_wax_seal', waxSealGeo, matWax));
  waxSeal.position.set(-L.rBody * 0.80, L.neckY - 0.104 * S, L.rBody * 0.61);
  waxSeal.rotation.y = -0.78;
  animGroup.add(waxSeal);
  waxSealGeo.dispose();

  // 6. Front Apothecary Parchment Label Decal
  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EFE3C2';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#A67C46';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    // Stylized Eye Emblem
    ctx2d.strokeStyle = '#3A2416';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, 72);
    ctx2d.quadraticCurveTo(w * 0.50, 38, w * 0.66, 72);
    ctx2d.quadraticCurveTo(w * 0.50, 106, w * 0.34, 72);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B7A56';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, 72, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#14161A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, 72, 7, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2C1B10';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PICKLED OCULI', w * 0.5, 148, w - 84);
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SPECIMEN NO. 07 · BRINE', w * 0.5, 196, w - 84);
  }, { width: 512, height: 256, roughness: 0.80, metalness: 0.02, transparent: true, renderOrder: 7 });

  mountSurfaceDecal('jar_front_label', jarMesh, matLabelDecal, [L.labelW, L.labelH], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Hinged Glass Bail-Wire Lid (Zeroed Rest Pose via makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.hingeZ;

  const lidGlassGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rNeck - L.wallT - 0.004 * S, -0.014 * S],
    [L.rNeck - L.wallT - 0.002 * S, 0.0],
    [L.rLip + 0.002 * S, 0.0],
    [L.rLip + 0.004 * S, 0.014 * S],
    [L.rLip * 0.92, L.lidDomeH * 0.52],
    [L.rLip * 0.52, L.lidDomeH * 0.92],
    [0.024 * S, L.lidDomeH],
    [0.018 * S, L.lidDomeH + L.lidKnobH * 0.32],
    [0.032 * S, L.lidDomeH + L.lidKnobH * 0.72],
    [0.020 * S, L.lidCrownH],
    [0, L.lidCrownH]
  ], radialSeg);
  const lidGlassMesh = markNamedPart(makeMesh('jar_lid_glass', lidGlassGeo, matGlass, false));
  lidGlassMesh.position.set(0, -0.004 * S, lidCenterZ);
  lidOffset.add(lidGlassMesh);
  lidGlassGeo.dispose();

  const lidBossGeo = new THREE.TorusGeometry(0.025 * S, 0.006 * S, 8, 14);
  const lidBoss = makeMesh('jar_lid_boss', lidBossGeo, matMetal);
  lidBoss.rotation.x = Math.PI * 0.5;
  lidBoss.position.set(0, L.lidDomeH + 0.002 * S, lidCenterZ);
  lidOffset.add(lidBoss);
  lidBossGeo.dispose();

  const lidBailGeo = makeTaperedTube([
    [0, 0, 0],
    [0, L.lidDomeH * 0.45, lidCenterZ - L.rLip * 0.86],
    [0, L.lidDomeH + 0.006 * S, lidCenterZ - 0.028 * S],
    [0, L.lidDomeH + 0.006 * S, lidCenterZ + 0.028 * S],
    [0, L.lidDomeH * 0.45, lidCenterZ + L.rLip * 0.86],
    [0, -0.010 * S, lidCenterZ + L.rLip + 0.010 * S]
  ], 0.0055 * S, 18, 6, { capEnds: true });
  const lidBail = markNamedPart(makeMesh('jar_lid_wire_bail', lidBailGeo, matMetal));
  lidOffset.add(lidBail);
  lidBailGeo.dispose();

  const lidHingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  const lidHingeArm = makeMesh('jar_lid_hinge_arm', lidHingeArmGeo, matMetal);
  lidHingeArm.position.set(0, 0.002 * S, 0.010 * S);
  lidOffset.add(lidHingeArm);
  lidHingeArmGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.innerH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_jar_body',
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