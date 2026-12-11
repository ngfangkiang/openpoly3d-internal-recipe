// Asset: vintage_slot_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century stylized one-armed bandit slot machine with articulated pull-lever, 3 spinning reels, recessed payout tray, and optional jackpot topper crown.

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
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'spinning_reels', 'night_marquee', 'customizable_colorway'],
  sceneTags: ['retro', 'arcade', 'casino', 'slot_machine', 'vintage', 'chrome', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower coin payout tray for spilling gold coins or token pickups',
    top_stack: 'Top crown deck for jackpot topper lamp, trophy, or small prop',
    slot_1: 'Front coin-entry chute for token insertion or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_chrome',
      options: ['crimson_chrome', 'emerald_brass', 'midnight_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.74,
      step: 0.02
    },
    hasTopperCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Vegas Classic',
      values: { colorway: 'crimson_chrome', accentColor: '', cabinetWidth: 0.58, hasTopperCrown: true, pullAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Countertop Mini Bandit',
      values: { colorway: 'emerald_brass', accentColor: '', cabinetWidth: 0.48, hasTopperCrown: false, pullAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Jackpot Floor Unit',
      values: { colorway: 'crimson_chrome', accentColor: '#FF9E2C', cabinetWidth: 0.72, hasTopperCrown: true, pullAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Jackpot',
      values: { colorway: 'midnight_neon', accentColor: '#00E5FF', cabinetWidth: 0.60, hasTopperCrown: true, pullAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Crownless Saloon',
      values: { colorway: 'emerald_brass', accentColor: '#FF3B6B', cabinetWidth: 0.68, hasTopperCrown: false, pullAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_jukebox',
    'retro_arcade_cabinet',
    'brass_coin_dispenser',
    'neon_jackpot_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_chrome', 'emerald_brass', 'midnight_neon'], 'crimson_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.48, 0.74, 0.58);
  const hasTopperCrown = options.hasTopperCrown !== undefined ? Boolean(options.hasTopperCrown) : true;
  const pullAmount = clamp(options.pullAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopperCrown, pullAmount, nightMode, scale: scaleVal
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
    crimson_chrome: {
      body: '#B8323F',
      trim: '#363C46',
      chrome: '#C8D3DF',
      brass: '#D8A64A',
      wood: '#7A4D2B',
      knob: '#D92B3A',
      glow: '#FF9E2C',
      marqueeBg: '#23131A'
    },
    emerald_brass: {
      body: '#256B4E',
      trim: '#3B342D',
      chrome: '#D4A852',
      brass: '#E2B857',
      wood: '#6B4226',
      knob: '#C93B4B',
      glow: '#FFD166',
      marqueeBg: '#152920'
    },
    midnight_neon: {
      body: '#24345A',
      trim: '#252B36',
      chrome: '#B8C6D8',
      brass: '#C99B44',
      wood: '#4A3A36',
      knob: '#FF3B6B',
      glow: '#00E5FF',
      marqueeBg: '#12192E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.46 * S;
  const footH = 0.036 * S;
  const pedH = 0.48 * S;
  const waistY = footH + pedH;
  const deckH = 0.11 * S;
  const upperW = cabW * 0.96;
  const upperH = 0.58 * S;
  const upperD = cabD * 0.92;
  const upperBaseY = waistY + deckH * 0.5;
  const cabTopY = upperBaseY + upperH;
  const trayW = cabW * 0.72;
  const trayH = 0.095 * S;
  const trayD = 0.16 * S;
  const trayZ = cabD * 0.5 + trayD * 0.32;
  const winW = upperW * 0.78;
  const winH = 0.24 * S;
  const winD = 0.11 * S;
  const winY = upperBaseY + upperH * 0.46;
  const winZ = upperD * 0.5 - winD * 0.34;
  const rReel = 0.088 * S;
  const reelW = (winW - 0.095 * S) / 3;
  const leverX = upperW * 0.5;
  const leverY = upperBaseY + upperH * 0.34;
  const leverZ = 0.02 * S;
  const rBoss = 0.068 * S;
  const rLever = 0.015 * S;
  const rKnob = 0.046 * S;
  const topperH = 0.22 * S;
  const rBeacon = 0.044 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, pedH, waistY, deckH,
    upperW, upperH, upperD, upperBaseY, cabTopY,
    trayW, trayH, trayD, trayZ,
    winW, winH, winD, winY, winZ,
    rReel, reelW, leverX, leverY, leverZ,
    rBoss, rLever, rKnob, topperH, rBeacon,
    hasTopperCrown
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_slot_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.10, hdrClearcoat: 0.65, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_slot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.18, microKind: 'metal'
  });
  const matChrome = makeMat('mat_slot_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_slot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_slot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_slot_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_slot_knob', 'cloth_accent', {
    color: pal.knob, roughness: 0.18, metalness: 0.05, hdrClearcoat: 0.80
  });
  const matGlass = makeMat('mat_slot_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_slot_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matReelStrip = makeCanvasDecal('mat_slot_reel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.fillRect(0, 0, w, h);
    const symbols = [
      { label: '7', fg: '#D92B3A', bg: '#FFF3D6' },
      { label: 'BAR', fg: '#1E242E', bg: '#E8EEF5' },
      { label: '★', fg: '#D98A1A', bg: '#FFF7D6' },
      { label: '♦', fg: '#2F6FD6', bg: '#EAF2FF' },
      { label: '77', fg: '#C93B4B', bg: '#FFE8EC' },
      { label: '♣', fg: '#2A7B4F', bg: '#E6F5EC' }
    ];
    const bandH = h / symbols.length;
    symbols.forEach((sym, i) => {
      const y0 = i * bandH;
      ctx2d.fillStyle = sym.bg;
      ctx2d.fillRect(6, y0 + 4, w - 12, bandH - 8);
      ctx2d.strokeStyle = '#C9A462';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, y0 + 6, w - 16, bandH - 12);
      ctx2d.fillStyle = sym.fg;
      ctx2d.font = 'bold 50px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(sym.label, w * 0.5, y0 + bandH * 0.52, w - 28);
    });
  }, {
    width: 128, height: 512, roughness: 0.42, metalness: 0.04, transparent: false,
    dayEmissive: '#FFF4DA', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.36
  });

  const matPaytableDecal = makeCanvasDecal('mat_slot_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFE08A';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUCKY  777', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#FF5C77';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('7-7-7  JACKPOT  •  25¢ PLAY', w * 0.5, h * 0.74, w - 44);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matTopperDecal = makeCanvasDecal('mat_slot_topper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5C451';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('JACKPOT', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ROYAL  MINT  DELUXE', w * 0.5, h * 0.78, w - 48);
  }, {
    width: 512, height: 192, roughness: 0.26, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matBackPlateDecal = makeCanvasDecal('mat_slot_backplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B44';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL 58-B  •  25¢', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SERIAL NO. 00777', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slot_body) matByName.mat_slot_body.color.set(p.body);
    if (matByName.mat_slot_trim) matByName.mat_slot_trim.color.set(p.trim);
    if (matByName.mat_slot_chrome) matByName.mat_slot_chrome.color.set(p.chrome);
    if (matByName.mat_slot_brass) matByName.mat_slot_brass.color.set(p.brass);
    if (matByName.mat_slot_wood) matByName.mat_slot_wood.color.set(p.wood);
    if (matByName.mat_slot_knob) matByName.mat_slot_knob.color.set(p.knob);
    if (matByName.mat_slot_beacon) {
      matByName.mat_slot_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_slot_beacon, gHex, 0.22);
      setNightEmissive(matByName.mat_slot_beacon, gHex, 1.45);
    }
    if (matByName.mat_slot_marquee_decal) {
      setDayEmissive(matByName.mat_slot_marquee_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_slot_marquee_decal, gHex, 0.85);
    }
    if (matByName.mat_slot_topper_decal) {
      setDayEmissive(matByName.mat_slot_topper_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_slot_topper_decal, gHex, 0.92);
    }
    if (matByName.mat_slot_reel_decal) {
      setDayEmissive(matByName.mat_slot_reel_decal, '#FFF4DA', 0.06);
      setNightEmissive(matByName.mat_slot_reel_decal, '#FFE8B8', 0.36);
    }
  });

  // ---- 1. Plinth Feet & Lower Pedestal Cabinet ----
  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, L.footH * 0.35],
    [0.036 * S, L.footH], [0, L.footH]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`slot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.055 * S, L.cabD + 0.024 * S, 0.014 * S, 2, smoothVal));
  const plinth = markNamedPart(makeMesh('slot_plinth', plinthGeo, matTrim));
  plinth.position.set(0, L.footH + 0.020 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const pedGeo = makeRoundedBox(L.cabW, L.pedH, L.cabD, 0.026 * S, 2, smoothVal, 0.95);
  const pedMesh = markNamedPart(makeMesh('slot_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.footH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const vaultDoorGeo = makeRecessedPanel(L.cabW * 0.72, L.pedH * 0.66, 0.036 * S, 0.032 * S, 0.016 * S, 0.008 * S, { face: '+z' });
  const vaultDoor = markNamedPart(makeMesh('slot_coin_vault_door', vaultDoorGeo, matTrim));
  vaultDoor.position.set(0, L.footH + L.pedH * 0.48, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(vaultDoor);
  vaultDoorGeo.dispose();

  const lockCylGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]], lodSeg(12, 8));
  const vaultLock = makeMesh('slot_vault_lock', lockCylGeo, matBrass);
  vaultLock.rotation.x = Math.PI * 0.5;
  vaultLock.position.set(L.cabW * 0.22, L.footH + L.pedH * 0.56, L.cabD * 0.5 + 0.014 * S);
  animGroup.add(vaultLock);
  lockCylGeo.dispose();

  const sidePanelGeo = makeRoundedBox(0.022 * S, L.pedH * 0.72, L.cabD * 0.66, 0.008 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const inlay = makeMesh(`slot_ped_inlay_${sx > 0 ? 'l' : 'r'}`, sidePanelGeo, matWood);
    inlay.position.set(sx * (L.cabW * 0.5 + 0.002 * S), L.footH + L.pedH * 0.5, 0);
    animGroup.add(inlay);
  }
  sidePanelGeo.dispose();

  // ---- 2. Waist Bumper, Control Deck & Recessed Coin Payout Tray ----
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.045 * S, L.deckH, L.cabD + 0.08 * S, 0.022 * S, 2, smoothVal));
  const waistDeck = markNamedPart(makeMesh('slot_waist_deck', waistGeo, matChrome));
  waistDeck.position.set(0, L.waistY + L.deckH * 0.25, 0.03 * S);
  animGroup.add(waistDeck);
  waistGeo.dispose();

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.68, 0.010 * S, { upAxis: '+y' });
  const payoutTray = markNamedPart(makeMesh('slot_payout_tray', trayGeo, matChrome));
  payoutTray.position.set(0, L.waistY - L.trayH * 0.18, L.trayZ);
  animGroup.add(payoutTray);
  trayGeo.dispose();

  const chuteHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.58, 0.056 * S, 0.055 * S, 0.012 * S, 1, 2.6));
  const chuteHood = makeMesh('slot_payout_chute', chuteHoodGeo, matTrim);
  chuteHood.position.set(0, L.waistY + 0.036 * S, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(chuteHood);
  chuteHoodGeo.dispose();

  const coinPileGeo = makeSmoothBlob(L.trayW * 0.24, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.45, scaleY: 0.26, scaleZ: 0.62, seed: 19
  });
  const coinPile = markNamedPart(makeMesh('slot_coin_mound', coinPileGeo, matBrass));
  coinPile.position.set(0, L.waistY - L.trayH * 0.16, L.trayZ);
  animGroup.add(coinPile);
  coinPileGeo.dispose();

  const rCoin = 0.017 * S;
  const coinGeo = new THREE.CylinderGeometry(rCoin, rCoin, 0.005 * S, lodSeg(12, 8));
  const coinOffsets = [
    [-0.08, 0.012, 0.01, 0.18, 0.2],
    [0.07, 0.015, -0.01, -0.22, -0.15],
    [-0.02, 0.022, 0.015, 0.12, -0.28],
    [0.03, 0.018, 0.02, -0.14, 0.30],
    [-0.12, 0.008, -0.01, 0.08, 0.12]
  ];
  coinOffsets.forEach(([cx, cy, cz, rx, rz], idx) => {
    const coin = makeMesh(`slot_coin_${idx + 1}`, coinGeo, matBrass);
    coin.position.set(cx * S, L.waistY - L.trayH * 0.08 + cy * S, L.trayZ + cz * S);
    coin.rotation.set(rx, idx * 0.8, rz);
    animGroup.add(coin);
  });
  coinGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.044 * S, 0.007 * S, 1, 2.8));
  const btnPositions = [-L.cabW * 0.26, 0, L.cabW * 0.26];
  btnPositions.forEach((bx, idx) => {
    const btn = makeMesh(`slot_button_${idx + 1}`, btnGeo, idx === 1 ? matBeacon : matKnob);
    btn.position.set(bx, L.waistY + L.deckH * 0.78, L.cabD * 0.5 + 0.024 * S);
    btn.rotation.x = 0.22;
    animGroup.add(btn);
  });
  btnGeo.dispose();

  const coinSlotPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.074 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const coinSlotPlate = markNamedPart(makeMesh('slot_coin_entry', coinSlotPlateGeo, matBrass));
  coinSlotPlate.position.set(L.upperW * 0.34, L.upperBaseY + 0.085 * S, L.upperD * 0.5 + 0.008 * S);
  animGroup.add(coinSlotPlate);
  coinSlotPlateGeo.dispose();

  const coinSlitGeo = makeRoundedBox(0.008 * S, 0.036 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  const coinSlit = makeMesh('slot_coin_slit', coinSlitGeo, matRubber);
  coinSlit.position.set(L.upperW * 0.34, L.upperBaseY + 0.085 * S, L.upperD * 0.5 + 0.016 * S);
  animGroup.add(coinSlit);
  coinSlitGeo.dispose();

  // ---- 3. Upper Cabinet, Recessed Reel Window & 3 Spinning Reels ----
  const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.032 * S, 2, smoothVal, 0.94);
  const upperCab = markNamedPart(makeMesh('slot_upper_cabinet', upperGeo, matBody));
  upperCab.position.set(0, L.upperBaseY + L.upperH * 0.5, -0.01 * S);
  animGroup.add(upperCab);
  upperGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.upperH * 0.94, 0.030 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cornerRib = makeMesh(`slot_chrome_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matChrome);
    cornerRib.position.set(sx * (L.upperW * 0.5 - 0.008 * S), L.upperBaseY + L.upperH * 0.5, L.upperD * 0.5 - 0.014 * S);
    animGroup.add(cornerRib);
  }
  ribGeo.dispose();

  const winFrameGeo = makeRecessedPanel(L.winW, L.winH, L.winD, 0.026 * S, L.winD * 0.72, 0.010 * S, { face: '+z' });
  const winFrame = markNamedPart(makeMesh('slot_reel_window_frame', winFrameGeo, matChrome));
  winFrame.position.set(0, L.winY, L.winZ);
  animGroup.add(winFrame);
  winFrameGeo.dispose();

  const reelGeo = new THREE.CylinderGeometry(L.rReel, L.rReel, L.reelW * 0.88, lodSeg(20, 14));
  const reelCapGeo = new THREE.CylinderGeometry(L.rReel * 0.96, L.rReel * 0.96, L.reelW * 0.92, lodSeg(16, 12));
  const reelSpinAngles = [0.0, 1.05, 2.10];
  for (let i = 0; i < 3; i++) {
    const rxPos = (i - 1) * L.reelW;
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${i + 1}_pivot`, animGroup, [rxPos, L.winY, L.winZ - 0.018 * S], {
      role: 'reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const previewSpin = reelSpinAngles[i] + pullAmount * (3.2 + i * 1.4);
    const reelOffset = makeOffsetGroup(reelPivot, `reel_${i + 1}_offset`, { rot: [previewSpin, 0, 0] });

    const drum = makeMesh(`slot_reel_drum_${i + 1}`, reelGeo, matReelStrip);
    drum.rotation.z = Math.PI * 0.5;
    reelOffset.add(drum);

    const flange = makeMesh(`slot_reel_flange_${i + 1}`, reelCapGeo, matChrome);
    flange.rotation.z = Math.PI * 0.5;
    reelOffset.add(flange);
  }
  reelGeo.dispose();
  reelCapGeo.dispose();

  const divGeo = makeRoundedBox(0.010 * S, L.winH - 0.044 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (const dx of [-L.reelW * 0.5, L.reelW * 0.5]) {
    const divider = makeMesh(`slot_reel_divider_${dx < 0 ? 'r' : 'l'}`, divGeo, matTrim);
    divider.position.set(dx, L.winY, L.winZ + L.winD * 0.40);
    animGroup.add(divider);
  }
  divGeo.dispose();

  const paylineGeo = makeRoundedBox(L.winW - 0.048 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const payline = makeMesh('slot_payline_bar', paylineGeo, matBeacon, false);
  payline.position.set(0, L.winY, L.winZ + L.winD * 0.44);
  animGroup.add(payline);
  paylineGeo.dispose();

  const glassGeo = makeRoundedBox(L.winW - 0.046 * S, L.winH - 0.046 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const winGlass = markNamedPart(makeMesh('slot_window_glass', glassGeo, matGlass, false));
  winGlass.position.set(0, L.winY, L.winZ + L.winD * 0.48);
  animGroup.add(winGlass);
  glassGeo.dispose();

  // ---- 4. Upper Front Paytable Marquee ----
  const marqueeW = L.upperW * 0.80;
  const marqueeH = 0.135 * S;
  const marqueeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.032 * S, 0.009 * S, 1, 2.8));
  const marqueeBox = markNamedPart(makeMesh('slot_paytable_bezel', marqueeBoxGeo, matChrome));
  marqueeBox.position.set(0, L.upperBaseY + L.upperH * 0.80, L.upperD * 0.5 - 0.004 * S);
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  mountSurfaceDecal('slot_paytable_art', marqueeBox, matPaytableDecal, [marqueeW * 0.88, marqueeH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 5. Back & Opposite Flank 4-View Detailing ----
  const backPanelGeo = makeRecessedPanel(L.upperW * 0.72, L.upperH * 0.68, 0.032 * S, 0.028 * S, 0.014 * S, 0.008 * S, { face: '-z' });
  const backPanel = markNamedPart(makeMesh('slot_back_service_panel', backPanelGeo, matTrim));
  backPanel.position.set(0, L.upperBaseY + L.upperH * 0.50, -L.upperD * 0.5 - 0.004 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  mountSurfaceDecal('slot_serial_plate', backPanel, matBackPlateDecal, [L.upperW * 0.44, 0.095 * S], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ventGeo = makeRoundedBox(L.upperW * 0.46, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`slot_rear_vent_${v + 1}`, ventGeo, matChrome);
    vent.position.set(0, L.upperBaseY + L.upperH * 0.28 + v * 0.026 * S, -L.upperD * 0.5 - 0.008 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.cabW * 0.24, L.footH + 0.14 * S, -L.cabD * 0.5 + 0.01 * S],
    [L.cabW * 0.28, L.footH + 0.10 * S, -L.cabD * 0.5 - 0.045 * S],
    [L.cabW * 0.18, L.footH + 0.04 * S, -L.cabD * 0.5 - 0.055 * S],
    [L.cabW * 0.08, L.footH + 0.08 * S, -L.cabD * 0.5 - 0.030 * S]
  ], 0.011 * S, lodSeg(14, 10), lodSeg(8, 6));
  const powerCord = makeMesh('slot_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  const sideMedallionGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.016 * S], [0.044 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(16, 12));
  const rightMedallion = makeMesh('slot_side_medallion', sideMedallionGeo, matBrass);
  rightMedallion.rotation.z = Math.PI * 0.5;
  rightMedallion.position.set(-L.upperW * 0.5 + 0.004 * S, L.leverY, L.leverZ);
  animGroup.add(rightMedallion);
  sideMedallionGeo.dispose();

  // ---- 6. Articulated Side Pull-Lever (Mandatory hinge_mechanism Pivot) ----
  const bossGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rBoss, -0.020 * S], [L.rBoss, 0.022 * S],
    [L.rBoss * 0.72, 0.048 * S], [L.rBoss * 0.52, 0.056 * S], [0, 0.056 * S]
  ], lodSeg(18, 12));
  const leverBoss = markNamedPart(makeMesh('slot_lever_boss', bossGeo, matChrome));
  leverBoss.rotation.z = -Math.PI * 0.5;
  leverBoss.position.set(L.leverX, L.leverY, L.leverZ);
  animGroup.add(leverBoss);
  bossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX + 0.046 * S, L.leverY, L.leverZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 82] },
    defaultOpenRatio: pullAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullAmount * 1.18, 0, 0] });

  const armShaftGeo = makeTaperedTube([
    [-0.032 * S, 0, 0],
    [0.038 * S, 0, 0],
    [0.068 * S, 0.045 * S, 0],
    [0.072 * S, 0.19 * S, 0],
    [0.066 * S, 0.34 * S, 0]
  ], [L.rLever * 1.15, L.rLever * 1.10, L.rLever * 1.0, L.rLever * 0.92, L.rLever * 0.82], lodSeg(18, 12), lodSeg(10, 8));
  const leverArm = markNamedPart(makeMesh('slot_lever_arm', armShaftGeo, matChrome));
  leverOffset.add(leverArm);
  armShaftGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rLever * 1.45, 0], [L.rLever * 1.75, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10));
  const knobFerrule = makeMesh('slot_lever_ferrule', ferruleGeo, matBrass);
  knobFerrule.position.set(0.066 * S, 0.332 * S, 0);
  leverOffset.add(knobFerrule);
  ferruleGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(L.rKnob, lodSeg(18, 12), lodSeg(14, 10));
  const leverKnob = markNamedPart(makeMesh('slot_lever_knob', knobGeo, matKnob));
  leverKnob.position.set(0.066 * S, 0.382 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // ---- 7. Top Cap & Optional Vintage Arched Jackpot Topper Crown ----
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.94, 0.032 * S, L.upperD * 0.94, 0.010 * S, 1, 2.8));
  const roofCap = markNamedPart(makeMesh('slot_roof_cap', roofCapGeo, matChrome));
  roofCap.position.set(0, L.cabTopY + 0.006 * S, -0.01 * S);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  let topStackY = L.cabTopY + 0.022 * S;

  if (L.hasTopperCrown) {
    const archW = L.upperW * 0.78;
    const archPts = [
      [-archW * 0.5, 0],
      [archW * 0.5, 0],
      [archW * 0.46, L.topperH * 0.62],
      [archW * 0.24, L.topperH * 0.94],
      [0, L.topperH],
      [-archW * 0.24, L.topperH * 0.94],
      [-archW * 0.46, L.topperH * 0.62]
    ];
    const topperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.072 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const topperArch = markNamedPart(makeMesh('slot_topper_crown', topperGeo, matChrome));
    topperArch.position.set(0, L.cabTopY + 0.012 * S, -0.01 * S);
    animGroup.add(topperArch);
    topperGeo.dispose();

    mountSurfaceDecal('slot_topper_sign', topperArch, matTopperDecal, [archW * 0.78, L.topperH * 0.64], {
      face: '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.topperH * 0.58, 0.056 * S, 0.008 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`slot_topper_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
      fin.position.set(sx * (archW * 0.48), L.cabTopY + L.topperH * 0.34, -0.01 * S);
      fin.rotation.z = sx * -0.18;
      animGroup.add(fin);
    }
    finGeo.dispose();

    const beaconBaseY = L.cabTopY + L.topperH + 0.006 * S;
    const beaconCollarGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.026 * S], [L.rBeacon * 0.85, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(16, 12));
    const beaconCollar = makeMesh('slot_beacon_collar', beaconCollarGeo, matBrass);
    beaconCollar.position.set(0, beaconBaseY, -0.01 * S);
    animGroup.add(beaconCollar);
    beaconCollarGeo.dispose();

    const beaconCoreGeo = new THREE.SphereGeometry(L.rBeacon * 0.68, lodSeg(14, 10), lodSeg(10, 8));
    const beaconCore = markNamedPart(makeMesh('slot_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(0, beaconBaseY + 0.058 * S, -0.01 * S);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.045 * S],
      [L.rBeacon * 0.62, 0.078 * S], [0, 0.088 * S]
    ], lodSeg(18, 12));
    const beaconDome = makeMesh('slot_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(0, beaconBaseY + 0.028 * S, -0.01 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    topStackY = beaconBaseY + 0.116 * S;
  } else {
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`slot_roof_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.upperW * 0.38), L.cabTopY + 0.022 * S, -0.01 * S + sz * (L.upperD * 0.36));
        animGroup.add(rv);
      }
    }
    rivetGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.waistY + 0.01 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topStackY, -0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.upperW * 0.34, L.upperBaseY + 0.085 * S, L.upperD * 0.5 + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_slot_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_slot_lever',
    type: 'capsule',
    parentNode: leverOffset,
    layer: 'mechanism'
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