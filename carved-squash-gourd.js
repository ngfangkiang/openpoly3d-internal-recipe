// Asset: carved_squash_gourd | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'carved_squash_gourd',
  name: 'Carved Squash Gourd',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'harvest', 'autumn', 'squash', 'gourd', 'lantern', 'carved', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow carved gourd cavity for candles, embers, or small glowing pickups',
    top_stack: 'Top center of hinged squash crown lid for stacking small props or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_orange',
      options: ['harvest_orange', 'heirloom_jade', 'ghost_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gourdWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    hasVineWreath: {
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
      label: 'Harvest Amber Gourd',
      values: { colorway: 'harvest_orange', accentColor: '', gourdWidth: 0.44, hasVineWreath: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Heirloom Gourd',
      values: { colorway: 'heirloom_jade', accentColor: '', gourdWidth: 0.34, hasVineWreath: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Open Festival Gourd',
      values: { colorway: 'harvest_orange', accentColor: '#FF9E2C', gourdWidth: 0.56, hasVineWreath: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Glow Ghost Gourd',
      values: { colorway: 'ghost_ivory', accentColor: '#00E5FF', gourdWidth: 0.46, hasVineWreath: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Jade Tabletop Gourd',
      values: { colorway: 'heirloom_jade', accentColor: '#FF3B6B', gourdWidth: 0.52, hasVineWreath: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'autumn_harvest_crate',
    'wrought_iron_lantern',
    'cozy_hay_bale_stack',
    'carved_wooden_candle_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeRoundedBox, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_orange', 'heirloom_jade', 'ghost_ivory'], 'harvest_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gourdWidth = clamp(options.gourdWidth, 0.34, 0.58, 0.44);
  const hasVineWreath = options.hasVineWreath !== undefined ? Boolean(options.hasVineWreath) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gourdWidth, hasVineWreath, openAmount, nightMode, scale: scaleVal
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
    harvest_orange: {
      rind: '#DF6D22',
      flesh: '#F4BE6E',
      stem: '#5C4326',
      wood: '#7E532E',
      vine: '#3D7A44',
      leaf: '#C94B28',
      brass: '#D4A24C',
      iron: '#3A414A',
      wax: '#FFF3D6',
      ember: '#FF9E2C'
    },
    heirloom_jade: {
      rind: '#4E7F5E',
      flesh: '#E8C57B',
      stem: '#4D3D28',
      wood: '#6D4B2F',
      vine: '#336641',
      leaf: '#D48A2C',
      brass: '#D4A24C',
      iron: '#363E47',
      wax: '#FFF6E2',
      ember: '#FFAE38'
    },
    ghost_ivory: {
      rind: '#EAE2D0',
      flesh: '#DFC69B',
      stem: '#5F5243',
      wood: '#5E4636',
      vine: '#4A6E53',
      leaf: '#B64B3A',
      brass: '#C9A45A',
      iron: '#323842',
      wax: '#F5EFE2',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_orange;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rX = gourdWidth * 0.5 * S;
  const rZ = rX * 0.96;
  const bodyH = gourdWidth * 0.78 * S;
  const plinthH = hasVineWreath ? 0.036 * S : 0;
  const gourdBaseY = hasVineWreath ? plinthH - 0.008 * S : 0;
  const cutH = bodyH * 0.74;
  const rimY = gourdBaseY + cutH;
  const rRimOuter = rX * 0.74;
  const rRimInner = rRimOuter - 0.028 * S;
  const lidH = bodyH * 0.26;
  const lidHingeY = rimY;
  const lidHingeZ = -rRimOuter * 0.96;
  const rPlinth = rX * 1.18;
  const rCandle = 0.040 * S;
  const candleH = Math.min(0.115 * S, cutH * 0.44);

  const L = strictLayout({
    S, rX, rZ, bodyH, plinthH, gourdBaseY, cutH, rimY,
    rRimOuter, rRimInner, lidH, lidHingeY, lidHingeZ,
    rPlinth, rCandle, candleH, hasVineWreath
  });

  const matRind = makeMat('mat_gourd_rind', 'primary_surface', {
    color: pal.rind,
    roughness: 0.44,
    metalness: 0.04,
    aoMode: 'warm',
    microTexture: true,
    microKind: 'hide_wrinkle',
    normalScale: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matFlesh = makeMat('mat_gourd_flesh', 'organic_skin', {
    color: pal.flesh,
    roughness: 0.78,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matStem = makeMat('mat_gourd_stem', 'wood_natural', {
    color: pal.stem,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    normalScale: 0.48
  });
  const matWood = makeMat('mat_gourd_plinth', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.35
  });
  const matVine = makeMat('mat_gourd_vine', 'secondary_trim', {
    color: pal.vine,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLeaf = makeMat('mat_gourd_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.78,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_gourd_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_gourd_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_gourd_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.38,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_gourd_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_orange;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_gourd_rind) matByName.mat_gourd_rind.color.set(p.rind);
    if (matByName.mat_gourd_flesh) matByName.mat_gourd_flesh.color.set(p.flesh);
    if (matByName.mat_gourd_stem) matByName.mat_gourd_stem.color.set(p.stem);
    if (matByName.mat_gourd_plinth) matByName.mat_gourd_plinth.color.set(p.wood);
    if (matByName.mat_gourd_vine) matByName.mat_gourd_vine.color.set(p.vine);
    if (matByName.mat_gourd_leaf) matByName.mat_gourd_leaf.color.set(p.leaf);
    if (matByName.mat_gourd_brass) matByName.mat_gourd_brass.color.set(p.brass);
    if (matByName.mat_gourd_iron) matByName.mat_gourd_iron.color.set(p.iron);
    if (matByName.mat_gourd_wax) matByName.mat_gourd_wax.color.set(p.wax);
    if (matByName.mat_gourd_ember) {
      matByName.mat_gourd_ember.color.set(eHex);
      setDayEmissive(matByName.mat_gourd_ember, eHex, 0.26);
      setNightEmissive(matByName.mat_gourd_ember, eHex, 1.65);
    }
  });

  // 1. Hollow Gourd Basin (Watertight thick-walled shell)
  const basinPts = [
    [0, 0],
    [L.rX * 0.54, 0],
    [L.rX * 0.78, L.cutH * 0.14],
    [L.rX * 0.90, L.cutH * 0.44],
    [L.rX * 0.86, L.cutH * 0.76],
    [L.rRimOuter, L.cutH],
    [L.rRimInner, L.cutH],
    [L.rRimInner * 1.06, L.cutH * 0.72],
    [L.rRimInner * 1.08, L.cutH * 0.36],
    [L.rRimInner * 0.76, 0.032 * S],
    [0, 0.032 * S]
  ];
  const basinGeo = makeLatheProfile(basinPts, lodSeg(24, 14), [1.0, 1.0, L.rZ / L.rX]);
  const basinMesh = markNamedPart(makeMesh('gourd_hollow_body', basinGeo, matRind));
  basinMesh.position.set(0, L.gourdBaseY, 0);
  basinMesh.userData.aoOccluder = false;
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Carved flesh rim ring at the top opening
  const rimRingPts = [
    [L.rRimInner - 0.002 * S, -0.004 * S],
    [L.rRimOuter + 0.002 * S, -0.004 * S],
    [L.rRimOuter + 0.004 * S, 0.005 * S],
    [L.rRimInner - 0.002 * S, 0.005 * S],
    [L.rRimInner - 0.002 * S, -0.004 * S]
  ];
  const rimRingGeo = makeLatheProfile(rimRingPts, lodSeg(24, 14), [1.0, 1.0, L.rZ / L.rX]);
  const rimRing = markNamedPart(makeMesh('gourd_carved_rim', rimRingGeo, matFlesh));
  rimRing.position.set(0, L.rimY, 0);
  animGroup.add(rimRing);
  rimRingGeo.dispose();

  // 2. Radial Plump Squash Ribs (10 organic lobes)
  const ribCount = 10;
  const ribPts = [
    [0, 0.004 * S],
    [L.rX * 0.22, 0.012 * S],
    [L.rX * 0.30, L.cutH * 0.22],
    [L.rX * 0.33, L.cutH * 0.48],
    [L.rX * 0.30, L.cutH * 0.74],
    [L.rX * 0.21, L.cutH * 0.96],
    [0, L.cutH * 1.01]
  ];
  const ribGeo = makeLatheProfile(ribPts, lodSeg(12, 8), [1.0, 1.0, 0.86]);
  for (let i = 0; i < ribCount; i++) {
    const ang = ((i + 0.5) / ribCount) * Math.PI * 2;
    const ribRadX = L.rX * 0.69;
    const ribRadZ = L.rZ * 0.69;
    const rib = makeMesh(`gourd_rib_${i}`, ribGeo, matRind);
    const bulgeJitter = 0.96 + rand() * 0.08;
    rib.scale.set(bulgeJitter, 1.0, bulgeJitter);
    rib.position.set(Math.sin(ang) * ribRadX, L.gourdBaseY, Math.cos(ang) * ribRadZ);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Sculpted 3D Carved Face (Front +Z: Eyes, Nose, Zigzag Grin & Teeth)
  const eyeShape = [
    [-0.044 * S, -0.026 * S],
    [0.044 * S, -0.026 * S],
    [0.008 * S, 0.036 * S]
  ];
  const eyeRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeShape, 0.056 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const eyeGlowShape = [
    [-0.031 * S, -0.016 * S],
    [0.031 * S, -0.016 * S],
    [0.006 * S, 0.024 * S]
  ];
  const eyeGlowGeo = makeBeveledExtrude(eyeGlowShape, 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eyeAng = sx * 0.34;
    const eyeX = Math.sin(eyeAng) * (L.rX * 0.91);
    const eyeZ = Math.cos(eyeAng) * (L.rZ * 0.91);
    const eyeY = L.gourdBaseY + L.cutH * 0.68;

    const eyeRim = markNamedPart(makeMesh(`carved_eye_${side}_rim`, eyeRimGeo, matFlesh));
    eyeRim.position.set(eyeX, eyeY, eyeZ);
    eyeRim.rotation.set(-0.08, eyeAng, sx * -0.10);
    if (sx < 0) eyeRim.scale.x = 1.0;
    animGroup.add(eyeRim);

    const eyeGlow = makeMesh(`carved_eye_${side}_glow`, eyeGlowGeo, matEmber, false);
    eyeGlow.position.set(
      Math.sin(eyeAng) * (L.rX * 0.91 + 0.026 * S),
      eyeY,
      Math.cos(eyeAng) * (L.rZ * 0.91 + 0.026 * S)
    );
    eyeGlow.rotation.set(-0.08, eyeAng, sx * -0.10);
    animGroup.add(eyeGlow);
  }
  eyeRimGeo.dispose();
  eyeGlowGeo.dispose();

  const noseShape = [
    [-0.024 * S, -0.016 * S],
    [0.024 * S, -0.016 * S],
    [0, 0.024 * S]
  ];
  const noseRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(noseShape, 0.056 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const noseRim = markNamedPart(makeMesh('carved_nose_rim', noseRimGeo, matFlesh));
  noseRim.position.set(0, L.gourdBaseY + L.cutH * 0.50, L.rZ * 0.94);
  animGroup.add(noseRim);
  noseRimGeo.dispose();

  const noseGlowShape = [
    [-0.015 * S, -0.010 * S],
    [0.015 * S, -0.010 * S],
    [0, 0.014 * S]
  ];
  const noseGlowGeo = makeBeveledExtrude(noseGlowShape, 0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const noseGlow = makeMesh('carved_nose_glow', noseGlowGeo, matEmber, false);
  noseGlow.position.set(0, L.gourdBaseY + L.cutH * 0.50, L.rZ * 0.94 + 0.026 * S);
  animGroup.add(noseGlow);
  noseGlowGeo.dispose();

  const mouthShape = [
    [-0.108 * S, 0.022 * S],
    [-0.055 * S, 0.004 * S],
    [0, 0.000 * S],
    [0.055 * S, 0.004 * S],
    [0.108 * S, 0.022 * S],
    [0.082 * S, -0.032 * S],
    [0.028 * S, -0.044 * S],
    [-0.028 * S, -0.044 * S],
    [-0.082 * S, -0.032 * S]
  ];
  const mouthRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mouthShape, 0.068 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const mouthRim = markNamedPart(makeMesh('carved_mouth_rim', mouthRimGeo, matFlesh));
  mouthRim.position.set(0, L.gourdBaseY + L.cutH * 0.30, L.rZ * 0.89);
  mouthRim.rotation.x = 0.08;
  animGroup.add(mouthRim);
  mouthRimGeo.dispose();

  const mouthGlowShape = [
    [-0.092 * S, 0.012 * S],
    [0, -0.006 * S],
    [0.092 * S, 0.012 * S],
    [0.068 * S, -0.024 * S],
    [0, -0.034 * S],
    [-0.068 * S, -0.024 * S]
  ];
  const mouthGlowGeo = makeBeveledExtrude(mouthGlowShape, 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const mouthGlow = makeMesh('carved_mouth_glow', mouthGlowGeo, matEmber, false);
  mouthGlow.position.set(0, L.gourdBaseY + L.cutH * 0.30, L.rZ * 0.89 + 0.031 * S);
  mouthGlow.rotation.x = 0.08;
  animGroup.add(mouthGlow);
  mouthGlowGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const toothTop = makeMesh('carved_tooth_top', toothGeo, matFlesh);
  toothTop.position.set(-0.034 * S, L.gourdBaseY + L.cutH * 0.30 - 0.004 * S, L.rZ * 0.89 + 0.034 * S);
  animGroup.add(toothTop);

  const toothBot = makeMesh('carved_tooth_bot', toothGeo, matFlesh);
  toothBot.position.set(0.036 * S, L.gourdBaseY + L.cutH * 0.30 - 0.026 * S, L.rZ * 0.89 + 0.034 * S);
  animGroup.add(toothBot);
  toothGeo.dispose();

  // 4. Side Brass Carry Lugs & Drop Rings (+/-X)
  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const lugRingGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, 16);
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lugX = sx * (L.rX * 0.98);
    const lugY = L.gourdBaseY + L.cutH * 0.58;
    const lugPlate = makeMesh(`gourd_lug_${side}`, lugPlateGeo, matIron);
    lugPlate.position.set(lugX, lugY, 0);
    animGroup.add(lugPlate);

    const lugRing = markNamedPart(makeMesh(`gourd_ring_${side}`, lugRingGeo, matBrass));
    lugRing.rotation.y = Math.PI * 0.5;
    lugRing.rotation.z = sx * 0.14;
    lugRing.position.set(sx * (L.rX * 0.98 + 0.018 * S), lugY - 0.026 * S, 0);
    animGroup.add(lugRing);

    const lugRivet = makeMesh(`gourd_lug_rivet_${side}`, rivetGeo, matBrass);
    lugRivet.position.set(sx * (L.rX * 0.98 + 0.011 * S), lugY + 0.014 * S, 0);
    animGroup.add(lugRivet);
  }
  lugPlateGeo.dispose();
  lugRingGeo.dispose();

  // 5. Rear Brass Strap Hinge & Medallion Crest (-Z Back-3/4 Detail)
  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.072 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const baseStrap = markNamedPart(makeMesh('gourd_hinge_base_strap', baseStrapGeo, matBrass));
  baseStrap.position.set(0, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.012 * S);
  baseStrap.rotation.x = 0.22;
  animGroup.add(baseStrap);
  baseStrapGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.064 * S, 10);
  const knuckle = makeMesh('gourd_hinge_knuckle', knuckleGeo, matIron);
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(0, L.lidHingeY, L.lidHingeZ - 0.006 * S);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  for (const rx of [-0.015 * S, 0.015 * S]) {
    const hRiv = makeMesh(`gourd_hinge_rivet_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    hRiv.position.set(rx, L.lidHingeY - 0.044 * S, L.lidHingeZ - 0.025 * S);
    animGroup.add(hRiv);
  }
  rivetGeo.dispose();

  const plaquePts = [];
  const rPlaque = 0.046 * S;
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    plaquePts.push([Math.cos(a) * rPlaque, Math.sin(a) * rPlaque]);
  }
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const rearPlaque = markNamedPart(makeMesh('gourd_rear_medallion', plaqueGeo, matBrass));
  rearPlaque.position.set(0, L.gourdBaseY + L.cutH * 0.44, -L.rZ * 0.96);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_gourd_medallion_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A3117';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5CF7A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.42, w * 0.72);
    ctx2d.font = 'bold 22px serif';
    ctx2d.fillText('NO. 10', w * 0.5, h * 0.65, w * 0.60);
  }, { size: 128, clipCircle: true, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('gourd_rear_medallion_decal', rearPlaque, matMedallionDecal, [rPlaque * 1.72, rPlaque * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Interior Beeswax Candle, Brass Saucer & Glowing Flame
  const saucerPts = [
    [0, 0],
    [L.rCandle * 1.48, 0],
    [L.rCandle * 1.62, 0.012 * S],
    [L.rCandle * 1.46, 0.016 * S],
    [L.rCandle * 1.25, 0.008 * S],
    [0, 0.008 * S]
  ];
  const saucerGeo = makeLatheProfile(saucerPts, lodSeg(16, 10));
  const saucerMesh = markNamedPart(makeMesh('interior_candle_saucer', saucerGeo, matBrass));
  saucerMesh.position.set(0, L.gourdBaseY + 0.030 * S, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const candlePts = [
    [0, 0],
    [L.rCandle, 0],
    [L.rCandle * 1.03, L.candleH * 0.45],
    [L.rCandle * 0.96, L.candleH * 0.92],
    [L.rCandle * 0.86, L.candleH],
    [L.rCandle * 0.52, L.candleH * 0.91],
    [0, L.candleH * 0.89]
  ];
  const candleGeo = makeLatheProfile(candlePts, lodSeg(16, 10));
  const candleMesh = markNamedPart(makeMesh('interior_beeswax_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.gourdBaseY + 0.036 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 0.72, scaleY: 1.8, scaleZ: 0.72, seed: 11 });
  for (const [dIdx, dAng, dH] of [[1, 0.4, 0.78], [2, 2.3, 0.68], [3, 4.5, 0.74]]) {
    const drip = makeMesh(`candle_wax_drip_${dIdx}`, dripGeo, matWax);
    drip.position.set(Math.sin(dAng) * (L.rCandle * 0.95), L.gourdBaseY + 0.036 * S + L.candleH * dH, Math.cos(dAng) * (L.rCandle * 0.95));
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const wickGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0032 * S, 0.018 * S, 6);
  const wickMesh = makeMesh('interior_candle_wick', wickGeo, matIron);
  wickMesh.position.set(0, L.gourdBaseY + 0.036 * S + L.candleH * 0.96, 0);
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const flamePts = [
    [0, 0],
    [0.013 * S, 0.009 * S],
    [0.014 * S, 0.022 * S],
    [0.007 * S, 0.040 * S],
    [0, 0.052 * S]
  ];
  const flameGeo = makeLatheProfile(flamePts, lodSeg(12, 8));
  const flameMesh = markNamedPart(makeMesh('interior_candle_flame', flameGeo, matEmber, false));
  flameMesh.position.set(0, L.gourdBaseY + 0.036 * S + L.candleH * 1.02, 0);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // 7. Hinged Gourd Crown Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidCapPts = [
    [0, 0.012 * S],
    [L.rRimInner * 0.94, 0.012 * S],
    [L.rRimOuter * 1.01, 0.006 * S],
    [L.rRimOuter * 0.96, L.lidH * 0.44],
    [L.rRimOuter * 0.62, L.lidH * 0.88],
    [L.rRimOuter * 0.24, L.lidH * 1.02],
    [0, L.lidH * 0.94]
  ];
  const lidCapGeo = makeLatheProfile(lidCapPts, lodSeg(24, 14), [1.0, 1.0, L.rZ / L.rX]);
  const lidCap = markNamedPart(makeMesh('gourd_lid_cap', lidCapGeo, matRind));
  lidCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidUnderPts = [
    [0, -0.008 * S],
    [L.rRimInner * 0.92, -0.008 * S],
    [L.rRimInner * 0.96, 0.008 * S],
    [0, 0.010 * S]
  ];
  const lidUnderGeo = makeLatheProfile(lidUnderPts, lodSeg(20, 12), [1.0, 1.0, L.rZ / L.rX]);
  const lidUnder = makeMesh('gourd_lid_flesh_lip', lidUnderGeo, matFlesh);
  lidUnder.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidUnder);
  lidUnderGeo.dispose();

  // Radial crown ribs for rich top-down silhouette
  const lidRibPts = [
    [0, 0.004 * S],
    [L.rRimOuter * 0.22, 0.012 * S],
    [L.rRimOuter * 0.26, L.lidH * 0.48],
    [L.rRimOuter * 0.16, L.lidH * 0.92],
    [0, L.lidH * 1.02]
  ];
  const lidRibGeo = makeLatheProfile(lidRibPts, lodSeg(10, 8), [0.85, 1.0, 1.15]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const lRib = makeMesh(`gourd_lid_rib_${i}`, lidRibGeo, matRind);
    lRib.position.set(
      Math.sin(a) * (L.rRimOuter * 0.56),
      0.004 * S,
      lidCenterZ + Math.cos(a) * (L.rRimOuter * 0.56 * (L.rZ / L.rX))
    );
    lRib.rotation.y = a;
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  // Gnarled curved squash stem + woody calyx + curling tendrils + crown leaf
  const calyxPts = [
    [0, -0.006 * S],
    [0.048 * S, -0.004 * S],
    [0.042 * S, 0.014 * S],
    [0.024 * S, 0.028 * S],
    [0, 0.032 * S]
  ];
  const calyxGeo = makeLatheProfile(calyxPts, 7);
  const calyxMesh = markNamedPart(makeMesh('gourd_stem_calyx', calyxGeo, matStem));
  calyxMesh.position.set(0, L.lidH * 0.92, lidCenterZ);
  lidOffset.add(calyxMesh);
  calyxGeo.dispose();

  const stemCurve = [
    [0, L.lidH * 0.90, lidCenterZ],
    [0.008 * S, L.lidH * 0.90 + 0.045 * S, lidCenterZ - 0.008 * S],
    [0.028 * S, L.lidH * 0.90 + 0.088 * S, lidCenterZ - 0.022 * S],
    [0.056 * S, L.lidH * 0.90 + 0.114 * S, lidCenterZ - 0.010 * S],
    [0.072 * S, L.lidH * 0.90 + 0.104 * S, lidCenterZ + 0.012 * S]
  ];
  const stemGeo = makeTaperedTube(stemCurve, [0.028 * S, 0.022 * S, 0.017 * S, 0.014 * S, 0.010 * S], 14, 7, { capEnds: true });
  const stemMesh = markNamedPart(makeMesh('gourd_curved_stem', stemGeo, matStem));
  lidOffset.add(stemMesh);
  stemGeo.dispose();

  const tendril1Pts = [
    [0.020 * S, L.lidH * 0.96, lidCenterZ + 0.012 * S],
    [0.055 * S, L.lidH * 0.96 + 0.022 * S, lidCenterZ + 0.035 * S],
    [0.082 * S, L.lidH * 0.96 + 0.004 * S, lidCenterZ + 0.016 * S],
    [0.068 * S, L.lidH * 0.96 + 0.024 * S, lidCenterZ - 0.012 * S],
    [0.096 * S, L.lidH * 0.96 + 0.016 * S, lidCenterZ - 0.026 * S]
  ];
  const tendril1Geo = makeTaperedTube(tendril1Pts, [0.006 * S, 0.005 * S, 0.0045 * S, 0.0038 * S, 0.0025 * S], 16, 6, { capEnds: true });
  lidOffset.add(makeMesh('gourd_stem_tendril_1', tendril1Geo, matVine));
  tendril1Geo.dispose();

  const tendril2Pts = [
    [-0.018 * S, L.lidH * 0.96, lidCenterZ - 0.010 * S],
    [-0.054 * S, L.lidH * 0.96 + 0.016 * S, lidCenterZ - 0.028 * S],
    [-0.074 * S, L.lidH * 0.96 - 0.004 * S, lidCenterZ - 0.008 * S],
    [-0.062 * S, L.lidH * 0.96 + 0.018 * S, lidCenterZ + 0.018 * S]
  ];
  const tendril2Geo = makeTaperedTube(tendril2Pts, [0.0055 * S, 0.0045 * S, 0.0038 * S, 0.0025 * S], 14, 6, { capEnds: true });
  lidOffset.add(makeMesh('gourd_stem_tendril_2', tendril2Geo, matVine));
  tendril2Geo.dispose();

  const leafShape = [
    [0, -0.006 * S],
    [0.028 * S, 0.014 * S],
    [0.044 * S, 0.048 * S],
    [0.018 * S, 0.056 * S],
    [0, 0.088 * S],
    [-0.018 * S, 0.056 * S],
    [-0.044 * S, 0.048 * S],
    [-0.028 * S, 0.014 * S]
  ];
  const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafShape, 0.009 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const crownLeaf = markNamedPart(makeMesh('gourd_crown_leaf', leafGeo, matLeaf));
  crownLeaf.position.set(-0.024 * S, L.lidH * 0.92, lidCenterZ + 0.016 * S);
  crownLeaf.rotation.set(0.24, -0.58, 0.22);
  lidOffset.add(crownLeaf);

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.058 * S, 0.005 * S, 1, 2.8));
  const lidStrap = makeMesh('gourd_hinge_lid_strap', lidStrapGeo, matBrass);
  lidStrap.position.set(0, 0.016 * S, 0.026 * S);
  lidStrap.rotation.x = -0.34;
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  // 8. Optional Cozy Wood Plinth & Autumn Vine Wreath (hasVineWreath)
  if (L.hasVineWreath) {
    const plinthPts = [
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth * 1.02, L.plinthH * 0.45],
      [L.rPlinth * 0.96, L.plinthH],
      [0, L.plinthH]
    ];
    const plinthGeo = makeLatheProfile(plinthPts, lodSeg(24, 14));
    const plinthMesh = markNamedPart(makeMesh('gourd_wood_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const vineLoopPts = [];
    const vineSegs = 18;
    for (let v = 0; v < vineSegs; v++) {
      const a = (v / vineSegs) * Math.PI * 2;
      const rLoop = L.rX * (0.94 + 0.06 * Math.sin(a * 3));
      vineLoopPts.push([
        Math.sin(a) * rLoop,
        L.plinthH + 0.007 * S + 0.004 * S * Math.cos(a * 2),
        Math.cos(a) * (rLoop * (L.rZ / L.rX))
      ]);
    }
    const vineLoopGeo = makeTaperedTube(vineLoopPts, 0.010 * S, 24, 6, { closed: true });
    animGroup.add(markNamedPart(makeMesh('gourd_base_vine_wreath', vineLoopGeo, matVine)));
    vineLoopGeo.dispose();

    const leafAngles = [0.55, 1.55, 2.75, 4.10, 5.45];
    for (const [lIdx, lAng] of leafAngles.entries()) {
      const bLeaf = makeMesh(`gourd_base_leaf_${lIdx + 1}`, leafGeo, matLeaf);
      const rL = L.rX * 0.96;
      bLeaf.position.set(
        Math.sin(lAng) * rL,
        L.plinthH + 0.010 * S,
        Math.cos(lAng) * (rL * (L.rZ / L.rX))
      );
      bLeaf.rotation.set(0.08 + (rand() - 0.5) * 0.08, lAng, (rand() - 0.5) * 0.12);
      bLeaf.scale.setScalar(0.86 + rand() * 0.22);
      animGroup.add(bLeaf);
    }

    const budGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.0, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.15, seed: 19 });
    for (const [bIdx, bAng] of [[1, 0.95], [2, 4.75]]) {
      const bud = makeMesh(`gourd_mini_bud_${bIdx}`, budGeo, matRind);
      const rB = L.rX * 1.02;
      bud.position.set(Math.sin(bAng) * rB, L.plinthH + 0.015 * S, Math.cos(bAng) * (rB * (L.rZ / L.rX)));
      bud.rotation.y = bAng;
      animGroup.add(bud);
    }
    budGeo.dispose();
  }
  leafGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.gourdBaseY + L.cutH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.015 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_gourd_body',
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