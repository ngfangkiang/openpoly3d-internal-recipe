// Asset: card_terminal | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase
export const meta = {
  id: 'card_terminal',
  name: 'Contactless Card Terminal',
  pack: 'fintech_business',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'fintech_terminal', 'contactless_payment', 'customizable_colorway'],
  sceneTags: ['fintech', 'payment', 'terminal', 'pos', 'card', 'showcase', 'saas', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating above the terminal NFC crown for status badges or payment UI callouts',
    slot_1: 'Contactless NFC tap zone above the display for tapping payment cards or phones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pro',
      options: ['obsidian_pro', 'alpine_white', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.04
    },
    hasReceiptAndCard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChargingDock: {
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
      label: 'Countertop POS Terminal',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyWidth: 0.56, hasReceiptAndCard: true, hasChargingDock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Handheld Reader',
      values: { colorway: 'alpine_white', accentColor: '', bodyWidth: 0.48, hasReceiptAndCard: false, hasChargingDock: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Gold Terminal',
      values: { colorway: 'midnight_gold', accentColor: '', bodyWidth: 0.68, hasReceiptAndCard: true, hasChargingDock: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Approval Active',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyWidth: 0.60, hasReceiptAndCard: true, hasChargingDock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Docked Reader',
      values: { colorway: 'alpine_white', accentColor: '#2F6FD6', bodyWidth: 0.52, hasReceiptAndCard: false, hasChargingDock: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'contactless_credit_card',
    'fintech_analytics_tablet',
    'countertop_cash_drawer',
    'qr_payment_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pro', 'alpine_white', 'midnight_gold'], 'obsidian_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.48, 0.68, 0.56);
  const hasReceiptAndCard = options.hasReceiptAndCard !== undefined ? Boolean(options.hasReceiptAndCard) : true;
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasReceiptAndCard, hasChargingDock, nightMode, scale: S
  });

  const PALETTES = {
    obsidian_pro:  { body: '#2E3440', trim: '#B8C4D0', dock: '#1E222B', key: '#3A414E', card: '#2F6FD6', glow: '#00E5FF' },
    alpine_white:  { body: '#E8EEF4', trim: '#9AA7B6', dock: '#2D3440', key: '#434C5E', card: '#3B8C5A', glow: '#2F6FD6' },
    midnight_gold: { body: '#232C3D', trim: '#D4A24C', dock: '#1B202B', key: '#313B4D', card: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });
  const smooth = roleProfile.smoothness || 2.55;

  const bodyW = bodyWidth * S;
  const bodyH = 0.94 * S;
  const bodyD = 0.22 * S;
  const dockW = bodyW + 0.16 * S;
  const dockH = 0.13 * S;
  const dockD = 0.72 * S;
  const footH = 0.024 * S;
  const tiltRad = 0.46;
  const baseElevationY = hasChargingDock ? (footH + dockH + 0.06 * S) : (0.04 * S);
  const screenW = bodyW * 0.82;
  const screenH = 0.34 * S;
  const keypadW = bodyW * 0.82;
  const keypadH = 0.36 * S;
  const rDrum = 0.115 * S;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, dockW, dockH, dockD, footH, tiltRad,
    baseElevationY, screenW, screenH, keypadW, keypadH, rDrum
  });

  const matBody = makeMat('mat_term_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matTrim = makeMat('mat_term_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDock = makeMat('mat_term_dock', 'secondary_trim', {
    color: pal.dock, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matKey = makeMat('mat_term_key', 'secondary_trim', {
    color: pal.key, roughness: 0.72, metalness: 0.04
  });
  const matKeyRed = makeMat('mat_term_key_red', 'cloth_accent', {
    color: '#D9434E', roughness: 0.44, metalness: 0.04
  });
  const matKeyAmber = makeMat('mat_term_key_amber', 'cloth_accent', {
    color: '#E6B03A', roughness: 0.44, metalness: 0.04
  });
  const matKeyGreen = makeMat('mat_term_key_green', 'cloth_accent', {
    color: '#2EA043', roughness: 0.44, metalness: 0.04
  });
  const matPaper = makeMat('mat_term_paper', 'cloth_accent', {
    color: '#F7F4EC', roughness: 0.84, metalness: 0.0
  });
  const matCard = makeMat('mat_term_card', 'primary_surface', {
    color: pal.card, roughness: 0.26, metalness: 0.48, hdrMetalness: 0.84
  });
  const matGoldChip = makeMat('mat_term_chip', 'metal_hardware', {
    color: '#E5B95C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false
  });
  const matGlow = makeMat('mat_term_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_term_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#182438';
    ctx2d.fillRect(0, 0, w, 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(0, 62, w, 6);

    ctx2d.fillStyle = '#E6F0FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PAYPRO POS', 24, 42, 260);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 92, 20, 62, 24);
    ctx2d.fillStyle = '#0D1420';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NFC', w - 61, 38, 54);

    ctx2d.fillStyle = '#8FA4BE';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TOTAL AMOUNT', w * 0.5, 118, w - 48);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('$48.50', w * 0.5, 202, w - 48);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.20, 242, w * 0.60, 74, 18);
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('TAP OR INSERT', w * 0.5, 290, w * 0.54);
  }, {
    width: 512, height: 352, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matPlaqueDecal = makeCanvasDecal('mat_term_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP • INSERT • SWIPE', w * 0.5, h * 0.62, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matNfcDecal = makeCanvasDecal('mat_term_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161C26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    for (let i = 1; i <= 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.44, h * 0.5, 16 * i, -0.65, 0.65);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D8E4F0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CONTACTLESS', w * 0.56, h * 0.62, w * 0.40);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matRearLabel = makeCanvasDecal('mat_term_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2430';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL PT-800  5V=2A', 22, 42, w - 44);
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 10 : 5;
      ctx2d.fillRect(26 + i * 18, 62, bw, 68);
    }
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SN 8842-0914-FTECH', 22, 152, w - 44);
  }, { width: 512, height: 176, roughness: 0.58, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_term_body) matByName.mat_term_body.color.set(p.body);
    if (matByName.mat_term_trim) matByName.mat_term_trim.color.set(p.trim);
    if (matByName.mat_term_dock) matByName.mat_term_dock.color.set(p.dock);
    if (matByName.mat_term_key) matByName.mat_term_key.color.set(p.key);
    if (matByName.mat_term_card) matByName.mat_term_card.color.set(p.card);
    if (matByName.mat_term_glow) {
      matByName.mat_term_glow.color.set(gHex);
      setDayEmissive(matByName.mat_term_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_term_glow, gHex, 1.45);
    }
    if (matByName.mat_term_screen_decal) {
      setDayEmissive(matByName.mat_term_screen_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_term_screen_decal, '#FFFFFF', 0.92);
    }
    if (matByName.mat_term_plaque_decal) {
      setDayEmissive(matByName.mat_term_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_term_plaque_decal, gHex, 1.15);
    }
    if (matByName.mat_term_nfc_decal) {
      setDayEmissive(matByName.mat_term_nfc_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_term_nfc_decal, gHex, 1.05);
    }
  });

  if (hasChargingDock) {
    const dockBase = markNamedPart(makeMesh(
      'terminal_dock_base',
      makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, smooth),
      matDock
    ));
    dockBase.position.set(0, L.footH + L.dockH * 0.5, 0);
    animGroup.add(dockBase);

    const dockTrim = makeMesh(
      'terminal_dock_collar',
      bakeConvexEdgeHighlight(makeRoundedBox(L.dockW - 0.024 * S, 0.026 * S, L.dockD - 0.024 * S, 0.018 * S, 2, smooth)),
      matTrim
    );
    dockTrim.position.set(0, L.footH + L.dockH + 0.008 * S, 0);
    animGroup.add(dockTrim);

    const dockCradle = markNamedPart(makeMesh(
      'terminal_dock_cradle',
      makeRoundedBox(L.bodyW * 0.88, 0.16 * S, 0.34 * S, 0.028 * S, 2, smooth),
      matDock
    ));
    dockCradle.position.set(0, L.footH + L.dockH + 0.075 * S, -0.04 * S);
    animGroup.add(dockCradle);

    const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.010 * S, 2, smooth);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.dockW * 0.39), L.footH * 0.5 + 0.004 * S, sz * (L.dockD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'dock_plaque_bezel',
      makeRoundedBox(L.dockW * 0.56, 0.074 * S, 0.036 * S, 0.010 * S, 2, smooth),
      matTrim
    ));
    mountOnBounds(plaqueHousing, dockBase, '+z', 0.012 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('dock_plaque_face', plaqueHousing, matPlaqueDecal, [L.dockW * 0.49, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const portHousing = makeMesh(
      'dock_rear_port',
      makeRoundedBox(0.14 * S, 0.058 * S, 0.048 * S, 0.010 * S, 2, smooth),
      matTrim
    );
    mountOnBounds(portHousing, dockBase, '-z', 0.014 * S, [0, -0.006 * S, 0], animGroup);

    const cableBootGeo = makeLatheProfile(
      [[0, 0], [0.022 * S, 0], [0.020 * S, 0.03 * S], [0.014 * S, 0.08 * S], [0, 0.085 * S]],
      12
    );
    const cableBoot = makeMesh('dock_power_boot', cableBootGeo, matDock);
    cableBoot.rotation.x = -Math.PI * 0.5;
    cableBoot.position.set(0, L.footH + L.dockH * 0.45, -L.dockD * 0.5 - 0.02 * S);
    animGroup.add(cableBoot);
    cableBootGeo.dispose();
  }

  const terminalTiltGroup = makeGroup('terminal_chassis_tilt');
  const chassisCenterY = L.baseElevationY + L.bodyH * 0.5 * Math.cos(L.tiltRad);
  terminalTiltGroup.position.set(0, chassisCenterY, 0.02 * S);
  terminalTiltGroup.rotation.set(-L.tiltRad, 0, 0);
  animGroup.add(terminalTiltGroup);

  const mainChassis = markNamedPart(makeMesh(
    'terminal_main_body',
    makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, 3, smooth),
    matBody
  ));
  terminalTiltGroup.add(mainChassis);

  const bumperRail = makeMesh(
    'terminal_bumper_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, L.bodyH - 0.08 * S, L.bodyD * 0.44, 0.026 * S, 2, smooth)),
    matTrim
  );
  bumperRail.position.set(0, -0.02 * S, 0);
  terminalTiltGroup.add(bumperRail);

  const drumGeo = makeLatheProfile(
    [
      [0, -L.bodyW * 0.47],
      [L.rDrum * 0.82, -L.bodyW * 0.47],
      [L.rDrum, -L.bodyW * 0.42],
      [L.rDrum, L.bodyW * 0.42],
      [L.rDrum * 0.82, L.bodyW * 0.47],
      [0, L.bodyW * 0.47]
    ],
    18
  );
  const printerDrum = markNamedPart(makeMesh('terminal_printer_drum', drumGeo, matBody));
  printerDrum.rotation.z = Math.PI * 0.5;
  printerDrum.position.set(0, L.bodyH * 0.36, -L.bodyD * 0.40);
  terminalTiltGroup.add(printerDrum);
  drumGeo.dispose();

  const printerLip = makeMesh(
    'terminal_printer_slot_lip',
    makeRoundedBox(L.bodyW * 0.72, 0.036 * S, 0.056 * S, 0.010 * S, 2, smooth),
    matDock
  );
  printerLip.position.set(0, L.bodyH * 0.485, -L.bodyD * 0.14);
  terminalTiltGroup.add(printerLip);

  const tearBar = makeMesh(
    'terminal_printer_tear_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.8)),
    matTrim
  );
  tearBar.position.set(0, L.bodyH * 0.502, -L.bodyD * 0.115);
  terminalTiltGroup.add(tearBar);

  const swipeTrack = markNamedPart(makeMesh(
    'terminal_magstripe_reader',
    makeRecessedPanel(0.068 * S, L.bodyH * 0.72, 0.072 * S, 0.014 * S, 0.026 * S, 0.006 * S, { upAxis: '+x' }),
    matDock
  ));
  swipeTrack.position.set(-L.bodyW * 0.5 - 0.016 * S, 0.04 * S, 0.024 * S);
  terminalTiltGroup.add(swipeTrack);

  const swipeAccent = makeMesh(
    'terminal_magstripe_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.66, 0.020 * S, 0.004 * S, 1, 2.8)),
    matTrim
  );
  swipeAccent.position.set(-L.bodyW * 0.5 - 0.044 * S, 0.04 * S, 0.052 * S);
  terminalTiltGroup.add(swipeAccent);

  const nfcHeader = markNamedPart(makeMesh(
    'terminal_nfc_header',
    makeRoundedBox(L.screenW, 0.078 * S, 0.032 * S, 0.012 * S, 2, smooth),
    matDock
  ));
  nfcHeader.position.set(0, L.bodyH * 0.39, L.bodyD * 0.5 + 0.004 * S);
  terminalTiltGroup.add(nfcHeader);

  mountSurfaceDecal('terminal_nfc_badge', nfcHeader, matNfcDecal, [L.screenW * 0.82, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: terminalTiltGroup
  });

  const ledGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const lx = (-1.5 + i) * 0.068 * S;
    const led = makeMesh(`terminal_nfc_led_${i + 1}`, ledGeo, i < 3 ? matGlow : matTrim, false);
    led.position.set(lx, L.bodyH * 0.448, L.bodyD * 0.5 + 0.006 * S);
    terminalTiltGroup.add(led);
  }
  ledGeo.dispose();

  const screenY = L.bodyH * 0.14;
  const screenBezel = markNamedPart(makeMesh(
    'terminal_screen_bezel',
    makeRecessedPanel(L.screenW, L.screenH, 0.036 * S, 0.024 * S, 0.020 * S, 0.006 * S),
    matDock
  ));
  screenBezel.position.set(0, screenY, L.bodyD * 0.5 + 0.004 * S);
  terminalTiltGroup.add(screenBezel);

  const screenPlate = makeMesh(
    'terminal_screen_panel',
    makeRoundedBox(L.screenW - 0.052 * S, L.screenH - 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.6),
    matDock
  );
  screenPlate.position.set(0, screenY, L.bodyD * 0.5 + 0.004 * S);
  terminalTiltGroup.add(screenPlate);

  mountSurfaceDecal('terminal_screen_ui', screenPlate, matScreenDecal, [L.screenW - 0.058 * S, L.screenH - 0.058 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: terminalTiltGroup
  });

  const screenGlass = makeMesh(
    'terminal_screen_glass',
    makeRoundedBox(L.screenW - 0.044 * S, L.screenH - 0.044 * S, 0.006 * S, 0.002 * S, 1, 2.6),
    matGlass, false
  );
  screenGlass.position.set(0, screenY, L.bodyD * 0.5 + 0.021 * S);
  terminalTiltGroup.add(screenGlass);

  const keypadY = -L.bodyH * 0.23;
  const keypadDeck = markNamedPart(makeMesh(
    'terminal_keypad_deck',
    makeRecessedPanel(L.keypadW, L.keypadH, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S),
    matDock
  ));
  keypadDeck.position.set(0, keypadY, L.bodyD * 0.5 + 0.003 * S);
  terminalTiltGroup.add(keypadDeck);

  const shieldGeo = makeRoundedBox(0.024 * S, L.keypadH * 0.92, 0.046 * S, 0.008 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    const shield = makeMesh(`terminal_pin_shield_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matBody);
    shield.position.set(sx * (L.keypadW * 0.5 + 0.006 * S), keypadY, L.bodyD * 0.5 + 0.016 * S);
    terminalTiltGroup.add(shield);
  }
  shieldGeo.dispose();

  const keyCols = 3;
  const keyRows = 5;
  const keySpacingX = (L.keypadW - 0.09 * S) / keyCols;
  const keySpacingY = (L.keypadH - 0.07 * S) / keyRows;
  const keyGeo = makeRoundedBox(keySpacingX * 0.78, keySpacingY * 0.72, 0.026 * S, 0.007 * S, 1, 2.6);
  const actionMats = [matKeyRed, matKeyAmber, matKeyGreen];

  for (let row = 0; row < keyRows; row++) {
    for (let col = 0; col < keyCols; col++) {
      const kx = (col - 1) * keySpacingX;
      const ky = keypadY + (2 - row) * keySpacingY;
      const kMat = (row === 4) ? actionMats[col] : matKey;
      const keyMesh = makeMesh(`terminal_key_r${row + 1}_c${col + 1}`, keyGeo, kMat);
      keyMesh.position.set(kx, ky, L.bodyD * 0.5 + 0.010 * S);
      terminalTiltGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const cardSlotLip = markNamedPart(makeMesh(
    'terminal_card_slot',
    makeRecessedPanel(L.bodyW * 0.62, 0.056 * S, 0.042 * S, 0.012 * S, 0.024 * S, 0.005 * S, { upAxis: '-y' }),
    matTrim
  ));
  cardSlotLip.position.set(0, -L.bodyH * 0.5 + 0.008 * S, 0.025 * S);
  terminalTiltGroup.add(cardSlotLip);

  if (hasReceiptAndCard) {
    const cardW = L.bodyW * 0.52;
    const cardH = 0.24 * S;
    const cardMesh = markNamedPart(makeMesh(
      'terminal_emv_card',
      makeRoundedBox(cardW, cardH, 0.014 * S, 0.006 * S, 2, 2.8),
      matCard
    ));
    cardMesh.position.set(0, -L.bodyH * 0.5 - cardH * 0.34, 0.025 * S);
    terminalTiltGroup.add(cardMesh);

    const chipPad = makeMesh(
      'terminal_card_chip',
      bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.040 * S, 0.008 * S, 0.003 * S, 1, 2.8)),
      matGoldChip
    );
    chipPad.position.set(-cardW * 0.22, -L.bodyH * 0.5 - cardH * 0.26, 0.032 * S);
    terminalTiltGroup.add(chipPad);

    const cardStripe = makeMesh(
      'terminal_card_accent_bar',
      makeRoundedBox(cardW * 0.84, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.6),
      matTrim
    );
    cardStripe.position.set(0, -L.bodyH * 0.5 - cardH * 0.56, 0.031 * S);
    terminalTiltGroup.add(cardStripe);

    const receiptW = L.bodyW * 0.52;
    const receiptH = 0.26 * S;
    const receiptGeo = makeSubdividedSheet(receiptW, receiptH, 0.007 * S, {
      segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
      curveZ: 0.055 * S, slopeZ: 0.04 * S, wrapCurvX: 0.0, centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('terminal_paper_receipt', receiptGeo, matPaper));
    receiptMesh.position.set(0, L.bodyH * 0.485, -L.bodyD * 0.14);
    terminalTiltGroup.add(receiptMesh);
    receiptGeo.dispose();
  }

  const rearCover = markNamedPart(makeMesh(
    'terminal_rear_battery_bay',
    makeRecessedPanel(L.bodyW * 0.76, L.bodyH * 0.46, 0.030 * S, 0.022 * S, 0.014 * S, 0.005 * S),
    matDock
  ));
  rearCover.rotation.y = Math.PI;
  rearCover.position.set(0, -0.10 * S, -L.bodyD * 0.5 - 0.002 * S);
  terminalTiltGroup.add(rearCover);

  mountSurfaceDecal('terminal_rear_spec_sticker', mainChassis, matRearLabel, [L.bodyW * 0.56, 0.13 * S], {
    face: '-z', offsetUV: [0, -0.10 * S], surfaceOffset: 0.0045 * S, parent: terminalTiltGroup
  });

  const screwGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`terminal_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matTrim);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (L.bodyW * 0.32), -0.10 * S + sy * (L.bodyH * 0.18), -L.bodyD * 0.5 - 0.006 * S);
      terminalTiltGroup.add(screw);
    }
  }
  screwGeo.dispose();

  if (!hasChargingDock) {
    const kickstand = markNamedPart(makeMesh(
      'terminal_rear_kickstand',
      makeRoundedBox(L.bodyW * 0.62, 0.16 * S, 0.24 * S, 0.022 * S, 2, smooth),
      matDock
    ));
    kickstand.position.set(0, -L.bodyH * 0.26, -L.bodyD * 0.5 - 0.09 * S);
    terminalTiltGroup.add(kickstand);
  }

  const coreY = chassisCenterY + L.bodyH * 0.58 + (hasReceiptAndCard ? 0.24 * S : 0.08 * S);
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, -0.06 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
  }));

  const coreGem = makeMesh(
    'terminal_nfc_core_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
    matGlow, false
  );
  coreGem.userData.allowFloat = true;
  corePivot.add(coreGem);

  const coreHaloGeo = new THREE.TorusGeometry(0.115 * S, 0.011 * S, 8, 20);
  const coreHalo = makeMesh('terminal_nfc_core_ring', coreHaloGeo, matTrim, false);
  coreHalo.rotation.set(Math.PI * 0.42, 0, 0.2);
  coreHalo.userData.allowFloat = true;
  corePivot.add(coreHalo);
  coreHaloGeo.dispose();

  addSocket('label_anchor', animGroup, [0, coreY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', terminalTiltGroup, [0, L.bodyH * 0.39, L.bodyD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_terminal_main',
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