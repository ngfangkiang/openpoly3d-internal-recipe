// Asset: tallow_candle_cluster | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized clustered tallow candles with melted craters, wax drips, forged dish, brass snuffer, and day/night flame glow.

export const meta = {
  id: 'tallow_candle_cluster',
  name: 'Tallow Candle Cluster',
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
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['candle', 'tallow', 'lamp', 'lighting', 'dungeon', 'tavern', 'medieval', 'prop', 'warm_glow'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary hero candle flame anchor for dynamic fire, smoke, or ember VFX',
    top_stack: 'Upper cluster center anchor for ambient status or aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beeswax_iron',
      options: ['beeswax_iron', 'ivory_brass', 'crimson_ritual']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasDripDish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clusterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.28,
      max: 0.58,
      step: 0.03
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
      label: 'Beeswax Iron Cluster',
      values: { colorway: 'beeswax_iron', accentColor: '', candleCount: 5, hasDripDish: true, clusterHeight: 0.42, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Table Trio',
      values: { colorway: 'ivory_brass', accentColor: '', candleCount: 3, hasDripDish: true, clusterHeight: 0.28, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Banquet Cluster',
      values: { colorway: 'ivory_brass', accentColor: '', candleCount: 7, hasDripDish: true, clusterHeight: 0.56, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Vigil Glow',
      values: { colorway: 'crimson_ritual', accentColor: '#FF9E2C', candleCount: 5, hasDripDish: true, clusterHeight: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Altar Stone Ritual Cluster',
      values: { colorway: 'crimson_ritual', accentColor: '#00E5FF', candleCount: 6, hasDripDish: false, clusterHeight: 0.48, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wrought_iron_candelabra',
    'wall_mounted_torch',
    'brass_oil_lantern',
    'stone_altar_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beeswax_iron', 'ivory_brass', 'crimson_ritual'], 'beeswax_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleCount = clampInt(options.candleCount, 3, 7, 5);
  const hasDripDish = options.hasDripDish !== undefined ? Boolean(options.hasDripDish) : true;
  const clusterHeight = clamp(options.clusterHeight, 0.28, 0.58, 0.42);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleCount, hasDripDish, clusterHeight, nightMode, scale: scaleVal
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
    beeswax_iron: {
      wax: '#EED6A4',
      drip: '#F7E5BE',
      metal: '#3A414A',
      brass: '#D4A24C',
      stone: '#6D7480',
      leather: '#5A3A22',
      flameCore: '#FFF5D6',
      flameHalo: '#FF9E2C',
      crownGlow: '#F5C469'
    },
    ivory_brass: {
      wax: '#F4EDE0',
      drip: '#FFFBF2',
      metal: '#B98C42',
      brass: '#E2B85C',
      stone: '#8A8478',
      leather: '#6E4726',
      flameCore: '#FFF8E1',
      flameHalo: '#FFB13B',
      crownGlow: '#F7D288'
    },
    crimson_ritual: {
      wax: '#9A2E3A',
      drip: '#B93E4A',
      metal: '#2F2C36',
      brass: '#C49448',
      stone: '#525661',
      leather: '#452820',
      flameCore: '#FFF2CC',
      flameHalo: '#FF6B2B',
      crownGlow: '#E87354'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.beeswax_iron;
  const flameAccentHex = resolveHex(accentColor, pal.flameHalo);

  const S = scaleVal;
  const footH = (hasDripDish ? 0.022 : 0.0) * S;
  const dishH = (hasDripDish ? 0.056 : 0.044) * S;
  const rDish = (hasDripDish ? 0.215 : 0.195) * S;
  const baseFloorY = footH + (hasDripDish ? 0.020 : 0.040) * S;
  const heroH = clusterHeight * S;
  const rHero = 0.048 * S;
  const rPool = rDish * 0.78;
  const poolH = 0.022 * S;

  const L = strictLayout({
    S,
    footH,
    dishH,
    rDish,
    baseFloorY,
    heroH,
    rHero,
    rPool,
    poolH,
    candleCount,
    hasDripDish
  });

  const matWax = makeMat('mat_tallow_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.54,
    metalness: 0.02,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matDrip = makeMat('mat_wax_drip', 'secondary_trim', {
    color: pal.drip,
    roughness: 0.36,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matDish = makeMat('mat_dish_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.45
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.55
  });
  const matLeather = makeMat('mat_handle_wrap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.5
  });
  const matWick = makeMat('mat_wick_char', 'stone_mineral', {
    color: '#262220',
    roughness: 0.90,
    metalness: 0.02
  });
  const matCrownGlow = makeMat('mat_wax_crown_glow', 'emissive_core', {
    color: pal.crownGlow,
    roughness: 0.40,
    metalness: 0.02,
    emissive: flameAccentHex,
    emissiveIntensity: nightMode ? 0.62 : 0.10,
    dayEmissive: flameAccentHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: flameAccentHex,
    nightEmissiveIntensity: 0.62,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore,
    roughness: 0.12,
    metalness: 0.0,
    emissive: pal.flameCore,
    emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: pal.flameCore,
    dayEmissiveIntensity: 0.55,
    nightEmissive: pal.flameCore,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: false
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameAccentHex,
    roughness: 0.16,
    metalness: 0.0,
    transparent: true,
    opacity: 0.70,
    depthWrite: false,
    transparentLayer: 'outer',
    emissive: flameAccentHex,
    emissiveIntensity: nightMode ? 1.50 : 0.45,
    dayEmissive: flameAccentHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameAccentHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameCore, { pulseHz: 3.4, pulseAmpRange: [0.88, 1.14] });
  registerMaterialEffect(matFlameHalo, { pulseHz: 4.2, pulseAmpRange: [0.84, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beeswax_iron;
    const fHex = rHex(applied.accentColor, p.flameHalo);
    if (matByName.mat_tallow_wax) matByName.mat_tallow_wax.color.set(p.wax);
    if (matByName.mat_wax_drip) matByName.mat_wax_drip.color.set(p.drip);
    if (matByName.mat_dish_metal) matByName.mat_dish_metal.color.set(p.metal);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_handle_wrap) matByName.mat_handle_wrap.color.set(p.leather);
    if (matByName.mat_wax_crown_glow) {
      matByName.mat_wax_crown_glow.color.set(p.crownGlow);
      setDayEmissive(matByName.mat_wax_crown_glow, fHex, 0.10);
      setNightEmissive(matByName.mat_wax_crown_glow, fHex, 0.62);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.55);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.45);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.50);
    }
  });

  let hostBaseMesh = null;

  if (L.hasDripDish) {
    const dishPairs = [
      [0, L.footH * 0.72],
      [L.rDish * 0.64, L.footH * 0.72],
      [L.rDish * 0.76, L.footH + 0.006 * S],
      [L.rDish * 0.92, L.footH + 0.026 * S],
      [L.rDish * 1.00, L.footH + L.dishH * 0.88],
      [L.rDish * 0.98, L.footH + L.dishH],
      [L.rDish * 0.89, L.footH + L.dishH],
      [L.rDish * 0.84, L.footH + L.dishH * 0.56],
      [L.rDish * 0.72, L.baseFloorY],
      [0, L.baseFloorY]
    ];
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishPairs, lodSeg(22, 12)));
    const dishMesh = markNamedPart(makeMesh('candle_drip_dish', dishGeo, matDish));
    animGroup.add(dishMesh);
    dishGeo.dispose();
    hostBaseMesh = dishMesh;

    const footGeo = makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.18, seed: 11
    });
    const rFootRing = L.rDish * 0.62;
    for (let fi = 0; fi < 3; fi++) {
      const ang = (fi * Math.PI * 2) / 3 + Math.PI / 6;
      const foot = makeMesh(`dish_foot_${fi + 1}`, footGeo, matBrass);
      foot.position.set(Math.cos(ang) * rFootRing, L.footH * 0.62, Math.sin(ang) * rFootRing);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rRivetRing = L.rDish * 0.985;
    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri * Math.PI * 2) / 6 + Math.PI / 6;
      const rivet = makeMesh(`dish_rim_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(ang) * rRivetRing, L.footH + L.dishH * 0.78, Math.sin(ang) * rRivetRing);
      animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const handlePts = [
      [L.rDish * 0.88, L.footH + L.dishH * 0.78, -0.018 * S],
      [L.rDish * 1.16, L.footH + L.dishH * 1.18, -0.012 * S],
      [L.rDish * 1.32, L.footH + L.dishH * 0.84, 0],
      [L.rDish * 1.24, L.footH + L.dishH * 0.34, 0.010 * S],
      [L.rDish * 0.84, L.footH + L.dishH * 0.36, 0.016 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.009 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.009 * S], lodSeg(14, 8), 8, {
      profile: 'strap', aspect: 1.55, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('dish_finger_handle', handleGeo, matDish));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const wrapPts = [
      [L.rDish * 1.20, L.footH + L.dishH * 1.06, -0.008 * S],
      [L.rDish * 1.31, L.footH + L.dishH * 0.82, 0],
      [L.rDish * 1.26, L.footH + L.dishH * 0.54, 0.006 * S]
    ];
    const wrapGeo = makeTaperedTube(wrapPts, 0.0155 * S, 8, 8, { profile: 'round' });
    const wrapMesh = makeMesh('dish_handle_leather_wrap', wrapGeo, matLeather);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const thumbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, 0], [0.016 * S, 0], [0.022 * S, 0.028 * S], [0, 0.040 * S], [-0.022 * S, 0.028 * S]],
      0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const thumbMesh = makeMesh('dish_thumb_rest', thumbGeo, matBrass);
    thumbMesh.position.set(L.rDish * 1.04, L.footH + L.dishH * 0.96, -0.010 * S);
    thumbMesh.rotation.set(0, Math.PI * 0.5, -0.45);
    animGroup.add(thumbMesh);
    thumbGeo.dispose();

    const snufferGroup = markNamedPart(new THREE.Group());
    snufferGroup.name = 'brass_snuffer_rest';
    const bellPairs = [
      [0, 0],
      [0.024 * S, 0],
      [0.021 * S, 0.014 * S],
      [0.013 * S, 0.044 * S],
      [0.006 * S, 0.056 * S],
      [0, 0.058 * S]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPairs, lodSeg(12, 8)));
    const bellMesh = makeMesh('snuffer_bell', bellGeo, matBrass);
    snufferGroup.add(bellMesh);
    bellGeo.dispose();

    const sRodGeo = makeTaperedTube(
      [[0, 0.050 * S, 0], [-0.028 * S, 0.054 * S, 0.014 * S], [-0.072 * S, 0.036 * S, 0.024 * S]],
      [0.0045 * S, 0.004 * S, 0.005 * S], 8, 6
    );
    const sRodMesh = makeMesh('snuffer_handle', sRodGeo, matBrass);
    snufferGroup.add(sRodMesh);
    sRodGeo.dispose();

    const sFinial = makeMesh('snuffer_finial', new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 6, 12), matBrass);
    sFinial.position.set(-0.078 * S, 0.034 * S, 0.026 * S);
    sFinial.rotation.set(0.3, 0.5, 0);
    snufferGroup.add(sFinial);

    snufferGroup.position.set(-L.rDish * 0.80, L.footH + L.dishH * 0.78, L.rDish * 0.44);
    snufferGroup.rotation.set(0.18, 0.42, 0.24);
    animGroup.add(snufferGroup);

    const backStrapGeo = makeTaperedTube(
      [
        [-0.045 * S, L.footH + L.dishH * 0.88, -L.rDish * 0.94],
        [0, L.footH + L.dishH * 1.10, -L.rDish * 1.03],
        [0.045 * S, L.footH + L.dishH * 0.88, -L.rDish * 0.94]
      ],
      0.007 * S, 10, 6, { profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0] }
    );
    const backStrap = makeMesh('dish_rear_scroll_guard', backStrapGeo, matBrass);
    animGroup.add(backStrap);
    backStrapGeo.dispose();
  } else {
    const stonePairs = [
      [0, 0],
      [L.rDish * 1.02, 0],
      [L.rDish * 1.04, L.dishH * 0.45],
      [L.rDish * 0.96, L.dishH * 0.92],
      [L.rDish * 0.88, L.dishH],
      [0, L.dishH]
    ];
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(stonePairs, 8)));
    const stoneMesh = markNamedPart(makeMesh('altar_stone_plinth', stoneGeo, matStone));
    animGroup.add(stoneMesh);
    stoneGeo.dispose();
    hostBaseMesh = stoneMesh;

    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.028 * S, {
      wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.8, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.0, seed: 23
    })));
    for (let ci = 0; ci < 3; ci++) {
      const ang = ci * 2.15 + 0.45;
      const chip = makeMesh(`altar_stone_chip_${ci + 1}`, chipGeo, matStone);
      chip.position.set(Math.cos(ang) * L.rDish * 0.98, 0.012 * S, Math.sin(ang) * L.rDish * 0.98);
      chip.rotation.y = ang * 1.7;
      animGroup.add(chip);
    }
    chipGeo.dispose();
  }

  const matEmblemDecal = makeCanvasDecal('mat_candle_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5C469';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.quadraticCurveTo(cx + w * 0.14, cy, cx, cy + w * 0.22);
    ctx2d.quadraticCurveTo(cx - w * 0.14, cy, cx, cy - w * 0.24);
    ctx2d.fill();
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#EED6A4';
    ctx2d.fillText('LUX', cx, cy + w * 0.34, w * 0.55);
  }, { width: 128, height: 128, roughness: 0.32, metalness: 0.35, clipCircle: true });

  if (hostBaseMesh) {
    mountSurfaceDecal('base_front_medallion', hostBaseMesh, matEmblemDecal, [0.044 * S, 0.044 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0.002 * S],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  const poolGeo = makeSmoothBlob(L.rPool, {
    wSeg: lodSeg(16, 10), hSeg: 8, amp: 0.07, freq: 3.4, scaleX: 1.04, scaleY: L.poolH / L.rPool, scaleZ: 0.96, seed: 37
  });
  const poolMesh = markNamedPart(makeMesh('melted_wax_pool', poolGeo, matDrip));
  poolMesh.position.set(0, L.baseFloorY + L.poolH * 0.46, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const candleDefs = [
    { hRatio: 1.00, rRatio: 1.00, ang: 0.0,   distPad: 0.000, isCenter: true },
    { hRatio: 0.78, rRatio: 0.86, ang: 0.42,  distPad: 0.012 },
    { hRatio: 0.64, rRatio: 0.82, ang: 2.38,  distPad: 0.014 },
    { hRatio: 0.50, rRatio: 0.76, ang: -1.32, distPad: 0.012 },
    { hRatio: 0.84, rRatio: 0.78, ang: 3.78,  distPad: 0.015 },
    { hRatio: 0.42, rRatio: 0.72, ang: 1.38,  distPad: 0.016 },
    { hRatio: 0.58, rRatio: 0.74, ang: -2.55, distPad: 0.014 }
  ];

  const placedCandles = [];
  for (let i = 0; i < L.candleCount; i++) {
    const def = candleDefs[i];
    const rCandle = L.rHero * def.rRatio;
    const hCandle = Math.max(0.10 * S, L.heroH * def.hRatio);
    let cx = -0.006 * S;
    let cz = -0.010 * S;
    if (!def.isCenter) {
      const dist = L.rHero + rCandle + def.distPad * S;
      cx = -0.006 * S + Math.cos(def.ang) * dist;
      cz = -0.010 * S + Math.sin(def.ang) * dist;
      for (const prev of placedCandles) {
        const dx = cx - prev.x;
        const dz = cz - prev.z;
        const dNow = Math.hypot(dx, dz);
        const minSep = rCandle + prev.r + 0.008 * S;
        if (dNow < minSep && dNow > 1e-4) {
          const push = (minSep - dNow) / dNow;
          cx += dx * push;
          cz += dz * push;
        }
      }
      const maxRadial = L.rDish * 0.74 - rCandle;
      const curRadial = Math.hypot(cx, cz);
      if (curRadial > maxRadial && curRadial > 1e-4) {
        cx *= maxRadial / curRadial;
        cz *= maxRadial / curRadial;
      }
    }
    placedCandles.push({ x: cx, z: cz, r: rCandle, h: hCandle, ang: def.ang });
  }

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.012 * S],
    [0.013 * S, 0.026 * S],
    [0.009 * S, 0.044 * S],
    [0.003 * S, 0.062 * S],
    [0, 0.072 * S]
  ], lodSeg(10, 6));

  let heroFlameTopPos = [0, L.baseFloorY + L.heroH + 0.08 * S, 0];

  for (let i = 0; i < placedCandles.length; i++) {
    const c = placedCandles[i];
    const idx = i + 1;
    const candleGroup = markNamedPart(new THREE.Group());
    candleGroup.name = `tallow_candle_${idx}`;
    const tiltX = (rand() - 0.5) * 0.055;
    const tiltZ = (rand() - 0.5) * 0.055;
    candleGroup.position.set(c.x, L.baseFloorY + 0.004 * S, c.z);
    candleGroup.rotation.set(tiltX, i * 1.1, tiltZ);
    animGroup.add(candleGroup);

    const craterDepth = Math.min(0.018 * S, c.h * 0.14);
    const pillarPairs = [
      [0, 0],
      [c.r * 1.14, 0],
      [c.r * 1.06, c.h * 0.14],
      [c.r * 0.96, c.h * 0.55],
      [c.r * 1.02, c.h * 0.92],
      [c.r * 0.94, c.h],
      [c.r * 0.76, c.h - craterDepth * 0.35],
      [c.r * 0.52, c.h - craterDepth],
      [0, c.h - craterDepth]
    ];
    const pillarGeo = makeLatheProfile(pillarPairs, lodSeg(14, 8));
    const pillarMesh = makeMesh(`candle_pillar_${idx}`, pillarGeo, matWax);
    candleGroup.add(pillarMesh);
    pillarGeo.dispose();

    const craterPairs = [
      [0, 0],
      [c.r * 0.68, 0],
      [c.r * 0.64, 0.006 * S],
      [0, 0.006 * S]
    ];
    const craterGeo = makeLatheProfile(craterPairs, lodSeg(10, 6));
    const craterMesh = makeMesh(`candle_crater_glow_${idx}`, craterGeo, matCrownGlow, false);
    craterMesh.position.set(0, c.h - craterDepth + 0.002 * S, 0);
    candleGroup.add(craterMesh);
    craterGeo.dispose();

    const dripAngles = [0.6 + i * 0.9, 3.4 + i * 0.7];
    for (let di = 0; di < dripAngles.length; di++) {
      const dAng = dripAngles[di];
      const dLen = c.h * (di === 0 ? 0.42 : 0.28);
      const rEdge = c.r * 0.97;
      const dx = Math.cos(dAng);
      const dz = Math.sin(dAng);
      const dripPts = [
        [dx * (rEdge - 0.004 * S), c.h - 0.004 * S, dz * (rEdge - 0.004 * S)],
        [dx * (rEdge + 0.003 * S), c.h - dLen * 0.35, dz * (rEdge + 0.003 * S)],
        [dx * (rEdge + 0.004 * S), c.h - dLen * 0.78, dz * (rEdge + 0.004 * S)],
        [dx * (rEdge + 0.002 * S), c.h - dLen, dz * (rEdge + 0.002 * S)]
      ];
      const dripRadii = [0.006 * S, 0.0075 * S, 0.006 * S, 0.0085 * S];
      const dripGeo = makeTaperedTube(dripPts, dripRadii, 8, 6);
      const dripMesh = makeMesh(`candle_drip_${idx}_${di + 1}`, dripGeo, matDrip);
      candleGroup.add(dripMesh);
      dripGeo.dispose();
    }

    const wickBaseY = c.h - craterDepth + 0.005 * S;
    const wickH = 0.024 * S;
    const wickGeo = makeTaperedTube(
      [[0, wickBaseY, 0], [0.002 * S, wickBaseY + wickH * 0.55, 0.001 * S], [0.004 * S, wickBaseY + wickH, -0.002 * S]],
      [0.0032 * S, 0.0028 * S, 0.0022 * S], 6, 6
    );
    const wickMesh = makeMesh(`candle_wick_${idx}`, wickGeo, matWick);
    candleGroup.add(wickMesh);
    wickGeo.dispose();

    const flameScale = 0.78 + (c.r / L.rHero) * 0.28;
    const flamePair = makeVolumetricShellPair(`candle_flame_${idx}`, flameGeo, matFlameCore, matFlameHalo, {
      coreScale: 0.56,
      gltfSafeOpaqueCore: true
    });
    flamePair.group.position.set(0.003 * S, wickBaseY + wickH - 0.004 * S, -0.001 * S);
    flamePair.group.scale.setScalar(flameScale);
    candleGroup.add(flamePair.group);

    if (i === 0) {
      heroFlameTopPos = [c.x, L.baseFloorY + wickBaseY + wickH + 0.068 * S * flameScale, c.z];
    }
  }
  flameGeo.dispose();

  addSocket('slot_1', animGroup, heroFlameTopPos, [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, heroFlameTopPos[1] + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tallow_candle_cluster',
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