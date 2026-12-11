// Asset: oversized_birthday_candle | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi party pillar candle with scalloped brass saucer, spiral stripes, wax drips, optional frosting collar, gift ribbon bow, and day/night flame core.
export const meta = {
  id: 'oversized_birthday_candle',
  name: 'Oversized Birthday Candle',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'festive_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'birthday', 'candle', 'party', 'celebration', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Flame tip anchor for sparkle, ember, or wish-smoke VFX',
    front_entry: 'Front floor approach anchor facing +Z for celebratory props',
    top_stack: 'Saucer rim shelf anchor for small party favors or gift boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'berry_cream',
      options: ['berry_cream', 'mint_confetti', 'royal_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    candleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.10,
      max: 2.10,
      step: 0.10
    },
    hasFrostingCollar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGiftRibbon: {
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
      label: 'Berry Cream Hero',
      values: { colorway: 'berry_cream', accentColor: '', candleHeight: 1.55, hasFrostingCollar: true, hasGiftRibbon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cupcake Candle',
      values: { colorway: 'mint_confetti', accentColor: '', candleHeight: 1.10, hasFrostingCollar: false, hasGiftRibbon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Jubilee Pillar',
      values: { colorway: 'royal_gold', accentColor: '', candleHeight: 2.10, hasFrostingCollar: true, hasGiftRibbon: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Wish Glow',
      values: { colorway: 'royal_gold', accentColor: '#FF9E2C', candleHeight: 1.65, hasFrostingCollar: true, hasGiftRibbon: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Ribboned Taper',
      values: { colorway: 'mint_confetti', accentColor: '#FF3B6B', candleHeight: 1.90, hasFrostingCollar: false, hasGiftRibbon: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'party_gift_box',
    'layered_birthday_cake',
    'festive_balloon_bunch',
    'holiday_confetti_cannon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['berry_cream', 'mint_confetti', 'royal_gold'], 'berry_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const candleHeight = clamp(options.candleHeight, 1.10, 2.10, 1.55);
  const hasFrostingCollar = options.hasFrostingCollar !== undefined ? Boolean(options.hasFrostingCollar) : true;
  const hasGiftRibbon = options.hasGiftRibbon !== undefined ? Boolean(options.hasGiftRibbon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, candleHeight, hasFrostingCollar, hasGiftRibbon, nightMode, scale: scaleVal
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
    berry_cream: {
      wax: '#FFF4E6',
      stripeA: '#FF4F79',
      stripeB: '#FFB703',
      frosting: '#FFF8F0',
      ribbon: '#E63956',
      saucer: '#FFE0B5',
      brass: '#D4A24C',
      flame: '#FF9E2C',
      flameCore: '#FFF3B0',
      sprinkles: ['#FF4F79', '#00B4D8', '#FFB703', '#56A846']
    },
    mint_confetti: {
      wax: '#E8FFF5',
      stripeA: '#2EC4B6',
      stripeB: '#FF6B9D',
      frosting: '#FFFFFF',
      ribbon: '#FF6B9D',
      saucer: '#D7F3EA',
      brass: '#D9AE5B',
      flame: '#FF9E2C',
      flameCore: '#FFF6CC',
      sprinkles: ['#FF6B9D', '#FFD166', '#2EC4B6', '#8338EC']
    },
    royal_gold: {
      wax: '#FFF6DC',
      stripeA: '#2F6FD6',
      stripeB: '#E6B84C',
      frosting: '#FFFBF2',
      ribbon: '#C93B4B',
      saucer: '#2E4369',
      brass: '#E0B24C',
      flame: '#FF9E2C',
      flameCore: '#FFF5B8',
      sprinkles: ['#E6B84C', '#2F6FD6', '#C93B4B', '#FF9E2C']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.berry_cream;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const footH = 0.042 * S;
  const saucerH = 0.14 * S;
  const plinthTopY = footH + saucerH;
  const rSaucerBase = 0.34 * S;
  const rSaucerOuter = 0.44 * S;
  const rWaxBase = 0.215 * S;
  const rWaxTop = 0.195 * S;
  const waxBotY = plinthTopY - 0.018 * S;
  const waxH = candleHeight * S;
  const waxTopY = waxBotY + waxH;
  const wickH = 0.095 * S;
  const flameBaseY = waxTopY + wickH * 0.72;
  const flameH = 0.34 * S;
  const rFlame = 0.092 * S;
  const rMedallion = 0.068 * S;
  const ribbonY = waxBotY + waxH * 0.30;

  const L = strictLayout({
    S, footH, saucerH, plinthTopY, rSaucerBase, rSaucerOuter,
    rWaxBase, rWaxTop, waxBotY, waxH, waxTopY,
    wickH, flameBaseY, flameH, rFlame, rMedallion, ribbonY,
    hasFrostingCollar, hasGiftRibbon
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02, aoMode: 'warm', aoBottom: 0.84, aoTop: 1.0
  });
  const matWaxPool = makeMat('mat_candle_wax_pool', 'primary_surface', {
    color: pal.wax, roughness: 0.22, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 0.38 : 0.08,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.08,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matStripeA = makeMat('mat_candle_stripe_a', 'secondary_trim', {
    color: pal.stripeA, roughness: 0.36, metalness: 0.04
  });
  const matStripeB = makeMat('mat_candle_stripe_b', 'secondary_trim', {
    color: pal.stripeB, roughness: 0.36, metalness: 0.04
  });
  const matSaucer = makeMat('mat_holder_saucer', 'primary_surface', {
    color: pal.saucer, roughness: 0.42, metalness: 0.05, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_holder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrosting = makeMat('mat_frosting_cream', 'primary_surface', {
    color: pal.frosting, roughness: 0.84, metalness: 0.01, aoMode: 'warm'
  });
  const matRibbon = makeMat('mat_gift_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matWick = makeMat('mat_candle_wick', 'secondary_trim', {
    color: '#2B2624', roughness: 0.90, metalness: 0.02
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.flameCore, roughness: 0.14, metalness: 0.05,
    emissive: pal.flameCore, emissiveIntensity: nightMode ? 1.65 : 0.72,
    dayEmissive: pal.flameCore, dayEmissiveIntensity: 0.72,
    nightEmissive: pal.flameCore, nightEmissiveIntensity: 1.65
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.0,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.58,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.58,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSprinkles = pal.sprinkles.map((hex, i) => makeMat(`mat_sprinkle_${i + 1}`, 'secondary_trim', {
    color: hex, roughness: 0.24, metalness: 0.04
  }));

  const matMedallionDecal = makeCanvasDecal('mat_birthday_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF4F79';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? w * 0.18 : w * 0.08;
      const px = cx + Math.cos(ang) * rad;
      const py = cy - h * 0.15 + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3A2820';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HAPPY', cx, cy + h * 0.10, w * 0.68);
    ctx2d.fillStyle = '#D93B58';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('B-DAY', cx, cy + h * 0.26, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.berry_cream;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_candle_wax_pool) {
      matByName.mat_candle_wax_pool.color.set(p.wax);
      setDayEmissive(matByName.mat_candle_wax_pool, fHex, 0.08);
      setNightEmissive(matByName.mat_candle_wax_pool, fHex, 0.38);
    }
    if (matByName.mat_candle_stripe_a) matByName.mat_candle_stripe_a.color.set(p.stripeA);
    if (matByName.mat_candle_stripe_b) matByName.mat_candle_stripe_b.color.set(p.stripeB);
    if (matByName.mat_holder_saucer) matByName.mat_holder_saucer.color.set(p.saucer);
    if (matByName.mat_holder_brass) matByName.mat_holder_brass.color.set(p.brass);
    if (matByName.mat_frosting_cream) matByName.mat_frosting_cream.color.set(p.frosting);
    if (matByName.mat_gift_ribbon) matByName.mat_gift_ribbon.color.set(p.ribbon);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.flameCore);
      setDayEmissive(matByName.mat_flame_core, p.flameCore, 0.72);
      setNightEmissive(matByName.mat_flame_core, p.flameCore, 1.65);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.58);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.45);
    }
    p.sprinkles.forEach((hex, idx) => {
      const m = matByName[`mat_sprinkle_${idx + 1}`];
      if (m) m.color.set(hex);
    });
  });

  // 1. Scalloped Pedestal Saucer + Brass Rim & Feet
  const saucerProfile = [
    [0, 0],
    [L.rSaucerBase * 0.88, 0],
    [L.rSaucerBase, 0.022 * S],
    [L.rSaucerBase * 0.94, 0.055 * S],
    [L.rSaucerOuter * 0.96, L.saucerH * 0.68],
    [L.rSaucerOuter, L.saucerH * 0.92],
    [L.rSaucerOuter * 0.94, L.saucerH],
    [L.rSaucerOuter * 0.76, L.saucerH * 0.82],
    [L.rWaxBase * 1.15, L.saucerH * 0.86],
    [0, L.saucerH * 0.86]
  ];
  const saucerGeo = makeLatheProfile(saucerProfile, lodSeg(24, 16));
  const saucerMesh = markNamedPart(makeMesh('candle_saucer', saucerGeo, matSaucer));
  saucerMesh.position.set(0, L.footH, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rSaucerOuter * 0.975, 0.017 * S, 8, lodSeg(24, 16)));
  const rimMesh = markNamedPart(makeMesh('candle_saucer_rim', rimGeo, matBrass));
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.set(0, L.footH + L.saucerH * 0.94, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.048 * S, L.footH * 0.48], [0.038 * S, L.footH * 1.15], [0, L.footH * 1.15]
  ], 10));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const foot = makeMesh(`candle_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(ang) * (L.rSaucerBase * 0.78), 0, Math.sin(ang) * (L.rSaucerBase * 0.78));
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Birthday Medallion + Rear Brass Clasp (Front & Back-3/4 Polish)
  const medPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
  }
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }));
  const medMesh = markNamedPart(makeMesh('candle_medallion_disc', medGeo, matBrass));
  medMesh.position.set(0, L.footH + L.saucerH * 0.52, L.rSaucerOuter * 0.92);
  animGroup.add(medMesh);
  medGeo.dispose();

  mountSurfaceDecal('candle_medallion_decal', medMesh, matMedallionDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.028 * S, 0.010 * S, 2, smoothVal));
  const rearClasp = markNamedPart(makeMesh('candle_rear_clasp', rearClaspGeo, matBrass));
  rearClasp.position.set(0, L.footH + L.saucerH * 0.52, -L.rSaucerOuter * 0.91);
  animGroup.add(rearClasp);
  rearClaspGeo.dispose();

  // 2. Oversized Tapered Wax Column + Concave Melted Wax Pool
  const evalWaxR = (y, t) => L.rWaxBase + (L.rWaxTop - L.rWaxBase) * t;
  const waxProfile = [
    [0, 0],
    [L.rWaxBase * 0.96, 0],
    [L.rWaxBase * 1.02, 0.04 * S],
    [L.rWaxBase, 0.12 * S],
    [(L.rWaxBase + L.rWaxTop) * 0.5, L.waxH * 0.52],
    [L.rWaxTop * 1.01, L.waxH * 0.92],
    [L.rWaxTop * 1.03, L.waxH * 0.98],
    [L.rWaxTop * 0.92, L.waxH * 1.015],
    [L.rWaxTop * 0.72, L.waxH * 0.975],
    [L.rWaxTop * 0.35, L.waxH * 0.955],
    [0, L.waxH * 0.955]
  ];
  const waxGeo = makeLatheProfile(waxProfile, lodSeg(24, 16));
  const waxMesh = markNamedPart(makeMesh('candle_wax_column', waxGeo, matWax));
  waxMesh.position.set(0, L.waxBotY, 0);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  const poolGeo = makeLatheProfile([
    [0, 0], [L.rWaxTop * 0.76, 0], [L.rWaxTop * 0.74, 0.016 * S], [0, 0.012 * S]
  ], 18);
  const poolMesh = markNamedPart(makeMesh('candle_wax_pool', poolGeo, matWaxPool));
  poolMesh.position.set(0, L.waxTopY - 0.042 * S, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  // 3. Intertwined Birthday Spiral Stripes (wrapRibbonOnSurface)
  const stripeY0 = L.waxBotY + 0.045 * S;
  const stripeY1 = L.waxTopY - 0.085 * S;
  const stripeTurns = Math.max(1.5, L.waxH / (0.68 * S));
  const stripeAGeo = wrapRibbonOnSurface(evalWaxR, stripeY0, stripeY1, {
    turns: stripeTurns, samples: lodSeg(56, 36), thickness: 0.013 * S, width: 0.068 * S, embed: 0.005 * S, startDeg: 0, profile: 'strap'
  });
  const stripeAMesh = markNamedPart(makeMesh('candle_spiral_stripe_1', stripeAGeo, matStripeA));
  animGroup.add(stripeAMesh);
  stripeAGeo.dispose();

  const stripeBGeo = wrapRibbonOnSurface(evalWaxR, stripeY0, stripeY1, {
    turns: stripeTurns, samples: lodSeg(56, 36), thickness: 0.012 * S, width: 0.042 * S, embed: 0.005 * S, startDeg: 180, profile: 'strap'
  });
  const stripeBMesh = markNamedPart(makeMesh('candle_spiral_stripe_2', stripeBGeo, matStripeB));
  animGroup.add(stripeBMesh);
  stripeBGeo.dispose();

  // 4. Sculpted Organic Wax Drips (360-degree Asymmetric Coverage)
  const dripSpecs = [
    { deg: 18, len: 0.34, r: 0.024 },
    { deg: 76, len: 0.22, r: 0.020 },
    { deg: 142, len: 0.38, r: 0.025 },
    { deg: 205, len: 0.26, r: 0.021 },
    { deg: 268, len: 0.31, r: 0.023 },
    { deg: 325, len: 0.19, r: 0.019 }
  ];
  const dropGeo = makeLatheProfile([
    [0, -0.026 * S], [0.018 * S, -0.018 * S], [0.024 * S, 0], [0.015 * S, 0.024 * S], [0, 0.036 * S]
  ], 10);

  dripSpecs.forEach((d, idx) => {
    const ang = (d.deg * Math.PI) / 180;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const dripLen = d.len * S;
    const rTop = L.rWaxTop * 0.99;
    const rEnd = L.rWaxTop + (L.rWaxBase - L.rWaxTop) * Math.min(0.45, dripLen / L.waxH);
    const pts = [
      [ca * (rTop - 0.018 * S), L.waxTopY + 0.005 * S, sa * (rTop - 0.018 * S)],
      [ca * (rTop + 0.006 * S), L.waxTopY - 0.020 * S, sa * (rTop + 0.006 * S)],
      [ca * (rEnd + 0.008 * S), L.waxTopY - dripLen * 0.55, sa * (rEnd + 0.008 * S)],
      [ca * (rEnd + 0.011 * S), L.waxTopY - dripLen, sa * (rEnd + 0.011 * S)]
    ];
    const dripGeo = makeTaperedTube(pts, [d.r * 0.95 * S, d.r * 0.78 * S, d.r * 0.72 * S, d.r * 1.08 * S], 12, 8);
    animGroup.add(makeMesh(`candle_wax_drip_${idx + 1}`, dripGeo, matWax));
    dripGeo.dispose();

    const drop = makeMesh(`candle_drip_drop_${idx + 1}`, dropGeo, matWax);
    drop.position.set(ca * (rEnd + 0.011 * S), L.waxTopY - dripLen - 0.004 * S, sa * (rEnd + 0.011 * S));
    animGroup.add(drop);
  });
  dropGeo.dispose();

  // 5. Optional Frosting Collar + Rainbow Sprinkles (Structure Knob)
  if (L.hasFrostingCollar) {
    const puffGeo = makeSmoothBlob(0.072 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.15, seed: 19
    });
    const puffRingR = L.rWaxBase + 0.044 * S;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      const puff = makeMesh(`candle_frosting_puff_${i + 1}`, puffGeo, matFrosting);
      puff.position.set(Math.cos(a) * puffRingR, L.plinthTopY + 0.032 * S, Math.sin(a) * puffRingR);
      puff.rotation.set((rand() - 0.5) * 0.12, a, (rand() - 0.5) * 0.12);
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const sprinkleGeo = makeRoundedBox(0.016 * S, 0.042 * S, 0.016 * S, 0.007 * S, 1, 2.2);
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10 + 0.18;
      const spR = puffRingR + 0.034 * S;
      const sp = makeMesh(`candle_sprinkle_${i + 1}`, sprinkleGeo, matSprinkles[i % matSprinkles.length]);
      sp.position.set(Math.cos(a) * spR, L.plinthTopY + 0.068 * S + (i % 2) * 0.014 * S, Math.sin(a) * spR);
      sp.rotation.set(0.45 + (rand() - 0.5) * 0.5, a, 0.65 + (rand() - 0.5) * 0.6);
      animGroup.add(sp);
    }
    sprinkleGeo.dispose();
  }

  // 6. Optional Festive Gift Ribbon & Asymmetric 3D Bow (Structure Knob)
  if (L.hasGiftRibbon) {
    const rAtRibbon = evalWaxR(L.ribbonY, 0.30);
    const bandGeo = makeLatheProfile([
      [rAtRibbon - 0.004 * S, -0.042 * S],
      [rAtRibbon + 0.016 * S, -0.042 * S],
      [rAtRibbon + 0.020 * S, 0],
      [rAtRibbon + 0.016 * S, 0.042 * S],
      [rAtRibbon - 0.004 * S, 0.042 * S]
    ], lodSeg(24, 16));
    const bandMesh = markNamedPart(makeMesh('candle_ribbon_band', bandGeo, matRibbon));
    bandMesh.position.set(0, L.ribbonY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const bowAng = 0.42;
    const bowGroup = new THREE.Group();
    bowGroup.name = 'candle_bow_anchor';
    bowGroup.position.set(Math.sin(bowAng) * (rAtRibbon + 0.018 * S), L.ribbonY, Math.cos(bowAng) * (rAtRibbon + 0.018 * S));
    bowGroup.rotation.y = bowAng;
    animGroup.add(bowGroup);

    const knotGeo = makeRoundedBox(0.056 * S, 0.054 * S, 0.046 * S, 0.016 * S, 2, smoothVal);
    const knotMesh = markNamedPart(makeMesh('candle_ribbon_knot', knotGeo, matRibbon));
    bowGroup.add(knotMesh);
    knotGeo.dispose();

    for (const sgn of [-1, 1]) {
      const loopPts = [
        [0, 0, 0],
        [sgn * 0.075 * S, 0.052 * S, 0.036 * S],
        [sgn * 0.128 * S, 0.018 * S, 0.044 * S],
        [sgn * 0.088 * S, -0.034 * S, 0.026 * S],
        [0, -0.008 * S, 0]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.018 * S, 0.028 * S, 0.032 * S, 0.024 * S, 0.016 * S], 14, 8, { profile: 'ribbon', aspect: 0.42 });
      bowGroup.add(makeMesh(`candle_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon));
      loopGeo.dispose();

      const tailPts = [
        [sgn * 0.012 * S, -0.012 * S, 0.012 * S],
        [sgn * 0.042 * S, -0.085 * S, 0.030 * S],
        [sgn * 0.068 * S, -0.175 * S, 0.020 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.020 * S, 0.026 * S, 0.032 * S], 10, 6, { profile: 'ribbon', aspect: 0.30 });
      bowGroup.add(makeMesh(`candle_bow_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRibbon));
      tailGeo.dispose();
    }
  }

  // 7. Braided Wick + Zeroed Energy Core Pivot & Volumetric Stylized Flame
  const wickPts = [
    [0, L.waxTopY - 0.045 * S, 0],
    [0.004 * S, L.waxTopY + L.wickH * 0.35, 0.005 * S],
    [0.012 * S, L.waxTopY + L.wickH, 0.010 * S]
  ];
  const wickGeo = makeTaperedTube(wickPts, [0.016 * S, 0.013 * S, 0.010 * S], 10, 8);
  const wickMesh = markNamedPart(makeMesh('candle_wick', wickGeo, matWick));
  animGroup.add(wickMesh);
  wickGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-20, 20], z: [-12, 12] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.6, swayAmpDeg: 4.5, swayHz: 2.2 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.58, L.flameH * 0.08],
    [L.rFlame, L.flameH * 0.28],
    [L.rFlame * 0.84, L.flameH * 0.52],
    [L.rFlame * 0.42, L.flameH * 0.78],
    [L.rFlame * 0.14, L.flameH * 0.94],
    [0, L.flameH]
  ], lodSeg(18, 12));
  const flamePair = makeVolumetricShellPair('candle_flame', flameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.62,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(flamePair.group);
  flameGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('vfx_emitter', corePivot, [0, L.flameH * 0.62, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rSaucerOuter + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.rWaxBase + 0.09 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(saucerMesh, {
    name: 'col_candle_saucer',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(waxMesh, {
    name: 'col_candle_column',
    type: 'capsule',
    axis: 'y',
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