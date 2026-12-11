// Asset: giant_thimble | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'giant_thimble',
  name: 'Giant Thimble',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'thimble', 'giant', 'miniature_world', 'tailor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex of the giant thimble for stacking lanterns, figurines, or small props',
    slot_1: 'Front floor perimeter slot beside the rolled rim for companion crafting pickups',
    slot_2: 'Rear floor perimeter slot behind the thimble for secondary scatter props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'sterling_silver', 'royal_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    thimbleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.90,
      step: 0.05
    },
    hasNeedleAndThread: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTailorCluster: {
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
      label: 'Antique Brass Tailor Thimble',
      values: { colorway: 'antique_brass', accentColor: '', thimbleHeight: 1.45, hasNeedleAndThread: true, hasTailorCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sterling Thimble',
      values: { colorway: 'sterling_silver', accentColor: '', thimbleHeight: 1.10, hasNeedleAndThread: false, hasTailorCluster: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Enamel Monument',
      values: { colorway: 'royal_enamel', accentColor: '', thimbleHeight: 1.90, hasNeedleAndThread: true, hasTailorCluster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Midnight Thimble',
      values: { colorway: 'royal_enamel', accentColor: '#00E5FF', thimbleHeight: 1.50, hasNeedleAndThread: true, hasTailorCluster: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Silver Workshop Cluster',
      values: { colorway: 'sterling_silver', accentColor: '#FF9E2C', thimbleHeight: 1.30, hasNeedleAndThread: false, hasTailorCluster: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_thread_spool',
    'tailor_pincushion_ottoman',
    'oversized_brass_scissors',
    'giant_pearl_button_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'sterling_silver', 'royal_enamel'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const thimbleHeight = clamp(options.thimbleHeight, 1.10, 1.90, 1.45);
  const hasNeedleAndThread = options.hasNeedleAndThread !== undefined ? Boolean(options.hasNeedleAndThread) : true;
  const hasTailorCluster = options.hasTailorCluster !== undefined ? Boolean(options.hasTailorCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, thimbleHeight, hasNeedleAndThread, hasTailorCluster, nightMode, scale: scaleVal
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
    antique_brass:   { body: '#D4A24C', trim: '#E8BE68', dimple: '#8A6329', steel: '#C8D3DF', thread: '#C93B4B', threadAlt: '#2F6FD6', wood: '#9C6B3F', pearl: '#FFF4E2', glow: '#FF9E2C' },
    sterling_silver: { body: '#C2CCD8', trim: '#E2E9F2', dimple: '#6E7A8A', steel: '#D8E2EC', thread: '#2F6FD6', threadAlt: '#C93B4B', wood: '#8B5E38', pearl: '#F6FAFF', glow: '#00E5FF' },
    royal_enamel:    { body: '#2D4F8C', trim: '#E5B852', dimple: '#1E3561', steel: '#CBD6E2', thread: '#D9435A', threadAlt: '#3B8C5A', wood: '#7D4E2B', pearl: '#FFF6E5', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = thimbleHeight * S;
  const rBase = 0.56 * S;
  const rLower = 0.49 * S;
  const rTopShoulder = 0.39 * S;
  const yRimTop = 0.14 * S;
  const yBandTop = 0.40 * S;
  const yDomeStart = H * 0.74;
  const rSpool = 0.21 * S;
  const spoolH = 0.44 * S;
  const rButton = 0.23 * S;
  const buttonH = 0.056 * S;
  const rNeedle = 0.022 * S;
  const rPinHead = 0.048 * S;

  const L = strictLayout({
    S, H, rBase, rLower, rTopShoulder, yRimTop, yBandTop, yDomeStart,
    rSpool, spoolH, rButton, buttonH, rNeedle, rPinHead
  });

  const matBody = makeMat('mat_thimble_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'royal_enamel' ? 0.22 : 0.26,
    metalness: colorway === 'royal_enamel' ? 0.42 : 0.56,
    hdrMetalness: colorway === 'royal_enamel' ? 0.68 : 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_thimble_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matDimple = makeMat('mat_thimble_dimple', 'metal_hardware', {
    color: pal.dimple,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.80
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matThread = makeMat('mat_thread_primary', 'cloth_accent', {
    color: pal.thread,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matThreadAlt = makeMat('mat_thread_secondary', 'cloth_accent', {
    color: pal.threadAlt,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_spool_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matPearl = makeMat('mat_button_pearl', 'stone_mineral', {
    color: pal.pearl,
    roughness: 0.16,
    metalness: 0.08
  });
  const matGlow = makeMat('mat_thimble_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_thimble_body) matByName.mat_thimble_body.color.set(p.body);
    if (matByName.mat_thimble_trim) matByName.mat_thimble_trim.color.set(p.trim);
    if (matByName.mat_thimble_dimple) matByName.mat_thimble_dimple.color.set(p.dimple);
    if (matByName.mat_needle_steel) matByName.mat_needle_steel.color.set(p.steel);
    if (matByName.mat_thread_primary) matByName.mat_thread_primary.color.set(p.thread);
    if (matByName.mat_thread_secondary) matByName.mat_thread_secondary.color.set(p.threadAlt);
    if (matByName.mat_spool_wood) matByName.mat_spool_wood.color.set(p.wood);
    if (matByName.mat_button_pearl) matByName.mat_button_pearl.color.set(p.pearl);
    if (matByName.mat_thimble_glow) {
      matByName.mat_thimble_glow.color.set(gHex);
      setDayEmissive(matByName.mat_thimble_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_thimble_glow, gHex, 1.35);
    }
  });

  const evalBarrelR = (y) => {
    if (y <= L.yBandTop) return L.rLower;
    if (y <= L.yDomeStart) {
      const t = (y - L.yBandTop) / Math.max(0.001, L.yDomeStart - L.yBandTop);
      return L.rLower * 0.985 + (L.rTopShoulder - L.rLower * 0.985) * t;
    }
    const u = Math.min(1, Math.max(0, (y - L.yDomeStart) / Math.max(0.001, L.H - L.yDomeStart)));
    return L.rTopShoulder * Math.sqrt(Math.max(0, 1 - u * u));
  };

  const lathePairs = [
    [0, 0],
    [L.rBase * 0.93, 0],
    [L.rBase * 0.995, 0.028 * S],
    [L.rBase * 1.015, 0.068 * S],
    [L.rBase * 0.985, 0.112 * S],
    [L.rLower * 1.018, L.yRimTop],
    [L.rLower, L.yRimTop + 0.018 * S],
    [L.rLower * 0.99, L.yBandTop - 0.032 * S],
    [L.rLower * 1.022, L.yBandTop - 0.012 * S],
    [L.rLower * 1.026, L.yBandTop + 0.006 * S],
    [L.rLower * 0.985, L.yBandTop + 0.026 * S]
  ];
  const barrelSteps = 5;
  for (let i = 1; i <= barrelSteps; i++) {
    const t = i / barrelSteps;
    const y = (L.yBandTop + 0.026 * S) + (L.yDomeStart - (L.yBandTop + 0.026 * S)) * t;
    lathePairs.push([evalBarrelR(y), y]);
  }
  const domeSteps = 8;
  for (let i = 1; i < domeSteps; i++) {
    const ang = (i / domeSteps) * (Math.PI * 0.5);
    const r = L.rTopShoulder * Math.cos(ang);
    const y = L.yDomeStart + (L.H - L.yDomeStart) * Math.sin(ang);
    lathePairs.push([r, y]);
  }
  lathePairs.push([0, L.H]);

  const bodyGeo = makeLatheProfile(lathePairs, lodSeg(32, 18), null, 48);
  const thimbleBody = markNamedPart(makeMesh('thimble_body', bodyGeo, matBody));
  animGroup.add(thimbleBody);
  bodyGeo.dispose();

  const rimBeadGeo = new THREE.TorusGeometry(L.rBase * 1.005, 0.022 * S, 8, lodSeg(30, 18));
  const rimBead = markNamedPart(makeMesh('thimble_rim_bead', rimBeadGeo, matTrim));
  rimBead.rotation.x = Math.PI * 0.5;
  rimBead.position.set(0, 0.068 * S, 0);
  animGroup.add(rimBead);
  rimBeadGeo.dispose();

  const collarBeadGeo = new THREE.TorusGeometry(L.rLower * 1.02, 0.019 * S, 8, lodSeg(30, 18));
  const collarBead = markNamedPart(makeMesh('thimble_collar_bead', collarBeadGeo, matTrim));
  collarBead.rotation.x = Math.PI * 0.5;
  collarBead.position.set(0, L.yBandTop, 0);
  animGroup.add(collarBead);
  collarBeadGeo.dispose();

  const inlayY0 = L.yBandTop - 0.056 * S;
  const inlayY1 = L.yBandTop - 0.032 * S;
  const inlayGeo = makeLatheProfile([
    [L.rLower * 0.96, inlayY0],
    [L.rLower * 1.012, inlayY0 + 0.004 * S],
    [L.rLower * 1.014, inlayY1 - 0.004 * S],
    [L.rLower * 0.96, inlayY1],
    [L.rLower * 0.96, inlayY0]
  ], lodSeg(28, 16), null, 35);
  const inlayBand = markNamedPart(makeMesh('thimble_enamel_inlay', inlayGeo, matGlow, false));
  animGroup.add(inlayBand);
  inlayGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  const studCount = 12;
  for (let i = 0; i < studCount; i++) {
    const a = (i / studCount) * Math.PI * 2;
    const stud = makeMesh(`thimble_collar_stud_${i + 1}`, studGeo, i % 2 === 0 ? matPearl : matTrim);
    stud.position.set(Math.sin(a) * (L.rLower * 1.032), L.yBandTop, Math.cos(a) * (L.rLower * 1.032));
    animGroup.add(stud);
  }
  studGeo.dispose();

  const dimpleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [0.030 * S, -0.008 * S],
    [0.034 * S, 0.007 * S],
    [0.025 * S, 0.009 * S],
    [0.017 * S, -0.001 * S],
    [0, -0.003 * S]
  ], 8, null, 45));

  const upAxis = new THREE.Vector3(0, 1, 0);
  const slopeAngle = Math.atan2(L.rLower * 0.985 - L.rTopShoulder, Math.max(0.01, L.yDomeStart - L.yBandTop));
  const barrelRows = 3;
  const dimplesPerRow = 12;
  for (let row = 0; row < barrelRows; row++) {
    const frac = (row + 0.5) / barrelRows;
    const y = (L.yBandTop + 0.08 * S) + (L.yDomeStart - (L.yBandTop + 0.14 * S)) * frac;
    const rAtY = evalBarrelR(y);
    const phase = (row % 2) * (Math.PI / dimplesPerRow);
    for (let j = 0; j < dimplesPerRow; j++) {
      const th = phase + (j / dimplesPerRow) * Math.PI * 2;
      const n = new THREE.Vector3(
        Math.sin(th) * Math.cos(slopeAngle),
        Math.sin(slopeAngle),
        Math.cos(th) * Math.cos(slopeAngle)
      ).normalize();
      const dMesh = makeMesh(`thimble_dimple_b${row + 1}_${j + 1}`, dimpleGeo, matDimple);
      dMesh.position.set(Math.sin(th) * rAtY, y, Math.cos(th) * rAtY);
      dMesh.quaternion.setFromUnitVectors(upAxis, n);
      animGroup.add(dMesh);
    }
  }

  const crownRingCount = 8;
  const crownElev = 0.78;
  const domeH = L.H - L.yDomeStart;
  const rCrownRing = L.rTopShoulder * Math.cos(crownElev);
  const yCrownRing = L.yDomeStart + domeH * Math.sin(crownElev);
  for (let k = 0; k < crownRingCount; k++) {
    const th = (k / crownRingCount) * Math.PI * 2;
    const n = new THREE.Vector3(
      Math.sin(th) * Math.cos(crownElev) / Math.max(0.01, L.rTopShoulder),
      Math.sin(crownElev) / Math.max(0.01, domeH),
      Math.cos(th) * Math.cos(crownElev) / Math.max(0.01, L.rTopShoulder)
    ).normalize();
    const dCrown = makeMesh(`thimble_dimple_c_${k + 1}`, dimpleGeo, matDimple);
    dCrown.position.set(Math.sin(th) * rCrownRing, yCrownRing, Math.cos(th) * rCrownRing);
    dCrown.quaternion.setFromUnitVectors(upAxis, n);
    animGroup.add(dCrown);
  }
  const apexDimple = makeMesh('thimble_dimple_apex', dimpleGeo, matDimple);
  apexDimple.position.set(0, L.H - 0.002 * S, 0);
  animGroup.add(apexDimple);
  dimpleGeo.dispose();

  const matHallmark = makeCanvasDecal('mat_thimble_hallmark', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A1D10';
    ctx2d.strokeStyle = '#E8BE68';
    ctx2d.lineWidth = 6;
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F6D98B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 12', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('ROYAL TAILOR', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  const bandMidY = (L.yRimTop + L.yBandTop) * 0.5 - 0.012 * S;
  mountSurfaceDecal('thimble_front_hallmark', thimbleBody, matHallmark, [0.28 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, bandMidY - L.H * 0.5],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearCrest = makeCanvasDecal('mat_thimble_rear_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BE68';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.5);
    ctx2d.quadraticCurveTo(w * 0.25, 16, w * 0.5, h * 0.5);
    ctx2d.quadraticCurveTo(w * 0.75, h - 16, w - 24, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF4E2';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('thimble_rear_flourish', thimbleBody, matRearCrest, [0.30 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, bandMidY - L.H * 0.5],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasNeedleAndThread) {
    const wrapGeo = wrapRibbonOnSurface(
      L.rLower + 0.009 * S,
      L.yRimTop + 0.018 * S,
      L.yRimTop + 0.095 * S,
      { turns: 3.1, samples: 48, thickness: 0.017 * S, width: 0.020 * S, embed: 0.004 * S, profile: 'round' }
    );
    const wrapMesh = markNamedPart(makeMesh('thimble_thread_wrap', wrapGeo, matThread));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const pBot = new THREE.Vector3(L.rBase + 0.28 * S, 0.012 * S, 0.20 * S);
    const pTop = new THREE.Vector3(L.rTopShoulder * 0.62, L.H * 1.12, 0.02 * S);
    const needleVec = new THREE.Vector3().subVectors(pTop, pBot);
    const needleLen = needleVec.length();
    const needleDir = needleVec.clone().normalize();

    const needleGroup = new THREE.Group();
    needleGroup.name = 'giant_sewing_needle_group';
    needleGroup.position.copy(pBot);
    needleGroup.quaternion.setFromUnitVectors(upAxis, needleDir);

    const shaftGeo = makeLatheProfile([
      [0, 0],
      [L.rNeedle * 0.32, 0.06 * S],
      [L.rNeedle * 0.85, needleLen * 0.22],
      [L.rNeedle, needleLen * 0.84],
      [L.rNeedle * 0.92, needleLen * 0.90],
      [0, needleLen * 0.90]
    ], 12, null, 45);
    const shaftMesh = markNamedPart(makeMesh('giant_needle_shaft', shaftGeo, matSteel));
    needleGroup.add(shaftMesh);
    shaftGeo.dispose();

    const eyeOuter = [
      [-0.026 * S, 0],
      [-0.034 * S, 0.075 * S],
      [-0.025 * S, 0.165 * S],
      [0, 0.215 * S],
      [0.025 * S, 0.165 * S],
      [0.034 * S, 0.075 * S],
      [0.026 * S, 0]
    ];
    const eyeHole = [
      [-0.011 * S, 0.045 * S],
      [-0.012 * S, 0.135 * S],
      [0, 0.162 * S],
      [0.012 * S, 0.135 * S],
      [0.011 * S, 0.045 * S],
      [0, 0.028 * S]
    ];
    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeOuter, 0.016 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1, holes: [eyeHole]
    }));
    const eyeMesh = markNamedPart(makeMesh('giant_needle_eye', eyeGeo, matSteel));
    eyeMesh.position.set(0, needleLen * 0.88, 0);
    needleGroup.add(eyeMesh);
    eyeGeo.dispose();
    animGroup.add(needleGroup);

    const eyeWorld = pBot.clone().addScaledVector(needleDir, needleLen * 0.95);
    const strandPts = [
      [eyeWorld.x, eyeWorld.y, eyeWorld.z],
      [eyeWorld.x + 0.14 * S, eyeWorld.y - 0.18 * S, eyeWorld.z + 0.16 * S],
      [L.rLower + 0.16 * S, L.H * 0.56, 0.28 * S],
      [L.rLower + 0.04 * S, L.yRimTop + 0.085 * S, 0.16 * S],
      [L.rBase + 0.14 * S, 0.022 * S, 0.34 * S],
      [L.rBase + 0.32 * S, 0.016 * S, 0.22 * S],
      [L.rBase + 0.20 * S, 0.016 * S, 0.04 * S]
    ];
    const strandGeo = makeTaperedTube(strandPts, 0.013 * S, 36, 8, { profile: 'round', capEnds: true });
    const strandMesh = markNamedPart(makeMesh('giant_needle_thread_strand', strandGeo, matThread));
    animGroup.add(strandMesh);
    strandGeo.dispose();

    const pinShaftGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0.02 * S],
      [0.012 * S, 0.36 * S],
      [0, 0.36 * S]
    ], 8);
    const pinGroup = new THREE.Group();
    pinGroup.name = 'tailor_glass_pin_group';
    pinGroup.position.set(-L.rLower * 0.92, L.yRimTop + 0.055 * S, L.rLower * 0.38);
    pinGroup.rotation.set(0.28, 0, 0.62);
    const pinShaft = makeMesh('tailor_pin_shaft', pinShaftGeo, matSteel);
    pinGroup.add(pinShaft);
    const pinHead = markNamedPart(makeMesh('tailor_pin_bead', new THREE.SphereGeometry(L.rPinHead, 12, 10), matGlow, false));
    pinHead.position.set(0, 0.38 * S, 0);
    pinGroup.add(pinHead);
    animGroup.add(pinGroup);
    pinShaftGeo.dispose();
  }

  if (hasTailorCluster) {
    const spoolX = -0.74 * S;
    const spoolZ = 0.36 * S;
    const spoolWoodGeo = makeLatheProfile([
      [0, 0],
      [L.rSpool * 0.96, 0],
      [L.rSpool, 0.022 * S],
      [L.rSpool * 0.94, 0.056 * S],
      [L.rSpool * 0.60, 0.072 * S],
      [L.rSpool * 0.60, L.spoolH - 0.072 * S],
      [L.rSpool * 0.94, L.spoolH - 0.056 * S],
      [L.rSpool, L.spoolH - 0.022 * S],
      [L.rSpool * 0.96, L.spoolH],
      [0, L.spoolH]
    ], lodSeg(24, 14), null, 40);
    const spoolWood = markNamedPart(makeMesh('cluster_thread_spool', spoolWoodGeo, matWood));
    spoolWood.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolWood);
    spoolWoodGeo.dispose();

    const spoolThreadGeo = makeLatheProfile([
      [L.rSpool * 0.58, 0.068 * S],
      [L.rSpool * 0.86, 0.088 * S],
      [L.rSpool * 0.90, L.spoolH * 0.5],
      [L.rSpool * 0.86, L.spoolH - 0.088 * S],
      [L.rSpool * 0.58, L.spoolH - 0.068 * S]
    ], lodSeg(22, 14), null, 45);
    const spoolThread = makeMesh('cluster_spool_thread', spoolThreadGeo, matThreadAlt);
    spoolThread.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolThread);
    spoolThreadGeo.dispose();

    const matSpoolLabel = makeCanvasDecal('mat_spool_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF4DC';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#9C6B3F';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SILK', w * 0.5, h * 0.34, w * 0.65);
      ctx2d.fillStyle = '#3E2B14';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.56, w * 0.12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 128, clipCircle: true, roughness: 0.65, metalness: 0.02 });

    mountSurfaceDecal('cluster_spool_label_decal', spoolWood, matSpoolLabel, [L.rSpool * 1.6, L.rSpool * 1.6], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const btnX = 0.62 * S;
    const btnZ = 0.56 * S;
    const buttonGeo = makeLatheProfile([
      [0, 0],
      [L.rButton * 0.92, 0],
      [L.rButton, L.buttonH * 0.35],
      [L.rButton, L.buttonH * 0.78],
      [L.rButton * 0.88, L.buttonH],
      [L.rButton * 0.72, L.buttonH],
      [L.rButton * 0.62, L.buttonH * 0.68],
      [0, L.buttonH * 0.68]
    ], lodSeg(24, 14), null, 40);
    const buttonMesh = markNamedPart(makeMesh('cluster_giant_button', buttonGeo, matPearl));
    buttonMesh.position.set(btnX, 0, btnZ);
    animGroup.add(buttonMesh);
    buttonGeo.dispose();

    const holeGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.018 * S, 8);
    const holeOffset = 0.055 * S;
    for (const [hi, hx, hz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
      const hole = makeMesh(`cluster_button_hole_${hi}`, holeGeo, matDimple);
      hole.position.set(btnX + hx * holeOffset, L.buttonH * 0.66, btnZ + hz * holeOffset);
      animGroup.add(hole);
    }
    holeGeo.dispose();

    const stitch1Geo = makeTaperedTube([
      [btnX - holeOffset, L.buttonH * 0.68, btnZ - holeOffset],
      [btnX, L.buttonH * 0.92, btnZ],
      [btnX + holeOffset, L.buttonH * 0.68, btnZ + holeOffset]
    ], 0.011 * S, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('cluster_button_stitch_1', stitch1Geo, matThread));
    stitch1Geo.dispose();

    const stitch2Geo = makeTaperedTube([
      [btnX + holeOffset, L.buttonH * 0.68, btnZ - holeOffset],
      [btnX, L.buttonH * 1.02, btnZ],
      [btnX - holeOffset, L.buttonH * 0.68, btnZ + holeOffset]
    ], 0.011 * S, 10, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('cluster_button_stitch_2', stitch2Geo, matThread));
    stitch2Geo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.H, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0, L.rBase + 0.26 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, 0, -(L.rBase + 0.26 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(thimbleBody, {
    name: 'col_thimble_body',
    type: 'capsule',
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