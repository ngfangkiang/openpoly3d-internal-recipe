// Asset: slippery_banana_peel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi kart/minigame banana peel hazard with 3-5 lofted petals, cream pith, woody stem, produce sticker decal & optional glossy slip puddle.

export const meta = {
  id: 'slippery_banana_peel',
  name: 'Slippery Banana Peel',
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
  affordances: ['placeable_floor', 'hazard_trigger', 'slip_trap', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'banana', 'peel', 'trap', 'hazard', 'slippery', 'kart'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of banana stem for floating warning icons or status VFX',
    tile_center: 'Ground center beneath peel for slip impact or sparkle burst VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ripe_yellow',
      options: ['ripe_yellow', 'golden_trophy', 'bruised_tropical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    peelCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    splayAngle: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Slippery Peel',
      values: { colorway: 'ripe_yellow', accentColor: '', peelCount: 4, splayAngle: 0.78, hasSlipPuddle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Petal Peel',
      values: { colorway: 'bruised_tropical', accentColor: '', peelCount: 3, splayAngle: 0.60, hasSlipPuddle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Hazard',
      values: { colorway: 'golden_trophy', accentColor: '', peelCount: 5, splayAngle: 0.95, hasSlipPuddle: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Track Hazard',
      values: { colorway: 'ripe_yellow', accentColor: '#00E5FF', peelCount: 4, splayAngle: 0.82, hasSlipPuddle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall 5-Petal Tropical',
      values: { colorway: 'bruised_tropical', accentColor: '#FF9E2C', peelCount: 5, splayAngle: 0.65, hasSlipPuddle: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'boost_speed_pad',
    'traffic_hazard_cone',
    'mystery_item_cube',
    'spring_bumper_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ripe_yellow', 'golden_trophy', 'bruised_tropical'], 'ripe_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const peelCount = clampInt(options.peelCount, 3, 5, 4);
  const splayAngle = clamp(options.splayAngle, 0.55, 1.0, 0.78);
  const hasSlipPuddle = options.hasSlipPuddle !== undefined ? Boolean(options.hasSlipPuddle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, peelCount, splayAngle, hasSlipPuddle, nightMode, scale: scaleVal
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
    ripe_yellow: {
      outer: '#F7D038',
      inner: '#FFF3C4',
      stem: '#5C4426',
      tip: '#382515',
      puddle: '#8FD3F4',
      trim: '#D4A24C',
      glow: '#FF9E2C',
      stickerBg: '#1F56B8'
    },
    golden_trophy: {
      outer: '#F2B82E',
      inner: '#FFF7DB',
      stem: '#7A5420',
      tip: '#4A3112',
      puddle: '#FFE08A',
      trim: '#E8B84B',
      glow: '#FF3B6B',
      stickerBg: '#8E2438'
    },
    bruised_tropical: {
      outer: '#E2B42D',
      inner: '#F2E0A8',
      stem: '#4D5C2B',
      tip: '#2E1E12',
      puddle: '#7CC6A6',
      trim: '#C29344',
      glow: '#00E5FF',
      stickerBg: '#2E6F40'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ripe_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const splayNorm = (splayAngle - 0.55) / 0.45;
  const crownY = (0.255 - splayNorm * 0.075) * S;
  const rCrown = 0.066 * S;
  const petalReach = (0.295 + splayNorm * 0.095) * S;
  const petalMaxW = (0.092 - (peelCount - 3) * 0.008) * S;
  const petalThick = 0.022 * S;
  const stemH = 0.128 * S;
  const rStemBase = 0.038 * S;
  const rPuddle = petalReach * 1.06;
  const floorLiftY = hasSlipPuddle ? 0.012 * S : 0.006 * S;

  const L = strictLayout({
    S,
    splayNorm,
    crownY,
    rCrown,
    petalReach,
    petalMaxW,
    petalThick,
    stemH,
    rStemBase,
    rPuddle,
    floorLiftY,
    peelCount,
    hasSlipPuddle
  });

  const matOuter = makeMat('mat_peel_outer', 'primary_surface', {
    color: pal.outer,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.24,
    clearcoatRoughness: 0.28,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_peel_inner', 'organic_skin', {
    color: pal.inner,
    roughness: 0.78,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.35,
    aoMode: 'warm'
  });
  const matStem = makeMat('mat_stem_wood', 'wood_natural', {
    color: pal.stem,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    normalScale: 0.48,
    aoMode: 'warm'
  });
  const matTip = makeMat('mat_stem_tip', 'stone_mineral', {
    color: pal.tip,
    roughness: 0.88,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_sticker_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matPuddle = makeMat('mat_slip_puddle', 'glass_clear', {
    color: pal.puddle,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    clearcoat: 0.90,
    clearcoatRoughness: 0.08
  });
  const matGlow = makeMat('mat_hazard_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ripe_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_peel_outer) matByName.mat_peel_outer.color.set(p.outer);
    if (matByName.mat_peel_inner) matByName.mat_peel_inner.color.set(p.inner);
    if (matByName.mat_stem_wood) matByName.mat_stem_wood.color.set(p.stem);
    if (matByName.mat_stem_tip) matByName.mat_stem_tip.color.set(p.tip);
    if (matByName.mat_sticker_trim) matByName.mat_sticker_trim.color.set(p.trim);
    if (matByName.mat_slip_puddle) matByName.mat_slip_puddle.color.set(p.puddle);
    if (matByName.mat_hazard_glow) {
      matByName.mat_hazard_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hazard_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_hazard_glow, gHex, 1.35);
    }
  });

  // --- 1. Central Crown Hub, Inner Core & Curved Banana Stem ---
  const crownGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rCrown * 0.72, -0.020 * S],
    [L.rCrown * 1.02, 0.0],
    [L.rCrown * 0.90, 0.026 * S],
    [L.rStemBase * 1.05, 0.048 * S],
    [0, 0.052 * S]
  ], lodSeg(14, 10));
  const crownHub = markNamedPart(makeMesh('peel_crown_hub', crownGeo, matOuter));
  crownHub.position.set(0, L.crownY, 0);
  animGroup.add(crownHub);
  crownGeo.dispose();

  const coreStubGeo = makeSmoothBlob(L.rCrown * 0.74, {
    wSeg: lodSeg(10, 8),
    hSeg: lodSeg(8, 6),
    amp: 0.06,
    freq: 3.2,
    scaleX: 1.0,
    scaleY: 0.68,
    scaleZ: 1.0,
    seed: 19
  });
  const coreStub = markNamedPart(makeMesh('peel_inner_core', coreStubGeo, matInner));
  coreStub.position.set(0, L.crownY - 0.022 * S, 0);
  animGroup.add(coreStub);
  coreStubGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rStemBase * 1.16, -0.004 * S],
    [L.rStemBase * 1.08, 0.014 * S],
    [L.rStemBase * 0.92, 0.024 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  const stemCollar = markNamedPart(makeMesh('banana_stem_collar', collarGeo, matStem));
  stemCollar.position.set(0, L.crownY + 0.036 * S, 0);
  animGroup.add(stemCollar);
  collarGeo.dispose();

  const stemPts = [
    [0, L.crownY + 0.042 * S, 0],
    [0.010 * S, L.crownY + 0.042 * S + L.stemH * 0.34, -0.006 * S],
    [0.028 * S, L.crownY + 0.042 * S + L.stemH * 0.72, -0.018 * S],
    [0.048 * S, L.crownY + 0.042 * S + L.stemH, -0.028 * S]
  ];
  const stemGeo = makeTaperedTube(
    stemPts,
    [L.rStemBase * 0.96, L.rStemBase * 0.72, L.rStemBase * 0.68, L.rStemBase * 0.86],
    lodSeg(12, 8),
    lodSeg(7, 6),
    { profile: 'round', capEnds: true }
  );
  const stemMesh = markNamedPart(makeMesh('banana_stem', stemGeo, matStem));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const stemCapGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rStemBase * 0.88, -0.004 * S],
    [L.rStemBase * 0.82, 0.012 * S],
    [L.rStemBase * 0.56, 0.018 * S],
    [0, 0.020 * S]
  ], lodSeg(10, 8));
  const stemCap = markNamedPart(makeMesh('banana_stem_cap', stemCapGeo, matTip));
  stemCap.position.set(0.048 * S, L.crownY + 0.042 * S + L.stemH - 0.004 * S, -0.028 * S);
  stemCap.rotation.set(-0.24, 0, -0.42);
  animGroup.add(stemCap);
  stemCapGeo.dispose();

  // --- 2. Sculpted Lofted Peel Petals (Outer Yellow Skin + Inner Cream Pith + Dorsal Ridge + Bruised Tip) ---
  const outerProfile = [
    [0.0, 0.58],
    [0.52, 0.44],
    [0.92, 0.14],
    [1.0, -0.10],
    [0.62, -0.22],
    [0.0, -0.16],
    [-0.62, -0.22],
    [-1.0, -0.10],
    [-0.92, 0.14],
    [-0.52, 0.44]
  ];
  const innerProfile = [
    [0.0, 0.18],
    [0.64, 0.12],
    [0.96, -0.06],
    [0.55, -0.34],
    [0.0, -0.42],
    [-0.55, -0.34],
    [-0.96, -0.06],
    [-0.64, 0.12]
  ];

  const evalPetalPoint = (t, reach, curlLift) => {
    const z = 0.012 * S + reach * (0.96 * t + 0.04 * Math.sin(t * Math.PI));
    const archDrop = Math.pow(t, 1.38);
    const baseY = L.crownY * (1.0 - archDrop) + L.floorLiftY * archDrop;
    const midLift = Math.sin(t * Math.PI) * (0.048 - L.splayNorm * 0.020) * S;
    const tipCurl = t > 0.72 ? Math.pow((t - 0.72) / 0.28, 1.85) * curlLift : 0;
    return [0, Math.max(L.floorLiftY, baseY + midLift + tipCurl), z];
  };

  let heroStickerAnchor = null;
  let heroPetalHost = null;

  for (let i = 0; i < L.peelCount; i++) {
    const baseAng = (i / L.peelCount) * Math.PI * 2 + 0.38;
    const yawJitter = i === 0 ? 0 : (rand() - 0.5) * 0.14;
    const reachScale = i === 0 ? 1.02 : 0.94 + rand() * 0.12;
    const curlLift = (0.042 + rand() * 0.022) * S;
    const reach = L.petalReach * reachScale;

    const petalGrp = makeGroup(`peel_petal_${i + 1}_grp`);
    petalGrp.rotation.y = baseAng + yawJitter;
    animGroup.add(petalGrp);

    const outerPts = [];
    const innerPts = [];
    const ridgePts = [];
    const samples = 9;
    for (let k = 0; k <= samples; k++) {
      const t = k / samples;
      const p = evalPetalPoint(t, reach, curlLift);
      outerPts.push(p);
      if (k >= 1 && k <= samples - 1) {
        const inwardY = t > 0.72 ? 0.004 * S : -0.008 * S;
        const inwardZ = t > 0.72 ? -0.006 * S : 0.0;
        innerPts.push([0, Math.max(L.floorLiftY * 0.85, p[1] + inwardY), p[2] + inwardZ]);
      }
      if (k >= 1 && k <= samples - 1) {
        ridgePts.push([0, p[1] + L.petalThick * 0.42, p[2]]);
      }
    }

    const outerStations = [
      { t: 0.0, profile: outerProfile, scaleX: L.rCrown * 0.68, scaleY: L.petalThick * 0.92 },
      { t: 0.22, profile: outerProfile, scaleX: L.petalMaxW * 0.92, scaleY: L.petalThick * 1.04 },
      { t: 0.50, profile: outerProfile, scaleX: L.petalMaxW * 1.06, scaleY: L.petalThick * 1.0 },
      { t: 0.78, profile: outerProfile, scaleX: L.petalMaxW * 0.76, scaleY: L.petalThick * 0.84 },
      { t: 1.0, profile: outerProfile, scaleX: 0.015 * S, scaleY: L.petalThick * 0.52 }
    ];
    const outerGeo = makeLoftSurface(outerPts, outerStations, {
      tubularSeg: lodSeg(14, 10),
      radialSeg: 10,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    });
    const outerMesh = markNamedPart(makeMesh(`peel_petal_outer_${i + 1}`, outerGeo, matOuter));
    petalGrp.add(outerMesh);
    outerGeo.dispose();

    const innerStations = [
      { t: 0.0, profile: innerProfile, scaleX: L.rCrown * 0.50, scaleY: L.petalThick * 0.62 },
      { t: 0.35, profile: innerProfile, scaleX: L.petalMaxW * 0.78, scaleY: L.petalThick * 0.70 },
      { t: 0.72, profile: innerProfile, scaleX: L.petalMaxW * 0.66, scaleY: L.petalThick * 0.60 },
      { t: 1.0, profile: innerProfile, scaleX: 0.016 * S, scaleY: L.petalThick * 0.42 }
    ];
    const innerGeo = makeLoftSurface(innerPts, innerStations, {
      tubularSeg: lodSeg(12, 8),
      radialSeg: 8,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    });
    const innerMesh = makeMesh(`peel_petal_inner_${i + 1}`, innerGeo, matInner);
    petalGrp.add(innerMesh);
    innerGeo.dispose();

    const ridgeGeo = makeTaperedTube(
      ridgePts,
      [0.008 * S, 0.012 * S, 0.011 * S, 0.006 * S],
      lodSeg(10, 6),
      6,
      { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true }
    );
    const ridgeMesh = makeMesh(`peel_ridge_${i + 1}`, ridgeGeo, matOuter);
    petalGrp.add(ridgeMesh);
    ridgeGeo.dispose();

    const tipPt = evalPetalPoint(0.97, reach, curlLift);
    const tipGeo = makeSmoothBlob(0.019 * S, {
      wSeg: lodSeg(8, 6),
      hSeg: lodSeg(6, 5),
      amp: 0.10,
      freq: 3.4,
      scaleX: 0.92,
      scaleY: 0.72,
      scaleZ: 1.25,
      seed: 31 + i * 7
    });
    const tipMesh = makeMesh(`peel_tip_${i + 1}`, tipGeo, matTip);
    tipMesh.position.set(0, tipPt[1], tipPt[2]);
    petalGrp.add(tipMesh);
    tipGeo.dispose();

    if (i === 0) {
      const pA = evalPetalPoint(0.32, reach, curlLift);
      const pB = evalPetalPoint(0.46, reach, curlLift);
      const pMid = evalPetalPoint(0.39, reach, curlLift);
      const slopeAng = Math.atan2(pA[1] - pB[1], pB[2] - pA[2]);
      heroStickerAnchor = { pos: pMid, pitch: slopeAng };
      heroPetalHost = petalGrp;
    }
  }

  // --- 3. Iconic Oval Produce / Slip-Hazard Sticker Badge + Localized Emissive Emblem ---
  if (heroStickerAnchor && heroPetalHost) {
    const stickerGrp = makeGroup('peel_sticker_grp');
    stickerGrp.position.set(0, heroStickerAnchor.pos[1] + L.petalThick * 0.56, heroStickerAnchor.pos[2]);
    stickerGrp.rotation.x = heroStickerAnchor.pitch - Math.PI * 0.5;
    heroPetalHost.add(stickerGrp);

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.012 * S, 0.005 * S, 1, 2.4));
    const badgeMesh = markNamedPart(makeMesh('peel_sticker_badge', badgeGeo, matTrim));
    stickerGrp.add(badgeMesh);
    badgeGeo.dispose();

    const matStickerDecal = makeCanvasDecal('mat_peel_sticker_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = pal.stickerBg;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFD84D';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6D6';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SLIP!', w * 0.5, h * 0.52, w * 0.66);
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.28,
      metalness: 0.12
    });
    mountSurfaceDecal('peel_sticker_decal', badgeMesh, matStickerDecal, [0.050 * S, 0.050 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: stickerGrp
    });

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const gemMesh = markNamedPart(makeMesh('peel_hazard_gem', gemGeo, matGlow, false));
    gemMesh.position.set(0, L.crownY + 0.018 * S, L.rCrown * 0.92);
    animGroup.add(gemMesh);
    gemGeo.dispose();
  }

  // --- 4. Optional Glossy Slip Puddle, Localized Hazard Sheen Ring & Splash Droplets ---
  if (L.hasSlipPuddle) {
    const puddleGeo = makeSmoothBlob(L.rPuddle * 0.96, {
      wSeg: lodSeg(16, 12),
      hSeg: lodSeg(8, 6),
      amp: 0.09,
      freq: 2.6,
      scaleX: 1.06,
      scaleY: 0.032,
      scaleZ: 0.96,
      seed: 42
    });
    const puddleMesh = markNamedPart(makeMesh('slip_puddle_main', puddleGeo, matPuddle, false));
    puddleMesh.position.set(0.012 * S, 0.008 * S, 0.008 * S);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const ringPts = [];
    const ringCount = 16;
    for (let r = 0; r < ringCount; r++) {
      const a = (r / ringCount) * Math.PI * 2;
      const rr = L.rPuddle * (0.72 + 0.04 * Math.sin(a * 3));
      ringPts.push([Math.cos(a) * rr, 0.009 * S, Math.sin(a) * rr]);
    }
    const rimGeo = makeTaperedTube(ringPts, 0.0065 * S, lodSeg(20, 14), 6, {
      closed: true,
      profile: 'round'
    });
    const rimMesh = markNamedPart(makeMesh('slip_puddle_rim', rimGeo, matGlow, false));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const lobeDefs = [
      { id: 1, x: L.rPuddle * 0.72, z: L.rPuddle * 0.42, rad: L.rPuddle * 0.28, seed: 53 },
      { id: 2, x: -L.rPuddle * 0.66, z: -L.rPuddle * 0.48, rad: L.rPuddle * 0.24, seed: 67 }
    ];
    for (const lb of lobeDefs) {
      const lobeGeo = makeSmoothBlob(lb.rad, {
        wSeg: lodSeg(10, 8),
        hSeg: lodSeg(6, 5),
        amp: 0.08,
        freq: 2.8,
        scaleX: 1.15,
        scaleY: 0.06,
        scaleZ: 0.88,
        seed: lb.seed
      });
      const lobeMesh = makeMesh(`slip_puddle_lobe_${lb.id}`, lobeGeo, matPuddle, false);
      lobeMesh.position.set(lb.x, 0.007 * S, lb.z);
      animGroup.add(lobeMesh);
      lobeGeo.dispose();
    }

    const dropDefs = [
      [1, L.rPuddle * 0.84, L.rPuddle * 0.14, 0.022 * S],
      [2, -L.rPuddle * 0.78, L.rPuddle * 0.36, 0.018 * S],
      [3, L.rPuddle * 0.26, -L.rPuddle * 0.82, 0.020 * S],
      [4, -L.rPuddle * 0.34, -L.rPuddle * 0.74, 0.016 * S]
    ];
    for (const [dIdx, dx, dz, dr] of dropDefs) {
      const dropGeo = makeSmoothBlob(dr, {
        wSeg: 8,
        hSeg: 6,
        amp: 0.05,
        freq: 2.5,
        scaleX: 1.05,
        scaleY: 0.52,
        scaleZ: 1.05,
        seed: 80 + dIdx * 5
      });
      const dropMesh = makeMesh(`slip_drop_${dIdx}`, dropGeo, matPuddle, false);
      dropMesh.position.set(dx, dr * 0.42, dz);
      animGroup.add(dropMesh);
      dropGeo.dispose();
    }
  }

  // --- 5. Sockets & Analytical Physics Collider ---
  addSocket('top_stack', animGroup, [0.048 * S, L.crownY + 0.042 * S + L.stemH + 0.018 * S, -0.028 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('tile_center', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_banana_peel_hazard',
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