// Asset: fox_carving | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan hand-carved wooden fox figurine on beveled display plinth with sweeping bushy tail and optional spirit charm.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom | Facing: +Z

export const meta = {
  id: 'fox_carving',
  name: 'Fox Carving',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'decorative_collectible', 'customizable_colorway'],
  sceneTags: ['woodcarving', 'fox', 'figurine', 'artisan', 'craft', 'statue', 'cozy', 'shrine'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Crown of the carved fox for floating spirit wisps, hats, or status icons',
    slot_1: 'Front-left plinth deck for placing a tiny incense cone, coin, or offering prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_artisan',
      options: ['cedar_artisan', 'ebony_gilded', 'jade_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tailFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCollarCharm: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Artisan Fox',
      values: { colorway: 'cedar_artisan', accentColor: '', tailFullness: 1.0, hasPlinth: true, hasCollarCharm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Whittled Fox',
      values: { colorway: 'cedar_artisan', accentColor: '', tailFullness: 0.8, hasPlinth: false, hasCollarCharm: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ebony Heirloom',
      values: { colorway: 'ebony_gilded', accentColor: '', tailFullness: 1.3, hasPlinth: true, hasCollarCharm: true, nightMode: false, scale: 1.4 }
    },
    night_or_state: {
      label: 'Glowing Jade Kitsune',
      values: { colorway: 'jade_shrine', accentColor: '#00E5FF', tailFullness: 1.15, hasPlinth: true, hasCollarCharm: true, nightMode: true, scale: 1.1 }
    },
    alt_silhouette: {
      label: 'Freestanding Bell Fox',
      values: { colorway: 'ebony_gilded', accentColor: '#FF9E2C', tailFullness: 1.25, hasPlinth: false, hasCollarCharm: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'whittling_knife_set',
    'carved_owl_totem',
    'artisan_wood_workbench',
    'cedar_display_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, evalCreatureHeadPoint,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_artisan', 'ebony_gilded', 'jade_shrine'], 'cedar_artisan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tailFullness = clamp(options.tailFullness, 0.75, 1.35, 1.0);
  const hasPlinth = options.hasPlinth !== undefined ? Boolean(options.hasPlinth) : true;
  const hasCollarCharm = options.hasCollarCharm !== undefined ? Boolean(options.hasCollarCharm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, tailFullness, hasPlinth, hasCollarCharm, nightMode, scale: scaleVal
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
    cedar_artisan: {
      primary: '#B86636',
      light: '#E8CFA8',
      dark: '#5C371E',
      plinth: '#6E4C32',
      cord: '#C93B4B',
      brass: '#D4A24C',
      eye: '#2A1D18',
      glow: '#FF9E2C'
    },
    ebony_gilded: {
      primary: '#4A3A33',
      light: '#C8A986',
      dark: '#261E1B',
      plinth: '#383C44',
      cord: '#2F6FD6',
      brass: '#E6B84C',
      eye: '#1D222B',
      glow: '#FFAE34'
    },
    jade_shrine: {
      primary: '#4F9C7A',
      light: '#D9EFE2',
      dark: '#295746',
      plinth: '#5B6470',
      cord: '#C93B4B',
      brass: '#D4A24C',
      eye: '#18382F',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_artisan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthLowerH = 0.044 * S;
  const plinthUpperH = 0.028 * S;
  const plinthW = 0.34 * S;
  const plinthD = 0.36 * S;
  const baseY = hasPlinth ? (plinthLowerH + plinthUpperH - 0.004 * S) : 0;
  const torsoH = 0.242 * S;
  const headCenterY = baseY + 0.258 * S;
  const headCenterZ = 0.032 * S;
  const rEye = 0.0135 * S;
  const rBell = 0.021 * S;
  const rPin = 0.0085 * S;
  const topY = headCenterY + 0.135 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    tailFullness,
    hasPlinth,
    hasCollarCharm,
    plinthLowerH,
    plinthUpperH,
    plinthW,
    plinthD,
    baseY,
    torsoH,
    headCenterY,
    headCenterZ,
    rEye,
    rBell,
    rPin,
    topY,
    smooth
  });

  const matPrimary = makeMat('mat_fox_wood', 'wood_natural', {
    color: pal.primary,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matLight = makeMat('mat_fox_light', 'wood_natural', {
    color: pal.light,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matDark = makeMat('mat_fox_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.64,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matPlinth = makeMat('mat_fox_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matCord = makeMat('mat_fox_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_fox_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matEye = makeMat('mat_fox_eye', 'emissive_core', {
    color: pal.eye,
    roughness: 0.10,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_fox_rune', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_artisan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fox_wood) matByName.mat_fox_wood.color.set(p.primary);
    if (matByName.mat_fox_light) matByName.mat_fox_light.color.set(p.light);
    if (matByName.mat_fox_dark) matByName.mat_fox_dark.color.set(p.dark);
    if (matByName.mat_fox_plinth) matByName.mat_fox_plinth.color.set(p.plinth);
    if (matByName.mat_fox_cord) matByName.mat_fox_cord.color.set(p.cord);
    if (matByName.mat_fox_brass) matByName.mat_fox_brass.color.set(p.brass);
    if (matByName.mat_fox_eye) {
      matByName.mat_fox_eye.color.set(p.eye);
      setDayEmissive(matByName.mat_fox_eye, gHex, 0.06);
      setNightEmissive(matByName.mat_fox_eye, gHex, 1.25);
    }
    if (matByName.mat_fox_rune) {
      matByName.mat_fox_rune.color.set(gHex);
      setDayEmissive(matByName.mat_fox_rune, gHex, 0.18);
      setNightEmissive(matByName.mat_fox_rune, gHex, 1.45);
    }
  });

  if (L.hasPlinth) {
    const plinthLowerGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.014 * S, 2, L.smooth, 0.94)
    );
    const plinthLowerMesh = markNamedPart(makeMesh('carving_plinth_base', plinthLowerGeo, matPlinth));
    plinthLowerMesh.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLowerMesh);
    plinthLowerGeo.dispose();

    const plinthUpperGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.plinthW - 0.036 * S, L.plinthUpperH, L.plinthD - 0.036 * S, 0.010 * S, 2, L.smooth, 0.96)
    );
    const plinthUpperMesh = markNamedPart(makeMesh('carving_plinth_deck', plinthUpperGeo, matDark));
    plinthUpperMesh.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthUpperMesh);
    plinthUpperGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pin = makeMesh(`plinth_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
        pin.position.set(
          sx * (L.plinthW * 0.5 - 0.036 * S),
          L.baseY + 0.001 * S,
          sz * (L.plinthD * 0.5 - 0.036 * S)
        );
        pin.scale.set(1, 0.55, 1);
        animGroup.add(pin);
      }
    }
    pinGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_fox_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2818';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2D59B';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('VULPES', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.35 });

    mountSurfaceDecal('plinth_front_plaque', plinthLowerMesh, matPlaque, [0.135 * S, 0.028 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4));
    const runeBar = makeMesh('plinth_rune_inlay', runeBarGeo, matRune, false);
    runeBar.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.004 * S, (L.plinthD - 0.036 * S) * 0.5 + 0.002 * S);
    animGroup.add(runeBar);
    runeBarGeo.dispose();
  }

  const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, L.baseY - 0.006 * S, -0.020 * S],
      [0, L.baseY + 0.062 * S, -0.018 * S],
      [0, L.baseY + 0.142 * S, 0.004 * S],
      [0, L.baseY + 0.205 * S, 0.022 * S],
      [0, L.baseY + L.torsoH, 0.028 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.090 * S, scaleY: 0.096 * S },
      { t: 0.28, profile: 'circle', scaleX: 0.094 * S, scaleY: 0.102 * S },
      { t: 0.62, profile: 'circle', scaleX: 0.070 * S, scaleY: 0.078 * S },
      { t: 0.86, profile: 'circle', scaleX: 0.054 * S, scaleY: 0.060 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.046 * S }
    ],
    { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  ));
  const torsoMesh = markNamedPart(makeMesh('fox_torso', torsoGeo, matPrimary));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const haunchGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.060 * S, {
    wSeg: 12, hSeg: 9, amp: 0.04, freq: 2.2, scaleX: 0.78, scaleY: 1.04, scaleZ: 1.18, seed: 11
  }));
  const hindPawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.066 * S, 0.014 * S, 2, 2.3));
  const forePawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.054 * S, 0.012 * S, 2, 2.3));
  const pawTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.3));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`fox_haunch_${tag}`, haunchGeo, matPrimary);
    haunch.position.set(sx * 0.064 * S, L.baseY + 0.058 * S, -0.026 * S);
    haunch.rotation.set(0.08, sx * 0.14, -sx * 0.10);
    animGroup.add(haunch);

    const hindPaw = makeMesh(`fox_hind_paw_${tag}`, hindPawGeo, matDark);
    hindPaw.position.set(sx * 0.076 * S, L.baseY + 0.016 * S, 0.022 * S);
    hindPaw.rotation.y = sx * 0.24;
    animGroup.add(hindPaw);

    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [sx * 0.046 * S, L.baseY + 0.178 * S, 0.034 * S],
        [sx * 0.042 * S, L.baseY + 0.098 * S, 0.058 * S],
        [sx * 0.038 * S, L.baseY + 0.018 * S, 0.074 * S]
      ],
      [0.027 * S, 0.022 * S, 0.019 * S],
      10,
      10,
      { capEnds: true }
    ));
    const foreLeg = markNamedPart(makeMesh(`fox_foreleg_${tag}`, legGeo, matPrimary));
    animGroup.add(foreLeg);
    legGeo.dispose();

    const forePaw = makeMesh(`fox_forepaw_${tag}`, forePawGeo, matDark);
    forePaw.position.set(sx * 0.038 * S, L.baseY + 0.014 * S, 0.086 * S);
    forePaw.rotation.y = sx * 0.08;
    animGroup.add(forePaw);

    const pawTip = makeMesh(`fox_paw_tip_${tag}`, pawTipGeo, matLight);
    pawTip.position.set(sx * 0.038 * S, L.baseY + 0.012 * S, 0.106 * S);
    animGroup.add(pawTip);
  }
  haunchGeo.dispose(); hindPawGeo.dispose(); forePawGeo.dispose(); pawTipGeo.dispose();

  const chestRuffGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.092 * S, 0.118 * S, 0.044 * S, 0.020 * S, 2, 2.3, 0.72)
  );
  const chestRuff = markNamedPart(makeMesh('fox_chest_ruff', chestRuffGeo, matLight));
  chestRuff.position.set(0, L.baseY + 0.152 * S, 0.062 * S);
  chestRuff.rotation.x = -0.18;
  animGroup.add(chestRuff);
  chestRuffGeo.dispose();

  const tuftPts = [
    [0, 0.032 * S],
    [0.024 * S, 0.006 * S],
    [0, -0.040 * S],
    [-0.024 * S, 0.006 * S]
  ];
  const tuftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tuftPts, 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  for (const [ti, tx, ty, tz, trz] of [
    [1, 0, L.baseY + 0.118 * S, 0.082 * S, 0],
    [2, 0.028 * S, L.baseY + 0.136 * S, 0.074 * S, -0.24],
    [3, -0.028 * S, L.baseY + 0.136 * S, 0.074 * S, 0.24]
  ]) {
    const tuft = makeMesh(`fox_chest_tuft_${ti}`, tuftGeo, matLight);
    tuft.position.set(tx, ty, tz);
    tuft.rotation.set(-0.20, 0, trz);
    animGroup.add(tuft);
  }
  tuftGeo.dispose();

  const spineRidgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [0, L.baseY + 0.195 * S, -0.036 * S],
      [0, L.baseY + 0.125 * S, -0.076 * S],
      [0, L.baseY + 0.062 * S, -0.094 * S]
    ],
    [0.014 * S, 0.018 * S, 0.013 * S],
    8,
    8,
    { capEnds: true }
  ));
  const spineRidge = makeMesh('fox_back_spine_ridge', spineRidgeGeo, matDark);
  animGroup.add(spineRidge);
  spineRidgeGeo.dispose();

  const backMedallionGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const backMedallion = makeMesh('fox_back_inlay', backMedallionGeo, matBrass);
  backMedallion.position.set(0, L.baseY + 0.128 * S, -0.082 * S);
  backMedallion.scale.set(0.75, 1.25, 0.35);
  animGroup.add(backMedallion);
  backMedallionGeo.dispose();

  const headGroup = markNamedPart(makeGroup('fox_head_group'));
  headGroup.position.set(0, L.headCenterY, L.headCenterZ);
  headGroup.rotation.set(0.04, -0.065, 0.055);
  animGroup.add(headGroup);

  const headSpec = {
    stylizedPet: true,
    headProfile: 'canine_fox',
    headLen: 0.156 * S,
    craniumW: 0.132 * S,
    craniumH: 0.116 * S,
    snoutW: 0.056 * S,
    snoutH: 0.046 * S,
    snoutDrop: 0.012 * S,
    browRidge: 0.010 * S,
    cheekboneFlare: 0.015 * S,
    tubularSeg: 14,
    radialSeg: 14
  };
  const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
  const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matPrimary));
  headGroup.add(headMesh);
  headGeo.dispose();

  const earOuterPts = [
    [-0.032 * S, -0.014 * S],
    [0.032 * S, -0.014 * S],
    [0.018 * S, 0.052 * S],
    [0, 0.096 * S],
    [-0.018 * S, 0.052 * S]
  ];
  const earInnerPts = [
    [-0.019 * S, 0.002 * S],
    [0.019 * S, 0.002 * S],
    [0.010 * S, 0.044 * S],
    [0, 0.072 * S],
    [-0.010 * S, 0.044 * S]
  ];
  const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earOuterPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const earInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earInnerPts, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const cheekRuffPts = [
    [0, 0.022 * S],
    [0.042 * S, 0.008 * S],
    [0.028 * S, -0.012 * S],
    [0.044 * S, -0.024 * S],
    [-0.010 * S, -0.020 * S]
  ];
  const cheekRuffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekRuffPts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
  const eyeBezelGeo = new THREE.TorusGeometry(L.rEye * 1.05, 0.0032 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earAnchor = evalCreatureHeadPoint(headSpec, 0.28, sx * 48, -0.014 * S);
    const earGroup = makeGroup(`fox_ear_grp_${tag}`);
    earGroup.position.set(earAnchor[0], earAnchor[1], earAnchor[2]);
    earGroup.rotation.set(0.14, sx * 0.22, -sx * 0.24);
    headGroup.add(earGroup);

    const earOuter = markNamedPart(makeMesh(`fox_ear_${tag}`, earOuterGeo, matPrimary));
    earGroup.add(earOuter);

    const earInner = makeMesh(`fox_ear_inner_${tag}`, earInnerGeo, matDark);
    earInner.position.set(0, 0.004 * S, 0.010 * S);
    earGroup.add(earInner);

    const cheekAnchor = evalCreatureHeadPoint(headSpec, 0.42, sx * 88, -0.012 * S);
    const cheek = makeMesh(`fox_cheek_ruff_${tag}`, cheekRuffGeo, matLight);
    cheek.position.set(cheekAnchor[0], cheekAnchor[1] - 0.008 * S, cheekAnchor[2]);
    cheek.rotation.set(0.08, sx > 0 ? -0.35 : Math.PI + 0.35, 0);
    headGroup.add(cheek);

    const eyeAnchor = evalCreatureHeadPoint(headSpec, 0.56, sx * 38, -0.002 * S);
    const eye = markNamedPart(makeMesh(`fox_eye_${tag}`, eyeGeo, matEye, false));
    eye.position.set(eyeAnchor[0], eyeAnchor[1], eyeAnchor[2]);
    eye.scale.set(1.0, 1.08, 0.65);
    eye.rotation.y = sx * 0.42;
    headGroup.add(eye);

    const bezel = makeMesh(`fox_eye_bezel_${tag}`, eyeBezelGeo, matBrass, false);
    bezel.position.set(eyeAnchor[0], eyeAnchor[1], eyeAnchor[2]);
    bezel.rotation.y = sx * 0.42;
    headGroup.add(bezel);
  }
  earOuterGeo.dispose(); earInnerGeo.dispose(); cheekRuffGeo.dispose(); eyeGeo.dispose(); eyeBezelGeo.dispose();

  const noseAnchor = evalCreatureHeadPoint(headSpec, 0.96, 0, 0.002 * S);
  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.020 * S, 0.007 * S, 2, 2.2));
  const noseMesh = markNamedPart(makeMesh('fox_nose', noseGeo, matDark));
  noseMesh.position.set(noseAnchor[0], noseAnchor[1], noseAnchor[2]);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const browAnchor = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.001 * S);
  const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const browGem = makeMesh('fox_forehead_rune', browGemGeo, matRune, false);
  browGem.position.set(browAnchor[0], browAnchor[1], browAnchor[2]);
  browGem.scale.set(0.7, 1.35, 0.45);
  headGroup.add(browGem);
  browGemGeo.dispose();

  const tf = L.tailFullness;
  const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [0, L.baseY + 0.048 * S, -0.062 * S],
      [-0.046 * S, L.baseY + 0.056 * S, -0.132 * S],
      [-0.122 * S, L.baseY + 0.062 * S, -0.072 * S],
      [-0.132 * S, L.baseY + 0.056 * S, 0.014 * S],
      [-0.114 * S, L.baseY + 0.050 * S, 0.064 * S]
    ],
    [0.032 * S, 0.054 * tf * S, 0.068 * tf * S, 0.058 * tf * S, 0.042 * tf * S],
    18,
    12,
    { capEnds: true }
  ));
  const tailMain = markNamedPart(makeMesh('fox_tail_main', tailGeo, matPrimary));
  animGroup.add(tailMain);
  tailGeo.dispose();

  const tailTipGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [-0.120 * S, L.baseY + 0.052 * S, 0.042 * S],
      [-0.104 * S, L.baseY + 0.048 * S, 0.086 * S],
      [-0.078 * S, L.baseY + 0.044 * S, 0.118 * S]
    ],
    [0.046 * tf * S, 0.032 * tf * S, 0.008 * S],
    10,
    10,
    { capEnds: true }
  ));
  const tailTip = markNamedPart(makeMesh('fox_tail_tip', tailTipGeo, matLight));
  animGroup.add(tailTip);
  tailTipGeo.dispose();

  const curlGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [-0.052 * S, L.baseY + 0.088 * S, -0.120 * S],
      [-0.112 * S, L.baseY + 0.102 * S, -0.068 * S],
      [-0.124 * S, L.baseY + 0.092 * S, 0.002 * S]
    ],
    [0.012 * S, 0.018 * tf * S, 0.010 * S],
    10,
    8,
    { capEnds: true }
  ));
  const tailCurl = makeMesh('fox_tail_fur_ridge', curlGeo, matDark);
  tailCurl.rotation.z = (rand() - 0.5) * 0.04;
  animGroup.add(tailCurl);
  curlGeo.dispose();

  if (L.hasCollarCharm) {
    const collarGeo = new THREE.TorusGeometry(0.054 * S, 0.0105 * S, 8, 20);
    const collar = markNamedPart(makeMesh('fox_collar_cord', collarGeo, matCord));
    collar.position.set(0, L.baseY + 0.214 * S, 0.025 * S);
    collar.rotation.x = Math.PI * 0.5 + 0.18;
    animGroup.add(collar);
    collarGeo.dispose();

    const knotGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const knot = makeMesh('fox_collar_knot', knotGeo, matCord);
    knot.position.set(0.022 * S, L.baseY + 0.204 * S, -0.026 * S);
    animGroup.add(knot);
    knotGeo.dispose();

    const bowLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.006 * S, 8, 12);
    for (const [bi, bx, by, rz] of [[1, 0.040 * S, L.baseY + 0.208 * S, 0.35], [2, 0.008 * S, L.baseY + 0.214 * S, -0.45]]) {
      const bow = makeMesh(`fox_collar_bow_${bi}`, bowLoopGeo, matCord);
      bow.position.set(bx, by, -0.032 * S);
      bow.rotation.set(0.2, 0.25, rz);
      animGroup.add(bow);
    }
    bowLoopGeo.dispose();

    const ribbonGeo = makeTaperedTube(
      [
        [0.022 * S, L.baseY + 0.200 * S, -0.030 * S],
        [0.034 * S, L.baseY + 0.162 * S, -0.064 * S],
        [0.046 * S, L.baseY + 0.124 * S, -0.080 * S]
      ],
      [0.009 * S, 0.011 * S, 0.006 * S],
      8,
      6,
      { profile: 'ribbon', aspect: 0.45, capEnds: true }
    );
    const ribbon = makeMesh('fox_collar_ribbon', ribbonGeo, matCord);
    animGroup.add(ribbon);
    ribbonGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.rBell],
      [L.rBell * 0.72, -L.rBell * 0.82],
      [L.rBell, -L.rBell * 0.15],
      [L.rBell * 0.94, L.rBell * 0.45],
      [L.rBell * 0.45, L.rBell * 0.90],
      [0, L.rBell]
    ], 14));
    const bell = markNamedPart(makeMesh('fox_spirit_bell', bellGeo, matBrass));
    bell.position.set(0, L.baseY + 0.184 * S, 0.086 * S);
    animGroup.add(bell);
    bellGeo.dispose();

    const bellRingGeo = new THREE.TorusGeometry(0.0085 * S, 0.0028 * S, 6, 12);
    const bellRing = makeMesh('fox_bell_ring', bellRingGeo, matBrass);
    bellRing.position.set(0, L.baseY + 0.205 * S, 0.082 * S);
    animGroup.add(bellRing);
    bellRingGeo.dispose();

    const bellCoreGeo = new THREE.SphereGeometry(L.rBell * 0.42, 8, 8);
    const bellCore = makeMesh('fox_bell_core', bellCoreGeo, matRune, false);
    bellCore.position.set(0, L.baseY + 0.180 * S, 0.086 * S + L.rBell * 0.72);
    animGroup.add(bellCore);
    bellCoreGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topY, L.headCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0.105 * S, L.baseY, 0.115 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fox_carving',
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