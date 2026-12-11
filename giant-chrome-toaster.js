// Asset: giant_chrome_toaster | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hero mid-century giant chrome toaster with synchronized pop-up toast carriage, lever slide, rotary browning dial, rear crumb drawer, and glowing nichrome coils.

export const meta = {
  id: 'giant_chrome_toaster',
  name: 'Giant Chrome Toaster',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'pop_up_launcher', 'customizable_colorway'],
  sceneTags: ['retro', 'chrome', 'toaster', 'giant', 'appliance', 'diner', 'kitchen', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside central heating bay for steam VFX or glowing core pickups',
    top_stack: 'Top center of chrome deck for stacking small props or garnish',
    slot_1: 'Primary toast carriage slot for popped toast, pickups, or player launch VFX',
    slot_2: 'Secondary toast carriage slot for popped toast, pickups, or player launch VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_chrome',
      options: ['classic_chrome', 'mint_diner', 'cherry_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    toasterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 2.05,
      step: 0.10
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 4,
      step: 2
    },
    hasToastSlices: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    popAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Chrome Diner',
      values: { colorway: 'classic_chrome', accentColor: '', toasterWidth: 1.65, slotCount: 2, hasToastSlices: true, popAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Empty',
      values: { colorway: 'mint_diner', accentColor: '', toasterWidth: 1.35, slotCount: 2, hasToastSlices: false, popAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand 4-Slot Cherry',
      values: { colorway: 'cherry_retro', accentColor: '', toasterWidth: 2.05, slotCount: 4, hasToastSlices: true, popAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Heating Cycle',
      values: { colorway: 'classic_chrome', accentColor: '#FF6A1A', toasterWidth: 1.75, slotCount: 2, hasToastSlices: true, popAmount: 0.15, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 4-Slot Showcase',
      values: { colorway: 'mint_diner', accentColor: '#00E5FF', toasterWidth: 1.95, slotCount: 4, hasToastSlices: false, popAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_chrome_blender',
    'diner_jukebox_console',
    'giant_butter_knife_prop',
    'vintage_rotary_wall_phone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_chrome', 'mint_diner', 'cherry_retro'], 'classic_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const toasterWidth = clamp(options.toasterWidth, 1.35, 2.05, 1.65);
  const slotCount = clampInt(options.slotCount, 2, 4, 2) >= 3 ? 4 : 2;
  const hasToastSlices = options.hasToastSlices !== undefined ? Boolean(options.hasToastSlices) : true;
  const popAmount = clamp(options.popAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, toasterWidth, slotCount, hasToastSlices, popAmount, nightMode, scale: scaleVal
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
    classic_chrome: {
      body: '#D6DEE6',
      trim: '#E4ECF2',
      bakelite: '#262A30',
      accent: '#D93848',
      brass: '#D4A24C',
      glow: '#FF6A1A',
      crumb: '#E2A654',
      crust: '#8C4E22'
    },
    mint_diner: {
      body: '#9AD4C8',
      trim: '#DCE6EE',
      bakelite: '#E6DEC8',
      accent: '#E85D4A',
      brass: '#D9AD52',
      glow: '#FF9E2C',
      crumb: '#E5AB58',
      crust: '#925224'
    },
    cherry_retro: {
      body: '#C93B4B',
      trim: '#DCE4EC',
      bakelite: '#242830',
      accent: '#F2B83B',
      brass: '#D8A84C',
      glow: '#FF5E2B',
      crumb: '#DD9C4A',
      crust: '#85461E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = toasterWidth * S;
  const bodyH = 1.14 * S;
  const bodyD = (slotCount === 4 ? 1.24 : 0.96) * S;
  const padH = 0.045 * S;
  const footH = 0.105 * S;
  const plinthH = 0.16 * S;
  const plinthW = bodyW + 0.10 * S;
  const plinthD = bodyD + 0.10 * S;
  const plinthY = padH + footH * 0.65;
  const bodyBaseY = plinthY + plinthH - 0.02 * S;
  const deckTopY = bodyBaseY + bodyH + 0.025 * S;
  const slotLen = bodyW * 0.72;
  const slotW = (slotCount === 4 ? 0.14 : 0.19) * S;
  const slotDepth = 0.28 * S;
  const leverTravel = 0.44 * S;
  const toastRise = 0.48 * S;
  const leverRestY = bodyBaseY + bodyH * 0.72;
  const dialRadius = 0.125 * S;
  const lampRadius = 0.052 * S;
  const smoothShell = clamp(roleProfile.smoothness, 2.15, 2.45, 2.22);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, padH, footH, plinthH, plinthW, plinthD,
    plinthY, bodyBaseY, deckTopY, slotLen, slotW, slotDepth,
    leverTravel, toastRise, leverRestY, dialRadius, lampRadius, smoothShell,
    slotCount
  });

  const isHeatingActive = popAmount < 0.35;
  const dayGlowIntensity = isHeatingActive ? 0.55 : 0.12;
  const nightGlowIntensity = isHeatingActive ? 1.65 : 1.15;

  const matChrome = makeMat('mat_toaster_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.12,
    weathering: 'subtle'
  });
  const matTrimChrome = makeMat('mat_toaster_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94,
    hdrClearcoat: 0.50,
    hdrClearcoatRoughness: 0.10
  });
  const matBakelite = makeMat('mat_toaster_bakelite', 'secondary_trim', {
    color: pal.bakelite,
    roughness: 0.44,
    metalness: 0.06,
    surfaceFinish: 'satin'
  });
  const matRubber = makeMat('mat_toaster_rubber', 'stone_mineral', {
    color: '#22262C',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_toaster_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.34,
    metalness: 0.12,
    hdrClearcoat: 0.35,
    hdrClearcoatRoughness: 0.18
  });
  const matBrass = makeMat('mat_toaster_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSlotDark = makeMat('mat_toaster_slot_cavity', 'metal_hardware', {
    color: '#282E36',
    roughness: 0.56,
    metalness: 0.44,
    hdrMetalness: 0.65
  });
  const matToastCrumb = makeMat('mat_toast_crumb', 'wood_natural', {
    color: pal.crumb,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matToastCrust = makeMat('mat_toast_crust', 'wood_natural', {
    color: pal.crust,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matButter = makeMat('mat_toast_butter', 'organic_skin', {
    color: '#FFE066',
    roughness: 0.32,
    metalness: 0.02,
    surfaceFinish: 'satin'
  });
  const matCoil = makeMat('mat_toaster_coil', 'emissive_core', {
    color: glowHex,
    roughness: 0.24,
    metalness: 0.36,
    emissive: glowHex,
    emissiveIntensity: nightMode ? nightGlowIntensity : dayGlowIntensity,
    dayEmissive: glowHex,
    dayEmissiveIntensity: dayGlowIntensity,
    nightEmissive: glowHex,
    nightEmissiveIntensity: nightGlowIntensity,
    nightUseAccent: true
  });
  const matPilotGlass = makeMat('mat_toaster_pilot_glass', 'glass_clear', {
    color: '#FFF4E8',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.58,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    const activeHeat = Number(applied.popAmount ?? 0.65) < 0.35;
    if (matByName.mat_toaster_body) matByName.mat_toaster_body.color.set(p.body);
    if (matByName.mat_toaster_trim) matByName.mat_toaster_trim.color.set(p.trim);
    if (matByName.mat_toaster_bakelite) matByName.mat_toaster_bakelite.color.set(p.bakelite);
    if (matByName.mat_toaster_accent) matByName.mat_toaster_accent.color.set(p.accent);
    if (matByName.mat_toaster_brass) matByName.mat_toaster_brass.color.set(p.brass);
    if (matByName.mat_toast_crumb) matByName.mat_toast_crumb.color.set(p.crumb);
    if (matByName.mat_toast_crust) matByName.mat_toast_crust.color.set(p.crust);
    if (matByName.mat_toaster_coil) {
      matByName.mat_toaster_coil.color.set(gHex);
      setDayEmissive(matByName.mat_toaster_coil, gHex, activeHeat ? 0.55 : 0.12);
      setNightEmissive(matByName.mat_toaster_coil, gHex, activeHeat ? 1.65 : 1.15);
    }
  });

  // 1. Grounded Rubber Pads, Angled Bakelite Feet & Art Deco Plinth
  const rPad = 0.088 * S;
  const padGeo = makeLatheProfile([
    [0, 0],
    [rPad, 0],
    [rPad * 1.04, L.padH * 0.45],
    [rPad * 0.92, L.padH],
    [0, L.padH]
  ], 14);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.18 * S, 0.024 * S, 2, 2.4, 0.86));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.16 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.15 * S);
      const pad = makeMesh(`toaster_pad_${tag}`, padGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);

      const foot = makeMesh(`toaster_foot_${tag}`, footGeo, matBakelite);
      foot.position.set(fx, L.padH + L.footH * 0.42, fz);
      animGroup.add(foot);
    }
  }
  padGeo.dispose();
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.35, 0.96)
  );
  const plinthMesh = markNamedPart(makeMesh('toaster_base_plinth', plinthGeo, matBakelite));
  plinthMesh.position.set(0, L.plinthY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW + 0.022 * S, 0.044 * S, L.plinthD + 0.022 * S, 0.018 * S, 2, 2.4)
  );
  const bumperMesh = makeMesh('toaster_bumper_band', bumperGeo, matTrimChrome);
  bumperMesh.position.set(0, L.plinthY + L.plinthH * 0.54, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 2. Main Sculpted Retro Chrome Shell & Art Deco Speed Stripes
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.22 * S, 3, L.smoothShell, 0.92);
  const bodyMesh = markNamedPart(makeMesh('toaster_chrome_shell', bodyGeo, matChrome));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const stripeW = L.bodyW * 0.82;
  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripeW, 0.026 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'rear';
    for (let si = 0; si < 3; si++) {
      const sy = L.bodyBaseY + (0.20 + si * 0.056) * S;
      const stripe = makeMesh(`toaster_stripe_${faceTag}_${si + 1}`, stripeGeo, si === 1 ? matAccent : matTrimChrome);
      stripe.position.set(0, sy, sz * (L.bodyD * 0.5 - 0.006 * S));
      animGroup.add(stripe);
    }
  }
  stripeGeo.dispose();

  // 3. Top Stainless Deck, True Recessed Toast Slots & Internal Heating Coils
  const deckW = L.bodyW * 0.88;
  const deckD = L.bodyD * 0.84;
  const deckH = 0.056 * S;
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, deckH, deckD, 0.024 * S, 2, 2.4));
  const deckMesh = markNamedPart(makeMesh('toaster_top_deck', deckGeo, matTrimChrome));
  deckMesh.position.set(0, L.deckTopY - deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const slotSpacing = (L.slotCount === 4 ? 0.225 : 0.34) * S;
  const slotZPositions = [];
  for (let i = 0; i < L.slotCount; i++) {
    slotZPositions.push((i - (L.slotCount - 1) * 0.5) * slotSpacing);
  }

  const slotCavityGeo = makeRecessedPanel(
    L.slotLen + 0.055 * S,
    L.slotDepth,
    L.slotW + 0.055 * S,
    0.028 * S,
    L.slotDepth * 0.84,
    0.012 * S,
    { upAxis: '+y' }
  );
  const coilPts = [
    [-L.slotLen * 0.42, 0, 0],
    [-L.slotLen * 0.28, 0.032 * S, 0],
    [-L.slotLen * 0.14, -0.026 * S, 0],
    [0, 0.032 * S, 0],
    [L.slotLen * 0.14, -0.026 * S, 0],
    [L.slotLen * 0.28, 0.032 * S, 0],
    [L.slotLen * 0.42, 0, 0]
  ];
  const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 18, 6);

  for (let i = 0; i < slotZPositions.length; i++) {
    const sz = slotZPositions[i];
    const slotMesh = markNamedPart(makeMesh(`toaster_slot_${i + 1}`, slotCavityGeo, matSlotDark));
    slotMesh.position.set(0, L.deckTopY - L.slotDepth * 0.5 + 0.014 * S, sz);
    animGroup.add(slotMesh);

    for (const sideSgn of [-1, 1]) {
      const coil = makeMesh(`toaster_coil_${i + 1}_${sideSgn > 0 ? 'f' : 'b'}`, coilGeo, matCoil, false);
      coil.position.set(0, L.deckTopY - 0.11 * S, sz + sideSgn * (L.slotW * 0.42));
      animGroup.add(coil);
    }
  }
  slotCavityGeo.dispose();
  coilGeo.dispose();

  // 4. Side Carry Handles (+X Left & -X Right, with Sculpted Escutcheons)
  const handlePts = [
    [0, -0.14 * S, -0.22 * S],
    [0.14 * S, -0.04 * S, -0.18 * S],
    [0.17 * S, 0.02 * S, 0],
    [0.14 * S, -0.04 * S, 0.18 * S],
    [0, -0.14 * S, 0.22 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.036 * S, 0.042 * S, 0.046 * S, 0.042 * S, 0.036 * S], 18, 10);
  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.12 * S, 0.54 * S, 0.014 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const esc = makeMesh(`toaster_handle_esc_${sideTag}`, escGeo, matTrimChrome);
    esc.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.bodyBaseY + L.bodyH * 0.34, 0);
    animGroup.add(esc);

    const grip = markNamedPart(makeMesh(`toaster_side_handle_${sideTag}`, handleGeo, matBakelite));
    grip.position.set(sx * (L.bodyW * 0.5 - 0.02 * S), L.bodyBaseY + L.bodyH * 0.42, 0);
    if (sx < 0) grip.rotation.y = Math.PI;
    animGroup.add(grip);
  }
  handleGeo.dispose();
  escGeo.dispose();

  // 5. Right-Side (-X) Recessed Lever Track & Prismatic Lever Pivot
  const trackW = 0.068 * S;
  const trackH = 0.62 * S;
  const trackD = 0.16 * S;
  const trackGeo = makeRecessedPanel(trackW, trackH, trackD, 0.028 * S, 0.048 * S, 0.010 * S, { upAxis: '-x' });
  const trackMesh = markNamedPart(makeMesh('toaster_lever_track', trackGeo, matSlotDark));
  trackMesh.position.set(-L.bodyW * 0.5 + 0.004 * S, L.bodyBaseY + L.bodyH * 0.56, 0);
  animGroup.add(trackMesh);
  trackGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bodyW * 0.5 - 0.01 * S, L.leverRestY, 0], {
    role: 'lever_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.leverTravel, 0] },
    defaultOpenRatio: 1 - popAmount
  }));
  const leverSlideY = -(1 - popAmount) * L.leverTravel;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', { pos: [0, leverSlideY, 0] });

  const leverStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  const leverStem = makeMesh('toaster_lever_stem', leverStemGeo, matTrimChrome);
  leverStem.position.set(-0.075 * S, 0, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.072 * S, 0.24 * S, 0.026 * S, 2, 2.3));
  const paddleMesh = markNamedPart(makeMesh('toaster_lever_paddle', paddleGeo, matBakelite));
  paddleMesh.position.set(-0.18 * S, 0.008 * S, 0);
  leverOffset.add(paddleMesh);
  paddleGeo.dispose();

  const paddleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.018 * S, 0.16 * S, 0.008 * S, 1, 2.4));
  const paddleCap = makeMesh('toaster_lever_cap', paddleCapGeo, matAccent);
  paddleCap.position.set(-0.18 * S, 0.044 * S, 0);
  leverOffset.add(paddleCap);
  paddleCapGeo.dispose();

  // 6. Front (+Z) Controls: Rotary Browning Dial, Jeweled Pilot Lamp, Cancel Button & Retro Emblem
  const frontZ = L.bodyD * 0.5 - 0.012 * S;
  const dialX = -L.bodyW * 0.28;
  const dialY = L.bodyBaseY + L.bodyH * 0.58;

  const dialBezelGeo = makeLatheProfile([
    [0, 0],
    [L.dialRadius * 1.18, 0],
    [L.dialRadius * 1.14, 0.032 * S],
    [L.dialRadius * 0.98, 0.042 * S],
    [0, 0.042 * S]
  ], 22);
  const dialBezel = makeMesh('toaster_dial_bezel', dialBezelGeo, matTrimChrome);
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(dialX, dialY, frontZ);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [dialX, dialY, frontZ + 0.036 * S], {
    role: 'browning_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: 0.5
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_rot_offset', { rot: [0, 0, (0.5 - popAmount) * 1.2] });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.dialRadius * 0.88, 0],
    [L.dialRadius * 0.84, 0.068 * S],
    [L.dialRadius * 0.72, 0.082 * S],
    [0, 0.082 * S]
  ], 20);
  const knobMesh = markNamedPart(makeMesh('toaster_dial_knob', knobGeo, matBakelite));
  knobMesh.rotation.x = Math.PI * 0.5;
  dialOffset.add(knobMesh);
  knobGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.dialRadius * 0.68, 0.026 * S, 0.006 * S, 1, 2.5));
  const pointerMesh = makeMesh('toaster_dial_pointer', pointerGeo, matAccent);
  pointerMesh.position.set(0, L.dialRadius * 0.24, 0.084 * S);
  dialOffset.add(pointerMesh);
  pointerGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_toaster_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['1', '2', '3', '4', '5', '6'];
    for (let i = 0; i < labels.length; i++) {
      const ang = -Math.PI * 0.85 + (i / (labels.length - 1)) * Math.PI * 1.1;
      ctx2d.fillText(labels[i], cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72, 40);
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TOAST', cx, cy + r * 0.42, 110);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.10 });
  mountSurfaceDecal('toaster_dial_face', knobMesh, matDialDecal, [L.dialRadius * 1.32, L.dialRadius * 1.32], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: dialOffset
  });

  // Front Jeweled Pilot Lamp & Cancel Button (+X Side)
  const lampX = L.bodyW * 0.28;
  const lampY = L.bodyBaseY + L.bodyH * 0.62;
  const lampBezelGeo = makeLatheProfile([
    [0, 0],
    [L.lampRadius * 1.35, 0],
    [L.lampRadius * 1.24, 0.032 * S],
    [L.lampRadius * 0.96, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  const lampBezel = makeMesh('toaster_pilot_bezel', lampBezelGeo, matBrass);
  lampBezel.rotation.x = Math.PI * 0.5;
  lampBezel.position.set(lampX, lampY, frontZ);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampCoreGeo = new THREE.SphereGeometry(L.lampRadius * 0.76, 12, 10);
  const lampCore = markNamedPart(makeMesh('toaster_pilot_core', lampCoreGeo, matCoil, false));
  lampCore.position.set(lampX, lampY, frontZ + 0.032 * S);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampDomeGeo = new THREE.SphereGeometry(L.lampRadius * 0.98, 14, 10);
  const lampDome = makeMesh('toaster_pilot_lens', lampDomeGeo, matPilotGlass, false);
  lampDome.position.set(lampX, lampY, frontZ + 0.034 * S);
  animGroup.add(lampDome);
  lampDomeGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.048 * S, 0.014 * S, 1, 2.4));
  const cancelBtn = markNamedPart(makeMesh('toaster_cancel_button', btnGeo, matAccent));
  cancelBtn.position.set(lampX, lampY - 0.14 * S, frontZ + 0.018 * S);
  animGroup.add(cancelBtn);
  btnGeo.dispose();

  // Front Center Art Deco Brand Badge Decal
  const matBadgeDecal = makeCanvasDecal('mat_toaster_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHROME-O-MATIC', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GIANT SERIES 5000', w * 0.5, h * 0.74, w - 64);
  }, { width: 512, height: 160, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('toaster_brand_badge', bodyMesh, matBadgeDecal, [L.bodyW * 0.34, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Rear (-Z) Detail: Pull-Out Crumb Drawer, Spec Plate & Grounded Braided Power Cord
  const rearZ = -L.bodyD * 0.5 + 0.010 * S;
  const crumbPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [0, L.plinthY + L.plinthH * 0.52, -L.plinthD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-0.36 * S, 0] },
    defaultOpenRatio: 0
  }));
  const crumbOffset = makeOffsetGroup(crumbPivot, 'crumb_drawer_offset', { pos: [0, 0, 0] });

  const crumbFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, L.plinthH * 0.62, 0.044 * S, 0.012 * S, 1, 2.5));
  const crumbFace = markNamedPart(makeMesh('toaster_crumb_drawer', crumbFaceGeo, matTrimChrome));
  crumbFace.position.set(0, 0, -0.016 * S);
  crumbOffset.add(crumbFace);
  crumbFaceGeo.dispose();

  const crumbPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.042 * S, 0.010 * S, 1, 2.5));
  const crumbPull = makeMesh('toaster_crumb_pull', crumbPullGeo, matBakelite);
  crumbPull.position.set(0, 0, -0.046 * S);
  crumbOffset.add(crumbPull);
  crumbPullGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_toaster_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E4ECF2';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL GT-5000 · 240V', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HEAVY DUTY CHROME', w * 0.5, h * 0.70, w - 44);
  }, { width: 384, height: 144, roughness: 0.34, metalness: 0.40 });
  mountSurfaceDecal('toaster_rear_spec_plate', bodyMesh, matRearPlateDecal, [L.bodyW * 0.32, 0.13 * S], {
    face: '-z',
    offsetUV: [0, 0.12 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Rear Power Cord Grommet, Grounded Braided Cable & 3-Prong Plug
  const cordX = L.bodyW * 0.30;
  const cordExitY = L.plinthY + L.plinthH * 0.52;
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.044 * S, 0.036 * S],
    [0.030 * S, 0.082 * S],
    [0, 0.082 * S]
  ], 12);
  const grommet = makeMesh('toaster_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(cordX, cordExitY, -L.plinthD * 0.5 + 0.01 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const rCord = 0.022 * S;
  const cordPts = [
    [cordX, cordExitY, -L.plinthD * 0.5 - 0.05 * S],
    [cordX + 0.06 * S, cordExitY * 0.55, -L.plinthD * 0.5 - 0.24 * S],
    [cordX + 0.24 * S, rCord, -L.plinthD * 0.5 - 0.38 * S],
    [cordX + 0.42 * S, rCord, -L.plinthD * 0.5 - 0.26 * S],
    [cordX + 0.48 * S, rCord * 1.4, -L.plinthD * 0.5 - 0.06 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, 22, 8);
  const cordMesh = markNamedPart(makeMesh('toaster_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.115 * S, 0.018 * S, 1, 2.4));
  const plugBody = makeMesh('toaster_power_plug', plugBodyGeo, matBakelite);
  plugBody.position.set(cordX + 0.48 * S, 0.036 * S, -L.plinthD * 0.5 - 0.02 * S);
  animGroup.add(plugBody);
  plugBodyGeo.dispose();

  const prongGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.052 * S, 0.003 * S, 1, 2.8);
  for (const [pi, px, py] of [[1, -0.024, 0.006], [2, 0.024, 0.006], [3, 0, -0.016]]) {
    const prong = makeMesh(`toaster_plug_prong_${pi}`, prongGeo, matBrass);
    prong.position.set(cordX + 0.48 * S + px * S, 0.036 * S + py * S, -L.plinthD * 0.5 + 0.055 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // Rear & Front Rivets for Chunky Tactile Hardware
  const rRivet = 0.016 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`toaster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.bodyW * 0.40), L.bodyBaseY + 0.08 * S, sz * (L.bodyD * 0.5 - 0.008 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 8. Synchronized Pop-Up Toast Carriage Pivot & Sculpted Giant Toast Slices
  const toastBaseY = L.deckTopY - 0.34 * S;
  const toastPivot = markNamedPart(mountPivotAtLocal('toast_carriage_pivot', animGroup, [0, toastBaseY, 0], {
    role: 'toast_carriage',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.toastRise] },
    defaultOpenRatio: popAmount
  }));
  const toastSlideY = popAmount * L.toastRise;
  const toastOffset = makeOffsetGroup(toastPivot, 'toast_pop_offset', { pos: [0, toastSlideY, 0] });

  if (hasToastSlices) {
    const tW = L.slotLen * 0.88;
    const tH = 0.66 * S;
    const tThick = L.slotW * 0.56;
    const hw = tW * 0.5;
    const waistW = hw * 0.90;
    const crownW = hw * 1.04;

    const crustPts = [
      [-waistW, 0],
      [waistW, 0],
      [waistW * 1.02, tH * 0.58],
      [crownW, tH * 0.78],
      [crownW * 0.82, tH * 0.95],
      [crownW * 0.36, tH],
      [-crownW * 0.36, tH],
      [-crownW * 0.82, tH * 0.95],
      [-crownW, tH * 0.78],
      [-waistW * 1.02, tH * 0.58]
    ];
    const crumbPts = crustPts.map(([px, py]) => [px * 0.87, 0.045 * S + (py - 0.045 * S) * 0.88]);

    const crustGeo = makeBeveledExtrude(crustPts, tThick, 0.016 * S, {
      axis: 'z', cornerRadius: 0.045 * S, bevelSegments: 2
    });
    const crumbGeo = makeBeveledExtrude(crumbPts, tThick + 0.016 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.036 * S, bevelSegments: 1
    });
    const butterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, 0.16 * S, 0.012 * S, 2, 2.2));

    for (let i = 0; i < slotZPositions.length; i++) {
      const sz = slotZPositions[i];
      const tiltZ = (rand() - 0.5) * 0.05;
      const sliceGroup = K.makeGroup(`toast_slice_grp_${i + 1}`);
      sliceGroup.position.set(0, 0, sz);
      sliceGroup.rotation.z = tiltZ;
      toastOffset.add(sliceGroup);

      const crustMesh = markNamedPart(makeMesh(`toast_crust_${i + 1}`, crustGeo, matToastCrust));
      sliceGroup.add(crustMesh);

      const crumbMesh = makeMesh(`toast_crumb_${i + 1}`, crumbGeo, matToastCrumb);
      sliceGroup.add(crumbMesh);

      if (i === slotZPositions.length - 1) {
        const butter = markNamedPart(makeMesh('toast_butter_pat', butterGeo, matButter));
        butter.position.set(0.08 * S, tH * 0.62, tThick * 0.5 + 0.016 * S);
        butter.rotation.set(Math.PI * 0.5, 0.12, 0.24);
        sliceGroup.add(butter);
      }
    }
    crustGeo.dispose();
    crumbGeo.dispose();
    butterGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckTopY - 0.10 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (let i = 0; i < slotZPositions.length; i++) {
    addSocket(`slot_${i + 1}`, toastOffset, [0, 0.58 * S, slotZPositions[i]], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }

  addAutoCollider([plinthMesh, bodyMesh, deckMesh], {
    name: 'col_toaster_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_toaster_lever',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
  });
  if (hasToastSlices) {
    addAutoCollider(toastOffset, {
      name: 'col_toast_carriage',
      type: 'box',
      parentNode: toastOffset,
      layer: 'prop'
    });
  }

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