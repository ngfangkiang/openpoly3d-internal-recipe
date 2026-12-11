// Asset: retro_slot_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_slot_machine',
  name: 'Retro Slot Machine',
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
  affordances: ['placeable_floor', 'interactive_lever', 'arcade_machine', 'customizable_colorway'],
  sceneTags: ['retro', 'arcade', 'slot_machine', 'casino', 'prop', 'interactive', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower coin payout tray for coins, tokens, or small loot drops',
    top_stack: 'Top crown surface for stacking trophies, signage, or status VFX',
    slot_1: 'Lever ball knob tip for interaction prompts or jackpot status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vegas_crimson',
      options: ['vegas_crimson', 'emerald_royal', 'cyber_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.56,
      max: 0.78,
      step: 0.02
    },
    hasJackpotTopper: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vegas Crimson Classic',
      values: { colorway: 'vegas_crimson', accentColor: '', cabinetWidth: 0.66, hasJackpotTopper: true, leverPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Emerald',
      values: { colorway: 'emerald_royal', accentColor: '', cabinetWidth: 0.56, hasJackpotTopper: false, leverPull: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand High-Roller Machine',
      values: { colorway: 'vegas_crimson', accentColor: '#FFCA3A', cabinetWidth: 0.78, hasJackpotTopper: true, leverPull: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cyber Midnight Jackpot',
      values: { colorway: 'cyber_midnight', accentColor: '#00E5FF', cabinetWidth: 0.68, hasJackpotTopper: true, leverPull: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat-Top Royal Club',
      values: { colorway: 'emerald_royal', accentColor: '#FF9E2C', cabinetWidth: 0.72, hasJackpotTopper: false, leverPull: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'velvet_casino_stool',
    'stack_of_arcade_tokens',
    'neon_jackpot_wall_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vegas_crimson', 'emerald_royal', 'cyber_midnight'], 'vegas_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.78, 0.66);
  const hasJackpotTopper = options.hasJackpotTopper !== undefined ? Boolean(options.hasJackpotTopper) : true;
  const leverPull = clamp(options.leverPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasJackpotTopper, leverPull, nightMode, scale: scaleVal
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
    vegas_crimson:  { body: '#C42B3B', trimDark: '#2C313A', chrome: '#C8D2DC', brass: '#E0AE46', knob: '#D9303E', glow: '#FF9E2C', marqueeBg: '#2A0B14' },
    emerald_royal:  { body: '#246B4F', trimDark: '#27302E', chrome: '#C4CFD8', brass: '#E6B84C', knob: '#E04838', glow: '#FFCA3A', marqueeBg: '#0E2B20' },
    cyber_midnight: { body: '#2B355C', trimDark: '#1E222D', chrome: '#B8C4D4', brass: '#D69A42', knob: '#FF3B6B', glow: '#00E5FF', marqueeBg: '#10152B' }
  };
  const pal = PALETTES[colorway] || PALETTES.vegas_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.52 * S;
  const footH = 0.036 * S;
  const plinthH = 0.072 * S;
  const lowerH = 0.58 * S;
  const deckH = 0.11 * S;
  const deckD = 0.21 * S;
  const upperH = 0.64 * S;
  const upperD = cabD * 0.86;
  const upperZ = -cabD * 0.07;
  const marqueeH = 0.21 * S;
  const marqueeD = upperD * 0.84;

  const plinthY = footH + plinthH * 0.5;
  const lowerY = footH + plinthH + lowerH * 0.5;
  const deckY = footH + plinthH + lowerH + deckH * 0.5 - 0.012 * S;
  const deckZ = cabD * 0.5 + deckD * 0.36;
  const upperY = footH + plinthH + lowerH + upperH * 0.5 - 0.015 * S;
  const marqueeY = upperY + upperH * 0.5 + marqueeH * 0.5 - 0.010 * S;
  const marqueeTopY = marqueeY + marqueeH * 0.5;
  const topperH = 0.24 * S;
  const topperTopY = marqueeTopY + topperH;

  const trayW = cabW * 0.72;
  const trayH = 0.085 * S;
  const trayD = 0.17 * S;
  const trayY = footH + plinthH + 0.12 * S;
  const trayZ = cabD * 0.5 + trayD * 0.36;
  const trayFloorY = trayY - trayH * 0.18;

  const reelBayW = cabW * 0.78;
  const reelBayH = 0.30 * S;
  const reelBayD = 0.16 * S;
  const reelY = upperY + 0.04 * S;
  const reelBayZ = upperZ + upperD * 0.5 - reelBayD * 0.34;
  const reelZ = reelBayZ - 0.012 * S;
  const rReel = 0.105 * S;
  const reelW = (reelBayW - 0.10 * S) / 3.25;
  const reelSpacing = reelW + 0.022 * S;

  const leverY = upperY - 0.08 * S;
  const leverZ = upperZ + 0.04 * S;
  const rKnob = 0.044 * S;
  const rBeacon = 0.046 * S;
  const rCoin = 0.022 * S;
  const rBulb = 0.011 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, deckH, deckD, upperH, upperD, upperZ,
    marqueeH, marqueeD, plinthY, lowerY, deckY, deckZ, upperY, marqueeY, marqueeTopY,
    topperH, topperTopY, trayW, trayH, trayD, trayY, trayZ, trayFloorY,
    reelBayW, reelBayH, reelBayD, reelY, reelBayZ, reelZ, rReel, reelW, reelSpacing,
    leverY, leverZ, rKnob, rBeacon, rCoin, rBulb, hasJackpotTopper
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const matBody = makeMat('mat_slot_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
  });
  const matDarkMetal = makeMat('mat_slot_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.78, metalness: 0.18, microTexture: true, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_slot_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_slot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_slot_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_slot_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.18, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matGlass = makeMat('mat_slot_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_slot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnRed = makeMat('mat_slot_btn_red', 'emissive_core', {
    color: '#E53935', roughness: 0.24, metalness: 0.04,
    emissive: '#FF5252', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#FF5252', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF5252', nightEmissiveIntensity: 1.15
  });
  const matBtnGreen = makeMat('mat_slot_btn_green', 'emissive_core', {
    color: '#2EAD5B', roughness: 0.24, metalness: 0.04,
    emissive: '#43D976', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#43D976', dayEmissiveIntensity: 0.18,
    nightEmissive: '#43D976', nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_slot_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#3D1020');
    grad.addColorStop(0.5, '#1B0C18');
    grad.addColorStop(1, '#2D1426');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUCKY 777', w * 0.5, h * 0.38, w - 72);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('777 = 500x   BAR = 100x   STAR = 50x', w * 0.5, h * 0.74, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#FFE0A0', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFE0A0', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFE0A0', nightEmissiveIntensity: 0.95
  });

  const matReelStrip = makeCanvasDecal('mat_slot_reel_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.fillRect(0, 0, w, h);
    const symbols = [
      { label: '7', color: '#D92B3A', bg: '#FFF4E0' },
      { label: 'BAR', color: '#1F2633', bg: '#F4F6FA' },
      { label: '★', color: '#E09A1F', bg: '#FFF8E0' },
      { label: '♦', color: '#2F6FD6', bg: '#EEF6FF' },
      { label: '7', color: '#D92B3A', bg: '#FFF4E0' },
      { label: '♣', color: '#2E8B57', bg: '#EFFAF2' }
    ];
    const segW = w / symbols.length;
    for (let i = 0; i < symbols.length; i++) {
      const sym = symbols[i];
      const x0 = i * segW;
      ctx2d.fillStyle = sym.bg;
      ctx2d.fillRect(x0, 0, segW, h);
      ctx2d.strokeStyle = '#D4C2A0';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(x0 + 2, 6, segW - 4, h - 12);

      ctx2d.save();
      ctx2d.translate(x0 + segW * 0.5, h * 0.5);
      ctx2d.rotate(-Math.PI * 0.5);
      ctx2d.fillStyle = sym.color;
      ctx2d.font = sym.label === 'BAR' ? 'bold 34px sans-serif' : 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(sym.label, 0, 0, h - 28);
      ctx2d.restore();
    }
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.04, transparent: false,
    emissive: '#FFF4DC', emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF4DC', nightEmissiveIntensity: 0.55
  });

  const matRearPlate = makeCanvasDecal('mat_slot_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL RT-777 SERIES', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AC 120V · 60HZ · CERTIFIED', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vegas_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slot_body) matByName.mat_slot_body.color.set(p.body);
    if (matByName.mat_slot_dark) matByName.mat_slot_dark.color.set(p.trimDark);
    if (matByName.mat_slot_chrome) matByName.mat_slot_chrome.color.set(p.chrome);
    if (matByName.mat_slot_brass) matByName.mat_slot_brass.color.set(p.brass);
    if (matByName.mat_slot_knob) matByName.mat_slot_knob.color.set(p.knob);
    if (matByName.mat_slot_glow) {
      matByName.mat_slot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_slot_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_slot_glow, gHex, 1.45);
    }
    if (matByName.mat_slot_btn_red) {
      setDayEmissive(matByName.mat_slot_btn_red, '#FF5252', 0.18);
      setNightEmissive(matByName.mat_slot_btn_red, '#FF5252', 1.15);
    }
    if (matByName.mat_slot_btn_green) {
      setDayEmissive(matByName.mat_slot_btn_green, '#43D976', 0.18);
      setNightEmissive(matByName.mat_slot_btn_green, '#43D976', 1.15);
    }
    if (matByName.mat_slot_marquee_decal) {
      setDayEmissive(matByName.mat_slot_marquee_decal, '#FFE0A0', 0.22);
      setNightEmissive(matByName.mat_slot_marquee_decal, '#FFE0A0', 0.95);
    }
    if (matByName.mat_slot_reel_strip) {
      setDayEmissive(matByName.mat_slot_reel_strip, '#FFF4DC', 0.08);
      setNightEmissive(matByName.mat_slot_reel_strip, '#FFF4DC', 0.55);
    }
  });

  // 1. Base Plinth & Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, L.plinthH, L.cabD + 0.04 * S, 0.016 * S, 2, smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('slot_plinth', plinthGeo, matDarkMetal));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, 0.012 * S], [0.036 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`slot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.05 * S), 0, sz * (L.cabD * 0.5 - 0.05 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Cabinet & Coin Payout Tray
  const lowerGeo = makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.024 * S, 2, smoothVal, 0.98);
  const lowerMesh = markNamedPart(makeMesh('slot_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.24 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const kickPlate = makeMesh('slot_front_kickplate', kickPlateGeo, matDarkMetal);
  kickPlate.position.set(0, L.lowerY + 0.10 * S, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.lowerH + L.upperH - 0.06 * S, 0.028 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`slot_side_trim_${sx > 0 ? 'l' : 'r'}`, trimRailGeo, matChrome);
    rail.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.lowerY + L.upperH * 0.45, L.cabD * 0.5 - 0.026 * S);
    animGroup.add(rail);
  }
  trimRailGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, L.trayH * 0.68, 0.010 * S, { upAxis: '+y' }));
  const trayMesh = markNamedPart(makeMesh('slot_coin_tray', trayGeo, matChrome));
  trayMesh.position.set(0, L.trayY, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const chuteHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.58, 0.08 * S, 0.06 * S, 0.012 * S, 1, 2.6));
  const chuteHood = makeMesh('slot_coin_chute', chuteHoodGeo, matDarkMetal);
  chuteHood.position.set(0, L.trayY + 0.072 * S, L.cabD * 0.5 + 0.016 * S);
  animGroup.add(chuteHood);
  chuteHoodGeo.dispose();

  const coinGeo = makeLatheProfile([
    [0, 0], [L.rCoin, 0], [L.rCoin, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const coinSpots = [
    [-0.11, 0.00, 0.02], [-0.06, 0.00, -0.02], [-0.01, 0.00, 0.01],
    [0.05, 0.00, -0.01], [0.10, 0.00, 0.02], [-0.04, 0.006, 0.015], [0.03, 0.006, 0.005]
  ];
  for (const [ci, [cx, cy, cz]] of coinSpots.entries()) {
    const coin = makeMesh(`slot_payout_coin_${ci + 1}`, coinGeo, matBrass);
    coin.position.set(cx * S, L.trayFloorY + cy * S, L.trayZ + cz * S);
    animGroup.add(coin);
  }
  coinGeo.dispose();

  // 3. Control Deck & Illuminated Buttons
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, L.deckH, L.deckD, 0.018 * S, 2, smoothVal));
  const deckMesh = markNamedPart(makeMesh('slot_control_deck', deckGeo, matDarkMetal));
  deckMesh.position.set(0, L.deckY, L.deckZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bolsterGeo = makeLatheProfile([
    [0, -L.cabW * 0.5], [0.024 * S, -L.cabW * 0.5], [0.024 * S, L.cabW * 0.5], [0, L.cabW * 0.5]
  ], 12);
  const bolster = makeMesh('slot_wrist_bolster', bolsterGeo, matChrome);
  bolster.rotation.z = -Math.PI * 0.5;
  bolster.position.set(0, L.deckY + L.deckH * 0.34, L.deckZ + L.deckD * 0.46);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const btnBezelGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.046 * S, 0.006 * S, 1, 2.8);
  const btnCapGeo = makeRoundedBox(0.050 * S, 0.020 * S, 0.034 * S, 0.007 * S, 1, 2.6);
  const buttonDefs = [
    { id: 'bet_one', x: -0.19, mat: matGlow },
    { id: 'hold_1', x: -0.095, mat: matBtnRed },
    { id: 'hold_2', x: 0.0, mat: matBtnRed },
    { id: 'bet_max', x: 0.095, mat: matGlow },
    { id: 'spin', x: 0.195, mat: matBtnGreen }
  ];
  for (const b of buttonDefs) {
    const bx = b.x * (L.cabW / (0.66 * S)) * S;
    const bz = L.deckZ + 0.012 * S;
    const bez = makeMesh(`slot_btn_bezel_${b.id}`, btnBezelGeo, matChrome);
    bez.position.set(bx, L.deckY + L.deckH * 0.5 + 0.004 * S, bz);
    animGroup.add(bez);

    const cap = makeMesh(`slot_btn_cap_${b.id}`, btnCapGeo, b.mat, false);
    cap.position.set(bx, L.deckY + L.deckH * 0.5 + 0.014 * S, bz);
    animGroup.add(cap);
  }
  btnBezelGeo.dispose();
  btnCapGeo.dispose();

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 3.0));
  const coinSlot = makeMesh('slot_coin_acceptor', coinSlotGeo, matBrass);
  coinSlot.position.set(L.cabW * 0.34, L.deckY + L.deckH * 0.5 + 0.022 * S, L.deckZ - 0.058 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  // 4. Upper Cabinet, Recessed Reel Bay & 3 Spinning Reels
  const upperGeo = makeRoundedBox(L.cabW, L.upperH, L.upperD, 0.026 * S, 2, smoothVal, 0.94);
  const upperMesh = markNamedPart(makeMesh('slot_upper_cabinet', upperGeo, matBody));
  upperMesh.position.set(0, L.upperY, L.upperZ);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const reelBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.reelBayW, L.reelBayH, L.reelBayD, 0.030 * S, L.reelBayD * 0.80, 0.012 * S, { upAxis: '+z' }));
  const reelBayMesh = markNamedPart(makeMesh('slot_reel_bay', reelBayGeo, matChrome));
  reelBayMesh.position.set(0, L.reelY, L.reelBayZ);
  animGroup.add(reelBayMesh);
  reelBayGeo.dispose();

  const reelGeo = makeLatheProfile([
    [0, -L.reelW * 0.5],
    [L.rReel * 0.96, -L.reelW * 0.5],
    [L.rReel, -L.reelW * 0.44],
    [L.rReel, L.reelW * 0.44],
    [L.rReel * 0.96, L.reelW * 0.5],
    [0, L.reelW * 0.5]
  ], 24);
  const reelPhases = nightMode ? [0.0, 0.0, 0.0] : [0.0, 1.05, 2.09];
  for (let i = 0; i < 3; i++) {
    const rx = (i - 1) * L.reelSpacing;
    const rPivot = markNamedPart(mountPivotAtLocal(`reel_${i + 1}_pivot`, animGroup, [rx, L.reelY, L.reelZ], {
      role: 'reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const rOffset = makeOffsetGroup(rPivot, `reel_${i + 1}_phase_offset`, { rot: [reelPhases[i], 0, 0] });
    const rMesh = makeMesh(`slot_reel_${i + 1}`, reelGeo, matReelStrip);
    rMesh.rotation.z = -Math.PI * 0.5;
    rOffset.add(rMesh);
  }
  reelGeo.dispose();

  const dividerGeo = makeRoundedBox(0.012 * S, L.reelBayH - 0.068 * S, 0.024 * S, 0.004 * S, 1, 2.8);
  for (const dx of [-L.reelSpacing * 0.5, L.reelSpacing * 0.5]) {
    const div = makeMesh(`slot_reel_divider_${dx < 0 ? 'r' : 'l'}`, dividerGeo, matDarkMetal);
    div.position.set(dx, L.reelY, L.reelBayZ + L.reelBayD * 0.36);
    animGroup.add(div);
  }
  dividerGeo.dispose();

  const paylineGeo = makeRoundedBox(L.reelBayW - 0.068 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const payline = makeMesh('slot_payline_bar', paylineGeo, matGlow, false);
  payline.position.set(0, L.reelY, L.reelBayZ + L.reelBayD * 0.42);
  animGroup.add(payline);
  paylineGeo.dispose();

  const glassGeo = makeRoundedBox(L.reelBayW - 0.056 * S, L.reelBayH - 0.056 * S, 0.012 * S, 0.005 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('slot_reel_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.reelY, L.reelBayZ + L.reelBayD * 0.46);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Marquee Header, Illuminated Signboard & Bulbs
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, L.marqueeH, L.marqueeD, 0.022 * S, 2, smoothVal, 0.95));
  const marqueeMesh = markNamedPart(makeMesh('slot_marquee_box', marqueeGeo, matBrass));
  marqueeMesh.position.set(0, L.marqueeY, L.upperZ + 0.01 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('slot_marquee_sign', marqueeMesh, matMarqueeDecal, [L.cabW * 0.80, L.marqueeH * 0.72], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
  for (const sx of [-1, 1]) {
    for (let bi = 0; bi < 4; bi++) {
      const by = L.upperY - L.upperH * 0.30 + bi * (L.upperH * 0.21);
      const bulb = makeMesh(`slot_chase_bulb_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(sx * (L.cabW * 0.455), by, L.upperZ + L.upperD * 0.5 + 0.006 * S);
      animGroup.add(bulb);
    }
  }
  bulbGeo.dispose();

  // 6. Optional Jackpot Crown Topper (Structure Knob)
  if (hasJackpotTopper) {
    const crownPts = [
      [-L.cabW * 0.34, 0],
      [L.cabW * 0.34, 0],
      [L.cabW * 0.28, 0.11 * S],
      [L.cabW * 0.14, 0.15 * S],
      [-L.cabW * 0.14, 0.15 * S],
      [-L.cabW * 0.28, 0.11 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.14 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('slot_jackpot_crown', crownGeo, matBrass));
    crownMesh.position.set(0, L.marqueeTopY - 0.012 * S, L.upperZ + 0.01 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const beaconBase = makeMesh('slot_beacon_base', beaconBaseGeo, matChrome);
    beaconBase.position.set(0, L.marqueeTopY + 0.132 * S, L.upperZ + 0.01 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.52, 0)));
    const beaconCore = makeMesh('slot_beacon_core', beaconCoreGeo, matGlow, false);
    beaconCore.position.set(0, L.marqueeTopY + 0.175 * S, L.upperZ + 0.01 * S);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.048 * S], [L.rBeacon * 0.78, 0.078 * S], [L.rBeacon * 0.38, 0.094 * S], [0, 0.098 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('slot_beacon_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.marqueeTopY + 0.150 * S, L.upperZ + 0.01 * S);
    animGroup.add(domeMesh);
    domeGeo.dispose();
  } else {
    const topVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW * 0.64, 0.028 * S, L.marqueeD * 0.56, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }));
    const topVent = markNamedPart(makeMesh('slot_top_speaker_grille', topVentGeo, matDarkMetal));
    topVent.position.set(0, L.marqueeTopY + 0.004 * S, L.upperZ + 0.01 * S);
    animGroup.add(topVent);
    topVentGeo.dispose();
  }

  // 7. Signature One-Armed Bandit Lever (Hinge Mechanism)
  const hubGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.028 * S], [0.048 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('slot_lever_hub', hubGeo, matChrome));
  hubMesh.rotation.z = Math.PI * 0.5;
  hubMesh.position.set(-L.cabW * 0.5 + 0.012 * S, L.leverY, L.leverZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.cabW * 0.5 - 0.024 * S, L.leverY, L.leverZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 80] },
    defaultOpenRatio: leverPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [leverPull * 1.15, 0, 0] });

  const armPts = [
    [0.018 * S, 0, 0],
    [-0.068 * S, 0.006 * S, 0],
    [-0.090 * S, 0.08 * S, 0.008 * S],
    [-0.095 * S, 0.28 * S, 0.018 * S],
    [-0.095 * S, 0.43 * S, 0.028 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.019 * S, 0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S], 18, 10, { capEnds: true });
  const armMesh = markNamedPart(makeMesh('slot_lever_arm', armGeo, matChrome));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const knobCollarGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const knobCollar = makeMesh('slot_lever_collar', knobCollarGeo, matBrass);
  knobCollar.position.set(-0.095 * S, 0.395 * S, 0.026 * S);
  leverOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, -L.rKnob], [L.rKnob * 0.65, -L.rKnob * 0.78], [L.rKnob, -L.rKnob * 0.20],
    [L.rKnob, L.rKnob * 0.25], [L.rKnob * 0.68, L.rKnob * 0.80], [0, L.rKnob]
  ], 16);
  const knobMesh = markNamedPart(makeMesh('slot_lever_knob', knobGeo, matKnob));
  knobMesh.position.set(-0.095 * S, 0.445 * S, 0.028 * S);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // 8. Back-3/4 Service Panel, Louvers & Power Cord
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW * 0.72, L.lowerH * 0.68, 0.026 * S, 0.028 * S, 0.012 * S, 0.008 * S, { upAxis: '-z' }));
  const rearDoor = markNamedPart(makeMesh('slot_rear_service_panel', rearDoorGeo, matDarkMetal));
  rearDoor.position.set(0, L.lowerY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.56, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const louv = makeMesh(`slot_rear_louver_${li + 1}`, louverGeo, matChrome);
    louv.position.set(0, L.upperY + 0.06 * S - li * 0.048 * S, L.upperZ - L.upperD * 0.5 - 0.004 * S);
    animGroup.add(louv);
  }
  louverGeo.dispose();

  mountSurfaceDecal('slot_rear_serial_plate', upperMesh, matRearPlate, [0.22 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, -0.18 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordPts = [
    [L.cabW * 0.22, L.footH + L.plinthH + 0.06 * S, -L.cabD * 0.5 + 0.015 * S],
    [L.cabW * 0.22, L.footH + L.plinthH + 0.04 * S, -L.cabD * 0.5 - 0.055 * S],
    [L.cabW * 0.16, L.footH + 0.025 * S, -L.cabD * 0.5 - 0.075 * S],
    [L.cabW * 0.06, L.footH + 0.012 * S, -L.cabD * 0.5 - 0.055 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.010 * S, 12, 8, { capEnds: true });
  const cordMesh = makeMesh('slot_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayFloorY + 0.02 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasJackpotTopper ? L.topperTopY : L.marqueeTopY + 0.018 * S, L.upperZ + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [-0.095 * S, 0.445 * S + L.rKnob, 0.028 * S], [0, 0, 0], {
    accepts: ['vfx_status']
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