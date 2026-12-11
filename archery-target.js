// Asset: archery_target | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Coiled straw bullseye target on a braced timber A-frame tripod with optional embedded arrows, leather quiver, brass range lantern, and skinned wind pennant.

export const meta = {
  id: 'archery_target',
  name: 'Archery Target',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'target_practice', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['archery', 'target', 'camp', 'outdoor', 'range', 'medieval', 'prop', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    bullseye_impact: 'Center of the front target face for projectile hits or impact VFX',
    top_stack: 'Top apex of the A-frame stand for range markers or status signifiers',
    slot_1: 'Lower right A-frame cleat for mounting a spare quiver or small range prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tournament_classic',
      options: ['tournament_classic', 'forest_ranger', 'royal_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    arrowCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 6,
      step: 1
    },
    hasQuiverAndLantern: {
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
      label: 'Tournament Range Target',
      values: { colorway: 'tournament_classic', accentColor: '', targetRadius: 0.56, arrowCount: 3, hasQuiverAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Bale',
      values: { colorway: 'forest_ranger', accentColor: '', targetRadius: 0.42, arrowCount: 0, hasQuiverAndLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Guild Bullseye',
      values: { colorway: 'royal_guild', accentColor: '', targetRadius: 0.70, arrowCount: 6, hasQuiverAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Range',
      values: { colorway: 'tournament_classic', accentColor: '#FF9E2C', targetRadius: 0.56, arrowCount: 4, hasQuiverAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Forest Target',
      values: { colorway: 'forest_ranger', accentColor: '#3B8C5A', targetRadius: 0.62, arrowCount: 2, hasQuiverAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_longbow_rack',
    'leather_arrow_quiver',
    'camp_lantern_post',
    'archery_score_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tournament_classic', 'forest_ranger', 'royal_guild'], 'tournament_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetRadius = clamp(options.targetRadius, 0.42, 0.72, 0.56);
  const arrowCount = clampInt(options.arrowCount, 0, 6, 3);
  const hasQuiverAndLantern = options.hasQuiverAndLantern !== undefined ? Boolean(options.hasQuiverAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetRadius, arrowCount, hasQuiverAndLantern, nightMode, scale: scaleVal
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
    tournament_classic: { wood: '#9C6B3F', darkWood: '#6E4726', straw: '#DEC078', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', fletch: '#FFF6E5', glow: '#FF9E2C' },
    forest_ranger:      { wood: '#845934', darkWood: '#563920', straw: '#D4B66E', leather: '#4B321E', iron: '#343C42', brass: '#C49A48', cloth: '#3B8C5A', fletch: '#F2E5C4', glow: '#FFB84D' },
    royal_guild:        { wood: '#7D4E2C', darkWood: '#4E2F1A', straw: '#E5CA84', leather: '#4A2B1D', iron: '#363C4A', brass: '#E2B34B', cloth: '#2F6FD6', fletch: '#FFE082', glow: '#FFAE38' }
  };
  const pal = PALETTES[colorway] || PALETTES.tournament_classic;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rTarget = targetRadius * S;
  const baleThick = 0.22 * S;
  const rLeg = 0.038 * S;
  const footPadH = 0.042 * S;
  const shelfY = Math.max(0.46 * S, 0.56 * S - (rTarget - 0.56 * S) * 0.15);
  const targetCenterY = shelfY + rTarget + 0.025 * S;
  const apexY = targetCenterY + rTarget + 0.26 * S;
  const footHalfW = Math.max(0.56 * S, rTarget * 0.96);
  const apexHalfW = 0.075 * S;
  const footFrontZ = 0.34 * S;
  const apexZ = -0.04 * S;
  const footRearZ = -0.78 * S;
  const tiltRad = Math.atan2(footFrontZ - apexZ, apexY);
  const lowerBraceY = 0.24 * S;
  const shelfZ = footFrontZ + (apexZ - footFrontZ) * (shelfY / apexY);
  const legZAtCenter = footFrontZ + (apexZ - footFrontZ) * (targetCenterY / apexY);
  const targetCenterZ = legZAtCenter + rLeg + baleThick * 0.5 - 0.012 * S;
  const smoothness = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, rTarget, baleThick, rLeg, footPadH, shelfY, targetCenterY, apexY,
    footHalfW, apexHalfW, footFrontZ, apexZ, footRearZ, tiltRad,
    lowerBraceY, shelfZ, legZAtCenter, targetCenterZ, smoothness
  });

  const evalFrontLegAtY = (y) => {
    const t = y / L.apexY;
    return {
      x: L.footHalfW + (L.apexHalfW - L.footHalfW) * t,
      z: L.footFrontZ + (L.apexZ - L.footFrontZ) * t
    };
  };
  const evalRearLegAtY = (y) => {
    const t = y / (L.apexY - 0.04 * S);
    return {
      x: 0,
      z: L.footRearZ + ((L.apexZ - 0.02 * S) - L.footRearZ) * t
    };
  };

  const matWood = makeMat('mat_target_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weather
  });
  const matDarkWood = makeMat('mat_target_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: weather
  });
  const matStraw = makeMat('mat_target_straw', 'wood_natural', {
    color: pal.straw, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket', normalScale: 0.65, weathering: weather
  });
  const matLeather = makeMat('mat_target_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matIron = makeMat('mat_target_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_target_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matFletch = makeMat('mat_target_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.76, metalness: 0.02
  });
  const matGlass = makeMat('mat_target_lantern_glass', 'glass_clear', {
    color: '#FFE7BA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_target_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tournament_classic;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_target_wood) matByName.mat_target_wood.color.set(p.wood);
    if (matByName.mat_target_dark_wood) matByName.mat_target_dark_wood.color.set(p.darkWood);
    if (matByName.mat_target_straw) matByName.mat_target_straw.color.set(p.straw);
    if (matByName.mat_target_leather) matByName.mat_target_leather.color.set(p.leather);
    if (matByName.mat_target_iron) matByName.mat_target_iron.color.set(p.iron);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_target_cloth) matByName.mat_target_cloth.color.set(cHex);
    if (matByName.mat_target_fletch) matByName.mat_target_fletch.color.set(p.fletch);
    if (matByName.mat_target_lantern_glow) {
      matByName.mat_target_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_target_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_target_lantern_glow, gHex, 1.85);
    }
  });

  const standGroup = makeGroup('stand_frame_group');
  animGroup.add(standGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footPadH, 0.115 * S, 0.012 * S, 2, L.smoothness));
  const footCoords = [
    ['l', L.footHalfW, L.footFrontZ],
    ['r', -L.footHalfW, L.footFrontZ],
    ['rear', 0, L.footRearZ]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const pad = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
    pad.position.set(fx, L.footPadH * 0.5, fz);
    standGroup.add(pad);
  }
  footGeo.dispose();

  markNamedPart(makeStrutBetween('stand_leg_l', [L.footHalfW, L.footPadH * 0.6, L.footFrontZ], [L.apexHalfW, L.apexY, L.apexZ], [L.rLeg * 1.06, L.rLeg * 0.90], matWood, { embedA: 0.015 * S, embedB: 0.025 * S, radialSeg: 8, parent: standGroup }));
  markNamedPart(makeStrutBetween('stand_leg_r', [-L.footHalfW, L.footPadH * 0.6, L.footFrontZ], [-L.apexHalfW, L.apexY, L.apexZ], [L.rLeg * 1.06, L.rLeg * 0.90], matWood, { embedA: 0.015 * S, embedB: 0.025 * S, radialSeg: 8, parent: standGroup }));
  markNamedPart(makeStrutBetween('stand_leg_rear', [0, L.footPadH * 0.6, L.footRearZ], [0, L.apexY - 0.04 * S, L.apexZ - 0.02 * S], [L.rLeg * 1.02, L.rLeg * 0.88], matDarkWood, { embedA: 0.015 * S, embedB: 0.03 * S, radialSeg: 8, parent: standGroup }));

  const shelfPt = evalFrontLegAtY(L.shelfY);
  const shelfW = shelfPt.x * 2 + 0.14 * S;
  const shelfGeo = makeRoundedBox(shelfW, 0.068 * S, 0.11 * S, 0.012 * S, 2, L.smoothness);
  const shelfMesh = markNamedPart(makeMesh('stand_crossbeam', shelfGeo, matDarkWood));
  shelfMesh.position.set(0, L.shelfY, shelfPt.z + L.rLeg + 0.022 * S);
  standGroup.add(shelfMesh);
  shelfGeo.dispose();

  const lowerFrontPt = evalFrontLegAtY(L.lowerBraceY);
  const lowerRearPt = evalRearLegAtY(L.lowerBraceY);
  makeStrutBetween('stand_lower_brace_front', [-lowerFrontPt.x, L.lowerBraceY, lowerFrontPt.z], [lowerFrontPt.x, L.lowerBraceY, lowerFrontPt.z], 0.024 * S, matDarkWood, { embed: 0.018 * S, radialSeg: 8, parent: standGroup });
  makeStrutBetween('stand_rear_brace_l', [lowerFrontPt.x, L.lowerBraceY, lowerFrontPt.z], [0, L.lowerBraceY, lowerRearPt.z], 0.022 * S, matDarkWood, { embed: 0.018 * S, radialSeg: 8, parent: standGroup });
  makeStrutBetween('stand_rear_brace_r', [-lowerFrontPt.x, L.lowerBraceY, lowerFrontPt.z], [0, L.lowerBraceY, lowerRearPt.z], 0.022 * S, matDarkWood, { embed: 0.018 * S, radialSeg: 8, parent: standGroup });

  const apexCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apexHalfW * 2 + 0.11 * S, 0.095 * S, 0.13 * S, 0.014 * S, 2, L.smoothness));
  const apexCap = markNamedPart(makeMesh('stand_apex_cap', apexCapGeo, matIron));
  apexCap.position.set(0, L.apexY - 0.015 * S, L.apexZ - 0.008 * S);
  standGroup.add(apexCap);
  apexCapGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`stand_apex_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(sx * (L.apexHalfW + 0.056 * S), L.apexY - 0.015 * S, L.apexZ - 0.008 * S);
    standGroup.add(bolt);

    const shelfBolt = makeMesh(`stand_shelf_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    shelfBolt.position.set(sx * shelfPt.x, L.shelfY, shelfPt.z + L.rLeg + 0.075 * S);
    standGroup.add(shelfBolt);
  }
  boltGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.075 * S, 0.085 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`stand_cradle_cleat_${sx > 0 ? 'l' : 'r'}`, hookGeo, matIron);
    hook.position.set(sx * L.rTarget * 0.36, L.shelfY + 0.045 * S, shelfPt.z + L.rLeg + 0.055 * S);
    standGroup.add(hook);
  }
  hookGeo.dispose();

  const targetTiltOffset = makeOffsetGroup(animGroup, 'target_tilt_offset', {
    rot: [-L.tiltRad, 0, 0],
    pos: [0, L.targetCenterY, L.targetCenterZ]
  });

  const halfT = L.baleThick * 0.5;
  const balePairs = [
    [0, -halfT],
    [L.rTarget * 0.90, -halfT],
    [L.rTarget * 0.97, -halfT * 0.78],
    [L.rTarget * 1.00, -halfT * 0.36],
    [L.rTarget * 0.985, 0],
    [L.rTarget * 1.00, halfT * 0.36],
    [L.rTarget * 0.97, halfT * 0.78],
    [L.rTarget * 0.90, halfT],
    [0, halfT]
  ];
  const baleGeo = makeLatheProfile(balePairs, 32, null, 38);
  baleGeo.rotateX(Math.PI / 2);
  const targetBale = markNamedPart(makeMesh('target_bale', baleGeo, matStraw));
  targetTiltOffset.add(targetBale);
  baleGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rTarget * 0.995, 0.022 * S, 8, 32);
  const rimBand = markNamedPart(makeMesh('target_rim_rope', rimBandGeo, matLeather));
  rimBand.position.set(0, 0, 0);
  targetTiltOffset.add(rimBand);
  rimBandGeo.dispose();

  const backBarHGeo = makeRoundedBox(L.rTarget * 1.48, 0.068 * S, 0.032 * S, 0.008 * S, 1, L.smoothness);
  const backBarH = makeMesh('target_back_brace_h', backBarHGeo, matDarkWood);
  backBarH.position.set(0, 0, -halfT - 0.008 * S);
  targetTiltOffset.add(backBarH);
  backBarHGeo.dispose();

  const backBarVGeo = makeRoundedBox(0.068 * S, L.rTarget * 1.48, 0.032 * S, 0.008 * S, 1, L.smoothness);
  const backBarV = makeMesh('target_back_brace_v', backBarVGeo, matDarkWood);
  backBarV.position.set(0, 0, -halfT - 0.014 * S);
  targetTiltOffset.add(backBarV);
  backBarVGeo.dispose();

  const backBossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.075 * S, 0.088 * S, 0.036 * S, 8)));
  backBossGeo.rotateX(Math.PI / 2);
  const backBoss = markNamedPart(makeMesh('target_back_boss', backBossGeo, matIron));
  backBoss.position.set(0, 0, -halfT - 0.024 * S);
  targetTiltOffset.add(backBoss);
  backBossGeo.dispose();

  const strapGeo = makeRoundedBox(0.056 * S, 0.038 * S, 0.11 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`target_mount_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
    strap.position.set(sx * L.rTarget * 0.44, L.rTarget * 0.24, -halfT - 0.025 * S);
    targetTiltOffset.add(strap);
  }
  strapGeo.dispose();

  const matTargetFace = makeCanvasDecal('mat_target_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.485;
    const rings = [
      { r: 1.00, fill: '#F7F1E1', stroke: '#3B352D' },
      { r: 0.82, fill: '#2B3038', stroke: '#191C22' },
      { r: 0.64, fill: '#2F6FD6', stroke: '#1D4B99' },
      { r: 0.45, fill: '#C93B4B', stroke: '#8E2330' },
      { r: 0.25, fill: '#F2B83B', stroke: '#B8811C' },
      { r: 0.10, fill: '#FFE082', stroke: '#C48A1E' }
    ];
    for (const ring of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * ring.r, 0, Math.PI * 2);
      ctx2d.fillStyle = ring.fill;
      ctx2d.fill();
      ctx2d.lineWidth = 4;
      ctx2d.strokeStyle = ring.stroke;
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(40, 28, 16, 0.45)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 12, cy);
    ctx2d.lineTo(cx + 12, cy);
    ctx2d.moveTo(cx, cy - 12);
    ctx2d.lineTo(cx, cy + 12);
    ctx2d.stroke();

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = [
      { text: '6', y: cy - rMax * 0.90, color: '#2B3038' },
      { text: '7', y: cy - rMax * 0.72, color: '#F7F1E1' },
      { text: '8', y: cy - rMax * 0.54, color: '#FFFFFF' },
      { text: '9', y: cy - rMax * 0.35, color: '#FFFFFF' }
    ];
    for (const lb of labels) {
      ctx2d.fillStyle = lb.color;
      ctx2d.fillText(lb.text, cx, lb.y, 44);
    }
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, clipCircle: true });

  const decalDia = L.rTarget * 2 * 0.82;
  const targetFaceDecal = mountSurfaceDecal('target_bullseye_face', targetBale, matTargetFace, [decalDia, decalDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: targetTiltOffset
  });
  if (targetFaceDecal) markNamedPart(targetFaceDecal);

  const tackGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const [ti, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const tack = makeMesh(`target_face_tack_${ti + 1}`, tackGeo, matBrass);
    const rTack = L.rTarget * 0.83;
    tack.position.set(Math.cos(ang) * rTack, Math.sin(ang) * rTack, halfT + 0.006 * S);
    targetTiltOffset.add(tack);
  }
  tackGeo.dispose();

  const rArrow = 0.0085 * S;
  const arrowLen = 0.44 * S;
  const arrowEmbed = 0.055 * S;
  const arrowPlacements = [
    { x: 0.012, y: 0.018, rx: 0.07, ry: -0.05 },
    { x: -0.11, y: 0.095, rx: 0.11, ry: 0.08 },
    { x: 0.145, y: -0.065, rx: -0.06, ry: -0.10 },
    { x: -0.065, y: -0.16, rx: -0.09, ry: 0.06 },
    { x: 0.055, y: 0.19, rx: 0.13, ry: -0.04 },
    { x: -0.21, y: -0.02, rx: 0.04, ry: 0.12 }
  ];

  const shaftGeo = makeLatheProfile([
    [0, -arrowEmbed],
    [rArrow * 0.75, -arrowEmbed],
    [rArrow, 0],
    [rArrow * 0.96, arrowLen * 0.94],
    [rArrow * 1.15, arrowLen],
    [0, arrowLen]
  ], 8);
  shaftGeo.rotateX(Math.PI / 2);

  const ferruleGeo = new THREE.CylinderGeometry(rArrow * 1.38, rArrow * 1.25, 0.026 * S, 8);
  ferruleGeo.rotateX(Math.PI / 2);

  const vaneGeo = makeBeveledExtrude(
    [[0, 0], [0.072 * S, 0.022 * S], [0.086 * S, 0.028 * S], [0.092 * S, 0.004 * S], [0.008 * S, 0]],
    0.005 * S, 0.0012 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
  );

  for (let i = 0; i < arrowCount; i++) {
    const ap = arrowPlacements[i];
    const arrowGrp = makeGroup(`embedded_arrow_${i + 1}`);
    arrowGrp.position.set(ap.x * (L.rTarget / 0.56), ap.y * (L.rTarget / 0.56), halfT);
    arrowGrp.rotation.set(ap.rx + (rand() - 0.5) * 0.03, ap.ry + (rand() - 0.5) * 0.03, 0);
    targetTiltOffset.add(arrowGrp);

    const shaft = makeMesh(`arrow_shaft_${i + 1}`, shaftGeo, matWood);
    arrowGrp.add(shaft);

    const ferrule = makeMesh(`arrow_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(0, 0, 0.006 * S);
    arrowGrp.add(ferrule);

    for (let v = 0; v < 3; v++) {
      const vaneMat = v === 0 ? matCloth : matFletch;
      const vane = makeMesh(`arrow_fletch_${i + 1}_${v + 1}`, vaneGeo, vaneMat);
      vane.position.set(0, 0, arrowLen - 0.11 * S);
      vane.rotation.z = (v * Math.PI * 2) / 3;
      arrowGrp.add(vane);
    }
  }

  if (hasQuiverAndLantern) {
    const quiverY = L.shelfY + 0.14 * S;
    const quiverLeg = evalFrontLegAtY(quiverY);
    const quiverGrp = makeGroup('side_quiver_group');
    quiverGrp.position.set(quiverLeg.x + 0.092 * S, quiverY, quiverLeg.z + 0.02 * S);
    quiverGrp.rotation.set(-L.tiltRad * 0.65, 0, -0.22);
    standGroup.add(quiverGrp);

    const rQuiver = 0.072 * S;
    const quiverH = 0.44 * S;
    const quiverGeo = makeLatheProfile([
      [0, -quiverH * 0.5],
      [rQuiver * 0.68, -quiverH * 0.5],
      [rQuiver * 0.82, -quiverH * 0.15],
      [rQuiver * 0.96, quiverH * 0.38],
      [rQuiver * 1.06, quiverH * 0.46],
      [rQuiver * 0.94, quiverH * 0.50],
      [rQuiver * 0.78, quiverH * 0.46],
      [0, quiverH * 0.42]
    ], 14);
    const quiverMesh = markNamedPart(makeMesh('side_leather_quiver', quiverGeo, matLeather));
    quiverGrp.add(quiverMesh);
    quiverGeo.dispose();

    const qBandGeo = new THREE.TorusGeometry(rQuiver * 0.92, 0.011 * S, 8, 16);
    qBandGeo.rotateX(Math.PI / 2);
    for (const [bi, by] of [[-0.10 * S], [0.14 * S]].entries()) {
      const qBand = makeMesh(`quiver_brass_band_${bi + 1}`, qBandGeo, matBrass);
      qBand.position.set(0, by[0], 0);
      quiverGrp.add(qBand);
    }
    qBandGeo.dispose();

    makeStrutBetween('quiver_strap_upper', [quiverLeg.x, quiverY + 0.08 * S, quiverLeg.z], [quiverLeg.x + 0.08 * S, quiverY + 0.09 * S, quiverLeg.z + 0.02 * S], 0.016 * S, matLeather, { embed: 0.015 * S, radialSeg: 6, parent: standGroup });
    makeStrutBetween('quiver_strap_lower', [quiverLeg.x, quiverY - 0.09 * S, quiverLeg.z], [quiverLeg.x + 0.07 * S, quiverY - 0.08 * S, quiverLeg.z + 0.02 * S], 0.016 * S, matLeather, { embed: 0.015 * S, radialSeg: 6, parent: standGroup });

    for (let qa = 0; qa < 3; qa++) {
      const ang = (qa * Math.PI * 2) / 3 + 0.4;
      const spareArrow = makeGroup(`quiver_spare_arrow_${qa + 1}`);
      spareArrow.position.set(Math.cos(ang) * rQuiver * 0.36, quiverH * 0.18, Math.sin(ang) * rQuiver * 0.36);
      spareArrow.rotation.set(-Math.PI * 0.5 + (qa - 1) * 0.06, 0, (qa - 1) * 0.07);
      quiverGrp.add(spareArrow);

      const sShaft = makeMesh(`quiver_arrow_shaft_${qa + 1}`, shaftGeo, matWood);
      spareArrow.add(sShaft);
      for (let v = 0; v < 3; v++) {
        const sVane = makeMesh(`quiver_arrow_fletch_${qa + 1}_${v + 1}`, vaneGeo, v === 0 ? matCloth : matFletch);
        sVane.position.set(0, 0, arrowLen - 0.11 * S);
        sVane.rotation.z = (v * Math.PI * 2) / 3;
        spareArrow.add(sVane);
      }
    }

    const armY = L.apexY - 0.24 * S;
    const armLeg = evalFrontLegAtY(armY);
    const armTip = [-armLeg.x - 0.24 * S, armY + 0.03 * S, armLeg.z + 0.06 * S];
    makeStrutBetween('lantern_bracket_arm', [-armLeg.x, armY, armLeg.z], armTip, [0.018 * S, 0.014 * S], matIron, { embedA: 0.02 * S, embedB: 0.01 * S, radialSeg: 8, parent: standGroup });
    makeStrutBetween('lantern_bracket_brace', [-armLeg.x - 0.01 * S, armY - 0.14 * S, armLeg.z + 0.02 * S], [-armLeg.x - 0.14 * S, armY + 0.01 * S, armLeg.z + 0.04 * S], 0.012 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: standGroup });

    const chainTop = [armTip[0], armTip[1] - 0.01 * S, armTip[2]];
    const lanternTopY = armTip[1] - 0.11 * S;
    makeStrutBetween('lantern_chain', chainTop, [armTip[0], lanternTopY, armTip[2]], 0.008 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: standGroup });

    const lanternGrp = markNamedPart(makeGroup('range_brass_lantern'));
    lanternGrp.position.set(armTip[0], lanternTopY - 0.11 * S, armTip[2]);
    standGroup.add(lanternGrp);

    const rLantern = 0.072 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0.075 * S],
      [rLantern * 1.12, 0.075 * S],
      [rLantern * 0.96, 0.115 * S],
      [rLantern * 0.36, 0.155 * S],
      [0, 0.165 * S]
    ], 8);
    lanternGrp.add(makeMesh('lantern_cap', bakeConvexEdgeHighlight(lanternCapGeo), matBrass));
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(rLantern * 1.95, 0.038 * S, rLantern * 1.95, 0.008 * S, 1, 2.5));
    const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, -0.088 * S, 0);
    lanternGrp.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeRoundedBox(rLantern * 1.48, 0.145 * S, rLantern * 1.48, 0.014 * S, 1, 2.2);
    const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.002 * S, 0);
    lanternGrp.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    lanternCore.position.set(0, -0.006 * S, 0);
    lanternGrp.add(lanternCore);
    coreGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `lantern_cage_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * rLantern * 0.80, -0.075 * S, sz * rLantern * 0.80],
          [sx * rLantern * 0.80, 0.082 * S, sz * rLantern * 0.80],
          0.007 * S, matIron, { embed: 0.01 * S, radialSeg: 6, parent: lanternGrp }
        );
      }
    }

    const mastH = 0.42 * S;
    const mastTopY = L.apexY + mastH;
    makeStrutBetween('pennant_mast', [0, L.apexY - 0.02 * S, L.apexZ - 0.008 * S], [0, mastTopY, L.apexZ - 0.008 * S], [0.016 * S, 0.012 * S], matDarkWood, { embedA: 0.025 * S, embedB: 0.01 * S, radialSeg: 8, parent: standGroup });

    const finialGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const finial = makeMesh('pennant_finial', finialGeo, matBrass);
    finial.position.set(0, mastTopY + 0.014 * S, L.apexZ - 0.008 * S);
    standGroup.add(finial);
    finialGeo.dispose();

    const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', standGroup, [0.012 * S, mastTopY - 0.095 * S, L.apexZ - 0.008 * S], {
      role: 'wind_pennant',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-45, 45], z: [-15, 15] }
    }));

    const flagW = 0.34 * S;
    const flagH = 0.14 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.008 * S, {
      segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
      curveZ: 0.028 * S, pleatAmp: 0.010 * S, pleatCount: 2, centered: false
    });
    flagGeo.rotateZ(-Math.PI / 2);
    flagGeo.translate(0, flagH * 0.5, 0);
    const flagRig = bindAutoSkinByAxis('wind_pennant_cloth', flagGeo, matCloth, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
    });
    if (flagRig && flagRig.mesh) {
      flagRig.mesh.receiveShadow = false;
      markNamedPart(flagRig.mesh);
    }
    flagGeo.dispose();
  }

  shaftGeo.dispose();
  ferruleGeo.dispose();
  vaneGeo.dispose();

  addSocket('bullseye_impact', targetTiltOffset, [0, 0, halfT + 0.005 * S], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.apexY + 0.035 * S, L.apexZ - 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-shelfPt.x * 0.72, L.shelfY + 0.035 * S, shelfPt.z + L.rLeg + 0.04 * S], [0, 0, 0], {
    accepts: ['ammo_quiver', 'pickup', 'prop_small']
  });

  addAutoCollider(targetBale, {
    name: 'col_target_bale',
    type: 'box',
    parentNode: targetTiltOffset,
    layer: 'prop'
  });
  addAutoCollider(standGroup, {
    name: 'col_stand_frame',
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