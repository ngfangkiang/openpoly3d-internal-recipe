// Asset: score_multiplier_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Arcade Score Multiplier Hoop with Spinning Inner Ring, Tiered Fins & Backlit Marquee

export const meta = {
  id: 'score_multiplier_hoop',
  name: 'Score Multiplier Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'score_multiplier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['arcade', 'minigame', 'hoop', 'gate', 'multiplier', 'trigger', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hoop aperture for score burst VFX, floating pickup coins, or pass-through trigger alignment',
    top_stack: 'Top of the multiplier crown marquee for mounting bonus star toppers or beacon flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_gold',
      options: ['arcade_gold', 'cyber_cyan', 'hyper_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    multiplierTier: {
      type: 'select',
      group: 'structure',
      default: 'x2',
      options: ['x2', 'x3', 'x5']
    },
    hasSidePylons: {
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
      label: 'Arcade 2X Hoop',
      values: { colorway: 'arcade_gold', accentColor: '', hoopRadius: 1.05, multiplierTier: 'x2', hasSidePylons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ring Gate',
      values: { colorway: 'cyber_cyan', accentColor: '', hoopRadius: 0.80, multiplierTier: 'x2', hasSidePylons: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 5X Hyper Hoop',
      values: { colorway: 'hyper_magenta', accentColor: '', hoopRadius: 1.35, multiplierTier: 'x5', hasSidePylons: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night 3X Gate',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', hoopRadius: 1.10, multiplierTier: 'x3', hasSidePylons: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek 3X Aerial Ring',
      values: { colorway: 'arcade_gold', accentColor: '#FF9E2C', hoopRadius: 1.20, multiplierTier: 'x3', hasSidePylons: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_boost_pad',
    'floating_star_coin',
    'finish_line_confetti_arch',
    'bumper_bounce_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeStrutBetween, makeShockwaveRingGeo, makeVfxAlphaGradient,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerMaterialEffect, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_gold', 'cyber_cyan', 'hyper_magenta'], 'arcade_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopRadius = clamp(options.hoopRadius, 0.80, 1.35, 1.05);
  const multiplierTier = pick(options.multiplierTier, ['x2', 'x3', 'x5'], 'x2');
  const hasSidePylons = options.hasSidePylons !== undefined ? Boolean(options.hasSidePylons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopRadius, multiplierTier, hasSidePylons, nightMode, scale: scaleVal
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
    arcade_gold: {
      body: '#2F6FD6',
      trim: '#2B313C',
      accent: '#FF9E2C',
      metal: '#D4A24C',
      glow: '#FFCA3A',
      ramp: ['#FFFFFF', '#FFF2A6', '#FF9E2C', '#8C3B08'],
      screenBg: '#162138'
    },
    cyber_cyan: {
      body: '#2C3E58',
      trim: '#1E242E',
      accent: '#2AC7E3',
      metal: '#B8C4D0',
      glow: '#00E5FF',
      ramp: ['#FFFFFF', '#A8F9FF', '#00B8FF', '#0E2A5C'],
      screenBg: '#0E1C2E'
    },
    hyper_magenta: {
      body: '#C93B4B',
      trim: '#282432',
      accent: '#FF5E94',
      metal: '#E2B857',
      glow: '#FF3B6B',
      ramp: ['#FFFFFF', '#FFB3CC', '#FF3B6B', '#590A28'],
      screenBg: '#261022'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tierCount = multiplierTier === 'x5' ? 5 : multiplierTier === 'x3' ? 3 : 2;
  const tierLabel = multiplierTier === 'x5' ? '5X' : multiplierTier === 'x3' ? '3X' : '2X';
  const finPairs = multiplierTier === 'x5' ? 3 : multiplierTier === 'x3' ? 2 : 1;

  const S = scaleVal;
  const rHoopOuter = hoopRadius * S;
  const rHoopInner = rHoopOuter - 0.165 * S;
  const rTrackOuter = rHoopInner - 0.018 * S;
  const rTrackInner = rTrackOuter - 0.058 * S;
  const hoopDepth = 0.22 * S;
  const footH = 0.042 * S;
  const baseH = 0.18 * S;
  const deckH = 0.075 * S;
  const baseW = (hasSidePylons ? rHoopOuter * 2.48 : rHoopOuter * 1.56);
  const baseD = 0.64 * S;
  const cradleH = 0.24 * S;
  const hoopCenterY = footH + baseH + deckH + cradleH * 0.55 + rHoopOuter;
  const crownW = Math.min(rHoopOuter * 0.92, 0.86 * S);
  const crownH = 0.34 * S;
  const crownD = 0.26 * S;
  const crownCenterY = hoopCenterY + rHoopOuter + crownH * 0.38;
  const crownTopY = crownCenterY + crownH * 0.52;
  const pylonX = rHoopOuter + 0.18 * S;
  const pylonH = rHoopOuter * 0.82;
  const rRivet = 0.015 * S;
  const rPip = 0.036 * S;

  const L = strictLayout({
    S,
    rHoopOuter,
    rHoopInner,
    rTrackOuter,
    rTrackInner,
    hoopDepth,
    footH,
    baseH,
    deckH,
    baseW,
    baseD,
    cradleH,
    hoopCenterY,
    crownW,
    crownH,
    crownD,
    crownCenterY,
    crownTopY,
    pylonX,
    pylonH,
    rRivet,
    rPip,
    tierCount,
    finPairs,
    hasSidePylons
  });

  const makeCirclePts = (rad, segs, reverse = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (reverse ? -1 : 1);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const matBody = makeMat('mat_hoop_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.06,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hoop_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_hoop_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.42,
    metalness: 0.08
  });
  const matMetal = makeMat('mat_hoop_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_hoop_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const texEnergy = makeVfxAlphaGradient('arcane_glyph_band', {
    size: 128,
    wrap: 'repeat',
    steps: 4,
    colorRamp: pal.ramp
  });
  const matEnergy = makeMat('mat_hoop_energy', 'emissive_core', {
    color: '#FFFFFF',
    map: texEnergy,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.20,
    metalness: 0.0,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.55,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matEnergy, { scrollUV: [0.42, 0], pulseHz: 1.6, pulseAmpRange: [0.75, 1.30] });

  const matBadgeDecal = makeCanvasDecal('mat_hoop_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = pal.accent;
    for (const dir of [-1, 1]) {
      const cx = dir < 0 ? 78 : w - 78;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - dir * 18, h * 0.28);
      ctx2d.lineTo(cx + dir * 22, h * 0.50);
      ctx2d.lineTo(cx - dir * 18, h * 0.72);
      ctx2d.lineTo(cx - dir * 2, h * 0.50);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '900 132px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(tierLabel, w * 0.5, h * 0.53, w * 0.56);
  }, {
    width: 512,
    height: 256,
    roughness: 0.18,
    metalness: 0.05,
    transparent: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.20 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  const matStripeDecal = makeCanvasDecal('mat_hoop_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    const stripeW = 34;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.55, 0);
      ctx2d.lineTo(x + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hoop_body) matByName.mat_hoop_body.color.set(p.body);
    if (matByName.mat_hoop_trim) matByName.mat_hoop_trim.color.set(p.trim);
    if (matByName.mat_hoop_accent) matByName.mat_hoop_accent.color.set(p.accent);
    if (matByName.mat_hoop_metal) matByName.mat_hoop_metal.color.set(p.metal);
    if (matByName.mat_hoop_glow) {
      matByName.mat_hoop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hoop_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_hoop_glow, gHex, 1.55);
    }
    if (matByName.mat_hoop_energy) {
      setDayEmissive(matByName.mat_hoop_energy, gHex, 0.55);
      setNightEmissive(matByName.mat_hoop_energy, gHex, 1.45);
    }
    if (matByName.mat_hoop_badge_decal) {
      setDayEmissive(matByName.mat_hoop_badge_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_hoop_badge_decal, gHex, 1.20);
    }
  });

  // --- Primary Base Plinth & Stepped Deck ---
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94
  }));
  const baseMesh = markNamedPart(makeMesh('hoop_base_plinth', baseGeo, matTrim));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.deckH, L.baseD - 0.10 * S, 0.020 * S, {
    segments: 2, smoothness: 2.30, taper: 0.96
  }));
  const deckMesh = markNamedPart(makeMesh('hoop_base_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.footH + L.baseH + L.deckH * 0.5 - 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.footH + 0.012 * S, 0.18 * S, 0.014 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`hoop_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.14 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.12 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`hoop_deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.16 * S), L.footH + L.baseH + L.deckH - 0.008 * S, sz * (L.baseD * 0.5 - 0.12 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  mountSurfaceDecal('hoop_base_stripe_front', baseMesh, matStripeDecal, [L.baseW * 0.44, L.baseH * 0.52], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('hoop_base_stripe_back', baseMesh, matStripeDecal, [L.baseW * 0.44, L.baseH * 0.52], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Central Cradle Saddle & Bracing Struts ---
  const cradlePts = [
    [-0.44 * S, 0],
    [0.44 * S, 0],
    [0.34 * S, L.cradleH],
    [0.14 * S, L.cradleH * 0.62],
    [-0.14 * S, L.cradleH * 0.62],
    [-0.34 * S, L.cradleH]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.hoopDepth + 0.06 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const cradleMesh = markNamedPart(makeMesh('hoop_cradle_saddle', cradleGeo, matMetal));
  cradleMesh.position.set(0, L.footH + L.baseH + L.deckH - 0.025 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const braceAng = Math.PI * 1.5 + sx * 0.48;
    const pBase = [sx * (L.rHoopOuter * 0.62), L.footH + L.baseH + L.deckH - 0.01 * S, 0];
    const pRing = [
      Math.cos(braceAng) * (L.rHoopOuter - 0.04 * S),
      L.hoopCenterY + Math.sin(braceAng) * (L.rHoopOuter - 0.04 * S),
      0
    ];
    makeStrutBetween(`hoop_brace_strut_${tag}`, pBase, pRing, [0.036 * S, 0.028 * S], matMetal, {
      embed: 0.025 * S, radialSeg: 10, parent: animGroup
    });
  }

  // --- Hero Outer Hoop Ring ---
  const outerRingPts = makeCirclePts(L.rHoopOuter, 36, false);
  const innerHolePts = makeCirclePts(L.rHoopInner, 36, true);
  const hoopRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, L.hoopDepth, 0.024 * S, {
    axis: 'z',
    holes: [innerHolePts],
    bevelSegments: 2,
    bevelHighlight: 0.14
  }));
  const hoopRingMesh = markNamedPart(makeMesh('hoop_outer_ring', hoopRingGeo, matBody));
  hoopRingMesh.position.set(0, L.hoopCenterY, 0);
  animGroup.add(hoopRingMesh);
  hoopRingGeo.dispose();

  // --- Radial Collar Clamps & Front/Back Chase Light Pods ---
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.21 * S, L.hoopDepth + 0.036 * S, 0.020 * S, 2, 2.35));
  const podBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.055 * S, 0.028 * S, 0.010 * S, 1, 2.4));
  const podLampGeo = makeRoundedBox(0.068 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.4);

  const clampAngles = [0, Math.PI, Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const rMidRing = (L.rHoopOuter + L.rHoopInner) * 0.5;
  for (let i = 0; i < clampAngles.length; i++) {
    const a = clampAngles[i];
    const cl = makeMesh(`hoop_ring_clamp_${i + 1}`, clampGeo, i < 2 ? matMetal : matTrim);
    cl.position.set(Math.cos(a) * rMidRing, L.hoopCenterY + Math.sin(a) * rMidRing, 0);
    cl.rotation.z = a;
    animGroup.add(cl);
  }
  clampGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    for (const sz of [-1, 1]) {
      const faceTag = sz > 0 ? 'f' : 'b';
      const bz = makeMesh(`hoop_chase_bezel_${i + 1}_${faceTag}`, podBezelGeo, matTrim);
      bz.position.set(Math.cos(a) * rMidRing, L.hoopCenterY + Math.sin(a) * rMidRing, sz * (L.hoopDepth * 0.5 + 0.012 * S));
      bz.rotation.z = a + Math.PI * 0.5;
      animGroup.add(bz);

      const lp = makeMesh(`hoop_chase_lamp_${i + 1}_${faceTag}`, podLampGeo, matGlow, false);
      lp.position.set(Math.cos(a) * rMidRing, L.hoopCenterY + Math.sin(a) * rMidRing, sz * (L.hoopDepth * 0.5 + 0.022 * S));
      lp.rotation.z = a + Math.PI * 0.5;
      animGroup.add(lp);
    }
  }
  podBezelGeo.dispose();
  podLampGeo.dispose();

  // --- Tiered Aerodynamic Side Booster Fins (Structure Knob: multiplierTier) ---
  const finPts = [
    [-0.03 * S, -0.055 * S],
    [0.24 * S, -0.025 * S],
    [0.32 * S, 0.055 * S],
    [0.06 * S, 0.065 * S],
    [-0.03 * S, 0.045 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.044 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const finBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.13 * S, 0.095 * S, 0.012 * S, 1, 2.4));

  const finAngleSet = finPairs === 3 ? [-0.36, 0.0, 0.36] : finPairs === 2 ? [-0.22, 0.22] : [0.06];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let f = 0; f < finAngleSet.length; f++) {
      const fa = sx > 0 ? finAngleSet[f] : Math.PI - finAngleSet[f];
      const brk = makeMesh(`hoop_fin_bracket_${tag}_${f + 1}`, finBracketGeo, matMetal);
      brk.position.set(Math.cos(fa) * (L.rHoopOuter - 0.015 * S), L.hoopCenterY + Math.sin(fa) * (L.rHoopOuter - 0.015 * S), 0);
      brk.rotation.z = fa;
      animGroup.add(brk);

      const fin = makeMesh(`hoop_booster_fin_${tag}_${f + 1}`, finGeo, f % 2 === 0 ? matAccent : matMetal);
      fin.position.set(Math.cos(fa) * (L.rHoopOuter + 0.010 * S), L.hoopCenterY + Math.sin(fa) * (L.rHoopOuter + 0.010 * S), 0);
      fin.rotation.z = fa;
      animGroup.add(fin);
    }
  }
  finGeo.dispose();
  finBracketGeo.dispose();

  // --- Spinning Inner Multiplier Ring (Zeroed Rest Pose + idleMotion) ---
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.hoopCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const trackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rTrackOuter, 32, false),
    0.056 * S,
    0.010 * S,
    { axis: 'z', holes: [makeCirclePts(L.rTrackInner, 32, true)], bevelSegments: 1 }
  ));
  const trackMesh = markNamedPart(makeMesh('hoop_inner_track', trackGeo, matMetal));
  ringInnerPivot.add(trackMesh);
  trackGeo.dispose();

  const pointerPts = [
    [-0.045 * S, 0.02 * S],
    [0.045 * S, 0.02 * S],
    [0, -0.105 * S]
  ];
  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pointerPts, 0.042 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const pointerCount = multiplierTier === 'x5' ? 6 : 4;
  for (let p = 0; p < pointerCount; p++) {
    const pa = (p / pointerCount) * Math.PI * 2;
    const ptr = makeMesh(`hoop_inner_pointer_${p + 1}`, pointerGeo, matGlow, false);
    ptr.position.set(Math.cos(pa) * (L.rTrackInner + 0.012 * S), Math.sin(pa) * (L.rTrackInner + 0.012 * S), 0);
    ptr.rotation.z = pa - Math.PI * 0.5;
    ringInnerPivot.add(ptr);
  }
  pointerGeo.dispose();

  for (let a = 0; a < 3; a++) {
    const arcGeo = makeShockwaveRingGeo(L.rTrackInner - 0.095 * S, L.rTrackInner + 0.005 * S, 0.055 * S, {
      arcDeg: 92, startDeg: a * 120, waveCount: 2
    });
    arcGeo.rotateX(Math.PI * 0.5);
    const arcMesh = makeMesh(`hoop_energy_arc_${a + 1}`, arcGeo, matEnergy, false);
    arcMesh.userData.allowFloat = true;
    ringInnerPivot.add(arcMesh);
    arcGeo.dispose();
  }

  // --- Top Multiplier Crown Marquee (Front & Back Displays + Star Pips) ---
  const crownHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.028 * S, {
    segments: 2, smoothness: 2.35, taper: 0.90
  }));
  const crownHousing = markNamedPart(makeMesh('hoop_crown_marquee', crownHousingGeo, matTrim));
  crownHousing.position.set(0, L.crownCenterY, 0);
  animGroup.add(crownHousing);
  crownHousingGeo.dispose();

  const crownFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW + 0.045 * S, 0.055 * S, L.crownD + 0.028 * S, 0.014 * S, 2, 2.35));
  const crownCap = makeMesh('hoop_crown_cap', crownFrameGeo, matMetal);
  crownCap.position.set(0, L.crownCenterY + L.crownH * 0.5 - 0.010 * S, 0);
  animGroup.add(crownCap);
  crownFrameGeo.dispose();

  mountSurfaceDecal('hoop_badge_front', crownHousing, matBadgeDecal, [L.crownW * 0.80, L.crownH * 0.72], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('hoop_badge_back', crownHousing, matBadgeDecal, [L.crownW * 0.80, L.crownH * 0.72], {
    face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPip, 0)));
  const pipSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPip * 2.2, 0.032 * S, L.rPip * 2.2, 0.008 * S, 1, 2.4));
  const pipSpan = Math.min(L.crownW * 0.72, (L.tierCount - 1) * 0.135 * S);
  for (let i = 0; i < L.tierCount; i++) {
    const px = L.tierCount === 1 ? 0 : -pipSpan * 0.5 + (i / (L.tierCount - 1)) * pipSpan;
    const sock = makeMesh(`hoop_crown_pip_socket_${i + 1}`, pipSocketGeo, matMetal);
    sock.position.set(px, L.crownTopY + 0.010 * S, 0);
    animGroup.add(sock);

    const pip = makeMesh(`hoop_crown_pip_${i + 1}`, pipGeo, matGlow, false);
    pip.position.set(px, L.crownTopY + 0.048 * S, 0);
    pip.rotation.y = Math.PI * 0.25;
    animGroup.add(pip);
  }
  pipGeo.dispose();
  pipSocketGeo.dispose();

  // --- Optional Side Booster Pylons (Structure Knob: hasSidePylons) ---
  if (L.hasSidePylons) {
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.pylonH, 0.34 * S, 0.024 * S, {
      segments: 2, smoothness: 2.35, taper: 0.86
    }));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.068 * S, 0.36 * S, 0.016 * S, 2, 2.35));
    const pylonOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 1)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pyBaseY = L.footH + L.baseH + L.deckH - 0.015 * S;
      const pyCenterY = pyBaseY + L.pylonH * 0.5;
      const pylon = markNamedPart(makeMesh(`hoop_side_pylon_${tag}`, pylonBodyGeo, matBody));
      pylon.position.set(sx * L.pylonX, pyCenterY, 0);
      animGroup.add(pylon);

      const ventGeo = makeRecessedPanel(0.045 * S, L.pylonH * 0.52, 0.18 * S, 0.022 * S, 0.022 * S, 0.008 * S, {
        upAxis: sx > 0 ? '+x' : '-x'
      });
      const vent = makeMesh(`hoop_pylon_vent_${tag}`, ventGeo, matTrim);
      vent.position.set(sx * (L.pylonX + 0.11 * S), pyCenterY, 0);
      animGroup.add(vent);
      ventGeo.dispose();

      const cap = makeMesh(`hoop_pylon_cap_${tag}`, pylonCapGeo, matMetal);
      cap.position.set(sx * L.pylonX, pyBaseY + L.pylonH + 0.018 * S, 0);
      animGroup.add(cap);

      const orb = makeMesh(`hoop_pylon_beacon_${tag}`, pylonOrbGeo, matGlow, false);
      orb.position.set(sx * L.pylonX, pyBaseY + L.pylonH + 0.088 * S, 0);
      animGroup.add(orb);

      const rivetTop = makeMesh(`hoop_pylon_rivet_${tag}`, rivetGeo, matAccent);
      rivetTop.position.set(sx * L.pylonX, pyBaseY + L.pylonH * 0.25, 0.168 * S);
      animGroup.add(rivetTop);

      makeStrutBetween(
        `hoop_pylon_bridge_${tag}`,
        [sx * (L.pylonX - 0.06 * S), pyBaseY + L.pylonH * 0.78, 0],
        [sx * (L.rHoopOuter - 0.03 * S), L.hoopCenterY - L.rHoopOuter * 0.18, 0],
        [0.032 * S, 0.028 * S],
        matMetal,
        { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
      );
    }
    pylonBodyGeo.dispose();
    pylonCapGeo.dispose();
    pylonOrbGeo.dispose();
  }
  rivetGeo.dispose();

  // --- Sockets & Pass-Through-Safe Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.hoopCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.baseH + L.deckH) * 0.5, 0],
    halfExtents: [L.baseW * 0.5, (L.footH + L.baseH + L.deckH) * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  for (const sx of [-1, 1]) {
    addCollider({
      name: `col_hoop_rim_${sx > 0 ? 'l' : 'r'}`,
      type: 'box',
      parentNode: animGroup,
      center: [sx * (L.rHoopOuter - 0.06 * S), L.hoopCenterY, 0],
      halfExtents: [0.12 * S, L.rHoopOuter * 0.85, L.hoopDepth * 0.65],
      layer: 'prop'
    });
  }
  addCollider({
    name: 'col_hoop_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crownCenterY, 0],
    halfExtents: [L.crownW * 0.52, L.crownH * 0.58, L.crownD * 0.55],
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