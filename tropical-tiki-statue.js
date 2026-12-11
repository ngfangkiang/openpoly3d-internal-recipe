// Asset: tropical_tiki_statue | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Tropical Tiki Totem Diorama (Carved Koa / Volcanic Basalt / Coral Jade)
export const meta = {
  id: 'tropical_tiki_statue',
  name: 'Tropical Tiki Statue',
  pack: 'tropical_island',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_totem', 'night_glow', 'customizable_colorway'],
  sceneTags: ['tiki', 'statue', 'totem', 'tropical', 'island', 'carved', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering step at the base of the tiki statue for bowls, relics, or gifts',
    roof_mount: 'Top crown of the tiki statue for ceremonial flames, birds, or status VFX',
    wall_mount: 'Side mount on the left totem flank for hanging island lanterns or garlands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carved_koa',
      options: ['carved_koa', 'volcanic_basalt', 'coral_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.75,
      max: 2.95,
      step: 0.15
    },
    hasCrownAndTorches: {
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
      label: 'Carved Koa Guardian',
      values: { colorway: 'carved_koa', accentColor: '', statueHeight: 2.35, hasCrownAndTorches: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Basalt Idol',
      values: { colorway: 'volcanic_basalt', accentColor: '', statueHeight: 1.75, hasCrownAndTorches: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Coral Jade Totem',
      values: { colorway: 'coral_jade', accentColor: '', statueHeight: 2.95, hasCrownAndTorches: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Torchlit Ember Tiki',
      values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', statueHeight: 2.50, hasCrownAndTorches: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Spirit Pillar',
      values: { colorway: 'carved_koa', accentColor: '#00E5FF', statueHeight: 2.20, hasCrownAndTorches: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tropical_palm_cluster',
    'tiki_bamboo_torch',
    'island_sand_hut',
    'coral_reef_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
    makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carved_koa', 'volcanic_basalt', 'coral_jade'], 'carved_koa');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 1.75, 2.95, 2.35);
  const hasCrownAndTorches = options.hasCrownAndTorches !== undefined ? Boolean(options.hasCrownAndTorches) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, statueHeight, hasCrownAndTorches, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    carved_koa: {
      body: '#8E5830',
      bodyDark: '#5C371C',
      stone: '#6B727D',
      sand: '#DFC086',
      trim: '#C89B58',
      accent: '#D4423C',
      accentAlt: '#2E9B7B',
      ivory: '#F5EAD4',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    volcanic_basalt: {
      body: '#4A4E57',
      bodyDark: '#30343C',
      stone: '#5B606B',
      sand: '#C9AF82',
      trim: '#9A7B52',
      accent: '#E05A2B',
      accentAlt: '#3D8A6B',
      ivory: '#EAE0CE',
      brass: '#C99546',
      glow: '#FF7B24'
    },
    coral_jade: {
      body: '#3C7E6A',
      bodyDark: '#265446',
      stone: '#7B828A',
      sand: '#E8CFA0',
      trim: '#D9A760',
      accent: '#E85D75',
      accentAlt: '#F2B83B',
      ivory: '#FFF4E0',
      brass: '#E2B454',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carved_koa;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.16 * S;
  const tierH = 0.12 * S;
  const bodyBaseY = plinthH + tierH - 0.02 * S;
  const bodyH = (statueHeight - 0.56) * S;
  const rPlinth = 0.80 * S;
  const rTier = 0.58 * S;
  const rBodyBase = 0.42 * S;
  const rBodyWaist = 0.34 * S;
  const rBodyHead = 0.43 * S;
  const bodyZScale = 0.92;
  const headCenterY = bodyBaseY + bodyH * 0.68;
  const browY = bodyBaseY + bodyH * 0.81;
  const eyeY = bodyBaseY + bodyH * 0.72;
  const mouthY = bodyBaseY + bodyH * 0.49;
  const beltY = bodyBaseY + bodyH * 0.25;
  const crownBaseY = bodyBaseY + bodyH - 0.02 * S;

  const L = strictLayout({
    S,
    plinthH,
    tierH,
    bodyBaseY,
    bodyH,
    rPlinth,
    rTier,
    rBodyBase,
    rBodyWaist,
    rBodyHead,
    bodyZScale,
    headCenterY,
    browY,
    eyeY,
    mouthY,
    beltY,
    crownBaseY,
    hasCrownAndTorches
  });

  const matBody = makeMat('mat_tiki_body', 'wood_natural', {
    color: pal.body,
    roughness: 0.76,
    metalness: 0.02,
    microKind: colorway === 'carved_koa' ? 'bark' : 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBodyDark = makeMat('mat_tiki_body_dark', 'wood_natural', {
    color: pal.bodyDark,
    roughness: 0.82,
    metalness: 0.02
  });
  const matStone = makeMat('mat_tiki_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02
  });
  const matSand = makeMat('mat_tiki_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.88,
    metalness: 0.01
  });
  const matTrim = makeMat('mat_tiki_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.04,
    microKind: 'woven_basket'
  });
  const matAccent = makeMat('mat_tiki_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.46,
    metalness: 0.04
  });
  const matAccentAlt = makeMat('mat_tiki_accent_alt', 'cloth_accent', {
    color: pal.accentAlt,
    roughness: 0.48,
    metalness: 0.04
  });
  const matIvory = makeMat('mat_tiki_ivory', 'organic_skin', {
    color: pal.ivory,
    roughness: 0.40,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matBrass = makeMat('mat_tiki_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const fernTex = makeFoliageAlphaTexture('fern_frond', {
    size: 128,
    seed: 19,
    baseColor: '#2E7D47',
    tipColor: '#69BF54'
  });
  const matFoliage = makeMat('mat_tiki_foliage', 'primary_surface', {
    color: '#FFFFFF',
    map: fernTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.64,
    metalness: 0.02,
    aoBottom: 0.48
  });
  const matGlow = makeMat('mat_tiki_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carved_koa;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tiki_body) matByName.mat_tiki_body.color.set(p.body);
    if (matByName.mat_tiki_body_dark) matByName.mat_tiki_body_dark.color.set(p.bodyDark);
    if (matByName.mat_tiki_stone) matByName.mat_tiki_stone.color.set(p.stone);
    if (matByName.mat_tiki_sand) matByName.mat_tiki_sand.color.set(p.sand);
    if (matByName.mat_tiki_trim) matByName.mat_tiki_trim.color.set(p.trim);
    if (matByName.mat_tiki_accent) matByName.mat_tiki_accent.color.set(p.accent);
    if (matByName.mat_tiki_accent_alt) matByName.mat_tiki_accent_alt.color.set(p.accentAlt);
    if (matByName.mat_tiki_ivory) matByName.mat_tiki_ivory.color.set(p.ivory);
    if (matByName.mat_tiki_brass) matByName.mat_tiki_brass.color.set(p.brass);
    if (matByName.mat_tiki_glow) {
      matByName.mat_tiki_glow.color.set(g);
      setDayEmissive(matByName.mat_tiki_glow, g, 0.20);
      setNightEmissive(matByName.mat_tiki_glow, g, 1.45);
    }
  });

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.98, 0],
    [L.rPlinth, L.plinthH * 0.35],
    [L.rPlinth * 0.95, L.plinthH * 0.85],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 18);
  const plinthMesh = markNamedPart(makeMesh('tiki_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sandCapGeo = makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rPlinth * 0.84, L.plinthH - 0.01 * S],
    [L.rPlinth * 0.82, L.plinthH + 0.025 * S],
    [L.rPlinth * 0.72, L.plinthH + 0.035 * S],
    [0, L.plinthH + 0.035 * S]
  ], 16);
  const sandCap = makeMesh('tiki_plinth_sand', sandCapGeo, matSand);
  animGroup.add(sandCap);
  sandCapGeo.dispose();

  const tierGeo = makeLatheProfile([
    [0, L.plinthH],
    [L.rTier, L.plinthH],
    [L.rTier * 0.96, L.plinthH + L.tierH * 0.78],
    [L.rTier * 0.88, L.plinthH + L.tierH],
    [0, L.plinthH + L.tierH]
  ], 12);
  const tierMesh = markNamedPart(makeMesh('tiki_plinth_tier', tierGeo, matStone));
  animGroup.add(tierMesh);
  tierGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.10 * S, 0.30 * S, 0.026 * S, 2, 2.4));
  const frontStep = markNamedPart(makeMesh('tiki_front_step', stepGeo, matStone));
  frontStep.position.set(0, L.plinthH + 0.05 * S, 0.50 * S);
  animGroup.add(frontStep);
  stepGeo.dispose();

  const bodyProfile = [
    [0, 0],
    [L.rBodyBase * 1.04, 0],
    [L.rBodyBase, L.bodyH * 0.08],
    [L.rBodyWaist * 1.02, L.bodyH * 0.24],
    [L.rBodyWaist * 0.96, L.bodyH * 0.30],
    [L.rBodyHead * 0.94, L.bodyH * 0.44],
    [L.rBodyHead * 1.03, L.bodyH * 0.66],
    [L.rBodyHead * 1.00, L.bodyH * 0.86],
    [L.rBodyHead * 0.88, L.bodyH * 0.96],
    [L.rBodyHead * 0.74, L.bodyH],
    [0, L.bodyH]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 22, [1.0, 1.0, L.bodyZScale]);
  const bodyMesh = markNamedPart(makeMesh('tiki_totem_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rBodyBase * 1.09, 0],
    [L.rBodyBase * 1.11, 0.06 * S],
    [L.rBodyBase * 1.04, 0.11 * S],
    [0, 0.11 * S]
  ], 18, [1.0, 1.0, L.bodyZScale]);
  const baseCollar = makeMesh('tiki_base_collar', collarGeo, matBodyDark);
  baseCollar.position.set(0, L.bodyBaseY - 0.01 * S, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const earPts = [
    [0, -0.18 * S],
    [0.10 * S, -0.15 * S],
    [0.13 * S, 0.02 * S],
    [0.11 * S, 0.17 * S],
    [0, 0.20 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.085 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
  const earRingGeo = new THREE.TorusGeometry(0.048 * S, 0.013 * S, 8, 14);
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`tiki_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matBodyDark);
    ear.position.set(sgn * (L.rBodyHead * 0.94), L.headCenterY + 0.02 * S, 0.02 * S);
    if (sgn < 0) ear.rotation.y = Math.PI;
    animGroup.add(ear);

    const earRing = makeMesh(`tiki_ear_ring_${sgn > 0 ? 'l' : 'r'}`, earRingGeo, matBrass);
    earRing.position.set(sgn * (L.rBodyHead * 1.03), L.headCenterY - 0.13 * S, 0.03 * S);
    earRing.rotation.y = Math.PI * 0.5;
    animGroup.add(earRing);
  }
  earGeo.dispose();
  earRingGeo.dispose();

  const browPts = [
    [-0.36 * S, 0.09 * S],
    [0, 0.02 * S],
    [0.36 * S, 0.09 * S],
    [0.39 * S, -0.02 * S],
    [0, -0.09 * S],
    [-0.39 * S, -0.02 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.16 * S, 0.020 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
  const browMesh = markNamedPart(makeMesh('tiki_brow_ridge', browGeo, matBodyDark));
  browMesh.position.set(0, L.browY, L.rBodyHead * L.bodyZScale - 0.02 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  const eyeFramePts = [
    [-0.12 * S, 0],
    [-0.05 * S, 0.068 * S],
    [0.05 * S, 0.062 * S],
    [0.12 * S, -0.015 * S],
    [0.04 * S, -0.068 * S],
    [-0.06 * S, -0.058 * S]
  ];
  const eyeFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeFramePts, 0.075 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const eyeCoreGeo = makeBeveledExtrude(
    eyeFramePts.map(([px, py]) => [px * 0.68, py * 0.64]),
    0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  );
  const eyeZ = L.rBodyHead * L.bodyZScale - 0.01 * S;
  for (const sgn of [-1, 1]) {
    const ex = sgn * 0.165 * S;
    const eyeYaw = sgn * 0.30;
    const eyeTilt = sgn * -0.18;
    const frame = markNamedPart(makeMesh(`tiki_eye_frame_${sgn > 0 ? 'l' : 'r'}`, eyeFrameGeo, matBodyDark));
    frame.position.set(ex, L.eyeY, eyeZ);
    frame.rotation.set(0, eyeYaw, eyeTilt);
    animGroup.add(frame);

    const eyeCore = makeMesh(`tiki_eye_glow_${sgn > 0 ? 'l' : 'r'}`, eyeCoreGeo, matGlow, false);
    eyeCore.position.set(ex + Math.sin(eyeYaw) * 0.024 * S, L.eyeY, eyeZ + Math.cos(eyeYaw) * 0.024 * S);
    eyeCore.rotation.set(0, eyeYaw, eyeTilt);
    animGroup.add(eyeCore);
  }
  eyeFrameGeo.dispose();
  eyeCoreGeo.dispose();

  const nosePts = [
    [-0.055 * S, 0.15 * S],
    [0.055 * S, 0.15 * S],
    [0.115 * S, -0.07 * S],
    [0.095 * S, -0.12 * S],
    [-0.095 * S, -0.12 * S],
    [-0.115 * S, -0.07 * S]
  ];
  const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, 0.13 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const noseMesh = markNamedPart(makeMesh('tiki_nose', noseGeo, matBody));
  noseMesh.position.set(0, L.eyeY - 0.07 * S, L.rBodyHead * L.bodyZScale + 0.01 * S);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const mouthZ = L.rBodyHead * L.bodyZScale - 0.015 * S;
  const mouthFrameGeo = makeRecessedPanel(0.46 * S, 0.22 * S, 0.11 * S, 0.044 * S, 0.068 * S, 0.018 * S, { upAxis: '+z' });
  const mouthFrame = markNamedPart(makeMesh('tiki_mouth_frame', mouthFrameGeo, matBodyDark));
  mouthFrame.position.set(0, L.mouthY, mouthZ + 0.015 * S);
  animGroup.add(mouthFrame);
  mouthFrameGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.044 * S, 0.010 * S, 1, 2.5));
  for (const [ti, tx] of [[-1.5, -0.125 * S], [-0.5, -0.042 * S], [0.5, 0.042 * S], [1.5, 0.125 * S]].entries()) {
    const tUp = makeMesh(`tiki_tooth_up_${ti + 1}`, toothGeo, matIvory);
    tUp.position.set(tx[1], L.mouthY + 0.036 * S, mouthZ + 0.038 * S);
    animGroup.add(tUp);

    const tLo = makeMesh(`tiki_tooth_lo_${ti + 1}`, toothGeo, matIvory);
    tLo.position.set(tx[1], L.mouthY - 0.038 * S, mouthZ + 0.035 * S);
    animGroup.add(tLo);
  }
  toothGeo.dispose();

  const tongueGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 11 });
  const tongueMesh = makeMesh('tiki_tongue', tongueGeo, matAccent);
  tongueMesh.position.set(0, L.mouthY - 0.022 * S, mouthZ + 0.052 * S);
  tongueMesh.rotation.x = 0.22;
  animGroup.add(tongueMesh);
  tongueGeo.dispose();

  for (const sgn of [-1, 1]) {
    const armPts = [
      [sgn * L.rBodyWaist * 0.92, L.mouthY - 0.06 * S, 0.04 * S],
      [sgn * L.rBodyWaist * 1.16, L.beltY + 0.14 * S, 0.12 * S],
      [sgn * L.rBodyWaist * 0.86, L.beltY + 0.08 * S, L.rBodyWaist * L.bodyZScale + 0.05 * S],
      [sgn * 0.13 * S, L.beltY + 0.09 * S, L.rBodyWaist * L.bodyZScale + 0.075 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.062 * S, 0.056 * S, 0.050 * S, 0.048 * S], 14, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`tiki_arm_${sgn > 0 ? 'l' : 'r'}`, armGeo, matBody));
    animGroup.add(armMesh);
    armGeo.dispose();

    const handGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.058 * S, 0.018 * S, 2, 2.4));
    const handMesh = makeMesh(`tiki_hand_${sgn > 0 ? 'l' : 'r'}`, handGeo, matBodyDark);
    handMesh.position.set(sgn * 0.11 * S, L.beltY + 0.09 * S, L.rBodyWaist * L.bodyZScale + 0.078 * S);
    handMesh.rotation.z = sgn * -0.10;
    animGroup.add(handMesh);
    handGeo.dispose();
  }

  const beltPts = [];
  const beltSegs = 20;
  for (let i = 0; i < beltSegs; i++) {
    const a = (i / beltSegs) * Math.PI * 2;
    beltPts.push([
      Math.cos(a) * (L.rBodyWaist * 1.03 + 0.012 * S),
      L.beltY + Math.sin(a * 3) * 0.008 * S,
      Math.sin(a) * (L.rBodyWaist * L.bodyZScale * 1.03 + 0.012 * S)
    ]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.036 * S, 24, 8, { closed: true });
  const beltMesh = markNamedPart(makeMesh('tiki_rope_belt', beltGeo, matTrim));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const sashPts = [
    [L.rBodyWaist * 0.96, L.beltY, 0.14 * S],
    [L.rBodyWaist * 1.08, L.beltY - 0.14 * S, 0.18 * S],
    [L.rBodyWaist * 1.12, L.beltY - 0.30 * S, 0.14 * S]
  ];
  const sashGeo = makeTaperedTube(sashPts, [0.032 * S, 0.026 * S, 0.016 * S], 10, 8, { capEnds: true });
  const sashMesh = makeMesh('tiki_hip_sash', sashGeo, matTrim);
  animGroup.add(sashMesh);
  sashGeo.dispose();

  const talismanGeo = makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.55, seed: 3 });
  const talisman = makeMesh('tiki_shell_talisman', talismanGeo, matIvory);
  talisman.position.set(L.rBodyWaist * 1.12, L.beltY - 0.31 * S, 0.15 * S);
  talisman.rotation.set(0.1, 0.4, -0.2);
  animGroup.add(talisman);
  talismanGeo.dispose();

  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.bodyH * 0.62, 0.075 * S, 0.018 * S, 2, 2.4));
  const backPlaque = markNamedPart(makeMesh('tiki_back_plaque', backPlaqueGeo, matBodyDark));
  backPlaque.position.set(0, L.bodyBaseY + L.bodyH * 0.56, -(L.rBodyHead * L.bodyZScale - 0.018 * S));
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const backMotifMat = makeCanvasDecal('mat_tiki_back_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.bodyDark,
      primaryColor: pal.trim,
      accentColor: pal.accent
    });
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.10 });
  mountSurfaceDecal('tiki_back_carving_decal', backPlaque, backMotifMat, [0.28 * S, 0.28 * S], {
    face: '-z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.18 * S, 0.03 * S], [0, -0.04 * S], [0.18 * S, 0.03 * S],
    [0.16 * S, -0.02 * S], [0, -0.09 * S], [-0.16 * S, -0.02 * S]
  ], 0.055 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (let rIdx = 0; rIdx < 3; rIdx++) {
    const rib = makeMesh(`tiki_back_rib_${rIdx + 1}`, ribGeo, matTrim);
    rib.position.set(0, L.bodyBaseY + L.bodyH * (0.34 + rIdx * 0.085), -(L.rBodyHead * L.bodyZScale + 0.015 * S));
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rockGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 23 });
  for (const [ri, rx, rz, rs] of [
    [1, -0.52 * S, 0.30 * S, 1.05],
    [2, 0.56 * S, -0.22 * S, 0.90],
    [3, -0.34 * S, -0.52 * S, 1.15]
  ]) {
    const rock = makeMesh(`tiki_base_rock_${ri}`, rockGeo, matStone);
    rock.position.set(rx, L.plinthH + 0.055 * S * rs, rz);
    rock.scale.setScalar(rs);
    rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  for (const [fi, fx, fz, fyaw] of [
    [1, -0.46 * S, 0.42 * S, 0.4],
    [2, 0.50 * S, 0.34 * S, -0.7],
    [3, 0.36 * S, -0.48 * S, 2.3]
  ]) {
    const fern = makeGroundFoliageClump(`tiki_fern_${fi}`, matFoliage, {
      blades: 5,
      width: 0.16 * S,
      height: 0.24 * S,
      tiltDeg: 34,
      shadow: false
    });
    fern.position.set(fx, L.plinthH + 0.015 * S, fz);
    fern.rotation.y = fyaw;
    animGroup.add(fern);
  }

  let crownTopY = L.crownBaseY + 0.06 * S;

  if (L.hasCrownAndTorches) {
    const crownBandGeo = makeLatheProfile([
      [0, 0],
      [L.rBodyHead * 0.88, 0],
      [L.rBodyHead * 0.96, 0.07 * S],
      [L.rBodyHead * 0.92, 0.15 * S],
      [L.rBodyHead * 0.78, 0.17 * S],
      [0, 0.17 * S]
    ], 18, [1.0, 1.0, L.bodyZScale]);
    const crownBand = markNamedPart(makeMesh('tiki_crown_band', crownBandGeo, matTrim));
    crownBand.position.set(0, L.crownBaseY - 0.02 * S, 0);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const plumePts = [
      [-0.048 * S, 0],
      [0.048 * S, 0],
      [0.078 * S, 0.22 * S],
      [0.042 * S, 0.38 * S],
      [0, 0.44 * S],
      [-0.042 * S, 0.38 * S],
      [-0.078 * S, 0.22 * S]
    ];
    const plumeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plumePts, 0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const plumeAngles = [-0.52, -0.26, 0, 0.26, 0.52];
    const plumeScales = [0.80, 0.94, 1.12, 0.94, 0.80];
    for (let pi = 0; pi < plumeAngles.length; pi++) {
      const ang = plumeAngles[pi];
      const sc = plumeScales[pi];
      const plumeMat = pi % 2 === 0 ? matAccent : matAccentAlt;
      const plume = makeMesh(`tiki_crown_plume_${pi + 1}`, plumeGeo, plumeMat);
      plume.position.set(Math.sin(ang) * 0.24 * S, L.crownBaseY + 0.11 * S, 0.04 * S - Math.abs(ang) * 0.08 * S);
      plume.rotation.set(-0.12, 0, -ang);
      plume.scale.set(1.0, sc, 1.0);
      animGroup.add(plume);
    }
    plumeGeo.dispose();
    crownTopY = L.crownBaseY + 0.11 * S + 0.44 * 1.12 * S;

    const rMedallion = 0.092 * S;
    const medGeo = new THREE.CylinderGeometry(rMedallion, rMedallion * 1.04, 0.036 * S, 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medallion = markNamedPart(makeMesh('tiki_crown_medallion', medGeo, matBrass));
    medallion.position.set(0, L.crownBaseY + 0.075 * S, L.rBodyHead * L.bodyZScale * 0.90 + 0.012 * S);
    animGroup.add(medallion);
    medGeo.dispose();

    const sunDecalMat = makeCanvasDecal('mat_tiki_sun_medallion', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.bodyDark;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.glow;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.20, 0, Math.PI * 2);
      ctx2d.fill();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        ctx2d.strokeStyle = pal.ivory;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * h * 0.24);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
        ctx2d.stroke();
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.30 });
    const dMedDecal = rMedallion * 2 * 0.88;
    mountSurfaceDecal('tiki_sun_emblem_decal', medallion, sunDecalMat, [dMedDecal, dMedDecal], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const leiBloomGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.65, seed: 31 });
    const leiCenterGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    const leiAngles = [-1.10, -0.66, -0.22, 0.22, 0.66, 1.10];
    for (let li = 0; li < leiAngles.length; li++) {
      const a = leiAngles[li];
      const rRing = L.rBodyWaist * 1.10;
      const fx = Math.sin(a) * rRing;
      const fz = Math.cos(a) * rRing * L.bodyZScale + 0.03 * S;
      const fy = L.mouthY - 0.12 * S - Math.cos(a) * 0.055 * S;
      const bloom = makeMesh(`tiki_lei_bloom_${li + 1}`, leiBloomGeo, li % 2 === 0 ? matAccent : matAccentAlt);
      bloom.position.set(fx, fy, fz);
      bloom.rotation.set(0.25, a, 0);
      animGroup.add(bloom);

      const center = makeMesh(`tiki_lei_center_${li + 1}`, leiCenterGeo, matIvory);
      center.position.set(fx + Math.sin(a) * 0.026 * S, fy, fz + Math.cos(a) * 0.026 * S);
      animGroup.add(center);
    }
    leiBloomGeo.dispose();
    leiCenterGeo.dispose();

    const torchH = Math.min(L.bodyH * 0.72, 1.38 * S);
    const shaftGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.034 * S, torchH * 0.45],
      [0.042 * S, torchH * 0.50],
      [0.033 * S, torchH * 0.55],
      [0.040 * S, torchH],
      [0, torchH]
    ], 10);
    const basketGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.088 * S, 0.11 * S],
      [0.098 * S, 0.20 * S],
      [0.072 * S, 0.21 * S],
      [0, 0.15 * S]
    ], 12);
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0.04 * S],
      [0.068 * S, 0.11 * S],
      [0.040 * S, 0.20 * S],
      [0, 0.27 * S]
    ], 12);
    const torchBandGeo = new THREE.TorusGeometry(0.086 * S, 0.011 * S, 8, 14);
    torchBandGeo.rotateX(Math.PI * 0.5);

    for (const [ti, sgn, tz] of [[1, 1, 0.20 * S], [2, -1, 0.14 * S]]) {
      const tx = sgn * (L.rPlinth - 0.18 * S);
      const tTiltZ = -sgn * (0.08 + (rand() - 0.5) * 0.03);
      const torchRoot = makeMesh(`tiki_torch_shaft_${ti}`, shaftGeo, matTrim);
      torchRoot.position.set(tx, L.plinthH - 0.02 * S, tz);
      torchRoot.rotation.set(0.03 * (ti === 1 ? 1 : -1), 0, tTiltZ);
      animGroup.add(torchRoot);

      const topX = tx - Math.sin(tTiltZ) * torchH;
      const topY = L.plinthH - 0.02 * S + Math.cos(tTiltZ) * torchH;
      const basket = markNamedPart(makeMesh(`tiki_torch_basket_${ti}`, basketGeo, matBodyDark));
      basket.position.set(topX, topY - 0.02 * S, tz);
      basket.rotation.z = tTiltZ;
      animGroup.add(basket);

      const tBand = makeMesh(`tiki_torch_band_${ti}`, torchBandGeo, matBrass);
      tBand.position.set(topX - Math.sin(tTiltZ) * 0.11 * S, topY + Math.cos(tTiltZ) * 0.11 * S, tz);
      tBand.rotation.z = tTiltZ;
      animGroup.add(tBand);

      const flame = makeMesh(`tiki_torch_flame_${ti}`, flameGeo, matGlow, false);
      flame.position.set(topX - Math.sin(tTiltZ) * 0.17 * S, topY + Math.cos(tTiltZ) * 0.17 * S, tz);
      animGroup.add(flame);
    }
    shaftGeo.dispose();
    basketGeo.dispose();
    flameGeo.dispose();
    torchBandGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.145 * S, 0.06 * S],
      [0.155 * S, 0.11 * S],
      [0.125 * S, 0.115 * S],
      [0.095 * S, 0.055 * S],
      [0, 0.050 * S]
    ], 14);
    const bowlMesh = markNamedPart(makeMesh('tiki_offering_bowl', bowlGeo, matBodyDark));
    bowlMesh.position.set(0, L.plinthH + 0.092 * S, 0.51 * S);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const fruitGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 5 });
    for (const [oi, ox, oz, om] of [[1, -0.042 * S, 0.50 * S, matAccent], [2, 0.042 * S, 0.52 * S, matAccentAlt]]) {
      const fruit = makeMesh(`tiki_offering_fruit_${oi}`, fruitGeo, om);
      fruit.position.set(ox, L.plinthH + 0.165 * S, oz);
      animGroup.add(fruit);
    }
    fruitGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthH + 0.10 * S, 0.54 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.rBodyHead * 1.04, L.headCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, tierMesh, frontStep], {
    name: 'col_tiki_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([bodyMesh, browMesh, backPlaque], {
    name: 'col_tiki_totem',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'architecture'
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