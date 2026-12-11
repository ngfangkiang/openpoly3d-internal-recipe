// Asset: melted_wax_candle_cluster | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Multi-pillar melted wax candle cluster with concave craters, sculpted drips, and optional footed brass saucer.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'melted_wax_candle_cluster',
  name: 'Melted Wax Candle Cluster',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'customizable_colorway'],
  sceneTags: ['candle', 'wax', 'cluster', 'lamp', 'lighting', 'gothic', 'dungeon', 'tavern', 'ritual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Above the hero candle wick for dynamic fire particle emitters or point light anchors',
    slot_1: 'Front rim resting spot on the saucer or altar stone for a small charm, ring, or key'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beeswax_brass',
      options: ['beeswax_brass', 'crimson_ritual', 'ghostly_tallow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.32,
      max: 0.72,
      step: 0.04
    },
    candleCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasBrassSaucer: {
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
      label: 'Beeswax Brass Cluster',
      values: { colorway: 'beeswax_brass', accentColor: '', candleHeight: 0.48, candleCount: 5, hasBrassSaucer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Stone Trio',
      values: { colorway: 'beeswax_brass', accentColor: '', candleHeight: 0.32, candleCount: 3, hasBrassSaucer: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Altar',
      values: { colorway: 'crimson_ritual', accentColor: '', candleHeight: 0.72, candleCount: 7, hasBrassSaucer: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Spectral Night Vigil',
      values: { colorway: 'ghostly_tallow', accentColor: '#00E5FF', candleHeight: 0.52, candleCount: 5, hasBrassSaucer: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ritual Stone Quartet',
      values: { colorway: 'crimson_ritual', accentColor: '#FF9E2C', candleHeight: 0.60, candleCount: 4, hasBrassSaucer: false, nightMode: true, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wrought_iron_candelabra',
    'brass_candle_snuffer',
    'wall_mounted_sconce_torch',
    'alchemist_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beeswax_brass', 'crimson_ritual', 'ghostly_tallow'], 'beeswax_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.32, 0.72, 0.48);
  const candleCount = clampInt(options.candleCount, 3, 7, 5);
  const hasBrassSaucer = options.hasBrassSaucer !== undefined ? Boolean(options.hasBrassSaucer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, candleCount, hasBrassSaucer, nightMode, scale: scaleVal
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
    beeswax_brass: {
      wax: '#F2E0BC',
      waxPool: '#E6CA96',
      metal: '#C9963E',
      iron: '#3A404A',
      stone: '#777E88',
      flameCore: '#FFF1B5',
      flameOuter: '#FF9E2C',
      seal: '#A83232'
    },
    crimson_ritual: {
      wax: '#9A2B36',
      waxPool: '#741C26',
      metal: '#C49A45',
      iron: '#333842',
      stone: '#5B5E66',
      flameCore: '#FFE0A3',
      flameOuter: '#FF6A2B',
      seal: '#D4A24C'
    },
    ghostly_tallow: {
      wax: '#DCE4E0',
      waxPool: '#B8C7C2',
      metal: '#567870',
      iron: '#454E58',
      stone: '#66717A',
      flameCore: '#DBFDFF',
      flameOuter: '#00E5FF',
      seal: '#3B6E8C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.beeswax_brass;
  const flameOuterHex = resolveHex(accentColor, pal.flameOuter);
  const flameCoreHex = accentColor ? '#FFFFFF' : pal.flameCore;

  const S = scaleVal;
  const rSaucer = 0.255 * S;
  const footH = hasBrassSaucer ? 0.028 * S : 0.0;
  const baseThick = hasBrassSaucer ? 0.036 * S : 0.044 * S;
  const dishFloorY = footH + (hasBrassSaucer ? 0.018 * S : baseThick);
  const poolH = 0.028 * S;
  const waxTopY = dishFloorY + poolH;
  const heroH = candleHeight * S;
  const rHero = 0.064 * S;

  const L = strictLayout({
    S,
    rSaucer,
    footH,
    baseThick,
    dishFloorY,
    poolH,
    waxTopY,
    heroH,
    rHero,
    candleCount,
    hasBrassSaucer: hasBrassSaucer ? 1 : 0
  });

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.02,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset || 'subtle',
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.03,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 0.14,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 0.14 : 0.03,
    nightUseAccent: true
  });
  const matWaxPool = makeMat('mat_wax_pool', 'secondary_trim', {
    color: pal.waxPool,
    roughness: 0.28,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_saucer_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWick = makeMat('mat_charred_wick', 'cloth_accent', {
    color: '#232022',
    roughness: 0.90,
    metalness: 0.0
  });
  const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.seal,
    roughness: 0.40,
    metalness: 0.08
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: flameCoreHex,
    roughness: 0.12,
    metalness: 0.0,
    emissive: flameCoreHex,
    emissiveIntensity: nightMode ? 2.1 : 0.55,
    dayEmissive: flameCoreHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameCoreHex,
    nightEmissiveIntensity: 2.1,
    nightUseAccent: false
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameOuterHex,
    roughness: 0.14,
    metalness: 0.0,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameOuterHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: flameOuterHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameOuterHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beeswax_brass;
    const fOuter = rHex(applied.accentColor, p.flameOuter);
    const fCore = applied.accentColor && String(applied.accentColor).trim() ? '#FFFFFF' : p.flameCore;
    if (matByName.mat_candle_wax) {
      matByName.mat_candle_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_candle_wax, fOuter, 0.03);
      setNightEmissive(matByName.mat_candle_wax, fOuter, 0.14);
    }
    if (matByName.mat_wax_pool) matByName.mat_wax_pool.color.set(p.waxPool);
    if (matByName.mat_saucer_metal) matByName.mat_saucer_metal.color.set(p.metal);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(fCore);
      setDayEmissive(matByName.mat_flame_core, fCore, 0.55);
      setNightEmissive(matByName.mat_flame_core, fCore, 2.1);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fOuter);
      setDayEmissive(matByName.mat_flame_halo, fOuter, 0.42);
      setNightEmissive(matByName.mat_flame_halo, fOuter, 1.65);
    }
  });

  // --- 1. Base: Ornate Footed Brass Saucer OR Faceted Stone Altar Slab ---
  let decalHostMesh = null;
  if (hasBrassSaucer) {
    const saucerPts = [
      [0, L.footH],
      [L.rSaucer * 0.68, L.footH],
      [L.rSaucer * 0.78, L.footH + 0.008 * S],
      [L.rSaucer * 0.94, L.footH + 0.024 * S],
      [L.rSaucer * 1.02, L.footH + 0.044 * S],
      [L.rSaucer * 0.99, L.footH + 0.052 * S],
      [L.rSaucer * 0.90, L.footH + 0.046 * S],
      [L.rSaucer * 0.80, L.dishFloorY + 0.004 * S],
      [L.rSaucer * 0.66, L.dishFloorY],
      [0, L.dishFloorY]
    ];
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile(saucerPts, lodSeg(26, 16), null, 38));
    const saucerMesh = markNamedPart(makeMesh('candle_saucer_dish', saucerGeo, matMetal));
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const footGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 11
    });
    const rFootRing = L.rSaucer * 0.62;
    for (let fi = 0; fi < 3; fi++) {
      const ang = (fi * Math.PI * 2) / 3 + Math.PI / 6;
      const foot = makeMesh(`saucer_foot_${fi + 1}`, footGeo, matIron);
      foot.position.set(Math.cos(ang) * rFootRing, L.footH * 0.56, Math.sin(ang) * rFootRing);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const rimBandGeo = new THREE.TorusGeometry(L.rSaucer * 0.985, 0.0085 * S, 8, lodSeg(28, 16));
    const rimBand = markNamedPart(makeMesh('saucer_rim_band', rimBandGeo, matIron));
    rimBand.rotation.x = Math.PI / 2;
    rimBand.position.set(0, L.footH + 0.046 * S, 0);
    animGroup.add(rimBand);
    rimBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri * Math.PI * 2) / 6 + Math.PI / 6;
      const rivet = makeMesh(`saucer_rim_rivet_${ri + 1}`, rivetGeo, matMetal);
      rivet.position.set(
        Math.cos(ang) * (L.rSaucer * 0.985),
        L.footH + 0.052 * S,
        Math.sin(ang) * (L.rSaucer * 0.985)
      );
      animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Sculpted rear-side carry ring handle (macro asymmetry + back_34 focal interest)
    const handleAng = -Math.PI * 0.72;
    const hCos = Math.cos(handleAng);
    const hSin = Math.sin(handleAng);
    const rHStart = L.rSaucer * 0.92;
    const hPts = [
      [hCos * rHStart, L.footH + 0.042 * S, hSin * rHStart],
      [hCos * (rHStart + 0.055 * S), L.footH + 0.052 * S, hSin * (rHStart + 0.055 * S)],
      [hCos * (rHStart + 0.092 * S), L.footH + 0.095 * S, hSin * (rHStart + 0.092 * S)],
      [hCos * (rHStart + 0.072 * S), L.footH + 0.132 * S, hSin * (rHStart + 0.072 * S)],
      [hCos * (rHStart + 0.022 * S), L.footH + 0.118 * S, hSin * (rHStart + 0.022 * S)],
      [hCos * (rHStart - 0.005 * S), L.footH + 0.058 * S, hSin * (rHStart - 0.005 * S)]
    ];
    const handleGeo = makeTaperedTube(hPts, [0.011 * S, 0.010 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.011 * S], lodSeg(14, 10), 8, {
      profile: 'd_trim', aspect: 1.25
    });
    const handleMesh = markNamedPart(makeMesh('saucer_carry_handle', handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const thumbRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.018 * S, 0.024 * S], [0.018 * S, 0.024 * S], [0.012 * S, -0.022 * S], [-0.012 * S, -0.022 * S]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const thumbRest = makeMesh('saucer_thumb_rest', thumbRestGeo, matIron);
    thumbRest.position.set(hCos * (rHStart + 0.064 * S), L.footH + 0.132 * S, hSin * (rHStart + 0.064 * S));
    thumbRest.rotation.set(-0.35, -handleAng + Math.PI * 0.5, 0);
    animGroup.add(thumbRest);
    thumbRestGeo.dispose();

    // Front brass wax-seal medallion disc on saucer lip for crisp unobstructed decal
    const sealPts = [
      [0, 0],
      [0.036 * S, 0],
      [0.039 * S, 0.005 * S],
      [0.035 * S, 0.012 * S],
      [0, 0.012 * S]
    ];
    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile(sealPts, 16));
    const sealMesh = markNamedPart(makeMesh('saucer_front_seal', sealGeo, matSeal));
    sealMesh.position.set(0.055 * S, L.footH + 0.044 * S, L.rSaucer * 0.87);
    animGroup.add(sealMesh);
    sealGeo.dispose();
    decalHostMesh = sealMesh;
  } else {
    // Octagonal carved stone altar coaster when saucer is disabled
    const octPts = [];
    const rOct = L.rSaucer * 0.96;
    for (let oi = 0; oi < 8; oi++) {
      const a = (oi * Math.PI * 2) / 8 + Math.PI / 8;
      octPts.push([Math.cos(a) * rOct, Math.sin(a) * rOct]);
    }
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(octPts, L.baseThick, 0.010 * S, {
      axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1
    })));
    const stoneMesh = markNamedPart(makeMesh('altar_stone_base', stoneGeo, matStone));
    stoneMesh.position.set(0, L.baseThick * 0.5, 0);
    animGroup.add(stoneMesh);
    stoneGeo.dispose();

    const sealPts = [
      [0, 0],
      [0.036 * S, 0],
      [0.038 * S, 0.006 * S],
      [0.034 * S, 0.011 * S],
      [0, 0.011 * S]
    ];
    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile(sealPts, 16));
    const sealMesh = markNamedPart(makeMesh('stone_wax_seal', sealGeo, matSeal));
    sealMesh.position.set(0.065 * S, L.baseThick - 0.002 * S, L.rSaucer * 0.72);
    animGroup.add(sealMesh);
    sealGeo.dispose();
    decalHostMesh = sealMesh;
  }

  // Circular emblem decal on the front wax seal medallion
  const matSealDecal = makeCanvasDecal('mat_seal_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#5E1A1A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6C26E';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE49E';
    ctx2d.beginPath();
    for (let si = 0; si < 8; si++) {
      const a = (si * Math.PI) / 4;
      const r = si % 2 === 0 ? w * 0.25 : w * 0.11;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.5 + Math.sin(a) * r;
      if (si === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  if (decalHostMesh) {
    mountSurfaceDecal('wax_seal_emblem', decalHostMesh, matSealDecal, [0.060 * S, 0.060 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- 2. Organic Melted Wax Pool & Spillover Lobes ---
  const puddleGeo = makeSmoothBlob(L.rSaucer * 0.68, {
    wSeg: lodSeg(18, 12),
    hSeg: lodSeg(10, 8),
    amp: 0.10,
    freq: 3.4,
    scaleX: 1.06,
    scaleY: 0.22,
    scaleZ: 1.02,
    seed: 23
  });
  const puddleMesh = markNamedPart(makeMesh('wax_puddle_main', puddleGeo, matWaxPool));
  puddleMesh.position.set(0, L.dishFloorY + L.poolH * 0.42, 0);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  const spillSpecs = [
    { ang: 0.45, dist: 0.72, r: 0.056, sy: 0.34, seed: 31 },
    { ang: 2.35, dist: 0.68, r: 0.048, sy: 0.30, seed: 37 },
    { ang: -1.15, dist: 0.74, r: 0.052, sy: 0.32, seed: 41 }
  ];
  for (let spi = 0; spi < spillSpecs.length; spi++) {
    const sp = spillSpecs[spi];
    const spGeo = makeSmoothBlob(sp.r * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: sp.sy, scaleZ: 0.92, seed: sp.seed
    });
    const spMesh = makeMesh(`wax_spill_lobe_${spi + 1}`, spGeo, matWaxPool);
    spMesh.position.set(
      Math.cos(sp.ang) * L.rSaucer * sp.dist,
      L.dishFloorY + L.poolH * 0.48,
      Math.sin(sp.ang) * L.rSaucer * sp.dist
    );
    spMesh.rotation.y = -sp.ang;
    animGroup.add(spMesh);
    spGeo.dispose();
  }

  // --- 3. Sum-of-Radii Spaced Candle Pillars, Melted Craters, Drips, Wicks & Flames ---
  // Deterministic non-overlapping cluster coordinates (in base meters, scaled by S)
  const CANDLE_SLOTS = [
    { x: -0.012, z: -0.022, r: 0.064, hRatio: 1.00, tiltX: 0.015, tiltZ: -0.012, drips: 3 },
    { x: 0.106,  z: 0.036,  r: 0.052, hRatio: 0.76, tiltX: 0.032, tiltZ: -0.028, drips: 3 },
    { x: -0.108, z: 0.064,  r: 0.048, hRatio: 0.58, tiltX: 0.026, tiltZ: 0.034,  drips: 2 },
    { x: 0.018,  z: 0.112,  r: 0.044, hRatio: 0.44, tiltX: 0.040, tiltZ: 0.014,  drips: 2 },
    { x: -0.096, z: -0.106, r: 0.046, hRatio: 0.66, tiltX: -0.032, tiltZ: 0.026, drips: 2 },
    { x: 0.114,  z: -0.088, r: 0.042, hRatio: 0.52, tiltX: -0.024, tiltZ: -0.036, drips: 2 },
    { x: -0.016, z: -0.144, r: 0.038, hRatio: 0.36, tiltX: -0.038, tiltZ: 0.010, drips: 2 }
  ];

  // Shared teardrop flame geometries (normalized to height 1.0, scaled per candle)
  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.008 * S],
    [0.014 * S, 0.022 * S],
    [0.010 * S, 0.042 * S],
    [0.004 * S, 0.058 * S],
    [0, 0.068 * S]
  ], lodSeg(12, 8));

  const flameHaloGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.018 * S, 0.010 * S],
    [0.022 * S, 0.028 * S],
    [0.015 * S, 0.054 * S],
    [0.006 * S, 0.076 * S],
    [0, 0.090 * S]
  ], lodSeg(12, 8));

  let heroFlameWorldY = L.waxTopY + L.heroH + 0.07 * S;
  let heroFlameWorldX = 0;
  let heroFlameWorldZ = 0;

  for (let ci = 0; ci < candleCount; ci++) {
    const slot = CANDLE_SLOTS[ci];
    const rC = slot.r * S;
    const hC = Math.max(0.14 * S, L.heroH * slot.hRatio);
    const craterD = Math.min(0.034 * S, hC * 0.14);
    const cx = slot.x * S;
    const cz = slot.z * S;
    const baseY = L.dishFloorY + 0.008 * S;

    const candleHolder = new THREE.Group();
    candleHolder.name = `candle_unit_${ci + 1}`;
    candleHolder.position.set(cx, baseY, cz);
    candleHolder.rotation.set(
      slot.tiltX + (rand() - 0.5) * 0.015,
      rand() * Math.PI * 2,
      slot.tiltZ + (rand() - 0.5) * 0.015
    );
    animGroup.add(candleHolder);

    // Watertight candle body with flared melted skirt and concave crater top
    const pillarPts = [
      [0, 0],
      [rC * 1.18, 0],
      [rC * 1.12, hC * 0.07],
      [rC * 1.02, hC * 0.18],
      [rC * 0.98, hC * 0.48],
      [rC * 1.01, hC * 0.78],
      [rC * 1.04, hC * 0.94],
      [rC * 0.96, hC],
      [rC * 0.78, hC - craterD * 0.25],
      [rC * 0.44, hC - craterD * 0.85],
      [0, hC - craterD]
    ];
    const pillarGeo = makeLatheProfile(pillarPts, lodSeg(18, 12), null, 45);
    const pillarMesh = markNamedPart(makeMesh(`candle_pillar_${ci + 1}`, pillarGeo, matWax));
    candleHolder.add(pillarMesh);
    pillarGeo.dispose();

    // Sculpted melted wax drips running down from crater rim
    for (let di = 0; di < slot.drips; di++) {
      const dAng = (di * Math.PI * 2) / slot.drips + ci * 1.15 + (rand() - 0.5) * 0.4;
      const dLen = hC * (0.28 + 0.34 * ((di + ci) % 3) * 0.45);
      const dCos = Math.cos(dAng);
      const dSin = Math.sin(dAng);
      const rSurf = rC * 0.99;
      const yTop = hC - 0.004 * S;
      const dPts = [
        [dCos * (rSurf * 0.86), yTop + 0.002 * S, dSin * (rSurf * 0.86)],
        [dCos * (rSurf * 1.03), yTop - dLen * 0.12, dSin * (rSurf * 1.03)],
        [dCos * (rSurf * 1.04), yTop - dLen * 0.52, dSin * (rSurf * 1.04)],
        [dCos * (rSurf * 1.05), yTop - dLen * 0.86, dSin * (rSurf * 1.05)],
        [dCos * (rSurf * 1.02), yTop - dLen, dSin * (rSurf * 1.02)]
      ];
      const rDrip = Math.max(0.0065 * S, rC * 0.15);
      const dripGeo = makeTaperedTube(
        dPts,
        [rDrip * 0.75, rDrip * 0.95, rDrip * 0.72, rDrip * 1.28, rDrip * 0.65],
        lodSeg(8, 6),
        6
      );
      const dripMesh = makeMesh(`candle_${ci + 1}_drip_${di + 1}`, dripGeo, matWaxPool);
      candleHolder.add(dripMesh);
      dripGeo.dispose();
    }

    // Braided brass/twine band around the tallest hero candle for tertiary detail
    if (ci === 0) {
      const bandGeo = new THREE.TorusGeometry(rC * 1.005, 0.006 * S, 6, lodSeg(18, 12));
      const bandMesh = markNamedPart(makeMesh('hero_candle_tie_band', bandGeo, matMetal));
      bandMesh.rotation.x = Math.PI / 2;
      bandMesh.position.set(0, hC * 0.30, 0);
      candleHolder.add(bandMesh);
      bandGeo.dispose();
    }

    // Charred curved wick rising from concave crater
    const wickBaseY = hC - craterD - 0.004 * S;
    const wickH = 0.030 * S;
    const wickPts = [
      [0, wickBaseY, 0],
      [0.002 * S, wickBaseY + wickH * 0.45, 0.001 * S],
      [0.005 * S, wickBaseY + wickH, -0.002 * S]
    ];
    const wickGeo = makeTaperedTube(wickPts, [0.0038 * S, 0.0032 * S, 0.0024 * S], 6, 5);
    const wickMesh = makeMesh(`candle_wick_${ci + 1}`, wickGeo, matWick, false);
    candleHolder.add(wickMesh);
    wickGeo.dispose();

    // Multi-layer teardrop flame anchored directly on wick tip
    const flameY = wickBaseY + wickH - 0.004 * S;
    const flameScale = 0.78 + 0.34 * slot.hRatio;

    const flameCore = makeMesh(`candle_flame_core_${ci + 1}`, flameCoreGeo, matFlameCore, false);
    flameCore.position.set(0.004 * S, flameY, -0.001 * S);
    flameCore.scale.setScalar(flameScale);
    candleHolder.add(flameCore);

    const flameHalo = makeMesh(`candle_flame_halo_${ci + 1}`, flameHaloGeo, matFlameHalo, false);
    flameHalo.position.set(0.004 * S, flameY - 0.002 * S, -0.001 * S);
    flameHalo.scale.setScalar(flameScale);
    candleHolder.add(flameHalo);

    if (ci === 0) {
      heroFlameWorldX = cx;
      heroFlameWorldY = baseY + flameY + 0.052 * S * flameScale;
      heroFlameWorldZ = cz;
    }
  }
  flameCoreGeo.dispose();
  flameHaloGeo.dispose();

  // --- 4. Scattered Wax Droplet Beads on Rim / Stone for Top-Down & Back-3/4 Polish ---
  const beadGeo = makeSmoothBlob(0.014 * S, {
    wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.48, scaleZ: 1.1, seed: 53
  });
  const beadCoords = [
    [-0.175, 0.125],
    [0.165, -0.135],
    [-0.035, 0.195]
  ];
  for (let bi = 0; bi < beadCoords.length; bi++) {
    const [bx, bz] = beadCoords[bi];
    const bead = makeMesh(`wax_droplet_bead_${bi + 1}`, beadGeo, matWaxPool);
    bead.position.set(bx * S, L.dishFloorY + 0.005 * S, bz * S);
    animGroup.add(bead);
  }
  beadGeo.dispose();

  // --- 5. Sockets & Colliders ---
  addSocket('flame_fx', animGroup, [heroFlameWorldX, heroFlameWorldY, heroFlameWorldZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.075 * S, L.dishFloorY + 0.012 * S, L.rSaucer * 0.80], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_candle_cluster',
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