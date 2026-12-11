// Asset: crypto_atm_kiosk | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Standalone interactive Crypto ATM Kiosk with recessed display bay, hinged vault door,
// and prismatic cash dispenser tray.
export const meta = {
  id: 'crypto_atm_kiosk',
  name: 'Crypto ATM Kiosk',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'interactive_terminal', 'openable_vault', 'customizable_colorway'],
  sceneTags: ['crypto', 'atm', 'kiosk', 'retail', 'fintech', 'terminal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Console shelf surface for placing phones, wallets, or small props',
    interior_socket: 'Inside sliding cash dispenser tray for dispensed bills or pickups',
    top_stack: 'Top crown of kiosk or beacon for status icons or security domes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_obsidian',
      options: ['cyber_obsidian', 'alpine_white', 'vault_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.78,
      min: 1.55,
      max: 2.05,
      step: 0.05
    },
    hasTopperSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Obsidian Kiosk',
      values: { colorway: 'cyber_obsidian', accentColor: '', kioskHeight: 1.78, hasTopperSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Terminal',
      values: { colorway: 'alpine_white', accentColor: '', kioskHeight: 1.55, hasTopperSign: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Gold Vault Open',
      values: { colorway: 'vault_gold', accentColor: '', kioskHeight: 2.05, hasTopperSign: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Neon Night Service',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', kioskHeight: 1.82, hasTopperSign: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Lobby ATM',
      values: { colorway: 'alpine_white', accentColor: '#FF9E2C', kioskHeight: 1.70, hasTopperSign: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retail_pos_counter',
    'digital_price_totem',
    'security_bollard_post',
    'cash_drop_safe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_obsidian', 'alpine_white', 'vault_gold'], 'cyber_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.55, 2.05, 1.78);
  const hasTopperSign = options.hasTopperSign !== undefined ? Boolean(options.hasTopperSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasTopperSign, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cyber_obsidian: { body: '#272D38', base: '#1A1E26', metal: '#B8C4D0', dark: '#1F242D', accent: '#00E5FF', cash: '#4E9A5E', band: '#E6B84C' },
    alpine_white:   { body: '#E8EDF2', base: '#343B46', metal: '#A8B6C4', dark: '#2C333E', accent: '#2F6FD6', cash: '#56A846', band: '#FF9E2C' },
    vault_gold:     { body: '#2C313A', base: '#1E222A', metal: '#D4A24C', dark: '#20252E', accent: '#FF9E2C', cash: '#529C62', band: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = kioskHeight * S;
  const bodyW = 0.68 * S;
  const bodyD = 0.56 * S;
  const plinthH = 0.095 * S;
  const footH = 0.025 * S;
  const lowerH = Math.max(0.68 * S, totalH * 0.43);
  const deskY = footH + plinthH + lowerH;
  const consoleThick = 0.068 * S;
  const consoleOverhang = 0.145 * S;
  const upperD = bodyD - 0.06 * S;
  const topperH = hasTopperSign ? 0.24 * S : 0;
  const topperGap = hasTopperSign ? 0.065 * S : 0;
  const upperH = Math.max(0.56 * S, totalH - deskY - consoleThick - topperH - topperGap);
  const bodyTopY = deskY + consoleThick + upperH;
  const totalTopY = bodyTopY + topperGap + topperH;
  const vaultW = bodyW - 0.10 * S;
  const vaultH = lowerH - 0.14 * S;
  const drawerW = 0.24 * S;
  const drawerH = 0.062 * S;
  const drawerD = 0.22 * S;
  const drawerStroke = 0.13 * S;
  const sm = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, totalH, bodyW, bodyD, plinthH, footH, lowerH, deskY,
    consoleThick, consoleOverhang, upperD, upperH, topperH, topperGap,
    bodyTopY, totalTopY, vaultW, vaultH, drawerW, drawerH, drawerD, drawerStroke, sm
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
  });
  const matBase = makeMat('mat_kiosk_base', 'secondary_trim', {
    color: pal.base, roughness: 0.84, metalness: 0.06, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_kiosk_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.68, metalness: 0.14
  });
  const matCash = makeMat('mat_kiosk_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
  });
  const matBand = makeMat('mat_kiosk_band', 'secondary_trim', {
    color: pal.band, roughness: 0.55, metalness: 0.08
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matAccent = makeMat('mat_kiosk_accent', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#152236';
    ctx2d.fillRect(16, 16, w - 32, 68);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CRYPTO ATM', 32, 62, w - 160);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ONLINE', w - 122, 58, 96);

    ctx2d.fillStyle = '#121D2E';
    ctx2d.fillRect(16, 100, w - 32, 164);
    ctx2d.strokeStyle = '#243652';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(16, 100, w - 32, 164);
    ctx2d.fillStyle = '#F7931A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('BTC  $94,280', 34, 140, 260);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ETH  $3,410  +2.4%', 34, 174, 280);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    const pts = [[36, 240], [92, 224], [148, 232], [204, 198], [260, 210], [316, 180], [372, 188], [440, 146]];
    pts.forEach(([px, py], i) => (i === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
    ctx2d.stroke();

    ctx2d.fillStyle = '#16A34A';
    ctx2d.fillRect(16, 284, 226, 92);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('BUY COINS', 42, 340, 176);

    ctx2d.fillStyle = '#2563EB';
    ctx2d.fillRect(264, 284, 232, 92);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillText('SELL / CASH', 286, 340, 188);

    ctx2d.fillStyle = '#1A263B';
    ctx2d.fillRect(16, 394, w - 32, 100);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(34, 410, 68, 68);
    ctx2d.fillStyle = '#0D1420';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if ((r + c) % 2 === 0 || (r === 2 && c === 2)) {
          ctx2d.fillRect(40 + c * 11, 416 + r * 11, 9, 9);
        }
      }
    }
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SCAN WALLET QR BELOW', 120, 442, 356);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('INSTANT ZERO-WAIT SETTLEMENT', 120, 472, 356);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.16, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.42,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matVaultBadge = makeCanvasDecal('mat_kiosk_vault_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B212C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CRYPTO VAULT', 28, 54, w - 56);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('24/7 INSTANT BTC · ETH', 28, 92, w - 56);
  }, { width: 320, height: 120, roughness: 0.34, metalness: 0.20 });

  const matTopperDecal = makeCanvasDecal('mat_kiosk_topper_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7931A';
    ctx2d.beginPath();
    ctx2d.arc(78, h * 0.5, 44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('B', 58, h * 0.5 + 19, 44);
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.fillText('CRYPTO ATM', 142, h * 0.5 + 10, w - 168);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BUY & SELL INSTANTLY', 146, h * 0.5 + 46, w - 172);
  }, {
    width: 512, height: 180, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.88 : 0.30,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.88
  });

  const matRearPlate = makeCanvasDecal('mat_kiosk_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MODEL K-900 CRYPTO', 22, 42, w - 44);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('AC 220V · SECURED UNIT', 22, 76, w - 44);
  }, { width: 280, height: 100, roughness: 0.38, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_obsidian;
    const acc = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_base) matByName.mat_kiosk_base.color.set(p.base);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_dark) matByName.mat_kiosk_dark.color.set(p.dark);
    if (matByName.mat_kiosk_cash) matByName.mat_kiosk_cash.color.set(p.cash);
    if (matByName.mat_kiosk_band) matByName.mat_kiosk_band.color.set(p.band);
    if (matByName.mat_kiosk_accent) {
      matByName.mat_kiosk_accent.color.set(acc);
      setDayEmissive(matByName.mat_kiosk_accent, acc, 0.35);
      setNightEmissive(matByName.mat_kiosk_accent, acc, 1.55);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.92);
    }
    if (matByName.mat_kiosk_topper_sign) {
      setDayEmissive(matByName.mat_kiosk_topper_sign, '#FFFFFF', 0.30);
      setNightEmissive(matByName.mat_kiosk_topper_sign, '#FFFFFF', 0.88);
    }
  });

  // 1. Plinth & Stabilizer Feet
  const plinth = markNamedPart(makeMesh(
    'kiosk_plinth',
    makeRoundedBox(L.bodyW + 0.055 * S, L.plinthH, L.bodyD + 0.065 * S, 0.018 * S, 2, L.sm, 0.96),
    matBase
  ));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0.008 * S);
  animGroup.add(plinth);

  const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, L.footH * 0.55], [0.030 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ft = makeMesh(`kiosk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      ft.position.set(sx * (L.bodyW * 0.5 - 0.03 * S), 0, sz * (L.bodyD * 0.5 - 0.03 * S));
      animGroup.add(ft);
    }
  }
  footGeo.dispose();

  const kickPlate = makeMesh(
    'kiosk_kick_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH * 0.62, 0.014 * S, 0.004 * S, 1, 2.8)),
    matMetal
  );
  kickPlate.position.set(0, L.footH + L.plinthH * 0.45, L.bodyD * 0.5 + 0.042 * S);
  animGroup.add(kickPlate);

  // 2. Lower Vault Pedestal with True Recessed Cavity
  const lowerMidY = L.footH + L.plinthH + L.lowerH * 0.5;
  const lowerBody = markNamedPart(makeMesh(
    'kiosk_lower_vault',
    makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.052 * S, L.bodyD * 0.44, 0.016 * S, { upAxis: '+z' }),
    matBody
  ));
  lowerBody.position.set(0, lowerMidY, 0);
  animGroup.add(lowerBody);

  // Vault interior cash cassettes & status indicator
  const cassGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW * 0.74, L.vaultH * 0.28, 0.16 * S, 0.010 * S, 1, 2.6));
  const cassHandleGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  for (const [ci, cy] of [[1, lowerMidY - L.vaultH * 0.22], [2, lowerMidY + L.vaultH * 0.14]]) {
    const cass = markNamedPart(makeMesh(`vault_cassette_${ci}`, cassGeo, matDark));
    cass.position.set(0, cy, L.bodyD * 0.5 - 0.14 * S);
    const ch = makeMesh(`vault_cassette_handle_${ci}`, cassHandleGeo, matMetal);
    ch.position.set(0, cy, L.bodyD * 0.5 - 0.052 * S);
    animGroup.add(cass, ch);
  }
  cassGeo.dispose(); cassHandleGeo.dispose();

  const vaultBillStack = makeMesh('vault_reserve_cash', makeRoundedBox(0.14 * S, 0.045 * S, 0.08 * S, 0.004 * S, 1, 2.8), matCash);
  vaultBillStack.position.set(-0.08 * S, lowerMidY - L.vaultH * 0.39, L.bodyD * 0.5 - 0.11 * S);
  const vaultLed = makeMesh('vault_status_led', makeRoundedBox(0.08 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6), matAccent, false);
  vaultLed.position.set(0, lowerMidY + L.vaultH * 0.38, L.bodyD * 0.5 - 0.09 * S);
  animGroup.add(vaultBillStack, vaultLed);

  // Hinged Vault Service Door (left-side hinge on +X, swings outward +Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.vaultW * 0.5, lowerMidY, L.bodyD * 0.5 - 0.004 * S], {
    role: 'vault_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const doorMesh = markNamedPart(makeMesh(
    'kiosk_vault_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW, L.vaultH, 0.026 * S, 0.009 * S, 2, L.sm)),
    matBody
  ));
  doorMesh.position.set(-L.vaultW * 0.5, 0, 0.010 * S);
  doorOff.add(doorMesh);

  const doorHandle = makeMesh('vault_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.028 * S, 0.006 * S, 1, 2.6)), matMetal);
  doorHandle.position.set(-L.vaultW + 0.055 * S, 0.02 * S, 0.032 * S);
  const lockGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const doorLock = makeMesh('vault_door_lock', lockGeo, matMetal);
  doorLock.rotation.x = Math.PI * 0.5;
  doorLock.position.set(-L.vaultW + 0.055 * S, 0.105 * S, 0.022 * S);
  doorOff.add(doorHandle, doorLock);
  lockGeo.dispose();

  mountSurfaceDecal('vault_door_badge', doorMesh, matVaultBadge, [L.vaultW * 0.62, L.vaultH * 0.28], {
    face: '+z', offsetUV: [0.02 * S, 0.02 * S], surfaceOffset: 0.0045 * S, parent: doorOff
  });

  // 3. Ergonomic Console Shelf & Prismatic Cash Dispenser Tray
  const consoleDeck = markNamedPart(makeMesh(
    'kiosk_console_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.03 * S, L.consoleThick, L.bodyD + L.consoleOverhang, 0.018 * S, 2, L.sm)),
    matBase
  ));
  consoleDeck.position.set(0, L.deskY + L.consoleThick * 0.5, L.consoleOverhang * 0.5);
  animGroup.add(consoleDeck);

  // Tactile PIN Keypad on left of console shelf
  const keypadFrame = markNamedPart(makeMesh(
    'kiosk_keypad_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.145 * S, 0.006 * S, 1, 2.6)),
    matMetal
  ));
  keypadFrame.position.set(-L.bodyW * 0.26, L.deskY + L.consoleThick + 0.008 * S, L.bodyD * 0.5 + L.consoleOverhang * 0.34);
  keypadFrame.rotation.x = 0.18;
  animGroup.add(keypadFrame);

  const keyGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.8);
  for (let kr = 0; kr < 3; kr++) {
    for (let kc = 0; kc < 4; kc++) {
      const kMesh = makeMesh(`keypad_key_${kr}_${kc}`, keyGeo, kc === 3 ? matAccent : matDark, false);
      kMesh.position.set(
        -L.bodyW * 0.26 + (kc - 1.5) * 0.036 * S,
        L.deskY + L.consoleThick + 0.018 * S - (kr - 1) * 0.006 * S,
        L.bodyD * 0.5 + L.consoleOverhang * 0.34 + (kr - 1) * 0.034 * S
      );
      kMesh.rotation.x = 0.18;
      animGroup.add(kMesh);
    }
  }
  keyGeo.dispose();

  // QR Wallet Scanner Pad & NFC Tap Bezel on right of console shelf
  const qrPad = markNamedPart(makeMesh(
    'kiosk_qr_scanner',
    makeRecessedPanel(0.15 * S, 0.024 * S, 0.13 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
    matDark
  ));
  qrPad.position.set(L.bodyW * 0.25, L.deskY + L.consoleThick + 0.008 * S, L.bodyD * 0.5 + L.consoleOverhang * 0.36);
  const qrGlow = makeMesh('kiosk_qr_glow', makeRoundedBox(0.095 * S, 0.008 * S, 0.08 * S, 0.003 * S, 1, 2.6), matAccent, false);
  qrGlow.position.set(L.bodyW * 0.25, L.deskY + L.consoleThick + 0.012 * S, L.bodyD * 0.5 + L.consoleOverhang * 0.36);
  animGroup.add(qrPad, qrGlow);

  // Bill Acceptor Slot & Receipt Slot in center of console front
  const billThroat = markNamedPart(makeMesh(
    'kiosk_bill_acceptor',
    bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.042 * S, 0.055 * S, 0.008 * S, 1, 2.6)),
    matMetal
  ));
  billThroat.position.set(0, L.deskY + L.consoleThick + 0.016 * S, L.bodyD * 0.5 + L.consoleOverhang * 0.58);
  const billGlow = makeMesh('kiosk_bill_slot_glow', makeRoundedBox(0.105 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.6), matAccent, false);
  billGlow.position.set(0, L.deskY + L.consoleThick + 0.018 * S, L.bodyD * 0.5 + L.consoleOverhang * 0.58 + 0.026 * S);
  animGroup.add(billThroat, billGlow);

  // Prismatic Cash Dispenser Tray under front console overhang (zero collision with vault door)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.deskY - L.drawerH * 0.5 - 0.008 * S, L.bodyD * 0.5 + 0.03 * S], {
    role: 'cash_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const trayBox = markNamedPart(makeMesh(
    'kiosk_cash_tray',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
    matDark
  ));
  trayBox.position.set(0, 0, -L.drawerD * 0.25);
  const trayFace = makeMesh('kiosk_cash_tray_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.006 * S, 1, 2.6)), matMetal);
  trayFace.position.set(0, 0, L.drawerD * 0.25 + 0.006 * S);
  const dispensedCash = makeMesh('kiosk_dispensed_bills', makeRoundedBox(L.drawerW * 0.68, 0.018 * S, L.drawerD * 0.52, 0.003 * S, 1, 2.8), matCash);
  dispensedCash.position.set(0, -0.006 * S, -L.drawerD * 0.16);
  const cashBand = makeMesh('kiosk_cash_band', makeRoundedBox(0.032 * S, 0.022 * S, L.drawerD * 0.54, 0.002 * S, 1, 2.8), matBand);
  cashBand.position.set(0, -0.005 * S, -L.drawerD * 0.16);
  drawerOff.add(trayBox, trayFace, dispensedCash, cashBand);

  // 4. Upper Display Tower & Recessed Touchscreen Bay
  const upperMidY = L.deskY + L.consoleThick + L.upperH * 0.5;
  const upperZ = -0.03 * S;
  const upperTower = markNamedPart(makeMesh(
    'kiosk_upper_tower',
    makeRecessedPanel(L.bodyW, L.upperH, L.upperD, 0.048 * S, 0.056 * S, 0.018 * S, { upAxis: '+z' }),
    matBody
  ));
  upperTower.position.set(0, upperMidY, upperZ);
  animGroup.add(upperTower);

  const screenW = L.bodyW - 0.125 * S;
  const screenH = L.upperH - 0.155 * S;
  const screenBacking = markNamedPart(makeMesh(
    'kiosk_screen_panel',
    makeRoundedBox(screenW, screenH, 0.018 * S, 0.005 * S, 1, 2.8),
    matDark
  ));
  screenBacking.position.set(0, upperMidY - 0.012 * S, upperZ + L.upperD * 0.5 - 0.042 * S);
  animGroup.add(screenBacking);

  mountSurfaceDecal('kiosk_screen_ui_decal', screenBacking, matScreenDecal, [screenW * 0.94, screenH * 0.94], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const screenGlass = makeMesh(
    'kiosk_screen_glass',
    makeRoundedBox(screenW * 0.98, screenH * 0.98, 0.006 * S, 0.002 * S, 1, 2.8),
    matGlass, false
  );
  screenGlass.position.set(0, upperMidY - 0.012 * S, upperZ + L.upperD * 0.5 - 0.022 * S);
  animGroup.add(screenGlass);

  // KYC Camera Lens & Vertical Ambient LED Edge Strips
  const lensGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const camLens = makeMesh('kiosk_kyc_camera', lensGeo, matMetal);
  camLens.rotation.x = Math.PI * 0.5;
  camLens.position.set(0, L.bodyTopY - 0.042 * S, upperZ + L.upperD * 0.5 - 0.002 * S);
  animGroup.add(camLens);
  lensGeo.dispose();

  const stripGeo = makeRoundedBox(0.014 * S, L.upperH * 0.78, 0.016 * S, 0.005 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const strip = makeMesh(`kiosk_led_strip_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matAccent, false);
    strip.position.set(sgn * (L.bodyW * 0.5 + 0.003 * S), upperMidY, upperZ + L.upperD * 0.5 - 0.036 * S);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  // Roof Cap Trim (Top-Down Detail)
  const roofCap = makeMesh(
    'kiosk_roof_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.06 * S, 0.024 * S, L.upperD - 0.06 * S, 0.008 * S, 1, 2.6)),
    matBase
  );
  roofCap.position.set(0, L.bodyTopY + 0.010 * S, upperZ);
  animGroup.add(roofCap);

  // 5. Optional Structure Knob: Topper Sign Lightbox, Privacy Wings & 5G Fin
  if (hasTopperSign) {
    const wingPts = [
      [0, -L.upperH * 0.44],
      [0.14 * S, -L.upperH * 0.44],
      [0.18 * S, -L.upperH * 0.10],
      [0.14 * S, L.upperH * 0.40],
      [0, L.upperH * 0.44]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
      const wing = markNamedPart(makeMesh(`kiosk_privacy_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matBase));
      wing.position.set(sgn * (L.bodyW * 0.5 + 0.010 * S), upperMidY, upperZ + L.upperD * 0.5 - 0.03 * S);
      animGroup.add(wing);
    }
    wingGeo.dispose();

    const topperMidY = L.bodyTopY + L.topperGap + L.topperH * 0.5;
    for (const sgn of [-1, 1]) {
      const px = sgn * (L.bodyW * 0.30);
      makeStrutBetween(
        `kiosk_topper_post_${sgn > 0 ? 'l' : 'r'}`,
        [px, L.bodyTopY + 0.005 * S, upperZ],
        [px, topperMidY - L.topperH * 0.45, upperZ],
        0.020 * S, matMetal, { parent: animGroup, embed: 0.016 * S }
      );
    }

    const topperBox = markNamedPart(makeMesh(
      'kiosk_topper_lightbox',
      bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04 * S, L.topperH, 0.14 * S, 0.020 * S, 2, L.sm)),
      matBase
    ));
    topperBox.position.set(0, topperMidY, upperZ);
    animGroup.add(topperBox);

    const topperHalo = makeMesh(
      'kiosk_topper_halo',
      makeRoundedBox(L.bodyW + 0.052 * S, 0.018 * S, 0.152 * S, 0.006 * S, 1, 2.6),
      matAccent, false
    );
    topperHalo.position.set(0, topperMidY - L.topperH * 0.5 + 0.018 * S, upperZ);
    animGroup.add(topperHalo);

    mountSurfaceDecal('topper_sign_front', topperBox, matTopperDecal, [L.bodyW * 0.90, L.topperH * 0.72], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('topper_sign_back', topperBox, matTopperDecal, [L.bodyW * 0.90, L.topperH * 0.72], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric 5G Telemetry Fin on +X crown edge
    const finPts = [[-0.04 * S, 0], [0.05 * S, 0], [0.02 * S, 0.085 * S], [-0.03 * S, 0.075 * S]];
    const finMesh = makeMesh(
      'kiosk_telemetry_fin',
      makeBeveledExtrude(finPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }),
      matMetal
    );
    finMesh.position.set(L.bodyW * 0.34, L.totalTopY + 0.036 * S, upperZ);
    animGroup.add(finMesh);
  }

  // 6. Back 3/4 Polish: Rear Service Panel, Louver Vents, Conduit & Serial Plate
  const rearPanel = markNamedPart(makeMesh(
    'kiosk_rear_panel',
    makeRecessedPanel(L.bodyW * 0.78, L.upperH * 0.76, 0.034 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
    matDark
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, upperMidY, upperZ - L.upperD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);

  const slatGeo = makeRoundedBox(L.bodyW * 0.60, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.8);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`kiosk_rear_louver_${i + 1}`, slatGeo, matBase);
    slat.position.set(0, upperMidY + (i - 2) * 0.048 * S, upperZ - L.upperD * 0.5 - 0.012 * S);
    slat.rotation.x = 0.42;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rearConduit = makeMesh('kiosk_rear_conduit', makeRoundedBox(0.08 * S, 0.08 * S, 0.045 * S, 0.008 * S, 1, 2.6), matMetal);
  rearConduit.position.set(-L.bodyW * 0.24, L.footH + L.plinthH + 0.14 * S, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(rearConduit);

  makeStrutBetween(
    'kiosk_power_cable',
    [-L.bodyW * 0.24, L.footH + L.plinthH + 0.12 * S, -L.bodyD * 0.5 - 0.025 * S],
    [-L.bodyW * 0.24, L.footH + 0.02 * S, -L.bodyD * 0.5 - 0.025 * S],
    0.013 * S, matBase, { parent: animGroup, embed: 0.012 * S }
  );

  mountSurfaceDecal('kiosk_rear_serial_plate', lowerBody, matRearPlate, [0.24 * S, 0.086 * S], {
    face: '-z', offsetUV: [0.06 * S, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskY + L.consoleThick, L.bodyD * 0.5 + L.consoleOverhang * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.012 * S, -L.drawerD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY, upperZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_crypto_atm_kiosk',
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