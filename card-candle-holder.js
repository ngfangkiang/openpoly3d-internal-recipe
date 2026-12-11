// Asset: card_candle_holder | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tabletop playing-card candle holder with scalloped dish, turned brass pedestal, wax drips, and fanned card clip.

export const meta = {
  id: 'card_candle_holder',
  name: 'Card Candle Holder',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tabletop_decor', 'customizable_colorway'],
  sceneTags: ['candle', 'holder', 'card', 'playing_card', 'lamp', 'lighting', 'parlor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    flame_fx: 'Candle wick tip anchor for dynamic flame, smoke, or spark VFX',
    card_slot: 'Rear brass spring clip anchor for custom cards, notes, or place tags',
    top_stack: 'Upper bobeche rim center above the wax pillar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'velvet_midnight', 'emerald_parlor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.14,
      max: 0.32,
      step: 0.02
    },
    cardCount: {
      type: 'integer',
      group: 'structure',
      default: 1,
      min: 1,
      max: 3,
      step: 1
    },
    hasSnuffer: {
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
      label: 'Royal Ace Candle Holder',
      values: { colorway: 'royal_crimson', accentColor: '', candleHeight: 0.22, cardCount: 1, hasSnuffer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tea-Card Holder',
      values: { colorway: 'emerald_parlor', accentColor: '', candleHeight: 0.14, cardCount: 1, hasSnuffer: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Fan Holder',
      values: { colorway: 'royal_crimson', accentColor: '', candleHeight: 0.30, cardCount: 3, hasSnuffer: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Arcane Flame',
      values: { colorway: 'velvet_midnight', accentColor: '#00E5FF', candleHeight: 0.24, cardCount: 2, hasSnuffer: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Parlor Twin-Card Taper',
      values: { colorway: 'emerald_parlor', accentColor: '#FF9E2C', candleHeight: 0.28, cardCount: 2, hasSnuffer: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'playing_card_table_lamp',
    'brass_candle_snuffer_stand',
    'ornate_parlor_candelabra',
    'velvet_card_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'velvet_midnight', 'emerald_parlor'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.14, 0.32, 0.22);
  const cardCount = clampInt(options.cardCount, 1, 3, 1);
  const hasSnuffer = options.hasSnuffer !== undefined ? Boolean(options.hasSnuffer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, cardCount, hasSnuffer, nightMode, scale: scaleVal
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
    royal_crimson:   { ceramic: '#7D2231', brass: '#D8A64A', iron: '#383B44', wax: '#FFF4DF', suit: '#C93B4B', felt: '#4A1822', flame: '#FF9E2C' },
    velvet_midnight: { ceramic: '#28334E', brass: '#C7A258', iron: '#2A2E38', wax: '#EDE8F5', suit: '#3F6CE0', felt: '#1C2236', flame: '#FFB347' },
    emerald_parlor:  { ceramic: '#235340', brass: '#D4A24C', iron: '#343D38', wax: '#FFF7E8', suit: '#B8343E', felt: '#1A382B', flame: '#FFA336' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const footH = 0.018 * S;
  const rDish = 0.148 * S;
  const dishH = 0.036 * S;
  const dishDeckY = footH + 0.022 * S;
  const stemBaseY = dishDeckY - 0.006 * S;
  const stemH = 0.088 * S;
  const rBobeche = 0.068 * S;
  const bobecheY = stemBaseY + stemH;
  const candleBaseY = bobecheY + 0.012 * S;
  const candleH = candleHeight * S;
  const rCandle = 0.038 * S;
  const candleTopY = candleBaseY + candleH;
  const wickH = 0.020 * S;
  const flameBaseY = candleTopY + wickH - 0.003 * S;
  const rFlame = 0.016 * S;
  const flameH = 0.054 * S;
  const cardClipZ = -0.096 * S;
  const cardClipH = 0.044 * S;
  const cardClipTopY = dishDeckY + cardClipH;
  const cardW = 0.116 * S;
  const cardH = 0.168 * S;
  const cardThick = 0.0065 * S;
  const L = strictLayout({
    S, footH, rDish, dishH, dishDeckY, stemBaseY, stemH, rBobeche, bobecheY,
    candleBaseY, candleH, rCandle, candleTopY, wickH, flameBaseY, rFlame, flameH,
    cardClipZ, cardClipH, cardClipTopY, cardW, cardH, cardThick
  });

  const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.35;

  const matCeramic = makeMat('mat_holder_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28
  });
  const matBrass = makeMat('mat_holder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_holder_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_holder_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.62, metalness: 0.02
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#2B2420', roughness: 0.90, metalness: 0.0
  });
  const matCardStock = makeMat('mat_card_stock', 'cloth_accent', {
    color: '#FAF3E3', roughness: 0.82, metalness: 0.0
  });
  const matSuit = makeMat('mat_suit_accent', 'secondary_trim', {
    color: pal.suit, roughness: 0.30, metalness: 0.08
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF3C4', roughness: 0.14, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.75,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.75,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex, roughness: 0.12, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.42 : 0.24,
    depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer',
    emissive: flameHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_holder_ceramic) matByName.mat_holder_ceramic.color.set(p.ceramic);
    if (matByName.mat_holder_brass) matByName.mat_holder_brass.color.set(p.brass);
    if (matByName.mat_holder_iron) matByName.mat_holder_iron.color.set(p.iron);
    if (matByName.mat_holder_felt) matByName.mat_holder_felt.color.set(p.felt);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_suit_accent) matByName.mat_suit_accent.color.set(p.suit);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.75);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.85);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      matByName.mat_flame_halo.opacity = applied.nightMode ? 0.42 : 0.24;
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.35);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.15);
    }
  });

  const dishGeo = makeLatheProfile([
    [0, 0],
    [L.rDish * 0.74, 0],
    [L.rDish * 0.84, 0.008 * S],
    [L.rDish * 0.98, 0.024 * S],
    [L.rDish, 0.032 * S],
    [L.rDish * 0.95, L.dishH],
    [L.rDish * 0.87, L.dishH - 0.005 * S],
    [L.rDish * 0.76, 0.022 * S],
    [0, 0.022 * S]
  ], 28);
  const dishMesh = markNamedPart(makeMesh('holder_base_dish', dishGeo, matCeramic));
  dishMesh.position.set(0, L.footH - 0.004 * S, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const feltPadGeo = makeLatheProfile([
    [0, 0],
    [L.rDish * 0.70, 0],
    [L.rDish * 0.70, 0.008 * S],
    [0, 0.008 * S]
  ], 20);
  const feltPad = makeMesh('holder_velvet_pad', feltPadGeo, matFelt);
  feltPad.position.set(0, L.footH - 0.010 * S, 0);
  animGroup.add(feltPad);
  feltPadGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rDish * 0.965, 0.0065 * S, 8, 28);
  rimBandGeo.rotateX(Math.PI / 2);
  const rimBand = markNamedPart(makeMesh('holder_rim_band', rimBandGeo, matBrass));
  rimBand.position.set(0, L.footH + L.dishH - 0.005 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.021 * S, 0.008 * S],
    [0.017 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 14);
  for (let fi = 0; fi < 4; fi++) {
    const ang = (fi * Math.PI) / 2 + Math.PI / 4;
    const fMesh = makeMesh(`holder_foot_${fi + 1}`, footGeo, matBrass);
    fMesh.position.set(Math.cos(ang) * L.rDish * 0.68, 0, Math.sin(ang) * L.rDish * 0.68);
    animGroup.add(fMesh);
  }
  footGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.052 * S, 0.014 * S],
    [0.032 * S, 0.024 * S],
    [0.024 * S, 0.040 * S],
    [0.038 * S, 0.054 * S],
    [0.022 * S, 0.068 * S],
    [0.028 * S, 0.080 * S],
    [0.044 * S, L.stemH],
    [0, L.stemH]
  ], 22);
  const stemMesh = markNamedPart(makeMesh('holder_pedestal_stem', stemGeo, matBrass));
  stemMesh.position.set(0, L.stemBaseY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const bobecheGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [L.rBobeche * 0.92, 0.014 * S],
    [L.rBobeche, 0.024 * S],
    [L.rBobeche * 0.94, 0.030 * S],
    [L.rBobeche * 0.80, 0.022 * S],
    [L.rCandle + 0.006 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 24);
  const bobecheMesh = markNamedPart(makeMesh('holder_bobeche_cup', bobecheGeo, matBrass));
  bobecheMesh.position.set(0, L.bobecheY - 0.004 * S, 0);
  animGroup.add(bobecheMesh);
  bobecheGeo.dispose();

  const handlePts = [
    [L.rDish * 0.88, L.footH + L.dishH * 0.45, 0],
    [L.rDish + 0.038 * S, L.footH + L.dishH * 0.25, 0],
    [L.rDish + 0.064 * S, L.footH + L.dishH * 1.10, 0],
    [L.rDish + 0.044 * S, L.footH + L.dishH * 2.05, 0],
    [L.rDish * 0.92, L.footH + L.dishH * 1.55, 0],
    [L.rDish * 0.88, L.footH + L.dishH * 0.88, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.009 * S, 0.0095 * S, 0.0085 * S, 0.008 * S, 0.0085 * S, 0.009 * S], 20, 10);
  const handleMesh = markNamedPart(makeMesh('holder_handle_loop', handleGeo, matBrass));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0], [0.016 * S, 0], [0.012 * S, 0.024 * S], [0, 0.034 * S], [-0.012 * S, 0.024 * S]],
    0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const thumbRest = makeMesh('holder_handle_thumb', thumbRestGeo, matBrass);
  thumbRest.position.set(L.rDish + 0.036 * S, L.footH + L.dishH * 1.88, 0);
  thumbRest.rotation.z = -0.35;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const suitShapes = [
    {
      name: 'heart',
      pts: [[0, -0.015 * S], [0.014 * S, 0.002 * S], [0.013 * S, 0.012 * S], [0.005 * S, 0.015 * S], [0, 0.008 * S], [-0.005 * S, 0.015 * S], [-0.013 * S, 0.012 * S], [-0.014 * S, 0.002 * S]],
      mat: matSuit,
      ang: 0
    },
    {
      name: 'diamond',
      pts: [[0, -0.016 * S], [0.013 * S, 0], [0, 0.016 * S], [-0.013 * S, 0]],
      mat: matSuit,
      ang: Math.PI / 2
    },
    {
      name: 'spade',
      pts: [[0, 0.016 * S], [0.014 * S, -0.001 * S], [0.011 * S, -0.011 * S], [0.004 * S, -0.008 * S], [0.006 * S, -0.016 * S], [-0.006 * S, -0.016 * S], [-0.004 * S, -0.008 * S], [-0.011 * S, -0.011 * S], [-0.014 * S, -0.001 * S]],
      mat: matIron,
      ang: Math.PI
    },
    {
      name: 'club',
      pts: [[0, 0.016 * S], [0.009 * S, 0.011 * S], [0.006 * S, 0.003 * S], [0.014 * S, 0.002 * S], [0.013 * S, -0.008 * S], [0.004 * S, -0.008 * S], [0.006 * S, -0.016 * S], [-0.006 * S, -0.016 * S], [-0.004 * S, -0.008 * S], [-0.013 * S, -0.008 * S], [-0.014 * S, 0.002 * S], [-0.006 * S, 0.003 * S], [-0.009 * S, 0.011 * S]],
      mat: matIron,
      ang: -Math.PI / 2
    }
  ];
  for (let si = 0; si < suitShapes.length; si++) {
    const sDef = suitShapes[si];
    const sGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sDef.pts, 0.007 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 1
    }));
    const sMesh = makeMesh(`suit_emblem_${sDef.name}`, sGeo, sDef.mat);
    const rEmblem = L.rDish * 0.99;
    sMesh.position.set(Math.sin(sDef.ang) * rEmblem, L.footH + L.dishH * 0.64, Math.cos(sDef.ang) * rEmblem);
    sMesh.rotation.y = sDef.ang;
    animGroup.add(sMesh);
    sGeo.dispose();
  }

  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.cardClipH, 0.032 * S, 0.007 * S, 2, smoothVal, 0.88));
  const clipBase = markNamedPart(makeMesh('card_clip_base', clipBaseGeo, matBrass));
  clipBase.position.set(0, L.dishDeckY + L.cardClipH * 0.5 - 0.004 * S, L.cardClipZ);
  animGroup.add(clipBase);
  clipBaseGeo.dispose();

  for (const [pSide, sx] of [['l', -1], ['r', 1]]) {
    const prongPts = [
      [sx * 0.022 * S, L.cardClipTopY - 0.008 * S, L.cardClipZ + 0.006 * S],
      [sx * 0.024 * S, L.cardClipTopY + 0.036 * S, L.cardClipZ + 0.010 * S],
      [sx * 0.018 * S, L.cardClipTopY + 0.056 * S, L.cardClipZ + 0.006 * S]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.0055 * S, 0.0042 * S, 0.0032 * S], 10, 8);
    const prongMesh = makeMesh(`card_clip_prong_${pSide}`, prongGeo, matBrass);
    animGroup.add(prongMesh);
    prongGeo.dispose();
  }

  const makeCardFrontDecal = (idTag, rankLabel, suitKind, suitHex) => makeCanvasDecal(idTag, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = suitHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = suitHex;
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(rankLabel, 32, 64, 52);
    ctx2d.textAlign = 'right';
    ctx2d.fillText(rankLabel, w - 32, h - 34, 52);

    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = suitHex;
    ctx2d.beginPath();
    if (suitKind === 'heart') {
      ctx2d.moveTo(cx, cy + 44);
      ctx2d.bezierCurveTo(cx - 56, cy + 8, cx - 52, cy - 44, cx, cy - 16);
      ctx2d.bezierCurveTo(cx + 52, cy - 44, cx + 56, cy + 8, cx, cy + 44);
    } else if (suitKind === 'diamond') {
      ctx2d.moveTo(cx, cy - 52);
      ctx2d.lineTo(cx + 40, cy);
      ctx2d.lineTo(cx, cy + 52);
      ctx2d.lineTo(cx - 40, cy);
    } else {
      ctx2d.moveTo(cx, cy - 52);
      ctx2d.bezierCurveTo(cx + 54, cy - 6, cx + 48, cy + 36, cx, cy + 16);
      ctx2d.bezierCurveTo(cx - 48, cy + 36, cx - 54, cy - 6, cx, cy - 52);
      ctx2d.fill();
      ctx2d.fillRect(cx - 10, cy + 12, 20, 34);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 384, roughness: 0.78, metalness: 0.02 });

  const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.ceramic;
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = 'rgba(216, 166, 74, 0.55)';
    ctx2d.lineWidth = 3;
    for (let y = 44; y < h - 44; y += 34) {
      for (let x = 44; x < w - 44; x += 34) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, y - 12);
        ctx2d.lineTo(x + 12, y);
        ctx2d.lineTo(x, y + 12);
        ctx2d.lineTo(x - 12, y);
        ctx2d.closePath();
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = '#D8A64A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 384, roughness: 0.76, metalness: 0.06 });

  const cardSpecs = [
    { rank: 'A', suit: 'heart', hex: '#C93B4B', rollZ: 0, xOff: 0, zOff: 0 },
    { rank: 'K', suit: 'spade', hex: '#262B36', rollZ: 0.24, xOff: -0.024 * S, zOff: -0.011 * S },
    { rank: 'Q', suit: 'diamond', hex: '#C93B4B', rollZ: -0.24, xOff: 0.024 * S, zOff: -0.022 * S }
  ];
  const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.003 * S, 2, 2.4);
  for (let ci = 0; ci < cardCount; ci++) {
    const spec = cardSpecs[ci];
    const cardHolder = makeGroup(`playing_card_grp_${ci + 1}`);
    cardHolder.position.set(spec.xOff, L.cardClipTopY - 0.014 * S, L.cardClipZ + spec.zOff);
    const cMesh = markNamedPart(makeMesh(`playing_card_${ci + 1}`, cardGeo, matCardStock));
    cMesh.position.set(0, L.cardH * 0.5, 0);
    cardHolder.add(cMesh);

    const frontMat = makeCardFrontDecal(`mat_card_front_${ci + 1}`, spec.rank, spec.suit, spec.hex);
    mountSurfaceDecal(`playing_card_${ci + 1}_front`, cMesh, frontMat, [L.cardW * 0.94, L.cardH * 0.94], {
      face: '+z', surfaceOffset: 0.0018 * S, parent: cardHolder
    });
    mountSurfaceDecal(`playing_card_${ci + 1}_back`, cMesh, matCardBackDecal, [L.cardW * 0.94, L.cardH * 0.94], {
      face: '-z', surfaceOffset: 0.0018 * S, parent: cardHolder
    });

    cardHolder.rotation.set(-0.08, 0, spec.rollZ);
    animGroup.add(cardHolder);
  }
  cardGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 0.98, 0],
    [L.rCandle, L.candleH * 0.12],
    [L.rCandle * 0.99, L.candleH * 0.88],
    [L.rCandle * 0.94, L.candleH],
    [L.rCandle * 0.68, L.candleH - 0.005 * S],
    [L.rCandle * 0.25, L.candleH - 0.012 * S],
    [0, L.candleH - 0.012 * S]
  ], 24);
  const waxMesh = markNamedPart(makeMesh('candle_wax_body', waxGeo, matWax));
  waxMesh.position.set(0, L.candleBaseY, 0);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  const dripConfigs = [
    { ang: 0.35, len: 0.42 },
    { ang: 1.75, len: 0.28 },
    { ang: 3.15, len: 0.52 },
    { ang: 4.90, len: 0.34 }
  ];
  for (let di = 0; di < dripConfigs.length; di++) {
    const dc = dripConfigs[di];
    const ca = Math.cos(dc.ang);
    const sa = Math.sin(dc.ang);
    const dLen = L.candleH * dc.len;
    const rOut = L.rCandle + 0.002 * S;
    const dripPts = [
      [ca * (L.rCandle * 0.84), L.candleTopY - 0.004 * S, sa * (L.rCandle * 0.84)],
      [ca * rOut, L.candleTopY - 0.008 * S, sa * rOut],
      [ca * (rOut + 0.0015 * S), L.candleTopY - dLen * 0.55, sa * (rOut + 0.0015 * S)],
      [ca * (rOut + 0.0025 * S), L.candleTopY - dLen, sa * (rOut + 0.0025 * S)]
    ];
    const dripGeo = makeTaperedTube(dripPts, [0.005 * S, 0.0055 * S, 0.0042 * S, 0.0062 * S], 12, 8);
    const dripMesh = makeMesh(`candle_drip_${di + 1}`, dripGeo, matWax);
    animGroup.add(dripMesh);
    dripGeo.dispose();
  }

  const wickGeo = makeTaperedTube([
    [0, L.candleTopY - 0.014 * S, 0],
    [0.0015 * S, L.candleTopY + L.wickH * 0.5, 0.001 * S],
    [0.0025 * S, L.candleTopY + L.wickH, 0.0015 * S]
  ], [0.0026 * S, 0.0022 * S, 0.0018 * S], 8, 6);
  const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.2 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.62, L.flameH * 0.14],
    [L.rFlame * 0.74, L.flameH * 0.34],
    [L.rFlame * 0.42, L.flameH * 0.68],
    [0, L.flameH * 0.92]
  ], 16);
  const flameCore = markNamedPart(makeMesh('flame_core', flameCoreGeo, matFlameCore, false));
  corePivot.add(flameCore);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.003 * S],
    [L.rFlame * 0.96, L.flameH * 0.18],
    [L.rFlame * 1.12, L.flameH * 0.38],
    [L.rFlame * 0.64, L.flameH * 0.74],
    [0, L.flameH * 1.12]
  ], 16);
  const flameHalo = makeMesh('flame_halo', flameHaloGeo, matFlameHalo, false);
  corePivot.add(flameHalo);
  flameHaloGeo.dispose();

  if (hasSnuffer) {
    const cradleX = -L.rDish * 0.74;
    const cradleZ = 0.036 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.6));
    const cradleMesh = makeMesh('snuffer_cradle', cradleGeo, matBrass);
    cradleMesh.position.set(cradleX, L.dishDeckY + 0.010 * S, cradleZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const snufferGrp = markNamedPart(makeGroup('candle_snuffer_assembly'));
    snufferGrp.position.set(cradleX, L.dishDeckY + 0.024 * S, cradleZ);
    snufferGrp.rotation.set(0.08 + (rand() - 0.5) * 0.04, 0.38, -0.22);
    animGroup.add(snufferGrp);

    const wandMesh = makeStrutBetween('snuffer_wand', [0, 0, -0.075 * S], [0, 0, 0.072 * S], [0.0042 * S, 0.0036 * S], matBrass, {
      embed: 0.002 * S, radialSeg: 8, parent: snufferGrp
    });
    const bellGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.015 * S, 0.014 * S],
      [0.009 * S, 0.030 * S],
      [0, 0.034 * S]
    ], 14);
    const bellMesh = makeMesh('snuffer_bell', bellGeo, matBrass);
    bellMesh.position.set(0, -0.018 * S, 0.074 * S);
    snufferGrp.add(bellMesh);
    bellGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
    const finialMesh = makeMesh('snuffer_finial', finialGeo, matSuit);
    finialMesh.position.set(0, 0, -0.078 * S);
    snufferGrp.add(finialMesh);
    finialGeo.dispose();
    void wandMesh;
  }

  addSocket('flame_fx', corePivot, [0, L.flameH * 0.45, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('card_slot', animGroup, [0, L.cardClipTopY, L.cardClipZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.candleTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([dishMesh, handleMesh, stemMesh], {
    name: 'col_holder_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([waxMesh, clipBase], {
    name: 'col_holder_upper',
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