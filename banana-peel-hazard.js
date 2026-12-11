// Asset: banana_peel_hazard | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'banana_peel_hazard',
  name: 'Banana Peel Hazard',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'slip_hazard', 'arcade_obstacle', 'customizable_colorway'],
  sceneTags: ['minigame', 'racing', 'hazard', 'banana', 'trap', 'obstacle', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex above the banana stem for floating status icons or warning VFX',
    hazard_fx: 'Ground center of the slip zone for impact sparks or cartoon spin trails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ripe',
      options: ['classic_ripe', 'green_unripe', 'golden_turbo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    peelSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    peelCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 3,
      max: 5,
      step: 1
    },
    hasHazardKit: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Arcade Peel',
      values: { colorway: 'classic_ripe', accentColor: '', peelSpread: 1.0, peelCount: 3, hasHazardKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unripe Peel',
      values: { colorway: 'green_unripe', accentColor: '', peelSpread: 0.75, peelCount: 3, hasHazardKit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Mega-Peel',
      values: { colorway: 'golden_turbo', accentColor: '#FF9E2C', peelSpread: 1.25, peelCount: 5, hasHazardKit: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Neon Night Hazard',
      values: { colorway: 'classic_ripe', accentColor: '#00E5FF', peelSpread: 1.05, peelCount: 4, hasHazardKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Quad Peel',
      values: { colorway: 'golden_turbo', accentColor: '#FF3B6B', peelSpread: 1.15, peelCount: 4, hasHazardKit: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'arcade_boost_pad',
    'traffic_cone_obstacle',
    'bouncy_bumper_post',
    'oil_slick_hazard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ripe', 'green_unripe', 'golden_turbo'], 'classic_ripe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const peelSpread = clamp(options.peelSpread, 0.75, 1.25, 1.0);
  const peelCount = clampInt(options.peelCount, 3, 5, 3);
  const hasHazardKit = options.hasHazardKit !== undefined ? Boolean(options.hasHazardKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, peelSpread, peelCount, hasHazardKit, nightMode, scale: scaleVal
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
    classic_ripe: { outer: '#F4C632', inner: '#FFF3C8', stem: '#5E4226', iron: '#383F48', brass: '#D9A441', puddle: '#9BDDF7', glow: '#FF9E2C' },
    green_unripe: { outer: '#8BC34A', inner: '#F4F7D2', stem: '#49632B', iron: '#3A424C', brass: '#C7A955', puddle: '#8CE2C8', glow: '#3FB950' },
    golden_turbo: { outer: '#FFB82E', inner: '#FFF6D8', stem: '#7A4A1D', iron: '#323742', brass: '#F0C04E', puddle: '#FFE484', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ripe;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const crownY = 0.245 * S;
  const rCrown = 0.056 * S;
  const rMax = 0.31 * peelSpread * S;
  const rPuddle = rMax * 0.92;
  const rRing = rMax + 0.088 * S;
  const stemH = 0.115 * S;
  const stemTopY = crownY + stemH + 0.025 * S;
  const signW = 0.165 * S;
  const signH = 0.155 * S;
  const signPostH = 0.21 * S;
  const L = strictLayout({
    S, peelSpread, peelCount, crownY, rCrown, rMax, rPuddle, rRing,
    stemH, stemTopY, signW, signH, signPostH
  });

  const matPeelOuter = makeMat('mat_peel_outer', 'primary_surface', {
    color: pal.outer, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.22, clearcoatRoughness: 0.34, hdrClearcoat: 0.48,
    aoAxis: 'y', aoMode: 'warm'
  });
  const matPeelInner = makeMat('mat_peel_inner', 'organic_skin', {
    color: pal.inner, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.35,
    aoAxis: 'y', aoMode: 'warm'
  });
  const matStemWood = makeMat('mat_stem_wood', 'wood_natural', {
    color: pal.stem, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.55
  });
  const matRingIron = makeMat('mat_ring_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrassStud = makeMat('mat_brass_stud', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSlipPuddle = makeMat('mat_slip_puddle', 'glass_clear', {
    color: pal.puddle, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.72, depthWrite: false,
    clearcoat: 0.4, hdrClearcoat: 0.85
  });
  const matHazardGlow = makeMat('mat_hazard_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ripe;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_peel_outer) matByName.mat_peel_outer.color.set(p.outer);
    if (matByName.mat_peel_inner) matByName.mat_peel_inner.color.set(p.inner);
    if (matByName.mat_stem_wood) matByName.mat_stem_wood.color.set(p.stem);
    if (matByName.mat_ring_iron) matByName.mat_ring_iron.color.set(p.iron);
    if (matByName.mat_brass_stud) matByName.mat_brass_stud.color.set(p.brass);
    if (matByName.mat_slip_puddle) matByName.mat_slip_puddle.color.set(p.puddle);
    if (matByName.mat_hazard_glow) {
      matByName.mat_hazard_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hazard_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_hazard_glow, gHex, 1.45);
    }
  });

  // 1. Glossy wet slip puddle & satellite droplets grounded on y = 0
  const puddlePts = [];
  const puddleSegs = 20;
  for (let i = 0; i < puddleSegs; i++) {
    const a = (i / puddleSegs) * Math.PI * 2;
    const lobe = 1.0 + 0.16 * Math.sin(a * 3.0 + 0.4) + 0.09 * Math.cos(a * 5.0 - 0.8);
    puddlePts.push([Math.cos(a) * L.rPuddle * lobe, Math.sin(a) * L.rPuddle * lobe]);
  }
  const puddleGeo = makeBeveledExtrude(puddlePts, 0.006 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 1
  });
  const puddleMesh = markNamedPart(makeMesh('slip_puddle_main', puddleGeo, matSlipPuddle, false));
  puddleMesh.position.set(0, 0.004 * S, 0);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  const dropGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.95, seed: 13
  });
  for (const [idx, dx, dz, ds] of [[1, 0.88, 0.56, 1.0], [2, -0.78, -0.68, 0.82]]) {
    const drop = makeMesh(`slip_droplet_${idx}`, dropGeo, matSlipPuddle, false);
    drop.position.set(dx * L.rPuddle, 0.007 * S, dz * L.rPuddle);
    drop.scale.setScalar(ds);
    drop.rotation.y = idx * 1.1;
    animGroup.add(drop);
  }
  dropGeo.dispose();

  // 2. Central peel crown, inner fruit stub, curved stem & core beacon
  const crownProfile = [
    [0, 0],
    [L.rCrown * 0.82, 0.005 * S],
    [L.rCrown * 1.12, 0.032 * S],
    [L.rCrown * 0.92, 0.072 * S],
    [L.rCrown * 0.56, 0.105 * S],
    [0, 0.112 * S]
  ];
  const crownGeo = makeLatheProfile(crownProfile, lodSeg(16, 10));
  const crownMesh = markNamedPart(makeMesh('peel_crown_core', crownGeo, matPeelOuter));
  crownMesh.position.set(0, L.crownY - 0.052 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const stubProfile = [
    [0, 0],
    [L.rCrown * 0.68, 0.004 * S],
    [L.rCrown * 0.86, 0.042 * S],
    [L.rCrown * 0.74, 0.095 * S],
    [L.rCrown * 0.42, 0.128 * S],
    [0, 0.135 * S]
  ];
  const stubGeo = makeLatheProfile(stubProfile, lodSeg(14, 10));
  const stubMesh = markNamedPart(makeMesh('peel_fruit_stub', stubGeo, matPeelInner));
  stubMesh.position.set(0, L.crownY - 0.145 * S, 0);
  animGroup.add(stubMesh);
  stubGeo.dispose();

  const stemPts = [
    [0, L.crownY + 0.036 * S, 0],
    [0.012 * S, L.crownY + L.stemH * 0.45, -0.010 * S],
    [0.036 * S, L.crownY + L.stemH * 0.86, -0.022 * S],
    [0.056 * S, L.crownY + L.stemH * 1.06, -0.028 * S]
  ];
  const stemGeo = makeTaperedTube(
    stemPts,
    [0.028 * S, 0.022 * S, 0.020 * S, 0.024 * S],
    lodSeg(10, 8),
    lodSeg(8, 6),
    { profile: 'round', capEnds: true }
  );
  const stemMesh = markNamedPart(makeMesh('peel_stem_stalk', stemGeo, matStemWood));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const stemCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.027 * S, 0.003 * S],
    [0.026 * S, 0.016 * S],
    [0.018 * S, 0.022 * S],
    [0, 0.023 * S]
  ], lodSeg(10, 8)));
  const stemCap = markNamedPart(makeMesh('peel_stem_cap', stemCapGeo, matStemWood));
  stemCap.position.set(0.054 * S, L.crownY + L.stemH * 1.02, -0.027 * S);
  stemCap.rotation.set(-0.22, 0.15, -0.46);
  animGroup.add(stemCap);
  stemCapGeo.dispose();

  const crownBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const crownBeacon = markNamedPart(makeMesh('peel_crown_beacon', crownBeaconGeo, matHazardGlow, false));
  crownBeacon.position.set(0, L.crownY - 0.125 * S, 0);
  animGroup.add(crownBeacon);
  crownBeaconGeo.dispose();

  // 3. Sculpted splayed banana petals (outer skin + cream pith + dorsal rib + dark tip + organic bruise spot)
  const tipGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 5
  });
  const spotGeo = makeSmoothBlob(0.018 * S, {
    wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.2, scaleY: 0.45, scaleZ: 0.9, seed: 19
  });

  for (let i = 0; i < L.peelCount; i++) {
    const jitterAng = (rand() - 0.5) * 0.12;
    const ang = (i / L.peelCount) * Math.PI * 2 + 0.36 + jitterAng;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const spreadMod = 0.94 + (i % 2) * 0.10;
    const rEnd = L.rMax * spreadMod;

    const outerPts = [
      [ca * 0.012 * S, L.crownY - 0.008 * S, sa * 0.012 * S],
      [ca * rEnd * 0.28, L.crownY + 0.022 * S, sa * rEnd * 0.28],
      [ca * rEnd * 0.56, L.crownY * 0.54, sa * rEnd * 0.56],
      [ca * rEnd * 0.78, 0.024 * S, sa * rEnd * 0.78],
      [ca * rEnd * 0.93, 0.019 * S, sa * rEnd * 0.93],
      [ca * rEnd * 1.02, 0.052 * S, sa * rEnd * 1.02]
    ];
    const outerRadii = [
      0.044 * S, 0.056 * S, 0.062 * S, 0.054 * S, 0.040 * S, 0.018 * S
    ];
    const outerGeo = makeTaperedTube(outerPts, outerRadii, lodSeg(16, 10), lodSeg(10, 8), {
      profile: 'd_trim', aspect: 0.34, dFlat: 0.82, capEnds: true, normalHint: [0, 1, 0]
    });
    const outerMesh = markNamedPart(makeMesh(`peel_outer_${i + 1}`, outerGeo, matPeelOuter));
    animGroup.add(outerMesh);
    outerGeo.dispose();

    const innerPts = [
      [ca * 0.018 * S, L.crownY - 0.018 * S, sa * 0.018 * S],
      [ca * rEnd * 0.26, L.crownY + 0.006 * S, sa * rEnd * 0.26],
      [ca * rEnd * 0.52, L.crownY * 0.48, sa * rEnd * 0.52],
      [ca * rEnd * 0.76, 0.035 * S, sa * rEnd * 0.76],
      [ca * rEnd * 0.91, 0.030 * S, sa * rEnd * 0.91],
      [ca * rEnd * 0.99, 0.058 * S, sa * rEnd * 0.99]
    ];
    const innerRadii = [
      0.032 * S, 0.043 * S, 0.048 * S, 0.042 * S, 0.030 * S, 0.012 * S
    ];
    const innerGeo = makeTaperedTube(innerPts, innerRadii, lodSeg(14, 8), lodSeg(8, 6), {
      profile: 'ribbon', aspect: 0.28, capEnds: true, normalHint: [0, 1, 0]
    });
    const innerMesh = makeMesh(`peel_inner_${i + 1}`, innerGeo, matPeelInner);
    animGroup.add(innerMesh);
    innerGeo.dispose();

    const ribPts = [
      [ca * 0.022 * S, L.crownY + 0.004 * S, sa * 0.022 * S],
      [ca * rEnd * 0.30, L.crownY + 0.034 * S, sa * rEnd * 0.30],
      [ca * rEnd * 0.59, L.crownY * 0.58, sa * rEnd * 0.59],
      [ca * rEnd * 0.81, 0.030 * S, sa * rEnd * 0.81],
      [ca * rEnd * 0.95, 0.022 * S, sa * rEnd * 0.95]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.010 * S, 0.013 * S, 0.012 * S, 0.009 * S, 0.006 * S], lodSeg(12, 8), 6, {
      profile: 'round', capEnds: true
    });
    const ribMesh = makeMesh(`peel_rib_${i + 1}`, ribGeo, matPeelOuter);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const tipMesh = makeMesh(`peel_tip_${i + 1}`, tipGeo, matStemWood);
    tipMesh.position.set(ca * rEnd * 1.03, 0.054 * S, sa * rEnd * 1.03);
    tipMesh.rotation.y = -ang;
    animGroup.add(tipMesh);

    const spotMesh = makeMesh(`peel_spot_${i + 1}`, spotGeo, matStemWood);
    spotMesh.position.set(
      ca * rEnd * 0.55 + sa * 0.018 * S,
      L.crownY * 0.59,
      sa * rEnd * 0.55 - ca * 0.018 * S
    );
    spotMesh.rotation.set(0.35, -ang, 0.25);
    animGroup.add(spotMesh);
  }
  tipGeo.dispose();
  spotGeo.dispose();

  // 4. Optional arcade hazard ring, brass bolts, glowing warning pips & mini caution sign
  if (hasHazardKit) {
    const ringPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * L.rRing, 0.014 * S, Math.sin(a) * L.rRing]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.020 * S, lodSeg(28, 18), lodSeg(8, 6), {
      profile: 'd_trim', aspect: 0.72, dFlat: 0.9, closed: true, normalHint: [0, 1, 0]
    });
    const ringMesh = markNamedPart(makeMesh('hazard_ring_base', ringGeo, matRingIron));
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.028 * S, 0.052 * S, 0.008 * S, roleProfile.bevelSegments || 2, roleProfile.smoothness || 2.4));
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = Math.cos(a) * L.rRing;
      const sz = Math.sin(a) * L.rRing;
      const stud = makeMesh(`hazard_stud_${k + 1}`, studGeo, matBrassStud);
      stud.position.set(sx, 0.016 * S, sz);
      stud.rotation.y = -a;
      animGroup.add(stud);

      const pip = makeMesh(`hazard_beacon_${k + 1}`, pipGeo, matHazardGlow, false);
      pip.position.set(sx, 0.036 * S, sz);
      pip.rotation.y = a;
      animGroup.add(pip);
    }
    studGeo.dispose();
    pipGeo.dispose();

    const signGroup = makeGroup('hazard_sign_assembly');
    const signBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.030 * S, 0.068 * S, 0.009 * S, 1, 2.5));
    const signBase = makeMesh('hazard_sign_base', signBaseGeo, matRingIron);
    signBase.position.set(0, 0.015 * S, 0);
    signGroup.add(signBase);
    signBaseGeo.dispose();

    makeStrutBetween(
      'hazard_sign_post',
      [0, 0.022 * S, 0],
      [0, L.signPostH, 0],
      [0.013 * S, 0.011 * S],
      matBrassStud,
      { embed: 0.012 * S, radialSeg: 8, parent: signGroup }
    );

    const triPts = [
      [0, L.signH * 0.56],
      [L.signW * 0.54, -L.signH * 0.44],
      [-L.signW * 0.54, -L.signH * 0.44]
    ];
    const signPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, 0.018 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
    }));
    const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signPlateGeo, matRingIron));
    signPlate.position.set(0, L.signPostH + L.signH * 0.34, 0);
    signGroup.add(signPlate);
    signPlateGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_hazard_sign_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.08);
      ctx2d.lineTo(w * 0.92, h * 0.88);
      ctx2d.lineTo(w * 0.08, h * 0.88);
      ctx2d.closePath();
      ctx2d.fillStyle = '#F7C932';
      ctx2d.fill();
      ctx2d.lineWidth = 14;
      ctx2d.strokeStyle = '#232830';
      ctx2d.stroke();

      ctx2d.fillStyle = '#232830';
      ctx2d.font = 'bold 112px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('!', w * 0.5, h * 0.56, w * 0.45);

      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('SLIP', w * 0.5, h * 0.80, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.06, alphaTest: 0.3 });

    mountSurfaceDecal('hazard_sign_decal', signPlate, matSignDecal, [L.signW * 0.86, L.signH * 0.82], {
      face: '+z',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });

    const signAng = Math.PI * 0.72;
    signGroup.position.set(Math.cos(signAng) * L.rRing, 0, Math.sin(signAng) * L.rRing);
    signGroup.rotation.y = 0.42;
    animGroup.add(signGroup);
  }

  addSocket('top_stack', animGroup, [0, L.stemTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('hazard_fx', animGroup, [0, 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_banana_hazard',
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