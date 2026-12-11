// Asset: arcade_coin_pusher | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi arcade coin pusher cabinet with reciprocating pusher shelf,
// hinged payout flap, coin-drop lever, pegboard playfield, stacked coin hoards, and jackpot topper.

export const meta = {
  id: 'arcade_coin_pusher',
  name: 'Arcade Coin Pusher Machine',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_machine', 'prize_dispenser', 'customizable_colorway'],
  sceneTags: ['arcade', 'coin_pusher', 'carnival', 'minigame', 'retro', 'casino_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top of the reciprocating pusher shelf for hero prize capsules or coin stacks',
    slot_1: 'Front lower playfield cliff edge for bonus prize pickups',
    top_stack: 'Top center of the upper canopy roof for trophies, signs, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_gold',
      options: ['carnival_gold', 'neon_arcade', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.16,
      step: 0.04
    },
    hasJackpotTower: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pushAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carnival Gold Pusher',
      values: { colorway: 'carnival_gold', accentColor: '', cabinetWidth: 0.92, hasJackpotTower: true, pushAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Cabinet',
      values: { colorway: 'vintage_brass', accentColor: '', cabinetWidth: 0.76, hasJackpotTower: false, pushAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Jackpot Pusher',
      values: { colorway: 'carnival_gold', accentColor: '#FF9E2C', cabinetWidth: 1.16, hasJackpotTower: true, pushAmount: 0.95, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Midnight Arcade',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', cabinetWidth: 0.96, hasJackpotTower: true, pushAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Top Arcade',
      values: { colorway: 'neon_arcade', accentColor: '#FF3B6B', cabinetWidth: 1.08, hasJackpotTower: false, pushAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_claw_machine',
    'arcade_token_dispenser',
    'carnival_prize_capsule',
    'retro_arcade_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_gold', 'neon_arcade', 'vintage_brass'], 'carnival_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.76, 1.16, 0.92);
  const hasJackpotTower = options.hasJackpotTower !== undefined ? Boolean(options.hasJackpotTower) : true;
  const pushAmount = clamp(options.pushAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasJackpotTower, pushAmount, nightMode, scale: scaleVal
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
    carnival_gold: {
      body: '#C93B4B',
      sideTrim: '#4A242B',
      deck: '#2F3542',
      brass: '#E2B04A',
      chrome: '#C8D3DE',
      coin: '#F6C445',
      bulb: '#FF9E2C',
      neon: '#FF3B6B',
      prizeA: '#00E5FF',
      prizeB: '#FF5C8A'
    },
    neon_arcade: {
      body: '#2544A8',
      sideTrim: '#1D2233',
      deck: '#23283A',
      brass: '#5EC8F5',
      chrome: '#D2DCE8',
      coin: '#FFD048',
      bulb: '#FF3B6B',
      neon: '#00E5FF',
      prizeA: '#39FF9A',
      prizeB: '#FF9E2C'
    },
    vintage_brass: {
      body: '#7A4326',
      sideTrim: '#422819',
      deck: '#2E2B28',
      brass: '#D4A24C',
      chrome: '#B6BFC9',
      coin: '#EAB844',
      bulb: '#FFB347',
      neon: '#FF8A3D',
      prizeA: '#43C6AC',
      prizeB: '#E84A5F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_gold;
  const neonHex = resolveHex(accentColor, pal.neon);
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.72 * S;
  const footH = 0.044 * S;
  const pedH = 0.78 * S;
  const apronH = 0.12 * S;
  const apronD = cabD + 0.11 * S;
  const deckY = footH + pedH + apronH;
  const stageH = 0.60 * S;
  const canopyY = deckY + stageH;
  const canopyH = 0.19 * S;
  const roofY = canopyY + canopyH;
  const wallT = 0.048 * S;
  const innerW = cabW - wallT * 2 - 0.024 * S;
  const playD = cabD - wallT * 2 - 0.02 * S;
  const pusherW = innerW - 0.036 * S;
  const pusherH = 0.072 * S;
  const pusherD = playD * 0.44;
  const pusherBaseY = deckY + 0.088 * S;
  const pusherRestZ = -playD * 0.24;
  const pusherStroke = 0.145 * S;
  const binW = cabW * 0.62;
  const binH = 0.21 * S;
  const binD = 0.16 * S;
  const binY = footH + 0.28 * S;
  const rCoin = 0.021 * S;
  const coinH = 0.0065 * S;
  const rBulb = 0.015 * S;
  const rPeg = 0.0085 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, pedH, apronH, apronD, deckY, stageH,
    canopyY, canopyH, roofY, wallT, innerW, playD,
    pusherW, pusherH, pusherD, pusherBaseY, pusherRestZ, pusherStroke,
    binW, binH, binD, binY, rCoin, coinH, rBulb, rPeg,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35)
  });

  const matBody = makeMat('mat_pusher_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pusher_trim', 'secondary_trim', {
    color: pal.sideTrim, roughness: 0.74, metalness: 0.04, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_pusher_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.66, metalness: 0.08, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_pusher_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_pusher_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCoin = makeMat('mat_pusher_coin', 'metal_hardware', {
    color: pal.coin, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlass = makeMat('mat_pusher_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_pusher_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_pusher_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.18, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matPrizeA = makeMat('mat_pusher_prize_a', 'cloth_accent', {
    color: pal.prizeA, roughness: 0.14, metalness: 0.22,
    emissive: pal.prizeA, emissiveIntensity: nightMode ? 0.45 : 0.06,
    dayEmissive: pal.prizeA, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.prizeA, nightEmissiveIntensity: 0.45
  });
  const matPrizeB = makeMat('mat_pusher_prize_b', 'cloth_accent', {
    color: pal.prizeB, roughness: 0.14, metalness: 0.22,
    emissive: pal.prizeB, emissiveIntensity: nightMode ? 0.45 : 0.06,
    dayEmissive: pal.prizeB, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.prizeB, nightEmissiveIntensity: 0.45
  });

  const matMarqueeDecal = makeCanvasDecal('mat_pusher_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1D1230');
    grad.addColorStop(0.5, '#59163A');
    grad.addColorStop(1, '#1D1230');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD048';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFE47A';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COIN PUSHER', w * 0.5, h * 0.40, w - 56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('LUCKY CASCADE  ·  WIN x5', w * 0.5, h * 0.74, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.26, metalness: 0.08, transparent: false,
    emissive: '#FFE47A', emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: '#FFE47A', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFE47A', nightEmissiveIntensity: 0.85
  });

  const matPinboardDecal = makeCanvasDecal('mat_pusher_pinboard_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#2B194D');
    grad.addColorStop(1, '#151B30');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B04A';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = 'rgba(255, 208, 72, 0.35)';
    ctx2d.lineWidth = 6;
    for (let i = 1; i <= 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.85, i * 115, Math.PI, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFD048';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('JACKPOT DROP', w * 0.5, 92, w - 64);
    ctx2d.fillStyle = '#FF5C8A';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('2X     5X     2X', w * 0.5, h - 42, w - 64);
  }, {
    width: 512, height: 384, roughness: 0.36, metalness: 0.10, transparent: false,
    emissive: '#FFD048', emissiveIntensity: nightMode ? 0.38 : 0.05,
    dayEmissive: '#FFD048', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFD048', nightEmissiveIntensity: 0.38
  });

  const matPlaqueDecal = makeCanvasDecal('mat_pusher_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232836';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B04A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INSERT TOKEN', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_gold;
    const nHex = rHex(applied.accentColor, p.neon);
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_pusher_body) matByName.mat_pusher_body.color.set(p.body);
    if (matByName.mat_pusher_trim) matByName.mat_pusher_trim.color.set(p.sideTrim);
    if (matByName.mat_pusher_deck) matByName.mat_pusher_deck.color.set(p.deck);
    if (matByName.mat_pusher_brass) matByName.mat_pusher_brass.color.set(p.brass);
    if (matByName.mat_pusher_chrome) matByName.mat_pusher_chrome.color.set(p.chrome);
    if (matByName.mat_pusher_coin) matByName.mat_pusher_coin.color.set(p.coin);
    if (matByName.mat_pusher_neon) {
      matByName.mat_pusher_neon.color.set(nHex);
      setDayEmissive(matByName.mat_pusher_neon, nHex, 0.24);
      setNightEmissive(matByName.mat_pusher_neon, nHex, 1.45);
    }
    if (matByName.mat_pusher_bulb) {
      matByName.mat_pusher_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_pusher_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_pusher_bulb, bHex, 1.30);
    }
    if (matByName.mat_pusher_prize_a) {
      matByName.mat_pusher_prize_a.color.set(p.prizeA);
      setDayEmissive(matByName.mat_pusher_prize_a, p.prizeA, 0.06);
      setNightEmissive(matByName.mat_pusher_prize_a, p.prizeA, 0.45);
    }
    if (matByName.mat_pusher_prize_b) {
      matByName.mat_pusher_prize_b.color.set(p.prizeB);
      setDayEmissive(matByName.mat_pusher_prize_b, p.prizeB, 0.06);
      setNightEmissive(matByName.mat_pusher_prize_b, p.prizeB, 0.45);
    }
    if (matByName.mat_pusher_marquee_decal) {
      setDayEmissive(matByName.mat_pusher_marquee_decal, '#FFE47A', 0.14);
      setNightEmissive(matByName.mat_pusher_marquee_decal, '#FFE47A', 0.85);
    }
    if (matByName.mat_pusher_pinboard_decal) {
      setDayEmissive(matByName.mat_pusher_pinboard_decal, '#FFD048', 0.05);
      setNightEmissive(matByName.mat_pusher_pinboard_decal, '#FFD048', 0.38);
    }
  });

  // 1. Leveling Feet & Lower Pedestal Cabinet
  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S],
    [0.028 * S, 0.026 * S], [0.028 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.08 * S), 0, sz * (L.cabD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const pedGeo = makeRoundedBox(L.cabW, L.pedH, L.cabD, 0.026 * S, { segments: 2, smoothness: L.smoothness, taper: 0.98 });
  const pedMesh = markNamedPart(makeMesh('cabinet_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.footH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, 0.068 * S, L.cabD + 0.018 * S, 0.014 * S, { segments: 2, smoothness: 2.4 }));
  const kickPlate = makeMesh('cabinet_kickplate', kickGeo, matTrim);
  kickPlate.position.set(0, L.footH + 0.034 * S, 0);
  animGroup.add(kickPlate);
  kickGeo.dispose();

  // Side recessed decorative panels + corner vertical brass trim
  const sidePanelGeo = makeRecessedPanel(0.026 * S, L.pedH * 0.68, L.cabD * 0.66, 0.032 * S, 0.014 * S, 0.008 * S, { upAxis: '+x' });
  const sidePanelLGeo = makeRecessedPanel(0.026 * S, L.pedH * 0.68, L.cabD * 0.66, 0.032 * S, 0.014 * S, 0.008 * S, { upAxis: '-x' });
  const sidePanelPos = makeMesh('pedestal_side_panel_l', sidePanelGeo, matTrim);
  sidePanelPos.position.set(L.cabW * 0.5 + 0.002 * S, L.footH + L.pedH * 0.52, 0);
  animGroup.add(sidePanelPos);
  const sidePanelNeg = makeMesh('pedestal_side_panel_r', sidePanelLGeo, matTrim);
  sidePanelNeg.position.set(-L.cabW * 0.5 - 0.002 * S, L.footH + L.pedH * 0.52, 0);
  animGroup.add(sidePanelNeg);
  sidePanelGeo.dispose(); sidePanelLGeo.dispose();

  // Front Coin-Payout Recessed Bin + Hinged Flap (coin_flap_pivot)
  const binGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.032 * S, L.binD * 0.68, 0.010 * S, { upAxis: '+z' });
  const binMesh = markNamedPart(makeMesh('payout_coin_bin', binGeo, matChrome));
  binMesh.position.set(0, L.binY, L.cabD * 0.5 + L.binD * 0.24);
  animGroup.add(binMesh);
  binGeo.dispose();

  const flapHingeY = L.binY + L.binH * 0.5 - 0.030 * S;
  const flapHingeZ = L.cabD * 0.5 + L.binD * 0.68;
  const coinFlapPivot = markNamedPart(mountPivotAtLocal('coin_flap_pivot', animGroup, [0, flapHingeY, flapHingeZ], {
    role: 'payout_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: pushAmount * 0.45
  }));
  const flapOffset = makeOffsetGroup(coinFlapPivot, 'coin_flap_offset', { rot: [-pushAmount * 0.42, 0, 0] });
  const flapGeo = makeRoundedBox(L.binW - 0.072 * S, L.binH - 0.068 * S, 0.014 * S, 0.005 * S, { segments: 1, smoothness: 2.3 });
  const flapMesh = makeMesh('payout_flap_door', flapGeo, matGlass, false);
  flapMesh.position.set(0, -(L.binH - 0.068 * S) * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.062 * S, 0.020 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const flapBar = makeMesh('payout_flap_handle', flapBarGeo, matBrass);
  flapBar.position.set(0, -(L.binH - 0.082 * S), 0.008 * S);
  flapOffset.add(flapBar);
  flapBarGeo.dispose();

  // Front Service Coin Hatch & Insert Token Plaque
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.46, 0.14 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const hatchMesh = makeMesh('pedestal_service_hatch', hatchGeo, matTrim);
  hatchMesh.position.set(0, L.footH + L.pedH * 0.72, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  mountSurfaceDecal('pedestal_token_plaque', hatchMesh, matPlaqueDecal, [L.cabW * 0.36, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Service Access Door, Louver Vent & Power Module
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.58, L.pedH * 0.62, 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const rearDoor = makeMesh('rear_service_door', rearDoorGeo, matTrim);
  rearDoor.position.set(0, L.footH + L.pedH * 0.48, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const ventGeo = makeRoundedBox(L.cabW * 0.42, 0.018 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.3 });
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, ventGeo, matChrome);
    slat.position.set(0, L.footH + L.pedH * 0.54 + vi * 0.036 * S, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(slat);
  }
  ventGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.032 * S, 0.008 * S, { segments: 1, smoothness: 2.4 });
  const powerBox = makeMesh('rear_power_inlet', powerBoxGeo, matBrass);
  powerBox.position.set(L.cabW * 0.24, L.footH + 0.14 * S, -L.cabD * 0.5 - 0.014 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  // 2. Overhanging Control Apron, Coin Slots, Arcade Buttons & Mechanical Drop Lever
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.apronH, L.apronD, 0.028 * S, { segments: 2, smoothness: L.smoothness }));
  const apronMesh = markNamedPart(makeMesh('control_apron_deck', apronGeo, matTrim));
  apronMesh.position.set(0, L.footH + L.pedH + L.apronH * 0.5, 0.048 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const bumperTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, 0.028 * S, 0.030 * S, 0.010 * S, { segments: 1, smoothness: 2.3 }));
  const bumperTrim = makeMesh('apron_front_bumper', bumperTrimGeo, matBrass);
  bumperTrim.position.set(0, L.footH + L.pedH + L.apronH * 0.5, L.apronD * 0.5 + 0.048 * S);
  animGroup.add(bumperTrim);
  bumperTrimGeo.dispose();

  const slotBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.032 * S, 0.008 * S, { segments: 1, smoothness: 2.3 }));
  const buttonBaseGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.018 * S, lodSeg(12, 8));
  const buttonCapGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.020 * S, lodSeg(12, 8));
  for (const [bIdx, sx] of [[1, -1], [2, 1]]) {
    const slotX = sx * (L.cabW * 0.28);
    const slotBezel = makeMesh(`coin_slot_bezel_${bIdx}`, slotBezelGeo, matChrome);
    slotBezel.position.set(slotX, L.deckY + 0.012 * S, L.apronD * 0.5 - 0.004 * S);
    animGroup.add(slotBezel);

    const btnBase = makeMesh(`arcade_button_base_${bIdx}`, buttonBaseGeo, matChrome);
    btnBase.position.set(sx * (L.cabW * 0.12), L.deckY + 0.006 * S, L.apronD * 0.5 - 0.008 * S);
    animGroup.add(btnBase);

    const btnCap = makeMesh(`arcade_button_cap_${bIdx}`, buttonCapGeo, bIdx === 1 ? matNeon : matBulb, false);
    btnCap.position.set(sx * (L.cabW * 0.12), L.deckY + 0.020 * S, L.apronD * 0.5 - 0.008 * S);
    animGroup.add(btnCap);
  }
  slotBezelGeo.dispose(); buttonBaseGeo.dispose(); buttonCapGeo.dispose();

  // Mechanical Side Coin-Release Lever (lever_pivot — Zeroed Rest Pose + Offset Group)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.cabW * 0.5 + 0.020 * S, L.footH + L.pedH + L.apronH * 0.5, 0.14 * S], {
    role: 'coin_drop_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 45] },
    defaultOpenRatio: pushAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pushAmount * 0.45, 0, 0] });
  const leverHubGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.036 * S, lodSeg(12, 8));
  const leverHub = makeMesh('lever_mount_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverShaft = makeStrutBetween('lever_arm_shaft', [0.010 * S, 0, 0], [0.056 * S, 0.16 * S, 0.02 * S], [0.011 * S, 0.009 * S], matChrome, { embed: 0.012 * S, parent: leverOffset });
  const leverKnobGeo = new THREE.SphereGeometry(0.030 * S, lodSeg(12, 8), lodSeg(10, 6));
  const leverKnob = makeMesh('lever_ball_knob', leverKnobGeo, matNeon, false);
  leverKnob.position.set(0.056 * S, 0.168 * S, 0.02 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 3. Playfield Stage, Rear Pegboard, Lower Coin Deck & Corner Showcase Mullions
  const backWallGeo = makeRoundedBox(L.cabW, L.stageH + 0.02 * S, L.wallT * 1.4, 0.016 * S, { segments: 2, smoothness: L.smoothness });
  const backWall = markNamedPart(makeMesh('stage_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.deckY + L.stageH * 0.5, -L.cabD * 0.5 + L.wallT * 0.7);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const pegboardGeo = makeRoundedBox(L.innerW, L.stageH * 0.76, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.3 });
  const pegboard = makeMesh('stage_pegboard_panel', pegboardGeo, matDeck);
  pegboard.position.set(0, L.deckY + L.stageH * 0.58, -L.cabD * 0.5 + L.wallT * 1.45);
  animGroup.add(pegboard);
  pegboardGeo.dispose();

  mountSurfaceDecal('stage_pegboard_graphic', pegboard, matPinboardDecal, [L.innerW * 0.92, L.stageH * 0.70], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Brass Pachinko-style Bumper Pins on Pegboard
  const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg * 1.15, 0.036 * S, lodSeg(8, 6));
  for (let row = 0; row < 3; row++) {
    const cols = row % 2 === 0 ? 5 : 4;
    const spanW = L.innerW * 0.72;
    for (let ci = 0; ci < cols; ci++) {
      const frac = cols === 1 ? 0 : (ci / (cols - 1)) - 0.5;
      const peg = makeMesh(`pegboard_pin_${row}_${ci}`, pegGeo, matBrass);
      peg.rotation.x = Math.PI * 0.5;
      peg.position.set(
        frac * spanW,
        L.deckY + L.stageH * (0.42 + row * 0.16),
        -L.cabD * 0.5 + L.wallT * 1.45 + 0.024 * S
      );
      animGroup.add(peg);
    }
  }
  pegGeo.dispose();

  // Lower Stationary Playfield Floor & Side Gutter Rails
  const lowerFloorGeo = makeRoundedBox(L.innerW, 0.064 * S, L.playD * 0.86, 0.012 * S, { segments: 1, smoothness: 2.3 });
  const lowerFloor = markNamedPart(makeMesh('playfield_lower_deck', lowerFloorGeo, matDeck));
  lowerFloor.position.set(0, L.deckY + 0.032 * S, -0.02 * S);
  animGroup.add(lowerFloor);
  lowerFloorGeo.dispose();

  const lipTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.01 * S, 0.022 * S, 0.026 * S, 0.006 * S, { segments: 1, smoothness: 2.3 }));
  const dropLip = makeMesh('playfield_cliff_lip', lipTrimGeo, matBrass);
  dropLip.position.set(0, L.deckY + 0.058 * S, L.playD * 0.41);
  animGroup.add(dropLip);
  lipTrimGeo.dispose();

  const railGeo = makeRoundedBox(0.024 * S, 0.095 * S, L.playD * 0.88, 0.008 * S, { segments: 1, smoothness: 2.3 });
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`playfield_gutter_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass);
    rail.position.set(sx * (L.innerW * 0.5 - 0.008 * S), L.deckY + 0.068 * S, -0.015 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 4. Reciprocating Upper Pusher Shelf (drawer_pusher_pivot — prismatic_slide along +Z)
  const pusherPivot = markNamedPart(mountPivotAtLocal('drawer_pusher_pivot', animGroup, [0, L.pusherBaseY, L.pusherRestZ], {
    role: 'pusher_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.pusherStroke] },
    defaultOpenRatio: pushAmount
  }));
  const pusherOffset = makeOffsetGroup(pusherPivot, 'pusher_slide_offset', { pos: [0, 0, pushAmount * L.pusherStroke] });

  const pusherBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pusherW, L.pusherH, L.pusherD, 0.014 * S, { segments: 2, smoothness: 2.4 }));
  const pusherBody = markNamedPart(makeMesh('pusher_shelf_carriage', pusherBodyGeo, matChrome));
  pusherOffset.add(pusherBody);
  pusherBodyGeo.dispose();

  const pusherFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pusherW + 0.008 * S, L.pusherH * 0.84, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.3 }));
  const pusherFace = makeMesh('pusher_front_bumper', pusherFaceGeo, matBrass);
  pusherFace.position.set(0, -0.004 * S, L.pusherD * 0.5 + 0.004 * S);
  pusherOffset.add(pusherFace);
  pusherFaceGeo.dispose();

  const pusherBackWallGeo = makeRoundedBox(L.pusherW, 0.056 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.3 });
  const pusherBackWall = makeMesh('pusher_back_stop', pusherBackWallGeo, matBody);
  pusherBackWall.position.set(0, L.pusherH * 0.5 + 0.022 * S, -L.pusherD * 0.5 + 0.012 * S);
  pusherOffset.add(pusherBackWall);
  pusherBackWallGeo.dispose();

  // Stacked Gold Coins & Hero Prize Gems (Both on Pusher Shelf and Lower Cliff Deck)
  const coinGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, L.coinH, lodSeg(10, 8));
  const gemPrizeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const capsuleGeo = makeLatheProfile([
    [0, -0.032 * S], [0.022 * S, -0.028 * S], [0.028 * S, -0.010 * S],
    [0.028 * S, 0.010 * S], [0.022 * S, 0.028 * S], [0, 0.032 * S]
  ], lodSeg(10, 8));

  // Coins riding on the reciprocating pusher shelf
  const pusherCoinClusters = [
    [-0.24, -0.03, 3], [-0.14, 0.02, 2], [-0.04, -0.02, 3],
    [0.08, 0.03, 2], [0.18, -0.02, 3], [0.26, 0.02, 2],
    [-0.19, 0.06, 2], [0.02, 0.06, 2], [0.22, 0.06, 1]
  ];
  for (const [idx, [fx, fz, stackN]] of pusherCoinClusters.entries()) {
    const cx = fx * L.pusherW * 1.45;
    const cz = fz * L.pusherD * 2.2;
    for (let si = 0; si < stackN; si++) {
      const c = makeMesh(`pusher_coin_${idx}_${si}`, coinGeo, matCoin);
      c.position.set(
        cx + (rand() - 0.5) * 0.008 * S,
        L.pusherH * 0.5 + L.coinH * (0.5 + si * 0.96),
        cz + (rand() - 0.5) * 0.008 * S
      );
      c.rotation.y = rand() * Math.PI;
      pusherOffset.add(c);
    }
  }

  const pusherGem = makeMesh('pusher_hero_gem', gemPrizeGeo, matPrizeA, false);
  pusherGem.position.set(-L.pusherW * 0.16, L.pusherH * 0.5 + 0.034 * S, 0.01 * S);
  pusherGem.rotation.set(0.2, 0.6, 0.15);
  pusherOffset.add(pusherGem);

  // Coins & prize capsules packed along the lower deck cliff edge
  const lowerCoinClusters = [
    [-0.32, 0.24, 3], [-0.22, 0.30, 2], [-0.11, 0.26, 3], [0.0, 0.32, 2],
    [0.11, 0.27, 3], [0.22, 0.31, 2], [0.32, 0.25, 3],
    [-0.26, 0.36, 1], [-0.06, 0.37, 2], [0.16, 0.36, 2], [0.28, 0.35, 1]
  ];
  for (const [idx, [fx, fz, stackN]] of lowerCoinClusters.entries()) {
    const cx = fx * L.innerW * 1.12;
    const cz = fz * L.playD;
    for (let si = 0; si < stackN; si++) {
      const c = makeMesh(`deck_coin_${idx}_${si}`, coinGeo, matCoin);
      c.position.set(
        cx + (rand() - 0.5) * 0.008 * S,
        L.deckY + 0.064 * S + L.coinH * (0.5 + si * 0.96),
        cz + (rand() - 0.5) * 0.008 * S
      );
      c.rotation.y = rand() * Math.PI;
      animGroup.add(c);
    }
  }

  const deckPrizeGem = makeMesh('deck_cliff_gem', gemPrizeGeo, matPrizeB, false);
  deckPrizeGem.position.set(L.innerW * 0.14, L.deckY + 0.098 * S, L.playD * 0.30);
  deckPrizeGem.rotation.set(0.15, 0.9, -0.2);
  animGroup.add(deckPrizeGem);

  const deckCapsule = makeMesh('deck_prize_capsule', capsuleGeo, matPrizeA, false);
  deckCapsule.position.set(-L.innerW * 0.18, L.deckY + 0.092 * S, L.playD * 0.29);
  deckCapsule.rotation.set(0.1, 0.4, 1.48);
  animGroup.add(deckCapsule);

  // Won coins resting inside the lower payout bin
  for (let wi = 0; wi < 4; wi++) {
    const wc = makeMesh(`payout_won_coin_${wi + 1}`, coinGeo, matCoin);
    wc.position.set((-0.09 + wi * 0.06) * S, L.binY - L.binH * 0.5 + 0.036 * S, L.cabD * 0.5 + L.binD * 0.18);
    animGroup.add(wc);
  }
  coinGeo.dispose(); gemPrizeGeo.dispose(); capsuleGeo.dispose();

  // 5. Showcase Corner Pillars, Side/Front Glass Shields & Top Coin Chute
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.stageH + 0.028 * S, 0.056 * S, 0.014 * S, { segments: 2, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`showcase_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matBody);
      pillar.position.set(sx * (L.cabW * 0.5 - 0.028 * S), L.deckY + L.stageH * 0.5, sz * (L.cabD * 0.5 - 0.028 * S));
      animGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  const frontGlassGeo = makeRoundedBox(L.cabW - 0.092 * S, L.stageH - 0.028 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const frontGlass = markNamedPart(makeMesh('showcase_front_glass', frontGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.deckY + L.stageH * 0.5, L.cabD * 0.5 - 0.022 * S);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  const sideGlassGeo = makeRoundedBox(0.012 * S, L.stageH - 0.028 * S, L.cabD - 0.10 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  for (const sx of [-1, 1]) {
    const sg = makeMesh(`showcase_side_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sg.position.set(sx * (L.cabW * 0.5 - 0.022 * S), L.deckY + L.stageH * 0.5, 0);
    animGroup.add(sg);
  }
  sideGlassGeo.dispose();

  // Upper Coin-Drop Chute Rail inside Showcase
  const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.068 * S, 0.010 * S, { segments: 1, smoothness: 2.3 }));
  const chuteMesh = makeMesh('upper_coin_drop_chute', chuteGeo, matBrass);
  chuteMesh.position.set(0, L.canopyY - 0.056 * S, -L.cabD * 0.5 + L.wallT * 2.1);
  chuteMesh.rotation.x = 0.25;
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  // 6. Upper Marquee Canopy, Backlit Sign Box & Top-Down Cooling Vent Detail
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.048 * S, L.canopyH, L.cabD + 0.068 * S, 0.026 * S, { segments: 2, smoothness: L.smoothness }));
  const canopyMesh = markNamedPart(makeMesh('marquee_canopy_hood', canopyGeo, matBody));
  canopyMesh.position.set(0, L.canopyY + L.canopyH * 0.5, 0.022 * S);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const marqueeBoxGeo = makeRecessedPanel(L.cabW * 0.88, L.canopyH * 0.72, 0.040 * S, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const marqueeBox = markNamedPart(makeMesh('marquee_light_box', marqueeBoxGeo, matBrass));
  marqueeBox.position.set(0, L.canopyY + L.canopyH * 0.5, L.cabD * 0.5 + 0.042 * S);
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  mountSurfaceDecal('marquee_front_sign', marqueeBox, matMarqueeDecal, [L.cabW * 0.80, L.canopyH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top-Down Polish: Recessed Roof Trim & Cooling Fan Housing
  const roofPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.76, 0.028 * S, L.cabD * 0.68, 0.010 * S, { segments: 1, smoothness: 2.4 }));
  const roofPlinth = makeMesh('canopy_roof_plinth', roofPlinthGeo, matTrim);
  roofPlinth.position.set(0, L.roofY + 0.010 * S, 0);
  animGroup.add(roofPlinth);
  roofPlinthGeo.dispose();

  const fanRingGeo = new THREE.TorusGeometry(0.088 * S, 0.014 * S, 8, lodSeg(16, 10));
  const fanRing = makeMesh('roof_cooling_ring', fanRingGeo, matChrome);
  fanRing.rotation.x = Math.PI * 0.5;
  fanRing.position.set(-L.cabW * 0.18, L.roofY + 0.028 * S, -L.cabD * 0.14);
  animGroup.add(fanRing);
  fanRingGeo.dispose();

  // 7. Optional Jackpot Crown Topper & Side Chase-Light Rails (hasJackpotTower)
  if (hasJackpotTower) {
    const archW = L.cabW * 0.78;
    const archH = 0.25 * S;
    const archPts = [
      [-archW * 0.5, 0],
      [-archW * 0.44, archH * 0.78],
      [-archW * 0.18, archH],
      [archW * 0.18, archH],
      [archW * 0.44, archH * 0.78],
      [archW * 0.5, 0]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.068 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('jackpot_crown_arch', crownGeo, matBrass));
    crownMesh.position.set(0, L.roofY + 0.012 * S, 0.04 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crownInsetGeo = makeBeveledExtrude(
      archPts.map(([px, py]) => [px * 0.84, py * 0.82 + 0.016 * S]),
      0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 1 }
    );
    const crownInset = makeMesh('jackpot_crown_backplate', crownInsetGeo, matBody);
    crownInset.position.set(0, L.roofY + 0.014 * S, 0.062 * S);
    animGroup.add(crownInset);
    crownInsetGeo.dispose();

    // Spinning Jackpot Core Star Emblem (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.roofY + archH * 0.56, 0.095 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const starPts = [];
    for (let si = 0; si < 10; si++) {
      const ang = (si / 10) * Math.PI * 2 + Math.PI * 0.5;
      const rad = si % 2 === 0 ? 0.072 * S : 0.034 * S;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.026 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    const starMesh = makeMesh('jackpot_star_emblem', starGeo, matNeon, false);
    corePivot.add(starMesh);
    starGeo.dispose();

    // Chase-Light Bulbs along Crown Arch + Front Showcase Pillars
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, lodSeg(8, 6), lodSeg(6, 5));
    for (let bi = 0; bi < 7; bi++) {
      const u = bi / 6;
      const ang = Math.PI * (0.14 + u * 0.72);
      const bx = -Math.cos(ang) * (archW * 0.43);
      const by = L.roofY + 0.040 * S + Math.sin(ang) * (archH * 0.86);
      const bulb = makeMesh(`crown_chase_bulb_${bi + 1}`, bulbGeo, bi % 2 === 0 ? matBulb : matNeon, false);
      bulb.position.set(bx, by, 0.088 * S);
      animGroup.add(bulb);
    }
    for (const sx of [-1, 1]) {
      for (let pi = 0; pi < 5; pi++) {
        const pb = makeMesh(`pillar_chase_bulb_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, bulbGeo, pi % 2 === 0 ? matNeon : matBulb, false);
        pb.position.set(
          sx * (L.cabW * 0.5 - 0.028 * S),
          L.deckY + L.stageH * (0.14 + pi * 0.18),
          L.cabD * 0.5 + 0.004 * S
        );
        animGroup.add(pb);
      }
    }
    bulbGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', pusherOffset, [0, L.pusherH * 0.5 + 0.008 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + 0.068 * S, L.playD * 0.32], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + (hasJackpotTower ? 0.27 * S : 0.028 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_coin_pusher_cabinet',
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