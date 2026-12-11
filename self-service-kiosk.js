// Asset: self_service_kiosk | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Ergonomic retail touchscreen ordering kiosk with NFC terminal, receipt printer,
// sliding paper-roll maintenance drawer, and outward-swinging rear service bay.

export const meta = {
  id: 'self_service_kiosk',
  name: 'Self-Service Kiosk',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_terminal',
    'openable_drawer',
    'service_panel',
    'customizable_colorway'
  ],
  sceneTags: ['kiosk', 'retail', 'self_service', 'touchscreen', 'pos', 'commercial', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front ergonomic shelf for resting a shopping basket, coffee cup, or bag',
    interior_socket: 'Inside sliding maintenance drawer for spare receipt paper rolls or tools',
    slot_1: 'Right-hand payment deck anchor for contactless card or mobile tap interaction'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_cafe',
      options: ['pearl_cafe', 'obsidian_tech', 'mint_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.65,
      max: 2.05,
      step: 0.05
    },
    hasTopHeader: {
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
      label: 'Pearl Cafe Kiosk',
      values: { colorway: 'pearl_cafe', accentColor: '', kioskHeight: 1.85, hasTopHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Terminal',
      values: { colorway: 'mint_bistro', accentColor: '', kioskHeight: 1.65, hasTopHeader: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Obsidian Service Mode',
      values: { colorway: 'obsidian_tech', accentColor: '', kioskHeight: 2.05, hasTopHeader: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Express Kiosk',
      values: { colorway: 'obsidian_tech', accentColor: '#00E5FF', kioskHeight: 1.90, hasTopHeader: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Headerless Open Drawer',
      values: { colorway: 'pearl_cafe', accentColor: '#FF9E2C', kioskHeight: 1.75, hasTopHeader: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pos_checkout_counter',
    'smart_vending_machine',
    'digital_menu_stand',
    'contactless_card_reader'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_cafe', 'obsidian_tech', 'mint_bistro'], 'pearl_cafe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.65, 2.05, 1.85);
  const hasTopHeader = options.hasTopHeader !== undefined ? Boolean(options.hasTopHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasTopHeader, openAmount, nightMode, scale: S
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
    pearl_cafe: {
      body: '#F2EFE9',
      trim: '#B8C4D0',
      dark: '#323842',
      shelf: '#D9C7B0',
      rubber: '#2B3038',
      glow: '#FF9E2C',
      uiBg: '#1C2430',
      uiCard: '#2F6FD6'
    },
    obsidian_tech: {
      body: '#353C47',
      trim: '#C2CDD8',
      dark: '#22262E',
      shelf: '#4A5260',
      rubber: '#1E2229',
      glow: '#00E5FF',
      uiBg: '#121924',
      uiCard: '#00B8D4'
    },
    mint_bistro: {
      body: '#D8EBE4',
      trim: '#D4A24C',
      dark: '#2E403B',
      shelf: '#9C6B3F',
      rubber: '#2A3330',
      glow: '#3FB950',
      uiBg: '#182B26',
      uiCard: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_cafe;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const footH = 0.018 * S;
  const plinthW = 0.72 * S;
  const plinthH = 0.082 * S;
  const plinthD = 0.62 * S;
  const bodyW = 0.58 * S;
  const bodyD = 0.28 * S;
  const bodyZ = -0.04 * S;
  const bodyFrontZ = bodyZ + bodyD * 0.5;
  const bodyBackZ = bodyZ - bodyD * 0.5;
  const bodyBotY = footH + plinthH - 0.010 * S;
  const bodyTopY = (hasTopHeader ? kioskHeight - 0.24 : kioskHeight) * S;
  const bodyH = bodyTopY - bodyBotY;

  const shelfY = 0.80 * S;
  const shelfW = bodyW + 0.04 * S;
  const shelfH = 0.036 * S;
  const shelfD = 0.24 * S;

  const screenFrameW = 0.48 * S;
  const screenFrameH = Math.min(0.68 * S, Math.max(0.50 * S, bodyTopY - shelfY - 0.30 * S));
  const screenFrameD = 0.046 * S;
  const screenCenterY = bodyTopY - screenFrameH * 0.5 - 0.08 * S;
  const screenInnerW = screenFrameW - 0.076 * S;
  const screenInnerH = screenFrameH - 0.076 * S;

  const drawerW = 0.38 * S;
  const drawerH = 0.17 * S;
  const drawerD = 0.20 * S;
  const drawerY = 0.48 * S;
  const drawerStroke = 0.16 * S;

  const rearBayW = 0.36 * S;
  const rearBayH = 0.44 * S;
  const rearBayY = 0.44 * S;
  const rearDoorW = rearBayW - 0.02 * S;
  const rearDoorH = rearBayH - 0.02 * S;

  const headerW = 0.56 * S;
  const headerH = 0.15 * S;
  const headerD = 0.072 * S;
  const headerY = bodyTopY + 0.15 * S;

  const L = strictLayout({
    S, smoothVal, hasTopHeader,
    footH, plinthW, plinthH, plinthD,
    bodyW, bodyD, bodyZ, bodyFrontZ, bodyBackZ, bodyBotY, bodyTopY, bodyH,
    shelfY, shelfW, shelfH, shelfD,
    screenFrameW, screenFrameH, screenFrameD, screenCenterY, screenInnerW, screenInnerH,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    rearBayW, rearBayH, rearBayY, rearDoorW, rearDoorH,
    headerW, headerH, headerD, headerY
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_kiosk_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.48, metalness: 0.22, microKind: 'panel_lines'
  });
  const matShelf = makeMat('mat_kiosk_shelf', 'wood_natural', {
    color: pal.shelf, roughness: 0.68, metalness: 0.04
  });
  const matRubber = makeMat('mat_kiosk_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#FFFDF7', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.uiBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(0, 0, w, 74);
    ctx2d.fillStyle = '#14181F';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SELF-SERVICE ORDER', w * 0.5, 38, w - 32);

    const cardColors = [pal.uiCard, '#D4A24C', '#C93B4B', '#3B8C5A'];
    const labels = ['COMBO MEAL', 'COFFEE BAR', 'FRESH BAKERY', 'EXPRESS PAY'];
    const padX = 24;
    const gap = 18;
    const cardW = (w - padX * 2 - gap) * 0.5;
    const cardH = 148;
    for (let i = 0; i < 4; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = padX + col * (cardW + gap);
      const cy = 104 + row * (cardH + gap);
      ctx2d.fillStyle = '#252E3C';
      ctx2d.fillRect(cx, cy, cardW, cardH);
      ctx2d.fillStyle = cardColors[i];
      ctx2d.fillRect(cx + 12, cy + 12, cardW - 24, 78);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(labels[i], cx + cardW * 0.5, cy + 118, cardW - 20);
    }

    ctx2d.fillStyle = '#252E3C';
    ctx2d.fillRect(padX, 456, w - padX * 2, 72);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('SCAN QR OR TAP CARD BELOW', w * 0.5, 492, w - 64);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(padX, 550, w - padX * 2, 72);
    ctx2d.fillStyle = '#14181F';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('START ORDER', w * 0.5, 586, w - 64);
  }, {
    width: 512, height: 640, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.65
  });

  const matHeaderDecal = makeCanvasDecal('mat_kiosk_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDER HERE', w * 0.5, h * 0.5, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
  });

  const matPosDecal = makeCanvasDecal('mat_kiosk_pos_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAP NFC', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('READY', w * 0.5, h * 0.68, w - 24);
  }, {
    width: 256, height: 160, roughness: 0.18, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.60 : 0.16,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.60
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_cafe;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_dark) matByName.mat_kiosk_dark.color.set(p.dark);
    if (matByName.mat_kiosk_shelf) matByName.mat_kiosk_shelf.color.set(p.shelf);
    if (matByName.mat_kiosk_rubber) matByName.mat_kiosk_rubber.color.set(p.rubber);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_kiosk_glow, gHex, 1.55);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.65);
    }
    if (matByName.mat_kiosk_header_sign) {
      setDayEmissive(matByName.mat_kiosk_header_sign, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_kiosk_header_sign, '#FFFFFF', 0.55);
    }
    if (matByName.mat_kiosk_pos_screen) {
      setDayEmissive(matByName.mat_kiosk_pos_screen, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_kiosk_pos_screen, '#FFFFFF', 0.60);
    }
  });

  // 1. Floor Plinth & Anti-Slip Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, L.footH * 0.7], [0.032 * S, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kiosk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.08 * S), 0, sz * (L.plinthD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothVal, 0.96));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.028 * S, 0.016 * S, L.plinthD - 0.028 * S, 0.006 * S, 1, 2.5));
  const plinthTrim = makeMesh('kiosk_plinth_trim', plinthTrimGeo, matTrim);
  plinthTrim.position.set(0, L.footH + L.plinthH + 0.005 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  // 2. Main Sculpted Kiosk Column & Side Trim Rails
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, 3, L.smoothVal, 0.97);
  const bodyMesh = markNamedPart(makeMesh('kiosk_body_column', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.bodyZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH - 0.08 * S, L.bodyD * 0.62, 0.008 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`kiosk_side_rail_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    rail.position.set(sgn * (L.bodyW * 0.5 + 0.006 * S), L.bodyBotY + L.bodyH * 0.5, L.bodyZ);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, 0.026 * S, L.bodyD - 0.03 * S, 0.010 * S, 2, 2.4));
  const topCap = markNamedPart(makeMesh('kiosk_top_cap', topCapGeo, matDark));
  topCap.position.set(0, L.bodyTopY + 0.008 * S, L.bodyZ);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // 3. Recessed Touchscreen Assembly (+Z Face)
  const screenFrameGeo = makeRecessedPanel(L.screenFrameW, L.screenFrameH, L.screenFrameD, 0.034 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const screenFrame = markNamedPart(makeMesh('kiosk_screen_frame', screenFrameGeo, matDark));
  screenFrame.position.set(0, L.screenCenterY, L.bodyFrontZ + L.screenFrameD * 0.5 - 0.008 * S);
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  const screenDisplayGeo = makeRoundedBox(L.screenInnerW, L.screenInnerH, 0.012 * S, 0.003 * S, 1, 2.4);
  const screenDisplay = markNamedPart(makeMesh('kiosk_screen_display', screenDisplayGeo, matDark));
  screenDisplay.position.set(0, L.screenCenterY, L.bodyFrontZ + L.screenFrameD - 0.026 * S);
  animGroup.add(screenDisplay);
  screenDisplayGeo.dispose();

  mountSurfaceDecal('kiosk_ui_decal', screenDisplay, matScreenDecal, [L.screenInnerW * 0.98, L.screenInnerH * 0.98], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenInnerW + 0.010 * S, L.screenInnerH + 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenCenterY, L.bodyFrontZ + L.screenFrameD - 0.010 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Camera lens & top bezel status LED
  const camGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0, 0.008 * S]], 10);
  const camLens = makeMesh('kiosk_front_camera', camGeo, matTrim);
  camLens.rotation.x = Math.PI * 0.5;
  camLens.position.set(0, L.screenCenterY + L.screenFrameH * 0.5 - 0.017 * S, L.bodyFrontZ + L.screenFrameD - 0.006 * S);
  const statusBar = makeMesh('kiosk_status_led_bar', makeRoundedBox(0.14 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.4), matGlow, false);
  statusBar.position.set(0, L.screenCenterY + L.screenFrameH * 0.5 + 0.022 * S, L.bodyFrontZ + 0.008 * S);
  animGroup.add(camLens, statusBar);
  camGeo.dispose();

  // 4. Front Hardware Strip (QR Scanner & Thermal Receipt Printer)
  const hwStripY = L.shelfY + 0.105 * S;
  const hwBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.08 * S, 0.13 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const hwBar = markNamedPart(makeMesh('kiosk_hardware_strip', hwBarGeo, matDark));
  hwBar.position.set(0, hwStripY, L.bodyFrontZ + 0.010 * S);
  animGroup.add(hwBar);
  hwBarGeo.dispose();

  // Left: QR/Barcode Scanner Window
  const scannerX = -0.14 * S;
  const scannerBayGeo = makeRecessedPanel(0.11 * S, 0.075 * S, 0.024 * S, 0.012 * S, 0.016 * S, 0.004 * S, { upAxis: '+z' });
  const scannerBay = markNamedPart(makeMesh('kiosk_qr_scanner', scannerBayGeo, matTrim));
  scannerBay.position.set(scannerX, hwStripY, L.bodyFrontZ + 0.028 * S);
  const scannerLed = makeMesh('kiosk_scanner_laser', makeRoundedBox(0.068 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
  scannerLed.position.set(scannerX, hwStripY, L.bodyFrontZ + 0.028 * S);
  animGroup.add(scannerBay, scannerLed);
  scannerBayGeo.dispose();

  // Center-Right: Thermal Receipt Printer Slot & Receipt Tongue
  const printerX = 0.05 * S;
  const printerBezelGeo = makeRecessedPanel(0.13 * S, 0.062 * S, 0.022 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const printerBezel = markNamedPart(makeMesh('kiosk_receipt_printer', printerBezelGeo, matTrim));
  printerBezel.position.set(printerX, hwStripY, L.bodyFrontZ + 0.028 * S);
  const receiptGeo = makeRoundedBox(0.078 * S, 0.065 * S, 0.004 * S, 0.001 * S, 1, 2.4);
  const receiptMesh = makeMesh('kiosk_receipt_stub', receiptGeo, matPaper);
  receiptMesh.position.set(printerX, hwStripY - 0.024 * S, L.bodyFrontZ + 0.048 * S);
  receiptMesh.rotation.x = 0.42;
  animGroup.add(printerBezel, receiptMesh);
  printerBezelGeo.dispose();
  receiptGeo.dispose();

  // 5. Ergonomic Payment & Bag Shelf (y = 0.80 m) + Asymmetric NFC Terminal
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.014 * S, 2, L.smoothVal));
  const shelfMesh = markNamedPart(makeMesh('kiosk_front_shelf', shelfGeo, matShelf));
  shelfMesh.position.set(0, L.shelfY - L.shelfH * 0.5, L.bodyFrontZ + L.shelfD * 0.5 - 0.016 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `kiosk_shelf_gusset_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.bodyW * 0.36), L.shelfY - 0.14 * S, L.bodyFrontZ - 0.01 * S],
      [sgn * (L.bodyW * 0.36), L.shelfY - L.shelfH * 0.6, L.bodyFrontZ + L.shelfD * 0.72],
      0.014 * S,
      matTrim,
      { parent: animGroup, embed: 0.015 * S }
    );
  }

  // Asymmetric Right-Side NFC / Card Reader Terminal (-X is viewer-right when facing +Z)
  const posX = -L.shelfW * 0.32;
  const posZ = L.bodyFrontZ + L.shelfD * 0.48;
  const posBaseGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const posBase = makeMesh('kiosk_pos_base', posBaseGeo, matDark);
  posBase.position.set(posX, L.shelfY - 0.004 * S, posZ);
  animGroup.add(posBase);
  posBaseGeo.dispose();

  makeStrutBetween('kiosk_pos_neck', [posX, L.shelfY + 0.010 * S, posZ], [posX, L.shelfY + 0.085 * S, posZ - 0.015 * S], 0.013 * S, matTrim, { parent: animGroup });

  const posGroup = makeOffsetGroup(animGroup, 'kiosk_pos_head_group', {
    rot: [-0.55, 0.22, 0],
    pos: [posX, L.shelfY + 0.105 * S, posZ - 0.008 * S]
  });
  const posBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.034 * S, 0.155 * S, 0.010 * S, 2, 2.5));
  const posBody = markNamedPart(makeMesh('kiosk_nfc_terminal', posBodyGeo, matDark));
  posGroup.add(posBody);
  posBodyGeo.dispose();

  mountSurfaceDecal('kiosk_pos_screen_decal', posBody, matPosDecal, [0.072 * S, 0.052 * S], {
    face: '+y', offsetUV: [0, 0.032 * S], surfaceOffset: 0.003 * S, parent: posGroup
  });

  const nfcStrip = makeMesh('kiosk_nfc_glow_strip', makeRoundedBox(0.062 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4), matGlow, false);
  nfcStrip.position.set(0, 0.018 * S, -0.056 * S);
  const keypadPlate = makeMesh('kiosk_pos_keypad', makeRoundedBox(0.066 * S, 0.006 * S, 0.054 * S, 0.002 * S, 1, 2.4), matTrim);
  keypadPlate.position.set(0, 0.016 * S, 0.038 * S);
  posGroup.add(nfcStrip, keypadPlate);

  // 6. Sliding Paper-Roll Maintenance Drawer (Prismatic Slide)
  const drawerBayGeo = makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.044 * S, 0.042 * S, 0.022 * S, 0.030 * S, 0.006 * S, { upAxis: '+z' });
  const drawerBay = markNamedPart(makeMesh('kiosk_drawer_bay', drawerBayGeo, matDark));
  drawerBay.position.set(0, L.drawerY, L.bodyFrontZ + 0.012 * S);
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_paper_pivot', animGroup, [0, L.drawerY, L.bodyFrontZ + 0.016 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_paper_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('kiosk_paper_drawer_box', drawerBoxGeo, matDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  // Spare Thermal Paper Roll inside Drawer Cavity
  const rRoll = 0.042 * S;
  const rollGeo = makeLatheProfile([
    [0, -0.045 * S], [rRoll, -0.045 * S], [rRoll, 0.045 * S], [0, 0.045 * S]
  ], 14);
  const paperRoll = markNamedPart(makeMesh('kiosk_spare_paper_roll', rollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(-0.06 * S, -0.012 * S, -L.drawerD * 0.5);
  const rollCore = makeMesh('kiosk_paper_roll_core', makeLatheProfile([[0, -0.048 * S], [0.014 * S, -0.048 * S], [0.014 * S, 0.048 * S], [0, 0.048 * S]], 10), matDark);
  rollCore.rotation.z = Math.PI * 0.5;
  rollCore.position.set(-0.06 * S, -0.012 * S, -L.drawerD * 0.5);
  drawerOff.add(paperRoll, rollCore);
  rollGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const drawerFront = markNamedPart(makeMesh('kiosk_drawer_front', drawerFrontGeo, matBody));
  drawerFront.position.set(0, 0, 0.012 * S);
  const drawerPull = makeMesh('kiosk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matTrim);
  drawerPull.position.set(0, 0.028 * S, 0.028 * S);
  drawerOff.add(drawerFront, drawerPull);
  drawerFrontGeo.dispose();

  // 7. Rear -Z Detail: Cooling Louvers, Cable Grommet & Outward-Swinging Service Door
  const ventPanelGeo = makeRoundedBox(0.38 * S, 0.24 * S, 0.018 * S, 0.008 * S, 1, 2.4);
  const ventPanel = markNamedPart(makeMesh('kiosk_rear_vent_frame', ventPanelGeo, matDark));
  ventPanel.position.set(0, L.screenCenterY, L.bodyBackZ - 0.005 * S);
  animGroup.add(ventPanel);
  ventPanelGeo.dispose();

  const louverGeo = makeRoundedBox(0.32 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`kiosk_rear_louver_${i + 1}`, louverGeo, matTrim);
    slat.position.set(0, L.screenCenterY + (i - 2) * 0.036 * S, L.bodyBackZ - 0.014 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Lower Rear Recessed Service Bay (-Z)
  const rearBayGeo = makeRecessedPanel(L.rearBayW, L.rearBayH, 0.040 * S, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('kiosk_rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.rearBayY, L.bodyBackZ - 0.010 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // Internal PSU Module & Status LED inside Recessed Rear Service Bay
  const psuMesh = makeMesh('kiosk_internal_psu', makeRoundedBox(0.22 * S, 0.16 * S, 0.018 * S, 0.005 * S, 1, 2.4), matTrim);
  psuMesh.position.set(0, L.rearBayY + 0.05 * S, L.bodyBackZ - 0.006 * S);
  const psuLed = makeMesh('kiosk_psu_status_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
  psuLed.position.set(0.07 * S, L.rearBayY + 0.08 * S, L.bodyBackZ - 0.016 * S);
  animGroup.add(psuMesh, psuLed);

  // Rear Service Door hinged on -X edge, swings OUTWARD toward -Z via +Y rotation
  const rearDoorPivot = markNamedPart(mountPivotAtLocal('door_rear_pivot', animGroup, [-L.rearDoorW * 0.5, L.rearBayY, L.bodyBackZ - 0.028 * S], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const rearDoorOff = makeOffsetGroup(rearDoorPivot, 'door_rear_offset', {
    rot: [0, openAmount * 1.45, 0]
  });
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.018 * S, 0.006 * S, 2, 2.5));
  const rearDoorMesh = markNamedPart(makeMesh('kiosk_rear_service_door', rearDoorGeo, matBody));
  rearDoorMesh.position.set(L.rearDoorW * 0.5, 0, -0.009 * S);
  const rearLock = makeMesh('kiosk_rear_door_lock', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0, 0.014 * S]], 10), matTrim);
  rearLock.rotation.x = -Math.PI * 0.5;
  rearLock.position.set(L.rearDoorW - 0.042 * S, 0, -0.016 * S);
  rearDoorOff.add(rearDoorMesh, rearLock);
  rearDoorGeo.dispose();

  // Rear Power Cable Grommet at Plinth
  const grommetGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const grommet = makeMesh('kiosk_rear_cable_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  // 8. Optional Illuminated Top Header Sign (Structure Knob)
  if (L.hasTopHeader) {
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `kiosk_header_post_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * 0.17 * S, L.bodyTopY, L.bodyZ],
        [sgn * 0.17 * S, L.headerY - L.headerH * 0.35, L.bodyZ],
        0.016 * S,
        matTrim,
        { parent: animGroup, embed: 0.015 * S }
      );
    }
    const headerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.headerW * 0.5, -L.headerH * 0.5],
        [L.headerW * 0.5, -L.headerH * 0.5],
        [L.headerW * 0.46, L.headerH * 0.5],
        [-L.headerW * 0.46, L.headerH * 0.5]
      ],
      L.headerD, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }
    ));
    const headerMesh = markNamedPart(makeMesh('kiosk_top_header', headerGeo, matDark));
    headerMesh.position.set(0, L.headerY, L.bodyZ);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    mountSurfaceDecal('kiosk_header_sign_decal', headerMesh, matHeaderDecal, [L.headerW * 0.84, L.headerH * 0.72], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const headerGlow = makeMesh('kiosk_header_beacon', makeRoundedBox(L.headerW * 0.76, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4), matGlow, false);
    headerGlow.position.set(0, L.headerY + L.headerH * 0.5 + 0.010 * S, L.bodyZ);
    animGroup.add(headerGlow);
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0.08 * S, L.shelfY, L.bodyFrontZ + L.shelfD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0.05 * S, -0.02 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', posGroup, [0, 0.024 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, bodyMesh, shelfMesh], {
    name: 'col_kiosk_main',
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