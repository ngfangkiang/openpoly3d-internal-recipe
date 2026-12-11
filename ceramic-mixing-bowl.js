// Asset: ceramic_mixing_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Artisan glazed stoneware mixing bowl with raw clay foot, painted bands, batter & resting balloon whisk.

export const meta = {
  id: 'ceramic_mixing_bowl',
  name: 'Ceramic Mixing Bowl',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_vessel', 'customizable_colorway'],
  sceneTags: ['kitchen', 'ceramic', 'bowl', 'baking', 'cooking', 'culinary', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the ceramic mixing bowl for picking up or placing on counters',
    interior_socket: 'Inside bowl cavity for batter, dough, ingredients, or kitchen utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_cobalt',
      options: ['cream_cobalt', 'sage_terracotta', 'butter_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.0,
      max: 0.82,
      step: 0.08
    },
    hasWhiskAndSpout: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Cream Baker',
      values: { colorway: 'cream_cobalt', accentColor: '', bowlWidth: 0.36, fillRatio: 0.58, hasWhiskAndSpout: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Stoneware',
      values: { colorway: 'sage_terracotta', accentColor: '', bowlWidth: 0.28, fillRatio: 0.0, hasWhiskAndSpout: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Pastry Batter Bowl',
      values: { colorway: 'butter_berry', accentColor: '', bowlWidth: 0.46, fillRatio: 0.80, hasWhiskAndSpout: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Hearth Kitchen Bowl',
      values: { colorway: 'cream_cobalt', accentColor: '#FF9E2C', bowlWidth: 0.38, fillRatio: 0.64, hasWhiskAndSpout: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sage Mixing Bowl',
      values: { colorway: 'sage_terracotta', accentColor: '#C93B4B', bowlWidth: 0.40, fillRatio: 0.42, hasWhiskAndSpout: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_rolling_pin',
    'ceramic_measuring_cups',
    'artisan_sourdough_loaf',
    'copper_saucepan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, sat, rand, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_cobalt', 'sage_terracotta', 'butter_berry'], 'cream_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.28, 0.46, 0.36);
  const fillRatio = clamp(options.fillRatio, 0.0, 0.82, 0.58);
  const hasWhiskAndSpout = options.hasWhiskAndSpout !== undefined ? Boolean(options.hasWhiskAndSpout) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, fillRatio, hasWhiskAndSpout, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cream_cobalt: {
      outer: '#F4ECDD',
      stripe: '#2E5B9A',
      clay: '#B78C6B',
      batter: '#FFF2C6',
      wood: '#A67547',
      steel: '#BCC7D4',
      accent: '#D4A24C'
    },
    sage_terracotta: {
      outer: '#7E9B84',
      stripe: '#C66446',
      clay: '#A96B4F',
      batter: '#F7E7C4',
      wood: '#8F5E36',
      steel: '#B4BFC9',
      accent: '#E0A44E'
    },
    butter_berry: {
      outer: '#F2CE72',
      stripe: '#B83D56',
      clay: '#B37E5D',
      batter: '#FFF5E1',
      wood: '#9A693E',
      steel: '#C0CBD6',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_cobalt;
  const accentHex = resolveHex(accentColor, pal.accent);

  const rRim = bowlWidth * 0.5 * S;
  const rFoot = rRim * 0.56;
  const bowlH = bowlWidth * 0.56 * S;
  const footH = 0.020 * S;
  const wallThick = 0.018 * S;
  const rRimBead = 0.013 * S;
  const floorInnerY = footH + 0.018 * S;
  const rMedallion = 0.030 * S;

  const L = strictLayout({
    S,
    rRim,
    rFoot,
    bowlH,
    footH,
    wallThick,
    rRimBead,
    floorInnerY,
    rMedallion,
    hasWhiskAndSpout
  });

  const matOuter = makeMat('mat_bowl_outer', 'primary_surface', {
    color: pal.outer,
    roughness: 0.22,
    metalness: 0.03,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14,
    aoMode: 'warm'
  });
  const matStripe = makeMat('mat_bowl_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.26,
    metalness: 0.04,
    clearcoat: 0.50,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matClay = makeMat('mat_bowl_clay_foot', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'stone',
    aoMode: 'warm'
  });
  const matBatter = makeMat('mat_bowl_batter', 'organic_skin', {
    color: pal.batter,
    roughness: 0.36,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_whisk_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matSteel = makeMat('mat_whisk_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_bowl_glaze_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.15 : 0.10,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_cobalt;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bowl_outer) matByName.mat_bowl_outer.color.set(p.outer);
    if (matByName.mat_bowl_stripe) matByName.mat_bowl_stripe.color.set(p.stripe);
    if (matByName.mat_bowl_clay_foot) matByName.mat_bowl_clay_foot.color.set(p.clay);
    if (matByName.mat_bowl_batter) matByName.mat_bowl_batter.color.set(p.batter);
    if (matByName.mat_whisk_wood) matByName.mat_whisk_wood.color.set(p.wood);
    if (matByName.mat_whisk_steel) matByName.mat_whisk_steel.color.set(p.steel);
    if (matByName.mat_bowl_glaze_accent) {
      matByName.mat_bowl_glaze_accent.color.set(aHex);
      setDayEmissive(matByName.mat_bowl_glaze_accent, aHex, 0.10);
      setNightEmissive(matByName.mat_bowl_glaze_accent, aHex, 1.15);
    }
  });

  const evalOuterR = (y) => {
    const u = sat((y - L.footH) / Math.max(0.001, L.bowlH - L.footH));
    return L.rFoot * 1.02 + (L.rRim - L.rFoot * 1.02) * Math.pow(u, 0.56);
  };
  const evalInnerR = (y) => Math.max(0.012 * S, evalOuterR(y) - L.wallThick);

  // 1. Primary watertight thick-walled ceramic bowl body
  const bowlPts = [[0, L.footH * 0.65], [L.rFoot * 0.90, L.footH * 0.65]];
  const bodySteps = 10;
  for (let i = 0; i <= bodySteps; i++) {
    const u = i / bodySteps;
    const y = L.footH + u * (L.bowlH - L.footH - L.rRimBead * 0.4);
    bowlPts.push([evalOuterR(y), y]);
  }
  bowlPts.push(
    [L.rRim + L.rRimBead * 0.35, L.bowlH - L.rRimBead * 0.15],
    [L.rRim, L.bowlH],
    [L.rRim - L.wallThick * 0.55, L.bowlH]
  );
  for (let i = bodySteps; i >= 0; i--) {
    const u = i / bodySteps;
    const y = L.floorInnerY + u * (L.bowlH - L.floorInnerY - L.rRimBead * 0.45);
    bowlPts.push([evalInnerR(y), y]);
  }
  bowlPts.push([L.rFoot * 0.55, L.floorInnerY + 0.003 * S], [0, L.floorInnerY]);

  const bowlGeo = makeLatheProfile(bowlPts, 28);
  const bowlMesh = markNamedPart(makeMesh('bowl_outer_shell', bowlGeo, matOuter));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 2. Unglazed raw stoneware foot ring (sits flush at y = 0)
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.006 * S],
    [L.rFoot * 0.72, 0.006 * S],
    [L.rFoot * 0.78, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot * 1.03, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], 22));
  animGroup.add(markNamedPart(makeMesh('bowl_clay_foot', footGeo, matClay)));
  footGeo.dispose();

  // 3. Contrasting hand-glazed rolled rim lip collar
  const lipY0 = L.bowlH - L.rRimBead * 0.85;
  const lipY1 = L.bowlH + L.rRimBead * 0.25;
  const rimLipGeo = makeLatheProfile([
    [L.rRim - L.wallThick * 0.62, L.bowlH - 0.003 * S],
    [L.rRim - L.wallThick * 0.25, lipY1],
    [L.rRim + L.rRimBead * 0.48, L.bowlH - L.rRimBead * 0.10],
    [L.rRim + L.rRimBead * 0.40, lipY0],
    [evalOuterR(lipY0) - 0.004 * S, lipY0],
    [L.rRim - L.wallThick * 0.62, L.bowlH - 0.003 * S]
  ], 26);
  animGroup.add(markNamedPart(makeMesh('bowl_rim_lip', rimLipGeo, matStripe)));
  rimLipGeo.dispose();

  // 4-6. Three raised hand-painted decorative stoneware bands
  const bandSpecs = [
    ['bowl_stripe_upper', 0.74, 0.015 * S, matStripe],
    ['bowl_stripe_mid', 0.56, 0.011 * S, matStripe],
    ['bowl_stripe_lower', 0.39, 0.008 * S, matClay]
  ];
  for (const [bName, uPos, halfH, bMat] of bandSpecs) {
    const yc = L.footH + (L.bowlH - L.footH) * uPos;
    const y0 = yc - halfH;
    const y1 = yc + halfH;
    const bandGeo = makeLatheProfile([
      [evalOuterR(y0) - 0.004 * S, y0],
      [evalOuterR(y0) + 0.0045 * S, y0 + halfH * 0.35],
      [evalOuterR(yc) + 0.0055 * S, yc],
      [evalOuterR(y1) + 0.0045 * S, y1 - halfH * 0.35],
      [evalOuterR(y1) - 0.004 * S, y1]
    ], 24);
    animGroup.add(makeMesh(bName, bandGeo, bMat));
    bandGeo.dispose();
  }

  // 7-12. Six tactile vertical artisan pottery grip ribs around lower belly
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const ribPts = [];
    for (let k = 0; k <= 5; k++) {
      const t = k / 5;
      const y = L.footH + (L.bowlH - L.footH) * (0.12 + t * 0.28);
      const r = evalOuterR(y) + 0.0015 * S;
      ribPts.push([c * r, y, s * r]);
    }
    const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.008 * S, 0.008 * S, 0.007 * S, 0.005 * S, 0.004 * S], 8, 6);
    animGroup.add(makeMesh(`bowl_belly_rib_${i + 1}`, ribGeo, matOuter));
    ribGeo.dispose();
  }

  // 13-14. Front artisan potter's medallion (+Z) + glossy glaze accent gem + circular motif decal
  const medY = L.footH + (L.bowlH - L.footH) * 0.65;
  const medZ = evalOuterR(medY) - 0.002 * S;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rMedallion, -0.010 * S],
    [L.rMedallion * 1.04, 0.002 * S],
    [L.rMedallion * 0.88, 0.009 * S],
    [0, 0.009 * S]
  ], 16));
  const medMesh = markNamedPart(makeMesh('bowl_maker_medallion', medGeo, matClay));
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(0, medY, medZ);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_bowl_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.stripe;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * rad * 0.42, cy + Math.sin(a) * rad * 0.42, rad * 0.20, rad * 0.09, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.08 });

  mountSurfaceDecal('bowl_medallion_decal', medMesh, matMedallionDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gemGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const frontGem = makeMesh('bowl_medallion_bead', gemGeo, matAccent, false);
  frontGem.position.set(0, medY + L.rMedallion * 1.15, evalOuterR(medY + L.rMedallion * 1.15) + 0.002 * S);
  animGroup.add(frontGem);
  gemGeo.dispose();

  // 15. Rear potter's heel stamp (-Z) for back-3/4 visual polish
  const backStampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rMedallion * 0.65, -0.008 * S],
    [L.rMedallion * 0.58, 0.007 * S],
    [0, 0.007 * S]
  ], 14));
  const backStamp = makeMesh('bowl_back_stamp', backStampGeo, matClay);
  backStamp.rotation.x = -Math.PI * 0.5;
  backStamp.position.set(0, medY, -(evalOuterR(medY) - 0.002 * S));
  animGroup.add(backStamp);
  backStampGeo.dispose();

  // 16. Embossed inner ceramic swirl ring (visible in top-down when empty)
  const innerRingGeo = new THREE.TorusGeometry(L.rFoot * 0.44, 0.004 * S, 8, 20);
  const innerRing = makeMesh('bowl_inner_swirl_ring', innerRingGeo, matStripe);
  innerRing.rotation.x = Math.PI * 0.5;
  innerRing.position.set(0, L.floorInnerY + 0.002 * S, 0);
  animGroup.add(innerRing);
  innerRingGeo.dispose();

  // Conditional whipped batter / dough fill
  const batterTopY = L.floorInnerY + (L.bowlH - L.floorInnerY - 0.022 * S) * fillRatio;
  if (fillRatio > 0.05) {
    const rBatBot = Math.max(0.02 * S, evalInnerR(L.floorInnerY + 0.01 * S) - 0.004 * S);
    const rBatMid = Math.max(0.02 * S, evalInnerR((L.floorInnerY + batterTopY) * 0.5) - 0.004 * S);
    const rBatTop = Math.max(0.02 * S, evalInnerR(batterTopY) - 0.004 * S);
    const batterGeo = makeLatheProfile([
      [0, L.floorInnerY - 0.004 * S],
      [rBatBot, L.floorInnerY - 0.004 * S],
      [rBatMid, (L.floorInnerY + batterTopY) * 0.5],
      [rBatTop, batterTopY + 0.004 * S],
      [rBatTop * 0.72, batterTopY - 0.003 * S],
      [rBatTop * 0.32, batterTopY + 0.006 * S],
      [0, batterTopY + 0.009 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('bowl_batter_fill', batterGeo, matBatter)));
    batterGeo.dispose();

    const swirlPts = [];
    for (let k = 0; k <= 14; k++) {
      const t = k / 14;
      const a = t * Math.PI * 2.4;
      const r = rBatTop * (0.14 + 0.62 * t);
      swirlPts.push([Math.cos(a) * r, batterTopY + 0.004 * S * (1 - t * 0.6), Math.sin(a) * r]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.011 * S, 0.010 * S, 0.007 * S, 0.004 * S], 18, 6);
    animGroup.add(makeMesh('bowl_batter_swirl', swirlGeo, matBatter));
    swirlGeo.dispose();

    const peakGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.1, scaleY: 0.62, scaleZ: 1.0, seed: 11 });
    const peakMesh = makeMesh('bowl_batter_peak', peakGeo, matBatter);
    peakMesh.position.set(0.006 * S, batterTopY + 0.008 * S, -0.005 * S);
    animGroup.add(peakMesh);
    peakGeo.dispose();

    const patGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.0, seed: 19 });
    for (const [idx, px, pz] of [[1, -0.34, 0.24], [2, 0.30, 0.32], [3, -0.18, -0.36]]) {
      const pat = makeMesh(`bowl_batter_accent_${idx}`, patGeo, matAccent, false);
      pat.position.set(px * rBatTop, batterTopY + 0.003 * S, pz * rBatTop);
      pat.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
      animGroup.add(pat);
    }
    patGeo.dispose();
  }

  // Conditional pouring spout, twin sculpted ceramic thumb-lugs & resting balloon whisk
  if (hasWhiskAndSpout) {
    // Pouring spout lip on +Z rim
    const spoutPts = [
      [-0.038 * S, L.bowlH - 0.008 * S, L.rRim - 0.010 * S],
      [-0.022 * S, L.bowlH - 0.002 * S, L.rRim + 0.014 * S],
      [0, L.bowlH + 0.006 * S, L.rRim + 0.032 * S],
      [0.022 * S, L.bowlH - 0.002 * S, L.rRim + 0.014 * S],
      [0.038 * S, L.bowlH - 0.008 * S, L.rRim - 0.010 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.010 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.010 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('bowl_pour_spout', spoutGeo, matStripe)));
    spoutGeo.dispose();

    // Twin ceramic thumb-lug handles on +/-X
    const lugY = L.footH + (L.bowlH - L.footH) * 0.80;
    const lugR = evalOuterR(lugY);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lugPts = [
        [sx * (lugR - 0.012 * S), lugY, -0.044 * S],
        [sx * (lugR + 0.026 * S), lugY + 0.008 * S, -0.022 * S],
        [sx * (lugR + 0.032 * S), lugY + 0.010 * S, 0],
        [sx * (lugR + 0.026 * S), lugY + 0.008 * S, 0.022 * S],
        [sx * (lugR - 0.012 * S), lugY, 0.044 * S]
      ];
      const lugGeo = makeTaperedTube(lugPts, [0.011 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.011 * S], 12, 8);
      animGroup.add(markNamedPart(makeMesh(`bowl_thumb_lug_${sideTag}`, lugGeo, matOuter)));
      lugGeo.dispose();
    }

    // Resting stainless balloon whisk leaning against the upper-right-rear rim
    const pBot = new THREE.Vector3(-L.rFoot * 0.34, L.floorInnerY + 0.034 * S, -0.018 * S);
    const pRim = new THREE.Vector3(L.rRim * 0.86, L.bowlH + 0.010 * S, -L.rRim * 0.24);
    const whiskDir = pRim.clone().sub(pBot).normalize();
    const whiskGroup = makeGroup('whisk_assembly');
    whiskGroup.position.copy(pBot);
    whiskGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), whiskDir);
    animGroup.add(whiskGroup);

    const wireLen = 0.118 * S;
    const wireRad = 0.034 * S;
    for (let w = 0; w < 4; w++) {
      const phi = (w / 4) * Math.PI;
      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      const loopPts = [];
      for (let k = 0; k <= 10; k++) {
        const theta = (k / 10) * Math.PI * 2;
        const localX = Math.sin(theta) * wireRad * (0.45 + 0.55 * Math.sin((theta * 0.5)));
        const localY = (1 - Math.cos(theta)) * 0.5 * wireLen;
        loopPts.push([cp * localX, localY, sp * localX]);
      }
      const wireGeo = makeTaperedTube(loopPts, 0.0028 * S, 16, 6);
      whiskGroup.add(makeMesh(`whisk_wire_${w + 1}`, wireGeo, matSteel));
      wireGeo.dispose();
    }

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, wireLen - 0.008 * S],
      [0.012 * S, wireLen - 0.008 * S],
      [0.014 * S, wireLen + 0.030 * S],
      [0, wireLen + 0.030 * S]
    ], 12));
    whiskGroup.add(markNamedPart(makeMesh('whisk_steel_ferrule', ferruleGeo, matSteel)));
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, wireLen + 0.026 * S],
      [0.013 * S, wireLen + 0.026 * S],
      [0.017 * S, wireLen + 0.095 * S],
      [0.015 * S, wireLen + 0.148 * S],
      [0.010 * S, wireLen + 0.162 * S],
      [0, wireLen + 0.165 * S]
    ], 14);
    whiskGroup.add(markNamedPart(makeMesh('whisk_wood_handle', handleGeo, matWood)));
    handleGeo.dispose();

    const hangLoopGeo = new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 6, 12);
    const hangLoop = makeMesh('whisk_hang_loop', hangLoopGeo, matSteel);
    hangLoop.position.set(0, wireLen + 0.172 * S, 0);
    whiskGroup.add(hangLoop);
    hangLoopGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.bowlH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.floorInnerY + (L.bowlH - L.floorInnerY) * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ceramic_bowl',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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