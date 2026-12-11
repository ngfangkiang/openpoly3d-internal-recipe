// Asset: bath_mat | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'bath_mat',
  name: 'Plush Bath Mat',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bathroom_textile', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['bathroom', 'bath_mat', 'rug', 'interior', 'textile', 'spa', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of bath mat surface for placing slippers, scale, or small bathroom props',
    front_entry: 'Front floor edge facing +Z for aligning alongside a bathtub or vanity'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spa_sage',
      options: ['spa_sage', 'coastal_blue', 'peach_blossom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.10,
      step: 0.04
    },
    hasCornerTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpaAccessories: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Spa Bath Mat',
      values: { colorway: 'spa_sage', accentColor: '', matWidth: 0.86, hasCornerTassels: true, hasSpaAccessories: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Mat',
      values: { colorway: 'coastal_blue', accentColor: '', matWidth: 0.66, hasCornerTassels: false, hasSpaAccessories: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Blossom Spa Mat',
      values: { colorway: 'peach_blossom', accentColor: '', matWidth: 1.10, hasCornerTassels: true, hasSpaAccessories: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Candlelit Spa',
      values: { colorway: 'coastal_blue', accentColor: '#FF9E2C', matWidth: 0.90, hasCornerTassels: true, hasSpaAccessories: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Fringed Peach Mat',
      values: { colorway: 'peach_blossom', accentColor: '#00E5FF', matWidth: 0.96, hasCornerTassels: true, hasSpaAccessories: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_bath_caddy',
    'ceramic_soap_dispenser',
    'woven_laundry_hamper',
    'bathroom_vanity_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spa_sage', 'coastal_blue', 'peach_blossom'], 'spa_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.66, 1.10, 0.86);
  const hasCornerTassels = options.hasCornerTassels !== undefined ? Boolean(options.hasCornerTassels) : true;
  const hasSpaAccessories = options.hasSpaAccessories !== undefined ? Boolean(options.hasSpaAccessories) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasCornerTassels, hasSpaAccessories, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    spa_sage:      { chenille: '#89A894', border: '#E8DFCF', stripe: '#5E7C6B', backing: '#4B4F54', leather: '#8C6239', brass: '#D4A24C', towel: '#F4EDE1', ceramic: '#FFF8EC', pebble: '#4B525C', glow: '#FF9E2C' },
    coastal_blue:  { chenille: '#5C8EB8', border: '#EEF3F7', stripe: '#2F5C85', backing: '#3C434D', leather: '#7A5434', brass: '#C7CFD9', towel: '#E4EEF5', ceramic: '#F5FAFF', pebble: '#46505C', glow: '#FF9E2C' },
    peach_blossom: { chenille: '#E4A193', border: '#FFF3E8', stripe: '#C46D63', backing: '#52494B', leather: '#946646', brass: '#E2B45A', towel: '#FFF6EE', ceramic: '#FFF9F5', pebble: '#5B5359', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.spa_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const matW = matWidth * S;
  const matD = Math.max(0.46, matWidth * 0.64) * S;
  const backingH = 0.008 * S;
  const padH = 0.024 * S;
  const borderH = 0.016 * S;
  const borderW = 0.062 * S;
  const padTopY = backingH + padH - 0.002 * S;
  const tuftH = 0.020 * S;
  const topSurfaceY = padTopY + tuftH - 0.004 * S;
  const rRivet = 0.009 * S;
  const rTassel = 0.015 * S;
  const rTowel = 0.044 * S;
  const towelLen = 0.22 * S;
  const rDish = 0.068 * S;
  const rCandle = 0.032 * S;
  const candleH = 0.048 * S;

  const L = strictLayout({
    S, matW, matD, backingH, padH, borderH, borderW, padTopY, tuftH, topSurfaceY,
    rRivet, rTassel, rTowel, towelLen, rDish, rCandle, candleH,
    hasCornerTassels, hasSpaAccessories
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'none');

  const matChenille = makeMat('mat_bath_chenille', 'cloth_accent', {
    color: pal.chenille, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', weathering: weatherVal
  });
  const matBorder = makeMat('mat_bath_border', 'primary_surface', {
    color: pal.border, roughness: 0.84, metalness: 0.0, microKind: 'cloth', weathering: weatherVal
  });
  const matStripe = makeMat('mat_bath_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBacking = makeMat('mat_bath_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_bath_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBrass = makeMat('mat_bath_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTowel = makeMat('mat_bath_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_bath_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.14, metalness: 0.08
  });
  const matPebble = makeMat('mat_bath_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.34, metalness: 0.06
  });
  const matGlow = makeMat('mat_bath_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spa_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bath_chenille) matByName.mat_bath_chenille.color.set(p.chenille);
    if (matByName.mat_bath_border) matByName.mat_bath_border.color.set(p.border);
    if (matByName.mat_bath_stripe) matByName.mat_bath_stripe.color.set(p.stripe);
    if (matByName.mat_bath_backing) matByName.mat_bath_backing.color.set(p.backing);
    if (matByName.mat_bath_leather) matByName.mat_bath_leather.color.set(p.leather);
    if (matByName.mat_bath_brass) matByName.mat_bath_brass.color.set(p.brass);
    if (matByName.mat_bath_towel) matByName.mat_bath_towel.color.set(p.towel);
    if (matByName.mat_bath_ceramic) matByName.mat_bath_ceramic.color.set(p.ceramic);
    if (matByName.mat_bath_pebble) matByName.mat_bath_pebble.color.set(p.pebble);
    if (matByName.mat_bath_glow) {
      matByName.mat_bath_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bath_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bath_glow, gHex, 1.55);
    }
  });

  const backingGeo = makeRoundedBox(L.matW - 0.022 * S, L.backingH, L.matD - 0.022 * S, 0.004 * S, 2, smoothVal);
  const backingMesh = markNamedPart(makeMesh('mat_rubber_backing', backingGeo, matBacking));
  backingMesh.position.set(0, L.backingH * 0.5, 0);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const padGeo = makeRoundedBox(L.matW, L.padH, L.matD, 0.011 * S, 2, smoothVal);
  const padMesh = markNamedPart(makeMesh('mat_base_pad', padGeo, matBorder));
  padMesh.position.set(0, L.backingH + L.padH * 0.5 - 0.002 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const frameW = L.matW - 0.018 * S;
  const frameD = L.matD - 0.018 * S;
  const borderGeo = makeRecessedPanel(frameW, L.borderH, frameD, L.borderW, L.borderH * 0.65, 0.006 * S, { upAxis: '+y' });
  const borderMesh = markNamedPart(makeMesh('mat_border_frame', borderGeo, matBorder));
  borderMesh.position.set(0, L.padTopY + L.borderH * 0.5 - 0.006 * S, 0);
  animGroup.add(borderMesh);
  borderGeo.dispose();

  const stripeGeo = makeRoundedBox(frameW - L.borderW * 1.45, 0.008 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [sTag, sz] of [['front', 1], ['back', -1]]) {
    const stripe = markNamedPart(makeMesh(`mat_stripe_${sTag}`, stripeGeo, matStripe));
    stripe.position.set(0, L.padTopY + L.borderH - 0.004 * S, sz * (frameD * 0.5 - L.borderW * 0.5));
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  const cornerGeo = makeRoundedBox(L.borderW * 0.78, 0.012 * S, L.borderW * 0.78, 0.005 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cap = makeMesh(`mat_corner_cap_${cTag}`, cornerGeo, matStripe);
      cap.position.set(
        sx * (frameW * 0.5 - L.borderW * 0.5),
        L.padTopY + L.borderH - 0.005 * S,
        sz * (frameD * 0.5 - L.borderW * 0.5)
      );
      animGroup.add(cap);
    }
  }
  cornerGeo.dispose();

  const innerW = frameW - L.borderW * 2.15;
  const innerD = frameD - L.borderW * 2.15;
  const cols = 4;
  const rows = 3;
  const cellW = innerW / cols;
  const cellD = innerD / rows;
  const tuftGeo = makeRoundedBox(cellW * 0.86, L.tuftH, cellD * 0.84, Math.min(cellW, cellD) * 0.14, 2, 2.2);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c + 1;
      const tx = -innerW * 0.5 + (c + 0.5) * cellW;
      const tz = -innerD * 0.5 + (r + 0.5) * cellD;
      const jitterH = (rand() - 0.5) * 0.0022 * S;
      const tuft = makeMesh(`mat_chenille_tuft_${idx}`, tuftGeo, matChenille);
      tuft.position.set(tx, L.padTopY + L.tuftH * 0.5 - 0.005 * S + jitterH, tz);
      tuft.rotation.set((rand() - 0.5) * 0.035, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.035);
      animGroup.add(tuft);
    }
  }
  tuftGeo.dispose();

  const tagW = 0.082 * S;
  const tagD = 0.044 * S;
  const tagH = 0.008 * S;
  const tagX = -frameW * 0.5 + L.borderW * 1.18;
  const tagZ = frameD * 0.5 - L.borderW * 0.5;
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.6));
  const tagMesh = markNamedPart(makeMesh('mat_leather_tag', tagGeo, matLeather));
  tagMesh.position.set(tagX, L.padTopY + L.borderH + 0.002 * S, tagZ);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRivet, 0], [L.rRivet, 0.0045 * S], [L.rRivet * 0.72, 0.0075 * S], [0, 0.0085 * S]
  ], 10));
  const rivetMesh = markNamedPart(makeMesh('mat_tag_rivet', rivetGeo, matBrass));
  rivetMesh.position.set(tagX - tagW * 0.34, L.padTopY + L.borderH + 0.003 * S, tagZ);
  animGroup.add(rivetMesh);
  rivetGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_bath_tag_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFCF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5EBDC';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPA', w * 0.58, h * 0.52, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });
  mountSurfaceDecal('mat_tag_emblem', tagMesh, matTagDecal, [tagW * 0.86, tagD * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const [lTag, sx] of [['l', 1], ['r', -1]]) {
    const lx = sx * (L.matW * 0.24);
    const loopPts = [
      [lx - 0.018 * S, L.backingH + L.padH * 0.5, -L.matD * 0.5 + 0.016 * S],
      [lx - 0.014 * S, L.backingH + L.padH * 0.52, -L.matD * 0.5 - 0.022 * S],
      [lx, L.backingH + L.padH * 0.55, -L.matD * 0.5 - 0.032 * S],
      [lx + 0.014 * S, L.backingH + L.padH * 0.52, -L.matD * 0.5 - 0.022 * S],
      [lx + 0.018 * S, L.backingH + L.padH * 0.5, -L.matD * 0.5 + 0.016 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.006 * S, 10, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
    const loopMesh = markNamedPart(makeMesh(`mat_hang_loop_${lTag}`, loopGeo, matStripe));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  if (L.hasCornerTassels) {
    const tasselGeo = makeLatheProfile([
      [0, 0],
      [L.rTassel * 0.45, 0.006 * S],
      [L.rTassel, 0.022 * S],
      [L.rTassel * 0.86, 0.048 * S],
      [L.rTassel * 0.36, 0.068 * S],
      [0, 0.072 * S]
    ], 10);
    const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rTassel * 0.68, 0], [L.rTassel * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 8));
    const zFracs = [-0.32, 0.0, 0.32];
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      for (const [ti, zf] of zFracs.entries()) {
        const tz = zf * L.matD;
        const baseX = sx * (L.matW * 0.5 - 0.012 * S);
        const knot = makeMesh(`mat_tassel_knot_${sideTag}_${ti + 1}`, knotGeo, matStripe);
        knot.position.set(baseX, L.rTassel, tz);
        knot.rotation.z = -sx * Math.PI * 0.5;
        const bulb = makeMesh(`mat_tassel_bulb_${sideTag}_${ti + 1}`, tasselGeo, matBorder);
        bulb.position.set(baseX + sx * 0.008 * S, L.rTassel, tz);
        bulb.rotation.z = -sx * Math.PI * 0.5;
        bulb.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(knot, bulb);
      }
    }
    tasselGeo.dispose();
    knotGeo.dispose();
  }

  if (L.hasSpaAccessories) {
    const accY = L.topSurfaceY - 0.006 * S;
    const towelX = L.matW * 0.25;
    const towelZ = -L.matD * 0.14;

    const towelOuterGeo = makeLatheProfile([
      [0, 0], [L.rTowel, 0], [L.rTowel, L.towelLen], [0, L.towelLen]
    ], 14);
    const towelCoreGeo = makeLatheProfile([
      [0, 0], [L.rTowel * 0.66, 0], [L.rTowel * 0.66, L.towelLen + 0.006 * S], [0, L.towelLen + 0.006 * S]
    ], 12);
    const bandGeo = makeLatheProfile([
      [0, 0], [L.rTowel + 0.004 * S, 0], [L.rTowel + 0.004 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);

    const towelOuter = markNamedPart(makeMesh('spa_rolled_towel', towelOuterGeo, matTowel));
    towelOuter.position.set(towelX, accY + L.rTowel, towelZ - L.towelLen * 0.5);
    towelOuter.rotation.set(Math.PI * 0.5, 0, -0.18);

    const towelCore = makeMesh('spa_towel_spiral', towelCoreGeo, matChenille);
    towelCore.position.set(towelX, accY + L.rTowel, towelZ - (L.towelLen + 0.006 * S) * 0.5);
    towelCore.rotation.set(Math.PI * 0.5, 0, -0.18);

    const towelBand = makeMesh('spa_towel_ribbon', bandGeo, matStripe);
    towelBand.position.set(towelX, accY + L.rTowel, towelZ - 0.016 * S);
    towelBand.rotation.set(Math.PI * 0.5, 0, -0.18);

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.038 * S, 0.003 * S, 1, 2.6));
    const towelClasp = makeMesh('spa_towel_clasp', claspGeo, matBrass);
    towelClasp.position.set(towelX, accY + L.rTowel * 2.0 + 0.003 * S, towelZ);
    towelClasp.rotation.y = 0.18;
    animGroup.add(towelOuter, towelCore, towelBand, towelClasp);
    towelOuterGeo.dispose(); towelCoreGeo.dispose(); bandGeo.dispose(); claspGeo.dispose();

    const dishX = towelX - L.rTowel - L.rDish - 0.055 * S;
    const dishZ = -L.matD * 0.16;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.72, 0], [L.rDish, 0.016 * S], [L.rDish * 0.94, 0.022 * S],
      [L.rDish * 0.78, 0.013 * S], [L.rDish * 0.64, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('spa_candle_dish', dishGeo, matCeramic));
    dishMesh.position.set(dishX, accY, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const waxGeo = makeLatheProfile([
      [0, 0], [L.rCandle, 0], [L.rCandle, L.candleH * 0.92], [L.rCandle * 0.86, L.candleH], [0, L.candleH * 0.95]
    ], 14);
    const waxMesh = markNamedPart(makeMesh('spa_candle_wax', waxGeo, matBorder));
    waxMesh.position.set(dishX, accY + 0.006 * S, dishZ);
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.008 * S, 0.006 * S], [0.010 * S, 0.014 * S], [0.005 * S, 0.026 * S], [0, 0.034 * S]
    ], 8)));
    const flameMesh = markNamedPart(makeMesh('spa_candle_flame', flameGeo, matGlow, false));
    flameMesh.position.set(dishX, accY + 0.004 * S + L.candleH, dishZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    const pebGeo1 = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.92, seed: 11 });
    const peb1 = makeMesh('spa_basalt_pebble_1', pebGeo1, matPebble);
    peb1.position.set(dishX - L.rDish - 0.032 * S, accY + 0.012 * S, dishZ + 0.042 * S);
    peb1.rotation.y = 0.45;

    const pebGeo2 = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.5, scaleX: 1.15, scaleY: 0.56, scaleZ: 0.88, seed: 23 });
    const peb2 = makeMesh('spa_basalt_pebble_2', pebGeo2, matPebble);
    peb2.position.set(dishX - L.rDish + 0.012 * S, accY + 0.010 * S, dishZ + 0.082 * S);
    peb2.rotation.y = -0.62;
    animGroup.add(peb1, peb2);
    pebGeo1.dispose(); pebGeo2.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.matD * 0.5], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_bath_mat_main',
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