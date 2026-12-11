// Asset: emv_chip_card_terminal | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Commercial-grade EMV chip & NFC contactless payment terminal with optional charging dock, inserted chip card, and receipt stub.
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Shading: hybrid

export const meta = {
  id: 'emv_chip_card_terminal',
  name: 'EMV Chip Card Terminal',
  pack: 'fintech_business',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'fintech_hardware', 'payment_terminal', 'customizable_colorway'],
  sceneTags: ['fintech', 'payment', 'emv', 'pos', 'terminal', 'card', 'nfc', 'showcase', 'saas'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating anchor above the terminal NFC hood for price callouts, transaction badges, or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_fintech',
      options: ['obsidian_fintech', 'pearl_pos', 'cobalt_bank']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInsertedCard: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Countertop Terminal',
      values: {
        colorway: 'obsidian_fintech',
        accentColor: '',
        terminalDepth: 0.26,
        hasChargingDock: true,
        hasInsertedCard: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Slim Pearl Handheld',
      values: {
        colorway: 'pearl_pos',
        accentColor: '',
        terminalDepth: 0.20,
        hasChargingDock: false,
        hasInsertedCard: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Bank POS Station',
      values: {
        colorway: 'cobalt_bank',
        accentColor: '',
        terminalDepth: 0.34,
        hasChargingDock: true,
        hasInsertedCard: true,
        nightMode: false,
        scale: 1.18
      }
    },
    night_or_state: {
      label: 'Night Active Checkout',
      values: {
        colorway: 'obsidian_fintech',
        accentColor: '#00E5FF',
        terminalDepth: 0.28,
        hasChargingDock: true,
        hasInsertedCard: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Pearl Mobile Card Tap',
      values: {
        colorway: 'pearl_pos',
        accentColor: '#3FB950',
        terminalDepth: 0.24,
        hasChargingDock: false,
        hasInsertedCard: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'contactless_smart_card',
    'countertop_qr_standee',
    'thermal_receipt_printer',
    'fintech_vault_badge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_fintech', 'pearl_pos', 'cobalt_bank'], 'obsidian_fintech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalDepth = clamp(options.terminalDepth, 0.20, 0.34, 0.26);
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const hasInsertedCard = options.hasInsertedCard !== undefined ? Boolean(options.hasInsertedCard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    terminalDepth,
    hasChargingDock,
    hasInsertedCard,
    nightMode,
    scale: S
  });

  const PALETTES = {
    obsidian_fintech: {
      body: '#2C323D',
      trim: '#1E232B',
      rubber: '#23272F',
      metal: '#B8C4D0',
      gold: '#D4A24C',
      card: '#1D5FD6',
      glow: '#00E5FF',
      paper: '#F4F1EA'
    },
    pearl_pos: {
      body: '#E8EEF5',
      trim: '#4A5568',
      rubber: '#343B46',
      metal: '#C2CDD8',
      gold: '#D4A24C',
      card: '#2E8B57',
      glow: '#3FB950',
      paper: '#FAF8F3'
    },
    cobalt_bank: {
      body: '#2658B8',
      trim: '#1A2D52',
      rubber: '#202632',
      metal: '#CFD9E6',
      gold: '#E5B44B',
      card: '#1F2937',
      glow: '#FF9E2C',
      paper: '#F6F4EE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_fintech;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const bodyW = 0.56 * S;
  const bodyH = 0.96 * S;
  const bodyD = terminalDepth * S;
  const dockW = 0.72 * S;
  const dockH = 0.13 * S;
  const dockD = 0.62 * S;
  const screenW = bodyW * 0.82;
  const screenH = bodyH * 0.30;
  const keypadW = bodyW * 0.80;
  const keypadH = bodyH * 0.36;
  const cardW = 0.32 * S;
  const cardH = 0.28 * S;
  const tiltRad = -0.34;
  const bodyCenterY = hasChargingDock ? (dockH + 0.54 * S) : (0.50 * S);
  const bodyCenterZ = hasChargingDock ? (0.02 * S) : 0;

  const L = strictLayout({
    S,
    bodyW,
    bodyH,
    bodyD,
    dockW,
    dockH,
    dockD,
    screenW,
    screenH,
    keypadW,
    keypadH,
    cardW,
    cardH,
    tiltRad,
    bodyCenterY,
    bodyCenterZ,
    hasChargingDock,
    hasInsertedCard
  });

  const matBody = makeMat('mat_emv_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.12,
    hdrClearcoat: 0.55,
    hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_emv_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.08
  });
  const matRubber = makeMat('mat_emv_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_emv_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_emv_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCard = makeMat('mat_emv_card', 'cloth_accent', {
    color: pal.card,
    roughness: 0.26,
    metalness: 0.14,
    hdrClearcoat: 0.70
  });
  const matPaper = makeMat('mat_emv_paper', 'primary_surface', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.01
  });
  const matGlass = makeMat('mat_emv_glass', 'glass_clear', {
    color: '#D8EEFF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const matKeyRed = makeMat('mat_emv_key_red', 'cloth_accent', {
    color: '#D9383A',
    roughness: 0.52,
    metalness: 0.04
  });
  const matKeyAmber = makeMat('mat_emv_key_amber', 'cloth_accent', {
    color: '#E69F24',
    roughness: 0.52,
    metalness: 0.04
  });
  const matKeyGreen = makeMat('mat_emv_key_green', 'cloth_accent', {
    color: '#2EA043',
    roughness: 0.52,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_emv_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_emv_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1522';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#18263C';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(0, 56, w, 4);
    ctx2d.fillStyle = '#E8F2FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EMV PAY · ONLINE', 22, 38, w - 44);
    ctx2d.fillStyle = '#9FB3CC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TOTAL AMOUNT', 24, 108, w - 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('$ 48.50', 22, 182, w - 44);
    ctx2d.fillStyle = '#153429';
    ctx2d.fillRect(22, 224, w - 44, 58);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 224, w - 44, 58);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TAP OR INSERT CHIP', 46, 262, w - 92);
  }, {
    width: 512,
    height: 320,
    roughness: 0.18,
    metalness: 0.04,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matNfcDecal = makeCanvasDecal('mat_emv_nfc_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6F4FF';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    const cx = w * 0.42;
    const cy = h * 0.50;
    for (const [idx, rad] of [24, 46, 68, 90].entries()) {
      ctx2d.beginPath();
      ctx2d.arc(cx - 24, cy, rad, -0.58, 0.58);
      ctx2d.stroke();
      if (idx === 0) {
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx - 26, cy, 8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.fillStyle = '#C7D6EA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NFC', w * 0.62, h * 0.60, w * 0.34);
  }, {
    width: 384,
    height: 160,
    roughness: 0.22,
    metalness: 0.05,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearLabelDecal = makeCanvasDecal('mat_emv_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B778C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EMVCo L1/L2 · PCI PTS', 26, 56, w - 52);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('MODEL: OP3D-POS900  5V 2A', 26, 96, w - 52);
    ctx2d.fillStyle = '#CBD5E1';
    for (let i = 0; i < 22; i++) {
      const bw = (i % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(26 + i * 14, 118, bw, 46);
    }
  }, { width: 384, height: 192, roughness: 0.56, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_fintech;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_emv_body) matByName.mat_emv_body.color.set(p.body);
    if (matByName.mat_emv_trim) matByName.mat_emv_trim.color.set(p.trim);
    if (matByName.mat_emv_rubber) matByName.mat_emv_rubber.color.set(p.rubber);
    if (matByName.mat_emv_metal) matByName.mat_emv_metal.color.set(p.metal);
    if (matByName.mat_emv_gold) matByName.mat_emv_gold.color.set(p.gold);
    if (matByName.mat_emv_card) matByName.mat_emv_card.color.set(p.card);
    if (matByName.mat_emv_glow) {
      matByName.mat_emv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_emv_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_emv_glow, gHex, 1.55);
    }
    if (matByName.mat_emv_screen_decal) {
      setDayEmissive(matByName.mat_emv_screen_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_emv_screen_decal, gHex, 1.35);
    }
    if (matByName.mat_emv_nfc_decal) {
      setDayEmissive(matByName.mat_emv_nfc_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_emv_nfc_decal, gHex, 1.15);
    }
    if (matByName.mat_emv_dock_plaque) {
      setDayEmissive(matByName.mat_emv_dock_plaque, gHex, 0.26);
      setNightEmissive(matByName.mat_emv_dock_plaque, gHex, 1.25);
    }
  });

  if (L.hasChargingDock) {
    const dockPlinthGeo = makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, 2.6);
    const dockPlinth = markNamedPart(makeMesh('emv_dock_plinth', dockPlinthGeo, matRubber));
    dockPlinth.position.set(0, L.dockH * 0.5 + 0.018 * S, 0);
    animGroup.add(dockPlinth);
    dockPlinthGeo.dispose();

    const dockTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW + 0.016 * S, 0.024 * S, L.dockD + 0.016 * S, 0.012 * S, 2, roleProfile.smoothness));
    const dockTrim = makeMesh('emv_dock_rim_trim', dockTrimGeo, matMetal);
    dockTrim.position.set(0, L.dockH + 0.012 * S, 0);
    animGroup.add(dockTrim);
    dockTrimGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`emv_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.dockW * 0.39), 0.013 * S, sz * (L.dockD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleNeckGeo = makeRoundedBox(0.24 * S, 0.36 * S, 0.22 * S, 0.036 * S, 2, 2.5);
    const cradleNeck = markNamedPart(makeMesh('emv_dock_cradle_neck', cradleNeckGeo, matTrim));
    cradleNeck.position.set(0, L.dockH + 0.18 * S, -0.06 * S);
    cradleNeck.rotation.x = 0.22;
    animGroup.add(cradleNeck);
    cradleNeckGeo.dispose();

    const cradleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.042 * S, 0.28 * S, 0.016 * S, 2, roleProfile.smoothness));
    const cradleCollar = makeMesh('emv_dock_cradle_collar', cradleCollarGeo, matMetal);
    cradleCollar.position.set(0, L.dockH + 0.032 * S, -0.05 * S);
    animGroup.add(cradleCollar);
    cradleCollarGeo.dispose();

    const plaqueHousingGeo = makeRoundedBox(0.34 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6);
    const plaqueHousing = markNamedPart(makeMesh('emv_dock_plaque_bezel', plaqueHousingGeo, matMetal));
    mountOnBounds(plaqueHousing, dockPlinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueHousingGeo.dispose();

    const matDockPlaque = makeCanvasDecal('mat_emv_dock_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('EMV · NFC READY', 42, 92, w - 84);
    }, {
      width: 512,
      height: 144,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.26,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('emv_dock_plaque_face', plaqueHousing, matDockPlaque, [0.29 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const portBayGeo = makeRecessedPanel(0.28 * S, 0.072 * S, 0.036 * S, 0.016 * S, 0.014 * S, 0.005 * S, { face: '-z' });
    const portBay = makeMesh('emv_dock_rear_ports', portBayGeo, matTrim);
    portBay.position.set(0, L.dockH * 0.55 + 0.018 * S, -L.dockD * 0.5 - 0.002 * S);
    animGroup.add(portBay);
    portBayGeo.dispose();

    const dockLed = makeMesh('emv_dock_status_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
    dockLed.position.set(0.11 * S, L.dockH * 0.55 + 0.018 * S, -L.dockD * 0.5 - 0.016 * S);
    animGroup.add(dockLed);
  }

  const terminalGroup = makeGroup('terminal_body_group');
  terminalGroup.position.set(0, L.bodyCenterY, L.bodyCenterZ);
  terminalGroup.rotation.x = L.tiltRad;
  animGroup.add(terminalGroup);

  const mainShellGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.064 * S, 3, 2.6);
  const mainShell = markNamedPart(makeMesh('emv_terminal_chassis', mainShellGeo, matBody));
  terminalGroup.add(mainShell);
  mainShellGeo.dispose();

  const printerHoodGeo = makeRoundedBox(L.bodyW * 0.92, L.bodyH * 0.28, L.bodyD * 0.88, 0.068 * S, 3, 2.5);
  const printerHood = markNamedPart(makeMesh('emv_printer_hood', printerHoodGeo, matBody));
  printerHood.position.set(0, L.bodyH * 0.34, -L.bodyD * 0.22);
  terminalGroup.add(printerHood);
  printerHoodGeo.dispose();

  if (!L.hasChargingDock) {
    const wedgeBaseGeo = makeRoundedBox(L.bodyW * 0.84, L.bodyH * 0.22, L.bodyD * 0.86, 0.044 * S, 2, 2.5);
    const wedgeBase = markNamedPart(makeMesh('emv_standalone_heel', wedgeBaseGeo, matRubber));
    wedgeBase.position.set(0, -L.bodyH * 0.36, -L.bodyD * 0.20);
    terminalGroup.add(wedgeBase);
    wedgeBaseGeo.dispose();
  }

  const sideGripGeo = makeRoundedBox(0.036 * S, L.bodyH * 0.68, L.bodyD * 0.56, 0.014 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`emv_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matRubber);
    grip.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), -L.bodyH * 0.06, 0);
    terminalGroup.add(grip);
  }
  sideGripGeo.dispose();

  const magRailGeo = makeRecessedPanel(0.044 * S, L.bodyH * 0.52, 0.064 * S, 0.012 * S, 0.022 * S, 0.005 * S, { upAxis: '-x' });
  const magRail = markNamedPart(makeMesh('emv_magstripe_channel', magRailGeo, matTrim));
  magRail.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyH * 0.10, L.bodyD * 0.14);
  terminalGroup.add(magRail);
  magRailGeo.dispose();

  const nfcDomeGeo = makeRoundedBox(L.bodyW * 0.78, 0.125 * S, 0.028 * S, 0.014 * S, 2, 2.6);
  const nfcDome = markNamedPart(makeMesh('emv_nfc_reader_pad', nfcDomeGeo, matTrim));
  nfcDome.position.set(0, L.bodyH * 0.39, L.bodyD * 0.5 - 0.002 * S);
  terminalGroup.add(nfcDome);
  nfcDomeGeo.dispose();

  mountSurfaceDecal('emv_nfc_icon_face', nfcDome, matNfcDecal, [L.bodyW * 0.54, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: terminalGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [idx, lx] of [-0.105, -0.035, 0.035, 0.105].entries()) {
    const led = makeMesh(`emv_nfc_led_${idx + 1}`, ledGeo, idx === 0 ? matGlow : matMetal, false);
    led.position.set(lx * S, L.bodyH * 0.455, L.bodyD * 0.5 + 0.008 * S);
    terminalGroup.add(led);
  }
  ledGeo.dispose();

  const screenRecessGeo = makeRecessedPanel(L.screenW, L.screenH, 0.040 * S, 0.024 * S, 0.018 * S, 0.008 * S);
  const screenRecess = markNamedPart(makeMesh('emv_screen_bezel', screenRecessGeo, matTrim));
  screenRecess.position.set(0, L.bodyH * 0.14, L.bodyD * 0.5 + 0.004 * S);
  terminalGroup.add(screenRecess);
  screenRecessGeo.dispose();

  mountSurfaceDecal('emv_screen_ui_face', screenRecess, matScreenDecal, [L.screenW - 0.052 * S, L.screenH - 0.052 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    parent: terminalGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW - 0.044 * S, L.screenH - 0.044 * S, 0.004 * S, 0.002 * S, 1, 2.4);
  const screenGlass = makeMesh('emv_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.bodyH * 0.14, L.bodyD * 0.5 + 0.020 * S);
  terminalGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const keypadWellGeo = makeRecessedPanel(L.keypadW, L.keypadH, 0.036 * S, 0.022 * S, 0.014 * S, 0.006 * S);
  const keypadWell = markNamedPart(makeMesh('emv_keypad_well', keypadWellGeo, matTrim));
  keypadWell.position.set(0, -L.bodyH * 0.21, L.bodyD * 0.5 + 0.002 * S);
  terminalGroup.add(keypadWell);
  keypadWellGeo.dispose();

  const shieldWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.keypadH * 0.92, 0.052 * S, 0.008 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const wall = makeMesh(`emv_pin_shield_${sx > 0 ? 'l' : 'r'}`, shieldWallGeo, matTrim);
    wall.position.set(sx * (L.keypadW * 0.5 + 0.004 * S), -L.bodyH * 0.21, L.bodyD * 0.5 + 0.022 * S);
    terminalGroup.add(wall);
  }
  shieldWallGeo.dispose();

  const keyGeo = makeRoundedBox(0.095 * S, 0.048 * S, 0.020 * S, 0.008 * S, 2, 2.4);
  const colXs = [-0.125 * S, 0, 0.125 * S];
  const rowYs = [0.114 * S, 0.052 * S, -0.010 * S, -0.072 * S, -0.136 * S];
  const keypadCenterY = -L.bodyH * 0.21;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 3; c++) {
      let keyMat = matRubber;
      if (r === 4 && c === 0) keyMat = matKeyRed;
      else if (r === 4 && c === 1) keyMat = matKeyAmber;
      else if (r === 4 && c === 2) keyMat = matKeyGreen;
      const keyMesh = makeMesh(`emv_key_r${r + 1}_c${c + 1}`, keyGeo, keyMat);
      keyMesh.position.set(colXs[c], keypadCenterY + rowYs[r], L.bodyD * 0.5 + 0.014 * S);
      terminalGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const pip5 = makeMesh('emv_key5_tactile_pip', new THREE.SphereGeometry(0.007 * S, 8, 6), matMetal, false);
  pip5.position.set(0, keypadCenterY + rowYs[1], L.bodyD * 0.5 + 0.025 * S);
  terminalGroup.add(pip5);

  const slotBezelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.cardW + 0.08 * S, 0.052 * S, 0.072 * S, 0.016 * S, 0.032 * S, 0.006 * S, { upAxis: '-y' })
  );
  const slotBezel = markNamedPart(makeMesh('emv_chip_slot_bezel', slotBezelGeo, matMetal));
  slotBezel.position.set(0, -L.bodyH * 0.5 - 0.006 * S, L.bodyD * 0.14);
  terminalGroup.add(slotBezel);
  slotBezelGeo.dispose();

  const slotGlowBarGeo = makeRoundedBox(L.cardW * 0.72, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const slotGlowBar = makeMesh('emv_slot_guide_led', slotGlowBarGeo, matGlow, false);
  slotGlowBar.position.set(0, -L.bodyH * 0.5 + 0.012 * S, L.bodyD * 0.14 + 0.034 * S);
  terminalGroup.add(slotGlowBar);
  slotGlowBarGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  const tearBar = markNamedPart(makeMesh('emv_printer_tear_bar', tearBarGeo, matMetal));
  tearBar.position.set(0, L.bodyH * 0.485, -L.bodyD * 0.08);
  terminalGroup.add(tearBar);
  tearBarGeo.dispose();

  if (L.hasInsertedCard) {
    const cardGeo = makeRoundedBox(L.cardW, L.cardH, 0.014 * S, 0.006 * S, 2, 2.6);
    const cardMesh = markNamedPart(makeMesh('emv_inserted_card', cardGeo, matCard));
    cardMesh.position.set(0, -L.bodyH * 0.5 - L.cardH * 0.34, L.bodyD * 0.14);
    terminalGroup.add(cardMesh);
    cardGeo.dispose();

    const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.046 * S, 0.006 * S, 0.003 * S, 1, 2.5));
    const chipMesh = markNamedPart(makeMesh('emv_card_gold_chip', chipGeo, matGold));
    chipMesh.position.set(-L.cardW * 0.24, -L.bodyH * 0.5 - L.cardH * 0.18, L.bodyD * 0.14 + 0.008 * S);
    terminalGroup.add(chipMesh);
    chipGeo.dispose();

    const matCardDecal = makeCanvasDecal('mat_emv_card_face', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('4532  ••••  8810', 24, h * 0.68, w - 48);
      ctx2d.fillStyle = '#CBD5E1';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('VALID 12/29', 24, h * 0.86, w * 0.5);
      ctx2d.fillStyle = '#F59E0B';
      ctx2d.beginPath();
      ctx2d.arc(w - 58, h * 0.82, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#EF4444';
      ctx2d.beginPath();
      ctx2d.arc(w - 84, h * 0.82, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 384, height: 256, roughness: 0.24, metalness: 0.10 });
    mountSurfaceDecal('emv_card_branding', cardMesh, matCardDecal, [L.cardW * 0.88, L.cardH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: terminalGroup
    });

    const receiptGeo = makeSubdividedSheet(0.28 * S, 0.15 * S, 0.004 * S, {
      segX: 6,
      segY: 8,
      curveZ: 0.048 * S,
      slopeZ: -0.022 * S,
      centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('emv_receipt_stub', receiptGeo, matPaper));
    receiptMesh.position.set(0, L.bodyH * 0.48, -L.bodyD * 0.08);
    terminalGroup.add(receiptMesh);
    receiptGeo.dispose();
  }

  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.36, 0.034 * S, 0.022 * S, 0.012 * S, 0.006 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('emv_rear_battery_door', rearPanelGeo, matTrim));
  rearPanel.position.set(0, -L.bodyH * 0.10, -L.bodyD * 0.5 - 0.001 * S);
  terminalGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('emv_rear_compliance_label', rearPanel, matRearLabelDecal, [L.bodyW * 0.54, L.bodyH * 0.24], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.0045 * S,
    parent: terminalGroup
  });

  const screwGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`emv_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.position.set(sx * (L.bodyW * 0.30), -L.bodyH * 0.10 + sy * (L.bodyH * 0.15), -L.bodyD * 0.5 - 0.016 * S);
      terminalGroup.add(screw);
    }
  }
  screwGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.44, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const [vIdx, vy] of [0.22, 0.265, 0.31].entries()) {
    const vent = makeMesh(`emv_rear_vent_${vIdx + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.bodyH * vy, -L.bodyD * 0.65);
    terminalGroup.add(vent);
  }
  ventGeo.dispose();

  const pogoGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [pIdx, px] of [-0.075, -0.025, 0.025, 0.075].entries()) {
    const pogo = makeMesh(`emv_rear_pogo_pad_${pIdx + 1}`, pogoGeo, matGold);
    pogo.position.set(px * S, -L.bodyH * 0.36, -L.bodyD * 0.5 - 0.004 * S);
    terminalGroup.add(pogo);
  }
  pogoGeo.dispose();

  const coreTopY = L.bodyCenterY + L.bodyH * 0.56 + (L.hasInsertedCard ? 0.12 * S : 0.06 * S);
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreTopY, -0.08 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
  }));
  const coreGem = makeMesh('emv_nfc_signal_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))), matGlow, false);
  coreGem.userData.allowFloat = true;
  corePivot.add(coreGem);

  addSocket('label_anchor', animGroup, [0, coreTopY + 0.14 * S, -0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_emv_terminal_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}