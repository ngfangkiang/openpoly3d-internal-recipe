// Asset: guardian_lion_carving | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Guardian Lion Carving on a stepped lotus-and-wadang pedestal.
// Static diorama with carved mane whorls, curled back tail, and optional brocade orb + ribbon.

export const meta = {
  id: 'guardian_lion_carving',
  name: 'Guardian Lion Carving',
  pack: 'ancient_china',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_guardian', 'customizable_colorway', 'night_accent'],
  sceneTags: ['lion', 'carving', 'statue', 'guardian', 'sculpture', 'ancient_china', 'stone', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front apron of the carved pedestal for incense offerings or small props',
    roof_mount: 'Crown crest anchor for talismans, festive ribbons, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_stone',
      options: ['imperial_stone', 'celadon_jade', 'gilded_sandstone', 'rosewood_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.26,
      max: 0.62,
      step: 0.06
    },
    hasBrocaOrbAndRibbon: {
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
      label: 'Imperial Stone Guardian',
      values: { colorway: 'imperial_stone', accentColor: '', pedestalHeight: 0.42, hasBrocaOrbAndRibbon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Rosewood Desk Carving',
      values: { colorway: 'rosewood_lacquer', accentColor: '', pedestalHeight: 0.26, hasBrocaOrbAndRibbon: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Temple Lion',
      values: { colorway: 'gilded_sandstone', accentColor: '', pedestalHeight: 0.62, hasBrocaOrbAndRibbon: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Celadon Jade Lion',
      values: { colorway: 'celadon_jade', accentColor: '#00E5FF', pedestalHeight: 0.48, hasBrocaOrbAndRibbon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Sandstone Sentinel',
      values: { colorway: 'gilded_sandstone', accentColor: '#FF9E2C', pedestalHeight: 0.50, hasBrocaOrbAndRibbon: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'imperial_stone_lantern',
    'carved_jade_incense_burner',
    'temple_courtyard_arch',
    'dragon_relief_stele'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCreatureHeadLoft,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['imperial_stone', 'celadon_jade', 'gilded_sandstone', 'rosewood_lacquer'],
    'imperial_stone'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.26, 0.62, 0.42);
  const hasBrocaOrbAndRibbon = options.hasBrocaOrbAndRibbon !== undefined ? Boolean(options.hasBrocaOrbAndRibbon) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasBrocaOrbAndRibbon, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    imperial_stone:   { body: '#8D939B', trim: '#6B727D', bronze: '#D4A24C', sash: '#B8363B', gem: '#FF9E2C', bodyRough: 0.86 },
    celadon_jade:     { body: '#7FB39D', trim: '#538674', bronze: '#DFB660', sash: '#2E6A63', gem: '#00E5FF', bodyRough: 0.46 },
    gilded_sandstone: { body: '#C9A87C', trim: '#9B7B54', bronze: '#E6B84C', sash: '#A93226', gem: '#FFAE33', bodyRough: 0.84 },
    rosewood_lacquer: { body: '#6E3228', trim: '#4A1F1A', bronze: '#E0AC48', sash: '#C93B4B', gem: '#FFD166', bodyRough: 0.52 }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_stone;
  const gemHex = resolveHex(accentColor, pal.gem);

  const pedH = pedestalHeight * S;
  const baseH = pedH * 0.26;
  const crownH = pedH * 0.22;
  const waistH = pedH - baseH - crownH + 0.024 * S;
  const baseW = 0.78 * S;
  const baseD = 0.90 * S;
  const waistW = 0.64 * S;
  const waistD = 0.74 * S;
  const crownW = 0.74 * S;
  const crownD = 0.86 * S;
  const plinthTopY = pedH;
  const seatY = plinthTopY - 0.014 * S;
  const headCenterY = seatY + 0.56 * S;
  const headCenterZ = 0.09 * S;

  const L = strictLayout({
    S, pedH, baseH, waistH, crownH,
    baseW, baseD, waistW, waistD, crownW, crownD,
    plinthTopY, seatY, headCenterY, headCenterZ,
    rEye: 0.027 * S,
    rOrb: 0.088 * S,
    rBell: 0.036 * S,
    rMane: 0.056 * S,
    rToe: 0.024 * S
  });

  const smoothVal = clamp(roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.42, 2.2, 2.6, 2.42);
  const weatherVal = (roleProfile && roleProfile.weatheringPreset) || 'subtle';

  const matBody = makeMat('mat_lion_body', 'stone_mineral', {
    color: pal.body, roughness: pal.bodyRough, metalness: 0.03,
    microKind: 'stone', weathering: weatherVal, aoBottom: 0.62, aoTop: 1.02
  });
  const matTrim = makeMat('mat_lion_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microKind: 'stone', weathering: weatherVal, aoBottom: 0.58, aoTop: 1.0
  });
  const matBronze = makeMat('mat_lion_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSash = makeMat('mat_lion_sash', 'cloth_accent', {
    color: pal.sash, roughness: 0.66, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_lion_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matEye = makeMat('mat_lion_eye', 'glass_clear', {
    color: '#1E242B', roughness: 0.09, metalness: 0.22,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_stone;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_lion_body) {
      matByName.mat_lion_body.color.set(p.body);
      setBasePbr(matByName.mat_lion_body, { roughness: p.bodyRough });
    }
    if (matByName.mat_lion_trim) matByName.mat_lion_trim.color.set(p.trim);
    if (matByName.mat_lion_bronze) matByName.mat_lion_bronze.color.set(p.bronze);
    if (matByName.mat_lion_sash) matByName.mat_lion_sash.color.set(p.sash);
    if (matByName.mat_lion_gem) {
      matByName.mat_lion_gem.color.set(gHex);
      setDayEmissive(matByName.mat_lion_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_lion_gem, gHex, 1.40);
    }
    if (matByName.mat_lion_eye) {
      setDayEmissive(matByName.mat_lion_eye, '#000000', 0.0);
      setNightEmissive(matByName.mat_lion_eye, gHex, 0.85);
    }
  });

  // ---- 1. Stepped Carved Pedestal (Lotus & Wadang Relief) ----
  const pedestalGroup = makeGroup('pedestal_group');
  animGroup.add(pedestalGroup);

  const pedBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smoothVal, 0.96));
  const pedBase = markNamedPart(makeMesh('pedestal_base', pedBaseGeo, matTrim));
  pedBase.position.set(0, L.baseH * 0.5, 0);
  pedestalGroup.add(pedBase);
  pedBaseGeo.dispose();

  const waistY = L.baseH + L.waistH * 0.5 - 0.012 * S;
  const pedWaistGeo = makeRoundedBox(L.waistW, L.waistH, L.waistD, 0.024 * S, 2, smoothVal);
  const pedWaist = markNamedPart(makeMesh('pedestal_waist', pedWaistGeo, matBody));
  pedWaist.position.set(0, waistY, 0);
  pedestalGroup.add(pedWaist);
  pedWaistGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.waistH + 0.008 * S, 0.088 * S, 0.016 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`pedestal_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
      pillar.position.set(sx * (L.waistW * 0.5 - 0.016 * S), waistY, sz * (L.waistD * 0.5 - 0.016 * S));
      pedestalGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  const crownY = L.plinthTopY - L.crownH * 0.5;
  const pedCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.024 * S, 2, smoothVal, 1.05));
  const pedCrown = markNamedPart(makeMesh('pedestal_crown', pedCrownGeo, matTrim));
  pedCrown.position.set(0, crownY, 0);
  pedestalGroup.add(pedCrown);
  pedCrownGeo.dispose();

  // Carved lotus petals framing the pedestal crown
  const petalGeo = makeSmoothBlob(0.048 * S, {
    wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.06, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.65, seed: 11
  });
  for (let i = 0; i < 4; i++) {
    const px = (-0.22 + i * 0.146) * S;
    for (const sz of [-1, 1]) {
      const petal = makeMesh(`pedestal_lotus_${sz > 0 ? 'f' : 'b'}_${i}`, petalGeo, matBody);
      petal.position.set(px, crownY - 0.010 * S, sz * (L.crownD * 0.5 - 0.006 * S));
      petal.rotation.x = sz * 0.28;
      pedestalGroup.add(petal);
    }
  }
  petalGeo.dispose();

  // Recessed front & back wadang relief plaques
  const plaqueW = Math.min(L.waistW * 0.56, 0.34 * S);
  const plaqueH = Math.min(L.waistH * 0.68, 0.18 * S);
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, 0.036 * S, 0.022 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' });
  const frontPlaque = markNamedPart(makeMesh('pedestal_plaque_front', plaqueGeo, matTrim));
  frontPlaque.position.set(0, waistY, L.waistD * 0.5 + 0.010 * S);
  pedestalGroup.add(frontPlaque);

  const backPlaque = makeMesh('pedestal_plaque_back', plaqueGeo, matTrim);
  backPlaque.position.set(0, waistY, -(L.waistD * 0.5 + 0.010 * S));
  backPlaque.rotation.y = Math.PI;
  pedestalGroup.add(backPlaque);
  plaqueGeo.dispose();

  const wadangDecalMat = makeCanvasDecal('mat_lion_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.trim,
      primaryColor: pal.bronze,
      accentColor: pal.sash
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.24 });

  const decalSize = Math.min(plaqueW, plaqueH) * 0.72;
  mountSurfaceDecal('pedestal_wadang_front', frontPlaque, wadangDecalMat, [decalSize, decalSize], {
    face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: pedestalGroup
  });
  mountSurfaceDecal('pedestal_wadang_back', backPlaque, wadangDecalMat, [decalSize, decalSize], {
    face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: pedestalGroup
  });

  // ---- 2. Sculpted Seated Guardian Lion Body ----
  const lionGroup = makeGroup('lion_statue_group');
  animGroup.add(lionGroup);

  const torsoPath = [
    [0, L.seatY + 0.04 * S, -0.14 * S],
    [0, L.seatY + 0.14 * S, -0.10 * S],
    [0, L.seatY + 0.27 * S, -0.02 * S],
    [0, L.seatY + 0.40 * S, 0.05 * S],
    [0, L.seatY + 0.50 * S, 0.07 * S]
  ];
  const torsoStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.175 * S, scaleY: 0.165 * S },
    { t: 0.25, profile: 'circle', scaleX: 0.185 * S, scaleY: 0.175 * S },
    { t: 0.55, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.145 * S },
    { t: 0.82, profile: 'circle', scaleX: 0.195 * S, scaleY: 0.175 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.132 * S, scaleY: 0.125 * S }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: lodSeg(16, 10),
    radialSeg: lodSeg(14, 10),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const torsoMesh = markNamedPart(makeMesh('lion_torso', torsoGeo, matBody));
  lionGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Plump seated haunches & hind paws
  const haunchGeo = makeSmoothBlob(0.145 * S, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.05, scaleX: 0.84, scaleY: 1.12, scaleZ: 1.24, seed: 23
  });
  const pawBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108 * S, 0.068 * S, 0.135 * S, 0.022 * S, 2, smoothVal));
  const toeGeo = makeSmoothBlob(L.rToe, {
    wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.04, scaleX: 0.9, scaleY: 0.82, scaleZ: 1.35, seed: 31
  });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const haunch = markNamedPart(makeMesh(`lion_haunch_${side}`, haunchGeo, matBody));
    haunch.position.set(sx * 0.148 * S, L.seatY + 0.145 * S, -0.095 * S);
    haunch.rotation.set(0.22, sx * 0.18, -sx * 0.10);
    lionGroup.add(haunch);

    const hindPaw = makeMesh(`lion_hind_paw_${side}`, pawBaseGeo, matBody);
    hindPaw.position.set(sx * 0.195 * S, L.plinthTopY + 0.026 * S, 0.005 * S);
    hindPaw.rotation.y = sx * 0.22;
    lionGroup.add(hindPaw);

    for (const ti of [-1, 0, 1]) {
      const toe = makeMesh(`lion_hind_toe_${side}_${ti + 1}`, toeGeo, matTrim);
      toe.position.set(sx * 0.195 * S + ti * 0.028 * S, L.plinthTopY + 0.020 * S, 0.072 * S);
      lionGroup.add(toe);
    }
  }
  haunchGeo.dispose();

  // Forelegs (left planted; right rests on brocade orb when active)
  const leftLegPts = [
    [0.142 * S, L.seatY + 0.365 * S, 0.095 * S],
    [0.156 * S, L.seatY + 0.220 * S, 0.165 * S],
    [0.145 * S, L.plinthTopY + 0.036 * S, 0.185 * S]
  ];
  const leftLegGeo = makeTaperedTube(leftLegPts, [0.068 * S, 0.056 * S, 0.052 * S], lodSeg(12, 8), lodSeg(10, 8), { capEnds: true });
  const leftLeg = markNamedPart(makeMesh('lion_foreleg_l', leftLegGeo, matBody));
  lionGroup.add(leftLeg);
  leftLegGeo.dispose();

  const leftForePaw = markNamedPart(makeMesh('lion_forepaw_l', pawBaseGeo, matBody));
  leftForePaw.position.set(0.145 * S, L.plinthTopY + 0.026 * S, 0.215 * S);
  lionGroup.add(leftForePaw);
  for (const ti of [-1, 0, 1]) {
    const toe = makeMesh(`lion_fore_toe_l_${ti + 1}`, toeGeo, matTrim);
    toe.position.set(0.145 * S + ti * 0.028 * S, L.plinthTopY + 0.020 * S, 0.282 * S);
    lionGroup.add(toe);
  }

  const rightPawY = hasBrocaOrbAndRibbon ? L.plinthTopY + L.rOrb * 1.72 : L.plinthTopY + 0.026 * S;
  const rightPawZ = hasBrocaOrbAndRibbon ? 0.215 * S : 0.215 * S;
  const rightLegPts = [
    [-0.142 * S, L.seatY + 0.365 * S, 0.095 * S],
    [-0.162 * S, L.seatY + 0.240 * S, 0.175 * S],
    [-0.145 * S, rightPawY + 0.016 * S, rightPawZ - 0.025 * S]
  ];
  const rightLegGeo = makeTaperedTube(rightLegPts, [0.068 * S, 0.056 * S, 0.052 * S], lodSeg(12, 8), lodSeg(10, 8), { capEnds: true });
  const rightLeg = markNamedPart(makeMesh('lion_foreleg_r', rightLegGeo, matBody));
  lionGroup.add(rightLeg);
  rightLegGeo.dispose();

  const rightForePaw = markNamedPart(makeMesh('lion_forepaw_r', pawBaseGeo, matBody));
  rightForePaw.position.set(-0.145 * S, rightPawY, rightPawZ);
  rightForePaw.rotation.x = hasBrocaOrbAndRibbon ? 0.26 : 0;
  lionGroup.add(rightForePaw);
  for (const ti of [-1, 0, 1]) {
    const toe = makeMesh(`lion_fore_toe_r_${ti + 1}`, toeGeo, matTrim);
    toe.position.set(-0.145 * S + ti * 0.028 * S, rightPawY - (hasBrocaOrbAndRibbon ? 0.018 * S : 0.006 * S), rightPawZ + 0.065 * S);
    lionGroup.add(toe);
  }
  pawBaseGeo.dispose();
  toeGeo.dispose();

  // Carved shoulder scroll curls
  for (const sx of [-1, 1]) {
    const scrollPts = [
      [sx * 0.185 * S, L.seatY + 0.39 * S, 0.075 * S],
      [sx * 0.212 * S, L.seatY + 0.34 * S, 0.020 * S],
      [sx * 0.195 * S, L.seatY + 0.29 * S, -0.020 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.022 * S, 0.028 * S, 0.016 * S], lodSeg(10, 6), 8, { capEnds: true });
    lionGroup.add(makeMesh(`lion_shoulder_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matTrim));
    scrollGeo.dispose();
  }

  // ---- 3. Carved Collar & Guardian Bell ----
  const collarPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    collarPts.push([
      Math.cos(a) * 0.155 * S,
      L.seatY + 0.455 * S - Math.sin(a) * 0.032 * S,
      0.068 * S + Math.sin(a) * 0.142 * S
    ]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.026 * S, lodSeg(18, 12), 8, { closed: true, profile: 'd_trim' });
  const collarMesh = markNamedPart(makeMesh('lion_collar', collarGeo, matSash));
  lionGroup.add(collarMesh);
  collarGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, -L.rBell * 1.05],
    [L.rBell * 0.62, -L.rBell * 0.92],
    [L.rBell * 1.02, -L.rBell * 0.20],
    [L.rBell * 0.94, L.rBell * 0.55],
    [L.rBell * 0.44, L.rBell * 0.95],
    [0, L.rBell * 1.05]
  ], lodSeg(12, 8));
  const bellMesh = markNamedPart(makeMesh('lion_guardian_bell', bellGeo, matBronze));
  bellMesh.position.set(0, L.seatY + 0.395 * S, 0.218 * S);
  lionGroup.add(bellMesh);
  bellGeo.dispose();

  // ---- 4. Sculpted Guardian Lion Head, Features & Layered Mane Curls ----
  const headGroup = makeGroup('lion_head_group');
  headGroup.position.set(0, L.headCenterY, L.headCenterZ);
  lionGroup.add(headGroup);

  const headGeo = makeCreatureHeadLoft({
    headProfile: 'feline',
    headLen: 0.31 * S,
    craniumW: 0.28 * S,
    craniumH: 0.26 * S,
    snoutW: 0.185 * S,
    snoutH: 0.115 * S,
    snoutDrop: 0.012 * S,
    browRidge: 0.022 * S,
    cheekboneFlare: 0.028 * S,
    tubularSeg: lodSeg(14, 10),
    radialSeg: lodSeg(14, 10)
  });
  const headMesh = markNamedPart(makeMesh('lion_head', headGeo, matBody));
  headMesh.position.set(0, 0.015 * S, -0.055 * S);
  headGroup.add(headMesh);
  headGeo.dispose();

  // Broad carved guardian nose & scroll cheeks
  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.062 * S, 0.064 * S, 0.022 * S, 2, smoothVal));
  const noseMesh = markNamedPart(makeMesh('lion_nose', noseGeo, matTrim));
  noseMesh.position.set(0, 0.026 * S, 0.195 * S);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const cheekGeo = makeSmoothBlob(0.054 * S, {
    wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.05, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 41
  });
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`lion_muzzle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
    cheek.position.set(sx * 0.066 * S, -0.026 * S, 0.176 * S);
    headGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Sculpted lower jaw, fangs & auspicious mouth pearl
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.056 * S, 0.135 * S, 0.018 * S, 2, smoothVal));
  const jawMesh = markNamedPart(makeMesh('lion_lower_jaw', jawGeo, matBody));
  jawMesh.position.set(0, -0.086 * S, 0.125 * S);
  jawMesh.rotation.x = 0.18;
  headGroup.add(jawMesh);
  jawGeo.dispose();

  const fangGeo = makeLatheProfile([
    [0, -0.020 * S],
    [0.011 * S, -0.004 * S],
    [0.013 * S, 0.018 * S],
    [0, 0.022 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const fang = makeMesh(`lion_fang_${sx > 0 ? 'l' : 'r'}`, fangGeo, matBronze);
    fang.position.set(sx * 0.048 * S, -0.048 * S, 0.172 * S);
    headGroup.add(fang);
  }
  fangGeo.dispose();

  const pearlGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 1)));
  const mouthPearl = markNamedPart(makeMesh('lion_mouth_pearl', pearlGeo, matGem, false));
  mouthPearl.position.set(0, -0.048 * S, 0.148 * S);
  headGroup.add(mouthPearl);
  pearlGeo.dispose();

  // Expressive guardian eyes & furrowed scroll brows
  const eyeGeo = new THREE.SphereGeometry(L.rEye, lodSeg(12, 8), lodSeg(10, 8));
  const earGeo = makeSmoothBlob(0.048 * S, {
    wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.05, scaleX: 0.72, scaleY: 1.05, scaleZ: 0.78, seed: 53
  });
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const eye = makeMesh(`lion_eye_${side}`, eyeGeo, matEye);
    eye.position.set(sx * 0.078 * S, 0.055 * S, 0.135 * S);
    headGroup.add(eye);

    const browPts = [
      [sx * 0.032 * S, 0.090 * S, 0.155 * S],
      [sx * 0.082 * S, 0.112 * S, 0.140 * S],
      [sx * 0.128 * S, 0.088 * S, 0.100 * S]
    ];
    const browGeo = makeTaperedTube(browPts, [0.020 * S, 0.024 * S, 0.015 * S], lodSeg(10, 6), 8, { capEnds: true });
    headGroup.add(makeMesh(`lion_brow_${side}`, browGeo, matTrim));
    browGeo.dispose();

    const ear = makeMesh(`lion_ear_${side}`, earGeo, matTrim);
    ear.position.set(sx * 0.128 * S, 0.148 * S, 0.020 * S);
    ear.rotation.z = -sx * 0.35;
    headGroup.add(ear);
  }
  eyeGeo.dispose();
  earGeo.dispose();

  // Layered spiral mane whorls (framing front, crown, and back of head for 360-degree silhouette)
  const maneCurlGeo = makeSmoothBlob(L.rMane, {
    wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.10, freq: 3.6, scaleX: 1.06, scaleY: 1.0, scaleZ: 0.92, seed: 67
  });
  const maneRingSpecs = [
    // Outer halo framing face
    [0.00, 0.188, 0.015, 1.08],
    [0.095, 0.165, 0.005, 1.02], [-0.095, 0.165, 0.005, 1.02],
    [0.168, 0.092, 0.012, 1.05], [-0.168, 0.092, 0.012, 1.05],
    [0.176, -0.008, 0.022, 1.02], [-0.176, -0.008, 0.022, 1.02],
    [0.142, -0.095, 0.032, 0.96], [-0.142, -0.095, 0.032, 0.96],
    // Back-of-head & nape sculpted whorls (rich back_34 & top_down silhouette)
    [0.00, 0.145, -0.095, 1.12],
    [0.102, 0.102, -0.102, 1.04], [-0.102, 0.102, -0.102, 1.04],
    [0.00, 0.035, -0.132, 1.10],
    [0.092, -0.028, -0.118, 1.00], [-0.092, -0.028, -0.118, 1.00],
    [0.00, -0.088, -0.118, 1.04]
  ];
  for (let i = 0; i < maneRingSpecs.length; i++) {
    const [mx, my, mz, ms] = maneRingSpecs[i];
    const curl = makeMesh(`lion_mane_curl_${i + 1}`, maneCurlGeo, i % 3 === 0 ? matTrim : matBody);
    curl.position.set(mx * S, my * S, mz * S);
    curl.scale.setScalar(ms);
    curl.rotation.set(0.25 * (i % 3), 0.4 * i, 0.2 * (i % 2));
    headGroup.add(curl);
  }
  maneCurlGeo.dispose();

  // ---- 5. Sculpted S-Curved Back Tail & Flame Tuft ----
  const tailPts = [
    [0, L.seatY + 0.11 * S, -0.22 * S],
    [0, L.seatY + 0.16 * S, -0.32 * S],
    [0, L.seatY + 0.29 * S, -0.30 * S],
    [0, L.seatY + 0.39 * S, -0.21 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.044 * S, 0.036 * S, 0.032 * S, 0.026 * S], lodSeg(14, 8), 8, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('lion_tail', tailGeo, matBody));
  lionGroup.add(tailMesh);
  tailGeo.dispose();

  const tuftGeo = makeSmoothBlob(0.056 * S, {
    wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: 1.22, scaleY: 1.05, scaleZ: 0.72, seed: 89
  });
  const tailTuft = markNamedPart(makeMesh('lion_tail_tuft', tuftGeo, matTrim));
  tailTuft.position.set(0, L.seatY + 0.405 * S, -0.205 * S);
  lionGroup.add(tailTuft);
  tuftGeo.dispose();

  // ---- 6. Optional Hero Asymmetry: Brocade Orb, Draped Ribbon & Corner Lotus Buds ----
  if (hasBrocaOrbAndRibbon) {
    const orbX = -0.145 * S;
    const orbZ = 0.225 * S;
    const orbY = L.plinthTopY + L.rOrb * 0.90;

    const orbGeo = new THREE.SphereGeometry(L.rOrb, lodSeg(16, 10), lodSeg(12, 8));
    const orbMesh = markNamedPart(makeMesh('lion_brocade_orb', orbGeo, matBronze));
    orbMesh.position.set(orbX, orbY, orbZ);
    lionGroup.add(orbMesh);
    orbGeo.dispose();

    const orbBandGeo = new THREE.TorusGeometry(L.rOrb * 1.02, 0.012 * S, 8, lodSeg(18, 12));
    const orbBand1 = makeMesh('lion_orb_band_1', orbBandGeo, matSash);
    orbBand1.position.set(orbX, orbY, orbZ);
    orbBand1.rotation.set(Math.PI * 0.5, 0.35, 0);
    const orbBand2 = makeMesh('lion_orb_band_2', orbBandGeo, matSash);
    orbBand2.position.set(orbX, orbY, orbZ);
    orbBand2.rotation.set(0.25, Math.PI * 0.5, 0.35);
    lionGroup.add(orbBand1, orbBand2);
    orbBandGeo.dispose();

    const orbGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const orbGem = makeMesh('lion_orb_gem', orbGemGeo, matGem, false);
    orbGem.position.set(orbX, orbY, orbZ + L.rOrb * 0.96);
    lionGroup.add(orbGem);
    orbGemGeo.dispose();

    // Draped ceremonial ribbon flowing asymmetrically over left shoulder down to plinth
    const ribbonPts = [
      [0.105 * S, L.seatY + 0.44 * S, 0.165 * S],
      [0.215 * S, L.seatY + 0.33 * S, 0.145 * S],
      [0.245 * S, L.seatY + 0.18 * S, 0.175 * S],
      [0.255 * S, L.plinthTopY + 0.022 * S, 0.255 * S],
      [0.235 * S, L.plinthTopY + 0.016 * S, 0.345 * S]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.028 * S, 0.032 * S, 0.030 * S, 0.034 * S, 0.024 * S], lodSeg(16, 10), 8, {
      profile: 'ribbon', aspect: 0.36, capEnds: true
    });
    const ribbonMesh = markNamedPart(makeMesh('lion_ceremonial_ribbon', ribbonGeo, matSash));
    lionGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    // Corner bronze lotus finials clamped safely inside pedestal crown footprint
    const budGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0.012 * S],
      [0.036 * S, 0.042 * S],
      [0.018 * S, 0.072 * S],
      [0, 0.088 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
      const bud = makeMesh(`pedestal_lotus_finial_${sx > 0 ? 'l' : 'r'}`, budGeo, matBronze);
      bud.position.set(sx * (L.crownW * 0.5 - 0.068 * S), L.plinthTopY - 0.008 * S, L.crownD * 0.5 - 0.068 * S);
      pedestalGroup.add(bud);
    }
    budGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.crownD * 0.5 - 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.headCenterY + 0.24 * S, L.headCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pedestalGroup, {
    name: 'col_lion_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(lionGroup, {
    name: 'col_lion_statue',
    type: 'box',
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