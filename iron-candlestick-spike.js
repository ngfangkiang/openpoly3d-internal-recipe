// Asset: iron_candlestick_spike | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted wrought-iron pricket candlestick with tripod scroll feet, baluster stem, drip pan, forged spike, and optional candle

export const meta = {
  id: 'iron_candlestick_spike',
  name: 'Iron Candlestick Spike',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'candlestick', 'pricket', 'iron', 'lamp', 'candle', 'gothic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the drip pan around the forged iron spike for mounting candles or small ritual props',
    slot_1: 'Flame tip anchor for attaching dynamic fire, smoke, or arcane light VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wrought_iron',
      options: ['wrought_iron', 'gilded_cathedral', 'crypt_pewter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stemHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.28,
      max: 0.64,
      step: 0.04
    },
    hasCandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScrollGuard: {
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
      label: 'Wrought Iron Pricket',
      values: { colorway: 'wrought_iron', accentColor: '', stemHeight: 0.44, hasCandle: true, hasScrollGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Bare Spike',
      values: { colorway: 'crypt_pewter', accentColor: '', stemHeight: 0.28, hasCandle: false, hasScrollGuard: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Pricket',
      values: { colorway: 'gilded_cathedral', accentColor: '', stemHeight: 0.64, hasCandle: true, hasScrollGuard: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Arcane Crypt Flame',
      values: { colorway: 'crypt_pewter', accentColor: '#00E5FF', stemHeight: 0.48, hasCandle: true, hasScrollGuard: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Gilded Empty Spike',
      values: { colorway: 'gilded_cathedral', accentColor: '#FF5E3A', stemHeight: 0.52, hasCandle: false, hasScrollGuard: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_iron_torch_sconce',
    'brass_candle_snuffer',
    'hanging_iron_candelabra',
    'melted_candle_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    makeVolumetricShellPair,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wrought_iron', 'gilded_cathedral', 'crypt_pewter'], 'wrought_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stemHeight = clamp(options.stemHeight, 0.28, 0.64, 0.44);
  const hasCandle = options.hasCandle !== undefined ? Boolean(options.hasCandle) : true;
  const hasScrollGuard = options.hasScrollGuard !== undefined ? Boolean(options.hasScrollGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, stemHeight, hasCandle, hasScrollGuard, nightMode, scale: scaleVal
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
    wrought_iron:     { iron: '#3A414A', spike: '#6C7684', trim: '#C89B4B', pad: '#2B3038', wax: '#F2E3C6', flame: '#FF9E2C' },
    gilded_cathedral: { iron: '#4B3E35', spike: '#8E8272', trim: '#E2B44F', pad: '#332B26', wax: '#FFF4E0', flame: '#FFAA33' },
    crypt_pewter:     { iron: '#2F3640', spike: '#7A8899', trim: '#95A2B3', pad: '#232830', wax: '#D9CFC4', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.wrought_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const footPadH = 0.016 * S;
  const rBaseFoot = 0.108 * S;
  const plinthY0 = 0.022 * S;
  const plinthH = 0.072 * S;
  const plinthTopY = plinthY0 + plinthH;
  const rPlinthBot = 0.056 * S;
  const rPlinthTop = 0.032 * S;
  const stemBotY = plinthTopY - 0.014 * S;
  const stemH = stemHeight * S;
  const stemTopY = stemBotY + stemH;
  const panBotY = stemTopY - 0.014 * S;
  const panH = 0.048 * S;
  const panInnerY = panBotY + 0.020 * S;
  const panRimY = panBotY + panH;
  const rPanOuter = 0.098 * S;
  const spikeCollarH = 0.022 * S;
  const rSpikeBase = 0.014 * S;
  const spikeH = 0.094 * S;
  const rCandle = 0.036 * S;
  const candleH = 0.168 * S;
  const candleBotY = panInnerY + 0.002 * S;
  const candleTopY = candleBotY + candleH;
  const wickH = 0.020 * S;
  const flameAnchorY = hasCandle ? (candleTopY + wickH - 0.004 * S) : (panInnerY + spikeH + 0.008 * S);

  const L = strictLayout({
    S, footPadH, rBaseFoot, plinthY0, plinthH, plinthTopY, rPlinthBot, rPlinthTop,
    stemBotY, stemH, stemTopY, panBotY, panH, panInnerY, panRimY, rPanOuter,
    spikeCollarH, rSpikeBase, spikeH, rCandle, candleH, candleBotY, candleTopY,
    wickH, flameAnchorY
  });

  const matIron = makeMat('mat_candlestick_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSpike = makeMat('mat_candlestick_spike', 'secondary_trim', {
    color: pal.spike,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_candlestick_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matPad = makeMat('mat_candlestick_pad', 'stone_mineral', {
    color: pal.pad,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax,
    roughness: 0.48,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWick = makeMat('mat_candle_wick', 'cloth_accent', {
    color: '#221E1C',
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF6D6',
    roughness: 0.14,
    metalness: 0.0,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.55,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.0,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wrought_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_candlestick_iron) matByName.mat_candlestick_iron.color.set(p.iron);
    if (matByName.mat_candlestick_spike) matByName.mat_candlestick_spike.color.set(p.spike);
    if (matByName.mat_candlestick_trim) matByName.mat_candlestick_trim.color.set(p.trim);
    if (matByName.mat_candlestick_pad) matByName.mat_candlestick_pad.color.set(p.pad);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.55);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.28);
      setNightEmissive(matByName.mat_flame_halo, fHex, 0.95);
    }
  });

  // 1. Primary Base: Forged Bell Plinth + 3 Scrolled Tripod Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot * 0.92, 0],
    [L.rPlinthBot, L.plinthH * 0.16],
    [L.rPlinthBot * 0.88, L.plinthH * 0.34],
    [L.rPlinthBot * 0.68, L.plinthH * 0.58],
    [L.rPlinthTop * 1.18, L.plinthH * 0.82],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(16, 10)));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthY0, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.030 * S, L.footPadH * 0.45],
    [0.025 * S, L.footPadH],
    [0, L.footPadH]
  ], lodSeg(12, 8)));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const cx = Math.cos(ang);
    const sz = Math.sin(ang);

    const legPts = [
      [cx * L.rPlinthTop * 0.85, L.plinthY0 + L.plinthH * 0.72, sz * L.rPlinthTop * 0.85],
      [cx * L.rPlinthBot * 1.12, L.plinthY0 + L.plinthH * 0.54, sz * L.rPlinthBot * 1.12],
      [cx * L.rBaseFoot * 0.82, L.plinthY0 + L.plinthH * 0.16, sz * L.rBaseFoot * 0.82],
      [cx * L.rBaseFoot * 1.02, L.footPadH * 0.65, sz * L.rBaseFoot * 1.02]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      legPts,
      [0.014 * S, 0.016 * S, 0.015 * S, 0.013 * S],
      lodSeg(12, 8),
      lodSeg(8, 6),
      { profile: 'strap', aspect: 1.35, capEnds: true }
    ));
    const legMesh = markNamedPart(makeMesh(`scroll_foot_${i + 1}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const padMesh = makeMesh(`foot_pad_${i + 1}`, footPadGeo, matPad);
    padMesh.position.set(cx * L.rBaseFoot, 0, sz * L.rBaseFoot);
    animGroup.add(padMesh);

    const hipRivet = makeMesh(`foot_rivet_${i + 1}`, rivetGeo, matTrim);
    hipRivet.position.set(cx * L.rPlinthBot * 0.96, L.plinthY0 + L.plinthH * 0.60, sz * L.rPlinthBot * 0.96);
    animGroup.add(hipRivet);
  }
  footPadGeo.dispose();

  // Front Medallion Boss + Circular Foundry Seal Decal
  const rBoss = 0.022 * S;
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rBoss, 0],
    [rBoss * 0.96, 0.014 * S],
    [rBoss * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10)));
  bossGeo.rotateX(Math.PI * 0.5);
  const bossMesh = markNamedPart(makeMesh('front_medallion_boss', bossGeo, matTrim));
  bossMesh.position.set(0, L.plinthY0 + L.plinthH * 0.42, L.rPlinthBot * 0.80);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_foundry_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.moveTo(w * 0.24, h * 0.42);
    ctx2d.lineTo(w * 0.76, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('foundry_seal_decal', bossMesh, matSealDecal, [rBoss * 1.56, rBoss * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Baluster Stem + Brass Knop & Necking Collars
  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.024 * S, L.stemH * 0.10],
    [0.017 * S, L.stemH * 0.24],
    [0.022 * S, L.stemH * 0.38],
    [0.034 * S, L.stemH * 0.48],
    [0.036 * S, L.stemH * 0.53],
    [0.022 * S, L.stemH * 0.64],
    [0.016 * S, L.stemH * 0.80],
    [0.025 * S, L.stemH * 0.94],
    [0.030 * S, L.stemH],
    [0, L.stemH]
  ], lodSeg(18, 12)));
  const stemMesh = markNamedPart(makeMesh('candlestick_stem', stemGeo, matIron));
  stemMesh.position.set(0, L.stemBotY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const knopRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.037 * S, 0],
    [0.043 * S, 0.014 * S],
    [0.037 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 10)));
  const knopRing = markNamedPart(makeMesh('stem_knop_ring', knopRingGeo, matTrim));
  knopRing.position.set(0, L.stemBotY + L.stemH * 0.49, 0);
  animGroup.add(knopRing);
  knopRingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.030 * S, 0.011 * S],
    [0.024 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10)));
  const collarLow = makeMesh('stem_collar_low', collarGeo, matTrim);
  collarLow.position.set(0, L.stemBotY + L.stemH * 0.14, 0);
  animGroup.add(collarLow);
  const collarHigh = makeMesh('stem_collar_high', collarGeo, matTrim);
  collarHigh.position.set(0, L.stemBotY + L.stemH * 0.84, 0);
  animGroup.add(collarHigh);
  collarGeo.dispose();

  // 3. Flared Forged Drip Pan + Rim Trim + 6 Studs
  const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.058 * S, L.panH * 0.24],
    [L.rPanOuter * 0.94, L.panH * 0.68],
    [L.rPanOuter, L.panH * 0.90],
    [L.rPanOuter * 0.96, L.panH],
    [L.rPanOuter * 0.86, L.panH * 0.98],
    [L.rPanOuter * 0.76, L.panH * 0.56],
    [0.028 * S, L.panH * 0.42],
    [0, L.panH * 0.42]
  ], lodSeg(20, 12)));
  const panMesh = markNamedPart(makeMesh('drip_pan', panGeo, matIron));
  panMesh.position.set(0, L.panBotY, 0);
  animGroup.add(panMesh);
  panGeo.dispose();

  const panTrimGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    Array.from({ length: 16 }, (_, idx) => {
      const a = (idx / 16) * Math.PI * 2;
      return [Math.cos(a) * (L.rPanOuter + 0.004 * S), L.panRimY - 0.008 * S, Math.sin(a) * (L.rPanOuter + 0.004 * S)];
    }),
    0.0065 * S,
    lodSeg(24, 14),
    lodSeg(8, 6),
    { closed: true }
  ));
  const panTrim = markNamedPart(makeMesh('drip_pan_trim_ring', panTrimGeo, matTrim));
  animGroup.add(panTrim);
  panTrimGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const stud = makeMesh(`pan_rivet_${i + 1}`, rivetGeo, matTrim);
    stud.position.set(Math.cos(a) * (L.rPanOuter + 0.008 * S), L.panRimY - 0.008 * S, Math.sin(a) * (L.rPanOuter + 0.008 * S));
    animGroup.add(stud);
  }

  // 4. Forged Pricket Spike + Collar
  const spikeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, L.spikeCollarH * 0.55],
    [0.017 * S, L.spikeCollarH],
    [0, L.spikeCollarH]
  ], 8));
  const spikeCollar = markNamedPart(makeMesh('spike_collar', spikeCollarGeo, matTrim));
  spikeCollar.position.set(0, L.panInnerY - 0.006 * S, 0);
  animGroup.add(spikeCollar);
  spikeCollarGeo.dispose();

  const spikeRaw = makeLatheProfile([
    [0, 0],
    [L.rSpikeBase, 0],
    [L.rSpikeBase * 0.68, L.spikeH * 0.45],
    [L.rSpikeBase * 0.30, L.spikeH * 0.80],
    [0.0018 * S, L.spikeH],
    [0, L.spikeH]
  ], 4);
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(spikeRaw));
  const spikeMesh = markNamedPart(makeMesh('iron_spike', spikeGeo, matSpike));
  spikeMesh.position.set(0, L.panInnerY + L.spikeCollarH * 0.45, 0);
  spikeMesh.rotation.y = Math.PI * 0.25;
  animGroup.add(spikeMesh);
  spikeGeo.dispose();

  // 5. Optional Gothic Scroll Buttresses + Asymmetric Side Carry Ring
  if (hasScrollGuard) {
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const cx = Math.cos(a);
      const sz = Math.sin(a);
      const scrollPts = [
        [cx * 0.016 * S, L.stemBotY + L.stemH * 0.68, sz * 0.016 * S],
        [cx * 0.052 * S, L.stemBotY + L.stemH * 0.78, sz * 0.052 * S],
        [cx * 0.072 * S, L.panBotY - 0.014 * S, sz * 0.072 * S],
        [cx * 0.064 * S, L.panBotY + 0.014 * S, sz * 0.064 * S]
      ];
      const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        scrollPts,
        [0.0075 * S, 0.009 * S, 0.0085 * S, 0.007 * S],
        lodSeg(12, 8),
        lodSeg(6, 6),
        { profile: 'strap', aspect: 1.3, capEnds: true }
      ));
      const scrollMesh = markNamedPart(makeMesh(`pan_scroll_${i + 1}`, scrollGeo, matIron));
      animGroup.add(scrollMesh);
      scrollGeo.dispose();
    }

    const rHandle = 0.046 * S;
    const handleCenterX = 0.066 * S;
    const handleCenterY = L.stemBotY + L.stemH * 0.44;
    const handlePts = Array.from({ length: 14 }, (_, idx) => {
      const a = (idx / 14) * Math.PI * 2;
      return [handleCenterX + Math.cos(a) * rHandle * 0.92, handleCenterY + Math.sin(a) * rHandle, 0];
    });
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      handlePts,
      0.0085 * S,
      lodSeg(18, 12),
      lodSeg(8, 6),
      { closed: true }
    ));
    const handleMesh = markNamedPart(makeMesh('carry_handle_ring', handleGeo, matIron));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const mountTopPts = [[0.014 * S, handleCenterY + rHandle * 0.85, 0], [handleCenterX - rHandle * 0.35, handleCenterY + rHandle * 0.85, 0]];
    const mountBotPts = [[0.014 * S, handleCenterY - rHandle * 0.85, 0], [handleCenterX - rHandle * 0.35, handleCenterY - rHandle * 0.85, 0]];
    for (const [mName, mPts] of [['handle_mount_top', mountTopPts], ['handle_mount_bot', mountBotPts]]) {
      const mGeo = bakeConvexEdgeHighlight(makeTaperedTube(mPts, 0.008 * S, 6, 6, { capEnds: true }));
      const mMesh = makeMesh(mName, mGeo, matTrim);
      animGroup.add(mMesh);
      mGeo.dispose();
    }

    const handleRivetTop = makeMesh('handle_rivet_top', rivetGeo, matTrim);
    handleRivetTop.position.set(handleCenterX - rHandle * 0.42, handleCenterY + rHandle * 0.85, 0.008 * S);
    animGroup.add(handleRivetTop);
    const handleRivetBot = makeMesh('handle_rivet_bot', rivetGeo, matTrim);
    handleRivetBot.position.set(handleCenterX - rHandle * 0.42, handleCenterY - rHandle * 0.85, 0.008 * S);
    animGroup.add(handleRivetBot);
  }
  rivetGeo.dispose();

  // 6. Optional Impaled Beeswax Pillar Candle, Melted Wax Drips, Wick & Flame
  if (hasCandle) {
    const candleGeo = makeLatheProfile([
      [0, 0],
      [L.rCandle * 1.04, 0],
      [L.rCandle * 1.02, L.candleH * 0.20],
      [L.rCandle * 0.96, L.candleH * 0.62],
      [L.rCandle * 1.00, L.candleH * 0.94],
      [L.rCandle * 0.84, L.candleH],
      [L.rCandle * 0.56, L.candleH * 0.91],
      [0, L.candleH * 0.89]
    ], lodSeg(18, 12));
    const candleMesh = markNamedPart(makeMesh('wax_pillar', candleGeo, matWax));
    candleMesh.position.set(0, L.candleBotY, 0);
    animGroup.add(candleMesh);
    candleGeo.dispose();

    const poolGeo = makeSmoothBlob(L.rCandle * 1.38, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.12, scaleY: 0.22, scaleZ: 1.04, seed: 11
    });
    const poolMesh = makeMesh('wax_pool', poolGeo, matWax);
    poolMesh.position.set(0, L.panInnerY + 0.006 * S, 0);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    for (let d = 0; d < 4; d++) {
      const a = (d / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.25;
      const dropLen = L.candleH * (0.28 + (d % 3) * 0.18);
      const rDrip = L.rCandle * 0.98;
      const cx = Math.cos(a);
      const sz = Math.sin(a);
      const dripPts = [
        [cx * rDrip * 0.92, L.candleTopY - 0.006 * S, sz * rDrip * 0.92],
        [cx * (rDrip + 0.004 * S), L.candleTopY - dropLen * 0.45, sz * (rDrip + 0.004 * S)],
        [cx * (rDrip + 0.005 * S), L.candleTopY - dropLen, sz * (rDrip + 0.005 * S)]
      ];
      const dripGeo = makeTaperedTube(
        dripPts,
        [0.0055 * S, 0.0045 * S, 0.0068 * S],
        lodSeg(8, 6),
        lodSeg(6, 6),
        { capEnds: true }
      );
      const dripMesh = makeMesh(`wax_drip_${d + 1}`, dripGeo, matWax);
      animGroup.add(dripMesh);
      dripGeo.dispose();
    }

    const wickGeo = makeTaperedTube([
      [0, L.candleTopY - 0.018 * S, 0],
      [0.002 * S, L.candleTopY + L.wickH * 0.45, 0.001 * S],
      [0.004 * S, L.candleTopY + L.wickH, 0.002 * S]
    ], [0.0026 * S, 0.0022 * S, 0.0016 * S], 6, 6, { capEnds: true });
    const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matWick));
    animGroup.add(wickMesh);
    wickGeo.dispose();

    const flamePivot = markNamedPart(mountPivotAtLocal('flame_pivot', animGroup, [0.002 * S, L.flameAnchorY, 0.001 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { bobAmpMeters: 0.005 * S, bobHz: 2.2 }
    }));

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.008 * S],
      [0.015 * S, 0.020 * S],
      [0.010 * S, 0.038 * S],
      [0.003 * S, 0.056 * S],
      [0, 0.064 * S]
    ], lodSeg(12, 8));
    const flamePair = makeVolumetricShellPair('candle_flame', flameGeo, matFlameCore, matFlameHalo, {
      coreScale: 0.68,
      gltfSafeOpaqueCore: true
    });
    flamePivot.add(flamePair.group);
    flameGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.panInnerY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.flameAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_candlestick_body',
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