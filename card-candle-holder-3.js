// Asset: card_candle_holder | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Playing-card chamberstick candle holder with fanned royal card reflector, melted wax candle, and brass snuffer.
export const meta = {
  id: 'card_candle_holder',
  name: 'Playing Card Candle Holder',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'light_source', 'customizable_colorway'],
  sceneTags: ['candle', 'holder', 'playing_card', 'lamp', 'lighting', 'tabletop', 'wonderland', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Candle flame tip anchor for fire, smoke, or arcane glow VFX',
    slot_1: 'Front brass plinth tray spot for tiny coins, keys, or dice props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'midnight_spade', 'gilded_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.20,
      max: 0.52,
      step: 0.04
    },
    cardFanCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 2
    },
    hasSnufferStand: {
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
      label: 'Royal Crimson Fan Holder',
      values: { colorway: 'royal_crimson', accentColor: '', candleHeight: 0.34, cardFanCount: 3, hasSnufferStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ace Chamberstick',
      values: { colorway: 'midnight_spade', accentColor: '', candleHeight: 0.20, cardFanCount: 1, hasSnufferStand: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ivory Candelabra',
      values: { colorway: 'gilded_ivory', accentColor: '', candleHeight: 0.52, cardFanCount: 3, hasSnufferStand: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Lit Candle',
      values: { colorway: 'midnight_spade', accentColor: '#FF9E2C', candleHeight: 0.38, cardFanCount: 3, hasSnufferStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Single-Card Snuffer',
      values: { colorway: 'gilded_ivory', accentColor: '#FF3B6B', candleHeight: 0.44, cardFanCount: 1, hasSnufferStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_brass_lantern',
    'wall_mounted_sconce',
    'playing_card_deck_box',
    'wax_sealed_parchment_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'midnight_spade', 'gilded_ivory'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 0.20, 0.52, 0.34);
  const rawFan = clampInt(options.cardFanCount, 1, 3, 3);
  const cardFanCount = rawFan >= 2 ? 3 : 1;
  const hasSnufferStand = options.hasSnufferStand !== undefined ? Boolean(options.hasSnufferStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, cardFanCount, hasSnufferStand, nightMode, scale: scaleVal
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
    royal_crimson:  { card: '#FFF6E5', base: '#6E202E', brass: '#D4A24C', iron: '#3A414A', wax: '#FBF2DE', suit: '#C93B4B', flame: '#FF9E2C', backBg: '#8B1E32' },
    midnight_spade: { card: '#F5F2EB', base: '#2B3242', brass: '#C9A45C', iron: '#2A303A', wax: '#EFE9DC', suit: '#262C38', flame: '#FFAE38', backBg: '#273A5E' },
    gilded_ivory:   { card: '#FFF9EC', base: '#4E3928', brass: '#E2B659', iron: '#433A33', wax: '#FFF5E1', suit: '#B8333F', flame: '#FFA834', backBg: '#6B4226' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);
  const suitSymbol = colorway === 'midnight_spade' ? 'spade' : (colorway === 'gilded_ivory' ? 'diamond' : 'heart');

  const S = scaleVal;
  const rFoot = 0.024 * S;
  const plinthBotY = rFoot * 0.72;
  const plinthH = 0.092 * S;
  const plinthTopY = plinthBotY + plinthH;
  const rPlinthBot = 0.210 * S;
  const rPlinthTop = 0.165 * S;
  const candleZ = 0.038 * S;
  const stemH = 0.112 * S;
  const bobecheY = plinthTopY + stemH;
  const rBobeche = 0.098 * S;
  const rCup = 0.056 * S;
  const candleBotY = bobecheY + 0.018 * S;
  const candleH = candleHeight * S;
  const candleTopY = candleBotY + candleH;
  const rCandle = 0.046 * S;
  const wickTopY = candleTopY + 0.026 * S;
  const cardZ = -0.092 * S;
  const cardW = 0.235 * S;
  const cardH = Math.max(0.36 * S, candleH + 0.18 * S);
  const cardD = 0.020 * S;
  const cardBotY = plinthTopY - 0.010 * S;

  const L = strictLayout({
    S, rFoot, plinthBotY, plinthH, plinthTopY, rPlinthBot, rPlinthTop,
    candleZ, stemH, bobecheY, rBobeche, rCup,
    candleBotY, candleH, candleTopY, rCandle, wickTopY,
    cardZ, cardW, cardH, cardD, cardBotY,
    cardFanCount, hasSnufferStand
  });

  const matCard = makeMat('mat_card_stock', 'primary_surface', {
    color: pal.card, roughness: 0.84, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_plinth_lacquer', 'secondary_trim', {
    color: pal.base, roughness: 0.56, metalness: 0.06, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.02
  });
  const matSuit = makeMat('mat_suit_enamel', 'secondary_trim', {
    color: pal.suit, roughness: 0.22, metalness: 0.12
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF4C2', roughness: 0.12, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'glass_clear', {
    color: flameHex, roughness: 0.10, metalness: 0.0,
    transparent: true, opacity: 0.42, depthWrite: false,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.10 : 0.25,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_card_stock) matByName.mat_card_stock.color.set(p.card);
    if (matByName.mat_plinth_lacquer) matByName.mat_plinth_lacquer.color.set(p.base);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_suit_enamel) matByName.mat_suit_enamel.color.set(p.suit);
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.45);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.65);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.25);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.10);
    }
  });

  const drawSuit2D = (ctx2d, cx, cy, sz, color, sym) => {
    ctx2d.fillStyle = color;
    ctx2d.beginPath();
    if (sym === 'diamond') {
      ctx2d.moveTo(cx, cy - sz);
      ctx2d.lineTo(cx + sz * 0.72, cy);
      ctx2d.lineTo(cx, cy + sz);
      ctx2d.lineTo(cx - sz * 0.72, cy);
      ctx2d.closePath();
    } else if (sym === 'spade') {
      ctx2d.moveTo(cx, cy - sz);
      ctx2d.bezierCurveTo(cx + sz * 0.95, cy - sz * 0.1, cx + sz * 0.85, cy + sz * 0.55, cx, cy + sz * 0.28);
      ctx2d.bezierCurveTo(cx - sz * 0.85, cy + sz * 0.55, cx - sz * 0.95, cy - sz * 0.1, cx, cy - sz);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(cx - sz * 0.26, cy + sz * 0.92);
      ctx2d.lineTo(cx + sz * 0.26, cy + sz * 0.92);
      ctx2d.lineTo(cx, cy + sz * 0.12);
      ctx2d.closePath();
    } else {
      ctx2d.moveTo(cx, cy + sz * 0.92);
      ctx2d.bezierCurveTo(cx - sz * 1.05, cy + sz * 0.15, cx - sz * 0.95, cy - sz * 0.85, cx, cy - sz * 0.30);
      ctx2d.bezierCurveTo(cx + sz * 0.95, cy - sz * 0.85, cx + sz * 1.05, cy + sz * 0.15, cx, cy + sz * 0.92);
      ctx2d.closePath();
    }
    ctx2d.fill();
  };

  const makeCardFaceMat = (matName, rankText) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.card;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.suit;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.suit;
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(rankText, 48, 56, 48);
    drawSuit2D(ctx2d, 48, 96, 16, pal.suit, suitSymbol);

    ctx2d.save();
    ctx2d.translate(w - 48, h - 56);
    ctx2d.rotate(Math.PI);
    ctx2d.fillText(rankText, 0, 0, 48);
    ctx2d.restore();
    drawSuit2D(ctx2d, w - 48, h - 96, 16, pal.suit, suitSymbol);

    drawSuit2D(ctx2d, w * 0.5, h * 0.5, 58, pal.suit, suitSymbol);
  }, { width: 256, height: 384, roughness: 0.72, metalness: 0.04 });

  const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.card;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.backBg;
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = 'rgba(212,162,76,0.45)';
    ctx2d.lineWidth = 2;
    for (let y = 40; y < h - 36; y += 28) {
      for (let x = 40; x < w - 36; x += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, y - 10);
        ctx2d.lineTo(x + 10, y);
        ctx2d.lineTo(x, y + 10);
        ctx2d.lineTo(x - 10, y);
        ctx2d.closePath();
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.fill();
    drawSuit2D(ctx2d, w * 0.5, h * 0.5, 22, pal.backBg, suitSymbol);
  }, { width: 256, height: 384, roughness: 0.68, metalness: 0.08 });

  // 1. Primary Plinth Base & 4 Brass Ball Feet
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthBot * 0.96, 0],
    [L.rPlinthBot, 0.016 * S],
    [L.rPlinthBot * 0.94, 0.036 * S],
    [L.rPlinthTop * 1.06, 0.056 * S],
    [L.rPlinthTop * 0.98, 0.078 * S],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('holder_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.plinthBotY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = new THREE.TorusGeometry(L.rPlinthBot * 0.96, 0.010 * S, 8, 24);
  const plinthTrim = makeMesh('holder_plinth_ring', plinthTrimGeo, matBrass);
  plinthTrim.rotation.x = Math.PI / 2;
  plinthTrim.position.set(0, L.plinthBotY + 0.022 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = new THREE.SphereGeometry(L.rFoot, 12, 10);
  for (const [fIdx, fx, fz] of [
    ['fl', 0.125, 0.125], ['fr', -0.125, 0.125],
    ['bl', 0.125, -0.125], ['br', -0.125, -0.125]
  ]) {
    const foot = makeMesh(`holder_foot_${fIdx}`, footGeo, matBrass);
    foot.position.set(fx * S, L.rFoot, fz * S);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Sculpted 3D Suit Crest & Brass Rivets on Plinth Front
  const suitPts = suitSymbol === 'diamond'
    ? [[0, 0.030 * S], [0.022 * S, 0], [0, -0.030 * S], [-0.022 * S, 0]]
    : [
      [0, -0.028 * S], [0.026 * S, 0.002 * S], [0.024 * S, 0.022 * S],
      [0.010 * S, 0.028 * S], [0, 0.014 * S], [-0.010 * S, 0.028 * S],
      [-0.024 * S, 0.022 * S], [-0.026 * S, 0.002 * S]
    ];
  const suitCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(suitPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const suitCrest = markNamedPart(makeMesh('plinth_suit_crest', suitCrestGeo, matSuit));
  suitCrest.position.set(0, L.plinthBotY + L.plinthH * 0.56, L.rPlinthBot * 0.86);
  animGroup.add(suitCrest);
  suitCrestGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [sTag, sx] of [['l', 0.048 * S], ['r', -0.048 * S]]) {
    const stud = makeMesh(`plinth_rivet_${sTag}`, studGeo, matBrass);
    stud.position.set(sx, L.plinthBotY + L.plinthH * 0.56, L.rPlinthBot * 0.85);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 3. Turned Brass Candlestick Stem, Scalloped Bobeche & Candle Cup
  const stemGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.056 * S, -0.014 * S],
    [0.052 * S, 0.010 * S],
    [0.028 * S, 0.032 * S],
    [0.044 * S, 0.058 * S],
    [0.026 * S, 0.088 * S],
    [0.048 * S, L.stemH],
    [0, L.stemH]
  ], 18);
  const stemMesh = markNamedPart(makeMesh('candle_stem', stemGeo, matBrass));
  stemMesh.position.set(0, L.plinthTopY, L.candleZ);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const bobecheGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.044 * S, -0.006 * S],
    [L.rBobeche * 0.82, 0.006 * S],
    [L.rBobeche, 0.022 * S],
    [L.rBobeche * 0.94, 0.032 * S],
    [L.rCup * 1.15, 0.020 * S],
    [L.rCup, 0.054 * S],
    [L.rCup * 0.84, 0.054 * S],
    [L.rCup * 0.82, 0.018 * S],
    [0, 0.016 * S]
  ], 22);
  const bobecheMesh = markNamedPart(makeMesh('candle_bobeche', bobecheGeo, matBrass));
  bobecheMesh.position.set(0, L.bobecheY, L.candleZ);
  animGroup.add(bobecheMesh);
  bobecheGeo.dispose();

  const cupRingGeo = new THREE.TorusGeometry(L.rCup * 0.98, 0.006 * S, 8, 20);
  const cupRing = makeMesh('candle_cup_collar', cupRingGeo, matIron);
  cupRing.rotation.x = Math.PI / 2;
  cupRing.position.set(0, L.bobecheY + 0.046 * S, L.candleZ);
  animGroup.add(cupRing);
  cupRingGeo.dispose();

  // 4. Sculpted Melted-Edge Wax Pillar Candle, Wax Drips & Wick
  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle * 0.92, 0],
    [L.rCandle, 0.025 * S],
    [L.rCandle * 0.96, L.candleH * 0.50],
    [L.rCandle * 1.01, L.candleH * 0.90],
    [L.rCandle * 0.92, L.candleH],
    [L.rCandle * 0.56, L.candleH - 0.010 * S],
    [0, L.candleH - 0.012 * S]
  ], 20);
  const candleMesh = markNamedPart(makeMesh('wax_candle', candleGeo, matWax));
  candleMesh.position.set(0, L.candleBotY, L.candleZ);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripSpecs = [
    { ang: 0.35, len: L.candleH * 0.38, r: 0.0085 * S },
    { ang: 1.55, len: L.candleH * 0.24, r: 0.0075 * S },
    { ang: -0.95, len: L.candleH * 0.46, r: 0.0090 * S },
    { ang: 2.65, len: L.candleH * 0.30, r: 0.0072 * S }
  ];
  for (const [dIdx, d] of dripSpecs.entries()) {
    const dx = Math.sin(d.ang) * (L.rCandle * 0.97);
    const dz = Math.cos(d.ang) * (L.rCandle * 0.97);
    const dripGeo = makeTaperedTube([
      [dx * 0.96, L.candleTopY - 0.005 * S, L.candleZ + dz * 0.96],
      [dx * 1.04, L.candleTopY - d.len * 0.55, L.candleZ + dz * 1.04],
      [dx * 1.02, L.candleTopY - d.len, L.candleZ + dz * 1.02]
    ], [d.r * 0.65, d.r * 0.85, d.r * 1.25], 10, 8);
    animGroup.add(makeMesh(`wax_drip_${dIdx + 1}`, dripGeo, matWax));
    dripGeo.dispose();
  }

  for (const [pIdx, px, pz, pr] of [
    [1, 0.068, 0.025, 0.013], [2, -0.058, 0.042, 0.011], [3, 0.024, 0.072, 0.012]
  ]) {
    const poolGeo = makeSmoothBlob(pr * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleX: 1.2, scaleY: 0.38, scaleZ: 1.1, seed: pIdx + 3 });
    const pool = makeMesh(`wax_pool_${pIdx}`, poolGeo, matWax);
    pool.position.set(px * S, L.bobecheY + 0.024 * S, L.candleZ + pz * S);
    animGroup.add(pool);
    poolGeo.dispose();
  }

  const wickGeo = makeTaperedTube([
    [0, L.candleTopY - 0.014 * S, L.candleZ],
    [0.003 * S, L.candleTopY + 0.010 * S, L.candleZ + 0.002 * S],
    [0.005 * S, L.wickTopY, L.candleZ + 0.001 * S]
  ], [0.0042 * S, 0.0036 * S, 0.0028 * S], 8, 6);
  const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matIron));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  // 5. Beacon Core Flame Pivot (Inner Core + Translucent Outer Halo)
  const beaconCore = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0.004 * S, L.wickTopY - 0.004 * S, L.candleZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 2.4 }
  }));

  const flameCoreGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0.014 * S],
    [0.019 * S, 0.032 * S],
    [0.012 * S, 0.058 * S],
    [0.004 * S, 0.078 * S],
    [0, 0.086 * S]
  ], 14);
  const flameCoreMesh = markNamedPart(makeMesh('candle_flame_core', flameCoreGeo, matFlameCore, false));
  beaconCore.add(flameCoreMesh);
  flameCoreGeo.dispose();

  const flameHaloGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.024 * S, 0.016 * S],
    [0.030 * S, 0.042 * S],
    [0.018 * S, 0.080 * S],
    [0.006 * S, 0.106 * S],
    [0, 0.118 * S]
  ], 14);
  const flameHaloMesh = makeMesh('candle_flame_halo', flameHaloGeo, matFlameHalo, false);
  beaconCore.add(flameHaloMesh);
  flameHaloGeo.dispose();

  // 6. Hero Playing Card Backplate + Brass Frame + Front/Rear Decals + Retaining Claws
  const heroCardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.014 * S, 2, 2.35);
  const heroCardMesh = markNamedPart(makeMesh('hero_playing_card', heroCardGeo, matCard));
  heroCardMesh.position.set(0, L.cardBotY + L.cardH * 0.5, L.cardZ);
  animGroup.add(heroCardMesh);
  heroCardGeo.dispose();

  const heroFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.cardW + 0.018 * S, L.cardH + 0.018 * S, L.cardD - 0.006 * S, 0.016 * S, 2, 2.45
  ));
  const heroFrameMesh = makeMesh('hero_card_brass_frame', heroFrameGeo, matBrass);
  heroFrameMesh.position.set(0, L.cardBotY + L.cardH * 0.5, L.cardZ);
  animGroup.add(heroFrameMesh);
  heroFrameGeo.dispose();

  const matAceFace = makeCardFaceMat('mat_card_ace_face', 'A');
  mountSurfaceDecal('hero_card_face_decal', heroCardMesh, matAceFace, [L.cardW * 0.88, L.cardH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('hero_card_back_decal', heroCardMesh, matCardBackDecal, [L.cardW * 0.88, L.cardH * 0.90], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  for (const [cTag, cx] of [['l', L.cardW * 0.34], ['r', -L.cardW * 0.34]]) {
    const clip = makeMesh(`card_retaining_clip_${cTag}`, clipGeo, matBrass);
    clip.position.set(cx, L.plinthTopY + 0.018 * S, L.cardZ + 0.002 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.cardH * 0.58, 0.016 * S, 0.006 * S, 1, 2.8));
  const spineMesh = makeMesh('card_rear_brass_spine', spineGeo, matBrass);
  spineMesh.position.set(0, L.cardBotY + L.cardH * 0.30, L.cardZ - L.cardD * 0.5 - 0.004 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 7. Optional Fanned Companion Side Cards (cardFanCount === 3)
  if (L.cardFanCount >= 3) {
    const fanHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.042 * S, 0.012 * S, 1, 2.6));
    const fanHub = makeMesh('card_fan_hub', fanHubGeo, matBrass);
    fanHub.position.set(0, L.plinthTopY + 0.022 * S, L.cardZ - 0.022 * S);
    animGroup.add(fanHub);
    fanHubGeo.dispose();

    const sideW = L.cardW * 0.86;
    const sideH = L.cardH * 0.90;
    const sideD = 0.016 * S;
    const sideCardGeo = makeRoundedBox(sideW, sideH, sideD, 0.012 * S, 2, 2.35);
    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      sideW + 0.014 * S, sideH + 0.014 * S, sideD - 0.005 * S, 0.014 * S, 2, 2.45
    ));

    const sideConfigs = [
      { tag: 'l', sgn: 1, rank: 'K', matName: 'mat_card_king_face' },
      { tag: 'r', sgn: -1, rank: 'Q', matName: 'mat_card_queen_face' }
    ];
    for (const cfg of sideConfigs) {
      const sideGroup = new THREE.Group();
      sideGroup.name = `fan_card_group_${cfg.tag}`;
      sideGroup.position.set(cfg.sgn * 0.022 * S, L.cardBotY + 0.016 * S, L.cardZ - 0.026 * S);
      sideGroup.rotation.set(0, cfg.sgn * 0.14, -cfg.sgn * 0.36);
      animGroup.add(sideGroup);

      const sCard = markNamedPart(makeMesh(`fan_card_${cfg.tag}`, sideCardGeo, matCard));
      sCard.position.set(0, sideH * 0.5, 0);
      sideGroup.add(sCard);

      const sFrame = makeMesh(`fan_card_frame_${cfg.tag}`, sideFrameGeo, matBrass);
      sFrame.position.set(0, sideH * 0.5, 0);
      sideGroup.add(sFrame);

      const faceMat = makeCardFaceMat(cfg.matName, cfg.rank);
      mountSurfaceDecal(`fan_card_face_${cfg.tag}`, sCard, faceMat, [sideW * 0.88, sideH * 0.90], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: sideGroup
      });
      mountSurfaceDecal(`fan_card_back_${cfg.tag}`, sCard, matCardBackDecal, [sideW * 0.88, sideH * 0.90], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: sideGroup
      });
    }
    sideCardGeo.dispose();
    sideFrameGeo.dispose();
  }

  // 8. Chamberstick Finger-Loop Handle (+X Asymmetric Hero Accent)
  const handleLoopGeo = makeTaperedTube([
    [L.rPlinthTop * 0.84, L.plinthTopY - 0.012 * S, 0.012 * S],
    [L.rPlinthBot + 0.056 * S, L.plinthTopY + 0.048 * S, 0.012 * S],
    [L.rPlinthBot + 0.072 * S, L.plinthBotY + 0.044 * S, 0.012 * S],
    [L.rPlinthBot * 0.88, L.plinthBotY + 0.022 * S, 0.012 * S]
  ], [0.012 * S, 0.013 * S, 0.012 * S, 0.011 * S], 18, 10, { profile: 'strap', aspect: 1.45 });
  const handleLoop = markNamedPart(makeMesh('chamberstick_handle', handleLoopGeo, matBrass));
  animGroup.add(handleLoop);
  handleLoopGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.042 * S, 0.006 * S, 1, 2.4));
  const thumbRest = makeMesh('handle_thumb_rest', thumbRestGeo, matBrass);
  thumbRest.position.set(L.rPlinthBot + 0.036 * S, L.plinthTopY + 0.052 * S, 0.012 * S);
  thumbRest.rotation.z = -0.35;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  // 9. Optional Brass Snuffer Hook Arm & Hanging Snuffer Bell (-X Side)
  if (L.hasSnufferStand) {
    const hookTipX = -(L.rPlinthBot + 0.052 * S);
    const hookTipY = L.plinthTopY + 0.195 * S;
    const snufferArmGeo = makeTaperedTube([
      [-(L.rPlinthTop * 0.82), L.plinthTopY - 0.010 * S, 0.018 * S],
      [-(L.rPlinthBot + 0.022 * S), L.plinthTopY + 0.075 * S, 0.018 * S],
      [-(L.rPlinthBot + 0.042 * S), L.plinthTopY + 0.175 * S, 0.018 * S],
      [hookTipX, hookTipY, 0.018 * S]
    ], [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 18, 8);
    const snufferArm = markNamedPart(makeMesh('snuffer_hook_arm', snufferArmGeo, matBrass));
    animGroup.add(snufferArm);
    snufferArmGeo.dispose();

    const hookRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 12);
    const hookRing = makeMesh('snuffer_hook_ring', hookRingGeo, matIron);
    hookRing.position.set(hookTipX, hookTipY - 0.014 * S, 0.018 * S);
    animGroup.add(hookRing);
    hookRingGeo.dispose();

    const bellTopY = hookTipY - 0.042 * S;
    makeStrutBetween('snuffer_chain_link', [hookTipX, hookTipY - 0.022 * S, 0.018 * S], [hookTipX, bellTopY, 0.018 * S], 0.0038 * S, matIron, {
      embed: 0.006 * S, parent: animGroup
    });

    const bellGeo = makeLatheProfile([
      [0, -0.068 * S],
      [0.032 * S, -0.068 * S],
      [0.036 * S, -0.060 * S],
      [0.024 * S, -0.028 * S],
      [0.012 * S, -0.004 * S],
      [0, 0]
    ], 16);
    const bellMesh = markNamedPart(makeMesh('snuffer_bell', bellGeo, matBrass));
    bellMesh.position.set(hookTipX, bellTopY, 0.018 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const finialMesh = makeMesh('snuffer_bell_finial', finialGeo, matBrass);
    finialMesh.position.set(hookTipX, bellTopY + 0.004 * S, 0.018 * S);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 10. Sockets & Analytical Collider
  addSocket('top_stack', beaconCore, [0, 0.118 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.075 * S, L.plinthTopY, 0.105 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_card_candle_holder',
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