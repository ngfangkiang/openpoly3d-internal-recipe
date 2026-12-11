// Asset: concert_cello | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted 4/4 concert cello with arched spruce/maple soundbox, f-holes, bridge, pegbox scroll, endpin, A-frame stand & bow.
export const meta = {
  id: 'concert_cello',
  name: 'Concert Cello',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'stage_prop', 'customizable_colorway'],
  sceneTags: ['cello', 'music', 'stage', 'orchestra', 'instrument', 'strings', 'classical', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    bow_rest: 'Side rest anchor for mounting or stowing a cello bow',
    pickup_mount: 'Lower bout edge clip for a stage condenser microphone or piezo pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cremona_amber',
      options: ['cremona_amber', 'ebony_concert', 'cherry_baroque']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.38,
      max: 0.50,
      step: 0.02
    },
    hasBowAndStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFineTuners: {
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
      label: 'Cremona Amber Concert',
      values: { colorway: 'cremona_amber', accentColor: '', bodyWidth: 0.44, hasBowAndStand: true, hasFineTuners: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Baroque Standing',
      values: { colorway: 'cherry_baroque', accentColor: '', bodyWidth: 0.38, hasBowAndStand: false, hasFineTuners: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Orchestra',
      values: { colorway: 'ebony_concert', accentColor: '', bodyWidth: 0.50, hasBowAndStand: true, hasFineTuners: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Recital Stage Glow',
      values: { colorway: 'cremona_amber', accentColor: '#FF9E2C', bodyWidth: 0.46, hasBowAndStand: true, hasFineTuners: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Ebony Stand',
      values: { colorway: 'ebony_concert', accentColor: '#00E5FF', bodyWidth: 0.42, hasBowAndStand: true, hasFineTuners: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orchestra_music_stand',
    'concert_grand_piano',
    'musician_stool',
    'vintage_stage_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cremona_amber', 'ebony_concert', 'cherry_baroque'], 'cremona_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.38, 0.50, 0.44);
  const hasBowAndStand = options.hasBowAndStand !== undefined ? Boolean(options.hasBowAndStand) : true;
  const hasFineTuners = options.hasFineTuners !== undefined ? Boolean(options.hasFineTuners) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasBowAndStand, hasFineTuners, nightMode, scale: S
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
    cremona_amber:  { top: '#C47634', rib: '#8E481E', stand: '#5C3A21', velvet: '#9E2A3B', ebony: '#242226', brass: '#D4A24C', glow: '#FF9E2C' },
    ebony_concert:  { top: '#3B3640', rib: '#28252C', stand: '#3A3E48', velvet: '#2F5FA8', ebony: '#18181C', brass: '#E2B85C', glow: '#00E5FF' },
    cherry_baroque: { top: '#9B3A2A', rib: '#6D2419', stand: '#6E4726', velvet: '#2E6F4E', ebony: '#262120', brass: '#D9A84E', glow: '#FF6B4A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cremona_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const endpinLen = 0.24 * S;
  const bodyH = 0.76 * S;
  const bodyW = bodyWidth * S;
  const ribD = 0.116 * S;
  const plateThick = 0.015 * S;
  const frontZ = ribD * 0.5 + plateThick * 0.85;
  const backZ = -(ribD * 0.5 + plateThick * 0.85);
  const bodyBotY = endpinLen;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const neckH = 0.28 * S;
  const nutY = bodyTopY + neckH;
  const pegboxH = 0.14 * S;
  const pegboxTopY = nutY + pegboxH;
  const leanX = hasBowAndStand ? -0.12 : 0.0;

  const L = strictLayout({
    S, endpinLen, bodyH, bodyW, ribD, plateThick, frontZ, backZ,
    bodyBotY, bodyCenterY, bodyTopY, neckH, nutY, pegboxH, pegboxTopY, leanX,
    bridgeY: bodyCenterY - 0.025 * S,
    bridgeTopZ: frontZ + 0.072 * S,
    tailTopY: bodyCenterY - 0.112 * S,
    tailBotY: bodyBotY + 0.055 * S,
    fbBotY: bodyCenterY + 0.072 * S,
    standHalfW: bodyW * 0.52,
    standRearZ: -0.34 * S
  });

  const toWorld = (x, y, z) => [
    x,
    y * Math.cos(L.leanX) - z * Math.sin(L.leanX),
    y * Math.sin(L.leanX) + z * Math.cos(L.leanX)
  ];

  const matWoodTop = makeMat('mat_cello_top', 'wood_natural', {
    color: pal.top, roughness: 0.42, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodRib = makeMat('mat_cello_rib', 'wood_natural', {
    color: pal.rib, roughness: 0.48, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.34
  });
  const matBridge = makeMat('mat_cello_bridge', 'wood_natural', {
    color: '#DFC39B', roughness: 0.68, metalness: 0.02
  });
  const matEbony = makeMat('mat_cello_ebony', 'secondary_trim', {
    color: pal.ebony, roughness: 0.56, metalness: 0.05, microKind: 'wood'
  });
  const matInterior = makeMat('mat_cello_interior', 'primary_surface', {
    color: '#1A1310', roughness: 0.92, metalness: 0.0
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.stand, roughness: 0.74, metalness: 0.02
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_cello_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cello_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cello_rubber', 'secondary_trim', {
    color: '#2A2D33', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHorsehair = makeMat('mat_bow_hair', 'cloth_accent', {
    color: '#F3ECD8', roughness: 0.78, metalness: 0.01
  });
  const matTunerLed = makeMat('mat_tuner_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cremona_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cello_top) matByName.mat_cello_top.color.set(p.top);
    if (matByName.mat_cello_rib) matByName.mat_cello_rib.color.set(p.rib);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.stand);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_cello_ebony) matByName.mat_cello_ebony.color.set(p.ebony);
    if (matByName.mat_cello_brass) matByName.mat_cello_brass.color.set(p.brass);
    if (matByName.mat_tuner_led) {
      matByName.mat_tuner_led.color.set(gHex);
      setDayEmissive(matByName.mat_tuner_led, gHex, 0.22);
      setNightEmissive(matByName.mat_tuner_led, gHex, 1.45);
    }
  });

  const celloGroup = makeGroup('cello_assembly');
  celloGroup.rotation.x = L.leanX;
  animGroup.add(celloGroup);

  const halfH = L.bodyH * 0.5;
  const halfWLow = L.bodyW * 0.5;
  const halfWUp = L.bodyW * 0.39;
  const halfWWaist = L.bodyW * 0.27;
  const rightProfile = [
    [0, -1.00 * halfH],
    [0.42 * halfWLow, -0.97 * halfH],
    [0.76 * halfWLow, -0.84 * halfH],
    [0.96 * halfWLow, -0.62 * halfH],
    [1.00 * halfWLow, -0.38 * halfH],
    [0.91 * halfWLow, -0.18 * halfH],
    [0.78 * halfWLow, -0.06 * halfH],
    [0.60 * halfWLow, -0.08 * halfH],
    [halfWWaist, 0.06 * halfH],
    [0.58 * halfWLow, 0.22 * halfH],
    [0.74 * halfWLow, 0.25 * halfH],
    [0.93 * halfWUp, 0.36 * halfH],
    [1.00 * halfWUp, 0.54 * halfH],
    [0.91 * halfWUp, 0.74 * halfH],
    [0.68 * halfWUp, 0.89 * halfH],
    [0.36 * halfWUp, 0.97 * halfH],
    [0, 1.00 * halfH]
  ];
  const makeContour = (scaleXY) => {
    const pts = [];
    for (let i = 0; i < rightProfile.length; i++) {
      pts.push([rightProfile[i][0] * scaleXY, rightProfile[i][1] * scaleXY]);
    }
    for (let i = rightProfile.length - 2; i >= 1; i--) {
      pts.push([-rightProfile[i][0] * scaleXY, rightProfile[i][1] * scaleXY]);
    }
    return pts;
  };

  const ribContour = makeContour(0.97);
  const plateContour = makeContour(1.02);

  const ribGeo = makeBeveledExtrude(ribContour, L.ribD, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 });
  const ribMesh = markNamedPart(makeMesh('cello_body_ribs', ribGeo, matWoodRib));
  ribMesh.position.set(0, L.bodyCenterY, 0);
  celloGroup.add(ribMesh);
  ribGeo.dispose();

  const plateGeo = makeBeveledExtrude(plateContour, L.plateThick, 0.011 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 });
  const frontPlate = markNamedPart(makeMesh('cello_front_plate', plateGeo, matWoodTop));
  frontPlate.position.set(0, L.bodyCenterY, L.ribD * 0.5 + L.plateThick * 0.32);
  const backPlate = markNamedPart(makeMesh('cello_back_plate', plateGeo, matWoodRib));
  backPlate.position.set(0, L.bodyCenterY, -(L.ribD * 0.5 + L.plateThick * 0.32));
  celloGroup.add(frontPlate, backPlate);
  plateGeo.dispose();

  const backSeam = makeMesh('cello_back_center_seam', makeRoundedBox(0.010 * S, L.bodyH * 0.92, 0.006 * S, 0.002 * S, 1, 2.6), matEbony);
  backSeam.position.set(0, L.bodyCenterY, L.backZ - 0.002 * S);
  celloGroup.add(backSeam);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * (L.bodyW * 0.175);
    const fPts = [
      [fx - sgn * 0.014 * S, L.bridgeY + 0.088 * S, L.frontZ + 0.0015 * S],
      [fx - sgn * 0.004 * S, L.bridgeY + 0.042 * S, L.frontZ + 0.0020 * S],
      [fx + sgn * 0.008 * S, L.bridgeY - 0.012 * S, L.frontZ + 0.0020 * S],
      [fx + sgn * 0.022 * S, L.bridgeY - 0.068 * S, L.frontZ + 0.0015 * S]
    ];
    const fSlitGeo = makeTaperedTube(fPts, [0.004 * S, 0.0065 * S, 0.007 * S, 0.0045 * S], 12, 6, { profile: 'strap', aspect: 0.45 });
    const fSlit = markNamedPart(makeMesh(`cello_fhole_${tag}`, fSlitGeo, matInterior, false));
    celloGroup.add(fSlit);
    fSlitGeo.dispose();

    const eyeTopGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.004 * S, 10);
    const eyeTop = makeMesh(`cello_fhole_eye_top_${tag}`, eyeTopGeo, matInterior, false);
    eyeTop.rotation.x = Math.PI * 0.5;
    eyeTop.position.set(fx - sgn * 0.016 * S, L.bridgeY + 0.092 * S, L.frontZ + 0.0015 * S);
    const eyeBotGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.004 * S, 10);
    const eyeBot = makeMesh(`cello_fhole_eye_bot_${tag}`, eyeBotGeo, matInterior, false);
    eyeBot.rotation.x = Math.PI * 0.5;
    eyeBot.position.set(fx + sgn * 0.024 * S, L.bridgeY - 0.074 * S, L.frontZ + 0.0015 * S);
    celloGroup.add(eyeTop, eyeBot);
    eyeTopGeo.dispose(); eyeBotGeo.dispose();
  }

  const bridgePts = [
    [-0.044 * S, 0],
    [-0.044 * S, 0.014 * S],
    [-0.026 * S, 0.014 * S],
    [-0.022 * S, 0.028 * S],
    [-0.038 * S, 0.046 * S],
    [-0.042 * S, 0.068 * S],
    [-0.018 * S, 0.078 * S],
    [0, 0.081 * S],
    [0.018 * S, 0.078 * S],
    [0.042 * S, 0.068 * S],
    [0.038 * S, 0.046 * S],
    [0.022 * S, 0.028 * S],
    [0.026 * S, 0.014 * S],
    [0.044 * S, 0.014 * S],
    [0.044 * S, 0],
    [0.016 * S, 0],
    [0.012 * S, 0.018 * S],
    [-0.012 * S, 0.018 * S],
    [-0.016 * S, 0]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, 0.012 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const bridgeMesh = markNamedPart(makeMesh('cello_bridge', bridgeGeo, matBridge));
  bridgeMesh.rotation.x = Math.PI * 0.5;
  bridgeMesh.position.set(0, L.bridgeY, L.frontZ - 0.006 * S);
  celloGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const tailLen = L.tailTopY - L.tailBotY;
  const tailPts = [
    [-0.015 * S, 0],
    [0.015 * S, 0],
    [0.030 * S, tailLen],
    [-0.030 * S, tailLen]
  ];
  const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailPts, 0.015 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const tailMesh = markNamedPart(makeMesh('cello_tailpiece', tailGeo, matEbony));
  tailMesh.position.set(0, L.tailBotY, L.frontZ + 0.024 * S);
  tailMesh.rotation.x = 0.08;
  celloGroup.add(tailMesh);
  tailGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `cello_tailgut_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.010 * S, L.tailBotY + 0.010 * S, L.frontZ + 0.018 * S],
      [sgn * 0.012 * S, L.bodyBotY - 0.004 * S, 0.012 * S],
      0.0032 * S, matEbony, { parent: celloGroup, embed: 0.008 * S }
    );
  }

  if (hasFineTuners) {
    const tunerGeo = makeLatheProfile([
      [0, 0], [0.0035 * S, 0], [0.0035 * S, 0.010 * S],
      [0.0065 * S, 0.011 * S], [0.0065 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
      const tx = (-1.5 + i) * 0.015 * S;
      const tuner = makeMesh(`cello_fine_tuner_${i + 1}`, tunerGeo, matBrass);
      tuner.rotation.x = Math.PI * 0.5 + 0.08;
      tuner.position.set(tx, L.tailTopY - 0.018 * S, L.frontZ + 0.044 * S);
      celloGroup.add(tuner);
    }
    tunerGeo.dispose();
  }

  const saddle = makeMesh('cello_saddle', makeRoundedBox(0.052 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.6), matEbony);
  saddle.position.set(0, L.bodyBotY + 0.008 * S, L.frontZ - 0.002 * S);
  celloGroup.add(saddle);

  const neckGeo = makeRoundedBox(0.036 * S, L.neckH + 0.03 * S, 0.034 * S, 0.012 * S, 2, 2.4);
  const neckMesh = markNamedPart(makeMesh('cello_neck', neckGeo, matWoodRib));
  neckMesh.position.set(0, L.bodyTopY + L.neckH * 0.5 - 0.01 * S, L.frontZ - 0.012 * S);
  celloGroup.add(neckMesh);
  neckGeo.dispose();

  const heelGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.005 * S], [0.032 * S, 0.035 * S],
    [0.036 * S, 0.072 * S], [0.026 * S, 0.090 * S], [0, 0.090 * S]
  ], 12, [0.85, 1.0, 1.25]);
  const heelMesh = markNamedPart(makeMesh('cello_neck_heel', heelGeo, matWoodRib));
  heelMesh.position.set(0, L.bodyTopY - 0.045 * S, -0.018 * S);
  celloGroup.add(heelMesh);
  heelGeo.dispose();

  const fbLen = L.nutY - L.fbBotY;
  const fbPts = [
    [-0.032 * S, 0],
    [0.032 * S, 0],
    [0.019 * S, fbLen],
    [-0.019 * S, fbLen]
  ];
  const fbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fbPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const fbMesh = markNamedPart(makeMesh('cello_fingerboard', fbGeo, matEbony));
  fbMesh.position.set(0, L.fbBotY, L.frontZ + 0.042 * S);
  fbMesh.rotation.x = -0.045;
  celloGroup.add(fbMesh);
  fbGeo.dispose();

  const nutMesh = makeMesh('cello_nut', makeRoundedBox(0.042 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6), matEbony);
  nutMesh.position.set(0, L.nutY + 0.003 * S, L.frontZ + 0.018 * S);
  celloGroup.add(nutMesh);

  const pegboxGeo = makeRecessedPanel(0.046 * S, L.pegboxH, 0.044 * S, 0.009 * S, 0.028 * S, 0.005 * S, { upAxis: '+z' });
  const pegboxMesh = markNamedPart(makeMesh('cello_pegbox', pegboxGeo, matWoodRib));
  pegboxMesh.position.set(0, L.nutY + L.pegboxH * 0.5 - 0.004 * S, L.frontZ - 0.012 * S);
  pegboxMesh.rotation.x = -0.14;
  celloGroup.add(pegboxMesh);
  pegboxGeo.dispose();

  const scrollPts = [];
  const scrollRadii = [];
  const scrollSteps = 18;
  for (let i = 0; i <= scrollSteps; i++) {
    const t = i / scrollSteps;
    const ang = -Math.PI * 0.45 + t * Math.PI * 2.15;
    const rSpiral = (0.036 - 0.024 * t) * S;
    scrollPts.push([
      0,
      L.pegboxTopY + 0.016 * S + Math.sin(ang) * rSpiral,
      L.frontZ - 0.026 * S + Math.cos(ang) * rSpiral
    ]);
    scrollRadii.push((0.020 - 0.008 * t) * S);
  }
  const scrollGeo = makeTaperedTube(scrollPts, scrollRadii, 20, 8, { profile: 'round' });
  const scrollMesh = markNamedPart(makeMesh('cello_scroll', scrollGeo, matWoodTop));
  celloGroup.add(scrollMesh);
  scrollGeo.dispose();

  const scrollEyeGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.048 * S, 12);
  const scrollEye = makeMesh('cello_scroll_eye', scrollEyeGeo, matWoodRib);
  scrollEye.rotation.z = Math.PI * 0.5;
  scrollEye.position.set(0, L.pegboxTopY + 0.022 * S, L.frontZ - 0.026 * S);
  celloGroup.add(scrollEye);
  scrollEyeGeo.dispose();

  const pegShaftGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.006 * S, 0.068 * S], [0.010 * S, 0.072 * S], [0, 0.072 * S]], 10);
  const pegHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, -0.016 * S], [0.012 * S, -0.016 * S], [0.016 * S, 0.004 * S], [0.008 * S, 0.018 * S], [-0.008 * S, 0.018 * S], [-0.016 * S, 0.004 * S]],
    0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const pegSpecs = [
    [-1, L.nutY + 0.032 * S],
    [1,  L.nutY + 0.056 * S],
    [-1, L.nutY + 0.082 * S],
    [1,  L.nutY + 0.106 * S]
  ];
  for (let i = 0; i < pegSpecs.length; i++) {
    const [sgn, py] = pegSpecs[i];
    const pegGrp = makeGroup(`cello_peg_${i + 1}`);
    pegGrp.position.set(0, py, L.frontZ - 0.014 * S - (py - L.nutY) * 0.14);
    const shaft = makeMesh(`cello_peg_shaft_${i + 1}`, pegShaftGeo, matEbony);
    shaft.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    shaft.position.set(-sgn * 0.018 * S, 0, 0);
    const head = makeMesh(`cello_peg_head_${i + 1}`, pegHeadGeo, matEbony);
    head.rotation.y = Math.PI * 0.5;
    head.rotation.x = (rand() - 0.5) * 0.35;
    head.position.set(sgn * 0.056 * S, 0, 0);
    const collar = makeMesh(`cello_peg_pip_${i + 1}`, new THREE.SphereGeometry(0.0045 * S, 8, 6), matBrass);
    collar.position.set(sgn * 0.062 * S, 0, 0);
    pegGrp.add(shaft, head, collar);
    celloGroup.add(pegGrp);
  }
  pegShaftGeo.dispose(); pegHeadGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const rStr = (0.0020 + (3 - i) * 0.00035) * S;
    const pTail = [(-1.5 + i) * 0.015 * S, L.tailTopY - 0.004 * S, L.frontZ + 0.044 * S];
    const pBridge = [(-1.5 + i) * 0.018 * S, L.bridgeY, L.bridgeTopZ - Math.abs(i - 1.5) * 0.003 * S];
    const pNut = [(-1.5 + i) * 0.009 * S, L.nutY + 0.003 * S, L.frontZ + 0.026 * S];
    const pPeg = [(-1.5 + i) * 0.007 * S, L.nutY + 0.032 * S + i * 0.024 * S, L.frontZ - 0.008 * S];
    makeStrutBetween(`cello_str_low_${i + 1}`, pTail, pBridge, rStr, matSteel, { parent: celloGroup, embed: 0.003 * S, radialSeg: 6, shadow: false });
    makeStrutBetween(`cello_str_mid_${i + 1}`, pBridge, pNut, rStr, matSteel, { parent: celloGroup, embed: 0.003 * S, radialSeg: 6, shadow: false });
    makeStrutBetween(`cello_str_top_${i + 1}`, pNut, pPeg, rStr, matSteel, { parent: celloGroup, embed: 0.003 * S, radialSeg: 6, shadow: false });
  }

  if (hasFineTuners || nightMode) {
    const tunerBody = markNamedPart(makeMesh('cello_clip_tuner', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.6)), matRubber));
    tunerBody.position.set(0.046 * S, L.pegboxTopY - 0.012 * S, L.frontZ - 0.016 * S);
    const tunerClamp = makeMesh('cello_tuner_clamp', makeRoundedBox(0.028 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.6), matEbony);
    tunerClamp.position.set(0.022 * S, L.pegboxTopY - 0.012 * S, L.frontZ - 0.020 * S);
    const tunerLed = makeMesh('cello_tuner_led_strip', makeRoundedBox(0.032 * S, 0.005 * S, 0.004 * S, 0.002 * S, 1, 2.4), matTunerLed, false);
    tunerLed.position.set(0.046 * S, L.pegboxTopY - 0.002 * S, L.frontZ - 0.006 * S);
    celloGroup.add(tunerBody, tunerClamp, tunerLed);

    const matTunerScreen = makeCanvasDecal('mat_tuner_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#384858';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#5CE1E6';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('A 440', w * 0.5, h * 0.54, w - 24);
    }, {
      width: 256, height: 128, roughness: 0.16, metalness: 0.05, transparent: false,
      dayEmissive: '#1D4D58', dayEmissiveIntensity: 0.25,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('cello_tuner_display', tunerBody, matTunerScreen, [0.036 * S, 0.018 * S], {
      face: '+z', offsetUV: [0, -0.003 * S], surfaceOffset: 0.002 * S, parent: celloGroup
    });
  }

  const endpinCollarGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, 0.012 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const endpinCollar = markNamedPart(makeMesh('cello_endpin_collar', endpinCollarGeo, matEbony));
  endpinCollar.position.set(0, L.bodyBotY - 0.018 * S, 0);
  const endpinRing = makeMesh('cello_endpin_ring', new THREE.TorusGeometry(0.019 * S, 0.0035 * S, 8, 16), matBrass);
  endpinRing.rotation.x = Math.PI * 0.5;
  endpinRing.position.set(0, L.bodyBotY - 0.010 * S, 0);
  const endpinThumb = makeMesh('cello_endpin_screw', makeRoundedBox(0.016 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matBrass);
  endpinThumb.position.set(0.022 * S, L.bodyBotY - 0.012 * S, 0);
  celloGroup.add(endpinCollar, endpinRing, endpinThumb);
  endpinCollarGeo.dispose();

  makeStrutBetween('cello_endpin_rod', [0, 0.018 * S, 0], [0, L.bodyBotY + 0.010 * S, 0], 0.0055 * S, matSteel, { parent: celloGroup, embed: 0.008 * S, radialSeg: 10 });

  const stopperGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.019 * S, 0.010 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const stopper = markNamedPart(makeMesh('cello_endpin_stopper', stopperGeo, matRubber));
  stopper.position.set(0, 0, 0);
  celloGroup.add(stopper);
  stopperGeo.dispose();

  if (hasBowAndStand) {
    const standGroup = makeGroup('cello_stage_stand');
    animGroup.add(standGroup);

    const cradleBack = toWorld(0, L.bodyBotY + 0.06 * S, L.backZ - 0.022 * S);
    const upperBack = toWorld(0, L.bodyTopY + 0.08 * S, L.backZ - 0.016 * S);
    const legTopY = upperBack[1] + 0.04 * S;
    const legTopZ = upperBack[2] - 0.018 * S;
    const legBotZ = cradleBack[2] + 0.05 * S;

    const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.022 * S], [0, 0.022 * S]], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const botPos = [sgn * L.standHalfW, 0.012 * S, legBotZ];
      const topPos = [sgn * 0.058 * S, legTopY, legTopZ];
      makeStrutBetween(`stand_leg_front_${tag}`, botPos, topPos, [0.017 * S, 0.014 * S], matStandWood, { parent: standGroup, embed: 0.012 * S, radialSeg: 10 });

      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
      foot.position.set(botPos[0], 0, botPos[2]);
      standGroup.add(foot);

      const armStart = [sgn * (L.standHalfW * 0.72), cradleBack[1] - 0.02 * S, cradleBack[2] + 0.01 * S];
      const armTip = [sgn * (L.standHalfW * 0.68), cradleBack[1] + 0.012 * S, cradleBack[2] + 0.165 * S];
      makeStrutBetween(`stand_cradle_arm_${tag}`, armStart, armTip, 0.013 * S, matStandWood, { parent: standGroup, embed: 0.012 * S, radialSeg: 10 });

      const pad = makeMesh(`stand_cradle_pad_${tag}`, makeRoundedBox(0.036 * S, 0.024 * S, 0.145 * S, 0.010 * S, 2, 2.3), matVelvet);
      pad.position.set(sgn * (L.standHalfW * 0.70), cradleBack[1] + 0.008 * S, cradleBack[2] + 0.092 * S);
      standGroup.add(pad);

      const armStop = makeMesh(`stand_cradle_stop_${tag}`, makeRoundedBox(0.034 * S, 0.044 * S, 0.022 * S, 0.009 * S, 2, 2.3), matVelvet);
      armStop.position.set(armTip[0], armTip[1] + 0.018 * S, armTip[2] + 0.005 * S);
      standGroup.add(armStop);
    }

    const rearFootPos = [0, 0.012 * S, L.standRearZ];
    const rearTopPos = [0, legTopY - 0.04 * S, legTopZ - 0.015 * S];
    makeStrutBetween('stand_leg_rear', rearFootPos, rearTopPos, [0.018 * S, 0.015 * S], matStandWood, { parent: standGroup, embed: 0.012 * S, radialSeg: 10 });
    const rearFoot = makeMesh('stand_foot_rear', footGeo, matRubber);
    rearFoot.position.set(rearFootPos[0], 0, rearFootPos[2]);
    standGroup.add(rearFoot);
    footGeo.dispose();

    const lowerBarY = 0.18 * S;
    const lowerBarZ = legBotZ - (lowerBarY / legTopY) * (legBotZ - legTopZ);
    const lowerBarHalfW = L.standHalfW * (1 - (lowerBarY / legTopY) * 0.72);
    const crossBar = markNamedPart(makeMesh('stand_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(lowerBarHalfW * 2.04, 0.046 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matStandWood));
    crossBar.position.set(0, lowerBarY, lowerBarZ);
    standGroup.add(crossBar);

    const rearTieStart = [0, lowerBarY, lowerBarZ];
    const rearTieEnd = [0, lowerBarY, L.standRearZ + (lowerBarY / legTopY) * (legTopZ - L.standRearZ)];
    makeStrutBetween('stand_rear_brace', rearTieStart, rearTieEnd, 0.012 * S, matBrass, { parent: standGroup, embed: 0.012 * S, radialSeg: 8 });

    const matPlaque = makeCanvasDecal('mat_stand_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3C2812';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2CF78';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CONCERT HALL', w * 0.5, h * 0.52, w - 30);
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('stand_nameplate', crossBar, matPlaque, [0.16 * S, 0.032 * S], {
      face: '+z', surfaceOffset: 0.003 * S, parent: standGroup
    });

    const yokeBridge = markNamedPart(makeMesh('stand_neck_yoke', makeRoundedBox(0.14 * S, 0.056 * S, 0.036 * S, 0.010 * S, 2, 2.4), matStandWood));
    yokeBridge.position.set(0, legTopY - 0.015 * S, legTopZ);
    const yokePad = makeMesh('stand_yoke_pad', makeRoundedBox(0.088 * S, 0.044 * S, 0.028 * S, 0.010 * S, 2, 2.3), matVelvet);
    yokePad.position.set(0, legTopY - 0.015 * S, legTopZ + 0.020 * S);
    standGroup.add(yokeBridge, yokePad);

    const bowHook = makeMesh('stand_bow_hook', makeRoundedBox(0.058 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    bowHook.position.set(0.095 * S, legTopY - 0.020 * S, legTopZ);
    standGroup.add(bowHook);

    const bowGroup = makeGroup('cello_bow');
    const bowX = L.standHalfW + 0.075 * S;
    bowGroup.position.set(bowX, 0.012 * S, legBotZ - 0.01 * S);
    bowGroup.rotation.z = 0.19;
    standGroup.add(bowGroup);

    const bowLen = 0.72 * S;
    const stickPts = [
      [0, 0, 0],
      [-0.008 * S, bowLen * 0.32, 0],
      [-0.012 * S, bowLen * 0.65, 0],
      [-0.003 * S, bowLen, 0]
    ];
    const stickGeo = makeTaperedTube(stickPts, [0.0055 * S, 0.0050 * S, 0.0042 * S, 0.0032 * S], 14, 8, { profile: 'round' });
    const stickMesh = markNamedPart(makeMesh('cello_bow_stick', stickGeo, matWoodRib));
    bowGroup.add(stickMesh);
    stickGeo.dispose();

    const bowScrewGeo = makeLatheProfile([[0, -0.022 * S], [0.0055 * S, -0.022 * S], [0.0065 * S, 0.004 * S], [0, 0.004 * S]], 10);
    const bowScrew = makeMesh('cello_bow_screw', bowScrewGeo, matBrass);
    bowGroup.add(bowScrew);
    bowScrewGeo.dispose();

    const bowFrog = markNamedPart(makeMesh('cello_bow_frog', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.058 * S, 0.016 * S, 0.004 * S, 2, 2.5)), matEbony));
    bowFrog.position.set(0.014 * S, 0.055 * S, 0);
    const bowWinding = makeMesh('cello_bow_winding', makeRoundedBox(0.014 * S, 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.5), matBrass);
    bowWinding.position.set(-0.003 * S, 0.125 * S, 0);
    const bowTip = makeMesh('cello_bow_tip', makeRoundedBox(0.024 * S, 0.020 * S, 0.011 * S, 0.003 * S, 1, 2.5), matWoodRib);
    bowTip.position.set(0.008 * S, bowLen - 0.006 * S, 0);
    bowGroup.add(bowFrog, bowWinding, bowTip);

    makeStrutBetween('cello_bow_hair', [0.020 * S, 0.060 * S, 0], [0.016 * S, bowLen - 0.010 * S, 0], 0.0040 * S, matHorsehair, { parent: bowGroup, embed: 0.004 * S, radialSeg: 6, shadow: false });
  }

  const bowRestWorld = toWorld(L.bodyW * 0.58, L.bodyCenterY + 0.10 * S, 0);
  addSocket('bow_rest', animGroup, bowRestWorld, [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  const pickupWorld = toWorld(-L.bodyW * 0.44, L.bodyCenterY - 0.18 * S, L.frontZ + 0.01 * S);
  addSocket('pickup_mount', animGroup, pickupWorld, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(celloGroup, {
    name: 'col_cello_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasBowAndStand) {
    addAutoCollider(animGroup, {
      name: 'col_cello_stand_footprint',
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