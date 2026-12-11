// Asset: crypto_atm_terminal | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Standalone floor Crypto ATM Terminal with recessed armored vault door, sliding cash tray,
// 512px interactive touchscreen UI, illuminated topper signage, and louvered rear service bay.

export const meta = {
  id: 'crypto_atm_terminal',
  name: 'Crypto ATM Terminal',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'openable_vault', 'customizable_colorway'],
  sceneTags: ['atm', 'crypto', 'terminal', 'kiosk', 'fintech', 'retail', 'shop', 'cyber'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower armored vault cavity for cash cassettes or service items',
    tabletop_center: 'On ergonomic front console ledge for wallets, phones, or receipts',
    slot_1: 'Inside retractable cash dispenser tray for dispensed currency stacks',
    top_stack: 'Top crown surface for status beacons or security cameras'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'arctic_fintech', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.86,
      min: 1.60,
      max: 2.05,
      step: 0.05
    },
    hasTopSignage: {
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
      label: 'Obsidian Gold Crypto ATM',
      values: { colorway: 'obsidian_gold', accentColor: '', terminalHeight: 1.86, hasTopSignage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Kiosk',
      values: { colorway: 'arctic_fintech', accentColor: '', terminalHeight: 1.60, hasTopSignage: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Cyber Vault Open',
      values: { colorway: 'cyber_cobalt', accentColor: '', terminalHeight: 2.05, hasTopSignage: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Neon Terminal',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', terminalHeight: 1.90, hasTopSignage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Counter Terminal',
      values: { colorway: 'arctic_fintech', accentColor: '#FF9E2C', terminalHeight: 1.75, hasTopSignage: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'crypto_hardware_wallet',
    'retail_pos_terminal',
    'digital_signage_kiosk',
    'security_bollard_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'arctic_fintech', 'cyber_cobalt'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalHeight = clamp(options.terminalHeight, 1.60, 2.05, 1.86);
  const hasTopSignage = options.hasTopSignage !== undefined ? Boolean(options.hasTopSignage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalHeight, hasTopSignage, openAmount, nightMode, scale: scaleVal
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
    obsidian_gold:  { body: '#272D36', trim: '#1B1F26', metal: '#B8C4D0', accent: '#E6AE3C', glow: '#FF9E2C', bill: '#4A9E62' },
    arctic_fintech: { body: '#E4EAF0', trim: '#38414E', metal: '#C4CFD9', accent: '#2F6FD6', glow: '#00E5FF', bill: '#4A9E62' },
    cyber_cobalt:   { body: '#1F304D', trim: '#162033', metal: '#A8B9CC', accent: '#00D2E6', glow: '#00E5FF', bill: '#52B76A' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalBodyH = terminalHeight * S;
  const footH = 0.024 * S;
  const plinthH = 0.085 * S;
  const plinthTop = footH + plinthH;
  const baseW = 0.66 * S;
  const baseD = 0.56 * S;
  const consoleY = plinthTop + (totalBodyH - plinthTop) * 0.45;
  const lowerH = consoleY - plinthTop;
  const consoleH = 0.14 * S;
  const consoleD = baseD + 0.14 * S;
  const upperBaseY = consoleY + consoleH;
  const upperH = totalBodyH - upperBaseY;
  const upperW = baseW - 0.024 * S;
  const upperD = baseD - 0.04 * S;
  const vaultBayW = baseW * 0.72;
  const vaultBayH = lowerH * 0.68;
  const vaultBayD = 0.24 * S;
  const vaultCenterY = plinthTop + lowerH * 0.48;
  const vaultFrontZ = baseD * 0.5;
  const cashStroke = 0.11 * S;
  const topperH = 0.24 * S;
  const topperY = totalBodyH + 0.08 * S + topperH * 0.5;

  const L = strictLayout({
    S, totalBodyH, footH, plinthH, plinthTop, baseW, baseD,
    consoleY, lowerH, consoleH, consoleD, upperBaseY, upperH, upperW, upperD,
    vaultBayW, vaultBayH, vaultBayD, vaultCenterY, vaultFrontZ,
    cashStroke, topperH, topperY,
    rCoin: 0.068 * S, rCam: 0.014 * S, rBolt: 0.008 * S, rCable: 0.012 * S
  });

  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.45);
  const matBody = makeMat('mat_atm_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_atm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_atm_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_atm_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBill = makeMat('mat_atm_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.76, metalness: 0.02
  });
  const matGlass = makeMat('mat_atm_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_atm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_atm_screen_ui', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0D1726');
    grad.addColorStop(1, '#152742');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1E3556';
    ctx2d.fillRect(20, 20, w - 40, 66);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(62, 53, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#0D1726';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('B', 62, 54, 34);

    ctx2d.fillStyle = '#EAF4FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CRYPTO ATM', 100, 44, w - 130);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('INSTANT BUY / SELL', 100, 70, w - 130);

    const rows = [
      ['BTC', '$94,280', '+3.4%', '#FF9E2C'],
      ['ETH', '$3,420', '+2.1%', '#00E5FF'],
      ['USDC', '$1.00', '0.0%', '#3FB950']
    ];
    rows.forEach(([sym, price, chg, col], idx) => {
      const ry = 108 + idx * 62;
      ctx2d.fillStyle = '#132238';
      ctx2d.fillRect(24, ry, w - 48, 50);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(24, ry, 8, 50);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(sym, 46, ry + 26, 90);
      ctx2d.textAlign = 'right';
      ctx2d.fillText(price, w - 120, ry + 26, 160);
      ctx2d.fillStyle = col;
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(chg, w - 36, ry + 26, 76);
    });

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 314, 218, 72);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(270, 314, 218, 72);
    ctx2d.fillStyle = '#0B1320';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BUY CRYPTO', 133, 352, 194);
    ctx2d.fillText('SELL CASH', 379, 352, 194);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(36, 404, 84, 84);
    ctx2d.fillStyle = '#0B1320';
    for (let gx = 0; gx < 5; gx++) {
      for (let gy = 0; gy < 5; gy++) {
        if ((gx + gy) % 2 === 0 || (gx === 0 && gy === 0) || (gx === 4 && gy === 0)) {
          ctx2d.fillRect(44 + gx * 14, 412 + gy * 14, 11, 11);
        }
      }
    }
    ctx2d.fillStyle = '#B8D4F0';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SCAN WALLET QR', 138, 434, w - 160);
    ctx2d.fillStyle = '#6FA2D6';
    ctx2d.font = '500 15px sans-serif';
    ctx2d.fillText('ZERO HIDDEN FEES · 24/7', 138, 464, w - 160);
  }, {
    width: 512, height: 512, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#385878', dayEmissiveIntensity: 0.35,
    nightEmissive: '#78B4E8', nightEmissiveIntensity: 0.85
  });

  const matTopSignDecal = makeCanvasDecal('mat_atm_topper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(74, h * 0.5, 38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#121B2A';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('B', 74, h * 0.5 + 2, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CRYPTO ATM', 132, h * 0.5 + 2, w - 156);
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.08, transparent: false,
    dayEmissive: '#4A3A20', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFB84D', nightEmissiveIntensity: 0.72
  });

  const matRearPlateDecal = makeCanvasDecal('mat_atm_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(20, 20, w - 40, 34);
    ctx2d.fillStyle = '#141820';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE · 240V', w * 0.5, 38, w - 52);
    ctx2d.fillStyle = '#D2DCE6';
    ctx2d.font = '600 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: OP3D-CATM-01', 22, 82, w - 44);
    ctx2d.fillText('VAULT: CLASS-IV STEEL', 22, 110, w - 44);
    ctx2d.fillText('SERVICE: FRONT / REAR', 22, 138, w - 44);
    ctx2d.fillText('CE · UL · ISO-27001', 22, 166, w - 44);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_atm_body) matByName.mat_atm_body.color.set(p.body);
    if (matByName.mat_atm_trim) matByName.mat_atm_trim.color.set(p.trim);
    if (matByName.mat_atm_metal) matByName.mat_atm_metal.color.set(p.metal);
    if (matByName.mat_atm_accent) matByName.mat_atm_accent.color.set(p.accent);
    if (matByName.mat_atm_glow) {
      matByName.mat_atm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_atm_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_atm_glow, gHex, 1.55);
    }
    if (matByName.mat_atm_screen_ui) {
      setDayEmissive(matByName.mat_atm_screen_ui, '#385878', 0.35);
      setNightEmissive(matByName.mat_atm_screen_ui, '#78B4E8', 0.85);
    }
    if (matByName.mat_atm_topper_decal) {
      setDayEmissive(matByName.mat_atm_topper_decal, '#4A3A20', 0.22);
      setNightEmissive(matByName.mat_atm_topper_decal, gHex, 0.72);
    }
  });

  const footGeo = makeRoundedBox(0.085 * S, L.footH, 0.085 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`atm_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.048 * S, L.plinthH, L.baseD + 0.048 * S, 0.014 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('atm_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerGeo = makeRoundedBox(L.baseW, L.lowerH, L.baseD, 0.018 * S, 2, smooth);
  const lowerMesh = markNamedPart(makeMesh('atm_lower_pedestal', lowerGeo, matBody));
  lowerMesh.position.set(0, L.plinthTop + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const vaultBayGeo = makeRecessedPanel(L.vaultBayW, L.vaultBayH, L.vaultBayD, 0.032 * S, L.vaultBayD * 0.82, 0.008 * S, { upAxis: '+z' });
  const vaultBayMesh = markNamedPart(makeMesh('atm_vault_cavity', vaultBayGeo, matTrim));
  vaultBayMesh.position.set(0, L.vaultCenterY, L.vaultFrontZ - L.vaultBayD * 0.5 + 0.012 * S);
  animGroup.add(vaultBayMesh);
  vaultBayGeo.dispose();

  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultBayW - 0.11 * S, L.vaultBayH * 0.34, L.vaultBayD * 0.62, 0.008 * S, 1, 2.5));
  const cassHandleGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const [ci, cyOff] of [[1, -L.vaultBayH * 0.21], [2, L.vaultBayH * 0.19]]) {
    const cass = makeMesh(`atm_cash_cassette_${ci}`, cassetteGeo, matMetal);
    cass.position.set(0, L.vaultCenterY + cyOff, L.vaultFrontZ - L.vaultBayD * 0.44);
    const ch = makeMesh(`atm_cassette_handle_${ci}`, cassHandleGeo, matAccent);
    ch.position.set(0, L.vaultCenterY + cyOff, L.vaultFrontZ - L.vaultBayD * 0.12);
    animGroup.add(cass, ch);
  }
  cassetteGeo.dispose();
  cassHandleGeo.dispose();

  const vaultDoorW = L.vaultBayW - 0.022 * S;
  const vaultDoorH = L.vaultBayH - 0.022 * S;
  const vaultDoorT = 0.024 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -vaultDoorW * 0.5, L.vaultCenterY, L.vaultFrontZ + 0.016 * S
  ], {
    role: 'vault_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(vaultDoorW, vaultDoorH, vaultDoorT, 0.008 * S, 2, 2.5));
  const doorPanel = markNamedPart(makeMesh('atm_vault_door', doorPanelGeo, matBody));
  doorPanel.position.set(vaultDoorW * 0.5, 0, vaultDoorT * 0.5);
  doorLOff.add(doorPanel);
  doorPanelGeo.dispose();

  const doorTrimGeo = makeRoundedBox(vaultDoorW - 0.055 * S, vaultDoorH - 0.055 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const doorTrim = makeMesh('atm_vault_door_plate', doorTrimGeo, matMetal);
  doorTrim.position.set(vaultDoorW * 0.5, 0, vaultDoorT + 0.004 * S);
  doorLOff.add(doorTrim);
  doorTrimGeo.dispose();

  const lockHubGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const lockHub = makeMesh('atm_vault_lock', lockHubGeo, matAccent);
  lockHub.rotation.x = Math.PI * 0.5;
  lockHub.position.set(vaultDoorW - 0.068 * S, 0.02 * S, vaultDoorT + 0.008 * S);
  doorLOff.add(lockHub);
  lockHubGeo.dispose();

  const doorHandle = makeMesh('atm_vault_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
  doorHandle.position.set(vaultDoorW - 0.068 * S, -0.055 * S, vaultDoorT + 0.018 * S);
  doorLOff.add(doorHandle);

  const knuckleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.052 * S], [0, 0.052 * S]], 10);
  for (const [ki, ky] of [[1, vaultDoorH * 0.28], [2, -vaultDoorH * 0.28]]) {
    const kn = makeMesh(`atm_vault_hinge_${ki}`, knuckleGeo, matMetal);
    kn.position.set(0, ky - 0.026 * S, 0.004 * S);
    doorLOff.add(kn);
  }
  knuckleGeo.dispose();

  const consoleZCenter = (L.consoleD - L.baseD) * 0.5;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.028 * S, L.consoleH, L.consoleD, 0.020 * S, 2, smooth));
  const consoleMesh = markNamedPart(makeMesh('atm_console_shelf', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.consoleY + L.consoleH * 0.5, consoleZCenter);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const consoleFrontZ = consoleZCenter + L.consoleD * 0.5;
  const consoleTopY = L.consoleY + L.consoleH;

  const keypadWellGeo = makeRecessedPanel(0.22 * S, 0.036 * S, 0.16 * S, 0.016 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' });
  const keypadWell = markNamedPart(makeMesh('atm_keypad_bay', keypadWellGeo, matMetal));
  keypadWell.position.set(-0.14 * S, consoleTopY - 0.006 * S, consoleFrontZ - 0.11 * S);
  animGroup.add(keypadWell);
  keypadWellGeo.dispose();

  const keyGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (let kr = 0; kr < 4; kr++) {
    for (let kc = 0; kc < 3; kc++) {
      const kMat = (kr === 3 && kc === 2) ? matAccent : matBody;
      const key = makeMesh(`atm_key_${kr}_${kc}`, keyGeo, kMat);
      key.position.set(
        -0.14 * S + (kc - 1) * 0.044 * S,
        consoleTopY + 0.006 * S,
        consoleFrontZ - 0.155 * S + kr * 0.030 * S
      );
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  const nfcPadGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.12 * S, 0.006 * S, 2, 2.5);
  const nfcPad = markNamedPart(makeMesh('atm_nfc_reader', nfcPadGeo, matBody));
  nfcPad.position.set(0.16 * S, consoleTopY + 0.006 * S, consoleFrontZ - 0.11 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const nfcRing = makeMesh('atm_nfc_glow_ring', new THREE.TorusGeometry(0.034 * S, 0.005 * S, 8, 18), matGlow, false);
  nfcRing.rotation.x = Math.PI * 0.5;
  nfcRing.position.set(0.16 * S, consoleTopY + 0.016 * S, consoleFrontZ - 0.11 * S);
  animGroup.add(nfcRing);

  const cashSlotWellGeo = makeRecessedPanel(0.28 * S, 0.072 * S, 0.14 * S, 0.016 * S, 0.11 * S, 0.006 * S, { upAxis: '+z' });
  const cashSlotWell = markNamedPart(makeMesh('atm_cash_dispenser_slot', cashSlotWellGeo, matBody));
  cashSlotWell.position.set(-0.08 * S, L.consoleY + L.consoleH * 0.46, consoleFrontZ - 0.062 * S);
  animGroup.add(cashSlotWell);
  cashSlotWellGeo.dispose();

  const drawerCashPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [
    -0.08 * S, L.consoleY + L.consoleH * 0.44, consoleFrontZ - 0.02 * S
  ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.cashStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerCashOff = makeOffsetGroup(drawerCashPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * L.cashStroke] });

  const trayGeo = makeRecessedPanel(0.23 * S, 0.042 * S, 0.14 * S, 0.012 * S, 0.032 * S, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('atm_cash_tray', trayGeo, matMetal));
  trayMesh.position.set(0, 0, -0.055 * S);
  drawerCashOff.add(trayMesh);
  trayGeo.dispose();

  const billStackGeo = makeRoundedBox(0.16 * S, 0.018 * S, 0.076 * S, 0.004 * S, 1, 2.4);
  const billStack = makeMesh('atm_dispensed_bills', billStackGeo, matBill);
  billStack.position.set(0, 0.004 * S, -0.045 * S);
  const billBand = makeMesh('atm_bill_band', makeRoundedBox(0.028 * S, 0.022 * S, 0.080 * S, 0.003 * S, 1, 2.4), matAccent);
  billBand.position.set(0, 0.004 * S, -0.045 * S);
  drawerCashOff.add(billStack, billBand);
  billStackGeo.dispose();

  const qrBezelGeo = makeRecessedPanel(0.14 * S, 0.072 * S, 0.05 * S, 0.014 * S, 0.036 * S, 0.005 * S, { upAxis: '+z' });
  const qrBezel = markNamedPart(makeMesh('atm_qr_scanner', qrBezelGeo, matMetal));
  qrBezel.position.set(0.19 * S, L.consoleY + L.consoleH * 0.46, consoleFrontZ - 0.016 * S);
  const qrGlow = makeMesh('atm_qr_scan_bar', makeRoundedBox(0.092 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
  qrGlow.position.set(0.19 * S, L.consoleY + L.consoleH * 0.46, consoleFrontZ - 0.012 * S);
  animGroup.add(qrBezel, qrGlow);
  qrBezelGeo.dispose();

  const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.022 * S, 2, smooth, 0.96);
  const upperMesh = markNamedPart(makeMesh('atm_upper_head', upperGeo, matBody));
  upperMesh.position.set(0, L.upperBaseY + L.upperH * 0.5, -0.018 * S);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const upperFrontZ = -0.018 * S + L.upperD * 0.5;
  const screenW = L.upperW * 0.78;
  const screenH = Math.min(L.upperH * 0.72, 0.56 * S);
  const screenCenterY = L.upperBaseY + L.upperH * 0.50;

  const bezelGeo = makeRecessedPanel(screenW, screenH, 0.055 * S, 0.028 * S, 0.034 * S, 0.008 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('atm_screen_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, screenCenterY, upperFrontZ - 0.014 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(screenW - 0.062 * S, screenH - 0.062 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const screenBack = markNamedPart(makeMesh('atm_screen_backing', screenBackGeo, matTrim));
  screenBack.position.set(0, screenCenterY, upperFrontZ - 0.012 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('atm_screen_ui_decal', screenBack, matScreenDecal, [screenW - 0.068 * S, screenH - 0.068 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW - 0.060 * S, screenH - 0.060 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const screenGlass = makeMesh('atm_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, screenCenterY, upperFrontZ + 0.004 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.016 * S, screenH * 0.86, 0.014 * S, 0.005 * S, 1, 2.5);
  const finPts = [[0, 0], [0.09 * S, 0], [0.055 * S, screenH * 0.88], [0, screenH * 0.94]];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const strip = makeMesh(`atm_led_strip_${tag}`, ledStripGeo, matGlow, false);
    strip.position.set(sgn * (L.upperW * 0.5 - 0.022 * S), screenCenterY, upperFrontZ + 0.002 * S);
    const fin = makeMesh(`atm_privacy_wing_${tag}`, finGeo, matAccent);
    fin.position.set(sgn * (L.upperW * 0.5 - 0.012 * S), screenCenterY - screenH * 0.45, upperFrontZ - 0.006 * S);
    animGroup.add(strip, fin);
  }
  ledStripGeo.dispose();
  finGeo.dispose();

  const camHousing = makeMesh('atm_camera_pod', makeRoundedBox(0.11 * S, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.5), matMetal);
  camHousing.position.set(0, screenCenterY + screenH * 0.5 + 0.034 * S, upperFrontZ + 0.002 * S);
  const camLens = makeMesh('atm_camera_lens', new THREE.CylinderGeometry(L.rCam, L.rCam, 0.014 * S, 10), matGlass, false);
  camLens.rotation.x = Math.PI * 0.5;
  camLens.position.set(0, screenCenterY + screenH * 0.5 + 0.034 * S, upperFrontZ + 0.014 * S);
  animGroup.add(camHousing, camLens);

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW - 0.04 * S, 0.034 * S, L.upperD - 0.04 * S, 0.010 * S, 2, smooth));
  const crownCap = markNamedPart(makeMesh('atm_crown_cap', crownCapGeo, matMetal));
  crownCap.position.set(0, L.totalBodyH + 0.012 * S, -0.018 * S);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  if (hasTopSignage) {
    const topperW = L.upperW * 0.96;
    const topperD = 0.14 * S;
    for (const sgn of [-1, 1]) {
      const sx = sgn * (topperW * 0.34);
      makeStrutBetween(
        `atm_topper_strut_${sgn > 0 ? 'l' : 'r'}`,
        [sx, L.totalBodyH + 0.010 * S, -0.018 * S],
        [sx, L.topperY - L.topperH * 0.45, -0.018 * S],
        0.018 * S,
        matMetal,
        { parent: animGroup, embed: 0.018 * S }
      );
    }

    const topperBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(topperW, L.topperH, topperD, 0.022 * S, 2, smooth));
    const topperBox = markNamedPart(makeMesh('atm_topper_signbox', topperBoxGeo, matTrim));
    topperBox.position.set(0, L.topperY, -0.018 * S);
    animGroup.add(topperBox);
    topperBoxGeo.dispose();

    mountSurfaceDecal('atm_topper_front_sign', topperBox, matTopSignDecal, [topperW * 0.88, L.topperH * 0.76], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const topGlowBand = makeMesh('atm_topper_edge_glow', makeRoundedBox(topperW + 0.014 * S, 0.018 * S, topperD + 0.014 * S, 0.006 * S, 1, 2.5), matGlow, false);
    topGlowBand.position.set(0, L.topperY + L.topperH * 0.5 - 0.016 * S, -0.018 * S);
    animGroup.add(topGlowBand);

    const stem = makeMesh('atm_coin_stem', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.014 * S, 0.048 * S], [0, 0.048 * S]], 10), matMetal);
    stem.position.set(0, L.topperY + L.topperH * 0.5 - 0.012 * S, -0.018 * S);
    const coinGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rCoin * 0.88, -0.016 * S], [L.rCoin, -0.008 * S],
      [L.rCoin, 0.008 * S], [L.rCoin * 0.88, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const coinMedallion = markNamedPart(makeMesh('atm_crypto_medallion', bakeConvexEdgeHighlight(coinGeo), matAccent));
    coinMedallion.rotation.x = Math.PI * 0.5;
    coinMedallion.position.set(0, L.topperY + L.topperH * 0.5 + 0.024 * S + L.rCoin * 0.86, -0.018 * S);
    animGroup.add(stem, coinMedallion);
    coinGeo.dispose();
  } else {
    const sensorDomeGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.070 * S, 0.022 * S], [0.042 * S, 0.042 * S], [0, 0.046 * S]], 14);
    const sensorDome = markNamedPart(makeMesh('atm_top_sensor_dome', sensorDomeGeo, matTrim));
    sensorDome.position.set(0, L.totalBodyH + 0.024 * S, -0.018 * S);
    const statusDot = makeMesh('atm_top_status_led', new THREE.TorusGeometry(0.048 * S, 0.006 * S, 8, 16), matGlow, false);
    statusDot.rotation.x = Math.PI * 0.5;
    statusDot.position.set(0, L.totalBodyH + 0.044 * S, -0.018 * S);
    animGroup.add(sensorDome, statusDot);
    sensorDomeGeo.dispose();
  }

  const rearUpperZ = -0.018 * S - L.upperD * 0.5;
  const ventWellGeo = makeRecessedPanel(L.upperW * 0.72, L.upperH * 0.42, 0.045 * S, 0.022 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' });
  const ventWell = markNamedPart(makeMesh('atm_rear_vent_bay', ventWellGeo, matTrim));
  ventWell.position.set(0, L.upperBaseY + L.upperH * 0.62, rearUpperZ + 0.014 * S);
  animGroup.add(ventWell);
  ventWellGeo.dispose();

  const slatGeo = makeRoundedBox(L.upperW * 0.64, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (let si = 0; si < 5; si++) {
    const slat = makeMesh(`atm_rear_louver_${si + 1}`, slatGeo, matMetal);
    slat.rotation.x = 0.35;
    slat.position.set(0, L.upperBaseY + L.upperH * 0.48 + si * 0.046 * S, rearUpperZ - 0.002 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rearLowerZ = -L.baseD * 0.5;
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.74, L.lowerH * 0.62, 0.020 * S, 0.008 * S, 1, 2.5));
  const rearHatch = markNamedPart(makeMesh('atm_rear_service_panel', rearHatchGeo, matMetal));
  rearHatch.position.set(0, L.plinthTop + L.lowerH * 0.52, rearLowerZ - 0.006 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('atm_rear_compliance_plate', rearHatch, matRearPlateDecal, [0.24 * S, 0.18 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`atm_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.baseW * 0.32), L.plinthTop + L.lowerH * 0.52 + sy * (L.lowerH * 0.25), rearLowerZ - 0.016 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const cablePts = [
    [-0.14 * S, L.plinthTop + 0.10 * S, rearLowerZ + 0.01 * S],
    [-0.14 * S, L.plinthTop + 0.08 * S, rearLowerZ - 0.055 * S],
    [-0.18 * S, L.footH + 0.03 * S, rearLowerZ - 0.052 * S],
    [-0.18 * S, L.footH + 0.02 * S, rearLowerZ + 0.01 * S]
  ];
  const cableMesh = makeMesh('atm_rear_power_cable', makeTaperedTube(cablePts, L.rCable, 12, 8), matTrim);
  animGroup.add(cableMesh);

  addSocket('interior_socket', animGroup, [0, L.vaultCenterY, L.vaultFrontZ - L.vaultBayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [0.02 * S, consoleTopY, consoleFrontZ - 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerCashOff, [0, 0.018 * S, -0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasTopSignage ? L.topperY + L.topperH * 0.5 : L.totalBodyH + 0.03 * S, -0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_atm_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOff, {
    name: 'col_atm_vault_door',
    type: 'box',
    parentNode: doorLPivot,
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