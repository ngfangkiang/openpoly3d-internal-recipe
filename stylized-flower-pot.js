// Asset: stylized_flower_pot | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'stylized_flower_pot',
  name: 'Stylized Flower Pot',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'decorative_foliage', 'customizable_colorway'],
  sceneTags: ['interior', 'flower_pot', 'planter', 'botanical', 'cozy', 'decor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of soil basin for attaching botanical VFX or small garden accents',
    front_entry: 'Front face anchor on the pot rim for tags or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_terracotta',
      options: ['warm_terracotta', 'sage_ceramic', 'cobalt_porcelain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.04
    },
    bloomCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasSaucerAndTag: {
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
      label: 'Warm Terracotta Pot',
      values: { colorway: 'warm_terracotta', accentColor: '', potHeight: 0.34, bloomCount: 3, hasSaucerAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Desk Planter',
      values: { colorway: 'sage_ceramic', accentColor: '', potHeight: 0.24, bloomCount: 1, hasSaucerAndTag: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Patio Planter',
      values: { colorway: 'cobalt_porcelain', accentColor: '', potHeight: 0.48, bloomCount: 5, hasSaucerAndTag: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Evening Fairy Bloom',
      values: { colorway: 'cobalt_porcelain', accentColor: '#FF9E2C', potHeight: 0.36, bloomCount: 4, hasSaucerAndTag: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Planter',
      values: { colorway: 'sage_ceramic', accentColor: '#FF6B8B', potHeight: 0.44, bloomCount: 2, hasSaucerAndTag: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_watering_can',
    'wooden_plant_stand',
    'ceramic_herb_trio',
    'hanging_macrame_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_terracotta', 'sage_ceramic', 'cobalt_porcelain'], 'warm_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potHeight = clamp(options.potHeight, 0.24, 0.48, 0.34);
  const bloomCount = clampInt(options.bloomCount, 1, 5, 3);
  const hasSaucerAndTag = options.hasSaucerAndTag !== undefined ? Boolean(options.hasSaucerAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, potHeight, bloomCount, hasSaucerAndTag, nightMode, scale: scaleVal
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
    warm_terracotta:  { pot: '#C76846', trim: '#E39A6F', saucer: '#B45839', leaf: '#4B9B4E', petal: '#FF6B8B', stamen: '#FFCA3A', soil: '#4A3426', pebble: '#A39B8F', wood: '#9C6B3F', brass: '#D4A24C', potRough: 0.76 },
    sage_ceramic:     { pot: '#7EA18B', trim: '#DCE8DE', saucer: '#678874', leaf: '#3B8C5A', petal: '#FFF1C9', stamen: '#FF9E2C', soil: '#453124', pebble: '#B7B2A8', wood: '#A8794B', brass: '#D4A24C', potRough: 0.46 },
    cobalt_porcelain: { pot: '#2F5FA8', trim: '#F2E8D5', saucer: '#244A85', leaf: '#469A64', petal: '#FF8A80', stamen: '#FFD15C', soil: '#3D2B20', pebble: '#9CA6B0', wood: '#8B5A32', brass: '#E0B454', potRough: 0.42 }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_terracotta;
  const petalHex = resolveHex(accentColor, pal.petal);
  const glowHex = resolveHex(accentColor, pal.stamen);

  const S = scaleVal;
  const saucerH = hasSaucerAndTag ? 0.044 * S : 0;
  const saucerFloorY = hasSaucerAndTag ? 0.016 * S : 0;
  const potBaseY = hasSaucerAndTag ? saucerFloorY - 0.004 * S : 0;
  const potH = potHeight * S;
  const potTopY = potBaseY + potH;
  const rPotBot = 0.115 * S;
  const rPotMid = 0.148 * S;
  const rPotTop = 0.168 * S;
  const rRimOuter = 0.184 * S;
  const rInnerRim = 0.146 * S;
  const rSaucerBot = 0.132 * S;
  const rSaucerTop = 0.172 * S;
  const soilY = potTopY - 0.032 * S;
  const rimBandH = 0.056 * S;
  const waistY = potBaseY + potH * 0.56;
  const L = strictLayout({
    S, saucerH, saucerFloorY, potBaseY, potH, potTopY,
    rPotBot, rPotMid, rPotTop, rRimOuter, rInnerRim, rSaucerBot, rSaucerTop,
    soilY, rimBandH, waistY, bloomCount, hasSaucerAndTag
  });

  const matPot = makeMat('mat_pot_body', 'primary_surface', {
    color: pal.pot, roughness: pal.potRough, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.04
  });
  const matSaucer = makeMat('mat_pot_saucer', 'primary_surface', {
    color: pal.saucer, roughness: pal.potRough, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.20
  });
  const matSoil = makeMat('mat_pot_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'stone', normalScale: 0.45
  });
  const matPebble = makeMat('mat_pot_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.64, metalness: 0.02
  });
  const matLeaf = makeMat('mat_pot_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.48, metalness: 0.02,
    aoMode: 'warm', aoBottom: 0.72, aoTop: 1.05
  });
  const matPetal = makeMat('mat_pot_petal', 'organic_skin', {
    color: petalHex, roughness: 0.40, metalness: 0.02,
    aoMode: 'warm', aoBottom: 0.78, aoTop: 1.06
  });
  const matStamen = makeMat('mat_pot_stamen', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.28
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_terracotta;
    const pHex = rHex(applied.accentColor, p.petal);
    const gHex = rHex(applied.accentColor, p.stamen);
    if (matByName.mat_pot_body) {
      matByName.mat_pot_body.color.set(p.pot);
      setBasePbr(matByName.mat_pot_body, { roughness: p.potRough });
    }
    if (matByName.mat_pot_trim) matByName.mat_pot_trim.color.set(p.trim);
    if (matByName.mat_pot_saucer) {
      matByName.mat_pot_saucer.color.set(p.saucer);
      setBasePbr(matByName.mat_pot_saucer, { roughness: p.potRough });
    }
    if (matByName.mat_pot_soil) matByName.mat_pot_soil.color.set(p.soil);
    if (matByName.mat_pot_pebble) matByName.mat_pot_pebble.color.set(p.pebble);
    if (matByName.mat_pot_leaf) matByName.mat_pot_leaf.color.set(p.leaf);
    if (matByName.mat_pot_petal) matByName.mat_pot_petal.color.set(pHex);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_stamen) {
      matByName.mat_pot_stamen.color.set(gHex);
      setDayEmissive(matByName.mat_pot_stamen, gHex, 0.08);
      setNightEmissive(matByName.mat_pot_stamen, gHex, 1.25);
    }
  });

  const radialSeg = lodSeg(24, 14);

  if (L.hasSaucerAndTag) {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucerBot, 0],
      [L.rSaucerTop, L.saucerH * 0.72],
      [L.rSaucerTop + 0.008 * S, L.saucerH],
      [L.rSaucerTop - 0.008 * S, L.saucerH],
      [L.rSaucerBot - 0.006 * S, L.saucerFloorY],
      [0, L.saucerFloorY]
    ], radialSeg, null, 38);
    const saucerMesh = markNamedPart(makeMesh('pot_saucer', saucerGeo, matSaucer));
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4));
    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci * Math.PI * 2) / 3 + Math.PI / 6;
      const clip = makeMesh(`saucer_clip_${ci + 1}`, clipGeo, matBrass);
      clip.position.set(Math.sin(ang) * (L.rSaucerTop + 0.001 * S), L.saucerH * 0.85, Math.cos(ang) * (L.rSaucerTop + 0.001 * S));
      clip.rotation.y = ang;
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  const potGeo = makeLatheProfile([
    [0, L.potBaseY],
    [L.rPotBot * 0.96, L.potBaseY],
    [L.rPotBot, L.potBaseY + 0.014 * S],
    [L.rPotMid, L.potBaseY + L.potH * 0.46],
    [L.rPotTop, L.potTopY - L.rimBandH],
    [L.rRimOuter, L.potTopY - L.rimBandH + 0.008 * S],
    [L.rRimOuter + 0.004 * S, L.potTopY - L.rimBandH * 0.45],
    [L.rRimOuter, L.potTopY - 0.006 * S],
    [L.rRimOuter - 0.012 * S, L.potTopY],
    [L.rInnerRim + 0.008 * S, L.potTopY],
    [L.rInnerRim, L.potTopY - 0.012 * S],
    [L.rInnerRim - 0.014 * S, L.soilY - 0.024 * S],
    [0, L.soilY - 0.024 * S]
  ], radialSeg, null, 38);
  const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matPot));
  animGroup.add(potMesh);
  potGeo.dispose();

  const rWaistAtBand = L.rPotMid + (L.rPotTop - L.rPotMid) * 0.22;
  const bandGeo = makeLatheProfile([
    [rWaistAtBand - 0.004 * S, L.waistY - 0.022 * S],
    [rWaistAtBand + 0.008 * S, L.waistY - 0.016 * S],
    [rWaistAtBand + 0.010 * S, L.waistY],
    [rWaistAtBand + 0.008 * S, L.waistY + 0.016 * S],
    [rWaistAtBand - 0.004 * S, L.waistY + 0.022 * S]
  ], radialSeg, null, 32);
  const bandMesh = markNamedPart(makeMesh('pot_waist_band', bandGeo, matTrim));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.016 * S, 0.009 * S],
    [0.009 * S, 0.013 * S],
    [0, 0.014 * S]
  ], 10));
  for (let mi = 0; mi < 4; mi++) {
    const ang = mi * Math.PI * 0.5;
    const med = makeMesh(`pot_medallion_${mi + 1}`, medGeo, matBrass);
    const rMed = rWaistAtBand + 0.007 * S;
    med.position.set(Math.sin(ang) * rMed, L.waistY, Math.cos(ang) * rMed);
    med.rotation.set(Math.PI * 0.5, 0, -ang);
    animGroup.add(med);
  }
  medGeo.dispose();

  const plaquePts = [
    [-0.046 * S, 0.026 * S], [0.046 * S, 0.026 * S],
    [0.052 * S, 0], [0.040 * S, -0.026 * S],
    [-0.040 * S, -0.026 * S], [-0.052 * S, 0]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const plaqueY = L.potBaseY + L.potH * 0.30;
  const rPlaqueZ = L.rPotBot + (L.rPotMid - L.rPotBot) * 0.65;
  const plaqueMesh = markNamedPart(makeMesh('pot_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, plaqueY, rPlaqueZ + 0.004 * S);
  plaqueMesh.rotation.x = -0.11;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pot_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B87B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.38, h * 0.52, 22, 11, -0.45, 0, Math.PI * 2);
    ctx2d.ellipse(w * 0.62, h * 0.52, 22, 11, 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.08 });
  mountSurfaceDecal('pot_front_crest', plaqueMesh, matCrestDecal, [0.072 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueMesh
  });

  const soilGeo = makeSmoothBlob(L.rInnerRim * 0.98, {
    wSeg: 14, hSeg: 10, amp: 0.055, freq: 3.4, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('pot_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeFaceted(makeSmoothBlob(0.018 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.92, seed: 23
  }));
  for (let pi = 0; pi < 6; pi++) {
    const pAng = (pi * Math.PI * 2) / 6 + 0.35 + (rand() - 0.5) * 0.25;
    const pRad = L.rInnerRim * (0.48 + (pi % 3) * 0.14);
    const peb = makeMesh(`pot_pebble_${pi + 1}`, pebbleGeo, matPebble);
    peb.position.set(Math.sin(pAng) * pRad, L.soilY + 0.022 * S, Math.cos(pAng) * pRad);
    peb.rotation.set((rand() - 0.5) * 0.35, pAng, (rand() - 0.5) * 0.35);
    const pScale = 0.78 + (pi % 3) * 0.22;
    peb.scale.set(pScale, pScale, pScale);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  const leafCount = 6 + Math.min(L.bloomCount, 4);
  const leafGeo = makeCurvedPatch(0.088 * S, 0.138 * S, 0.009 * S, 0.18, 0.34, { segX: 6, segY: 8, oval: 0.94 });
  for (let li = 0; li < leafCount; li++) {
    const tier = li < 6 ? 0 : 1;
    const tierIdx = tier === 0 ? li : li - 6;
    const tierTotal = tier === 0 ? 6 : leafCount - 6;
    const az = (tierIdx * Math.PI * 2) / tierTotal + (tier === 0 ? 0.22 : 0.68);
    const leanOut = tier === 0 ? 0.115 * S : 0.085 * S;
    const liftY = tier === 0 ? 0.088 * S : 0.142 * S;
    const dx = Math.sin(az);
    const dz = Math.cos(az);

    const petiolePts = [
      [dx * 0.020 * S, L.soilY - 0.015 * S, dz * 0.020 * S],
      [dx * leanOut * 0.55, L.soilY + liftY * 0.65, dz * leanOut * 0.55],
      [dx * leanOut, L.soilY + liftY, dz * leanOut]
    ];
    const petGeo = makeTaperedTube(petiolePts, [0.0085 * S, 0.0068 * S, 0.0052 * S], 8, 6);
    const petMesh = makeMesh(`pot_petiole_${li + 1}`, petGeo, matLeaf);
    animGroup.add(petMesh);
    petGeo.dispose();

    const leafMesh = makeMesh(`pot_leaf_${li + 1}`, leafGeo, matLeaf);
    leafMesh.position.set(dx * (leanOut + 0.036 * S), L.soilY + liftY + 0.012 * S, dz * (leanOut + 0.036 * S));
    leafMesh.rotation.order = 'YXZ';
    leafMesh.rotation.y = az;
    leafMesh.rotation.x = tier === 0 ? 1.05 + (rand() - 0.5) * 0.12 : 0.78 + (rand() - 0.5) * 0.12;
    leafMesh.rotation.z = (rand() - 0.5) * 0.14;
    const lScale = tier === 0 ? 1.04 : 0.84;
    leafMesh.scale.set(lScale, lScale, lScale);
    animGroup.add(leafMesh);
  }
  leafGeo.dispose();

  const calyxGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.010 * S, -0.008 * S],
    [0.024 * S, 0.010 * S],
    [0.018 * S, 0.016 * S],
    [0, 0.012 * S]
  ], 10);
  const petalGeo = makeCurvedPatch(0.044 * S, 0.058 * S, 0.007 * S, 0.22, 0.36, { segX: 5, segY: 6, oval: 0.92 });
  const stamenGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 31 });

  for (let bi = 0; bi < L.bloomCount; bi++) {
    const isHero = bi === 0;
    const az = isHero ? 0.18 : ((bi - 1) * Math.PI * 2) / Math.max(1, L.bloomCount - 1) + 0.85;
    const stemH = isHero ? 0.245 * S : (0.175 + (bi % 2) * 0.040) * S;
    const spread = isHero ? 0.028 * S : (0.072 + (bi % 2) * 0.022) * S;
    const dx = Math.sin(az);
    const dz = Math.cos(az);
    const topPos = [dx * spread, L.soilY + stemH, dz * spread];

    const stemPts = [
      [dx * 0.014 * S, L.soilY - 0.018 * S, dz * 0.014 * S],
      [dx * spread * 0.45, L.soilY + stemH * 0.52, dz * spread * 0.45],
      topPos
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0095 * S, 0.0080 * S, 0.0068 * S], 10, 7);
    const stemMesh = markNamedPart(makeMesh(`flower_stem_${bi + 1}`, stemGeo, matLeaf));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const bloomTiltX = isHero ? 0.22 : 0.42;
    const bloomGroup = new THREE.Group();
    bloomGroup.name = `flower_bloom_${bi + 1}`;
    bloomGroup.position.set(topPos[0], topPos[1], topPos[2]);
    bloomGroup.rotation.order = 'YXZ';
    bloomGroup.rotation.y = az;
    bloomGroup.rotation.x = bloomTiltX;
    const bScale = isHero ? 1.12 : 0.88 + (bi % 2) * 0.10;
    bloomGroup.scale.set(bScale, bScale, bScale);
    animGroup.add(bloomGroup);

    const calyx = makeMesh(`flower_calyx_${bi + 1}`, calyxGeo, matLeaf);
    bloomGroup.add(calyx);

    const petalCount = 6;
    for (let pi = 0; pi < petalCount; pi++) {
      const pAng = (pi * Math.PI * 2) / petalCount;
      const pHolder = new THREE.Group();
      pHolder.rotation.y = pAng;
      const petal = makeMesh(`flower_petal_${bi + 1}_${pi + 1}`, petalGeo, matPetal);
      petal.position.set(0, 0.024 * S, 0.032 * S);
      petal.rotation.x = 0.92;
      pHolder.add(petal);
      bloomGroup.add(pHolder);
    }

    const stamen = makeMesh(`flower_stamen_${bi + 1}`, stamenGeo, matStamen, false);
    stamen.position.set(0, 0.022 * S, 0);
    bloomGroup.add(stamen);
  }
  calyxGeo.dispose();
  petalGeo.dispose();
  stamenGeo.dispose();

  if (L.hasSaucerAndTag) {
    const tagGroup = new THREE.Group();
    tagGroup.name = 'garden_tag_group';
    tagGroup.position.set(0.088 * S, L.soilY + 0.008 * S, 0.068 * S);
    tagGroup.rotation.set(0.14, 0.42, -0.18);
    animGroup.add(tagGroup);

    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.115 * S, 0.008 * S, 0.003 * S, 1, 2.4));
    const stakeMesh = markNamedPart(makeMesh('garden_tag_stake', stakeGeo, matWood));
    stakeMesh.position.set(0, 0.032 * S, 0);
    tagGroup.add(stakeMesh);
    stakeGeo.dispose();

    const boardPts = [
      [-0.044 * S, 0.024 * S], [0.044 * S, 0.024 * S],
      [0.044 * S, -0.024 * S], [-0.044 * S, -0.024 * S]
    ];
    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, 0.010 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const boardMesh = markNamedPart(makeMesh('garden_tag_board', boardGeo, matWood));
    boardMesh.position.set(0, 0.092 * S, 0.003 * S);
    tagGroup.add(boardMesh);
    boardGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_garden_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#3B6E4C';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FLORA', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.68, metalness: 0.0 });
    mountSurfaceDecal('garden_tag_label', boardMesh, matTagDecal, [0.076 * S, 0.038 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: boardMesh
    });
  }

  addSocket('top_stack', animGroup, [0, L.potTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.potBaseY + L.potH * 0.5, L.rPotTop], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_flower_pot_body',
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