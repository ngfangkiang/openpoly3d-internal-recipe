// Asset: camel_saddle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Traditional Bedouin caravan camel saddle on a cedar display trestle with woven kilim blanket,
// twin leather panniers, brass stirrups, hinged rear supply coffer, and hanging desert lantern.

export const meta = {
  id: 'camel_saddle',
  name: 'Caravan Camel Saddle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'seatable_mount', 'customizable_colorway'],
  sceneTags: ['desert', 'camel', 'saddle', 'caravan', 'camping', 'outdoor', 'arabian', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Tufted central saddle cushion for mounting a rider or small travel pack',
    interior_socket: 'Inside the rear hinged supply coffer for desert maps, relics, or pickups',
    top_stack: 'Top of the rear supply coffer lid for stacking small caravan props',
    slot_1: 'Front-left brass hook mount for hanging a desert lantern or travel charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bedouin_crimson',
      options: ['bedouin_crimson', 'sahara_indigo', 'oasis_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    saddleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasCaravanGear: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bedouin Crimson Saddle',
      values: { colorway: 'bedouin_crimson', accentColor: '', saddleLength: 1.05, hasCaravanGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Indigo Saddle',
      values: { colorway: 'sahara_indigo', accentColor: '', saddleLength: 0.85, hasCaravanGear: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Oasis Caravan Rig',
      values: { colorway: 'oasis_emerald', accentColor: '', saddleLength: 1.25, hasCaravanGear: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Desert Camp',
      values: { colorway: 'sahara_indigo', accentColor: '#00E5FF', saddleLength: 1.10, hasCaravanGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Racing Rahla',
      values: { colorway: 'oasis_emerald', accentColor: '#FFAA33', saddleLength: 1.15, hasCaravanGear: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desert_caravan_lantern',
    'bedouin_water_canteen',
    'woven_kilim_bedroll',
    'wooden_saddle_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bedouin_crimson', 'sahara_indigo', 'oasis_emerald'], 'bedouin_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const saddleLength = clamp(options.saddleLength, 0.85, 1.25, 1.05);
  const hasCaravanGear = options.hasCaravanGear !== undefined ? Boolean(options.hasCaravanGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, saddleLength, hasCaravanGear, openAmount, nightMode, scale: scaleVal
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
    bedouin_crimson: { wood: '#8E5A32', darkWood: '#5E391E', cloth: '#B8343C', trimCloth: '#E8C47A', leather: '#6E4226', brass: '#D4A24C', iron: '#3C424C', glow: '#FF9E2C' },
    sahara_indigo:   { wood: '#664228', darkWood: '#442A18', cloth: '#2E4F8F', trimCloth: '#E2C285', leather: '#7A4B2A', brass: '#E0B14A', iron: '#343B46', glow: '#00E5FF' },
    oasis_emerald:   { wood: '#A26E3C', darkWood: '#6A4422', cloth: '#2E7D5B', trimCloth: '#F2D28B', leather: '#52321E', brass: '#CE8C44', iron: '#3A4048', glow: '#FFAA33' }
  };
  const pal = PALETTES[colorway] || PALETTES.bedouin_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = saddleLength * S;
  const halfLen = len * 0.5;
  const runnerH = 0.044 * S;
  const runnerX = 0.25 * S;
  const runnerLen = Math.min(len * 0.74, 0.84 * S);
  const ridgeY = 0.28 * S;
  const barY = 0.35 * S;
  const treeHalfW = 0.21 * S;
  const blanketHalfW = 0.34 * S;
  const blanketLen = len * 0.82;
  const seatZ = 0.05 * S;
  const seatW = 0.42 * S;
  const seatH = 0.11 * S;
  const seatD = len * 0.36;
  const seatTopY = barY + seatH + 0.02 * S;
  const frontArchZ = seatZ + seatD * 0.5 + 0.035 * S;
  const rearArchZ = seatZ - seatD * 0.5 - 0.035 * S;
  const cofferW = 0.34 * S;
  const cofferH = 0.145 * S;
  const cofferD = 0.22 * S;
  const cofferLidH = 0.048 * S;
  const cofferArchH = 0.042 * S;
  const cofferBaseY = barY + 0.015 * S;
  const cofferZ = rearArchZ - cofferD * 0.5 - 0.055 * S;
  const lidHingeY = cofferBaseY + cofferH;
  const lidHingeZ = cofferZ - cofferD * 0.5;
  const L = strictLayout({
    S, len, halfLen, runnerH, runnerX, runnerLen, ridgeY, barY, treeHalfW,
    blanketHalfW, blanketLen, seatZ, seatW, seatH, seatD, seatTopY,
    frontArchZ, rearArchZ, cofferW, cofferH, cofferD, cofferLidH, cofferArchH,
    cofferBaseY, cofferZ, lidHingeY, lidHingeZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matWood = makeMat('mat_saddle_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matDarkWood = makeMat('mat_saddle_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
  const matCloth = makeMat('mat_kilim_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matTrimCloth = makeMat('mat_kilim_trim', 'secondary_trim', { color: pal.trimCloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
  const matLeather = makeMat('mat_saddle_leather', 'primary_surface', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
  const matBrass = makeMat('mat_saddle_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_saddle_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_desert_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bedouin_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_saddle_wood) matByName.mat_saddle_wood.color.set(p.wood);
    if (matByName.mat_saddle_dark_wood) matByName.mat_saddle_dark_wood.color.set(p.darkWood);
    if (matByName.mat_kilim_cloth) matByName.mat_kilim_cloth.color.set(p.cloth);
    if (matByName.mat_kilim_trim) matByName.mat_kilim_trim.color.set(p.trimCloth);
    if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
    if (matByName.mat_saddle_brass) matByName.mat_saddle_brass.color.set(p.brass);
    if (matByName.mat_saddle_iron) matByName.mat_saddle_iron.color.set(p.iron);
    if (matByName.mat_desert_glow) {
      matByName.mat_desert_glow.color.set(gHex);
      setDayEmissive(matByName.mat_desert_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_desert_glow, gHex, 1.45);
    }
  });

  // 1. Low cedar display trestle stand (grounded at y = 0)
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.runnerH, L.runnerLen, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const runner = markNamedPart(makeMesh(`stand_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matDarkWood));
    runner.position.set(sx * L.runnerX, L.runnerH * 0.5, -0.02 * S);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerX * 2 + 0.02 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, smooth));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const st = makeMesh(`stand_stretcher_${tag}`, stretcherGeo, matDarkWood);
    st.position.set(0, L.runnerH + 0.016 * S, -0.02 * S + sz * (L.runnerLen * 0.36));
    animGroup.add(st);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `stand_post_${sx > 0 ? 'l' : 'r'}_${tag}`,
        [sx * L.runnerX, L.runnerH * 0.65, -0.02 * S + sz * (L.runnerLen * 0.34)],
        [sx * (L.treeHalfW * 0.72), L.ridgeY + 0.01 * S, -0.02 * S + sz * (L.runnerLen * 0.30)],
        [0.026 * S, 0.022 * S],
        matDarkWood,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  stretcherGeo.dispose();

  const ridgeBeamGeo = makeRoundedBox(L.treeHalfW * 1.55, 0.052 * S, L.runnerLen * 0.88, 0.014 * S, 2, smooth);
  const ridgeBeam = makeMesh('stand_ridge_beam', ridgeBeamGeo, matDarkWood);
  ridgeBeam.position.set(0, L.ridgeY, -0.02 * S);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  // 2. Arched woven kilim saddle blanket (thick lofted U-drape)
  const blanketProfile = [
    [-L.blanketHalfW, 0.15 * S],
    [-L.blanketHalfW * 0.92, 0.28 * S],
    [-L.treeHalfW * 0.95, L.barY + 0.005 * S],
    [0, L.barY + 0.032 * S],
    [L.treeHalfW * 0.95, L.barY + 0.005 * S],
    [L.blanketHalfW * 0.92, 0.28 * S],
    [L.blanketHalfW, 0.15 * S],
    [L.blanketHalfW - 0.03 * S, 0.145 * S],
    [L.blanketHalfW * 0.84, 0.265 * S],
    [L.treeHalfW * 0.82, L.barY - 0.022 * S],
    [0, L.barY + 0.002 * S],
    [-L.treeHalfW * 0.82, L.barY - 0.022 * S],
    [-L.blanketHalfW * 0.84, 0.265 * S],
    [-L.blanketHalfW + 0.03 * S, 0.145 * S]
  ];
  const blanketGeo = makeLoftSurface(
    [[0, 0, -L.blanketLen * 0.5 - 0.02 * S], [0, 0, L.blanketLen * 0.5 - 0.02 * S]],
    [
      { t: 0.0, profile: blanketProfile, scale: 0.98 },
      { t: 0.5, profile: blanketProfile, scale: 1.01 },
      { t: 1.0, profile: blanketProfile, scale: 0.98 }
    ],
    { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const blanketMesh = markNamedPart(makeMesh('kilim_blanket', blanketGeo, matCloth));
  animGroup.add(blanketMesh);
  blanketGeo.dispose();

  // Kilim lower trim strips + chunky stylized tassels
  const trimStripGeo = makeRoundedBox(0.022 * S, 0.032 * S, L.blanketLen * 0.96, 0.006 * S, 1, smooth);
  const tasselGeo = makeLatheProfile([
    [0, -0.042 * S], [0.013 * S, -0.032 * S], [0.009 * S, -0.008 * S], [0.011 * S, 0.004 * S], [0, 0.008 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`kilim_trim_${sx > 0 ? 'l' : 'r'}`, trimStripGeo, matTrimCloth);
    strip.position.set(sx * (L.blanketHalfW - 0.006 * S), 0.165 * S, -0.02 * S);
    animGroup.add(strip);

    for (let ti = 0; ti < 5; ti++) {
      const tz = -0.02 * S + (ti - 2) * (L.blanketLen * 0.20);
      const tassel = makeMesh(`kilim_tassel_${sx > 0 ? 'l' : 'r'}_${ti + 1}`, tasselGeo, matTrimCloth);
      tassel.position.set(sx * (L.blanketHalfW - 0.004 * S), 0.148 * S, tz);
      tassel.rotation.z = sx * (0.08 + (rand() - 0.5) * 0.06);
      animGroup.add(tassel);
    }
  }
  trimStripGeo.dispose();
  tasselGeo.dispose();

  // 3. Sculpted cedar saddle tree (side rails + high front pommel & rear cantle arches)
  const railLen = L.len * 0.88;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, railLen, 0.014 * S, 2, smooth));
  const brassCapGeo = makeLatheProfile([
    [0, -0.012 * S], [0.028 * S, -0.008 * S], [0.024 * S, 0.012 * S], [0, 0.018 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`saddle_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWood));
    rail.position.set(sx * L.treeHalfW, L.barY + 0.016 * S, -0.04 * S);
    animGroup.add(rail);

    for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
      const cap = makeMesh(`rail_cap_${sx > 0 ? 'l' : 'r'}_${endTag}`, brassCapGeo, matBrass);
      cap.rotation.x = sz * Math.PI * 0.5;
      cap.position.set(sx * L.treeHalfW, L.barY + 0.016 * S, -0.04 * S + sz * (railLen * 0.5 + 0.004 * S));
      animGroup.add(cap);
    }
  }
  railGeo.dispose();
  brassCapGeo.dispose();

  // Front pommel arch + tall curved Bedouin horn with brass finial
  const frontArchGeo = makeTaperedTube([
    [-L.treeHalfW, L.barY + 0.01 * S, L.frontArchZ],
    [-L.treeHalfW * 0.58, L.barY + 0.13 * S, L.frontArchZ + 0.015 * S],
    [0, L.barY + 0.18 * S, L.frontArchZ + 0.025 * S],
    [L.treeHalfW * 0.58, L.barY + 0.13 * S, L.frontArchZ + 0.015 * S],
    [L.treeHalfW, L.barY + 0.01 * S, L.frontArchZ]
  ], [0.028 * S, 0.032 * S, 0.036 * S, 0.032 * S, 0.028 * S], 16, 10);
  const frontArch = markNamedPart(makeMesh('pommel_arch', frontArchGeo, matWood));
  animGroup.add(frontArch);
  frontArchGeo.dispose();

  const pommelHornGeo = makeTaperedTube([
    [0, L.barY + 0.15 * S, L.frontArchZ + 0.02 * S],
    [0, L.barY + 0.28 * S, L.frontArchZ + 0.055 * S],
    [0, L.barY + 0.39 * S, L.frontArchZ + 0.075 * S]
  ], [0.042 * S, 0.032 * S, 0.024 * S], 10, 10);
  const pommelHorn = markNamedPart(makeMesh('pommel_horn', pommelHornGeo, matWood));
  animGroup.add(pommelHorn);
  pommelHornGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, -0.018 * S], [0.030 * S, -0.014 * S], [0.022 * S, 0.005 * S],
    [0.036 * S, 0.028 * S], [0.028 * S, 0.052 * S], [0.010 * S, 0.068 * S], [0, 0.074 * S]
  ], 12);
  const pommelFinial = markNamedPart(makeMesh('pommel_finial', finialGeo, matBrass));
  pommelFinial.position.set(0, L.barY + 0.385 * S, L.frontArchZ + 0.075 * S);
  pommelFinial.rotation.x = 0.14;
  animGroup.add(pommelFinial);

  // Rear cantle arch + tall curved horn with brass finial
  const rearArchGeo = makeTaperedTube([
    [-L.treeHalfW, L.barY + 0.01 * S, L.rearArchZ],
    [-L.treeHalfW * 0.58, L.barY + 0.14 * S, L.rearArchZ - 0.012 * S],
    [0, L.barY + 0.19 * S, L.rearArchZ - 0.02 * S],
    [L.treeHalfW * 0.58, L.barY + 0.14 * S, L.rearArchZ - 0.012 * S],
    [L.treeHalfW, L.barY + 0.01 * S, L.rearArchZ]
  ], [0.028 * S, 0.032 * S, 0.036 * S, 0.032 * S, 0.028 * S], 16, 10);
  const rearArch = markNamedPart(makeMesh('cantle_arch', rearArchGeo, matWood));
  animGroup.add(rearArch);
  rearArchGeo.dispose();

  const cantleHornGeo = makeTaperedTube([
    [0, L.barY + 0.16 * S, L.rearArchZ - 0.015 * S],
    [0, L.barY + 0.27 * S, L.rearArchZ - 0.035 * S],
    [0, L.barY + 0.36 * S, L.rearArchZ - 0.045 * S]
  ], [0.040 * S, 0.030 * S, 0.022 * S], 10, 10);
  const cantleHorn = markNamedPart(makeMesh('cantle_horn', cantleHornGeo, matWood));
  animGroup.add(cantleHorn);
  cantleHornGeo.dispose();

  const cantleFinial = makeMesh('cantle_finial', finialGeo, matBrass);
  cantleFinial.position.set(0, L.barY + 0.355 * S, L.rearArchZ - 0.045 * S);
  cantleFinial.rotation.x = -0.10;
  animGroup.add(cantleFinial);
  finialGeo.dispose();

  // 4. Plush tufted saddle seat cushion + bolsters
  const seatGeo = makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.038 * S, 3, smooth, 0.94);
  const seatMesh = markNamedPart(makeMesh('saddle_seat_cushion', seatGeo, matLeather));
  seatMesh.position.set(0, L.barY + L.seatH * 0.5 + 0.015 * S, L.seatZ);
  animGroup.add(seatMesh);
  seatGeo.dispose();

  const seatPadGeo = makeRoundedBox(L.seatW * 0.80, 0.036 * S, L.seatD * 0.78, 0.016 * S, 2, smooth);
  const seatPad = makeMesh('saddle_seat_kilim_pad', seatPadGeo, matCloth);
  seatPad.position.set(0, L.seatTopY - 0.008 * S, L.seatZ);
  animGroup.add(seatPad);
  seatPadGeo.dispose();

  const rStud = 0.011 * S;
  const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`seat_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (L.seatW * 0.42), L.barY + L.seatH * 0.65 + 0.015 * S, L.seatZ + sz * (L.seatD * 0.42));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  // 5. Twin sculpted leather side panniers (saddlebags) + brass buckles + kilim decal
  const bagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.21 * S, 0.28 * S, 0.022 * S, 2, smooth, 0.92));
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.12 * S, 0.295 * S, 0.010 * S, 2, smooth));
  const strapGeo = makeRoundedBox(0.018 * S, 0.18 * S, 0.030 * S, 0.005 * S, 1, 2.8);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.040 * S, 0.006 * S, 1, 3.0));

  const matKilimDecal = makeCanvasDecal('mat_saddle_kilim_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#5A321C',
      primaryColor: '#E8C47A',
      accentColor: '#C93B4B'
    });
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.14 });

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bagX = sx * (L.blanketHalfW + 0.035 * S);
    const bagY = 0.245 * S;
    const bag = markNamedPart(makeMesh(`saddlebag_${sideTag}`, bagGeo, matLeather));
    bag.position.set(bagX, bagY, L.seatZ - 0.02 * S);
    bag.rotation.z = sx * -0.09;
    animGroup.add(bag);

    const flap = makeMesh(`saddlebag_flap_${sideTag}`, flapGeo, matLeather);
    flap.position.set(bagX + sx * 0.052 * S, bagY + 0.048 * S, L.seatZ - 0.02 * S);
    flap.rotation.z = sx * -0.09;
    animGroup.add(flap);

    for (const [si, oz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const strap = makeMesh(`saddlebag_strap_${sideTag}_${si}`, strapGeo, matDarkWood);
      strap.position.set(bagX + sx * 0.062 * S, bagY + 0.015 * S, L.seatZ - 0.02 * S + oz);
      strap.rotation.z = sx * -0.09;
      animGroup.add(strap);

      const buckle = makeMesh(`saddlebag_buckle_${sideTag}_${si}`, buckleGeo, matBrass);
      buckle.position.set(bagX + sx * 0.068 * S, bagY - 0.02 * S, L.seatZ - 0.02 * S + oz);
      buckle.rotation.z = sx * -0.09;
      animGroup.add(buckle);
    }

    mountSurfaceDecal(`saddlebag_motif_${sideTag}`, bag, matKilimDecal, [0.11 * S, 0.10 * S], {
      face: sx > 0 ? '+x' : '-x',
      offsetUV: [0, -0.035 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  bagGeo.dispose(); flapGeo.dispose(); strapGeo.dispose(); buckleGeo.dispose();

  // 6. Hanging brass stirrups on leather stirrup leathers
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.096 * S, 0.005 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const stZ = L.frontArchZ - 0.06 * S;
    const strapCurve = makeTaperedTube([
      [sx * L.treeHalfW, L.barY + 0.01 * S, stZ],
      [sx * (L.blanketHalfW + 0.02 * S), 0.26 * S, stZ + 0.01 * S],
      [sx * (L.blanketHalfW + 0.035 * S), 0.155 * S, stZ + 0.015 * S]
    ], [0.018 * S, 0.017 * S, 0.016 * S], 10, 8, { profile: 'strap', aspect: 0.32, normalHint: [sx, 0, 0] });
    const stStrap = makeMesh(`stirrup_strap_${sideTag}`, strapCurve, matLeather);
    animGroup.add(stStrap);
    strapCurve.dispose();

    const stX = sx * (L.blanketHalfW + 0.035 * S);
    const ironCurve = makeTaperedTube([
      [stX, 0.158 * S, stZ + 0.015 * S],
      [stX, 0.132 * S, stZ + 0.058 * S],
      [stX, 0.068 * S, stZ + 0.052 * S],
      [stX, 0.062 * S, stZ + 0.015 * S],
      [stX, 0.068 * S, stZ - 0.022 * S],
      [stX, 0.132 * S, stZ - 0.028 * S],
      [stX, 0.158 * S, stZ + 0.015 * S]
    ], 0.010 * S, 16, 8, { closed: true });
    const stIron = markNamedPart(makeMesh(`stirrup_iron_${sideTag}`, ironCurve, matBrass));
    animGroup.add(stIron);
    ironCurve.dispose();

    const tread = makeMesh(`stirrup_tread_${sideTag}`, treadGeo, matIron);
    tread.position.set(stX, 0.060 * S, stZ + 0.015 * S);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  // 7. Rear hinged caravan supply coffer (hollow cavity + hollow vaulted lid on lid_pivot)
  const shelfGeo = makeRoundedBox(L.cofferW + 0.06 * S, 0.028 * S, L.cofferD + 0.06 * S, 0.008 * S, 1, smooth);
  const rearShelf = makeMesh('rear_coffer_shelf', shelfGeo, matDarkWood);
  rearShelf.position.set(0, L.cofferBaseY - 0.012 * S, L.cofferZ);
  animGroup.add(rearShelf);
  shelfGeo.dispose();

  const cofferBaseGeo = makeRecessedPanel(L.cofferW, L.cofferH, L.cofferD, 0.026 * S, L.cofferH * 0.72, 0.008 * S, { upAxis: '+y' });
  const cofferBase = markNamedPart(makeMesh('rear_coffer_base', cofferBaseGeo, matWood));
  cofferBase.position.set(0, L.cofferBaseY + L.cofferH * 0.5, L.cofferZ);
  animGroup.add(cofferBase);
  cofferBaseGeo.dispose();

  const lockShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.030 * S], [0.036 * S, 0.030 * S], [0.028 * S, -0.034 * S], [0, -0.048 * S], [-0.028 * S, -0.034 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const lockShield = makeMesh('coffer_lock_shield', lockShieldGeo, matBrass);
  lockShield.position.set(0, L.lidHingeY - 0.022 * S, L.cofferZ - L.cofferD * 0.5 - 0.006 * S);
  lockShield.rotation.y = Math.PI;
  animGroup.add(lockShield);
  lockShieldGeo.dispose();

  const lockGem = makeMesh('coffer_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matGlow, false);
  lockGem.position.set(0, L.lidHingeY - 0.022 * S, L.cofferZ - L.cofferD * 0.5 - 0.016 * S);
  animGroup.add(lockGem);

  // Zeroed lid_pivot at upper-rear rim (Z <= baseCenter.z); opens upward & backward around -X
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.cofferW, L.cofferW * 1.02, L.cofferLidH, L.cofferD, L.cofferD * 1.02, L.cofferArchH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('rear_coffer_lid', lidGeo, matLeather));
  lidMesh.position.set(0, L.cofferLidH * 0.5, L.cofferD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.032 * S, 0.034 * S, L.cofferLidH + 0.010 * S, L.cofferD + 0.016 * S, L.cofferD + 0.018 * S, L.cofferArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bi, bx] of [[1, -L.cofferW * 0.30], [2, L.cofferW * 0.30]]) {
    const band = makeMesh(`coffer_lid_band_${bi}`, lidBandGeo, matBrass);
    band.position.set(bx, L.cofferLidH * 0.5, L.cofferD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // 8. Caravan gear (structure knob: asymmetric brass lantern, bedroll, waterskin, interior scroll)
  if (hasCaravanGear) {
    // Interior map scroll + glowing desert compass inside the coffer cavity
    const scrollGeo = makeLatheProfile([
      [0, -0.095 * S], [0.024 * S, -0.095 * S], [0.026 * S, 0], [0.024 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const mapScroll = markNamedPart(makeMesh('coffer_map_scroll', scrollGeo, matTrimCloth));
    mapScroll.rotation.z = Math.PI * 0.5;
    mapScroll.rotation.y = 0.16;
    mapScroll.position.set(-0.02 * S, L.cofferBaseY + L.cofferH * 0.55, L.cofferZ + 0.02 * S);
    animGroup.add(mapScroll);
    scrollGeo.dispose();

    const compassCaseGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.034 * S, 0.012 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const compassCase = makeMesh('coffer_compass', compassCaseGeo, matBrass);
    compassCase.position.set(0.09 * S, L.cofferBaseY + L.cofferH * 0.32, L.cofferZ - 0.03 * S);
    animGroup.add(compassCase);
    compassCaseGeo.dispose();

    // Front-left (+X, +Z) hanging brass desert oil lantern
    const hookX = L.treeHalfW + 0.015 * S;
    const hookZ = L.frontArchZ + 0.055 * S;
    const hookGeo = makeTaperedTube([
      [hookX, L.barY + 0.02 * S, hookZ - 0.02 * S],
      [hookX + 0.075 * S, L.barY + 0.065 * S, hookZ + 0.025 * S],
      [hookX + 0.115 * S, L.barY + 0.045 * S, hookZ + 0.045 * S]
    ], [0.012 * S, 0.010 * S, 0.009 * S], 10, 8);
    const lanternHook = makeMesh('lantern_hook', hookGeo, matBrass);
    animGroup.add(lanternHook);
    hookGeo.dispose();

    const lanX = hookX + 0.115 * S;
    const lanTopY = L.barY + 0.035 * S;
    const lanZ = hookZ + 0.045 * S;

    const lanRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12), matBrass);
    lanRing.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanRing);

    const lanBodyGeo = makeLatheProfile([
      [0, -0.155 * S], [0.048 * S, -0.150 * S], [0.054 * S, -0.130 * S], [0.038 * S, -0.115 * S], [0, -0.112 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('desert_lantern_base', lanBodyGeo, matBrass));
    lanBase.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanBase);
    lanBodyGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, -0.045 * S], [0.052 * S, -0.042 * S], [0.036 * S, -0.018 * S], [0.014 * S, -0.005 * S], [0, 0.004 * S]
    ], 12);
    const lanCap = makeMesh('desert_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, -0.114 * S], [0.034 * S, -0.112 * S], [0.042 * S, -0.078 * S], [0.034 * S, -0.044 * S], [0, -0.042 * S]
    ], 12);
    const lanGlass = makeMesh('desert_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeFaceted(makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11 }));
    const lanFlame = markNamedPart(makeMesh('desert_lantern_flame', flameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanTopY - 0.078 * S, lanZ);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(ang) * 0.046 * S;
      const cz = Math.sin(ang) * 0.046 * S;
      makeStrutBetween(
        `lantern_cage_${ci + 1}`,
        [lanX + cx, lanTopY - 0.128 * S, lanZ + cz],
        [lanX + cx, lanTopY - 0.042 * S, lanZ + cz],
        0.005 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Front-right (-X, +Z) plump leather waterskin flask hanging from front rail
    const flaskX = -(L.treeHalfW + 0.095 * S);
    const flaskY = 0.275 * S;
    const flaskZ = L.frontArchZ + 0.025 * S;
    const flaskGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.62, scaleY: 1.15, scaleZ: 0.95, seed: 19 });
    const flask = markNamedPart(makeMesh('leather_waterskin', flaskGeo, matLeather));
    flask.position.set(flaskX, flaskY, flaskZ);
    flask.rotation.z = 0.18;
    animGroup.add(flask);
    flaskGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, -0.012 * S], [0.016 * S, -0.012 * S], [0.020 * S, 0.024 * S], [0, 0.026 * S]
    ], 10);
    const cork = makeMesh('waterskin_stopper', corkGeo, matWood);
    cork.position.set(flaskX + 0.014 * S, flaskY + 0.076 * S, flaskZ);
    cork.rotation.z = 0.18;
    animGroup.add(cork);
    corkGeo.dispose();

    makeStrutBetween(
      'waterskin_cord',
      [-L.treeHalfW, L.barY + 0.018 * S, L.frontArchZ + 0.01 * S],
      [flaskX + 0.014 * S, flaskY + 0.068 * S, flaskZ],
      0.007 * S,
      matDarkWood,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    // Rear-right (-X, -Z) rolled woven kilim bedroll with twin cinch straps
    const rRoll = 0.058 * S;
    const rollLen = 0.28 * S;
    const rollX = -(L.treeHalfW + 0.045 * S);
    const rollY = L.barY + 0.052 * S;
    const rollZ = L.cofferZ + 0.02 * S;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [rRoll * 0.94, -rollLen * 0.5], [rRoll, -rollLen * 0.42],
      [rRoll * 1.02, 0], [rRoll, rollLen * 0.42], [rRoll * 0.94, rollLen * 0.5], [0, rollLen * 0.5]
    ], 14);
    const bedroll = markNamedPart(makeMesh('caravan_bedroll', rollGeo, matCloth));
    bedroll.rotation.x = Math.PI * 0.5;
    bedroll.rotation.z = (rand() - 0.5) * 0.06;
    bedroll.position.set(rollX, rollY, rollZ);
    animGroup.add(bedroll);
    rollGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(rRoll + 0.005 * S, 0.009 * S, 6, 14);
    for (const [ci, oz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const cinch = makeMesh(`bedroll_cinch_${ci}`, cinchGeo, matLeather);
      cinch.position.set(rollX, rollY, rollZ + oz);
      animGroup.add(cinch);
    }
    cinchGeo.dispose();
  }

  // 9. Standard sockets & analytical collider
  addSocket('seat_point', animGroup, [0, L.seatTopY, L.seatZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cofferBaseY + L.cofferH * 0.45, L.cofferZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.cofferLidH + L.cofferArchH, L.cofferD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.treeHalfW + 0.13 * S, L.barY + 0.04 * S, L.frontArchZ + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_camel_saddle',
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