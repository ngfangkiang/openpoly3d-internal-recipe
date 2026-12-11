// Asset: vintage_slot_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_slot_machine',
  name: 'Vintage Slot Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'retro_arcade', 'customizable_colorway'],
  sceneTags: ['retro', 'casino', 'arcade', 'slot_machine', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown or marquee platform for trophy, candle, or jackpot topper',
    interior_socket: 'Lower coin payout tray for gold coins, tokens, or small loot pickups',
    slot_1: 'Front console deck slot for stacked chips, tokens, or beverage cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vegas_crimson',
      options: ['vegas_crimson', 'emerald_saloon', 'art_deco_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasTopperMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverPull: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vegas Crimson Bandit',
      values: { colorway: 'vegas_crimson', accentColor: '', cabinetWidth: 0.62, hasTopperMarquee: true, leverPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Saloon Countertop',
      values: { colorway: 'emerald_saloon', accentColor: '', cabinetWidth: 0.50, hasTopperMarquee: false, leverPull: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Art Deco Jackpot',
      values: { colorway: 'art_deco_cobalt', accentColor: '', cabinetWidth: 0.78, hasTopperMarquee: true, leverPull: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Jackpot',
      values: { colorway: 'vegas_crimson', accentColor: '#FF9E2C', cabinetWidth: 0.66, hasTopperMarquee: true, leverPull: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Low-Top Pulled Arm',
      values: { colorway: 'emerald_saloon', accentColor: '#00E5FF', cabinetWidth: 0.72, hasTopperMarquee: false, leverPull: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_casino_stool',
    'brass_coin_bucket',
    'neon_jackpot_sign',
    'retro_jukebox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vegas_crimson', 'emerald_saloon', 'art_deco_cobalt'], 'vegas_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.50, 0.78, 0.62);
  const hasTopperMarquee = options.hasTopperMarquee !== undefined ? Boolean(options.hasTopperMarquee) : true;
  const leverPull = clamp(options.leverPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopperMarquee, leverPull, nightMode, scale: scaleVal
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
    vegas_crimson:   { enamel: '#B8293D', wood: '#6E4124', chrome: '#C8D2DC', brass: '#D9A84E', dark: '#2E343D', knob: '#D92638', glow: '#FF9E2C' },
    emerald_saloon:  { enamel: '#1F6F50', wood: '#7D4F2A', chrome: '#C4CDD6', brass: '#E0B24C', dark: '#2B3238', knob: '#E09F24', glow: '#FFD166' },
    art_deco_cobalt: { enamel: '#264E8A', wood: '#4A3628', chrome: '#D2DCE6', brass: '#E2B857', dark: '#242A34', knob: '#FF3B6B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.vegas_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const baseD = 0.46 * S;
  const footH = 0.032 * S;
  const pedH = 0.54 * S;
  const deckH = 0.10 * S;
  const deckTopY = footH + pedH + deckH;
  const upperW = cabW * 0.96;
  const upperH = 0.62 * S;
  const upperD = 0.40 * S;
  const upperCenterY = deckTopY + upperH * 0.5;
  const archH = 0.085 * S;
  const crownTopY = deckTopY + upperH + archH;
  const bayW = upperW * 0.78;
  const bayH = 0.24 * S;
  const bayD = 0.14 * S;
  const bayCenterY = deckTopY + 0.21 * S;
  const bayCenterZ = upperD * 0.5 + 0.055 * S;
  const rReel = 0.076 * S;
  const reelW = (bayW - 0.11 * S) / 3;
  const leverY = deckTopY + 0.26 * S;
  const leverPivotX = upperW * 0.5 + 0.032 * S;
  const leverPivotZ = 0.02 * S;
  const marqueeW = upperW * 0.80;
  const marqueeH = 0.21 * S;
  const marqueeD = 0.15 * S;
  const L = strictLayout({
    S, cabW, baseD, footH, pedH, deckH, deckTopY,
    upperW, upperH, upperD, upperCenterY, archH, crownTopY,
    bayW, bayH, bayD, bayCenterY, bayCenterZ, rReel, reelW,
    leverY, leverPivotX, leverPivotZ, marqueeW, marqueeH, marqueeD,
    hasTopperMarquee
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matEnamel = makeMat('mat_slot_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matWood = makeMat('mat_slot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_slot_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_slot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkRubber = makeMat('mat_slot_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_slot_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.16, metalness: 0.08, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12
  });
  const matGlass = makeMat('mat_slot_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlowBulb = makeMat('mat_slot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matPayline = makeMat('mat_slot_payline', 'emissive_core', {
    color: '#FF3B4E', roughness: 0.20, metalness: 0.10,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.10 : 0.25,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.10
  });

  const matReelStrip = makeCanvasDecal('mat_slot_reel_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8E7';
    ctx2d.fillRect(0, 0, w, h);
    const symbols = [
      { txt: '7', fg: '#D62828', sub: 'LUCKY' },
      { txt: 'BAR', fg: '#1D232A', sub: 'TRIPLE' },
      { txt: '★', fg: '#E09F24', sub: 'STAR' },
      { txt: '♦', fg: '#2563EB', sub: 'GEM' },
      { txt: '7', fg: '#D62828', sub: 'SUPER' },
      { txt: '♣', fg: '#15803D', sub: 'CLOVER' },
      { txt: 'BAR', fg: '#1D232A', sub: 'GOLD' },
      { txt: '♥', fg: '#C92A42', sub: 'HEART' }
    ];
    const cellW = w / symbols.length;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    symbols.forEach((sym, i) => {
      const cx = (i + 0.5) * cellW;
      ctx2d.strokeStyle = '#D6C7A9';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(i * cellW + 2, 4, cellW - 4, h - 8);
      ctx2d.fillStyle = sym.fg;
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.fillText(sym.txt, cx, h * 0.46, cellW - 10);
      ctx2d.fillStyle = '#5C4B3B';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.fillText(sym.sub, cx, h * 0.80, cellW - 10);
    });
  }, {
    width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: false,
    dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.48
  });

  const matPayoutDecal = makeCanvasDecal('mat_slot_payout_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('JACKPOT 7-7-7', w * 0.5, h * 0.30, w - 44);
    ctx2d.fillStyle = '#FFF5DC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('7-7-7 : 500x   |   BAR : 100x', w * 0.5, h * 0.58, w - 44);
    ctx2d.fillStyle = '#9FE2FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STAR : 50x   |   GEM : 25x', w * 0.5, h * 0.80, w - 44);
  }, {
    width: 512, height: 192, roughness: 0.24, metalness: 0.08, transparent: false,
    dayEmissive: '#FFE4A3', dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_slot_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B111A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('JACKPOT', w * 0.5, h * 0.48, w - 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DELUXE ONE-ARMED BANDIT', w * 0.5, h * 0.80, w - 48);
  }, {
    width: 512, height: 192, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#FFDF8E', dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_slot_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A24B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C56B';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MODEL 57-B', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#C5CFD9';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('SERIAL #00777', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vegas_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slot_enamel) matByName.mat_slot_enamel.color.set(p.enamel);
    if (matByName.mat_slot_wood) matByName.mat_slot_wood.color.set(p.wood);
    if (matByName.mat_slot_chrome) matByName.mat_slot_chrome.color.set(p.chrome);
    if (matByName.mat_slot_brass) matByName.mat_slot_brass.color.set(p.brass);
    if (matByName.mat_slot_dark) matByName.mat_slot_dark.color.set(p.dark);
    if (matByName.mat_slot_knob) matByName.mat_slot_knob.color.set(p.knob);
    if (matByName.mat_slot_glow) {
      matByName.mat_slot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_slot_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_slot_glow, gHex, 1.40);
    }
    if (matByName.mat_slot_payout_decal) {
      setDayEmissive(matByName.mat_slot_payout_decal, '#FFE4A3', 0.14);
      setNightEmissive(matByName.mat_slot_payout_decal, gHex, 0.85);
    }
    if (matByName.mat_slot_marquee_decal) {
      setDayEmissive(matByName.mat_slot_marquee_decal, '#FFDF8E', 0.18);
      setNightEmissive(matByName.mat_slot_marquee_decal, gHex, 1.05);
    }
  });

  // 1. Primary Lower Pedestal & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, 0.010 * S], [0.036 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`slot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.068 * S), 0, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const pedGeo = makeRoundedBox(L.cabW, L.pedH, L.baseD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.95
  });
  const pedMesh = markNamedPart(makeMesh('slot_pedestal', pedGeo, matWood));
  pedMesh.position.set(0, L.footH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, 0.065 * S, L.baseD + 0.018 * S, 0.012 * S, 2, 2.8));
  const kickMesh = makeMesh('slot_kickplate', kickGeo, matChrome);
  kickMesh.position.set(0, L.footH + 0.038 * S, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const doorPanelGeo = makeRecessedPanel(L.cabW * 0.72, L.pedH * 0.56, 0.034 * S, 0.028 * S, 0.018 * S, 0.008 * S, { face: '+z' });
  const doorPanel = makeMesh('slot_service_door', doorPanelGeo, matEnamel);
  doorPanel.position.set(0, L.footH + L.pedH * 0.44, L.baseD * 0.5 - 0.004 * S);
  animGroup.add(doorPanel);
  doorPanelGeo.dispose();

  const keyLockGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const keyLock = makeMesh('slot_service_lock', keyLockGeo, matBrass);
  keyLock.rotation.x = Math.PI / 2;
  keyLock.position.set(L.cabW * 0.22, L.footH + L.pedH * 0.48, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(keyLock);
  keyLockGeo.dispose();

  // 2. Console Apron, Coin Payout Tray & Front Control Buttons
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.deckH, L.baseD + 0.11 * S, 0.022 * S, 2, 2.5));
  const deckMesh = markNamedPart(makeMesh('slot_console_deck', deckGeo, matChrome));
  deckMesh.position.set(0, L.footH + L.pedH + L.deckH * 0.5, 0.042 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const trayW = L.cabW * 0.68;
  const trayH = 0.088 * S;
  const trayD = 0.145 * S;
  const trayY = L.footH + L.pedH - 0.018 * S;
  const trayZ = L.baseD * 0.5 + 0.048 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, 0.056 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('slot_coin_tray', trayGeo, matChrome));
  trayMesh.position.set(0, trayY, trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const chutePts = [
    [-trayW * 0.34, 0.045 * S], [trayW * 0.34, 0.045 * S],
    [trayW * 0.30, -0.022 * S], [-trayW * 0.30, -0.022 * S]
  ];
  const chuteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chutePts, 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S }));
  const chuteMesh = makeMesh('slot_coin_chute', chuteGeo, matDarkRubber);
  chuteMesh.position.set(0, trayY + 0.032 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const rCoin = 0.019 * S;
  const coinThick = 0.006 * S;
  const coinGeo = makeLatheProfile([
    [0, 0], [rCoin, 0], [rCoin, coinThick], [rCoin * 0.85, coinThick + 0.001 * S], [0, coinThick + 0.001 * S]
  ], 10);
  const trayFloorY = trayY + trayH * 0.5 - 0.056 * S;
  const coinOffsets = [
    [-0.08, 0.0, 0.01], [-0.03, 0.0, -0.01], [0.02, 0.0, 0.015], [0.075, 0.0, -0.005],
    [-0.05, coinThick, 0.002], [0.04, coinThick, 0.004]
  ];
  coinOffsets.forEach(([cx, cy, cz], idx) => {
    const coin = makeMesh(`slot_payout_coin_${idx + 1}`, coinGeo, matBrass);
    coin.position.set(cx * S, trayFloorY + cy + 0.001 * S, trayZ + cz * S);
    coin.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(coin);
  });
  coinGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.038 * S, 0.007 * S, 1, 2.8));
  for (const [bIdx, bx] of [[1, -L.cabW * 0.24], [2, -L.cabW * 0.08], [3, L.cabW * 0.08]]) {
    const btn = makeMesh(`slot_console_btn_${bIdx}`, btnGeo, bIdx === 3 ? matKnob : matBrass);
    btn.position.set(bx, L.deckTopY + 0.008 * S, L.baseD * 0.5 + 0.046 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const coinSlotBezel = makeMesh('slot_coin_acceptor', coinSlotGeo, matBrass);
  coinSlotBezel.position.set(L.cabW * 0.30, L.deckTopY + 0.036 * S, L.upperD * 0.5 + 0.010 * S);
  animGroup.add(coinSlotBezel);
  coinSlotGeo.dispose();

  // 3. Upper Enamel Cabinet, Vaulted Crown & Art-Deco Ribbed Trim
  const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.026 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const upperMesh = markNamedPart(makeMesh('slot_upper_body', upperGeo, matEnamel));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const crownGeo = makeVaultedChestBox(L.upperW * 0.98, L.upperW * 0.94, 0.036 * S, L.upperD * 0.98, L.upperD * 0.94, L.archH, {
    hollow: false
  });
  const crownMesh = markNamedPart(makeMesh('slot_crown_arch', crownGeo, matChrome));
  crownMesh.position.set(0, L.deckTopY + L.upperH + 0.010 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.upperH * 0.86, 0.034 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [rIdx, rz] of [[1, L.upperD * 0.5 - 0.012 * S], [2, -L.upperD * 0.5 + 0.012 * S]]) {
      const rib = makeMesh(`slot_trim_rib_${sx > 0 ? 'l' : 'r'}_${rIdx}`, sideRibGeo, matBrass);
      rib.position.set(sx * (L.upperW * 0.5 + 0.004 * S), L.upperCenterY, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // 4. Recessed Reel Window, 3 Spinning Reels, Payline & Protective Glass
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.024 * S, 0.112 * S, 0.010 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('slot_reel_bay', bayGeo, matChrome));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const reelGeo = makeLatheProfile([
    [0, -L.reelW * 0.5], [L.rReel * 0.92, -L.reelW * 0.5],
    [L.rReel, -L.reelW * 0.44], [L.rReel, L.reelW * 0.44],
    [L.rReel * 0.92, L.reelW * 0.5], [0, L.reelW * 0.5]
  ], 20);
  const reelSpacing = L.reelW + 0.014 * S;
  const reelAxleZ = L.upperD * 0.5 + 0.032 * S;
  const reelAngles = [0.0 + leverPull * 2.2, 0.0 + leverPull * 3.5, 0.0 + leverPull * 4.8];

  for (let i = 0; i < 3; i++) {
    const rx = (i - 1) * reelSpacing;
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${i + 1}_pivot`, animGroup, [rx, L.bayCenterY, reelAxleZ], {
      role: 'reel_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const reelOffset = makeOffsetGroup(reelPivot, `reel_${i + 1}_offset`, { rot: [reelAngles[i], 0, 0] });
    const reelMesh = makeMesh(`slot_reel_drum_${i + 1}`, reelGeo, matReelStrip);
    reelMesh.rotation.z = -Math.PI / 2;
    reelOffset.add(reelMesh);
  }
  reelGeo.dispose();

  const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.bayH - 0.044 * S, 0.020 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-0.5, 0.5]) {
    const divMesh = makeMesh(`slot_reel_divider_${sx > 0 ? 'l' : 'r'}`, divGeo, matBrass);
    divMesh.position.set(sx * reelSpacing, L.bayCenterY, L.bayCenterZ + L.bayD * 0.5 - 0.022 * S);
    animGroup.add(divMesh);
  }
  divGeo.dispose();

  const paylineGeo = makeRoundedBox(L.bayW - 0.046 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const paylineMesh = makeMesh('slot_payline_bar', paylineGeo, matPayline, false);
  paylineMesh.position.set(0, L.bayCenterY, L.bayCenterZ + L.bayD * 0.5 - 0.014 * S);
  animGroup.add(paylineMesh);
  paylineGeo.dispose();

  const glassGeo = makeRoundedBox(L.bayW - 0.042 * S, L.bayH - 0.042 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const glassMesh = makeMesh('slot_reel_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.bayCenterY, L.bayCenterZ + L.bayD * 0.5 - 0.006 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Upper Payout Chart Display Panel
  const payoutW = L.upperW * 0.76;
  const payoutH = 0.18 * S;
  const payoutY = L.deckTopY + 0.46 * S;
  const payoutFrameGeo = makeRecessedPanel(payoutW, payoutH, 0.042 * S, 0.018 * S, 0.016 * S, 0.007 * S, { face: '+z' });
  const payoutFrame = markNamedPart(makeMesh('slot_payout_frame', payoutFrameGeo, matBrass));
  payoutFrame.position.set(0, payoutY, L.upperD * 0.5 + 0.012 * S);
  animGroup.add(payoutFrame);
  payoutFrameGeo.dispose();

  mountSurfaceDecal('slot_payout_chart', payoutFrame, matPayoutDecal, [payoutW - 0.040 * S, payoutH - 0.040 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Iconic One-Armed Bandit Pull Lever (Hinge Mechanism on +X Side)
  const rHub = 0.056 * S;
  const hubGeo = makeLatheProfile([
    [0, -0.020 * S], [rHub * 1.15, -0.020 * S], [rHub, 0.018 * S],
    [rHub * 0.72, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('slot_lever_hub', hubGeo, matChrome));
  hubMesh.rotation.z = -Math.PI / 2;
  hubMesh.position.set(L.upperW * 0.5 + 0.004 * S, L.leverY, L.leverPivotZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverY, L.leverPivotZ], {
    role: 'pull_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: leverPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [leverPull * 1.15, 0, 0] });

  const armPts = [
    [-0.018 * S, 0, 0],
    [0.055 * S, 0.012 * S, 0],
    [0.095 * S, 0.095 * S, 0],
    [0.098 * S, 0.28 * S, 0],
    [0.095 * S, 0.42 * S, 0]
  ];
  const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.014 * S, 0.012 * S, 0.011 * S], 18, 12);
  const armMesh = markNamedPart(makeMesh('slot_lever_arm', armGeo, matChrome));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const collarMesh = makeMesh('slot_lever_collar', collarGeo, matBrass);
  collarMesh.position.set(0.095 * S, 0.405 * S, 0);
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  const rKnob = 0.044 * S;
  const knobGeo = makeLatheProfile([
    [0, -rKnob * 0.92], [rKnob * 0.65, -rKnob * 0.72], [rKnob, 0],
    [rKnob * 0.72, rKnob * 0.72], [0, rKnob * 0.95]
  ], 16);
  const knobMesh = markNamedPart(makeMesh('slot_lever_knob', knobGeo, matKnob));
  knobMesh.position.set(0.095 * S, 0.465 * S, 0);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // 7. Optional Vintage Topper Marquee vs Clean Low-Top Crown Cap
  let topSocketY = L.crownTopY;
  if (L.hasTopperMarquee) {
    const mBaseY = L.crownTopY - 0.018 * S;
    const marqueeGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.020 * S, 0.018 * S, 0.010 * S, { face: '+z' });
    const marqueeMesh = markNamedPart(makeMesh('slot_topper_marquee', marqueeGeo, matEnamel));
    marqueeMesh.position.set(0, mBaseY + L.marqueeH * 0.5, 0);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    mountSurfaceDecal('slot_marquee_sign', marqueeMesh, matMarqueeDecal, [L.marqueeW - 0.044 * S, L.marqueeH - 0.044 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.016 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const mRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW + 0.026 * S, 0.026 * S, L.marqueeD + 0.022 * S, 0.008 * S, 1, 2.8));
    const mRimMesh = makeMesh('slot_marquee_cap', mRimGeo, matBrass);
    mRimMesh.position.set(0, mBaseY + L.marqueeH + 0.008 * S, 0);
    animGroup.add(mRimMesh);
    mRimGeo.dispose();

    const rBulb = 0.014 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
    const bulbCount = 5;
    for (let b = 0; b < bulbCount; b++) {
      const t = (b / (bulbCount - 1)) - 0.5;
      const bulb = makeMesh(`slot_marquee_bulb_${b + 1}`, bulbGeo, matGlowBulb, false);
      bulb.position.set(t * (L.marqueeW - 0.06 * S), mBaseY + L.marqueeH + 0.024 * S, L.marqueeD * 0.5 - 0.010 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();

    const beaconGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.046 * S, 0.024 * S], [0.036 * S, 0.064 * S], [0, 0.078 * S]
    ], 14);
    const beaconMesh = markNamedPart(makeMesh('slot_jackpot_beacon', beaconGeo, matGlowBulb, false));
    beaconMesh.position.set(0, mBaseY + L.marqueeH + 0.018 * S, -0.010 * S);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();

    topSocketY = mBaseY + L.marqueeH + 0.096 * S;
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.58, 0.032 * S, L.upperD * 0.58, 0.010 * S, 2, 2.6));
    const capMesh = markNamedPart(makeMesh('slot_crown_finial', capGeo, matBrass));
    capMesh.position.set(0, L.crownTopY + 0.004 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();
    topSocketY = L.crownTopY + 0.020 * S;
  }

  // 8. Back-3/4 Polish: Cooling Louvers, Power Box & Serial Nameplate
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.56, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`slot_rear_louver_${lv + 1}`, louverGeo, matDarkRubber);
    louver.position.set(0, L.deckTopY + 0.16 * S + lv * 0.042 * S, -L.upperD * 0.5 - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const pwrBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const pwrBox = makeMesh('slot_rear_powerbox', pwrBoxGeo, matDarkRubber);
  pwrBox.position.set(-L.cabW * 0.18, L.footH + 0.16 * S, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(pwrBox);
  pwrBoxGeo.dispose();

  mountSurfaceDecal('slot_rear_serial_plate', upperMesh, matRearPlate, [0.18 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, trayFloorY + 0.014 * S, trayZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.28, L.deckTopY + 0.004 * S, L.baseD * 0.5 + 0.046 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([pedMesh, deckMesh, upperMesh, crownMesh], {
    name: 'col_slot_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([armMesh, knobMesh], {
    name: 'col_slot_lever',
    type: 'capsule',
    parentNode: leverOffset,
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