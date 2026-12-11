// Asset: credit_card_chip_reader | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized EMV chip & NFC payment terminal showcase with recessed screen, tactile PIN keypad,
// prismatic chip-card slot, rear service bay, optional charging dock cradle, and orbiting NFC signal halo.

export const meta = {
  id: 'credit_card_chip_reader',
  name: 'Credit Card Chip Reader',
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
  affordances: ['web3d_showcase', 'fintech_terminal', 'contactless_emv', 'customizable_colorway'],
  sceneTags: ['fintech', 'payment', 'credit_card', 'chip_reader', 'pos_terminal', 'nfc', 'saas', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top anchor above the NFC tap zone for floating price or payment status badges',
    card_slot: 'Bottom EMV chip reader slot for inserting credit or debit card props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'saas_obsidian',
      options: ['saas_obsidian', 'frost_aluminum', 'emerald_fintech']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.02
    },
    hasDockStand: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Docked Reader',
      values: { colorway: 'saas_obsidian', accentColor: '', bodyThickness: 0.18, hasDockStand: true, hasInsertedCard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Portable Reader',
      values: { colorway: 'frost_aluminum', accentColor: '', bodyThickness: 0.14, hasDockStand: false, hasInsertedCard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Emerald Flagship Terminal',
      values: { colorway: 'emerald_fintech', accentColor: '', bodyThickness: 0.24, hasDockStand: true, hasInsertedCard: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Contactless Active',
      values: { colorway: 'saas_obsidian', accentColor: '#00E5FF', bodyThickness: 0.20, hasDockStand: true, hasInsertedCard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Handheld Frost With Card',
      values: { colorway: 'frost_aluminum', accentColor: '#3FB950', bodyThickness: 0.16, hasDockStand: false, hasInsertedCard: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'contactless_nfc_card_stack',
    'receipt_thermal_printer',
    'fintech_analytics_tablet',
    'digital_wallet_vault_icon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['saas_obsidian', 'frost_aluminum', 'emerald_fintech'], 'saas_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyThickness = clamp(options.bodyThickness, 0.14, 0.24, 0.18);
  const hasDockStand = options.hasDockStand !== undefined ? Boolean(options.hasDockStand) : true;
  const hasInsertedCard = options.hasInsertedCard !== undefined ? Boolean(options.hasInsertedCard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyThickness, hasDockStand, hasInsertedCard, nightMode, scale: S
  });

  const PALETTES = {
    saas_obsidian:   { body: '#2B313C', trim: '#1B1F27', metal: '#B8C4D0', card: '#2563EB', gold: '#E2B44F', glow: '#00E5FF' },
    frost_aluminum:  { body: '#E6ECF2', trim: '#38404C', metal: '#9AA7B6', card: '#1E293B', gold: '#D8A94B', glow: '#2F6FD6' },
    emerald_fintech: { body: '#1F3A36', trim: '#162422', metal: '#C6D2CC', card: '#0F766E', gold: '#E8BC52', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.saas_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const bodyW = 0.56 * S;
  const bodyH = 0.88 * S;
  const bodyD = bodyThickness * S;
  const dockW = 0.68 * S;
  const dockH = 0.13 * S;
  const dockD = 0.58 * S;
  const footH = 0.024 * S;
  const tiltRad = -0.34;
  const readerCenterY = (hasDockStand ? (footH + dockH + 0.44 * S) : (0.50 * S));
  const readerCenterZ = hasDockStand ? 0.02 * S : 0.0;
  const screenW = bodyW * 0.82;
  const screenH = bodyH * 0.34;
  const screenY = bodyH * 0.20;
  const keypadW = bodyW * 0.80;
  const keypadH = bodyH * 0.38;
  const keypadY = -bodyH * 0.22;
  const cardW = 0.34 * S;
  const cardH = 0.24 * S;
  const cardT = 0.012 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, dockW, dockH, dockD, footH, tiltRad,
    readerCenterY, readerCenterZ, screenW, screenH, screenY,
    keypadW, keypadH, keypadY, cardW, cardH, cardT
  });

  const matBody = makeMat('mat_reader_body', 'primary_surface', {
    color: pal.body, roughness: 0.32, metalness: 0.12, hdrClearcoat: 0.55
  });
  const matRubber = makeMat('mat_reader_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_reader_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_reader_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCard = makeMat('mat_credit_card', 'primary_surface', {
    color: pal.card, roughness: 0.24, metalness: 0.32, hdrClearcoat: 0.80
  });
  const matKeyDark = makeMat('mat_keypad_dark', 'secondary_trim', {
    color: '#232830', roughness: 0.68, metalness: 0.04
  });
  const matKeyRed = makeMat('mat_key_cancel', 'cloth_accent', { color: '#D93B48', roughness: 0.44, metalness: 0.04 });
  const matKeyYellow = makeMat('mat_key_clear', 'cloth_accent', { color: '#E5A926', roughness: 0.44, metalness: 0.04 });
  const matKeyGreen = makeMat('mat_key_confirm', 'cloth_accent', { color: '#27AE60', roughness: 0.44, metalness: 0.04 });
  const matGlass = makeMat('mat_reader_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false
  });
  const matGlow = makeMat('mat_reader_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_reader_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#182233';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#8FA4BE';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NFC · EMV', 24, 30, 180);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('100%', w - 24, 30, 90);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 56, w - 28, h - 70);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP OR INSERT CARD', w * 0.5, 108, w - 64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('$48.50', w * 0.5, 198, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(w * 0.20, 232, w * 0.60, 44);
    ctx2d.fillStyle = '#0B111A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CHIP READER READY', w * 0.5, 262, w * 0.54);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  const matCardDecal = makeCanvasDecal('mat_credit_card_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255,255,255,0.10)';
    ctx2d.fillRect(22, 18, w - 44, h - 36);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('4532  ••••  ••••  8841', 36, h * 0.48, w - 72);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FINTECH PLATINUM', 36, h * 0.78, w * 0.55);
    ctx2d.fillStyle = '#EB001B';
    ctx2d.beginPath();
    ctx2d.arc(w - 86, h * 0.74, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F79E1B';
    ctx2d.beginPath();
    ctx2d.arc(w - 56, h * 0.74, 24, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 224, roughness: 0.24, metalness: 0.20 });

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#64748B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EMV L1/L2 · PCI PTS', w * 0.5, 58, w - 44);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('MODEL OP3D-POS-900  5V 2A', w * 0.5, 98, w - 44);
  }, { width: 384, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });

  const matDockPlaqueDecal = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP · CHIP · PAY', w * 0.5, h * 0.62, w - 48);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.26, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.saas_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reader_body) matByName.mat_reader_body.color.set(p.body);
    if (matByName.mat_reader_rubber) matByName.mat_reader_rubber.color.set(p.trim);
    if (matByName.mat_reader_metal) matByName.mat_reader_metal.color.set(p.metal);
    if (matByName.mat_reader_gold) matByName.mat_reader_gold.color.set(p.gold);
    if (matByName.mat_credit_card) matByName.mat_credit_card.color.set(p.card);
    if (matByName.mat_reader_glow) {
      matByName.mat_reader_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reader_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_reader_glow, gHex, 1.45);
    }
    if (matByName.mat_reader_screen_decal) {
      setDayEmissive(matByName.mat_reader_screen_decal, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_reader_screen_decal, '#FFFFFF', 1.10);
    }
    if (matByName.mat_dock_plaque_decal) {
      setDayEmissive(matByName.mat_dock_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_dock_plaque_decal, gHex, 1.25);
    }
  });

  // ---- Charging Dock Stand OR Compact Desk Bumpers ----
  if (hasDockStand) {
    const dockBase = markNamedPart(makeMesh(
      'dock_plinth_base',
      makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, roleProfile.smoothness),
      matRubber
    ));
    dockBase.position.set(0, L.footH + L.dockH * 0.5, 0);
    animGroup.add(dockBase);

    const dockTrimRing = makeMesh(
      'dock_trim_collar',
      bakeConvexEdgeHighlight(makeRoundedBox(L.dockW * 0.94, 0.022 * S, L.dockD * 0.92, 0.014 * S, 2, roleProfile.smoothness)),
      matMetal
    );
    dockTrimRing.position.set(0, L.footH + L.dockH + 0.004 * S, 0);
    animGroup.add(dockTrimRing);

    const footGeo = makeRoundedBox(0.10 * S, L.footH, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.dockW * 0.38), L.footH * 0.5, sz * (L.dockD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleSpine = markNamedPart(makeMesh(
      'dock_cradle_spine',
      makeRoundedBox(L.bodyW * 0.62, 0.42 * S, 0.14 * S, 0.028 * S, 2, roleProfile.smoothness),
      matRubber
    ));
    cradleSpine.rotation.x = L.tiltRad;
    cradleSpine.position.set(0, L.footH + L.dockH + 0.17 * S, -0.09 * S);
    animGroup.add(cradleSpine);

    const cheekGeo = makeRoundedBox(0.055 * S, 0.24 * S, 0.20 * S, 0.016 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`dock_cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matMetal);
      cheek.rotation.x = L.tiltRad;
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.footH + L.dockH + 0.14 * S, -0.01 * S);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const dockPlaqueBezel = markNamedPart(makeMesh(
      'dock_front_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness)),
      matMetal
    ));
    mountOnBounds(dockPlaqueBezel, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('dock_front_plaque_face', dockPlaqueBezel, matDockPlaqueDecal, [0.31 * S, 0.058 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cableBoot = makeMesh(
      'dock_rear_cable_boot',
      makeRoundedBox(0.09 * S, 0.055 * S, 0.075 * S, 0.012 * S, 2, 2.4),
      matMetal
    );
    mountOnBounds(cableBoot, dockBase, '-z', 0.014 * S, [0, -0.012 * S, 0], animGroup);
  } else {
    const deskFootGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.22 * S, 0.018 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      const deskFoot = makeMesh(`reader_desk_foot_${sx > 0 ? 'l' : 'r'}`, deskFootGeo, matRubber);
      deskFoot.position.set(sx * (L.bodyW * 0.34), 0.09 * S, -0.08 * S);
      animGroup.add(deskFoot);
    }
    deskFootGeo.dispose();
  }

  // ---- Tilted Credit Card Chip Reader Main Body ----
  const readerTilt = makeOffsetGroup(animGroup, 'reader_tilt_offset', {
    rot: [L.tiltRad, 0, 0],
    pos: [0, L.readerCenterY, L.readerCenterZ]
  });

  const chassisMesh = markNamedPart(makeMesh(
    'reader_chassis_main',
    makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.064 * S, 3, roleProfile.smoothness),
    matBody
  ));
  readerTilt.add(chassisMesh);

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH * 0.84, L.bodyD * 0.72, 0.012 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`reader_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matRubber);
    sideRail.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), 0, 0);
    readerTilt.add(sideRail);
  }
  sideRailGeo.dispose();

  // Top NFC Tap-to-Pay Crown Hood
  const nfcHood = markNamedPart(makeMesh(
    'reader_top_nfc_hood',
    makeRoundedBox(L.bodyW * 0.88, 0.11 * S, L.bodyD * 0.92, 0.034 * S, 3, roleProfile.smoothness),
    matRubber
  ));
  nfcHood.position.set(0, L.bodyH * 0.5 - 0.018 * S, -0.008 * S);
  readerTilt.add(nfcHood);

  // 4 Front Contactless Status LEDs along top bezel brow
  const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const lx = (-1.5 + i) * 0.056 * S;
    const ledMat = (i < 2 || nightMode) ? matGlow : matMetal;
    const led = makeMesh(`reader_nfc_led_${i + 1}`, ledGeo, ledMat, false);
    led.position.set(lx, L.bodyH * 0.435, L.bodyD * 0.5 + 0.002 * S);
    readerTilt.add(led);
  }
  ledGeo.dispose();

  // ---- Front Display Screen Bay (+Z) ----
  const screenBezel = markNamedPart(makeMesh(
    'reader_screen_bezel',
    makeRecessedPanel(L.screenW, L.screenH, 0.040 * S, 0.024 * S, 0.022 * S, 0.007 * S),
    matRubber
  ));
  screenBezel.position.set(0, L.screenY, L.bodyD * 0.5 - 0.012 * S);
  readerTilt.add(screenBezel);

  const screenPlate = makeMesh(
    'reader_screen_backing',
    makeRoundedBox(L.screenW - 0.048 * S, L.screenH - 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.2),
    matKeyDark
  );
  screenPlate.position.set(0, L.screenY, L.bodyD * 0.5 - 0.012 * S);
  readerTilt.add(screenPlate);

  mountSurfaceDecal('reader_screen_display', screenPlate, matScreenDecal, [L.screenW - 0.056 * S, L.screenH - 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: readerTilt
  });

  const screenGlass = markNamedPart(makeMesh(
    'reader_screen_glass',
    makeRoundedBox(L.screenW - 0.036 * S, L.screenH - 0.036 * S, 0.006 * S, 0.003 * S, 1, 2.2),
    matGlass,
    false
  ));
  screenGlass.position.set(0, L.screenY, L.bodyD * 0.5 + 0.005 * S);
  readerTilt.add(screenGlass);

  // ---- Front Tactile PIN Keypad Bay (+Z) ----
  const keypadRecess = markNamedPart(makeMesh(
    'reader_keypad_recess',
    makeRecessedPanel(L.keypadW, L.keypadH, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S),
    matRubber
  ));
  keypadRecess.position.set(0, L.keypadY, L.bodyD * 0.5 - 0.010 * S);
  readerTilt.add(keypadRecess);

  const keyW = (L.keypadW - 0.088 * S) / 3;
  const keyH = (L.keypadH - 0.096 * S) / 5;
  const numKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW * 0.86, keyH * 0.80, 0.024 * S, 0.006 * S, 2, 2.5));
  const keyStartY = L.keypadY + L.keypadH * 0.5 - 0.046 * S - keyH * 0.5;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const kx = (col - 1) * (keyW + 0.012 * S);
      const ky = keyStartY - row * (keyH + 0.010 * S);
      const keyMesh = makeMesh(`reader_pin_key_${row * 3 + col + 1}`, numKeyGeo, matKeyDark);
      keyMesh.position.set(kx, ky, L.bodyD * 0.5 + 0.002 * S);
      readerTilt.add(keyMesh);
    }
  }
  numKeyGeo.dispose();

  const actionKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW * 0.86, keyH * 0.84, 0.026 * S, 0.006 * S, 2, 2.5));
  const actionDefs = [
    ['cancel', -1, matKeyRed],
    ['clear', 0, matKeyYellow],
    ['confirm', 1, matKeyGreen]
  ];
  const actionY = keyStartY - 4 * (keyH + 0.010 * S);
  for (const [kName, colIdx, kMat] of actionDefs) {
    const aKey = makeMesh(`reader_action_key_${kName}`, actionKeyGeo, kMat);
    aKey.position.set(colIdx * (keyW + 0.012 * S), actionY, L.bodyD * 0.5 + 0.003 * S);
    readerTilt.add(aKey);
  }
  actionKeyGeo.dispose();

  // ---- Bottom EMV Chip Card Slot ----
  const slotCollar = markNamedPart(makeMesh(
    'reader_emv_slot_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.064 * S, 0.048 * S, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness)),
    matMetal
  ));
  slotCollar.position.set(0, -L.bodyH * 0.5 - 0.006 * S, 0.012 * S);
  readerTilt.add(slotCollar);

  const slotMouth = makeMesh(
    'reader_emv_slot_mouth',
    makeRecessedPanel(L.cardW + 0.024 * S, 0.032 * S, 0.036 * S, 0.008 * S, 0.022 * S, 0.004 * S, { upAxis: '-y' }),
    matKeyDark
  );
  slotMouth.position.set(0, -L.bodyH * 0.5 - 0.018 * S, 0.012 * S);
  readerTilt.add(slotMouth);

  const slotLedBar = makeMesh(
    'reader_emv_slot_led',
    makeRoundedBox(L.cardW * 0.72, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2),
    matGlow,
    false
  );
  slotLedBar.position.set(0, -L.bodyH * 0.5 + 0.004 * S, 0.046 * S);
  readerTilt.add(slotLedBar);

  // ---- Prismatic Inserted Credit Card (EMV Chip + Contactless Graphics) ----
  if (hasInsertedCard) {
    const cardSlidePivot = markNamedPart(mountPivotAtLocal('card_slide_pivot', readerTilt, [0, -L.bodyH * 0.5 - 0.020 * S, 0.012 * S], {
      role: 'card_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-0.20 * S, 0.04 * S] }
    }));

    const cardBody = markNamedPart(makeMesh(
      'credit_card_body',
      makeRoundedBox(L.cardW, L.cardH, L.cardT, 0.005 * S, 2, 2.6),
      matCard
    ));
    cardBody.position.set(0, -L.cardH * 0.34, 0);
    cardSlidePivot.add(cardBody);

    const chipPad = markNamedPart(makeMesh(
      'credit_card_emv_chip',
      bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.048 * S, L.cardT + 0.006 * S, 0.004 * S, 1, 2.4)),
      matGold
    ));
    chipPad.position.set(-L.cardW * 0.24, -0.016 * S, 0);
    cardSlidePivot.add(chipPad);

    mountSurfaceDecal('credit_card_front_print', cardBody, matCardDecal, [L.cardW * 0.90, L.cardH * 0.62], {
      face: '+z', offsetUV: [0, -L.cardH * 0.14], surfaceOffset: 0.0045 * S, parent: cardSlidePivot
    });

    const magStripe = makeMesh(
      'credit_card_magstripe',
      makeRoundedBox(L.cardW * 0.96, 0.036 * S, 0.006 * S, 0.002 * S, 1, 2.2),
      matKeyDark
    );
    magStripe.position.set(0, -L.cardH * 0.52, -L.cardT * 0.5 - 0.001 * S);
    cardSlidePivot.add(magStripe);
  }

  // ---- Back 3/4 & Side Asymmetric Hardware Details ----
  const rearGripHump = makeMesh(
    'reader_rear_palm_hump',
    makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.72, 0.052 * S, 0.024 * S, 2, roleProfile.smoothness, 0.94),
    matBody
  );
  rearGripHump.position.set(0, -0.03 * S, -L.bodyD * 0.5 - 0.010 * S);
  readerTilt.add(rearGripHump);

  const rearServiceBay = markNamedPart(makeMesh(
    'reader_rear_service_bay',
    makeRecessedPanel(L.bodyW * 0.58, L.bodyH * 0.36, 0.032 * S, 0.020 * S, 0.016 * S, 0.005 * S),
    matRubber
  ));
  rearServiceBay.rotation.y = Math.PI;
  rearServiceBay.position.set(0, -0.09 * S, -L.bodyD * 0.5 - 0.024 * S);
  readerTilt.add(rearServiceBay);

  mountSurfaceDecal('reader_rear_spec_label', rearGripHump, matRearSpecDecal, [L.bodyW * 0.54, 0.095 * S], {
    face: '-z', offsetUV: [0, 0.20 * S], surfaceOffset: 0.0045 * S, parent: readerTilt
  });

  const screwGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`reader_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(sx * (L.bodyW * 0.24), -0.09 * S + sy * (L.bodyH * 0.14), -L.bodyD * 0.5 - 0.036 * S);
      readerTilt.add(screw);
    }
  }
  screwGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.36, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  for (let v = 0; v < 3; v++) {
    const vent = makeMesh(`reader_rear_vent_${v + 1}`, ventGeo, matRubber);
    vent.position.set(0, L.bodyH * 0.32 - v * 0.026 * S, -L.bodyD * 0.5 - 0.016 * S);
    readerTilt.add(vent);
  }
  ventGeo.dispose();

  // Hero asymmetry: power button (+X flank) & recessed USB-C port (-X flank)
  const powerBtn = markNamedPart(makeMesh(
    'reader_side_power_btn',
    bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.032 * S, 0.007 * S, 2, 2.5)),
    matMetal
  ));
  powerBtn.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyH * 0.22, 0);
  readerTilt.add(powerBtn);

  const usbcBezel = markNamedPart(makeMesh(
    'reader_side_usbc_port',
    makeRecessedPanel(0.028 * S, 0.072 * S, 0.038 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' }),
    matMetal
  ));
  usbcBezel.position.set(-L.bodyW * 0.5 - 0.004 * S, -L.bodyH * 0.18, 0);
  readerTilt.add(usbcBezel);

  // ---- Top Contactless NFC Core Pivot (Orbiting Signal Signifier) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', readerTilt, [0, L.bodyH * 0.5 + 0.042 * S, 0], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
  }));

  const nfcCoreGem = makeMesh(
    'reader_nfc_core_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
    matGlow,
    false
  );
  nfcCoreGem.userData.allowFloat = true;
  corePivot.add(nfcCoreGem);

  const nfcWaveRing = makeMesh(
    'reader_nfc_signal_ring',
    new THREE.TorusGeometry(0.095 * S, 0.011 * S, 8, 24),
    matMetal,
    false
  );
  nfcWaveRing.rotation.x = Math.PI * 0.42;
  nfcWaveRing.userData.allowFloat = true;
  corePivot.add(nfcWaveRing);

  // ---- Sockets & Physics Collider ----
  addSocket('label_anchor', animGroup, [0, L.readerCenterY + L.bodyH * 0.5 + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('card_slot', readerTilt, [0, -L.bodyH * 0.5 - 0.020 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_credit_card_reader',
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