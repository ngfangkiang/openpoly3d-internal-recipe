// Asset: snack_vending_unit | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Stylized retail snack vending unit with recessed glass display, coiled snack tiers, payment column, hinged pickup chute, and rear service louvers.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'snack_vending_unit',
  name: 'Snack Vending Unit',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'dispense_snack',
    'openable_flap',
    'illuminated_display',
    'customizable_colorway'
  ],
  sceneTags: ['vending', 'snack', 'retail', 'machine', 'cabinet', 'kiosk', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pickup chute bay where dispensed snacks and drinks land',
    top_stack: 'Top center of cabinet roof for stacking signage, plants, or small props',
    slot_1: 'Payment terminal contactless tap zone for cards, badges, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_pop',
      options: ['crimson_pop', 'mint_arcade', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.88,
      max: 1.24,
      step: 0.06
    },
    shelfTiers: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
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
      label: 'Crimson Pop Vending',
      values: {
        colorway: 'crimson_pop',
        accentColor: '',
        widthSpan: 1.04,
        shelfTiers: 4,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Mint Kiosk',
      values: {
        colorway: 'mint_arcade',
        accentColor: '',
        widthSpan: 0.88,
        shelfTiers: 3,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.88
      }
    },
    grand_max: {
      label: 'Grand Five-Tier Slate',
      values: {
        colorway: 'midnight_slate',
        accentColor: '',
        widthSpan: 1.24,
        shelfTiers: 5,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.12
      }
    },
    night_or_state: {
      label: 'Neon Midnight Snack',
      values: {
        colorway: 'midnight_slate',
        accentColor: '#00E5FF',
        widthSpan: 1.06,
        shelfTiers: 4,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Retro Three-Tier',
      values: {
        colorway: 'mint_arcade',
        accentColor: '#FF9E2C',
        widthSpan: 1.16,
        shelfTiers: 3,
        openAmount: 0.2,
        nightMode: false,
        scale: 0.96
      }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'refrigerated_drink_cooler',
    'corner_trash_recycling_bin',
    'arcade_prize_claw_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pop', 'mint_arcade', 'midnight_slate'], 'crimson_pop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.88, 1.24, 1.04);
  const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S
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
    crimson_pop: {
      body: '#C93B4B',
      trim: '#2B313B',
      metal: '#C2CDD8',
      interior: '#E6ECF2',
      accent: '#FF9E2C',
      marqueeBg: '#1D222B',
      snackA: '#F2B83B',
      snackB: '#2F6FD6',
      snackC: '#49A858'
    },
    mint_arcade: {
      body: '#3B9E8C',
      trim: '#2E3642',
      metal: '#CED7E0',
      interior: '#EEF4F7',
      accent: '#FFD166',
      marqueeBg: '#203038',
      snackA: '#E85D5D',
      snackB: '#F2A93B',
      snackC: '#5B6EE1'
    },
    midnight_slate: {
      body: '#353D4B',
      trim: '#1E222A',
      metal: '#B6C2CE',
      interior: '#DDE4EC',
      accent: '#00E5FF',
      marqueeBg: '#141820',
      snackA: '#FF6B6B',
      snackB: '#4ECDC4',
      snackC: '#FFE66D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pop;
  const glowHex = resolveHex(accentColor, pal.accent);

  const cabW = widthSpan * S;
  const cabD = 0.74 * S;
  const footH = 0.06 * S;
  const plinthH = 0.095 * S;
  const bodyH = 1.54 * S;
  const marqueeH = 0.145 * S;
  const bodyBotY = footH + plinthH;
  const bodyTopY = bodyBotY + bodyH;
  const totalH = bodyTopY + marqueeH;

  const sideMargin = 0.055 * S;
  const ctrlW = 0.25 * S;
  const bayGap = 0.036 * S;
  const winW = cabW - sideMargin * 2 - ctrlW - bayGap;
  const winX = -cabW * 0.5 + sideMargin + winW * 0.5;
  const ctrlX = cabW * 0.5 - sideMargin - ctrlW * 0.5;

  const chuteH = 0.26 * S;
  const chuteY = bodyBotY + 0.075 * S + chuteH * 0.5;
  const winBotY = chuteY + chuteH * 0.5 + 0.055 * S;
  const winTopY = bodyTopY - 0.065 * S;
  const winH = winTopY - winBotY;
  const winY = (winBotY + winTopY) * 0.5;
  const bayDepth = 0.28 * S;
  const chuteDepth = 0.24 * S;
  const colCount = widthSpan >= 1.12 ? 4 : 3;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, bodyH, marqueeH, bodyBotY, bodyTopY, totalH,
    sideMargin, ctrlW, bayGap, winW, winX, ctrlX,
    chuteH, chuteY, winBotY, winTopY, winH, winY, bayDepth, chuteDepth,
    shelfTiers, colCount,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_vending_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.08,
    hdrClearcoat: 0.32,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_vending_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.12,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vending_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_vending_rubber', 'secondary_trim', {
    color: '#23272E',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matInterior = makeMat('mat_vending_interior', 'primary_surface', {
    color: pal.interior,
    roughness: 0.78,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_vending_glass', 'glass_clear', {
    color: '#B8E4FA',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vending_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSnackA = makeMat('mat_snack_pack_a', 'cloth_accent', { color: pal.snackA, roughness: 0.48, metalness: 0.06 });
  const matSnackB = makeMat('mat_snack_pack_b', 'cloth_accent', { color: pal.snackB, roughness: 0.46, metalness: 0.08 });
  const matSnackC = makeMat('mat_snack_pack_c', 'cloth_accent', { color: pal.snackC, roughness: 0.44, metalness: 0.12 });
  const matCan = makeMat('mat_snack_can', 'metal_hardware', { color: '#D64550', roughness: 0.26, metalness: 0.52, hdrMetalness: 0.85 });

  const matMarqueeDecal = makeCanvasDecal('mat_vending_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(26, 26, 16, h - 52);
    ctx2d.fillRect(w - 42, 26, 16, h - 52);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SNACK HUB 24H', w * 0.5, h * 0.52, w - 120);
  }, {
    width: 512,
    height: 128,
    roughness: 0.22,
    metalness: 0.06,
    transparent: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_vending_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0E2D38';
    ctx2d.fillRect(18, 18, w - 36, 72);
    ctx2d.strokeStyle = '#3CC7E8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, 72);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('READY  $1.50', w * 0.5, 54, w - 52);

    const labels = ['A', '1', '2', 'B', '3', '4', 'C', '5', '6', 'D', '7', 'OK'];
    const cols = 3, rows = 4;
    const padX = 22, startY = 112, cellW = (w - padX * 2 - 16) / cols, cellH = 44;
    ctx2d.font = 'bold 20px sans-serif';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = padX + c * (cellW + 8);
        const by = startY + r * (cellH + 8);
        const lbl = labels[r * cols + c];
        ctx2d.fillStyle = lbl === 'OK' ? '#2F9E66' : '#353E4D';
        ctx2d.fillRect(bx, by, cellW, cellH);
        ctx2d.strokeStyle = '#5D687A';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(bx, by, cellW, cellH);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.fillText(lbl, bx + cellW * 0.5, by + cellH * 0.52, cellW - 8);
      }
    }
    ctx2d.fillStyle = '#2B3340';
    ctx2d.fillRect(22, h - 54, w - 44, 34);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TAP CARD / COIN', w * 0.5, h - 36, w - 56);
  }, {
    width: 256,
    height: 384,
    roughness: 0.28,
    metalness: 0.12,
    transparent: false,
    emissive: '#3CC7E8',
    emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: '#3CC7E8',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#3CC7E8',
    nightEmissiveIntensity: 0.55
  });

  const matRearPlateDecal = makeCanvasDecal('mat_vending_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B23A';
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillStyle = '#1B1E24';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERVICE PANEL', w * 0.5, 27, w - 32);
    ctx2d.fillStyle = '#C9D3DF';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('230V ~ 50Hz  420W', w * 0.5, 86, w - 32);
    ctx2d.fillText('R290 COOLING UNIT', w * 0.5, 118, w - 32);
    ctx2d.fillText('MODEL SV-104', w * 0.5, 150, w - 32);
  }, {
    width: 256,
    height: 192,
    roughness: 0.36,
    metalness: 0.24,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pop;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_vending_body) matByName.mat_vending_body.color.set(p.body);
    if (matByName.mat_vending_trim) matByName.mat_vending_trim.color.set(p.trim);
    if (matByName.mat_vending_metal) matByName.mat_vending_metal.color.set(p.metal);
    if (matByName.mat_vending_interior) matByName.mat_vending_interior.color.set(p.interior);
    if (matByName.mat_snack_pack_a) matByName.mat_snack_pack_a.color.set(p.snackA);
    if (matByName.mat_snack_pack_b) matByName.mat_snack_pack_b.color.set(p.snackB);
    if (matByName.mat_snack_pack_c) matByName.mat_snack_pack_c.color.set(p.snackC);
    if (matByName.mat_vending_glow) {
      matByName.mat_vending_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vending_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_vending_glow, gHex, 1.45);
    }
    if (matByName.mat_vending_marquee_decal) {
      setDayEmissive(matByName.mat_vending_marquee_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_vending_marquee_decal, gHex, 0.85);
    }
    if (matByName.mat_vending_keypad_decal) {
      setDayEmissive(matByName.mat_vending_keypad_decal, '#3CC7E8', 0.12);
      setNightEmissive(matByName.mat_vending_keypad_decal, '#3CC7E8', 0.55);
    }
  });

  // --- 1. Leveling Feet & Recessed Plinth Base ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.022 * S], [0.032 * S, 0.032 * S],
    [0.028 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = markNamedPart(makeMesh(`vending_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber));
      foot.position.set(sx * (L.cabW * 0.5 - 0.11 * S), 0, sz * (L.cabD * 0.5 - 0.11 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.05 * S, L.plinthH + 0.014 * S, L.cabD - 0.05 * S, 0.014 * S, 2, 2.6));
  const plinthMesh = markNamedPart(makeMesh('vending_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // --- 2. Main Cabinet Hull (Back Shell + Left/Right Side Cheeks + Recessed Display & Chute Bays) ---
  const rearHullD = L.cabD - L.bayDepth;
  const rearHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.bodyH, rearHullD, 0.024 * S, 2, L.smoothness));
  const rearHull = markNamedPart(makeMesh('vending_rear_hull', rearHullGeo, matBody));
  rearHull.position.set(0, L.bodyBotY + L.bodyH * 0.5, -L.cabD * 0.5 + rearHullD * 0.5);
  animGroup.add(rearHull);
  rearHullGeo.dispose();

  const frontPillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW + L.sideMargin + L.bayGap * 0.5, L.bodyH, L.bayDepth + 0.025 * S, 0.022 * S, 2, L.smoothness));
  const frontPillar = markNamedPart(makeMesh('vending_control_pillar', frontPillarGeo, matBody));
  frontPillar.position.set(L.ctrlX + (L.sideMargin - L.bayGap * 0.5) * 0.5, L.bodyBotY + L.bodyH * 0.5, L.cabD * 0.5 - (L.bayDepth + 0.025 * S) * 0.5);
  animGroup.add(frontPillar);
  frontPillarGeo.dispose();

  const leftCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideMargin + 0.012 * S, L.bodyH, L.bayDepth + 0.025 * S, 0.018 * S, 2, L.smoothness));
  const leftCheek = makeMesh('vending_left_cheek', leftCheekGeo, matBody);
  leftCheek.position.set(-L.cabW * 0.5 + (L.sideMargin + 0.012 * S) * 0.5, L.bodyBotY + L.bodyH * 0.5, L.cabD * 0.5 - (L.bayDepth + 0.025 * S) * 0.5);
  animGroup.add(leftCheek);
  leftCheekGeo.dispose();

  const frontSpanW = L.winW + 0.024 * S;
  const topApronH = L.bodyTopY - L.winTopY + 0.012 * S;
  const topApron = makeMesh('vending_front_top_apron', makeRoundedBox(frontSpanW, topApronH, L.bayDepth + 0.02 * S, 0.014 * S, 2, L.smoothness), matBody);
  topApron.position.set(L.winX, L.bodyTopY - topApronH * 0.5, L.cabD * 0.5 - (L.bayDepth + 0.02 * S) * 0.5);
  const midDividerH = L.winBotY - (L.chuteY + L.chuteH * 0.5) + 0.014 * S;
  const midDivider = makeMesh('vending_front_mid_bar', makeRoundedBox(frontSpanW, midDividerH, L.bayDepth + 0.02 * S, 0.012 * S, 2, L.smoothness), matBody);
  midDivider.position.set(L.winX, (L.winBotY + L.chuteY + L.chuteH * 0.5) * 0.5, L.cabD * 0.5 - (L.bayDepth + 0.02 * S) * 0.5);
  const botApronH = (L.chuteY - L.chuteH * 0.5) - L.bodyBotY + 0.014 * S;
  const botApron = makeMesh('vending_front_bot_apron', makeRoundedBox(frontSpanW, botApronH, L.bayDepth + 0.02 * S, 0.012 * S, 2, L.smoothness), matBody);
  botApron.position.set(L.winX, L.bodyBotY + botApronH * 0.5, L.cabD * 0.5 - (L.bayDepth + 0.02 * S) * 0.5);
  animGroup.add(topApron, midDivider, botApron);

  // --- 3. True Recessed Display Bay, Interior Shelves, Coils & Snacks ---
  const displayBayGeo = makeRecessedPanel(L.winW, L.winH, L.bayDepth, 0.032 * S, L.bayDepth - 0.03 * S, 0.012 * S, { upAxis: '+z' });
  const displayBay = markNamedPart(makeMesh('vending_display_bay', displayBayGeo, matTrim));
  displayBay.position.set(L.winX, L.winY, L.cabD * 0.5 - L.bayDepth * 0.5 + 0.008 * S);
  animGroup.add(displayBay);
  displayBayGeo.dispose();

  const innerW = L.winW - 0.072 * S;
  const innerH = L.winH - 0.072 * S;
  const backLinerZ = L.cabD * 0.5 - L.bayDepth + 0.044 * S;
  const backLiner = makeMesh('vending_display_liner', makeRoundedBox(innerW, innerH, 0.014 * S, 0.004 * S, 1, 2.4), matInterior);
  backLiner.position.set(L.winX, L.winY, backLinerZ);
  animGroup.add(backLiner);

  for (const sgn of [-1, 1]) {
    const ledBar = makeMesh(`vending_bay_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, innerH - 0.04 * S, 0.014 * S, 0.005 * S, 1, 2.4), matGlow, false);
    ledBar.position.set(L.winX + sgn * (innerW * 0.5 - 0.012 * S), L.winY, L.cabD * 0.5 - 0.048 * S);
    animGroup.add(ledBar);
  }

  const shelfD = L.bayDepth - 0.085 * S;
  const shelfGeo = makeRoundedBox(innerW - 0.012 * S, 0.016 * S, shelfD, 0.004 * S, 1, 2.4);
  const priceRailGeo = makeRoundedBox(innerW - 0.012 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const coilGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 12);
  const bagGeo = makeRoundedBox(0.082 * S, 0.118 * S, 0.038 * S, 0.016 * S, 2, 2.15);
  const barGeo = makeRoundedBox(0.086 * S, 0.095 * S, 0.032 * S, 0.009 * S, 1, 2.4);
  const canGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.028 * S, 0.012 * S], [0.028 * S, 0.095 * S],
    [0.024 * S, 0.106 * S], [0, 0.106 * S]
  ], 10);

  const snackMats = [matSnackA, matSnackB, matSnackC];
  const tierSpacing = innerH / L.shelfTiers;
  for (let t = 0; t < L.shelfTiers; t++) {
    const sy = L.winBotY + 0.055 * S + t * tierSpacing;
    const shelf = markNamedPart(makeMesh(`vending_shelf_${t + 1}`, shelfGeo, matMetal));
    shelf.position.set(L.winX, sy, backLinerZ + shelfD * 0.5 + 0.008 * S);
    const rail = makeMesh(`vending_price_rail_${t + 1}`, priceRailGeo, matTrim);
    rail.position.set(L.winX, sy + 0.005 * S, backLinerZ + shelfD + 0.008 * S);
    animGroup.add(shelf, rail);

    const colSpan = (innerW - 0.07 * S) / L.colCount;
    for (let c = 0; c < L.colCount; c++) {
      const cx = L.winX - (innerW - 0.07 * S) * 0.5 + colSpan * (c + 0.5);
      const coil = makeMesh(`vending_coil_${t + 1}_${c + 1}`, coilGeo, matMetal, false);
      coil.position.set(cx, sy + 0.032 * S, backLinerZ + shelfD - 0.026 * S);
      animGroup.add(coil);

      const sMat = snackMats[(t + c) % snackMats.length];
      if (t === 0) {
        const can = makeMesh(`vending_can_${t + 1}_${c + 1}`, canGeo, c % 2 === 0 ? matCan : sMat);
        can.position.set(cx, sy + 0.008 * S, backLinerZ + shelfD * 0.54);
        animGroup.add(can);
      } else {
        const itemGeo = (t + c) % 2 === 0 ? bagGeo : barGeo;
        const itemH = (t + c) % 2 === 0 ? 0.118 * S : 0.095 * S;
        const snack = makeMesh(`vending_snack_${t + 1}_${c + 1}`, itemGeo, sMat);
        snack.position.set(cx, sy + 0.008 * S + itemH * 0.5, backLinerZ + shelfD * 0.54);
        snack.rotation.x = -0.10;
        animGroup.add(snack);
      }
    }
  }
  shelfGeo.dispose(); priceRailGeo.dispose(); coilGeo.dispose(); bagGeo.dispose(); barGeo.dispose(); canGeo.dispose();

  const glassMesh = markNamedPart(makeMesh('vending_front_glass', makeRoundedBox(innerW + 0.012 * S, innerH + 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlass, false));
  glassMesh.position.set(L.winX, L.winY, L.cabD * 0.5 - 0.008 * S);
  animGroup.add(glassMesh);

  // --- 4. Payment & Control Column ---
  const ctrlBezelH = L.winH * 0.72;
  const ctrlBezelY = L.winY + L.winH * 0.08;
  const ctrlBezel = markNamedPart(makeMesh('vending_ctrl_bezel', bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, ctrlBezelH, 0.036 * S, 0.012 * S, 2, 2.6)), matTrim));
  ctrlBezel.position.set(L.ctrlX, ctrlBezelY, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(ctrlBezel);

  mountSurfaceDecal('vending_keypad_panel', ctrlBezel, matKeypadDecal, [L.ctrlW * 0.84, ctrlBezelH * 0.54], {
    face: '+z',
    offsetUV: [0, ctrlBezelH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const billSlot = makeMesh('vending_bill_acceptor', makeRecessedPanel(L.ctrlW * 0.66, 0.068 * S, 0.028 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }), matMetal);
  billSlot.position.set(L.ctrlX, ctrlBezelY - ctrlBezelH * 0.24, L.cabD * 0.5 + 0.028 * S);
  const nfcPad = makeMesh('vending_nfc_pad', makeRoundedBox(0.068 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.5), matRubber);
  nfcPad.position.set(L.ctrlX - 0.042 * S, ctrlBezelY - ctrlBezelH * 0.38, L.cabD * 0.5 + 0.028 * S);
  const statusDot = makeMesh('vending_status_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
  statusDot.position.set(L.ctrlX + 0.056 * S, ctrlBezelY - ctrlBezelH * 0.36, L.cabD * 0.5 + 0.032 * S);
  animGroup.add(billSlot, nfcPad, statusDot);

  const coinCupY = L.chuteY + 0.12 * S;
  const coinCup = makeMesh('vending_coin_return_cup', makeRecessedPanel(0.11 * S, 0.11 * S, 0.055 * S, 0.016 * S, 0.042 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
  coinCup.position.set(L.ctrlX, coinCupY, L.cabD * 0.5 - 0.006 * S);
  animGroup.add(coinCup);

  const coinFlapPivot = markNamedPart(mountPivotAtLocal('coin_return_pivot', animGroup, [L.ctrlX, coinCupY + 0.036 * S, L.cabD * 0.5 + 0.020 * S], {
    role: 'coin_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const coinFlapOff = makeOffsetGroup(coinFlapPivot, 'coin_flap_offset', { rot: [openAmount * 0.42, 0, 0] });
  const coinFlap = makeMesh('vending_coin_flap', makeRoundedBox(0.072 * S, 0.062 * S, 0.010 * S, 0.003 * S, 1, 2.4), matMetal);
  coinFlap.position.set(0, -0.032 * S, -0.006 * S);
  coinFlapOff.add(coinFlap);

  // --- 5. Recessed Pickup Chute & Articulated Push-Flap (`flap_pivot`) ---
  const chuteBayGeo = makeRecessedPanel(L.winW, L.chuteH, L.chuteDepth, 0.030 * S, L.chuteDepth - 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const chuteBay = markNamedPart(makeMesh('vending_chute_bay', chuteBayGeo, matTrim));
  chuteBay.position.set(L.winX, L.chuteY, L.cabD * 0.5 - L.chuteDepth * 0.5 + 0.008 * S);
  animGroup.add(chuteBay);
  chuteBayGeo.dispose();

  const flapH = L.chuteH - 0.072 * S;
  const flapW = L.winW - 0.076 * S;
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [L.winX, L.chuteY + L.chuteH * 0.5 - 0.034 * S, L.cabD * 0.5 - 0.004 * S], {
    role: 'chute_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 68] },
    defaultOpenRatio: openAmount
  }));
  const flapOff = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 1.12, 0, 0] });
  const flapDoor = markNamedPart(makeMesh('vending_pickup_flap', bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.018 * S, 0.006 * S, 2, 2.5)), matMetal));
  flapDoor.position.set(0, -flapH * 0.5, -0.010 * S);
  const flapHandle = makeMesh('vending_flap_push_bar', makeRoundedBox(flapW * 0.55, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.5), matRubber);
  flapHandle.position.set(0, -flapH * 0.72, 0.002 * S);
  flapOff.add(flapDoor, flapHandle);

  // --- 6. Illuminated Top Marquee Crown & Roof Exhaust Deck ---
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.02 * S, L.marqueeH, L.cabD + 0.016 * S, 0.026 * S, 2, L.smoothness));
  const marqueeMesh = markNamedPart(makeMesh('vending_top_marquee', marqueeGeo, matTrim));
  marqueeMesh.position.set(0, L.bodyTopY + L.marqueeH * 0.5 - 0.006 * S, 0.004 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const marqueeFace = makeMesh('vending_marquee_frame', makeRoundedBox(L.cabW - 0.08 * S, L.marqueeH * 0.68, 0.022 * S, 0.008 * S, 1, 2.5), matMetal);
  marqueeFace.position.set(0, L.bodyTopY + L.marqueeH * 0.5 - 0.006 * S, L.cabD * 0.5 + 0.014 * S);
  animGroup.add(marqueeFace);

  mountSurfaceDecal('vending_marquee_sign', marqueeFace, matMarqueeDecal, [(L.cabW - 0.12 * S), L.marqueeH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const roofDeck = makeMesh('vending_roof_vent_deck', makeRecessedPanel(L.cabW * 0.62, 0.036 * S, L.cabD * 0.52, 0.032 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
  roofDeck.position.set(0, L.totalH - 0.012 * S, -0.04 * S);
  animGroup.add(roofDeck);
  for (let rv = -2; rv <= 2; rv++) {
    const slat = makeMesh(`vending_roof_slat_${rv + 3}`, makeRoundedBox(L.cabW * 0.50, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.4), matMetal);
    slat.position.set(0, L.totalH - 0.008 * S, -0.04 * S + rv * 0.056 * S);
    animGroup.add(slat);
  }

  // --- 7. Side Panel Reliefs & Protective Bumpers ---
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideRecess = makeMesh(`vending_side_panel_${tag}`, makeRecessedPanel(0.032 * S, L.bodyH * 0.68, L.cabD * 0.68, 0.045 * S, 0.016 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
    sideRecess.position.set(sgn * (L.cabW * 0.5 - 0.006 * S), L.bodyBotY + L.bodyH * 0.52, -0.02 * S);
    const sideBumper = makeMesh(`vending_side_bumper_${tag}`, makeRoundedBox(0.026 * S, 0.052 * S, L.cabD * 0.84, 0.010 * S, 1, 2.5), matRubber);
    sideBumper.position.set(sgn * (L.cabW * 0.5 + 0.006 * S), L.bodyBotY + 0.14 * S, 0);
    animGroup.add(sideRecess, sideBumper);
  }

  // --- 8. Rear Service Panel, Louvers, Power Cable & Wall Bumpers (Back 3/4 Polish) ---
  const rearZ = -L.cabD * 0.5;
  const rearServiceBay = markNamedPart(makeMesh('vending_rear_service_bay', makeRecessedPanel(L.cabW * 0.78, L.bodyH * 0.36, 0.036 * S, 0.034 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' }), matTrim));
  rearServiceBay.position.set(0, L.bodyBotY + L.bodyH * 0.24, rearZ + 0.006 * S);
  animGroup.add(rearServiceBay);

  for (let lv = 0; lv < 5; lv++) {
    const louver = makeMesh(`vending_rear_louver_${lv + 1}`, makeRoundedBox(L.cabW * 0.66, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4), matMetal);
    louver.position.set(0, L.bodyBotY + L.bodyH * 0.13 + lv * 0.088 * S, rearZ - 0.008 * S);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }

  const rearPlate = makeMesh('vending_rear_rating_plate', makeRoundedBox(0.26 * S, 0.19 * S, 0.016 * S, 0.005 * S, 1, 2.4), matMetal);
  rearPlate.position.set(-L.cabW * 0.18, L.bodyBotY + L.bodyH * 0.68, rearZ - 0.006 * S);
  animGroup.add(rearPlate);
  mountSurfaceDecal('vending_rear_plate_decal', rearPlate, matRearPlateDecal, [0.23 * S, 0.165 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cableGeo = makeTaperedTube([
    [L.cabW * 0.22, L.bodyBotY + 0.24 * S, rearZ + 0.008 * S],
    [L.cabW * 0.26, L.bodyBotY + 0.16 * S, rearZ - 0.048 * S],
    [L.cabW * 0.18, L.bodyBotY + 0.08 * S, rearZ - 0.056 * S],
    [L.cabW * 0.14, L.bodyBotY + 0.18 * S, rearZ - 0.038 * S],
    [L.cabW * 0.20, L.bodyBotY + 0.06 * S, rearZ - 0.018 * S]
  ], 0.011 * S, 14, 8);
  const powerCable = makeMesh('vending_rear_power_cable', cableGeo, matRubber);
  animGroup.add(powerCable);
  cableGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`vending_rear_handle_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.36), L.bodyBotY + L.bodyH * 0.56, rearZ - 0.022 * S],
      [sx * (L.cabW * 0.36), L.bodyBotY + L.bodyH * 0.78, rearZ - 0.022 * S],
      0.012 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
    );
    const spacer = makeMesh(`vending_rear_spacer_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.048 * S, 0.012 * S, 1, 2.5), matRubber);
    spacer.position.set(sx * (L.cabW * 0.40), L.bodyBotY + L.bodyH * 0.88, rearZ - 0.020 * S);
    animGroup.add(spacer);
  }

  // --- 9. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [L.winX, L.chuteY - L.chuteH * 0.24, L.cabD * 0.5 - 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.ctrlX - 0.042 * S, ctrlBezelY - ctrlBezelH * 0.38, L.cabD * 0.5 + 0.042 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vending_cabinet',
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