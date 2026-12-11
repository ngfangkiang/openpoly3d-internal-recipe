// Asset: breakable_ceramic_urn | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stylized breakable ceramic dungeon urn with hollow lathe cavity, hinged stopper lid,
// procedural fracture seams, scattered floor shards, and interior loot crystal.

export const meta = {
  id: 'breakable_ceramic_urn',
  name: 'Breakable Ceramic Urn',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['urn', 'ceramic', 'pot', 'destructible', 'breakable', 'dungeon', 'loot', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow urn cavity for hidden coins, potions, or glowing loot drops',
    top_stack: 'Top center of the ceramic lid finial for stacking candles or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_classic',
      options: ['terracotta_classic', 'cobalt_porcelain', 'obsidian_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    urnHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.64,
      max: 1.14,
      step: 0.05
    },
    handleStyle: {
      type: 'select',
      group: 'structure',
      default: 'twin_loop',
      options: ['twin_loop', 'ring_ear', 'none']
    },
    crackState: {
      type: 'select',
      group: 'structure',
      default: 'fractured',
      options: ['intact', 'fractured', 'shattered_rim']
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
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Dungeon Urn',
      values: { colorway: 'terracotta_classic', accentColor: '', urnHeight: 0.86, handleStyle: 'twin_loop', crackState: 'fractured', openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Intact Jar',
      values: { colorway: 'terracotta_classic', accentColor: '', urnHeight: 0.64, handleStyle: 'none', crackState: 'intact', openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cobalt Amphora',
      values: { colorway: 'cobalt_porcelain', accentColor: '', urnHeight: 1.14, handleStyle: 'twin_loop', crackState: 'shattered_rim', openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Cracked Reliquary',
      values: { colorway: 'obsidian_reliquary', accentColor: '#00E5FF', urnHeight: 0.92, handleStyle: 'ring_ear', crackState: 'fractured', openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ring-Handled Shattered Urn',
      values: { colorway: 'cobalt_porcelain', accentColor: '#FF9E2C', urnHeight: 0.78, handleStyle: 'ring_ear', crackState: 'shattered_rim', openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'cracked_wooden_crate',
    'explosive_powder_keg',
    'shattered_ceramic_debris_pile',
    'dungeon_loot_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_classic', 'cobalt_porcelain', 'obsidian_reliquary'], 'terracotta_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const urnHeight = clamp(options.urnHeight, 0.64, 1.14, 0.86);
  const handleStyle = pick(options.handleStyle, ['twin_loop', 'ring_ear', 'none'], 'twin_loop');
  const crackState = pick(options.crackState, ['intact', 'fractured', 'shattered_rim'], 'fractured');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, urnHeight, handleStyle, crackState, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    terracotta_classic: {
      ceramic: '#B85D3B',
      clay: '#8C4A32',
      trim: '#E8CFA6',
      bronze: '#C89B4B',
      lining: '#2C221E',
      gold: '#F2B83B',
      glow: '#FF9E2C',
      decalBg: '#5C2C1D',
      decalStroke: '#E8CFA6'
    },
    cobalt_porcelain: {
      ceramic: '#E8EEF5',
      clay: '#9AA4B2',
      trim: '#2A59A8',
      bronze: '#D4A84E',
      lining: '#1F2A3C',
      gold: '#FFCA3A',
      glow: '#00E5FF',
      decalBg: '#1D3E78',
      decalStroke: '#E8EEF5'
    },
    obsidian_reliquary: {
      ceramic: '#383E4A',
      clay: '#252932',
      trim: '#7C8798',
      bronze: '#B88940',
      lining: '#171A21',
      gold: '#E5B24C',
      glow: '#FF3B6B',
      decalBg: '#1F232C',
      decalStroke: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = urnHeight / 0.86;
  const bodyH = urnHeight * 0.82;
  const footH = 0.056 * S;
  const rFoot = 0.168 * S;
  const rLower = 0.148 * S;
  const rBelly = 0.275 * S;
  const rShoulder = 0.232 * S;
  const rNeck = 0.132 * S;
  const rLip = 0.162 * S;
  const wallT = 0.024 * S;
  const yBelly = footH + bodyH * 0.50;
  const yShoulder = footH + bodyH * 0.74;
  const yNeck = footH + bodyH * 0.88;
  const yRim = footH + bodyH;
  const cavityFloorY = footH + bodyH * 0.54;
  const lidDomeH = 0.072 * S;
  const lidFinialH = 0.068 * S;
  const lidTotalH = lidDomeH + lidFinialH;
  const lidHingeY = yRim - 0.004 * S;
  const lidHingeZ = -rLip * 0.92;
  const rMedallion = 0.078 * S;

  const L = strictLayout({
    S, bodyH, footH, rFoot, rLower, rBelly, rShoulder, rNeck, rLip, wallT,
    yBelly, yShoulder, yNeck, yRim, cavityFloorY,
    lidDomeH, lidFinialH, lidTotalH, lidHingeY, lidHingeZ, rMedallion
  });

  const outerStations = [
    [L.rFoot * 0.96, L.footH * 0.72],
    [L.rLower, L.footH + L.bodyH * 0.10],
    [L.rBelly * 0.82, L.footH + L.bodyH * 0.28],
    [L.rBelly, L.yBelly],
    [L.rBelly * 0.97, L.footH + L.bodyH * 0.61],
    [L.rShoulder, L.yShoulder],
    [L.rNeck, L.yNeck],
    [L.rNeck * 1.06, L.footH + L.bodyH * 0.94],
    [L.rLip, L.yRim - 0.016 * S],
    [L.rLip * 0.99, L.yRim]
  ];

  const evalUrnRadiusAtY = (y) => {
    if (y <= outerStations[0][1]) return outerStations[0][0];
    for (let i = 0; i < outerStations.length - 1; i++) {
      const [r0, y0] = outerStations[i];
      const [r1, y1] = outerStations[i + 1];
      if (y <= y1) {
        const t = (y - y0) / Math.max(1e-5, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return outerStations[outerStations.length - 1][0];
  };

  const matCeramic = makeMat('mat_urn_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.36,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.28,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm',
    aoBottom: 0.76
  });
  const matClay = makeMat('mat_urn_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.45,
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_urn_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.08,
    clearcoat: 0.18,
    clearcoatRoughness: 0.32
  });
  const matBronze = makeMat('mat_urn_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matLining = makeMat('mat_urn_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.88,
    metalness: 0.02
  });
  const matGold = makeMat('mat_urn_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_urn_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.42 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_urn_ceramic) matByName.mat_urn_ceramic.color.set(p.ceramic);
    if (matByName.mat_urn_clay) matByName.mat_urn_clay.color.set(p.clay);
    if (matByName.mat_urn_trim) matByName.mat_urn_trim.color.set(p.trim);
    if (matByName.mat_urn_bronze) matByName.mat_urn_bronze.color.set(p.bronze);
    if (matByName.mat_urn_lining) matByName.mat_urn_lining.color.set(p.lining);
    if (matByName.mat_urn_gold) matByName.mat_urn_gold.color.set(p.gold);
    if (matByName.mat_urn_glow) {
      matByName.mat_urn_glow.color.set(gHex);
      setDayEmissive(matByName.mat_urn_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_urn_glow, gHex, 1.42);
    }
  });

  // 1. Primary Hollow Ceramic Urn Body (Watertight double-walled lathe)
  const urnProfile = [
    [0, L.footH * 0.65],
    ...outerStations,
    [L.rLip - L.wallT, L.yRim],
    [L.rLip - L.wallT * 1.15, L.yRim - 0.022 * S],
    [L.rNeck - L.wallT, L.yNeck],
    [L.rShoulder * 0.72, L.cavityFloorY + 0.06 * S],
    [L.rLower * 0.75, L.cavityFloorY],
    [0, L.cavityFloorY]
  ];
  const urnGeo = makeLatheProfile(urnProfile, lodSeg(24, 16), null, 34);
  const urnMesh = markNamedPart(makeMesh('urn_body', urnGeo, matCeramic));
  urnMesh.userData._isConcave = true;
  animGroup.add(urnMesh);
  urnGeo.dispose();

  // 2. Sculpted Clay Foot Plinth + 4 Bronze Foot Clamps
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.06, 0],
    [L.rFoot * 1.08, L.footH * 0.34],
    [L.rFoot * 1.02, L.footH * 0.78],
    [L.rFoot * 0.94, L.footH * 1.06],
    [0, L.footH * 1.06]
  ], lodSeg(16, 12), null, 38);
  const footMesh = markNamedPart(makeMesh('urn_foot_plinth', footGeo, matClay));
  animGroup.add(footMesh);
  footGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH * 0.92, 0.032 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const clampMesh = makeMesh(`urn_foot_clamp_${i + 1}`, clampGeo, matBronze);
    clampMesh.position.set(Math.sin(ang) * (L.rFoot * 1.02), L.footH * 0.48, Math.cos(ang) * (L.rFoot * 1.02));
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // 3. Raised Glazed Waist Band & Bronze Shoulder Hoop + Rivets
  const yWaist0 = L.footH + L.bodyH * 0.36;
  const yWaist1 = L.footH + L.bodyH * 0.43;
  const waistBandGeo = makeLatheProfile([
    [evalUrnRadiusAtY(yWaist0) - 0.008 * S, yWaist0],
    [evalUrnRadiusAtY(yWaist0) + 0.010 * S, yWaist0 + 0.006 * S],
    [evalUrnRadiusAtY(yWaist1) + 0.011 * S, yWaist1 - 0.006 * S],
    [evalUrnRadiusAtY(yWaist1) - 0.008 * S, yWaist1]
  ], lodSeg(24, 16), null, 34);
  const waistBand = markNamedPart(makeMesh('urn_waist_band', waistBandGeo, matTrim));
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const ySh0 = L.footH + L.bodyH * 0.71;
  const ySh1 = L.footH + L.bodyH * 0.77;
  const rShMid = evalUrnRadiusAtY((ySh0 + ySh1) * 0.5);
  const shoulderBandGeo = makeLatheProfile([
    [evalUrnRadiusAtY(ySh0) - 0.008 * S, ySh0],
    [evalUrnRadiusAtY(ySh0) + 0.011 * S, ySh0 + 0.005 * S],
    [evalUrnRadiusAtY(ySh1) + 0.011 * S, ySh1 - 0.005 * S],
    [evalUrnRadiusAtY(ySh1) - 0.008 * S, ySh1]
  ], lodSeg(24, 16), null, 32);
  const shoulderBand = markNamedPart(makeMesh('urn_shoulder_band', shoulderBandGeo, matBronze));
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const rivet = makeMesh(`urn_shoulder_rivet_${i + 1}`, rivetGeo, matBronze);
    rivet.position.set(Math.sin(ang) * (rShMid + 0.010 * S), (ySh0 + ySh1) * 0.5, Math.cos(ang) * (rShMid + 0.010 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Front & Back Ceramic Medallion Bosses + Circular Painted Decals
  const medGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rMedallion * 1.06, -0.014 * S],
    [L.rMedallion * 1.02, 0.008 * S],
    [L.rMedallion * 0.90, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(18, 12), null, 36);

  const frontMed = markNamedPart(makeMesh('urn_front_medallion', medGeo, matTrim));
  frontMed.rotation.x = Math.PI / 2;
  frontMed.position.set(0, L.yBelly + 0.025 * S, evalUrnRadiusAtY(L.yBelly + 0.025 * S) + 0.002 * S);
  animGroup.add(frontMed);

  const backMed = markNamedPart(makeMesh('urn_back_medallion', medGeo, matTrim));
  backMed.rotation.x = -Math.PI / 2;
  backMed.scale.set(0.78, 0.85, 0.78);
  backMed.position.set(0, L.yBelly + 0.020 * S, -(evalUrnRadiusAtY(L.yBelly + 0.020 * S) + 0.001 * S));
  animGroup.add(backMed);
  medGeo.dispose();

  const matMedDecal = makeCanvasDecal('mat_urn_medallion_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalStroke;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.10, h * 0.5 + Math.sin(a) * h * 0.10);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.22, h * 0.5 + Math.sin(a) * h * 0.22);
      ctx2d.strokeStyle = pal.decalStroke;
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const frontDecalDia = L.rMedallion * 1.62;
  mountSurfaceDecal('urn_front_medallion_decal', frontMed, matMedDecal, [frontDecalDia, frontDecalDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backDecalDia = L.rMedallion * 1.24;
  mountSurfaceDecal('urn_back_medallion_decal', backMed, matMedDecal, [backDecalDia, backDecalDia], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Structure Knob: Handles ('twin_loop' | 'ring_ear' | 'none')
  if (handleStyle === 'twin_loop') {
    const rNeckAt = evalUrnRadiusAtY(L.yNeck);
    const rShAt = evalUrnRadiusAtY(L.yShoulder - 0.04 * S);
    const bossGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.028 * S, -0.012 * S],
      [0.025 * S, 0.012 * S],
      [0, 0.014 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const handlePts = [
        [sx * (rNeckAt - 0.015 * S), L.yNeck + 0.012 * S, 0],
        [sx * (rNeckAt + 0.072 * S), L.yNeck + 0.028 * S, 0],
        [sx * (L.rBelly + 0.048 * S), L.yShoulder + 0.015 * S, 0],
        [sx * (L.rBelly + 0.036 * S), L.yBelly + 0.065 * S, 0],
        [sx * (rShAt - 0.015 * S), L.yBelly + 0.032 * S, 0]
      ];
      const handleGeo = makeTaperedTube(
        handlePts,
        [0.019 * S, 0.023 * S, 0.022 * S, 0.020 * S, 0.018 * S],
        lodSeg(18, 12),
        8,
        { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1] }
      );
      const handleMesh = markNamedPart(makeMesh(`urn_handle_loop_${sideTag}`, handleGeo, matCeramic));
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const topBoss = makeMesh(`urn_handle_collar_top_${sideTag}`, bossGeo, matBronze);
      topBoss.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      topBoss.position.set(sx * (rNeckAt + 0.002 * S), L.yNeck + 0.012 * S, 0);
      animGroup.add(topBoss);

      const botBoss = makeMesh(`urn_handle_collar_bot_${sideTag}`, bossGeo, matBronze);
      botBoss.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      botBoss.position.set(sx * (rShAt + 0.002 * S), L.yBelly + 0.032 * S, 0);
      animGroup.add(botBoss);
    }
    bossGeo.dispose();
  } else if (handleStyle === 'ring_ear') {
    const earPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.056 * S, 0.010 * S, 1, 2.8));
    const ringGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 16);
    const yEar = L.yShoulder - 0.035 * S;
    const rEar = evalUrnRadiusAtY(yEar);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const earPlate = markNamedPart(makeMesh(`urn_ear_mount_${sideTag}`, earPlateGeo, matBronze));
      earPlate.position.set(sx * (rEar + 0.004 * S), yEar, 0);
      animGroup.add(earPlate);

      const ring = markNamedPart(makeMesh(`urn_ear_ring_${sideTag}`, ringGeo, matBronze));
      ring.rotation.y = Math.PI / 2;
      ring.rotation.x = sx * 0.12;
      ring.position.set(sx * (rEar + 0.028 * S), yEar - 0.042 * S, 0);
      animGroup.add(ring);
    }
    earPlateGeo.dispose();
    ringGeo.dispose();
  }

  // 6. Structure Knob: Breakable Fractures, Chipped Rim & Floor Debris Shards
  if (crackState === 'fractured' || crackState === 'shattered_rim') {
    const crackConfigs = [
      { id: 'front_l', azStart: 0.42, azDrift: 0.16, yStart: L.yRim - 0.015 * S, yEnd: L.yBelly - 0.06 * S },
      { id: 'front_r', azStart: -0.58, azDrift: -0.18, yStart: L.yShoulder + 0.03 * S, yEnd: L.footH + L.bodyH * 0.24 },
      { id: 'back_r', azStart: Math.PI - 0.55, azDrift: 0.20, yStart: L.yNeck + 0.01 * S, yEnd: L.yBelly - 0.04 * S }
    ];
    for (const c of crackConfigs) {
      const pts = [];
      const steps = 6;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = c.yStart + (c.yEnd - c.yStart) * t;
        const zig = (i % 2 === 0 ? 1 : -1) * 0.08 * (1 - Math.abs(t - 0.5));
        const az = c.azStart + c.azDrift * t + zig;
        const rad = evalUrnRadiusAtY(y) + 0.005 * S;
        pts.push([Math.sin(az) * rad, y, Math.cos(az) * rad]);
      }
      const crackGeo = makeTaperedTube(
        pts,
        [0.005 * S, 0.008 * S, 0.009 * S, 0.007 * S, 0.006 * S, 0.005 * S, 0.003 * S],
        14,
        6,
        { profile: 'round' }
      );
      const crackMesh = makeMesh(`urn_crack_${c.id}`, crackGeo, matGlow, false);
      animGroup.add(crackMesh);
      crackGeo.dispose();
    }

    const shardDefs = crackState === 'shattered_rim'
      ? [
        { id: '1', x: -0.255 * S, z: 0.185 * S, rotY: 0.55, sx: 1.05, sz: 0.92, mat: matCeramic },
        { id: '2', x: 0.245 * S, z: 0.205 * S, rotY: -0.82, sx: 0.88, sz: 1.10, mat: matClay },
        { id: '3', x: -0.235 * S, z: -0.210 * S, rotY: 2.10, sx: 0.95, sz: 0.85, mat: matCeramic },
        { id: '4', x: 0.285 * S, z: -0.095 * S, rotY: 1.35, sx: 0.78, sz: 0.80, mat: matTrim }
      ]
      : [
        { id: '1', x: -0.245 * S, z: 0.195 * S, rotY: 0.45, sx: 0.82, sz: 0.76, mat: matCeramic },
        { id: '2', x: 0.250 * S, z: 0.175 * S, rotY: -0.95, sx: 0.72, sz: 0.78, mat: matClay }
      ];

    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, -0.032 * S], [0.044 * S, -0.038 * S], [0.056 * S, 0.018 * S], [0.008 * S, 0.046 * S], [-0.042 * S, 0.028 * S]],
      0.016 * S,
      0.004 * S,
      { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    for (const sh of shardDefs) {
      const shardMesh = makeMesh(`urn_floor_shard_${sh.id}`, shardGeo, sh.mat);
      shardMesh.scale.set(sh.sx, 1.0, sh.sz);
      shardMesh.rotation.y = sh.rotY;
      shardMesh.position.set(sh.x, 0.008 * S, sh.z);
      animGroup.add(shardMesh);
    }
    shardGeo.dispose();

    if (crackState === 'shattered_rim') {
      const chipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.042 * S, -0.022 * S], [0.042 * S, -0.018 * S], [0.028 * S, 0.024 * S], [-0.030 * S, 0.020 * S]],
        0.022 * S,
        0.005 * S,
        { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
      ));
      const rimChip = markNamedPart(makeMesh('urn_rim_chip_patch', chipGeo, matClay));
      rimChip.position.set(0.055 * S, L.yRim - 0.020 * S, L.rLip * 0.92);
      rimChip.rotation.y = 0.34;
      animGroup.add(rimChip);
      chipGeo.dispose();
    }
  }

  // 7. Interior Ash Lining, Gold Coin Mound & Glowing Loot Crystal
  const liningGeo = makeLatheProfile([
    [0, L.cavityFloorY + 0.002 * S],
    [L.rLower * 0.72, L.cavityFloorY + 0.002 * S],
    [L.rLower * 0.68, L.cavityFloorY + 0.022 * S],
    [0, L.cavityFloorY + 0.024 * S]
  ], 14);
  const liningMesh = makeMesh('urn_interior_lining', liningGeo, matLining, false);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const coinsGeo = makeSmoothBlob(L.rNeck * 0.58, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 19
  });
  const coinsMesh = markNamedPart(makeMesh('urn_interior_coins', coinsGeo, matGold));
  coinsMesh.position.set(0, L.cavityFloorY + 0.065 * S, 0);
  animGroup.add(coinsMesh);
  coinsGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('urn_interior_crystal', crystalGeo, matGlow, false));
  crystalMesh.scale.set(0.85, 1.35, 0.85);
  crystalMesh.position.set(0, L.cavityFloorY + 0.135 * S, 0.012 * S);
  crystalMesh.rotation.set(0.18, 0.52, -0.14);
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  // 8. Rear Bronze Hinge Base + Zeroed Lid Pivot (`lid_pivot` -> `lid_open_offset`)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.044 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('urn_hinge_base', hingeBaseGeo, matBronze));
  hingeBase.position.set(0, L.yRim - 0.018 * S, -(L.rLip + 0.002 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidDomeGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rLip - L.wallT - 0.008 * S, -0.026 * S],
    [L.rLip - L.wallT - 0.006 * S, 0.002 * S],
    [L.rLip * 1.04, 0.004 * S],
    [L.rLip * 1.05, 0.022 * S],
    [L.rLip * 0.86, L.lidDomeH * 0.72],
    [L.rLip * 0.42, L.lidDomeH],
    [0, L.lidDomeH]
  ], lodSeg(22, 14), null, 34);
  const lidDome = markNamedPart(makeMesh('urn_lid_dome', lidDomeGeo, matCeramic));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRingGeo = makeLatheProfile([
    [L.rLip * 0.48, L.lidDomeH * 0.78],
    [L.rLip * 0.56, L.lidDomeH * 0.84],
    [L.rLip * 0.52, L.lidDomeH * 1.04],
    [L.rLip * 0.36, L.lidDomeH * 1.02]
  ], lodSeg(18, 12), null, 32);
  const lidRing = makeMesh('urn_lid_trim_ring', lidRingGeo, matBronze);
  lidRing.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.006 * S],
    [0.028 * S, L.lidDomeH - 0.006 * S],
    [0.020 * S, L.lidDomeH + 0.018 * S],
    [0.042 * S, L.lidDomeH + 0.040 * S],
    [0.028 * S, L.lidDomeH + 0.060 * S],
    [0, L.lidDomeH + L.lidFinialH]
  ], lodSeg(16, 10), null, 34);
  const lidFinial = markNamedPart(makeMesh('urn_lid_finial', finialGeo, matTrim));
  lidFinial.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidFinial);
  finialGeo.dispose();

  const hingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const hingeTab = makeMesh('urn_lid_hinge_tab', hingeTabGeo, matBronze);
  hingeTab.position.set(0, 0.016 * S, 0.020 * S);
  lidOffset.add(hingeTab);
  hingeTabGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.058 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const clasp = markNamedPart(makeMesh('urn_lid_clasp', claspGeo, matBronze));
  clasp.position.set(0, -0.006 * S, lidCenterZ + L.rLip + 0.008 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const claspGem = makeMesh('urn_lid_clasp_gem', claspGemGeo, matGlow, false);
  claspGem.position.set(0, -0.004 * S, lidCenterZ + L.rLip + 0.022 * S);
  lidOffset.add(claspGem);
  claspGemGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTotalH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_urn_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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