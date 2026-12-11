// Asset: bottled_squirrel_jar | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Vinyl-chibi woodland terrarium jar with hinged bail-top lid, sculpted squirrel cradling an acorn, and night firefly glow.
export const meta = {
  id: 'bottled_squirrel_jar',
  name: 'Bottled Squirrel Jar',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'collectible_diorama', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['jar', 'terrarium', 'squirrel', 'bottle', 'woodland', 'cozy', 'camping', 'prop', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the glass jar cavity above the moss bed for tiny props or firefly VFX',
    top_stack: 'Top center of the hinged jar lid for stacking miniature trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'autumn_red',
      options: ['autumn_red', 'pine_gray', 'golden_acorn']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasForestFloor: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Autumn Red Squirrel Jar',
      values: { colorway: 'autumn_red', accentColor: '', jarWidth: 0.42, hasForestFloor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Specimen Jar',
      values: { colorway: 'pine_gray', accentColor: '', jarWidth: 0.34, hasForestFloor: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Acorn Terrarium',
      values: { colorway: 'golden_acorn', accentColor: '', jarWidth: 0.54, hasForestFloor: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Firefly Lantern Jar',
      values: { colorway: 'pine_gray', accentColor: '#FF9E2C', jarWidth: 0.44, hasForestFloor: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Apothecary Jar',
      values: { colorway: 'golden_acorn', accentColor: '#00E5FF', jarWidth: 0.50, hasForestFloor: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'woodland_acorn_basket',
    'cozy_camp_thermos',
    'mushroom_terrarium_dome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeVinylHead, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['autumn_red', 'pine_gray', 'golden_acorn'], 'autumn_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarWidth = clamp(options.jarWidth, 0.34, 0.54, 0.42);
  const hasForestFloor = options.hasForestFloor !== undefined ? Boolean(options.hasForestFloor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarWidth, hasForestFloor, openAmount, nightMode, scale: scaleVal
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
    autumn_red: {
      wood: '#8F5B34', cork: '#C49A6C', brass: '#D4A24C', glass: '#CBEBF8',
      fur: '#C45B2C', belly: '#F7E7CE', moss: '#4E8F42', ribbon: '#C93B4B',
      acornNut: '#A66332', acornCap: '#5A3A22', glow: '#FF9E2C'
    },
    pine_gray: {
      wood: '#6B4E37', cork: '#B9956B', brass: '#C7A96B', glass: '#D2F0FA',
      fur: '#7D848F', belly: '#EDE8DF', moss: '#3B7A4A', ribbon: '#2F6FD6',
      acornNut: '#965A2E', acornCap: '#4A3423', glow: '#7CF5C8'
    },
    golden_acorn: {
      wood: '#9C6B3F', cork: '#D2AC7B', brass: '#E3B448', glass: '#D8F2F7',
      fur: '#D68B3A', belly: '#FFF3DC', moss: '#5BA349', ribbon: '#3B8C5A',
      acornNut: '#B87236', acornCap: '#634022', glow: '#FFD15C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.autumn_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rJar = jarWidth * 0.5 * S;
  const rInner = rJar - 0.016 * S;
  const rBase = rJar * 1.05;
  const basePadH = 0.036 * S;
  const jarBotY = basePadH - 0.006 * S;
  const jarBodyH = 0.42 * S;
  const rNeck = rJar * 0.66;
  const neckH = 0.068 * S;
  const lipY = jarBotY + jarBodyH + neckH;
  const lidH = 0.044 * S;
  const lidHingeY = lipY + 0.004 * S;
  const lidHingeZ = -(rNeck + 0.018 * S);
  const mossTopY = jarBotY + 0.064 * S;
  const sqScale = Math.min(rJar * 0.72, 0.165 * S);
  const sqHeadH = 0.62 * sqScale;
  const sqHeadY = mossTopY + 0.86 * sqScale;

  const L = strictLayout({
    S, rJar, rInner, rBase, basePadH, jarBotY, jarBodyH, rNeck, neckH,
    lipY, lidH, lidHingeY, lidHingeZ, mossTopY, sqScale, sqHeadH, sqHeadY,
    hasForestFloor, openAmount
  });

  const matWood = makeMat('mat_jar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_jar_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.27, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matFur = makeMat('mat_squirrel_fur', 'organic_skin', {
    color: pal.fur, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBelly = makeMat('mat_squirrel_belly', 'secondary_trim', {
    color: pal.belly, roughness: 0.80, metalness: 0.02
  });
  const matNose = makeMat('mat_squirrel_nose', 'secondary_trim', {
    color: '#2B1E18', roughness: 0.18, metalness: 0.08
  });
  const matMoss = makeMat('mat_jar_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matAcornNut = makeMat('mat_acorn_nut', 'wood_natural', {
    color: pal.acornNut, roughness: 0.44, metalness: 0.04
  });
  const matAcornCap = makeMat('mat_acorn_cap', 'wood_natural', {
    color: pal.acornCap, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matFirefly = makeMat('mat_jar_firefly', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.autumn_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jar_wood) matByName.mat_jar_wood.color.set(p.wood);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_squirrel_fur) matByName.mat_squirrel_fur.color.set(p.fur);
    if (matByName.mat_squirrel_belly) matByName.mat_squirrel_belly.color.set(p.belly);
    if (matByName.mat_jar_moss) matByName.mat_jar_moss.color.set(p.moss);
    if (matByName.mat_acorn_nut) matByName.mat_acorn_nut.color.set(p.acornNut);
    if (matByName.mat_acorn_cap) matByName.mat_acorn_cap.color.set(p.acornCap);
    if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(p.ribbon);
    if (matByName.mat_jar_firefly) {
      matByName.mat_jar_firefly.color.set(gHex);
      setDayEmissive(matByName.mat_jar_firefly, gHex, 0.22);
      setNightEmissive(matByName.mat_jar_firefly, gHex, 1.55);
    }
  });

  // 1. Turned Oak Coaster Plinth & Brass Trim
  const coasterProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.008 * S],
    [L.rBase, L.basePadH * 0.72],
    [L.rBase * 0.96, L.basePadH + 0.008 * S],
    [L.rJar * 0.93, L.basePadH + 0.008 * S],
    [L.rJar * 0.90, L.jarBotY],
    [0, L.jarBotY]
  ];
  const coasterGeo = makeLatheProfile(coasterProfile, lodSeg(24, 14), null, 38);
  const coasterMesh = markNamedPart(makeMesh('jar_coaster_base', coasterGeo, matWood));
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBase * 0.995, 0.0065 * S, 8, lodSeg(24, 14));
  const baseRing = makeMesh('jar_base_brass_ring', baseRingGeo, matBrass);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.set(0, L.basePadH * 0.48, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const stud = makeMesh(`jar_base_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * L.rBase * 0.985, L.basePadH * 0.48, Math.sin(ang) * L.rBase * 0.985);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('jar_base_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.basePadH * 0.54, L.rBase - 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF4DF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8F5B34';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4A2E1A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SQUIRREL JAR', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('jar_front_label', plaqueMesh, matLabelDecal, [0.128 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 2. Woodland Moss Bed & Optional Forest Floor Details
  const mossBedGeo = makeSmoothBlob(L.rInner * 0.91, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const mossBed = markNamedPart(makeMesh('jar_moss_bed', mossBedGeo, matMoss));
  mossBed.position.set(0, L.jarBotY + 0.036 * S, 0);
  animGroup.add(mossBed);
  mossBedGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rInner * 0.34, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.15, scaleY: 0.52, scaleZ: 0.95, seed: 23
  });
  const mossLeft = makeMesh('jar_moss_mound_l', moundGeo, matMoss);
  mossLeft.position.set(L.rInner * 0.44, L.mossTopY - 0.012 * S, -L.rInner * 0.14);
  mossLeft.rotation.y = 0.4;
  animGroup.add(mossLeft);
  const mossRight = makeMesh('jar_moss_mound_r', moundGeo, matMoss);
  mossRight.position.set(-L.rInner * 0.42, L.mossTopY - 0.014 * S, L.rInner * 0.18);
  mossRight.rotation.y = -0.5;
  animGroup.add(mossRight);
  moundGeo.dispose();

  const makeAcornPair = (prefix, rA, pos, rot) => {
    const nutProfile = [
      [0, -rA * 1.15],
      [rA * 0.48, -rA * 0.85],
      [rA * 0.86, -rA * 0.25],
      [rA * 0.92, rA * 0.35],
      [rA * 0.72, rA * 0.72],
      [0, rA * 0.75]
    ];
    const capProfile = [
      [0, rA * 0.32],
      [rA * 1.04, rA * 0.36],
      [rA * 1.06, rA * 0.62],
      [rA * 0.82, rA * 0.96],
      [rA * 0.24, rA * 1.14],
      [rA * 0.16, rA * 1.48],
      [0, rA * 1.52]
    ];
    const nutGeo = makeLatheProfile(nutProfile, 12, null, 35);
    const capGeo = makeLatheProfile(capProfile, 12, null, 35);
    const g = new THREE.Group();
    g.name = `${prefix}_group`;
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(rot[0], rot[1], rot[2]);
    g.add(makeMesh(`${prefix}_nut`, nutGeo, matAcornNut));
    g.add(makeMesh(`${prefix}_cap`, capGeo, matAcornCap));
    animGroup.add(g);
    nutGeo.dispose();
    capGeo.dispose();
    return g;
  };

  if (L.hasForestFloor) {
    const mushStemGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.010 * S, 0.024 * S], [0.008 * S, 0.044 * S], [0, 0.046 * S]
    ], 10);
    const mushCapGeo = makeLatheProfile([
      [0, 0.036 * S], [0.026 * S, 0.038 * S], [0.028 * S, 0.048 * S], [0.018 * S, 0.062 * S], [0, 0.068 * S]
    ], 12);
    for (const [mIdx, mx, mz, mSc, tiltZ] of [
      [1, L.rInner * 0.50, L.rInner * 0.24, 1.05, 0.12],
      [2, L.rInner * 0.58, -L.rInner * 0.06, 0.78, -0.14]
    ]) {
      const mGroup = new THREE.Group();
      mGroup.name = `jar_toadstool_${mIdx}`;
      mGroup.position.set(mx, L.mossTopY - 0.010 * S, mz);
      mGroup.rotation.set(0.06 * mIdx, mIdx * 0.8, tiltZ);
      const st = makeMesh(`jar_mushroom_stem_${mIdx}`, mushStemGeo, matBelly);
      const cp = makeMesh(`jar_mushroom_cap_${mIdx}`, mushCapGeo, matRibbon);
      st.scale.setScalar(mSc);
      cp.scale.setScalar(mSc);
      mGroup.add(st, cp);
      animGroup.add(mGroup);
    }
    mushStemGeo.dispose();
    mushCapGeo.dispose();

    makeAcornPair('jar_floor_acorn_1', 0.020 * S, [-L.rInner * 0.48, L.mossTopY + 0.014 * S, L.rInner * 0.26], [0.55, 0.4, -0.65]);
    makeAcornPair('jar_floor_acorn_2', 0.017 * S, [-L.rInner * 0.54, L.mossTopY + 0.012 * S, -L.rInner * 0.12], [-0.4, 1.1, 0.75]);

    const twigPts = [
      [-L.rInner * 0.42, L.mossTopY - 0.016 * S, -L.rInner * 0.26],
      [-L.rInner * 0.52, L.mossTopY + 0.085 * S, -L.rInner * 0.28],
      [-L.rInner * 0.46, L.mossTopY + 0.195 * S, -L.rInner * 0.16],
      [-L.rInner * 0.34, L.mossTopY + 0.265 * S, -L.rInner * 0.05]
    ];
    const twigGeo = makeTaperedTube(twigPts, [0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S], 12, 8);
    const twigMesh = markNamedPart(makeMesh('jar_woodland_twig', twigGeo, matAcornCap));
    animGroup.add(twigMesh);
    twigGeo.dispose();

    const leafPts = [[0, 0], [0.014 * S, 0.012 * S], [0.012 * S, 0.032 * S], [0, 0.044 * S], [-0.012 * S, 0.032 * S], [-0.014 * S, 0.012 * S]];
    const leafGeo = makeBeveledExtrude(leafPts, 0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
    for (const [lfIdx, lp, lr] of [
      [1, [-L.rInner * 0.47, L.mossTopY + 0.185 * S, -L.rInner * 0.17], [0.35, 0.8, 0.55]],
      [2, [-L.rInner * 0.35, L.mossTopY + 0.258 * S, -L.rInner * 0.06], [0.25, -0.5, -0.45]]
    ]) {
      const leaf = makeMesh(`jar_twig_leaf_${lfIdx}`, leafGeo, matMoss);
      leaf.position.set(lp[0], lp[1], lp[2]);
      leaf.rotation.set(lr[0], lr[1], lr[2]);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // Firefly Lantern Orbs (1 perched on twig/moss + floating orbs with allowFloat)
  const ffGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 1)));
  const ffCoords = L.hasForestFloor
    ? [
        [1, -L.rInner * 0.33, L.mossTopY + 0.275 * S, -L.rInner * 0.04, false],
        [2, L.rInner * 0.36, L.mossTopY + 0.24 * S, L.rInner * 0.18, true],
        [3, 0.06 * S, L.mossTopY + 0.31 * S, -L.rInner * 0.24, true]
      ]
    : [
        [1, L.rInner * 0.34, L.mossTopY + 0.24 * S, L.rInner * 0.16, true]
      ];
  for (const [fi, fx, fy, fz, isFloat] of ffCoords) {
    const ff = makeMesh(`jar_firefly_${fi}`, ffGeo, matFirefly, false);
    ff.position.set(fx, fy, fz);
    if (isFloat) ff.userData.allowFloat = true;
    animGroup.add(ff);
  }
  ffGeo.dispose();

  // 3. Sculpted Vinyl-Chibi Squirrel Figurine (seated inside jar, facing +Z)
  const sq = L.sqScale;
  const torsoProfile = [
    [0, 0],
    [0.34 * sq, 0.03 * sq],
    [0.42 * sq, 0.18 * sq],
    [0.39 * sq, 0.36 * sq],
    [0.31 * sq, 0.52 * sq],
    [0.24 * sq, 0.62 * sq],
    [0, 0.66 * sq]
  ];
  const sqTorsoGeo = makeLatheProfile(torsoProfile, lodSeg(18, 12), [0.96, 1.0, 1.04]);
  const sqTorso = markNamedPart(makeMesh('squirrel_torso', sqTorsoGeo, matFur));
  sqTorso.position.set(0, L.mossTopY - 0.014 * S, 0.02 * sq);
  animGroup.add(sqTorso);
  sqTorsoGeo.dispose();

  const bellyGeo = makeSmoothBlob(0.28 * sq, {
    wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.65, seed: 3
  });
  const sqBelly = makeMesh('squirrel_belly_patch', bellyGeo, matBelly);
  sqBelly.position.set(0, L.mossTopY + 0.25 * sq, 0.25 * sq);
  animGroup.add(sqBelly);
  bellyGeo.dispose();

  const sqHeadGeo = makeVinylHead(L.sqHeadH, lodSeg(18, 12));
  const sqHead = markNamedPart(makeMesh('squirrel_head', sqHeadGeo, matFur));
  sqHead.position.set(0, L.sqHeadY, 0.05 * sq);
  sqHead.rotation.set(0.05, 0.04, -0.04);
  animGroup.add(sqHead);
  sqHeadGeo.dispose();

  const cheekGeo = makeSmoothBlob(0.145 * sq, {
    wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.92, seed: 5
  });
  for (const sgn of [-1, 1]) {
    const ch = makeMesh(`squirrel_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBelly);
    ch.position.set(sgn * 0.18 * sq, L.sqHeadY - 0.06 * sq, 0.27 * sq);
    animGroup.add(ch);
  }
  cheekGeo.dispose();

  const snoutGeo = makeSmoothBlob(0.11 * sq, {
    wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.1, scaleY: 0.78, scaleZ: 1.05, seed: 9
  });
  const snout = makeMesh('squirrel_muzzle', snoutGeo, matBelly);
  snout.position.set(0, L.sqHeadY - 0.035 * sq, 0.34 * sq);
  animGroup.add(snout);
  snoutGeo.dispose();

  const noseGeo = makeSmoothBlob(0.044 * sq, {
    wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.9, seed: 12
  });
  const sqNose = makeMesh('squirrel_nose', noseGeo, matNose);
  sqNose.position.set(0, L.sqHeadY - 0.005 * sq, 0.43 * sq);
  animGroup.add(sqNose);
  noseGeo.dispose();

  for (const sgn of [-1, 1]) {
    const eyeRes = buildStylizedEye(`squirrel_eye_${sgn > 0 ? 'l' : 'r'}`, {
      radius: 0.088 * sq,
      irisColor: '#2B1E18',
      scleraColor: '#FFF9F0',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(sgn * 0.145 * sq, L.sqHeadY + 0.045 * sq, 0.30 * sq);
    eyeRes.group.rotation.set(-0.04, sgn * 0.26, 0);
    animGroup.add(eyeRes.group);
  }

  const earOuterGeo = makeLatheProfile([
    [0, 0], [0.085 * sq, 0.04 * sq], [0.095 * sq, 0.14 * sq], [0.055 * sq, 0.24 * sq], [0, 0.28 * sq]
  ], 10, [1.0, 1.0, 0.52]);
  const earInnerGeo = makeLatheProfile([
    [0, 0], [0.052 * sq, 0.03 * sq], [0.056 * sq, 0.12 * sq], [0.028 * sq, 0.19 * sq], [0, 0.21 * sq]
  ], 8, [1.0, 1.0, 0.45]);
  for (const [sgn, tiltExtra] of [[1, 0.08], [-1, -0.02]]) {
    const earG = new THREE.Group();
    earG.name = `squirrel_ear_${sgn > 0 ? 'l' : 'r'}`;
    earG.position.set(sgn * 0.185 * sq, L.sqHeadY + 0.21 * sq, 0.02 * sq);
    earG.rotation.set(-0.12, sgn * 0.22, -sgn * (0.28 + tiltExtra));
    earG.add(makeMesh(`squirrel_ear_outer_${sgn > 0 ? 'l' : 'r'}`, earOuterGeo, matFur));
    const inn = makeMesh(`squirrel_ear_inner_${sgn > 0 ? 'l' : 'r'}`, earInnerGeo, matBelly);
    inn.position.set(0, 0.025 * sq, 0.028 * sq);
    earG.add(inn);
    animGroup.add(earG);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Cozy Scarf Around Squirrel Neck (Asymmetric Hero Accent)
  const scarfRingPts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    scarfRingPts.push([Math.cos(a) * 0.255 * sq, L.mossTopY + 0.56 * sq, 0.04 * sq + Math.sin(a) * 0.245 * sq]);
  }
  const scarfRingGeo = makeTaperedTube(scarfRingPts, 0.052 * sq, 18, 8, { closed: true });
  const scarfRing = markNamedPart(makeMesh('squirrel_scarf_ring', scarfRingGeo, matRibbon));
  animGroup.add(scarfRing);
  scarfRingGeo.dispose();

  const scarfTailGeo = makeTaperedTube([
    [0.19 * sq, L.mossTopY + 0.55 * sq, 0.16 * sq],
    [0.25 * sq, L.mossTopY + 0.42 * sq, 0.22 * sq],
    [0.28 * sq, L.mossTopY + 0.28 * sq, 0.24 * sq]
  ], [0.045 * sq, 0.052 * sq, 0.058 * sq], 8, 6, { profile: 'ribbon', aspect: 0.42 });
  const scarfTail = makeMesh('squirrel_scarf_tail', scarfTailGeo, matRibbon);
  animGroup.add(scarfTail);
  scarfTailGeo.dispose();

  // Forepaws Cradling Oversized Hero Acorn + Seated Hind Feet
  for (const sgn of [-1, 1]) {
    const armGeo = makeTaperedTube([
      [sgn * 0.27 * sq, L.mossTopY + 0.44 * sq, 0.08 * sq],
      [sgn * 0.26 * sq, L.mossTopY + 0.34 * sq, 0.26 * sq],
      [sgn * 0.13 * sq, L.mossTopY + 0.30 * sq, 0.39 * sq]
    ], [0.085 * sq, 0.075 * sq, 0.068 * sq], 10, 8);
    animGroup.add(makeMesh(`squirrel_arm_${sgn > 0 ? 'l' : 'r'}`, armGeo, matFur));
    armGeo.dispose();

    const footGeo = makeSmoothBlob(0.115 * sq, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 0.85, scaleY: 0.62, scaleZ: 1.38, seed: 15 + sgn
    });
    const foot = makeMesh(`squirrel_foot_${sgn > 0 ? 'l' : 'r'}`, footGeo, matFur);
    foot.position.set(sgn * 0.21 * sq, L.mossTopY + 0.04 * sq, 0.28 * sq);
    foot.rotation.y = sgn * 0.28;
    animGroup.add(foot);
    footGeo.dispose();
  }

  makeAcornPair('squirrel_hero_acorn', 0.145 * sq, [0, L.mossTopY + 0.31 * sq, 0.42 * sq], [0.22, 0.15, -0.18]);

  // Lush S-Curved Bushy Squirrel Tail (Back-3/4 Hero Focal)
  const tailPts = [
    [0, L.mossTopY + 0.14 * sq, -0.24 * sq],
    [0.02 * sq, L.mossTopY + 0.26 * sq, -0.56 * sq],
    [0.04 * sq, L.mossTopY + 0.64 * sq, -0.70 * sq],
    [0.02 * sq, L.mossTopY + 1.06 * sq, -0.64 * sq],
    [-0.02 * sq, L.mossTopY + 1.28 * sq, -0.44 * sq],
    [-0.03 * sq, L.mossTopY + 1.22 * sq, -0.26 * sq]
  ];
  const tailGeo = makeTaperedTube(
    tailPts,
    [0.12 * sq, 0.22 * sq, 0.31 * sq, 0.34 * sq, 0.25 * sq, 0.12 * sq],
    lodSeg(22, 14), lodSeg(12, 8),
    { normalHint: [0, 1, 0], aspect: 1.12 }
  );
  const sqTail = markNamedPart(makeMesh('squirrel_bushy_tail', tailGeo, matFur));
  animGroup.add(sqTail);
  tailGeo.dispose();

  const tailTipGeo = makeSmoothBlob(0.145 * sq, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 0.95, scaleY: 0.92, scaleZ: 1.05, seed: 31
  });
  const sqTailTip = makeMesh('squirrel_tail_fluff', tailTipGeo, matBelly);
  sqTailTip.position.set(-0.03 * sq, L.mossTopY + 1.22 * sq, -0.24 * sq);
  animGroup.add(sqTailTip);
  tailTipGeo.dispose();

  // 4. Crystal Glass Jar Body & Brass Bail-Wire Collar Hardware
  const jarProfile = [
    [0, L.jarBotY],
    [L.rJar * 0.86, L.jarBotY],
    [L.rJar * 0.97, L.jarBotY + 0.028 * S],
    [L.rJar, L.jarBotY + 0.085 * S],
    [L.rJar, L.jarBotY + L.jarBodyH * 0.72],
    [L.rJar * 0.94, L.jarBotY + L.jarBodyH * 0.88],
    [L.rNeck * 1.04, L.jarBotY + L.jarBodyH],
    [L.rNeck, L.jarBotY + L.jarBodyH + L.neckH * 0.35],
    [L.rNeck, L.lipY - 0.018 * S],
    [L.rNeck + 0.012 * S, L.lipY - 0.008 * S],
    [L.rNeck + 0.010 * S, L.lipY],
    [L.rNeck - 0.012 * S, L.lipY],
    [L.rNeck - 0.014 * S, L.lipY - 0.016 * S]
  ];
  const glassGeo = makeLatheProfile(jarProfile, lodSeg(28, 18), null, 45);
  const glassMesh = markNamedPart(makeMesh('jar_glass_body', glassGeo, matGlass, false));
  glassMesh.receiveShadow = false;
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const neckCollarY = L.lipY - L.neckH * 0.44;
  const collarGeo = new THREE.TorusGeometry(L.rNeck + 0.006 * S, 0.0075 * S, 8, lodSeg(24, 14));
  const neckCollar = markNamedPart(makeMesh('jar_neck_brass_band', collarGeo, matBrass));
  neckCollar.rotation.x = Math.PI / 2;
  neckCollar.position.set(0, neckCollarY, 0);
  animGroup.add(neckCollar);
  collarGeo.dispose();

  // Rear Brass Hinge Knuckle (Bridges Neck Collar to lid_pivot)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckle = markNamedPart(makeMesh('jar_rear_hinge_knuckle', hingeKnuckleGeo, matBrass));
  hingeKnuckle.position.set(0, (neckCollarY + L.lidHingeY) * 0.5, -(L.rNeck + 0.011 * S));
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.072 * S, 8);
  const hingePin = makeMesh('jar_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Front Brass Bail-Clasp Latch Affordance (+Z)
  const latchMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const latchMount = markNamedPart(makeMesh('jar_front_clasp_mount', latchMountGeo, matBrass));
  latchMount.position.set(0, neckCollarY, L.rNeck + 0.010 * S);
  animGroup.add(latchMount);
  latchMountGeo.dispose();

  const bailLeverGeo = makeTaperedTube([
    [-0.024 * S, neckCollarY, L.rNeck + 0.016 * S],
    [-0.028 * S, neckCollarY - 0.055 * S, L.rNeck + 0.032 * S],
    [0, neckCollarY - 0.068 * S, L.rNeck + 0.036 * S],
    [0.028 * S, neckCollarY - 0.055 * S, L.rNeck + 0.032 * S],
    [0.024 * S, neckCollarY, L.rNeck + 0.016 * S]
  ], 0.0055 * S, 14, 6);
  const bailLever = makeMesh('jar_front_bail_lever', bailLeverGeo, matBrass);
  animGroup.add(bailLever);
  bailLeverGeo.dispose();

  // Asymmetric Side Hanging Brass Acorn Charm on Right Neck
  const charmLoopGeo = makeTaperedTube([
    [-L.rNeck - 0.006 * S, neckCollarY, 0.02 * S],
    [-L.rNeck - 0.018 * S, neckCollarY - 0.036 * S, 0.03 * S]
  ], 0.0038 * S, 6, 6);
  animGroup.add(makeMesh('jar_charm_cord', charmLoopGeo, matRibbon));
  charmLoopGeo.dispose();

  const charmTagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.022 * S], [0.018 * S, 0.022 * S], [0.022 * S, -0.014 * S], [0, -0.028 * S], [-0.022 * S, -0.014 * S]],
    0.007 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const charmTag = makeMesh('jar_side_charm_tag', charmTagGeo, matBrass);
  charmTag.position.set(-L.rNeck - 0.020 * S, neckCollarY - 0.052 * S, 0.03 * S);
  charmTag.rotation.z = 0.14 + (rand() - 0.5) * 0.04;
  animGroup.add(charmTag);
  charmTagGeo.dispose();

  // 5. Hinged Bail-Top Lid (Zeroed Rest Pose on lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const corkProfile = [
    [0, -0.032 * S],
    [L.rNeck * 0.80, -0.032 * S],
    [L.rNeck * 0.88, -0.002 * S],
    [L.rNeck * 0.90, 0.008 * S],
    [0, 0.008 * S]
  ];
  const corkGeo = makeLatheProfile(corkProfile, lodSeg(20, 12));
  const corkMesh = markNamedPart(makeMesh('jar_lid_cork', corkGeo, matCork));
  corkMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(corkMesh);
  corkGeo.dispose();

  const lidCapProfile = [
    [0, 0.002 * S],
    [L.rNeck + 0.014 * S, 0.002 * S],
    [L.rNeck + 0.018 * S, 0.014 * S],
    [L.rNeck + 0.012 * S, L.lidH * 0.78],
    [L.rNeck * 0.86, L.lidH],
    [0, L.lidH]
  ];
  const lidCapGeo = makeLatheProfile(lidCapProfile, lodSeg(24, 14), null, 38);
  const lidCapMesh = markNamedPart(makeMesh('jar_lid_cap', lidCapGeo, matWood));
  lidCapMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rNeck + 0.016 * S, 0.0065 * S, 8, lodSeg(24, 14));
  const lidRim = makeMesh('jar_lid_brass_rim', lidRimGeo, matBrass);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, 0.014 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Brass Wire Bail Arch Over Lid + Acorn Finial Knob
  for (const sgn of [-1, 1]) {
    const wireGeo = makeTaperedTube([
      [sgn * 0.026 * S, 0, 0],
      [sgn * (L.rNeck * 0.62), L.lidH + 0.010 * S, lidCenterZ * 0.45],
      [sgn * (L.rNeck * 0.62), L.lidH + 0.010 * S, lidCenterZ * 1.48],
      [sgn * 0.022 * S, 0.006 * S, lidCenterZ * 2.02]
    ], 0.0052 * S, 14, 6);
    lidOffset.add(makeMesh(`jar_lid_wire_${sgn > 0 ? 'l' : 'r'}`, wireGeo, matBrass));
    wireGeo.dispose();
  }

  const finialGeo = makeLatheProfile([
    [0, L.lidH - 0.004 * S],
    [0.026 * S, L.lidH - 0.004 * S],
    [0.018 * S, L.lidH + 0.008 * S],
    [0.028 * S, L.lidH + 0.024 * S],
    [0.022 * S, L.lidH + 0.038 * S],
    [0.008 * S, L.lidH + 0.048 * S],
    [0, L.lidH + 0.052 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('jar_lid_acorn_finial', finialGeo, matBrass));
  finialMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  // 6. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.mossTopY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.052 * S, lidCenterZ], [0, 0, 0], {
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