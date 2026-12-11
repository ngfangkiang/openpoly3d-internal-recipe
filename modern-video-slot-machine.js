// Asset: modern_video_slot_machine | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Modern curved-screen video slot machine with backlit button deck, hinged service belly door, optional jackpot topper, and optional side pull-lever.

export const meta = {
  id: 'modern_video_slot_machine',
  name: 'Modern Video Slot Machine',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_arcade', 'hinged_service_door', 'customizable_colorway'],
  sceneTags: ['arcade', 'casino', 'slot_machine', 'minigame', 'neon', 'prop', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for trophy props, beacons, or status VFX',
    cup_slot: 'Recessed left-wing cup holder on the ergonomic button deck',
    slot_1: 'Lower chrome payout tray for coin stacks, tickets, or token pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vegas_crimson',
      options: ['vegas_crimson', 'cyber_cobalt', 'emerald_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.66,
      max: 0.92,
      step: 0.02
    },
    hasTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLever: {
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
      label: 'Vegas VIP Curved Slot',
      values: { colorway: 'vegas_crimson', accentColor: '', cabinetWidth: 0.76, hasTopper: true, hasSideLever: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Video Slot',
      values: { colorway: 'cyber_cobalt', accentColor: '', cabinetWidth: 0.66, hasTopper: false, hasSideLever: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand High-Roller Tower',
      values: { colorway: 'emerald_vip', accentColor: '#FFCA3A', cabinetWidth: 0.92, hasTopper: true, hasSideLever: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Casino Floor Mode',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', cabinetWidth: 0.80, hasTopper: true, hasSideLever: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Button-Deck Tall Tower',
      values: { colorway: 'vegas_crimson', accentColor: '#FF3B6B', cabinetWidth: 0.84, hasTopper: true, hasSideLever: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'casino_bar_stool',
    'arcade_prize_claw_machine',
    'neon_jackpot_signboard',
    'golden_token_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vegas_crimson', 'cyber_cobalt', 'emerald_vip'], 'vegas_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.66, 0.92, 0.76);
  const hasTopper = options.hasTopper !== undefined ? Boolean(options.hasTopper) : true;
  const hasSideLever = options.hasSideLever !== undefined ? Boolean(options.hasSideLever) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopper, hasSideLever, nightMode, scale: scaleVal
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
    vegas_crimson: {
      body: '#262A34',
      shell: '#A92438',
      trim: '#C6CED8',
      gold: '#DFA946',
      leather: '#3B232B',
      led: '#FF3B6B',
      spin: '#34D399'
    },
    cyber_cobalt: {
      body: '#1E2430',
      shell: '#2554B8',
      trim: '#B8C4D4',
      gold: '#5FD1F6',
      leather: '#202A3C',
      led: '#00E5FF',
      spin: '#FF9E2C'
    },
    emerald_vip: {
      body: '#1F2926',
      shell: '#1E6F4E',
      trim: '#CFD6DE',
      gold: '#E5B44B',
      leather: '#2A332D',
      led: '#FFCA3A',
      spin: '#38E57D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vegas_crimson;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.4);
  const footH = 0.026 * S;
  const kickH = 0.068 * S;
  const baseW = cabinetWidth * S;
  const baseH = 0.62 * S;
  const baseD = 0.56 * S;
  const baseBotY = footH + kickH;
  const baseTopY = baseBotY + baseH;

  const deckH = 0.14 * S;
  const deckD = 0.30 * S;
  const deckFrontZ = baseD * 0.5 + 0.21 * S;
  const deckTopY = baseTopY + deckH;

  const cabW = baseW * 0.98;
  const cabH = 0.96 * S;
  const cabD = 0.44 * S;
  const cabZ = -0.055 * S;
  const cabFrontZ = cabZ + cabD * 0.5;
  const cabRearZ = cabZ - cabD * 0.5;
  const cabTopY = deckTopY + cabH;

  const topperH = 0.34 * S;
  const topperW = cabW * 0.86;
  const topperD = 0.11 * S;
  const topperBotY = cabTopY + 0.06 * S;
  const topperTopY = topperBotY + topperH;
  const rBeacon = 0.044 * S;
  const rLeverKnob = 0.042 * S;
  const rSpinBtn = 0.036 * S;
  const rSpeaker = 0.034 * S;
  const rCup = 0.042 * S;

  const L = strictLayout({
    S, smoothVal, footH, kickH,
    baseW, baseH, baseD, baseBotY, baseTopY,
    deckH, deckD, deckFrontZ, deckTopY,
    cabW, cabH, cabD, cabZ, cabFrontZ, cabRearZ, cabTopY,
    topperH, topperW, topperD, topperBotY, topperTopY,
    rBeacon, rLeverKnob, rSpinBtn, rSpeaker, rCup
  });

  const matBody = makeMat('mat_slot_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.08, microKind: 'panel_lines'
  });
  const matShell = makeMat('mat_slot_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines'
  });
  const matDarkTrim = makeMat('mat_slot_dark', 'secondary_trim', {
    color: '#191D24', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_slot_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matChrome = makeMat('mat_slot_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_slot_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_slot_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_slot_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSpinBtn = makeMat('mat_slot_spin_btn', 'emissive_core', {
    color: pal.spin, roughness: 0.18, metalness: 0.08,
    emissive: pal.spin, emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: pal.spin, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.spin, nightEmissiveIntensity: 1.15
  });
  const matKeyCap = makeMat('mat_slot_keycap', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.22, metalness: 0.05,
    emissive: '#FFE4A8', emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.85
  });

  const matScreenDecal = makeCanvasDecal('mat_slot_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#140B2E');
    grad.addColorStop(0.5, '#1D1445');
    grad.addColorStop(1, '#0E0A22');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Progressive Jackpot Ticker Header
    ctx2d.fillStyle = '#2B1142';
    ctx2d.fillRect(16, 16, w - 32, 74);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, 74);

    const tiers = [
      { label: 'MINI', val: '$888', col: '#38BDF8', x: 96 },
      { label: 'GRAND', val: '$88,888', col: '#FFCA3A', x: w * 0.5 },
      { label: 'MAJOR', val: '$12,450', col: '#FF4D8D', x: w - 96 }
    ];
    ctx2d.textAlign = 'center';
    for (const t of tiers) {
      ctx2d.fillStyle = t.col;
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(t.label, t.x, 42, 130);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText(t.val, t.x, 74, 150);
    }

    // 5x3 Video Reel Frame
    const rx = 20;
    const ry = 108;
    const rw = w - 40;
    const rh = 312;
    ctx2d.fillStyle = '#0A0D1C';
    ctx2d.fillRect(rx, ry, rw, rh);
    ctx2d.strokeStyle = '#DFA946';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(rx, ry, rw, rh);

    const cols = 5;
    const rows = 3;
    const cw = rw / cols;
    const ch = rh / rows;
    const symbols = [
      ['777', '#FF3B6B'], ['★', '#FFCA3A'], ['◆', '#00E5FF'], ['777', '#FF3B6B'], ['♦', '#34D399'],
      ['777', '#FFCA3A'], ['777', '#FFCA3A'], ['WILD', '#00E5FF'], ['777', '#FFCA3A'], ['777', '#FFCA3A'],
      ['♦', '#A855F7'], ['★', '#FF9E2C'], ['777', '#FF3B6B'], ['◆', '#00E5FF'], ['★', '#FFCA3A']
    ];

    for (let c = 0; c < cols; c++) {
      const colGrad = ctx2d.createLinearGradient(0, ry, 0, ry + rh);
      colGrad.addColorStop(0, '#161C36');
      colGrad.addColorStop(0.5, '#242E54');
      colGrad.addColorStop(1, '#161C36');
      ctx2d.fillStyle = colGrad;
      ctx2d.fillRect(rx + c * cw + 3, ry + 4, cw - 6, rh - 8);

      for (let r = 0; r < rows; r++) {
        const [sym, col] = symbols[r * cols + c];
        const cx = rx + c * cw + cw * 0.5;
        const cy = ry + r * ch + ch * 0.5;
        ctx2d.fillStyle = r === 1 ? 'rgba(255, 202, 58, 0.16)' : 'rgba(255, 255, 255, 0.04)';
        ctx2d.fillRect(rx + c * cw + 6, ry + r * ch + 6, cw - 12, ch - 12);

        ctx2d.fillStyle = col;
        ctx2d.font = sym.length > 2 ? 'bold 30px sans-serif' : 'bold 42px sans-serif';
        ctx2d.fillText(sym, cx, cy + 12, cw - 14);
      }
    }

    // Center Winning Payline Glow
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(rx + 6, ry + rh * 0.5);
    ctx2d.lineTo(rx + rw - 6, ry + rh * 0.5);
    ctx2d.stroke();

    // Bottom HUD Bar
    ctx2d.fillStyle = '#111626';
    ctx2d.fillRect(16, 434, w - 32, 62);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(16, 434, w - 32, 62);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CREDITS', 96, 456, 130);
    ctx2d.fillText('BET', w * 0.5, 456, 100);
    ctx2d.fillText('WIN', w - 96, 456, 130);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('2,500', 96, 484, 130);
    ctx2d.fillText('50', w * 0.5, 484, 100);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillText('777', w - 96, 484, 130);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.14, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.42,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matTopperDecal = makeCanvasDecal('mat_slot_topper_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#360F30');
    grad.addColorStop(0.5, '#6B1538');
    grad.addColorStop(1, '#2B0D2C');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('MEGA JACKPOT', w * 0.5, h * 0.48, w - 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('★  7 7 7  ★', w * 0.5, h * 0.80, w - 80);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 0.90 : 0.35,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.90
  });

  const matBellyDecal = makeCanvasDecal('mat_slot_belly_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1B1F2E');
    grad.addColorStop(1, '#10131D');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFA946';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('VIP BONUS', w * 0.5, h * 0.48, w - 40);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSERT BILL OR TICKET', w * 0.5, h * 0.78, w - 44);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.22, metalness: 0.06,
    emissive: '#FFE8C0', emissiveIntensity: nightMode ? 0.75 : 0.22,
    dayEmissive: '#FFE8C0', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFE8C0', nightEmissiveIntensity: 0.75
  });

  const matRearPlateDecal = makeCanvasDecal('mat_slot_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA5B4';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MODEL VSM-777', w * 0.5, 44, w - 28);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('120-240V AC · 50/60HZ', w * 0.5, 78, w - 28);
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillText('CERTIFIED GAMING CABINET', w * 0.5, 108, w - 28);
  }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.40 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vegas_crimson;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_slot_body) matByName.mat_slot_body.color.set(p.body);
    if (matByName.mat_slot_shell) matByName.mat_slot_shell.color.set(p.shell);
    if (matByName.mat_slot_chrome) matByName.mat_slot_chrome.color.set(p.trim);
    if (matByName.mat_slot_gold) matByName.mat_slot_gold.color.set(p.gold);
    if (matByName.mat_slot_leather) matByName.mat_slot_leather.color.set(p.leather);
    if (matByName.mat_slot_led) {
      matByName.mat_slot_led.color.set(lHex);
      setDayEmissive(matByName.mat_slot_led, lHex, 0.28);
      setNightEmissive(matByName.mat_slot_led, lHex, 1.45);
    }
    if (matByName.mat_slot_spin_btn) {
      matByName.mat_slot_spin_btn.color.set(p.spin);
      setDayEmissive(matByName.mat_slot_spin_btn, p.spin, 0.30);
      setNightEmissive(matByName.mat_slot_spin_btn, p.spin, 1.15);
    }
    if (matByName.mat_slot_keycap) {
      setDayEmissive(matByName.mat_slot_keycap, '#FFE4A8', 0.18);
      setNightEmissive(matByName.mat_slot_keycap, '#FFE4A8', 0.85);
    }
    if (matByName.mat_slot_screen_decal) {
      setDayEmissive(matByName.mat_slot_screen_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_slot_screen_decal, '#FFFFFF', 0.95);
    }
    if (matByName.mat_slot_topper_decal) {
      setDayEmissive(matByName.mat_slot_topper_decal, '#FFE8B8', 0.35);
      setNightEmissive(matByName.mat_slot_topper_decal, '#FFE8B8', 0.90);
    }
    if (matByName.mat_slot_belly_decal) {
      setDayEmissive(matByName.mat_slot_belly_decal, '#FFE8C0', 0.22);
      setNightEmissive(matByName.mat_slot_belly_decal, '#FFE8C0', 0.75);
    }
  });

  // 1. Leveling Feet & Brushed Chrome Kickplate Plinth
  const footGeo = makeLatheProfile(
    [[0, 0], [0.044 * S, 0], [0.040 * S, L.footH * 0.7], [0.032 * S, L.footH], [0, L.footH]],
    12
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`slot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.08 * S), 0, sz * (L.baseD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.96, L.kickH + 0.008 * S, L.baseD * 0.96, 0.014 * S, 2, L.smoothVal));
  const kickMesh = markNamedPart(makeMesh('slot_kickplate', kickGeo, matChrome));
  kickMesh.position.set(0, L.footH + L.kickH * 0.5, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  // 2. Lower Pedestal Cabinet & Recessed Service/Payout Bay
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, L.smoothVal);
  const baseMesh = markNamedPart(makeMesh('slot_pedestal_base', baseGeo, matBody));
  baseMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Side accent plates on pedestal
  const pedSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH * 0.80, L.baseD * 0.78, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const plate = makeMesh(`slot_pedestal_side_${sx > 0 ? 'l' : 'r'}`, pedSideGeo, matShell);
    plate.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(plate);
  }
  pedSideGeo.dispose();

  // Lower coin payout tray (proud chrome lip at bottom front of pedestal)
  const trayW = L.baseW * 0.72;
  const trayH = 0.095 * S;
  const trayD = 0.12 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, 0.062 * S, 0.010 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('slot_payout_tray', trayGeo, matChrome));
  trayMesh.position.set(0, L.baseBotY + 0.068 * S, L.baseD * 0.5 + trayD * 0.5 - 0.026 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Recessed service bay behind hinged belly door (strictly proud of pedestal front face)
  const bayW = L.baseW * 0.78;
  const bayH = L.baseH * 0.58;
  const bayD = 0.044 * S;
  const bayRecessGeo = makeRecessedPanel(bayW, bayH, bayD, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
  const bayRecess = markNamedPart(makeMesh('slot_service_bay', bayRecessGeo, matDarkTrim));
  bayRecess.position.set(0, L.baseBotY + L.baseH * 0.58, L.baseD * 0.5 + bayD * 0.5 - 0.008 * S);
  animGroup.add(bayRecess);
  bayRecessGeo.dispose();

  // Hinged Front Service Belly Door (mandatory hinge_mechanism pivot, Zeroed Rest Pose)
  const doorW = bayW - 0.024 * S;
  const doorH = bayH - 0.024 * S;
  const doorThick = 0.022 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = L.baseBotY + L.baseH * 0.58;
  const doorHingeZ = L.baseD * 0.5 + bayD - 0.006 * S;
  const doorServicePivot = markNamedPart(mountPivotAtLocal('door_service_pivot', animGroup, [doorHingeX, doorHingeY, doorHingeZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: 0
  }));

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, 2.6));
  const doorPanel = markNamedPart(makeMesh('slot_belly_door', doorPanelGeo, matShell));
  doorPanel.position.set(doorW * 0.5, 0, doorThick * 0.5);
  doorServicePivot.add(doorPanel);
  doorPanelGeo.dispose();

  mountSurfaceDecal('slot_belly_graphic', doorPanel, matBellyDecal, [doorW * 0.86, doorH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorServicePivot
  });

  const lockCylGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const lockCyl = makeMesh('slot_belly_lock', lockCylGeo, matGold);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(doorW - 0.036 * S, 0, doorThick + 0.002 * S);
  doorServicePivot.add(lockCyl);
  lockCylGeo.dispose();

  // 3. Ergonomic Cantilevered Button Deck & Padded Leather Wrist Rest
  const deckProfile = [
    [-L.baseD * 0.46, 0],
    [L.deckFrontZ, 0.028 * S],
    [L.deckFrontZ, L.deckH * 0.62],
    [L.cabFrontZ + 0.04 * S, L.deckH],
    [-L.baseD * 0.46, L.deckH]
  ];
  const deckGeo = makeBeveledExtrude(deckProfile, L.baseW * 1.04, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  });
  const deckMesh = markNamedPart(makeMesh('slot_button_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.baseTopY - 0.012 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Padded leatherette front wrist bolster
  const bolsterGeo = makeRoundedBox(L.baseW * 1.06, 0.046 * S, 0.056 * S, 0.020 * S, 2, 2.2);
  const bolsterMesh = markNamedPart(makeMesh('slot_wrist_bolster', bolsterGeo, matLeather));
  bolsterMesh.position.set(0, L.baseTopY + L.deckH * 0.54, L.deckFrontZ + 0.012 * S);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  // Chrome trim wrap under deck front
  const deckTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.05, 0.020 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const deckTrim = makeMesh('slot_deck_front_trim', deckTrimGeo, matChrome);
  deckTrim.position.set(0, L.baseTopY + L.deckH * 0.20, L.deckFrontZ + 0.004 * S);
  animGroup.add(deckTrim);
  deckTrimGeo.dispose();

  // Button deck sloped top coordinates (matches upper slope from cabFrontZ+0.04 to deckFrontZ)
  const deckTiltX = 0.22;
  const deckSurfY = L.baseTopY + L.deckH * 0.78;
  const deckMidZ = L.cabFrontZ + (L.deckFrontZ - L.cabFrontZ) * 0.52;

  // 5 Tactile Bet / Line Keys in a row
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  for (let i = 0; i < 5; i++) {
    const kx = (-0.16 + i * 0.072) * S;
    const key = makeMesh(`slot_bet_key_${i + 1}`, keyGeo, matKeyCap);
    key.position.set(kx, deckSurfY + 0.006 * S, deckMidZ + 0.012 * S);
    key.rotation.x = deckTiltX;
    animGroup.add(key);
  }
  keyGeo.dispose();

  // Hero Illuminated SPIN Button (player's right side = -X)
  const spinCollarGeo = makeLatheProfile(
    [[0, 0], [L.rSpinBtn * 1.24, 0], [L.rSpinBtn * 1.18, 0.016 * S], [L.rSpinBtn * 0.92, 0.016 * S], [0, 0.016 * S]],
    16
  );
  const spinCollar = makeMesh('slot_spin_collar', spinCollarGeo, matChrome);
  spinCollar.position.set(-L.baseW * 0.34, deckSurfY + 0.004 * S, deckMidZ + 0.014 * S);
  spinCollar.rotation.x = deckTiltX;
  animGroup.add(spinCollar);
  spinCollarGeo.dispose();

  const spinCapGeo = makeLatheProfile(
    [[0, 0], [L.rSpinBtn, 0], [L.rSpinBtn * 0.96, 0.018 * S], [L.rSpinBtn * 0.65, 0.024 * S], [0, 0.026 * S]],
    16
  );
  const spinBtn = markNamedPart(makeMesh('slot_spin_button', spinCapGeo, matSpinBtn));
  spinBtn.position.set(-L.baseW * 0.34, deckSurfY + 0.014 * S, deckMidZ + 0.016 * S);
  spinBtn.rotation.x = deckTiltX;
  animGroup.add(spinBtn);
  spinCapGeo.dispose();

  // Recessed Cup Holder (player's left side = +X)
  const cupRingGeo = makeLatheProfile(
    [[0, 0], [L.rCup * 1.18, 0], [L.rCup * 1.18, 0.014 * S], [L.rCup * 0.88, 0.014 * S], [L.rCup * 0.88, 0.004 * S], [0, 0.004 * S]],
    16
  );
  const cupRing = markNamedPart(makeMesh('slot_cup_holder', cupRingGeo, matChrome));
  cupRing.position.set(L.baseW * 0.35, deckSurfY + 0.002 * S, deckMidZ + 0.008 * S);
  cupRing.rotation.x = deckTiltX;
  animGroup.add(cupRing);
  cupRingGeo.dispose();

  // Bill Validator & TITO Ticket Printer Mouth (upper-right of deck)
  const validatorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const validator = markNamedPart(makeMesh('slot_bill_validator', validatorGeo, matChrome));
  validator.position.set(-L.baseW * 0.28, deckSurfY + 0.028 * S, L.cabFrontZ + 0.068 * S);
  validator.rotation.x = deckTiltX;
  animGroup.add(validator);
  validatorGeo.dispose();

  const valSlotGeo = makeRoundedBox(0.076 * S, 0.010 * S, 0.016 * S, 0.002 * S, 1, 2.8);
  const valSlot = makeMesh('slot_bill_entry_led', valSlotGeo, matSpinBtn);
  valSlot.position.set(-L.baseW * 0.28, deckSurfY + 0.032 * S, L.cabFrontZ + 0.102 * S);
  valSlot.rotation.x = deckTiltX;
  animGroup.add(valSlot);
  valSlotGeo.dispose();

  // 4. Upper Main Video Display Cabinet
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, 2, L.smoothVal);
  const cabMesh = markNamedPart(makeMesh('slot_upper_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.deckTopY + L.cabH * 0.5 - 0.012 * S, L.cabZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Colored sculpted side armor cheek shrouds on upper cabinet
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.cabH * 0.90, L.cabD * 0.84, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`slot_cab_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matShell);
    cheek.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.deckTopY + L.cabH * 0.5 - 0.012 * S, L.cabZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Audio Soundbar Grille + Twin Speakers below main display
  const soundbarW = L.cabW * 0.84;
  const soundbarH = 0.095 * S;
  const soundbarD = 0.036 * S;
  const soundbarGeo = makeRecessedPanel(soundbarW, soundbarH, soundbarD, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const soundbar = markNamedPart(makeMesh('slot_soundbar', soundbarGeo, matDarkTrim));
  soundbar.position.set(0, L.deckTopY + 0.058 * S, L.cabFrontZ + soundbarD * 0.5 - 0.008 * S);
  animGroup.add(soundbar);
  soundbarGeo.dispose();

  const speakerGeo = makeLatheProfile(
    [[0, 0], [L.rSpeaker, 0], [L.rSpeaker, 0.014 * S], [L.rSpeaker * 0.72, 0.014 * S], [0, 0.008 * S]],
    14
  );
  for (const sx of [-1, 1]) {
    const spk = makeMesh(`slot_speaker_${sx > 0 ? 'l' : 'r'}`, speakerGeo, matChrome);
    spk.rotation.x = Math.PI * 0.5;
    spk.position.set(sx * (soundbarW * 0.34), L.deckTopY + 0.058 * S, L.cabFrontZ + 0.010 * S);
    animGroup.add(spk);
  }
  speakerGeo.dispose();

  // Recessed Main 4K Video Display Bezel + Decal + Clear Glass
  const bezelW = L.cabW * 0.88;
  const bezelH = L.cabH * 0.78;
  const bezelD = 0.052 * S;
  const bezelY = L.deckTopY + L.cabH * 0.56 - 0.010 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.036 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('slot_display_bezel', bezelGeo, matDarkTrim));
  bezelMesh.position.set(0, bezelY, L.cabFrontZ + bezelD * 0.5 - 0.008 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenPlateW = bezelW - 0.076 * S;
  const screenPlateH = bezelH - 0.076 * S;
  const screenBackGeo = makeRoundedBox(screenPlateW, screenPlateH, 0.010 * S, 0.003 * S, 1, 2.8);
  const screenBack = markNamedPart(makeMesh('slot_display_panel', screenBackGeo, matDarkTrim, false));
  screenBack.position.set(0, bezelY, L.cabFrontZ + 0.016 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('slot_display_screen', screenBack, matScreenDecal, [screenPlateW * 0.98, screenPlateH * 0.98], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenPlateW + 0.012 * S, screenPlateH + 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const glassMesh = markNamedPart(makeMesh('slot_display_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, bezelY, L.cabFrontZ + 0.036 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Dual Vertical Chrome Frame Pillars + Localized Neon LED Chase Strips
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.cabH * 0.94, 0.048 * S, 0.010 * S, 2, 2.5));
  const ledStripGeo = makeRoundedBox(0.014 * S, L.cabH * 0.86, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`slot_led_pillar_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome);
    rail.position.set(sx * (L.cabW * 0.5 - 0.010 * S), L.deckTopY + L.cabH * 0.5 - 0.012 * S, L.cabFrontZ + 0.016 * S);
    animGroup.add(rail);

    const ledStrip = makeMesh(`slot_led_strip_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matLed, false);
    ledStrip.position.set(sx * (L.cabW * 0.5 - 0.008 * S), L.deckTopY + L.cabH * 0.5 - 0.012 * S, L.cabFrontZ + 0.042 * S);
    animGroup.add(ledStrip);
  }
  railGeo.dispose();
  ledStripGeo.dispose();

  // Top Cabinet Roof Crown Bar & Heat-Sink Vent (visible in top_down and compact_min)
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.92, 0.032 * S, L.cabD * 0.86, 0.010 * S, 2, 2.6));
  const roofCap = markNamedPart(makeMesh('slot_roof_crown', roofCapGeo, matChrome));
  roofCap.position.set(0, L.cabTopY + 0.004 * S, L.cabZ);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const roofVentGeo = makeRecessedPanel(L.cabW * 0.54, 0.022 * S, L.cabD * 0.44, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const roofVent = makeMesh('slot_roof_vent', roofVentGeo, matDarkTrim);
  roofVent.position.set(0, L.cabTopY + 0.022 * S, L.cabZ - 0.02 * S);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  // 5. Rear 3/4 Service & Ventilation Details (never leave back blank)
  const rearBayGeo = makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.42, 0.032 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('slot_rear_vent_bay', rearBayGeo, matDarkTrim));
  rearBay.position.set(0, L.deckTopY + L.cabH * 0.62, L.cabRearZ - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.62, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`slot_rear_louver_${i + 1}`, louverGeo, matChrome);
    lv.position.set(0, L.deckTopY + L.cabH * 0.48 + i * 0.068 * S, L.cabRearZ - 0.014 * S);
    lv.rotation.x = 0.35;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const rearPlateGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  const rearPlate = makeMesh('slot_rear_spec_plate', rearPlateGeo, matChrome);
  rearPlate.position.set(0, L.baseBotY + L.baseH * 0.62, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('slot_rear_spec_decal', rearPlate, matRearPlateDecal, [0.22 * S, 0.105 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const handleBarGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.026 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const hBar = makeMesh(`slot_rear_handle_${sx > 0 ? 'l' : 'r'}`, handleBarGeo, matChrome);
    hBar.position.set(sx * (L.cabW * 0.28), L.deckTopY + L.cabH * 0.22, L.cabRearZ - 0.016 * S);
    animGroup.add(hBar);
  }
  handleBarGeo.dispose();

  // 6. Optional Tall Curved Jackpot Topper & Casino Candle Beacon
  let topStackY = L.cabTopY + 0.032 * S;
  if (hasTopper) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `slot_topper_pylon_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.topperW * 0.34, L.cabTopY - 0.018 * S, L.cabZ + 0.02 * S],
        [sx * L.topperW * 0.34, L.topperBotY + 0.030 * S, L.cabZ + 0.02 * S],
        0.026 * S,
        matChrome,
        { parent: animGroup, embed: 0.014 * S, radialSeg: 12 }
      );
    }

    const hw = L.topperW * 0.5;
    const th = L.topperH;
    const topperPts = [
      [-hw, 0],
      [hw, 0],
      [hw * 0.96, th * 0.72],
      [hw * 0.68, th * 0.94],
      [0, th],
      [-hw * 0.68, th * 0.94],
      [-hw * 0.96, th * 0.72]
    ];
    const topperShellGeo = makeBeveledExtrude(topperPts, L.topperD, 0.014 * S, {
      axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    });
    const topperShell = markNamedPart(makeMesh('slot_jackpot_topper', topperShellGeo, matShell));
    topperShell.position.set(0, L.topperBotY, L.cabZ + 0.02 * S);
    animGroup.add(topperShell);
    topperShellGeo.dispose();

    const topperFaceGeo = makeRoundedBox(L.topperW * 0.84, L.topperH * 0.68, 0.014 * S, 0.006 * S, 1, 2.8);
    const topperFace = markNamedPart(makeMesh('slot_topper_face', topperFaceGeo, matGold));
    topperFace.position.set(0, L.topperBotY + L.topperH * 0.44, L.cabZ + 0.02 * S + L.topperD * 0.5 + 0.008 * S);
    animGroup.add(topperFace);
    topperFaceGeo.dispose();

    mountSurfaceDecal('slot_topper_marquee', topperFace, matTopperDecal, [L.topperW * 0.80, L.topperH * 0.62], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Dual-Tier Casino Candle Beacon on Topper Crown
    const beaconBaseY = L.topperTopY - 0.012 * S;
    const beaconCollarGeo = makeLatheProfile(
      [[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.028 * S], [0, 0.028 * S]],
      16
    );
    const beaconCollar = makeMesh('slot_beacon_collar', beaconCollarGeo, matChrome);
    beaconCollar.position.set(0, beaconBaseY, L.cabZ + 0.02 * S);
    animGroup.add(beaconCollar);
    beaconCollarGeo.dispose();

    const beaconDomeGeo = makeLatheProfile(
      [[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.064 * S], [L.rBeacon * 0.82, 0.088 * S], [0, 0.094 * S]],
      16
    );
    const beaconDome = markNamedPart(makeMesh('slot_candle_beacon', beaconDomeGeo, matLed, false));
    beaconDome.position.set(0, beaconBaseY + 0.024 * S, L.cabZ + 0.02 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const beaconRingGeo = makeLatheProfile(
      [[0, 0], [L.rBeacon * 1.08, 0], [L.rBeacon * 1.08, 0.014 * S], [0, 0.014 * S]],
      16
    );
    const beaconRing = makeMesh('slot_beacon_midring', beaconRingGeo, matGold);
    beaconRing.position.set(0, beaconBaseY + 0.060 * S, L.cabZ + 0.02 * S);
    animGroup.add(beaconRing);
    beaconRingGeo.dispose();

    topStackY = beaconBaseY + 0.118 * S;
  }

  // 7. Optional Right-Side Mechanical Chrome Pull-Lever (-X = player's right hand)
  if (hasSideLever) {
    const leverX = -L.cabW * 0.5 - 0.012 * S;
    const leverY = L.deckTopY + L.cabH * 0.22;
    const leverZ = L.cabZ + 0.04 * S;

    const drumGeo = makeLatheProfile(
      [[0, 0], [0.068 * S, 0], [0.068 * S, 0.042 * S], [0.048 * S, 0.068 * S], [0, 0.068 * S]],
      16
    );
    const drumMesh = markNamedPart(makeMesh('slot_lever_drum', drumGeo, matChrome));
    drumMesh.rotation.z = Math.PI * 0.5;
    drumMesh.position.set(leverX + 0.012 * S, leverY, leverZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.036 * S, leverY, leverZ], {
      role: 'lever_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 72] },
      defaultOpenRatio: 0
    }));

    const armPts = [
      [0.010 * S, 0, 0],
      [-0.062 * S, 0.012 * S, 0],
      [-0.088 * S, 0.085 * S, 0.010 * S],
      [-0.092 * S, 0.340 * S, 0.018 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S], 16, 10, {
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh('slot_lever_arm', armGeo, matChrome));
    leverPivot.add(armMesh);
    armGeo.dispose();

    const knobCollarGeo = makeLatheProfile(
      [[0, 0], [0.020 * S, 0], [0.024 * S, 0.018 * S], [0, 0.018 * S]],
      12
    );
    const knobCollar = makeMesh('slot_lever_collar', knobCollarGeo, matGold);
    knobCollar.position.set(-0.092 * S, 0.332 * S, 0.018 * S);
    leverPivot.add(knobCollar);
    knobCollarGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(L.rLeverKnob, 16, 12);
    const knobMesh = markNamedPart(makeMesh('slot_lever_knob', knobGeo, matLed));
    knobMesh.position.set(-0.092 * S, 0.376 * S, 0.018 * S);
    leverPivot.add(knobMesh);
    knobGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topStackY, L.cabZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('cup_slot', animGroup, [L.baseW * 0.35, deckSurfY + 0.014 * S, deckMidZ + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.baseBotY + 0.095 * S, L.baseD * 0.5 + 0.034 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, cabMesh], {
    name: 'col_slot_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(deckMesh, {
    name: 'col_slot_deck',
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