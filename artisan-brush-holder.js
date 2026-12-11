// Asset: artisan_brush_holder | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan ceramic & walnut desktop brush holder with hollow vessel, fanned paintbrushes, rinse cup, and luminous pigment vial.

export const meta = {
  id: 'artisan_brush_holder',
  name: 'Artisan Brush Holder',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'crafting_prop', 'tool_storage', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'brush', 'holder', 'crafting', 'ceramic', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim center of the ceramic brush vessel for additional brushes or tools',
    slot_1: 'Right-side brush rest slot for a horizontal detail brush or stylus',
    slot_2: 'Left-side plinth pad for a small pigment bottle or mixing dish'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_studio',
      options: ['terracotta_studio', 'celadon_atelier', 'cobalt_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vesselHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
    },
    brushCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasRinseCup: {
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
      label: 'Terracotta Studio Caddy',
      values: { colorway: 'terracotta_studio', accentColor: '', vesselHeight: 0.22, brushCount: 5, hasRinseCup: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Celadon Jar',
      values: { colorway: 'celadon_atelier', accentColor: '', vesselHeight: 0.16, brushCount: 3, hasRinseCup: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cobalt Atelier Set',
      values: { colorway: 'cobalt_workshop', accentColor: '', vesselHeight: 0.30, brushCount: 7, hasRinseCup: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Luminous Pigment Night Studio',
      values: { colorway: 'cobalt_workshop', accentColor: '#00E5FF', vesselHeight: 0.24, brushCount: 5, hasRinseCup: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Celadon Brush Vessel',
      values: { colorway: 'celadon_atelier', accentColor: '#FF9E2C', vesselHeight: 0.26, brushCount: 6, hasRinseCup: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_artist_palette',
    'studio_tabletop_easel',
    'ceramic_paint_jar_set',
    'artisan_sketchbook_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_studio', 'celadon_atelier', 'cobalt_workshop'], 'terracotta_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vesselHeight = clamp(options.vesselHeight, 0.16, 0.30, 0.22);
  const brushCount = clampInt(options.brushCount, 3, 7, 5);
  const hasRinseCup = options.hasRinseCup !== undefined ? Boolean(options.hasRinseCup) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vesselHeight, brushCount, hasRinseCup, nightMode, scale: scaleVal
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
    terracotta_studio: {
      vessel: '#C86D4A',
      wood: '#8C5C36',
      trim: '#5A4638',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      bristle: '#E6D5B8',
      paintA: '#C93B4B',
      paintB: '#2F6FD6',
      water: '#6BB8D8',
      glow: '#FF9E2C'
    },
    celadon_atelier: {
      vessel: '#7EA89A',
      wood: '#9C6B3F',
      trim: '#4A544E',
      brass: '#D9AE5B',
      steel: '#C4CED8',
      bristle: '#EFE2C8',
      paintA: '#E88B3A',
      paintB: '#3B8C5A',
      water: '#78C7C7',
      glow: '#FF9E2C'
    },
    cobalt_workshop: {
      vessel: '#365A8C',
      wood: '#6E4726',
      trim: '#3C434F',
      brass: '#DFB055',
      steel: '#BCC8D6',
      bristle: '#E8DBC2',
      paintA: '#FF4F79',
      paintB: '#F2B83B',
      water: '#5DA9E9',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.014 * S;
  const plinthH = 0.028 * S;
  const plinthTopY = footH + plinthH;
  const vesselH = vesselHeight * S;
  const rVesselBase = 0.064 * S;
  const rVesselBelly = 0.078 * S;
  const rVesselRim = 0.068 * S;
  const rVesselInner = 0.056 * S;
  const vesselWallFloor = 0.020 * S;
  const rVial = 0.022 * S;
  const vialH = 0.054 * S;
  const rCupBase = 0.038 * S;
  const rCupBelly = 0.046 * S;
  const rCupInner = 0.037 * S;
  const cupH = 0.074 * S;

  const vesselX = hasRinseCup ? -0.044 * S : 0.018 * S;
  const vesselZ = -0.008 * S;
  const vialX = vesselX - rVesselBelly - rVial - 0.018 * S;
  const vialZ = 0.024 * S;
  const cupX = vesselX + rVesselBelly + rCupBelly + 0.022 * S;
  const cupZ = -0.006 * S;
  const restZ = cupZ + rCupBelly + 0.030 * S;

  const leftEdge = vialX - rVial - 0.022 * S;
  const rightEdge = hasRinseCup ? (cupX + rCupBelly + 0.024 * S) : (vesselX + rVesselBelly + 0.028 * S);
  const plinthW = rightEdge - leftEdge;
  const plinthCenterX = (leftEdge + rightEdge) * 0.5;
  const plinthD = Math.max(rVesselBelly * 2 + 0.064 * S, hasRinseCup ? (restZ + 0.046 * S) * 2 : 0.22 * S);
  const badgeW = 0.056 * S;
  const badgeH = 0.038 * S;

  const L = strictLayout({
    S,
    footH,
    plinthH,
    plinthTopY,
    plinthW,
    plinthD,
    plinthCenterX,
    vesselH,
    vesselX,
    vesselZ,
    rVesselBase,
    rVesselBelly,
    rVesselRim,
    rVesselInner,
    vesselWallFloor,
    rVial,
    vialH,
    vialX,
    vialZ,
    rCupBase,
    rCupBelly,
    rCupInner,
    cupH,
    cupX,
    cupZ,
    restZ,
    badgeW,
    badgeH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matVessel = makeMat('mat_holder_vessel', 'primary_surface', {
    color: pal.vessel,
    roughness: 0.42,
    metalness: 0.04,
    surfaceFinish: 'satin'
  });
  const matWood = makeMat('mat_holder_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_holder_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_holder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_holder_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBristle = makeMat('mat_holder_bristle', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matPaintA = makeMat('mat_holder_paint_a', 'cloth_accent', {
    color: pal.paintA,
    roughness: 0.16,
    metalness: 0.05,
    surfaceFinish: 'glossy'
  });
  const matPaintB = makeMat('mat_holder_paint_b', 'cloth_accent', {
    color: pal.paintB,
    roughness: 0.16,
    metalness: 0.05,
    surfaceFinish: 'glossy'
  });
  const matWater = makeMat('mat_holder_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    surfaceFinish: 'glossy'
  });
  const matGlow = makeMat('mat_holder_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_holder_vessel) matByName.mat_holder_vessel.color.set(p.vessel);
    if (matByName.mat_holder_wood) matByName.mat_holder_wood.color.set(p.wood);
    if (matByName.mat_holder_trim) matByName.mat_holder_trim.color.set(p.trim);
    if (matByName.mat_holder_brass) matByName.mat_holder_brass.color.set(p.brass);
    if (matByName.mat_holder_steel) matByName.mat_holder_steel.color.set(p.steel);
    if (matByName.mat_holder_bristle) matByName.mat_holder_bristle.color.set(p.bristle);
    if (matByName.mat_holder_paint_a) matByName.mat_holder_paint_a.color.set(p.paintA);
    if (matByName.mat_holder_paint_b) matByName.mat_holder_paint_b.color.set(p.paintB);
    if (matByName.mat_holder_water) matByName.mat_holder_water.color.set(p.water);
    if (matByName.mat_holder_glow) {
      matByName.mat_holder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_holder_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_holder_glow, gHex, 1.35);
    }
  });

  // 1. Stepped wooden plinth & corner feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, L.smoothness, 0.96));
  const plinthMesh = markNamedPart(makeMesh('holder_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(L.plinthCenterX, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const inlayGeo = makeRoundedBox(L.plinthW - 0.022 * S, 0.008 * S, L.plinthD - 0.022 * S, 0.004 * S, 1, 2.4);
  const inlayMesh = makeMesh('holder_plinth_inlay', inlayGeo, matTrim);
  inlayMesh.position.set(L.plinthCenterX, L.plinthTopY - 0.001 * S, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.017 * S, L.footH * 0.55],
    [0.015 * S, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`holder_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(
        L.plinthCenterX + sx * (L.plinthW * 0.5 - 0.028 * S),
        0,
        sz * (L.plinthD * 0.5 - 0.028 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main watertight hollow ceramic brush vessel
  const vesselPts = [
    [0, 0],
    [L.rVesselBase * 0.92, 0],
    [L.rVesselBase, 0.012 * S],
    [L.rVesselBelly * 0.98, L.vesselH * 0.28],
    [L.rVesselBelly, L.vesselH * 0.50],
    [L.rVesselBelly * 0.92, L.vesselH * 0.74],
    [L.rVesselRim * 0.96, L.vesselH * 0.88],
    [L.rVesselRim * 1.04, L.vesselH * 0.95],
    [L.rVesselRim * 1.01, L.vesselH],
    [L.rVesselInner * 1.03, L.vesselH],
    [L.rVesselInner, L.vesselH * 0.93],
    [L.rVesselInner * 0.96, L.vesselH * 0.45],
    [L.rVesselInner * 0.86, L.vesselWallFloor],
    [0, L.vesselWallFloor]
  ];
  const vesselGeo = makeLatheProfile(vesselPts, lodSeg(24, 14));
  const vesselMesh = markNamedPart(makeMesh('vessel_body', vesselGeo, matVessel));
  vesselMesh.position.set(L.vesselX, L.plinthTopY - 0.004 * S, L.vesselZ);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Brass neck collar & 1.5x domed rivets
  const collarY = L.plinthTopY + L.vesselH * 0.84;
  const rCollarOuter = L.rVesselRim * 1.02;
  const collarGeo = new THREE.TorusGeometry(rCollarOuter, 0.0085 * S, 8, lodSeg(24, 14));
  const collarMesh = markNamedPart(makeMesh('vessel_brass_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(L.vesselX, collarY, L.vesselZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
  for (let ri = 0; ri < 6; ri++) {
    const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`vessel_collar_rivet_${ri + 1}`, rivetGeo, matBrass);
    rivet.position.set(
      L.vesselX + Math.sin(ang) * (rCollarOuter + 0.006 * S),
      collarY,
      L.vesselZ + Math.cos(ang) * (rCollarOuter + 0.006 * S)
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Front brass crest plaque + canvas decal
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.badgeW * 0.5, L.badgeH * 0.45],
    [L.badgeW * 0.5, L.badgeH * 0.45],
    [L.badgeW * 0.44, -L.badgeH * 0.35],
    [0, -L.badgeH * 0.52],
    [-L.badgeW * 0.44, -L.badgeH * 0.35]
  ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const badgeMesh = markNamedPart(makeMesh('vessel_front_badge', badgeGeo, matBrass));
  badgeMesh.position.set(L.vesselX, L.plinthTopY + L.vesselH * 0.50, L.vesselZ + L.rVesselBelly - 0.003 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_holder_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB055';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.44, w - 40);
    ctx2d.fillStyle = '#DFB055';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('vessel_front_emblem', badgeMesh, matBadgeDecal, [L.badgeW * 0.78, L.badgeH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 sculpted loop handle + mounting bosses + maker plate
  const handlePts = [
    [L.vesselX, L.plinthTopY + L.vesselH * 0.72, L.vesselZ - L.rVesselBelly * 0.78],
    [L.vesselX, L.plinthTopY + L.vesselH * 0.74, L.vesselZ - L.rVesselBelly - 0.028 * S],
    [L.vesselX, L.plinthTopY + L.vesselH * 0.50, L.vesselZ - L.rVesselBelly - 0.036 * S],
    [L.vesselX, L.plinthTopY + L.vesselH * 0.28, L.vesselZ - L.rVesselBelly - 0.024 * S],
    [L.vesselX, L.plinthTopY + L.vesselH * 0.26, L.vesselZ - L.rVesselBelly * 0.78]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0095 * S, lodSeg(16, 10), lodSeg(10, 8), { profile: 'round', capEnds: true });
  const handleMesh = markNamedPart(makeMesh('vessel_back_handle', handleGeo, matVessel));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const bossGeo = new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.014 * S, 10);
  for (const [bIdx, byFrac] of [[1, 0.72], [2, 0.26]]) {
    const boss = makeMesh(`vessel_handle_boss_${bIdx}`, bossGeo, matBrass);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(L.vesselX, L.plinthTopY + L.vesselH * byFrac, L.vesselZ - L.rVesselBelly * 0.94);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // 3. Left-side luminous studio pigment vial (localized nightMode accent <= 10%)
  const vialBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rVial * 0.88, 0],
    [L.rVial, L.vialH * 0.35],
    [L.rVial * 0.92, L.vialH * 0.68],
    [L.rVial * 0.56, L.vialH * 0.82],
    [L.rVial * 0.62, L.vialH],
    [0, L.vialH]
  ], lodSeg(14, 10));
  const vialBody = markNamedPart(makeMesh('pigment_vial_body', vialBodyGeo, matGlow, false));
  vialBody.position.set(L.vialX, L.plinthTopY - 0.003 * S, L.vialZ);
  animGroup.add(vialBody);
  vialBodyGeo.dispose();

  const vialCapGeo = makeLatheProfile([
    [0, 0],
    [L.rVial * 0.68, 0],
    [L.rVial * 0.72, 0.014 * S],
    [L.rVial * 0.60, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(12, 8));
  const vialCap = makeMesh('pigment_vial_cap', vialCapGeo, matBrass);
  vialCap.position.set(L.vialX, L.plinthTopY + L.vialH - 0.006 * S, L.vialZ);
  animGroup.add(vialCap);
  vialCapGeo.dispose();

  const vialBaseRingGeo = new THREE.TorusGeometry(L.rVial * 0.96, 0.004 * S, 6, 14);
  const vialBaseRing = makeMesh('pigment_vial_collar', vialBaseRingGeo, matBrass);
  vialBaseRing.rotation.x = Math.PI * 0.5;
  vialBaseRing.position.set(L.vialX, L.plinthTopY + 0.005 * S, L.vialZ);
  animGroup.add(vialBaseRing);
  vialBaseRingGeo.dispose();

  // 4. Sculpted artist paintbrushes fanned inside the hollow vessel
  const brushAnchorY = L.plinthTopY + L.vesselWallFloor - 0.004 * S;
  const brushStyles = ['round', 'flat', 'filbert', 'detail', 'wash', 'liner', 'fan'];
  for (let i = 0; i < brushCount; i++) {
    const isCenter = i === 0;
    const ringIdx = i - 1;
    const ringCount = Math.max(1, brushCount - 1);
    const az = isCenter ? 0 : (ringIdx / ringCount) * Math.PI * 2 + 0.38;
    const rPos = isCenter ? 0.004 * S : 0.017 * S;
    const tiltMag = isCenter ? 0.035 : (0.075 + (i % 3) * 0.012);
    const style = brushStyles[i % brushStyles.length];
    const handleLen = L.vesselH + (0.048 + (i % 3) * 0.022) * S;
    const rHandleBase = (0.0042 + (i % 2) * 0.0014) * S;
    const rHandleMid = rHandleBase * 1.48;
    const rFerrule = rHandleBase * 1.24;
    const ferruleLen = 0.032 * S;
    const bristleLen = (style === 'wash' || style === 'flat' ? 0.036 : 0.042) * S;

    const brushGroup = new THREE.Group();
    brushGroup.name = `brush_unit_${i + 1}`;
    brushGroup.position.set(
      L.vesselX + Math.sin(az) * rPos,
      brushAnchorY,
      L.vesselZ + Math.cos(az) * rPos
    );
    const jitter = (rand() - 0.5) * 0.03;
    brushGroup.rotation.set(Math.cos(az) * tiltMag + jitter, az * 0.25, -Math.sin(az) * tiltMag + jitter);
    animGroup.add(brushGroup);

    const handleGeo = makeLatheProfile([
      [0, 0],
      [rHandleBase * 0.65, 0],
      [rHandleBase, 0.012 * S],
      [rHandleMid, handleLen * 0.58],
      [rFerrule * 0.96, handleLen],
      [0, handleLen]
    ], lodSeg(10, 8));
    const handleMeshB = makeMesh(`brush_${i + 1}_handle`, handleGeo, i % 2 === 0 ? matWood : matTrim);
    brushGroup.add(handleMeshB);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [rFerrule, 0],
      [rFerrule * 1.06, ferruleLen * 0.25],
      [rFerrule * 0.98, ferruleLen * 0.55],
      [rFerrule * 1.04, ferruleLen * 0.85],
      [rFerrule * 0.94, ferruleLen],
      [0, ferruleLen]
    ], lodSeg(10, 8));
    const ferruleMesh = makeMesh(`brush_${i + 1}_ferrule`, ferruleGeo, i % 3 === 0 ? matBrass : matSteel);
    ferruleMesh.position.set(0, handleLen - 0.003 * S, 0);
    brushGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bristleScaleX = (style === 'flat' || style === 'wash' || style === 'fan') ? 1.55 : 1.0;
    const bristleScaleZ = (style === 'flat' || style === 'wash' || style === 'fan') ? 0.58 : 1.0;
    const bristleGeo = makeLatheProfile([
      [0, 0],
      [rFerrule * 0.92, 0],
      [rFerrule * 1.12, bristleLen * 0.32],
      [rFerrule * 0.72, bristleLen * 0.74],
      [rFerrule * 0.16, bristleLen],
      [0, bristleLen]
    ], lodSeg(10, 8), [bristleScaleX, 1, bristleScaleZ]);
    const bristleMat = i % 3 === 0 ? matPaintA : (i % 3 === 1 ? matPaintB : matBristle);
    const bristleMesh = makeMesh(`brush_${i + 1}_bristles`, bristleGeo, bristleMat);
    bristleMesh.position.set(0, handleLen + ferruleLen - 0.005 * S, 0);
    brushGroup.add(bristleMesh);
    bristleGeo.dispose();
  }

  // 5. Optional right-side ceramic rinse cup, glossy water & resting detail brush
  if (hasRinseCup) {
    const cupPts = [
      [0, 0],
      [L.rCupBase * 0.90, 0],
      [L.rCupBase, 0.008 * S],
      [L.rCupBelly, L.cupH * 0.45],
      [L.rCupBelly * 0.96, L.cupH * 0.86],
      [L.rCupBelly * 1.02, L.cupH * 0.96],
      [L.rCupBelly * 0.98, L.cupH],
      [L.rCupInner * 1.02, L.cupH],
      [L.rCupInner, L.cupH * 0.88],
      [L.rCupInner * 0.88, 0.014 * S],
      [0, 0.014 * S]
    ];
    const cupGeo = makeLatheProfile(cupPts, lodSeg(18, 12));
    const cupMesh = markNamedPart(makeMesh('rinse_cup_body', cupGeo, matVessel));
    cupMesh.position.set(L.cupX, L.plinthTopY - 0.004 * S, L.cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const waterGeo = new THREE.CylinderGeometry(L.rCupInner * 0.95, L.rCupInner * 0.90, 0.008 * S, lodSeg(16, 10));
    const waterMesh = markNamedPart(makeMesh('rinse_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(L.cupX, L.plinthTopY + L.cupH * 0.72, L.cupZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // Notched brass brush rest + horizontal resting detail brush
    const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.036 * S, 0],
      [0.036 * S, 0],
      [0.030 * S, 0.018 * S],
      [0.014 * S, 0.018 * S],
      [0.008 * S, 0.010 * S],
      [-0.008 * S, 0.010 * S],
      [-0.014 * S, 0.018 * S],
      [-0.030 * S, 0.018 * S]
    ], 0.016 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
    const restMesh = markNamedPart(makeMesh('brush_rest_bar', restGeo, matBrass));
    restMesh.position.set(L.cupX, L.plinthTopY - 0.002 * S, L.restZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    const restBrushGroup = new THREE.Group();
    restBrushGroup.name = 'resting_detail_brush';
    restBrushGroup.position.set(L.cupX - 0.068 * S, L.plinthTopY + 0.015 * S, L.restZ);
    restBrushGroup.rotation.set(0, 0.06, -Math.PI * 0.5);
    animGroup.add(restBrushGroup);

    const rRestHandleGeo = makeLatheProfile([
      [0, 0],
      [0.0030 * S, 0],
      [0.0052 * S, 0.065 * S],
      [0.0044 * S, 0.115 * S],
      [0, 0.115 * S]
    ], 8);
    restBrushGroup.add(makeMesh('resting_brush_handle', rRestHandleGeo, matWood));
    rRestHandleGeo.dispose();

    const rRestFerruleGeo = makeLatheProfile([
      [0, 0],
      [0.0048 * S, 0],
      [0.0048 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 8);
    const rRestFerrule = makeMesh('resting_brush_ferrule', rRestFerruleGeo, matSteel);
    rRestFerrule.position.set(0, 0.113 * S, 0);
    restBrushGroup.add(rRestFerrule);
    rRestFerruleGeo.dispose();

    const rRestTipGeo = makeLatheProfile([
      [0, 0],
      [0.0044 * S, 0],
      [0.0048 * S, 0.010 * S],
      [0.0012 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 8);
    const rRestTip = makeMesh('resting_brush_tip', rRestTipGeo, matPaintA);
    rRestTip.position.set(0, 0.133 * S, 0);
    restBrushGroup.add(rRestTip);
    rRestTipGeo.dispose();

    // Small paint dabs on plinth corner
    const dabGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.2, scaleY: 0.45, scaleZ: 1.0, seed: 11 });
    const dabA = makeMesh('plinth_paint_dab_a', dabGeo, matPaintA, false);
    dabA.position.set(L.vialX, L.plinthTopY + 0.002 * S, L.vialZ - 0.046 * S);
    animGroup.add(dabA);
    const dabB = makeMesh('plinth_paint_dab_b', dabGeo, matPaintB, false);
    dabB.position.set(L.vialX + 0.022 * S, L.plinthTopY + 0.002 * S, L.vialZ - 0.056 * S);
    animGroup.add(dabB);
    dabGeo.dispose();
  }

  // 6. Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [L.vesselX, L.plinthTopY + L.vesselH, L.vesselZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasRinseCup ? L.cupX : L.vesselX + L.rVesselBelly + 0.015 * S, L.plinthTopY + 0.018 * S, hasRinseCup ? L.restZ : 0.02 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.vialX, L.plinthTopY + 0.004 * S, L.vialZ - 0.048 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_brush_holder',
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