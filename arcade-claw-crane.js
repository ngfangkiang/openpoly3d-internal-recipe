// Asset: arcade_claw_crane | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized arcade claw crane cabinet with cantilevered control deck, recessed prize chute,
// 3-sided glass showcase, X-Y gantry + 3-prong mechanical claw, and packed vinyl plushie prizes.

export const meta = {
  id: 'arcade_claw_crane',
  name: 'Arcade Claw Crane',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'loot_source', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['arcade', 'claw', 'crane', 'retro', 'minigame', 'prize', 'machine', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the prize bed floor for placing custom plushies or collectibles',
    slot_1: 'Grab focal point inside the 3-prong claw for attaching a lifted prize',
    top_stack: 'Top center of the marquee canopy for stacking signage or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_candy',
      options: ['neon_candy', 'retro_crimson', 'cyber_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    hasPlushPrizes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clawDrop: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Candy Arcade',
      values: { colorway: 'neon_candy', accentColor: '', cabinetWidth: 0.86, hasPlushPrizes: true, clawDrop: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crane',
      values: { colorway: 'retro_crimson', accentColor: '', cabinetWidth: 0.72, hasPlushPrizes: false, clawDrop: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Jumbo Cyber Claw',
      values: { colorway: 'cyber_mint', accentColor: '', cabinetWidth: 1.08, hasPlushPrizes: true, clawDrop: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Arcade Glow',
      values: { colorway: 'neon_candy', accentColor: '#00E5FF', cabinetWidth: 0.90, hasPlushPrizes: true, clawDrop: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Restock Cabinet',
      values: { colorway: 'retro_crimson', accentColor: '#FF9E2C', cabinetWidth: 0.96, hasPlushPrizes: false, clawDrop: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_arcade_stool',
    'arcade_token_changer',
    'gacha_capsule_dispenser',
    'neon_arcade_standee'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_candy', 'retro_crimson', 'cyber_mint'], 'neon_candy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.72, 1.08, 0.86);
  const hasPlushPrizes = options.hasPlushPrizes !== undefined ? Boolean(options.hasPlushPrizes) : true;
  const clawDrop = clamp(options.clawDrop, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasPlushPrizes, clawDrop, nightMode, scale: scaleVal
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
    neon_candy: {
      body: '#E84A7F',
      trim: '#FFF3E0',
      deck: '#32384D',
      accent: '#00E5FF',
      plushA: '#FFD166',
      plushB: '#7BDFF2',
      plushC: '#B8F2E6',
      marqueeBg: '#241B4B'
    },
    retro_crimson: {
      body: '#C93B4B',
      trim: '#F6E8D2',
      deck: '#2E333B',
      accent: '#FF9E2C',
      plushA: '#F4A261',
      plushB: '#56A846',
      plushC: '#E9C46A',
      marqueeBg: '#3A141E'
    },
    cyber_mint: {
      body: '#2EA88F',
      trim: '#EBF7F5',
      deck: '#262F3D',
      accent: '#FF3B6B',
      plushA: '#FF9F1C',
      plushB: '#A78BFA',
      plushC: '#FDE047',
      marqueeBg: '#102A33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_candy;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.78 * S;
  const footH = 0.042 * S;
  const baseH = 0.78 * S;
  const baseTopY = footH + baseH;
  const showcaseH = 0.82 * S;
  const showcaseTopY = baseTopY + showcaseH;
  const canopyH = 0.28 * S;
  const topY = showcaseTopY + canopyH;
  const pillarW = 0.068 * S;
  const deckW = cabW * 0.94;
  const deckH = 0.11 * S;
  const deckD = 0.22 * S;
  const deckY = baseTopY - 0.055 * S;
  const deckZ = cabD * 0.5 + deckD * 0.42;
  const gantryY = showcaseTopY - 0.085 * S;
  const gantryTravelX = Math.max(0.10 * S, cabW * 0.5 - pillarW - 0.11 * S);
  const maxDropY = 0.40 * S;
  const chuteW = cabW * 0.36;
  const chuteH = 0.34 * S;
  const chuteX = -cabW * 0.24;
  const chuteY = footH + 0.25 * S;
  const coinX = cabW * 0.25;
  const coinY = footH + 0.38 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, cabW, cabD, footH, baseH, baseTopY, showcaseH, showcaseTopY,
    canopyH, topY, pillarW, deckW, deckH, deckD, deckY, deckZ,
    gantryY, gantryTravelX, maxDropY, chuteW, chuteH, chuteX, chuteY,
    coinX, coinY, smooth
  });

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, clearcoat: 0.18, clearcoatRoughness: 0.32
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.04
  });
  const matDeck = makeMat('mat_cab_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.62, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: '#2A2E36', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_cab_chrome', 'metal_hardware', {
    color: '#C8D3DF', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_cab_dark_metal', 'metal_hardware', {
    color: '#3B424D', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cab_led', 'emissive_core', {
    color: accentHex, roughness: 0.18, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matPlushA = makeMat('mat_plush_a', 'cloth_accent', {
    color: pal.plushA, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matPlushB = makeMat('mat_plush_b', 'cloth_accent', {
    color: pal.plushB, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matPlushC = makeMat('mat_plush_c', 'cloth_accent', {
    color: pal.plushC, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matEye = makeMat('mat_plush_eye', 'organic_skin', {
    color: '#1E222B', roughness: 0.12, metalness: 0.10
  });
  const matCapsule = makeMat('mat_capsule_shell', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.18, metalness: 0.06
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.marqueeBg);
    grad.addColorStop(0.5, '#3B1E6D');
    grad.addColorStop(1, pal.marqueeBg);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#FFD166';
    for (const [sx, sy, sr] of [[56, h * 0.5, 18], [w - 56, h * 0.5, 18], [104, 42, 8], [w - 104, h - 42, 8]]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLAW STAR', w * 0.5, h * 0.47, w - 160);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('GRAB YOUR PRIZE!', w * 0.5, h * 0.78, w - 160);
  }, {
    width: 512, height: 192, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matBackdropDecal = makeCanvasDecal('mat_backdrop_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#FFF6E5');
    grad.addColorStop(1, '#FCE1EE');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(232, 74, 127, 0.14)';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(i * (w / 6), 0, w / 12, h);
    }
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRIZE ZONE', w * 0.5, h * 0.22, w - 72);
  }, { width: 256, height: 256, roughness: 0.55, metalness: 0.02, transparent: false });

  const matScreenDecal = makeCanvasDecal('mat_credit_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38465E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CR 02  30s', w * 0.5, h * 0.52, w - 24);
  }, {
    width: 256, height: 96, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_candy;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_deck) matByName.mat_cab_deck.color.set(p.deck);
    if (matByName.mat_plush_a) matByName.mat_plush_a.color.set(p.plushA);
    if (matByName.mat_plush_b) matByName.mat_plush_b.color.set(p.plushB);
    if (matByName.mat_plush_c) matByName.mat_plush_c.color.set(p.plushC);
    if (matByName.mat_cab_led) {
      matByName.mat_cab_led.color.set(aHex);
      setDayEmissive(matByName.mat_cab_led, aHex, 0.22);
      setNightEmissive(matByName.mat_cab_led, aHex, 1.35);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_marquee_decal, '#FFFFFF', 1.05);
    }
    if (matByName.mat_credit_screen) {
      setDayEmissive(matByName.mat_credit_screen, aHex, 0.25);
      setNightEmissive(matByName.mat_credit_screen, aHex, 1.15);
    }
  });

  // 1. Lower Base Cabinet & Leveling Feet
  const footGeo = makeLatheProfile(
    [[0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0.032 * S, L.footH], [0, L.footH]],
    14
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.08 * S), 0, sz * (L.cabD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW + 0.018 * S, 0.052 * S, L.cabD + 0.018 * S, 0.014 * S, 2, L.smooth);
  const plinthMesh = makeMesh('cab_base_plinth', plinthGeo, matDeck);
  plinthMesh.position.set(0, L.footH + 0.022 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRoundedBox(L.cabW, L.baseH, L.cabD, 0.026 * S, 2, L.smooth);
  const baseMesh = markNamedPart(makeMesh('cab_lower_body', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const beltTrimGeo = makeRoundedBox(L.cabW + 0.024 * S, 0.036 * S, L.cabD + 0.024 * S, 0.012 * S, 2, L.smooth);
  const beltTrim = makeMesh('cab_belt_trim', beltTrimGeo, matTrim);
  beltTrim.position.set(0, L.baseTopY - 0.014 * S, 0);
  animGroup.add(beltTrim);
  beltTrimGeo.dispose();

  // Front Recessed Prize Chute + Hinged Flap Door (door_l_pivot)
  const chuteDepth = 0.065 * S;
  const chuteFrameGeo = makeRecessedPanel(L.chuteW, L.chuteH, chuteDepth, 0.026 * S, 0.045 * S, 0.008 * S, { face: '+z' });
  const chuteFrame = markNamedPart(makeMesh('prize_chute_frame', chuteFrameGeo, matTrim));
  chuteFrame.position.set(L.chuteX, L.chuteY, L.cabD * 0.5 + chuteDepth * 0.5 - 0.012 * S);
  animGroup.add(chuteFrame);
  chuteFrameGeo.dispose();

  const chuteBackGeo = makeRoundedBox(L.chuteW - 0.056 * S, L.chuteH - 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const chuteBack = makeMesh('prize_chute_backing', chuteBackGeo, matDeck);
  chuteBack.position.set(L.chuteX, L.chuteY, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(chuteBack);
  chuteBackGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [L.chuteX, L.chuteY + L.chuteH * 0.5 - 0.030 * S, L.cabD * 0.5 + chuteDepth - 0.020 * S],
    {
      role: 'prize_chute_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-72, 0] },
      defaultOpenRatio: 0
    }
  ));
  const flapGeo = makeRoundedBox(L.chuteW - 0.060 * S, L.chuteH - 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const flapMesh = markNamedPart(makeMesh('prize_chute_flap', flapGeo, matGlass, false));
  flapMesh.position.set(0, -(L.chuteH - 0.068 * S) * 0.5, 0);
  doorPivot.add(flapMesh);
  flapGeo.dispose();

  const pushBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.092 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const pushBar = makeMesh('prize_chute_push_bar', pushBarGeo, matChrome);
  pushBar.position.set(0, -(L.chuteH - 0.095 * S), 0.010 * S);
  doorPivot.add(pushBar);
  pushBarGeo.dispose();

  // Coin Acceptor & Service Door (Right Front)
  const coinPanelW = L.cabW * 0.28;
  const coinPanelH = 0.28 * S;
  const coinPanelD = 0.032 * S;
  const coinDoorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(coinPanelW, coinPanelH, coinPanelD, 0.018 * S, 0.014 * S, 0.006 * S, { face: '+z' }));
  const coinDoor = markNamedPart(makeMesh('coin_service_door', coinDoorGeo, matDarkMetal));
  coinDoor.position.set(L.coinX, L.coinY, L.cabD * 0.5 + coinPanelD * 0.5 - 0.006 * S);
  animGroup.add(coinDoor);
  coinDoorGeo.dispose();

  const coinBtnGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  for (const [ci, cx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const coinBtn = makeMesh(`coin_slot_btn_${ci}`, coinBtnGeo, matLed, false);
    coinBtn.position.set(L.coinX + cx, L.coinY + 0.045 * S, L.cabD * 0.5 + coinPanelD - 0.002 * S);
    animGroup.add(coinBtn);
  }
  coinBtnGeo.dispose();

  const coinReturnGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const coinReturn = makeMesh('coin_return_cup', coinReturnGeo, matChrome);
  coinReturn.position.set(L.coinX, L.coinY - 0.055 * S, L.cabD * 0.5 + coinPanelD - 0.004 * S);
  animGroup.add(coinReturn);
  coinReturnGeo.dispose();

  // 2. Cantilevered Control Deck, Joystick (lever_pivot) & Arcade Buttons
  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.022 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('control_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY, L.deckZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckBumperGeo = makeRoundedBox(L.deckW + 0.016 * S, 0.028 * S, L.deckD + 0.016 * S, 0.010 * S, 2, L.smooth);
  const deckBumper = makeMesh('control_deck_bumper', deckBumperGeo, matTrim);
  deckBumper.position.set(0, L.deckY, L.deckZ);
  animGroup.add(deckBumper);
  deckBumperGeo.dispose();

  const deckTopY = L.deckY + L.deckH * 0.5;
  const joyX = -L.deckW * 0.24;
  const joyZ = L.deckZ + 0.012 * S;

  const joyWasherGeo = makeLatheProfile(
    [[0, 0], [0.042 * S, 0], [0.042 * S, 0.009 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]],
    16
  );
  const joyWasher = makeMesh('joystick_base_washer', joyWasherGeo, matRubber);
  joyWasher.position.set(joyX, deckTopY - 0.003 * S, joyZ);
  animGroup.add(joyWasher);
  joyWasherGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [joyX, deckTopY + 0.010 * S, joyZ], {
    role: 'joystick_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-24, 24] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [0.12, 0, -0.08] });

  const shaftGeo = makeLatheProfile(
    [[0, -0.008 * S], [0.0085 * S, -0.008 * S], [0.0085 * S, 0.072 * S], [0, 0.072 * S]],
    12
  );
  const shaftMesh = makeMesh('joystick_shaft', shaftGeo, matChrome);
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const rBall = 0.027 * S;
  const ballGeo = new THREE.SphereGeometry(rBall, 14, 10);
  const ballMesh = markNamedPart(makeMesh('joystick_ball_top', ballGeo, matBody));
  ballMesh.position.set(0, 0.076 * S, 0);
  leverOffset.add(ballMesh);
  ballGeo.dispose();

  const rBtn = 0.028 * S;
  const btnBezelGeo = makeLatheProfile(
    [[0, 0], [rBtn * 1.24, 0], [rBtn * 1.18, 0.014 * S], [rBtn * 0.92, 0.016 * S], [0, 0.016 * S]],
    14
  );
  const btnCapGeo = makeLatheProfile(
    [[0, 0], [rBtn, 0], [rBtn * 0.96, 0.018 * S], [rBtn * 0.72, 0.024 * S], [0, 0.025 * S]],
    14
  );
  for (const [bi, bx, bz] of [[1, 0.04 * S, 0.02 * S], [2, 0.14 * S, -0.01 * S]]) {
    const bezel = makeMesh(`arcade_btn_bezel_${bi}`, btnBezelGeo, matChrome);
    bezel.position.set(bx, deckTopY - 0.002 * S, L.deckZ + bz);
    animGroup.add(bezel);
    const cap = makeMesh(`arcade_btn_cap_${bi}`, btnCapGeo, matLed, false);
    cap.position.set(bx, deckTopY + 0.006 * S, L.deckZ + bz);
    animGroup.add(cap);
  }
  btnBezelGeo.dispose(); btnCapGeo.dispose();

  mountSurfaceDecal('credit_led_display', deckMesh, matScreenDecal, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [L.deckW * 0.24, 0],
    surfaceOffset: 0.009 * S,
    parent: animGroup
  });

  // 3. Upper Showcase Chamber (4 Corner Pillars, LED Strips, Back Wall, 3-Sided Glass)
  const prizeFloorGeo = makeRoundedBox(L.cabW - 0.04 * S, 0.028 * S, L.cabD - 0.04 * S, 0.008 * S, 1, 2.5);
  const prizeFloor = makeMesh('prize_bed_floor', prizeFloorGeo, matTrim);
  prizeFloor.position.set(0, L.baseTopY + 0.010 * S, 0);
  animGroup.add(prizeFloor);
  prizeFloorGeo.dispose();

  // Internal prize chute drop-box walls (front-left corner)
  const hopperW = L.cabW * 0.30;
  const hopperD = L.cabD * 0.34;
  const hopperH = 0.22 * S;
  const hopperX = -L.cabW * 0.5 + L.pillarW + hopperW * 0.5;
  const hopperZ = L.cabD * 0.5 - L.pillarW - hopperD * 0.5;
  const hopperWallXGeo = makeRoundedBox(0.016 * S, hopperH, hopperD, 0.004 * S, 1, 2.5);
  const hopperWallX = makeMesh('prize_hopper_wall_x', hopperWallXGeo, matGlass, false);
  hopperWallX.position.set(hopperX + hopperW * 0.5, L.baseTopY + hopperH * 0.5 + 0.016 * S, hopperZ);
  animGroup.add(hopperWallX);
  hopperWallXGeo.dispose();

  const hopperWallZGeo = makeRoundedBox(hopperW, hopperH, 0.016 * S, 0.004 * S, 1, 2.5);
  const hopperWallZ = makeMesh('prize_hopper_wall_z', hopperWallZGeo, matGlass, false);
  hopperWallZ.position.set(hopperX, L.baseTopY + hopperH * 0.5 + 0.016 * S, hopperZ - hopperD * 0.5);
  animGroup.add(hopperWallZ);
  hopperWallZGeo.dispose();

  const pillarGeo = makeRoundedBox(L.pillarW, L.showcaseH + 0.024 * S, L.pillarW, 0.014 * S, 2, L.smooth);
  const ledStripGeo = makeRoundedBox(0.014 * S, L.showcaseH - 0.06 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.cabW * 0.5 - L.pillarW * 0.5);
      const pz = sz * (L.cabD * 0.5 - L.pillarW * 0.5);
      const pillar = makeMesh(`showcase_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matBody);
      pillar.position.set(px, L.baseTopY + L.showcaseH * 0.5, pz);
      animGroup.add(pillar);

      if (sz > 0) {
        const strip = makeMesh(`showcase_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matLed, false);
        strip.position.set(px - sx * (L.pillarW * 0.42), L.baseTopY + L.showcaseH * 0.5, pz - 0.026 * S);
        animGroup.add(strip);
      }
    }
  }
  pillarGeo.dispose(); ledStripGeo.dispose();

  // Solid Back Wall + Interior Backdrop Mural + Rear Service Details (back_34 polish)
  const backWallGeo = makeRoundedBox(L.cabW - L.pillarW * 1.4, L.showcaseH + 0.01 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  const backWall = markNamedPart(makeMesh('showcase_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.baseTopY + L.showcaseH * 0.5, -L.cabD * 0.5 + 0.024 * S);
  animGroup.add(backWall);
  backWallGeo.dispose();

  mountSurfaceDecal('showcase_back_mural', backWall, matBackdropDecal, [L.cabW - L.pillarW * 2.2, L.showcaseH - 0.08 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.62, L.baseH * 0.56, 0.026 * S, 0.022 * S, 0.012 * S, 0.006 * S, { face: '-z' });
  const rearPanel = makeMesh('rear_service_hatch', rearPanelGeo, matDarkMetal);
  rearPanel.position.set(0, L.footH + L.baseH * 0.46, -L.cabD * 0.5 - 0.005 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearVentGeo = makeLatheProfile(
    [[0, 0], [0.068 * S, 0], [0.068 * S, 0.014 * S], [0.056 * S, 0.018 * S], [0, 0.018 * S]],
    14
  );
  const rearVent = makeMesh('rear_cooling_fan_grille', rearVentGeo, matChrome);
  rearVent.rotation.x = -Math.PI / 2;
  rearVent.position.set(0, L.baseTopY + L.showcaseH * 0.55, -L.cabD * 0.5 + 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // 3-Sided Showcase Glass Panes
  const frontGlassGeo = new THREE.BoxGeometry(L.cabW - L.pillarW * 1.9, L.showcaseH - 0.03 * S, 0.008 * S);
  const frontGlass = makeMesh('showcase_glass_front', frontGlassGeo, matGlass, false);
  frontGlass.position.set(0, L.baseTopY + L.showcaseH * 0.5, L.cabD * 0.5 - L.pillarW * 0.48);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  const sideGlassGeo = new THREE.BoxGeometry(0.008 * S, L.showcaseH - 0.03 * S, L.cabD - L.pillarW * 1.9);
  for (const sx of [-1, 1]) {
    const sideGlass = makeMesh(`showcase_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sideGlass.position.set(sx * (L.cabW * 0.5 - L.pillarW * 0.48), L.baseTopY + L.showcaseH * 0.5, 0);
    animGroup.add(sideGlass);
  }
  sideGlassGeo.dispose();

  // 4. Overhead X-Y Gantry Rail System & 3-Prong Mechanical Claw
  const railGeo = makeRoundedBox(0.022 * S, 0.026 * S, L.cabD - L.pillarW * 1.6, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`gantry_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome);
    sideRail.position.set(sx * (L.cabW * 0.5 - L.pillarW * 0.95), L.gantryY, 0);
    animGroup.add(sideRail);
  }
  railGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - L.pillarW * 1.7, 0.030 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const bridgeMesh = markNamedPart(makeMesh('gantry_bridge_beam', bridgeGeo, matChrome));
  bridgeMesh.position.set(0, L.gantryY + 0.008 * S, 0.02 * S);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const carriagePivot = markNamedPart(mountPivotAtLocal('claw_carriage_pivot', animGroup, [0, L.gantryY, 0.02 * S], {
    role: 'gantry_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.gantryTravelX, L.gantryTravelX] }
  }));

  const trolleyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  const trolleyMesh = markNamedPart(makeMesh('claw_gantry_trolley', trolleyGeo, matDarkMetal));
  carriagePivot.add(trolleyMesh);
  trolleyGeo.dispose();

  const dropOffsetY = -clawDrop * L.maxDropY;
  const clawDropPivot = markNamedPart(mountPivotAtLocal('claw_drop_pivot', carriagePivot, [0, -0.042 * S, 0], {
    role: 'claw_winch_drop',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.maxDropY, 0] },
    defaultOpenRatio: clawDrop
  }));
  const clawDropOffset = makeOffsetGroup(clawDropPivot, 'claw_drop_offset', { pos: [0, dropOffsetY, 0] });

  // Winch cable dynamically bridges trolley to claw head
  const cableMesh = makeStrutBetween(
    'claw_winch_cable',
    [0, -0.012 * S, 0],
    [0, -0.042 * S + dropOffsetY - 0.02 * S, 0],
    0.0055 * S,
    matChrome,
    { embed: 0.012 * S, radialSeg: 8, parent: carriagePivot }
  );
  cableMesh.castShadow = false;

  const clawBellGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [
      [0, 0.012 * S],
      [0.026 * S, 0.012 * S],
      [0.042 * S, -0.018 * S],
      [0.046 * S, -0.056 * S],
      [0.032 * S, -0.072 * S],
      [0, -0.072 * S]
    ],
    16
  ));
  const clawBell = markNamedPart(makeMesh('claw_head_housing', clawBellGeo, matChrome));
  clawDropOffset.add(clawBell);
  clawBellGeo.dispose();

  const clawRingGeo = new THREE.TorusGeometry(0.045 * S, 0.007 * S, 8, 16);
  const clawRing = makeMesh('claw_head_collar', clawRingGeo, matLed, false);
  clawRing.rotation.x = Math.PI / 2;
  clawRing.position.set(0, -0.042 * S, 0);
  clawDropOffset.add(clawRing);
  clawRingGeo.dispose();

  // 3 Sculpted Stainless Claw Prongs + Rubber Gripper Tips
  const spreadFactor = 1.0 + Math.sin(clawDrop * Math.PI) * 0.35;
  const rProng = 0.0085 * S;
  const prongPts = [
    [0.028 * S, -0.058 * S, 0],
    [0.068 * S * spreadFactor, -0.105 * S, 0],
    [0.078 * S * spreadFactor, -0.168 * S, 0],
    [0.042 * S * spreadFactor, -0.218 * S, 0]
  ];
  const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [rProng * 1.1, rProng, rProng * 0.9, rProng * 0.72], 10, 7));
  const tipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let pi = 0; pi < 3; pi++) {
    const ang = (pi * Math.PI * 2) / 3;
    const prongGroup = new THREE.Group();
    prongGroup.name = `claw_prong_arm_${pi + 1}`;
    prongGroup.rotation.y = ang;
    const prongMesh = makeMesh(`claw_prong_${pi + 1}`, prongGeo, matChrome);
    prongGroup.add(prongMesh);
    const tipMesh = makeMesh(`claw_prong_tip_${pi + 1}`, tipGeo, matRubber);
    tipMesh.position.set(prongPts[3][0], prongPts[3][1], 0);
    prongGroup.add(tipMesh);
    clawDropOffset.add(prongGroup);
  }
  prongGeo.dispose(); tipGeo.dispose();

  // 5. Vinyl Plushie Prizes & Gacha Capsules (Structure Knob: hasPlushPrizes)
  const deckSurfaceY = L.baseTopY + 0.024 * S;
  if (hasPlushPrizes) {
    const prizeBedW = L.cabW - L.pillarW * 2.4;
    const prizeBedD = L.cabD - L.pillarW * 2.4;
    const packed = packObjectsInBounds(
      [
        { id: 'plush_1', radius: 0.095 * S },
        { id: 'plush_2', radius: 0.092 * S },
        { id: 'plush_3', radius: 0.088 * S },
        { id: 'cap_1', radius: 0.062 * S },
        { id: 'cap_2', radius: 0.062 * S },
        { id: 'cap_3', radius: 0.058 * S }
      ],
      prizeBedW,
      prizeBedD,
      0.018 * S
    );

    const plushMats = [matPlushA, matPlushB, matPlushC];
    const rPlushBody = 0.068 * S;
    const plushBodyGeo = makeSmoothBlob(rPlushBody, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 1.08, scaleZ: 0.92, seed: 11 });
    const plushHeadGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.08, scaleY: 0.96, scaleZ: 0.96, seed: 17 });
    const plushEarGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    const plushEyeGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const capTopGeo = makeLatheProfile(
      [[0, 0], [0.048 * S, 0], [0.047 * S, 0.020 * S], [0.036 * S, 0.038 * S], [0.018 * S, 0.047 * S], [0, 0.048 * S]],
      12
    );

    let plushIdx = 0;
    for (const item of packed) {
      // Keep the front-left prize hopper clear
      if (item.x < hopperX + hopperW * 0.5 + 0.05 * S && item.z > hopperZ - hopperD * 0.5 - 0.05 * S) {
        continue;
      }
      const yaw = (rand() - 0.5) * 1.4;
      const tilt = (rand() - 0.5) * 0.12;
      if (item.id.startsWith('plush_')) {
        const pMat = plushMats[plushIdx % plushMats.length];
        plushIdx += 1;
        const pGroup = new THREE.Group();
        pGroup.name = `prize_${item.id}`;
        pGroup.position.set(item.x, deckSurfaceY + rPlushBody * 0.88, item.z);
        pGroup.rotation.set(tilt, yaw, tilt * 0.5);

        const body = makeMesh(`prize_${item.id}_body`, plushBodyGeo, pMat);
        pGroup.add(body);
        const head = makeMesh(`prize_${item.id}_head`, plushHeadGeo, pMat);
        head.position.set(0, 0.095 * S, 0.008 * S);
        pGroup.add(head);
        for (const es of [-1, 1]) {
          const ear = makeMesh(`prize_${item.id}_ear_${es > 0 ? 'l' : 'r'}`, plushEarGeo, pMat);
          ear.position.set(es * 0.042 * S, 0.138 * S, 0.004 * S);
          pGroup.add(ear);
          const eye = makeMesh(`prize_${item.id}_eye_${es > 0 ? 'l' : 'r'}`, plushEyeGeo, matEye);
          eye.position.set(es * 0.020 * S, 0.098 * S, 0.058 * S);
          pGroup.add(eye);
        }
        animGroup.add(pGroup);
      } else {
        const cMat = plushMats[plushIdx % plushMats.length];
        plushIdx += 1;
        const cGroup = new THREE.Group();
        cGroup.name = `prize_${item.id}`;
        cGroup.position.set(item.x, deckSurfaceY + 0.046 * S, item.z);
        cGroup.rotation.set(0.25 + tilt, yaw, 0.18);
        const topHalf = makeMesh(`prize_${item.id}_top`, capTopGeo, cMat);
        cGroup.add(topHalf);
        const botHalf = makeMesh(`prize_${item.id}_bot`, capTopGeo, matCapsule);
        botHalf.rotation.x = Math.PI;
        cGroup.add(botHalf);
        animGroup.add(cGroup);
      }
    }
    plushBodyGeo.dispose(); plushHeadGeo.dispose(); plushEarGeo.dispose(); plushEyeGeo.dispose(); capTopGeo.dispose();
  }

  // 6. Crown Marquee Header & Topper Sign
  const canopyGeo = makeRoundedBox(L.cabW + 0.036 * S, L.canopyH, L.cabD + 0.036 * S, 0.028 * S, 2, L.smooth);
  const canopyMesh = markNamedPart(makeMesh('marquee_canopy', canopyGeo, matBody));
  canopyMesh.position.set(0, L.showcaseTopY + L.canopyH * 0.5, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const crownTrimGeo = makeRoundedBox(L.cabW + 0.052 * S, 0.032 * S, L.cabD + 0.052 * S, 0.010 * S, 2, L.smooth);
  const crownTrim = makeMesh('marquee_crown_trim', crownTrimGeo, matTrim);
  crownTrim.position.set(0, L.topY - 0.012 * S, 0);
  animGroup.add(crownTrim);
  crownTrimGeo.dispose();

  const marqueeBoxW = L.cabW - 0.08 * S;
  const marqueeBoxH = L.canopyH - 0.075 * S;
  const marqueeBoxGeo = makeRecessedPanel(marqueeBoxW, marqueeBoxH, 0.032 * S, 0.022 * S, 0.014 * S, 0.008 * S, { face: '+z' });
  const marqueeBox = markNamedPart(makeMesh('marquee_sign_frame', marqueeBoxGeo, matTrim));
  marqueeBox.position.set(0, L.showcaseTopY + L.canopyH * 0.5, L.cabD * 0.5 + 0.024 * S);
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  mountSurfaceDecal('marquee_front_sign', marqueeBox, matMarqueeDecal, [marqueeBoxW - 0.052 * S, marqueeBoxH - 0.052 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.011 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Top-down detail: twin recessed speaker grilles & optional star topper crown
  const roofVentGeo = makeRoundedBox(0.18 * S, 0.022 * S, 0.14 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const roofVent = makeMesh(`roof_speaker_grille_${sx > 0 ? 'l' : 'r'}`, roofVentGeo, matDarkMetal);
    roofVent.position.set(sx * L.cabW * 0.28, L.topY + 0.006 * S, -0.04 * S);
    animGroup.add(roofVent);
  }
  roofVentGeo.dispose();

  if (hasPlushPrizes) {
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const rStar = (i % 2 === 0 ? 0.115 : 0.052) * S;
      const aStar = (i * Math.PI) / 5 + Math.PI / 2;
      starPts.push([Math.cos(aStar) * rStar, Math.sin(aStar) * rStar]);
    }
    const topperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.030 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const topperMesh = markNamedPart(makeMesh('marquee_star_topper', topperGeo, matLed, false));
    topperMesh.position.set(0, L.topY + 0.095 * S, 0.06 * S);
    animGroup.add(topperMesh);
    topperGeo.dispose();

    const topperPedGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.064 * S, 0.008 * S, 1, 2.5);
    const topperPed = makeMesh('marquee_star_pedestal', topperPedGeo, matTrim);
    topperPed.position.set(0, L.topY + 0.014 * S, 0.06 * S);
    animGroup.add(topperPed);
    topperPedGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0.06 * S, deckSurfaceY + 0.02 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', clawDropOffset, [0, -0.17 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topY + (hasPlushPrizes ? 0.21 * S : 0.01 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.topY * 0.5, 0],
    halfExtents: [L.cabW * 0.52, L.topY * 0.5, L.cabD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_control_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckY, L.deckZ],
    halfExtents: [L.deckW * 0.52, L.deckH * 0.65, L.deckD * 0.52],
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