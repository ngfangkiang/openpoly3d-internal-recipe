// Asset: magician_top_hat_rabbit | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Inverted velvet magician's top hat with pop-up vinyl chibi rabbit, satin bow, fanned cards, and magic wand.

export const meta = {
  id: 'magician_top_hat_rabbit',
  name: 'Magician Top Hat with Rabbit',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_reveal', 'customizable_colorway'],
  sceneTags: ['magic', 'magician', 'top_hat', 'rabbit', 'bunny', 'stage_prop', 'party', 'carnival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the inverted top hat cavity for hidden magic props or sparkle VFX',
    top_stack: 'Crown of the rabbit head for stacking miniature props or status effects',
    slot_1: 'Right brim perch for placing small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_velvet',
      options: ['classic_velvet', 'royal_plum', 'midnight_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasMagicProps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    popAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Stage Reveal',
      values: { colorway: 'classic_velvet', accentColor: '', hatHeight: 0.46, hasMagicProps: true, popAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Peeking Hat Minimal',
      values: { colorway: 'classic_velvet', accentColor: '', hatHeight: 0.38, hasMagicProps: false, popAmount: 0.15, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Showstopper',
      values: { colorway: 'royal_plum', accentColor: '', hatHeight: 0.56, hasMagicProps: true, popAmount: 0.95, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Enchanted Spotlight',
      values: { colorway: 'midnight_emerald', accentColor: '#00E5FF', hatHeight: 0.48, hasMagicProps: true, popAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Plum Solo Hat',
      values: { colorway: 'royal_plum', accentColor: '#FF9E2C', hatHeight: 0.52, hasMagicProps: false, popAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'magician_stage_table',
    'floating_playing_card_arch',
    'vintage_spotlight_stand',
    'crystal_fortune_orb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_velvet', 'royal_plum', 'midnight_emerald'], 'classic_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatHeight = clamp(options.hatHeight, 0.36, 0.58, 0.46);
  const hasMagicProps = options.hasMagicProps !== undefined ? Boolean(options.hasMagicProps) : true;
  const popAmount = clamp(options.popAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatHeight, hasMagicProps, popAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_velvet:   { velvet: '#232630', inner: '#4A1828', ribbon: '#C93B4B', kerchief: '#EEF5FB', brass: '#D8A84E', glow: '#FF9E2C', iris: '#3B2848' },
    royal_plum:       { velvet: '#3A1F4D', inner: '#271236', ribbon: '#D99B38', kerchief: '#FFE5EC', brass: '#E6BE63', glow: '#FF3B6B', iris: '#2E4C8A' },
    midnight_emerald: { velvet: '#173632', inner: '#0F2224', ribbon: '#2F6FD6', kerchief: '#FFF6E5', brass: '#C7D3DF', glow: '#00E5FF', iris: '#1E5B4C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_velvet;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hatH = hatHeight * S;
  const rCrownBot = 0.195 * S;
  const rCrownTop = 0.228 * S;
  const rBrim = 0.312 * S;
  const rInnerBot = 0.162 * S;
  const rInnerTop = 0.196 * S;
  const wallFloorY = 0.042 * S;
  const brimDrop = 0.036 * S;
  const bandH = 0.088 * S;
  const bandBotY = hatH - brimDrop - bandH;
  const bandTopY = hatH - brimDrop + 0.004 * S;
  const popTravel = 0.155 * S;
  const rTorso = 0.132 * S;
  const rHead = 0.128 * S;
  const rabbitBaseY = wallFloorY + 0.012 * S;
  const rabbitTorsoH = hatH * 0.72;
  const rabbitHeadY = rabbitTorsoH + rHead * 0.62;
  const rWand = 0.013 * S;
  const L = strictLayout({
    S, hatH, rCrownBot, rCrownTop, rBrim, rInnerBot, rInnerTop,
    wallFloorY, brimDrop, bandH, bandBotY, bandTopY, popTravel,
    rTorso, rHead, rabbitBaseY, rabbitTorsoH, rabbitHeadY, rWand,
    hasMagicProps
  });

  const matVelvet = makeMat('mat_hat_velvet', 'primary_surface', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_hat_inner', 'cloth_accent', {
    color: pal.inner, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matRibbon = makeMat('mat_hat_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'cloth'
  });
  const matKerchief = makeMat('mat_hat_kerchief', 'cloth_accent', {
    color: pal.kerchief, roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide
  });
  const matBrass = makeMat('mat_hat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFur = makeMat('mat_rabbit_fur', 'organic_skin', {
    color: '#FFF8F0', roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matPink = makeMat('mat_rabbit_pink', 'organic_skin', {
    color: '#FF98A8', roughness: 0.40, metalness: 0.04, aoMode: 'warm'
  });
  const matNose = makeMat('mat_rabbit_nose', 'organic_skin', {
    color: '#FF6F88', roughness: 0.22, metalness: 0.06
  });
  const matWandBody = makeMat('mat_wand_ebony', 'wood_natural', {
    color: '#24222A', roughness: 0.30, metalness: 0.08
  });
  const matWandTip = makeMat('mat_wand_ivory', 'secondary_trim', {
    color: '#F7F1E3', roughness: 0.34, metalness: 0.04
  });
  const matCard = makeMat('mat_card_paper', 'secondary_trim', {
    color: '#FAF6EE', roughness: 0.62, metalness: 0.02
  });
  const matGlow = makeMat('mat_magic_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_velvet;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hat_velvet) matByName.mat_hat_velvet.color.set(p.velvet);
    if (matByName.mat_hat_inner) matByName.mat_hat_inner.color.set(p.inner);
    if (matByName.mat_hat_ribbon) matByName.mat_hat_ribbon.color.set(p.ribbon);
    if (matByName.mat_hat_kerchief) matByName.mat_hat_kerchief.color.set(p.kerchief);
    if (matByName.mat_hat_brass) matByName.mat_hat_brass.color.set(p.brass);
    if (matByName.mat_magic_glow) {
      matByName.mat_magic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_magic_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_magic_glow, gHex, 1.45);
    }
  });

  // 1. Hollow Inverted Magician's Top Hat (watertight lathe with rolled brim & recessed cavity)
  const hatProfile = [
    [0, 0],
    [L.rCrownBot * 0.94, 0],
    [L.rCrownBot, 0.016 * S],
    [L.rCrownBot + (L.rCrownTop - L.rCrownBot) * 0.35, L.hatH * 0.34],
    [L.rCrownBot + (L.rCrownTop - L.rCrownBot) * 0.72, L.hatH * 0.68],
    [L.rCrownTop, L.hatH - L.brimDrop],
    [L.rCrownTop + 0.022 * S, L.hatH - L.brimDrop * 0.45],
    [L.rBrim - 0.018 * S, L.hatH - 0.010 * S],
    [L.rBrim, L.hatH + 0.008 * S],
    [L.rBrim - 0.010 * S, L.hatH + 0.024 * S],
    [L.rBrim - 0.036 * S, L.hatH + 0.018 * S],
    [L.rInnerTop + 0.016 * S, L.hatH + 0.006 * S],
    [L.rInnerTop, L.hatH - 0.016 * S],
    [L.rInnerBot, L.wallFloorY + 0.010 * S],
    [L.rInnerBot * 0.88, L.wallFloorY],
    [0, L.wallFloorY]
  ];
  const hatGeo = makeLatheProfile(hatProfile, 36, null, 35);
  const hatMesh = markNamedPart(makeMesh('top_hat_shell', hatGeo, matVelvet));
  hatMesh.userData.aoOccluder = false;
  animGroup.add(hatMesh);
  hatGeo.dispose();

  const innerDiscGeo = makeLatheProfile([
    [0, L.wallFloorY + 0.006 * S],
    [L.rInnerBot * 0.94, L.wallFloorY + 0.006 * S],
    [L.rInnerBot * 0.92, L.wallFloorY + 0.014 * S],
    [0, L.wallFloorY + 0.014 * S]
  ], 24);
  const innerDisc = makeMesh('hat_inner_velvet_floor', innerDiscGeo, matInner);
  animGroup.add(innerDisc);
  innerDiscGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rInnerTop + 0.004 * S, 0.0065 * S, 8, 32);
  const glowRing = markNamedPart(makeMesh('hat_magic_rim_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.hatH - 0.004 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  // 2. Satin Ribbon Band, Asymmetric Bow, Brass Star Buckle, Rear Clasp & Draped Kerchief
  const rBandBot = L.rCrownBot + (L.rCrownTop - L.rCrownBot) * ((L.bandBotY) / (L.hatH - L.brimDrop)) + 0.008 * S;
  const rBandTop = L.rCrownTop + 0.009 * S;
  const bandProfile = [
    [rBandBot - 0.012 * S, L.bandBotY],
    [rBandBot, L.bandBotY],
    [rBandBot + 0.003 * S, L.bandBotY + L.bandH * 0.14],
    [rBandTop + 0.002 * S, L.bandTopY - L.bandH * 0.14],
    [rBandTop, L.bandTopY],
    [rBandTop - 0.012 * S, L.bandTopY],
    [rBandBot - 0.012 * S, L.bandBotY]
  ];
  const bandGeo = makeLatheProfile(bandProfile, 36, null, 40);
  const bandMesh = markNamedPart(makeMesh('hat_satin_band', bandGeo, matRibbon));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const bandMidY = (L.bandBotY + L.bandTopY) * 0.5;
  const rBandMid = (rBandBot + rBandTop) * 0.5;

  // Front-center brass buckle & faceted magic star
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.036 * S], [0.048 * S, 0.036 * S], [0.048 * S, -0.036 * S], [-0.048 * S, -0.036 * S]],
    0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1,
      holes: [[[-0.030 * S, 0.020 * S], [0.030 * S, 0.020 * S], [0.030 * S, -0.020 * S], [-0.030 * S, -0.020 * S]]]
    }
  ));
  const frontBuckle = markNamedPart(makeMesh('hat_front_buckle', buckleGeo, matBrass));
  frontBuckle.position.set(0, bandMidY, rBandMid + 0.005 * S);
  animGroup.add(frontBuckle);
  buckleGeo.dispose();

  const frontStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const frontStar = makeMesh('hat_front_star_gem', frontStarGeo, matGlow, false);
  frontStar.scale.set(1.0, 1.15, 0.55);
  frontStar.position.set(0, bandMidY, rBandMid + 0.015 * S);
  animGroup.add(frontStar);
  frontStarGeo.dispose();

  // Front crest decal on lower crown face
  const matCrestDecal = makeCanvasDecal('mat_hat_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BE63';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('★ MAGIC ★', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('hat_front_emblem', hatMesh, matCrestDecal, [0.18 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Asymmetric satin bow on front-left (+X, +Z)
  const bowGroup = makeGroup('hat_bow_assembly');
  const bowAng = 0.62;
  bowGroup.position.set(Math.sin(bowAng) * (rBandMid + 0.004 * S), bandMidY, Math.cos(bowAng) * (rBandMid + 0.004 * S));
  bowGroup.rotation.y = bowAng;
  animGroup.add(bowGroup);

  const bowWingGeo = makeBeveledExtrude(
    [[0, 0.010 * S], [0.056 * S, 0.032 * S], [0.064 * S, 0], [0.056 * S, -0.032 * S], [0, -0.010 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`hat_bow_loop_${sx > 0 ? 'l' : 'r'}`, bowWingGeo, matRibbon);
    wing.scale.x = sx;
    wing.rotation.y = -sx * 0.22;
    wing.position.set(sx * 0.004 * S, 0, 0.004 * S);
    bowGroup.add(wing);

    const tailGeo = makeTaperedTube(
      [[sx * 0.008 * S, -0.006 * S, 0.004 * S], [sx * 0.028 * S, -0.048 * S, 0.014 * S], [sx * 0.044 * S, -0.088 * S, 0.010 * S]],
      [0.012 * S, 0.015 * S, 0.011 * S], 8, 8, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1] }
    );
    const tail = makeMesh(`hat_bow_tail_${sx > 0 ? 'l' : 'r'}`, tailGeo, matRibbon);
    bowGroup.add(tail);
    tailGeo.dispose();
  }
  bowWingGeo.dispose();

  const knotGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.024 * S, 0.008 * S, 2, 2.4);
  const bowKnot = makeMesh('hat_bow_knot', knotGeo, matRibbon);
  bowKnot.position.set(0, 0, 0.010 * S);
  bowGroup.add(bowKnot);
  knotGeo.dispose();

  // Back-3/4 brass clasp + draped silk kerchief over rear-right brim
  const backClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.6));
  const backClasp = makeMesh('hat_back_clasp', backClaspGeo, matBrass);
  backClasp.position.set(0, bandMidY, -(rBandMid + 0.004 * S));
  animGroup.add(backClasp);
  backClaspGeo.dispose();

  const kerchiefPts = [
    [0.06 * S, L.hatH - 0.045 * S, -(L.rInnerTop - 0.012 * S)],
    [0.10 * S, L.hatH + 0.024 * S, -(L.rBrim - 0.048 * S)],
    [0.13 * S, L.hatH + 0.018 * S, -(L.rBrim + 0.008 * S)],
    [0.15 * S, L.hatH - 0.055 * S, -(L.rBrim + 0.018 * S)],
    [0.16 * S, L.hatH - 0.140 * S, -(L.rBrim + 0.006 * S)]
  ];
  const kerchiefGeo = makeTaperedTube(kerchiefPts, [0.024 * S, 0.046 * S, 0.058 * S, 0.050 * S, 0.016 * S], 14, 10, {
    profile: 'ribbon', aspect: 0.16, normalHint: [0, 0, -1]
  });
  const kerchiefMesh = markNamedPart(makeMesh('hat_silk_kerchief', kerchiefGeo, matKerchief));
  kerchiefMesh.receiveShadow = false;
  animGroup.add(kerchiefMesh);
  kerchiefGeo.dispose();

  // 3. Pop-Up Rabbit Rig (Prismatic Slide + Articulated Ears)
  const rabbitPivot = markNamedPart(mountPivotAtLocal('drawer_rabbit_pivot', animGroup, [0, L.rabbitBaseY, 0], {
    role: 'rabbit_popup',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.popTravel] },
    defaultOpenRatio: popAmount
  }));
  const rabbitOffset = makeOffsetGroup(rabbitPivot, 'rabbit_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, popAmount * L.popTravel, 0]
  });

  // Rabbit Torso (deep enough to remain seated inside hat at popAmount = 1.0)
  const torsoProfile = [
    [0, 0],
    [L.rTorso * 0.84, 0],
    [L.rTorso * 1.02, L.rabbitTorsoH * 0.24],
    [L.rTorso * 0.98, L.rabbitTorsoH * 0.58],
    [L.rTorso * 0.80, L.rabbitTorsoH * 0.86],
    [L.rTorso * 0.56, L.rabbitTorsoH],
    [0, L.rabbitTorsoH + 0.01 * S]
  ];
  const torsoGeo = makeLatheProfile(torsoProfile, 24);
  const rabbitTorso = markNamedPart(makeMesh('rabbit_torso', torsoGeo, matFur));
  rabbitOffset.add(rabbitTorso);
  torsoGeo.dispose();

  const chestPuffGeo = makeSmoothBlob(0.062 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.0, scaleX: 1.15, scaleY: 0.95, scaleZ: 0.72, seed: 11 });
  const chestPuff = makeMesh('rabbit_chest_puff', chestPuffGeo, matFur);
  chestPuff.position.set(0, L.rabbitTorsoH * 0.82, L.rTorso * 0.62);
  rabbitOffset.add(chestPuff);
  chestPuffGeo.dispose();

  // Rabbit Bowtie
  const rbBowGeo = makeBeveledExtrude(
    [[0, 0.008 * S], [0.036 * S, 0.022 * S], [0.042 * S, 0], [0.036 * S, -0.022 * S], [0, -0.008 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const rbWing = makeMesh(`rabbit_bowtie_${sx > 0 ? 'l' : 'r'}`, rbBowGeo, matRibbon);
    rbWing.scale.x = sx;
    rbWing.position.set(sx * 0.004 * S, L.rabbitTorsoH * 0.94, L.rTorso * 0.74);
    rabbitOffset.add(rbWing);
  }
  rbBowGeo.dispose();

  const rbKnotGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4);
  const rbKnot = makeMesh('rabbit_bowtie_knot', rbKnotGeo, matBrass);
  rbKnot.position.set(0, L.rabbitTorsoH * 0.94, L.rTorso * 0.78);
  rabbitOffset.add(rbKnot);
  rbKnotGeo.dispose();

  // Rabbit Head Group (playful micro-tilt)
  const headGroup = makeGroup('rabbit_head_group');
  headGroup.position.set(0, L.rabbitHeadY, 0.010 * S);
  headGroup.rotation.set(-0.04, 0.04, -0.045);
  rabbitOffset.add(headGroup);

  const headGeo = makeSmoothBlob(L.rHead, { wSeg: 20, hSeg: 16, amp: 0.025, freq: 2.2, scaleX: 1.06, scaleY: 0.94, scaleZ: 0.98, seed: 3 });
  const rabbitHeadMesh = markNamedPart(makeMesh('rabbit_head', headGeo, matFur));
  headGroup.add(rabbitHeadMesh);
  headGeo.dispose();

  const cheekGeo = makeSmoothBlob(L.rHead * 0.44, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.08, scaleY: 0.88, scaleZ: 0.82, seed: 5 });
  const blushGeo = makeSmoothBlob(L.rHead * 0.16, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.80, scaleZ: 0.38, seed: 8 });
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`rabbit_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFur);
    cheek.position.set(sx * L.rHead * 0.46, -L.rHead * 0.24, L.rHead * 0.62);
    headGroup.add(cheek);

    const blush = makeMesh(`rabbit_blush_${sx > 0 ? 'l' : 'r'}`, blushGeo, matPink);
    blush.position.set(sx * L.rHead * 0.62, -L.rHead * 0.16, L.rHead * 0.78);
    blush.rotation.y = sx * 0.46;
    headGroup.add(blush);

    const eye = buildStylizedEye(`rabbit_eye_${sx > 0 ? 'l' : 'r'}`, {
      radius: L.rHead * 0.24,
      irisColor: pal.iris,
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: true
    });
    eye.group.position.set(sx * L.rHead * 0.40, L.rHead * 0.08, L.rHead * 0.84);
    eye.group.rotation.y = sx * 0.26;
    headGroup.add(eye.group);
  }
  cheekGeo.dispose();
  blushGeo.dispose();

  const noseGeo = makeSmoothBlob(L.rHead * 0.15, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.22, scaleY: 0.86, scaleZ: 0.85, seed: 9 });
  const rabbitNose = markNamedPart(makeMesh('rabbit_nose', noseGeo, matNose));
  rabbitNose.position.set(0, -L.rHead * 0.12, L.rHead * 0.99);
  headGroup.add(rabbitNose);
  noseGeo.dispose();

  // Articulated Ears (Left perky, Right playfully folded for hero asymmetry)
  const earLPivot = markNamedPart(mountPivotAtLocal('ear_l_pivot', headGroup, [L.rHead * 0.36, L.rHead * 0.72, -L.rHead * 0.04], {
    role: 'ear_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-25, 25], z: [-15, 35] }
  }));
  const earLOff = makeOffsetGroup(earLPivot, 'ear_l_offset', { rot: [0.06, 0, -0.14] });
  const earLOuterGeo = makeTaperedTube(
    [[0, -0.015 * S, 0], [0.008 * S, 0.08 * S, 0.005 * S], [0.018 * S, 0.18 * S, 0.012 * S], [0.022 * S, 0.24 * S, 0.008 * S]],
    [0.028 * S, 0.036 * S, 0.030 * S, 0.010 * S], 14, 12, { profile: 'round', aspect: 0.44, normalHint: [0, 0, 1] }
  );
  earLOff.add(makeMesh('rabbit_ear_outer_l', earLOuterGeo, matFur));
  earLOuterGeo.dispose();

  const earLInnerGeo = makeTaperedTube(
    [[0, 0.012 * S, 0.010 * S], [0.006 * S, 0.085 * S, 0.016 * S], [0.015 * S, 0.175 * S, 0.022 * S], [0.019 * S, 0.215 * S, 0.016 * S]],
    [0.014 * S, 0.021 * S, 0.017 * S, 0.005 * S], 12, 10, { profile: 'round', aspect: 0.32, normalHint: [0, 0, 1] }
  );
  earLOff.add(makeMesh('rabbit_ear_inner_l', earLInnerGeo, matPink));
  earLInnerGeo.dispose();

  const earRPivot = markNamedPart(mountPivotAtLocal('ear_r_pivot', headGroup, [-L.rHead * 0.36, L.rHead * 0.72, -L.rHead * 0.04], {
    role: 'ear_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-25, 25], z: [-35, 15] }
  }));
  const earROff = makeOffsetGroup(earRPivot, 'ear_r_offset', { rot: [0.08, 0, 0.16] });
  const earROuterGeo = makeTaperedTube(
    [[0, -0.015 * S, 0], [-0.010 * S, 0.085 * S, 0.008 * S], [-0.024 * S, 0.165 * S, 0.035 * S], [-0.042 * S, 0.145 * S, 0.095 * S]],
    [0.028 * S, 0.036 * S, 0.030 * S, 0.010 * S], 14, 12, { profile: 'round', aspect: 0.44, normalHint: [0, 0, 1] }
  );
  earROff.add(makeMesh('rabbit_ear_outer_r', earROuterGeo, matFur));
  earROuterGeo.dispose();

  const earRInnerGeo = makeTaperedTube(
    [[0, 0.014 * S, 0.010 * S], [-0.008 * S, 0.085 * S, 0.020 * S], [-0.020 * S, 0.150 * S, 0.044 * S], [-0.034 * S, 0.132 * S, 0.082 * S]],
    [0.014 * S, 0.020 * S, 0.016 * S, 0.005 * S], 12, 10, { profile: 'round', aspect: 0.32, normalHint: [0, 0, 1] }
  );
  earROff.add(makeMesh('rabbit_ear_inner_r', earRInnerGeo, matPink));
  earRInnerGeo.dispose();

  // Cute Front Paws & Fluffy Rear Tail
  const pawGeo = makeSmoothBlob(0.038 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.4, scaleX: 0.88, scaleY: 0.72, scaleZ: 1.25, seed: 13 });
  const padGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.15, seed: 14 });
  for (const sx of [-1, 1]) {
    const paw = makeMesh(`rabbit_paw_${sx > 0 ? 'l' : 'r'}`, pawGeo, matFur);
    paw.position.set(sx * 0.088 * S, L.rabbitTorsoH * 0.86, L.rTorso * 0.92);
    paw.rotation.set(0.28, sx * -0.18, 0);
    rabbitOffset.add(paw);

    const pad = makeMesh(`rabbit_paw_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matPink);
    pad.position.set(sx * 0.088 * S, L.rabbitTorsoH * 0.86 - 0.022 * S, L.rTorso * 0.95);
    pad.rotation.set(0.28, sx * -0.18, 0);
    rabbitOffset.add(pad);
  }
  pawGeo.dispose();
  padGeo.dispose();

  const tailGeo = makeSmoothBlob(0.046 * S, { wSeg: 12, hSeg: 10, amp: 0.09, freq: 3.6, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.92, seed: 17 });
  const rabbitTail = makeMesh('rabbit_cotton_tail', tailGeo, matFur);
  rabbitTail.position.set(0, L.rabbitTorsoH * 0.42, -L.rTorso * 0.88);
  rabbitOffset.add(rabbitTail);
  tailGeo.dispose();

  // 4. Optional Stage Magic Props (Magic Wand + Fanned Playing Cards + Floating Sparkle Stars)
  if (L.hasMagicProps) {
    // Classic Ebony & Ivory Magic Wand resting from floor (y=0) against left brim
    const pBot = new THREE.Vector3(-(L.rCrownBot + 0.145 * S), L.rWand, 0.14 * S);
    const pTop = new THREE.Vector3(-(L.rBrim - 0.025 * S), L.hatH + 0.165 * S, 0.04 * S);
    const wandVec = new THREE.Vector3().subVectors(pTop, pBot);
    const wandLen = wandVec.length();

    const wandGroup = markNamedPart(makeGroup('magic_wand_assembly'));
    wandGroup.position.copy(pBot);
    wandGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), wandVec.clone().normalize());
    animGroup.add(wandGroup);

    const botTipH = wandLen * 0.15;
    const topTipH = wandLen * 0.16;
    const shaftGeo = makeLatheProfile([
      [0, botTipH], [L.rWand, botTipH], [L.rWand * 1.08, wandLen - topTipH], [0, wandLen - topTipH]
    ], 16);
    wandGroup.add(makeMesh('magic_wand_shaft', shaftGeo, matWandBody));
    shaftGeo.dispose();

    const botTipGeo = makeLatheProfile([
      [0, 0], [L.rWand * 0.85, 0.004 * S], [L.rWand, botTipH], [0, botTipH]
    ], 16);
    wandGroup.add(makeMesh('magic_wand_tip_bot', botTipGeo, matWandTip));
    botTipGeo.dispose();

    const topTipGeo = makeLatheProfile([
      [0, wandLen - topTipH], [L.rWand * 1.08, wandLen - topTipH], [L.rWand * 1.14, wandLen - 0.004 * S], [0, wandLen]
    ], 16);
    wandGroup.add(makeMesh('magic_wand_tip_top', topTipGeo, matWandTip));
    topTipGeo.dispose();

    const ferruleGeo = new THREE.TorusGeometry(L.rWand * 1.12, 0.0038 * S, 8, 16);
    for (const [fIdx, fy] of [[1, botTipH], [2, wandLen - topTipH]]) {
      const f = makeMesh(`magic_wand_ferrule_${fIdx}`, ferruleGeo, matBrass);
      f.rotation.x = Math.PI / 2;
      f.position.y = fy;
      wandGroup.add(f);
    }
    ferruleGeo.dispose();

    const wandStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const wandStar = makeMesh('magic_wand_star_finial', wandStarGeo, matGlow, false);
    wandStar.position.y = wandLen + 0.018 * S;
    wandGroup.add(wandStar);
    wandStarGeo.dispose();

    // Fanned Playing Cards tucked into the right-front ribbon band (-X/+Z or +X/-Z balanced)
    const cardFan = makeGroup('magic_cards_fan');
    const cardAng = -0.88;
    cardFan.position.set(Math.sin(cardAng) * (rBandMid + 0.002 * S), L.bandTopY - 0.020 * S, Math.cos(cardAng) * (rBandMid + 0.002 * S));
    cardFan.rotation.set(0.10, cardAng, 0);
    animGroup.add(cardFan);

    const cardW = 0.072 * S;
    const cardH = 0.104 * S;
    const cardT = 0.005 * S;
    const cardGeo = makeRoundedBox(cardW, cardH, cardT, 0.002 * S, 1, 2.2);
    const cardSuits = [
      { label: 'A', suit: '♥', color: '#C93B4B', rz: 0.24, dz: 0.000 },
      { label: 'K', suit: '♠', color: '#22242C', rz: 0.00, dz: 0.006 * S },
      { label: 'Q', suit: '♦', color: '#C93B4B', rz: -0.24, dz: 0.012 * S }
    ];
    for (const [ci, cSpec] of cardSuits.entries()) {
      const cardMesh = makeMesh(`playing_card_${ci + 1}`, cardGeo, matCard);
      cardMesh.position.set(-cSpec.rz * 0.055 * S, cardH * 0.28, cSpec.dz);
      cardMesh.rotation.z = cSpec.rz;
      cardFan.add(cardMesh);

      const matSuit = makeCanvasDecal(`mat_card_decal_${ci + 1}`, (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FAF6EE';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8A84E';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = cSpec.color;
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(cSpec.label, 16, 36, w - 32);
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(cSpec.suit, w * 0.5, h * 0.56, w - 24);
      }, { width: 128, height: 176, roughness: 0.56, metalness: 0.02, transparent: false });
      mountSurfaceDecal(`playing_card_face_${ci + 1}`, cardMesh, matSuit, [cardW * 0.88, cardH * 0.88], {
        face: '+z',
        surfaceOffset: 0.0025 * S,
        parent: cardMesh
      });
    }
    cardGeo.dispose();

    // Levitating Magic Sparkle Stars (explicitly allowFloat = true)
    const sparkleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const sparkleCoords = [
      [0.24 * S, L.hatH + 0.18 * S, 0.12 * S, 1.15],
      [-0.18 * S, L.hatH + 0.26 * S, 0.14 * S, 0.90],
      [0.14 * S, L.hatH + 0.30 * S, -0.16 * S, 0.80],
      [-0.26 * S, L.hatH + 0.14 * S, -0.10 * S, 0.72]
    ];
    for (const [si, [sx, sy, sz, sc]] of sparkleCoords.entries()) {
      const sp = makeMesh(`magic_sparkle_${si + 1}`, sparkleGeo, matGlow, false);
      sp.position.set(sx, sy, sz);
      sp.scale.set(sc, sc * 1.35, sc);
      sp.rotation.set(0.3 * si, 0.6 * si, 0.2 * si);
      sp.userData.allowFloat = true;
      animGroup.add(sp);
    }
    sparkleGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.hatH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', rabbitOffset, [0, L.rabbitHeadY + L.rHead * 0.95, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBrim * 0.74, L.hatH + 0.016 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hatMesh, {
    name: 'col_hat_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rabbitHeadMesh, {
    name: 'col_rabbit_upper',
    type: 'sphere',
    parentNode: rabbitOffset,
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