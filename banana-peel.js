// Asset: banana_peel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Style: vinyl_chibi
// Primary: Splayed sculpted peel petals + woody crown stem | Secondary: Cream pith liner + fibers + sticker | Tertiary: Glossy slip puddle + arcade sparkles

export const meta = {
  id: 'banana_peel',
  name: 'Slippery Banana Peel',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'slip_hazard', 'arcade_obstacle', 'customizable_colorway'],
  sceneTags: ['banana', 'peel', 'hazard', 'slip', 'kart', 'minigame', 'arcade', 'prop', 'comedy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the banana crown stem for floating status icons or warning signifiers',
    tile_center: 'Ground center beneath the peel arch for slip VFX trails or impact bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ripe',
      options: ['classic_ripe', 'golden_arcade', 'green_unripe', 'spotted_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    petalCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 5,
      step: 1
    },
    petalSplay: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasSlipPuddle: {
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
      min: 0.65,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Arcade Peel',
      values: { colorway: 'classic_ripe', accentColor: '', petalCount: 3, petalSplay: 1.0, hasSlipPuddle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Peel',
      values: { colorway: 'green_unripe', accentColor: '', petalCount: 3, petalSplay: 0.80, hasSlipPuddle: false, nightMode: false, scale: 0.70 }
    },
    grand_max: {
      label: 'Grand Five-Petal Hazard',
      values: { colorway: 'golden_arcade', accentColor: '', petalCount: 5, petalSplay: 1.20, hasSlipPuddle: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Neon Night Slip Trap',
      values: { colorway: 'golden_arcade', accentColor: '#00E5FF', petalCount: 4, petalSplay: 1.05, hasSlipPuddle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Spotted Four-Peel',
      values: { colorway: 'spotted_retro', accentColor: '#FF3B6B', petalCount: 4, petalSplay: 1.15, hasSlipPuddle: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arcade_traffic_cone',
    'spring_bumper_pad',
    'cartoon_oil_slick',
    'mystery_item_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ripe', 'golden_arcade', 'green_unripe', 'spotted_retro'], 'classic_ripe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const petalCount = clampInt(options.petalCount, 3, 5, 3);
  const petalSplay = clamp(options.petalSplay, 0.75, 1.25, 1.0);
  const hasSlipPuddle = options.hasSlipPuddle !== undefined ? Boolean(options.hasSlipPuddle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, petalCount, petalSplay, hasSlipPuddle, nightMode, scale: scaleVal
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
    classic_ripe:  { outer: '#FFD32A', inner: '#FFF3CC', stem: '#6E4A24', spot: '#8C5320', puddle: '#7FD8FF', glow: '#FF9E2C', sticker: '#E63946' },
    golden_arcade: { outer: '#FFBE18', inner: '#FFF7D6', stem: '#7A4F1D', spot: '#A6631B', puddle: '#8CE8FF', glow: '#00E5FF', sticker: '#2F6FD6' },
    green_unripe:  { outer: '#A8D63B', inner: '#F4F7D2', stem: '#4B6B26', spot: '#5D7A2A', puddle: '#9AE3D0', glow: '#FFE64D', sticker: '#3B8C5A' },
    spotted_retro: { outer: '#F2B824', inner: '#FBEBC2', stem: '#59381A', spot: '#6E3B16', puddle: '#75C9F0', glow: '#FF3B6B', sticker: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ripe;
  const glowHex = resolveHex(accentColor, pal.glow);
  const stickerHex = resolveHex(accentColor, pal.sticker);

  const S = scaleVal;
  const crownY = 0.215 * S;
  const stemH = 0.115 * S;
  const stemTopY = crownY + stemH;
  const petalLen = 0.305 * S * petalSplay;
  const petalW = (petalCount >= 5 ? 0.064 : petalCount === 4 ? 0.072 : 0.082) * S;
  const petalT = 0.022 * S;
  const curlFactor = 0.85 + 0.30 * ((petalSplay - 0.75) / 0.5);
  const rStemBase = 0.044 * S;
  const rStemTop = 0.024 * S;
  const rCore = 0.042 * S;
  const rPuddle = petalLen * 0.96;

  const L = strictLayout({
    S, crownY, stemH, stemTopY, petalLen, petalW, petalT, curlFactor,
    rStemBase, rStemTop, rCore, rPuddle, petalCount
  });

  const matPeelOuter = makeMat('mat_peel_outer', 'primary_surface', {
    color: pal.outer,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    aoMode: 'warm',
    aoBottom: 0.78,
    aoTop: 1.0,
    weathering: roleProfile.weatheringPreset
  });
  const matPeelInner = makeMat('mat_peel_inner', 'organic_skin', {
    color: pal.inner,
    roughness: 0.84,
    metalness: 0.0,
    aoMode: 'warm',
    aoBottom: 0.82,
    aoTop: 1.0
  });
  const matStem = makeMat('mat_stem_wood', 'wood_natural', {
    color: pal.stem,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    normalScale: 0.55
  });
  const matSpot = makeMat('mat_bruise_spot', 'secondary_trim', {
    color: pal.spot,
    roughness: 0.54,
    metalness: 0.02
  });
  const matPuddle = makeMat('mat_slip_puddle', 'glass_clear', {
    color: pal.puddle,
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08
  });
  const matSparkle = makeMat('mat_hazard_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ripe;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_peel_outer) matByName.mat_peel_outer.color.set(p.outer);
    if (matByName.mat_peel_inner) matByName.mat_peel_inner.color.set(p.inner);
    if (matByName.mat_stem_wood) matByName.mat_stem_wood.color.set(p.stem);
    if (matByName.mat_bruise_spot) matByName.mat_bruise_spot.color.set(p.spot);
    if (matByName.mat_slip_puddle) matByName.mat_slip_puddle.color.set(p.puddle);
    if (matByName.mat_hazard_glow) {
      matByName.mat_hazard_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hazard_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_hazard_glow, gHex, 1.45);
    }
  });

  // Primary crown stem assembly
  const collarGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rStemBase * 1.15, -0.018 * S],
    [L.rStemBase * 1.24, 0.004 * S],
    [L.rStemBase * 0.96, 0.028 * S],
    [L.rStemBase * 0.72, 0.044 * S],
    [0, 0.046 * S]
  ], 16, null, 45);
  const stemCollar = markNamedPart(makeMesh('stem_collar', collarGeo, matPeelOuter));
  stemCollar.position.set(0, L.crownY, 0);
  animGroup.add(stemCollar);
  collarGeo.dispose();

  const stemPts = [
    [0, L.crownY + 0.012 * S, 0],
    [0.006 * S, L.crownY + L.stemH * 0.36, -0.005 * S],
    [0.016 * S, L.crownY + L.stemH * 0.74, -0.014 * S],
    [0.026 * S, L.stemTopY, -0.022 * S]
  ];
  const stemGeo = makeTaperedTube(stemPts, [L.rStemBase * 0.76, L.rStemTop * 1.18, L.rStemTop * 1.02, L.rStemTop * 1.14], {
    tubularSeg: 10, radialSeg: 10, capEnds: true
  });
  const stemNeck = markNamedPart(makeMesh('stem_neck', stemGeo, matStem));
  animGroup.add(stemNeck);
  stemGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rStemTop * 1.26, -0.006 * S],
    [L.rStemTop * 1.32, 0.008 * S],
    [L.rStemTop * 1.08, 0.018 * S],
    [0, 0.020 * S]
  ], 12, null, 35);
  const stemCap = markNamedPart(makeMesh('stem_cap', capGeo, matStem));
  stemCap.position.set(0.026 * S, L.stemTopY - 0.002 * S, -0.022 * S);
  stemCap.rotation.set(-0.24, 0, -0.26);
  animGroup.add(stemCap);
  capGeo.dispose();

  const cutFaceGeo = makeLatheProfile([
    [0, 0],
    [L.rStemTop * 0.88, 0],
    [L.rStemTop * 0.82, 0.006 * S],
    [0, 0.007 * S]
  ], 12);
  const stemCutFace = makeMesh('stem_cut_face', cutFaceGeo, matPeelInner);
  stemCutFace.position.set(0.029 * S, L.stemTopY + 0.013 * S, -0.025 * S);
  stemCutFace.rotation.set(-0.24, 0, -0.26);
  animGroup.add(stemCutFace);
  cutFaceGeo.dispose();

  const coreGeo = makeSmoothBlob(L.rCore, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 11
  });
  const innerCore = markNamedPart(makeMesh('inner_pith_core', coreGeo, matPeelInner));
  innerCore.position.set(0, L.crownY - 0.018 * S, 0);
  animGroup.add(innerCore);
  coreGeo.dispose();

  // Splayed banana peel petals (sculpted curved outer shell + inner pith liner + brown tip + organic spot)
  const petalProfile = [
    [-1.0, 0.08],
    [-0.72, -0.22],
    [-0.30, -0.35],
    [0.0, -0.40],
    [0.30, -0.35],
    [0.72, -0.22],
    [1.0, 0.08],
    [0.68, 0.18],
    [0.0, 0.09],
    [-0.68, 0.18]
  ];

  const tipGeo = makeSmoothBlob(0.017 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.35, seed: 19
  });
  const spotGeo = makeSmoothBlob(0.016 * S, {
    wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.45, seed: 29
  });

  let heroFrontPetal = null;

  for (let i = 0; i < L.petalCount; i++) {
    const baseAngle = (i / L.petalCount) * Math.PI * 2;
    const jitterAngle = i === 0 ? 0 : (rand() - 0.5) * 0.14;
    const petalAng = baseAngle + jitterAngle;
    const lenMul = i === 0 ? 1.02 : (0.93 + rand() * 0.14);
    const pLen = L.petalLen * lenMul;
    const tipLift = (0.068 + (i % 2) * 0.018) * S * L.curlFactor;

    const petalGroup = makeGroup(`petal_group_${i + 1}`);
    petalGroup.rotation.y = petalAng;
    animGroup.add(petalGroup);

    const petalPts = [
      [0, L.crownY + 0.004 * S, 0.008 * S],
      [0, L.crownY - 0.026 * S, pLen * 0.22],
      [0, L.crownY * 0.50, pLen * 0.48],
      [0, 0.032 * S, pLen * 0.74],
      [0, 0.028 * S, pLen * 0.91],
      [0, tipLift, pLen * 1.03]
    ];

    const stations = [
      { t: 0.0,  profile: petalProfile, scaleX: L.petalW * 0.42, scaleY: L.petalT * 0.88 },
      { t: 0.24, profile: petalProfile, scaleX: L.petalW * 0.94, scaleY: L.petalT * 1.08 },
      { t: 0.56, profile: petalProfile, scaleX: L.petalW * 1.00, scaleY: L.petalT * 1.00 },
      { t: 0.84, profile: petalProfile, scaleX: L.petalW * 0.60, scaleY: L.petalT * 0.78 },
      { t: 1.0,  profile: petalProfile, scaleX: L.petalW * 0.22, scaleY: L.petalT * 0.52 }
    ];

    const outerGeo = makeLoftSurface(petalPts, stations, {
      tubularSeg: 14,
      radialSeg: 10,
      normalHint: [1, 0, 0],
      smoothCapNormals: true
    });
    const outerMesh = markNamedPart(makeMesh(`petal_outer_${i + 1}`, outerGeo, matPeelOuter));
    petalGroup.add(outerMesh);
    outerGeo.dispose();
    if (i === 0) heroFrontPetal = outerMesh;

    const innerPts = [
      [0, L.crownY - 0.004 * S, 0.012 * S],
      [0, L.crownY - 0.030 * S, pLen * 0.21],
      [0, L.crownY * 0.50 + 0.008 * S, pLen * 0.47],
      [0, 0.041 * S, pLen * 0.73],
      [0, 0.038 * S, pLen * 0.89]
    ];
    const innerGeo = makeTaperedTube(innerPts, [L.petalW * 0.20, L.petalW * 0.44, L.petalW * 0.48, L.petalW * 0.34, L.petalW * 0.16], {
      tubularSeg: 10, radialSeg: 6, profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0], capEnds: true
    });
    const innerMesh = makeMesh(`petal_inner_${i + 1}`, innerGeo, matPeelInner);
    petalGroup.add(innerMesh);
    innerGeo.dispose();

    const tipMesh = makeMesh(`petal_tip_${i + 1}`, tipGeo, matStem);
    tipMesh.position.set(0, tipLift + 0.004 * S, pLen * 1.035);
    tipMesh.rotation.x = -0.65;
    petalGroup.add(tipMesh);

    const spotMesh = makeMesh(`petal_spot_${i + 1}`, spotGeo, matSpot, false);
    const spotSide = i === 0 ? 0.026 * S : ((i % 2 === 0 ? 1 : -1) * 0.018 * S);
    spotMesh.position.set(spotSide, L.crownY * 0.44, pLen * 0.52);
    spotMesh.rotation.set(0.68, 0, spotSide > 0 ? -0.35 : 0.35);
    petalGroup.add(spotMesh);
  }
  tipGeo.dispose();
  spotGeo.dispose();

  // Inner fibrous banana strings draping from the crown
  for (let f = 0; f < 3; f++) {
    const fAng = (f / 3) * Math.PI * 2 + 0.52;
    const c = Math.cos(fAng);
    const s = Math.sin(fAng);
    const fiberPts = [
      [s * 0.014 * S, L.crownY - 0.012 * S, c * 0.014 * S],
      [s * 0.056 * S, L.crownY * 0.62, c * 0.056 * S],
      [s * 0.088 * S, L.crownY * 0.24, c * 0.088 * S],
      [s * 0.105 * S, 0.022 * S, c * 0.105 * S]
    ];
    const fiberGeo = makeTaperedTube(fiberPts, [0.0055 * S, 0.0045 * S, 0.0038 * S, 0.0028 * S], {
      tubularSeg: 8, radialSeg: 5, capEnds: true
    });
    const fiberMesh = makeMesh(`peel_fiber_${f + 1}`, fiberGeo, matPeelInner, false);
    animGroup.add(fiberMesh);
    fiberGeo.dispose();
  }

  // Stylized circular produce sticker on the hero front petal
  const matStickerDecal = makeCanvasDecal('mat_produce_sticker', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFFDF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = stickerHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#242933';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SLIP!', cx, cy - 18, w * 0.68);

    ctx2d.fillStyle = stickerHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('#4011', cx, cy + 32, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.04, clipCircle: true });

  if (heroFrontPetal) {
    mountSurfaceDecal('produce_sticker', heroFrontPetal, matStickerDecal, [0.072 * S, 0.072 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0.025 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: heroFrontPetal.parent
    });
  }

  // Optional glossy slip puddle + droplets + glowing arcade hazard sparkles
  if (hasSlipPuddle) {
    const puddleGeo = makeSmoothBlob(L.rPuddle, {
      wSeg: 18, hSeg: 8, amp: 0.14, freq: 3.1, scaleX: 1.06, scaleY: 0.045, scaleZ: 0.98, seed: 41
    });
    const puddleMesh = markNamedPart(makeMesh('slip_puddle_main', puddleGeo, matPuddle, false));
    puddleMesh.position.set(0, 0.008 * S, 0);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const dropGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.95, seed: 53
    });
    const dropAngles = [0.62, 2.55, 4.45];
    for (let d = 0; d < dropAngles.length; d++) {
      const a = dropAngles[d];
      const dist = L.rPuddle * 0.86;
      const drop = makeMesh(`slip_droplet_${d + 1}`, dropGeo, matPuddle, false);
      drop.position.set(Math.sin(a) * dist, 0.009 * S, Math.cos(a) * dist);
      drop.rotation.y = a;
      animGroup.add(drop);
    }
    dropGeo.dispose();

    const sparkleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const [idx, sx, sz] of [[1, 0.11 * S, 0.14 * S], [2, -0.13 * S, -0.09 * S]]) {
      const sp = markNamedPart(makeMesh(`hazard_sparkle_${idx}`, sparkleGeo, matSparkle, false));
      sp.position.set(sx, 0.020 * S, sz);
      sp.scale.set(0.75, 1.35, 0.75);
      sp.rotation.y = idx * 0.9;
      animGroup.add(sp);
    }
    sparkleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0.026 * S, L.stemTopY + 0.015 * S, -0.022 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('tile_center', animGroup, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_banana_peel',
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