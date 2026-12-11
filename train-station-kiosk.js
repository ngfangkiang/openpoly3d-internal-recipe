// Asset: train_station_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'train_station_kiosk',
  name: 'Train Station Kiosk',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_terminal',
    'illuminated_signage',
    'openable_service_bay',
    'customizable_colorway'
  ],
  sceneTags: ['train', 'station', 'kiosk', 'transit', 'ticket', 'metro', 'signage', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower service cabinet for ticket paper rolls or diagnostic tools',
    top_stack: 'Top center of kiosk roof or canopy for mounting beacons, cameras, or antennas',
    slot_1: 'Front transaction counter shelf for placing a transit card, ticket, or coffee cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'express_crimson', 'heritage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 2.10,
      max: 2.90,
      step: 0.05
    },
    hasOverheadCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideMapBoard: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Ticket Kiosk',
      values: {
        colorway: 'metro_blue',
        accentColor: '',
        kioskHeight: 2.45,
        hasOverheadCanopy: true,
        hasSideMapBoard: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Platform Terminal',
      values: {
        colorway: 'metro_blue',
        accentColor: '',
        kioskHeight: 2.10,
        hasOverheadCanopy: false,
        hasSideMapBoard: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Heritage Concierge Kiosk',
      values: {
        colorway: 'heritage_brass',
        accentColor: '',
        kioskHeight: 2.90,
        hasOverheadCanopy: true,
        hasSideMapBoard: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Express Illuminated Kiosk',
      values: {
        colorway: 'express_crimson',
        accentColor: '#00E5FF',
        kioskHeight: 2.50,
        hasOverheadCanopy: true,
        hasSideMapBoard: true,
        openAmount: 0.0,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Heritage Canopy Service Mode',
      values: {
        colorway: 'heritage_brass',
        accentColor: '#FF9E2C',
        kioskHeight: 2.35,
        hasOverheadCanopy: true,
        hasSideMapBoard: false,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'station_platform_bench',
    'transit_turnstile_gate',
    'departure_schedule_board',
    'station_waste_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'express_crimson', 'heritage_brass'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 2.10, 2.90, 2.45);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const hasSideMapBoard = options.hasSideMapBoard !== undefined ? Boolean(options.hasSideMapBoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    kioskHeight,
    hasOverheadCanopy,
    hasSideMapBoard,
    openAmount,
    nightMode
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
    metro_blue: {
      primary: '#2B5EA8',
      trim: '#353D49',
      metal: '#B8C4D0',
      accent: '#FF9E2C',
      stone: '#737B87',
      glow: '#00E5FF'
    },
    express_crimson: {
      primary: '#B83444',
      trim: '#2E343E',
      metal: '#C2CCD6',
      accent: '#F5C445',
      stone: '#666E7A',
      glow: '#FF9E2C'
    },
    heritage_brass: {
      primary: '#2D5E4C',
      trim: '#3D352E',
      metal: '#D4A24C',
      accent: '#E8B856',
      stone: '#7D7A72',
      glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 1.14;
  const plinthH = 0.14;
  const plinthD = 0.78;
  const bodyW = 0.96;
  const bodyD = 0.54;
  const canopyAllowance = hasOverheadCanopy ? 0.24 : 0.06;
  const bodyH = kioskHeight - plinthH - canopyAllowance;
  const bodyBotY = plinthH;
  const bodyTopY = plinthH + bodyH;
  const bodyFrontZ = bodyD * 0.5;
  const bodyBackZ = -bodyD * 0.5;
  const counterY = 0.94;
  const counterH = 0.075;
  const counterW = bodyW + 0.08;
  const counterD = bodyD + 0.18;
  const counterZ = 0.07;

  const dispW = 0.64;
  const dispH = clamp(bodyH * 0.34, 0.58, 0.78, 0.68);
  const dispD = 0.08;
  const dispCenterY = counterY + counterH * 0.5 + 0.14 + dispH * 0.5;
  const dispCenterX = -0.05;
  const dispFrontZ = bodyFrontZ + dispD - 0.014;

  const headerW = bodyW - 0.08;
  const headerH = 0.24;
  const headerD = 0.09;
  const headerY = bodyTopY - headerH * 0.5 - 0.07;

  const bayW = 0.68;
  const bayH = 0.56;
  const bayD = 0.14;
  const bayY = plinthH + 0.11 + bayH * 0.5;
  const bayZ = bodyFrontZ + 0.008;
  const bayFrontZ = bayZ + bayD * 0.5;

  const mapW = 0.52;
  const mapH = clamp(bodyH * 0.56, 1.02, 1.32, 1.16);
  const mapD = 0.075;
  const mapX = bodyW * 0.5 + 0.10 + mapW * 0.5;
  const mapY = counterY + 0.30;

  const L = strictLayout({
    plinthW, plinthH, plinthD,
    bodyW, bodyH, bodyD, bodyBotY, bodyTopY, bodyFrontZ, bodyBackZ,
    counterY, counterH, counterW, counterD, counterZ,
    dispW, dispH, dispD, dispCenterX, dispCenterY, dispFrontZ,
    headerW, headerH, headerD, headerY,
    bayW, bayH, bayD, bayY, bayZ, bayFrontZ,
    mapW, mapH, mapD, mapX, mapY,
    kioskHeight
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matStone = makeMat('mat_kiosk_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matPrimary = makeMat('mat_kiosk_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.42,
    metalness: 0.14,
    surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.18,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_kiosk_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.44,
    metalness: 0.08
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#FFF6E5',
    roughness: 0.78,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#9AD8F5',
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.26,
    depthWrite: false
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1C2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D4E89';
    ctx2d.fillRect(16, 16, w - 32, 74);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO TICKETS', 32, 62, w - 120);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w - 52, 53, 18, 0, Math.PI * 2);
    ctx2d.fill();

    const rows = [
      ['LINE 1  CENTRAL', '02 MIN', '#2F9BFF'],
      ['LINE 2  AIRPORT', '05 MIN', '#FF9E2C'],
      ['LINE 3  HARBOR', '09 MIN', '#3FB950']
    ];
    rows.forEach(([line, eta, col], idx) => {
      const ry = 114 + idx * 66;
      ctx2d.fillStyle = '#182A42';
      ctx2d.fillRect(20, ry, w - 40, 52);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(20, ry, 14, 52);
      ctx2d.fillStyle = '#EAF4FF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(line, 48, ry + 34, 290);
      ctx2d.fillStyle = '#FFE082';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(eta, w - 36, ry + 34, 120);
    });

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, 336, 224, 72);
    ctx2d.fillStyle = '#101820';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BUY TICKET', 140, 381, 200);

    ctx2d.fillStyle = '#254266';
    ctx2d.fillRect(268, 336, 216, 72);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillText('TOP UP CARD', 376, 381, 196);

    ctx2d.fillStyle = '#152538';
    ctx2d.fillRect(28, 428, w - 56, 56);
    ctx2d.fillStyle = '#8FB8DE';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('TAP CARD OR SELECT DESTINATION', w * 0.5, 463, w - 80);
  }, {
    width: 512,
    height: 512,
    roughness: 0.22,
    metalness: 0.04,
    transparent: false,
    dayEmissive: '#4C9ED9',
    dayEmissiveIntensity: 0.35,
    nightEmissive: '#8FD3F4',
    nightEmissiveIntensity: 1.25
  });

  const matHeaderDecal = makeCanvasDecal('mat_kiosk_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#162233';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, h - 12, w, 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(62, h * 0.46, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#162233';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('M', 62, h * 0.55, 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TICKETS & INFO', 108, h * 0.60, w - 128);
  }, {
    width: 512,
    height: 128,
    roughness: 0.24,
    metalness: 0.05,
    transparent: false,
    dayEmissive: '#FFF2D6',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFE8B8',
    nightEmissiveIntensity: 1.15
  });

  const matRearPlateDecal = makeCanvasDecal('mat_kiosk_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5C445';
    ctx2d.fillRect(18, 18, w - 36, 30);
    ctx2d.fillStyle = '#1A1F26';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RAIL TRANSIT AUTHORITY', w * 0.5, 40, w - 48);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('KIOSK UNIT #04-A', w * 0.5, 84, w - 44);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('240V SERVICE · AUTHORIZED ONLY', w * 0.5, 110, w - 44);
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.22,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_primary) matByName.mat_kiosk_primary.color.set(p.primary);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_accent) matByName.mat_kiosk_accent.color.set(p.accent);
    if (matByName.mat_kiosk_stone) matByName.mat_kiosk_stone.color.set(p.stone);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_kiosk_glow, gHex, 1.4);
    }
    if (matByName.mat_kiosk_screen_decal) {
      setDayEmissive(matByName.mat_kiosk_screen_decal, '#4C9ED9', 0.35);
      setNightEmissive(matByName.mat_kiosk_screen_decal, '#8FD3F4', 1.25);
    }
    if (matByName.mat_kiosk_header_decal) {
      setDayEmissive(matByName.mat_kiosk_header_decal, '#FFF2D6', 0.25);
      setNightEmissive(matByName.mat_kiosk_header_decal, '#FFE8B8', 1.15);
    }
  });

  // 1. Concrete Plinth & Corner Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, 2, 2.6, 0.96));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRoundedBox(L.bodyW + 0.06, 0.055, L.bodyD + 0.06, 0.012, 2, 2.5);
  const collarMesh = makeMesh('kiosk_base_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.plinthH + 0.02, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.026, 0.085, 0.008, 1, 3.0));
  const boltHeadGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.022, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.plinthW * 0.5 - 0.075);
      const pz = sz * (L.plinthD * 0.5 - 0.075);
      const plate = makeMesh(`kiosk_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltPlateGeo, matMetal);
      plate.position.set(px, L.plinthH + 0.004, pz);
      animGroup.add(plate);
      const head = makeMesh(`kiosk_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltHeadGeo, matTrim);
      head.position.set(px, L.plinthH + 0.022, pz);
      animGroup.add(head);
    }
  }
  boltPlateGeo.dispose();
  boltHeadGeo.dispose();

  // 2. Main Monolith Housing & Side Rib Trim
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036, 2, smooth, 0.985);
  const bodyMesh = markNamedPart(makeMesh('kiosk_body', bodyGeo, matPrimary));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.bodyH - 0.14, L.bodyD - 0.12, 0.010, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`kiosk_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.004), L.bodyBotY + L.bodyH * 0.5, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  const accentBandGeo = makeRoundedBox(L.bodyW + 0.024, 0.055, L.bodyD + 0.024, 0.010, 1, 2.8);
  const accentBand = makeMesh('kiosk_accent_band', accentBandGeo, matAccent);
  accentBand.position.set(0, L.headerY - L.headerH * 0.5 - 0.048, 0);
  animGroup.add(accentBand);
  accentBandGeo.dispose();

  // 3. Ergonomic Transaction Counter Shelf & Payment Hardware
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.018, 2, 2.5));
  const counterMesh = markNamedPart(makeMesh('kiosk_counter_ledge', counterGeo, matTrim));
  counterMesh.position.set(0, L.counterY, L.counterZ);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const counterTrimGeo = makeRoundedBox(L.counterW - 0.04, 0.018, 0.026, 0.005, 1, 2.8);
  const counterTrim = makeMesh('kiosk_counter_front_trim', counterTrimGeo, matMetal);
  counterTrim.position.set(0, L.counterY, L.counterZ + L.counterD * 0.5 + 0.004);
  animGroup.add(counterTrim);
  counterTrimGeo.dispose();

  const counterTopY = L.counterY + L.counterH * 0.5;
  const keypadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.028, 0.14, 0.008, 1, 2.8));
  const keypadBase = markNamedPart(makeMesh('kiosk_pin_pad', keypadBaseGeo, matMetal));
  keypadBase.position.set(0.14, counterTopY + 0.008, L.bodyFrontZ + 0.06);
  keypadBase.rotation.x = 0.14;
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const keyBtnGeo = makeRoundedBox(0.026, 0.014, 0.024, 0.004, 1, 2.8);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const btn = makeMesh(`kiosk_key_${row}_${col}`, keyBtnGeo, matTrim);
      btn.position.set(0.095 + col * 0.036, counterTopY + 0.022 - row * 0.004, L.bodyFrontZ + 0.03 + row * 0.032);
      btn.rotation.x = 0.14;
      animGroup.add(btn);
    }
  }
  keyBtnGeo.dispose();

  // Contactless NFC Card Reader on Upper-Right Front
  const nfcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.055, 0.012, 2, 2.5));
  const nfcMesh = markNamedPart(makeMesh('kiosk_nfc_reader', nfcGeo, matTrim));
  nfcMesh.position.set(0.35, L.dispCenterY - 0.12, L.bodyFrontZ + 0.018);
  animGroup.add(nfcMesh);
  nfcGeo.dispose();

  const nfcLedGeo = makeRoundedBox(0.095, 0.018, 0.016, 0.005, 1, 2.8);
  const nfcLed = makeMesh('kiosk_nfc_led', nfcLedGeo, matGlow, false);
  nfcLed.position.set(0.35, L.dispCenterY - 0.06, L.bodyFrontZ + 0.044);
  animGroup.add(nfcLed);
  nfcLedGeo.dispose();

  // Bill/Coin Slot & Ticket Dispenser Chute
  const billSlotGeo = makeRecessedPanel(0.14, 0.11, 0.05, 0.022, 0.024, 0.006, { face: '+z' });
  const billSlot = makeMesh('kiosk_bill_slot', billSlotGeo, matMetal);
  billSlot.position.set(0.35, L.dispCenterY - 0.30, L.bodyFrontZ + 0.016);
  animGroup.add(billSlot);
  billSlotGeo.dispose();

  const chuteGeo = makeRecessedPanel(0.20, 0.095, 0.06, 0.022, 0.032, 0.006, { face: '+z' });
  const chuteMesh = markNamedPart(makeMesh('kiosk_ticket_chute', chuteGeo, matTrim));
  chuteMesh.position.set(-0.24, counterTopY + 0.055, L.bodyFrontZ + 0.018);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const ticketGeo = makeRoundedBox(0.085, 0.006, 0.075, 0.002, 1, 2.6);
  const ticketStub = makeMesh('kiosk_ticket_stub', ticketGeo, matPaper);
  ticketStub.position.set(-0.24, counterTopY + 0.042, L.bodyFrontZ + 0.052);
  ticketStub.rotation.x = 0.22;
  animGroup.add(ticketStub);
  ticketGeo.dispose();

  // 4. Upper Recessed Touchscreen Display & Header Lightbox
  const dispGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.048, 0.036, 0.012, { face: '+z' });
  const dispMesh = markNamedPart(makeMesh('kiosk_display_bay', dispGeo, matTrim));
  dispMesh.position.set(L.dispCenterX, L.dispCenterY, L.bodyFrontZ + L.dispD * 0.5 - 0.014);
  animGroup.add(dispMesh);
  dispGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.dispW - 0.105, L.dispH - 0.105, 0.012, 0.004, 1, 2.8);
  const screenBacking = makeMesh('kiosk_screen_backing', screenBackingGeo, matTrim);
  screenBacking.position.set(L.dispCenterX, L.dispCenterY, L.dispFrontZ - 0.034);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('kiosk_touchscreen_decal', screenBacking, matScreenDecal, [L.dispW - 0.115, L.dispH - 0.115], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.dispW - 0.10, L.dispH - 0.10, 0.008, 0.003, 1, 2.8);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(L.dispCenterX, L.dispCenterY, L.dispFrontZ - 0.014);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const headerGeo = makeRecessedPanel(L.headerW, L.headerH, L.headerD, 0.028, 0.022, 0.008, { face: '+z' });
  const headerMesh = markNamedPart(makeMesh('kiosk_header_box', headerGeo, matTrim));
  headerMesh.position.set(0, L.headerY, L.bodyFrontZ + L.headerD * 0.5 - 0.016);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerBackingGeo = makeRoundedBox(L.headerW - 0.062, L.headerH - 0.062, 0.010, 0.003, 1, 2.8);
  const headerBacking = makeMesh('kiosk_header_backing', headerBackingGeo, matTrim);
  headerBacking.position.set(0, L.headerY, L.bodyFrontZ + L.headerD - 0.036);
  animGroup.add(headerBacking);
  headerBackingGeo.dispose();

  mountSurfaceDecal('kiosk_header_decal', headerBacking, matHeaderDecal, [L.headerW - 0.068, L.headerH - 0.068], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Lower Recessed Service Bay + Internal Printer Roll + Hinged Access Door (door_l_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.042, L.bayD - 0.024, 0.010, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('kiosk_service_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayY, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const printerGeo = makeRoundedBox(0.32, 0.18, 0.075, 0.010, 1, 2.8);
  const printerBox = makeMesh('kiosk_internal_printer', printerGeo, matMetal);
  printerBox.position.set(-0.08, L.bayY + 0.08, L.bayZ + 0.004);
  animGroup.add(printerBox);
  printerGeo.dispose();

  const rollHalfW = 0.075;
  const rRoll = 0.068;
  const rollGeo = makeLatheProfile([
    [0, -rollHalfW],
    [rRoll, -rollHalfW],
    [rRoll, rollHalfW],
    [0, rollHalfW]
  ], 16);
  const paperRoll = markNamedPart(makeMesh('kiosk_paper_roll', rollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(0.16, L.bayY - 0.06, L.bayZ + 0.008);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const serviceLedGeo = new THREE.SphereGeometry(0.014, 8, 6);
  const serviceLed = makeMesh('kiosk_service_led', serviceLedGeo, matGlow, false);
  serviceLed.position.set(-0.20, L.bayY + 0.14, L.bayZ + 0.044);
  animGroup.add(serviceLed);
  serviceLedGeo.dispose();

  const doorW = L.bayW - 0.056;
  const doorH = L.bayH - 0.056;
  const doorThick = 0.026;
  const doorHingeX = -doorW * 0.5;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.bayY, L.bayFrontZ + 0.004], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008, 2, 2.5));
  const doorMesh = markNamedPart(makeMesh('kiosk_service_door', doorGeo, matPrimary));
  doorMesh.position.set(doorW * 0.5, 0, doorThick * 0.5);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.14, 0.032, 0.006, 1, 2.8));
  const doorHandle = makeMesh('kiosk_door_handle', handleGeo, matMetal);
  doorHandle.position.set(doorW - 0.055, 0.02, doorThick + 0.014);
  doorLOffset.add(doorHandle);
  handleGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.018, 10);
  const doorLock = makeMesh('kiosk_door_lock', lockCylGeo, matMetal);
  doorLock.rotation.x = Math.PI * 0.5;
  doorLock.position.set(doorW - 0.055, 0.13, doorThick + 0.006);
  doorLOffset.add(doorLock);
  lockCylGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.055, 8);
  for (const [hIdx, hy] of [[1, -doorH * 0.32], [2, doorH * 0.32]]) {
    const knuckle = makeMesh(`kiosk_door_hinge_${hIdx}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(0, hy, 0.008);
    doorLOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Roof Cap & Optional Cantilevered Weather Canopy
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04, 0.056, L.bodyD + 0.04, 0.014, 2, 2.5));
  const roofCap = markNamedPart(makeMesh('kiosk_roof_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.bodyTopY + 0.022, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const sensorGeo = makeLatheProfile([
    [0, 0],
    [0.065, 0],
    [0.062, 0.025],
    [0.046, 0.048],
    [0, 0.056]
  ], 14);
  const roofSensor = makeMesh('kiosk_roof_sensor', sensorGeo, matMetal);
  roofSensor.position.set(-0.22, L.bodyTopY + 0.046, -0.06);
  animGroup.add(roofSensor);
  sensorGeo.dispose();

  let topSocketY = L.bodyTopY + 0.056;
  if (hasOverheadCanopy) {
    const canopyW = L.bodyW + 0.34;
    const canopyBaseY = L.bodyTopY + 0.05;
    const canopyPts = [
      [-0.36, 0.00],
      [0.64, 0.08],
      [0.68, 0.16],
      [0.44, 0.21],
      [-0.34, 0.13]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyPts, canopyW, 0.014, {
      axis: 'x',
      cornerRadius: 0.022,
      bevelSegments: 2
    }));
    const canopyMesh = markNamedPart(makeMesh('kiosk_canopy_roof', canopyGeo, matPrimary));
    canopyMesh.position.set(0, canopyBaseY, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const fasciaGeo = makeRoundedBox(canopyW + 0.02, 0.034, 0.045, 0.008, 1, 2.8);
    const fasciaMesh = makeMesh('kiosk_canopy_fascia', fasciaGeo, matAccent);
    fasciaMesh.position.set(0, canopyBaseY + 0.125, 0.675);
    animGroup.add(fasciaMesh);
    fasciaGeo.dispose();

    const downlightGeo = makeRoundedBox(L.bodyW - 0.14, 0.022, 0.09, 0.006, 1, 2.8);
    const downlight = markNamedPart(makeMesh('kiosk_canopy_light', downlightGeo, matGlow, false));
    downlight.position.set(0, canopyBaseY + 0.036, 0.44);
    animGroup.add(downlight);
    downlightGeo.dispose();

    for (const sx of [-1, 1]) {
      const strutX = sx * (L.bodyW * 0.5 - 0.03);
      makeStrutBetween(
        `kiosk_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
        [strutX, L.bodyTopY - 0.24, L.bodyFrontZ - 0.04],
        [strutX, canopyBaseY + 0.075, 0.50],
        [0.024, 0.020],
        matMetal,
        { embed: 0.03, radialSeg: 10, parent: animGroup }
      );
    }
    topSocketY = canopyBaseY + 0.215;
  }

  // 7. Optional Asymmetric Side Transit Map Wing & Brochure Pocket
  const mapGroupMeshes = [];
  if (hasSideMapBoard) {
    const mapFrameGeo = makeRecessedPanel(L.mapW, L.mapH, L.mapD, 0.036, 0.022, 0.010, { face: '+z' });
    const mapFrame = markNamedPart(makeMesh('kiosk_map_frame', mapFrameGeo, matTrim));
    mapFrame.position.set(L.mapX, L.mapY, 0.02);
    animGroup.add(mapFrame);
    mapGroupMeshes.push(mapFrame);
    mapFrameGeo.dispose();

    const mapBackingGeo = makeRoundedBox(L.mapW - 0.078, L.mapH - 0.078, 0.012, 0.003, 1, 2.8);
    const mapBacking = makeMesh('kiosk_map_backing', mapBackingGeo, matPaper);
    mapBacking.position.set(L.mapX, L.mapY, 0.02 + L.mapD * 0.5 - 0.024);
    animGroup.add(mapBacking);
    mapBackingGeo.dispose();

    const matMapDecal = makeCanvasDecal('mat_kiosk_map_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F3E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E3A5F';
      ctx2d.fillRect(0, 0, w, 64);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('TRANSIT MAP', w * 0.5, 42, w - 32);

      const drawLine = (pts, col) => {
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        pts.forEach(([x, y], i) => {
          if (i === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        });
        ctx2d.stroke();
        pts.forEach(([x, y]) => {
          ctx2d.fillStyle = '#FFFFFF';
          ctx2d.beginPath();
          ctx2d.arc(x, y, 7, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.strokeStyle = '#1E2A38';
          ctx2d.lineWidth = 3;
          ctx2d.stroke();
        });
      };
      drawLine([[44, 110], [118, 185], [118, 310], [212, 415]], '#2B6FD6');
      drawLine([[215, 118], [160, 210], [118, 250], [46, 365]], '#D63B4B');
      drawLine([[36, 250], [118, 250], [220, 250]], '#3B9C5A');

      ctx2d.fillStyle = '#2B3440';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('ZONE A · B · C', w * 0.5, h - 26, w - 36);
    }, {
      width: 256,
      height: 512,
      roughness: 0.42,
      metalness: 0.02,
      transparent: false
    });
    mountSurfaceDecal('kiosk_map_decal', mapBacking, matMapDecal, [L.mapW - 0.088, L.mapH - 0.088], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const mapGlassGeo = makeRoundedBox(L.mapW - 0.072, L.mapH - 0.072, 0.008, 0.003, 1, 2.8);
    const mapGlass = makeMesh('kiosk_map_glass', mapGlassGeo, matGlass, false);
    mapGlass.position.set(L.mapX, L.mapY, 0.02 + L.mapD * 0.5 - 0.006);
    animGroup.add(mapGlass);
    mapGlassGeo.dispose();

    for (const [bIdx, by] of [[1, L.mapY + L.mapH * 0.30], [2, L.mapY - L.mapH * 0.30]]) {
      makeStrutBetween(
        `kiosk_map_bracket_${bIdx}`,
        [L.bodyW * 0.5 - 0.02, by, 0.02],
        [L.mapX - L.mapW * 0.5 + 0.02, by, 0.02],
        0.024,
        matMetal,
        { embed: 0.025, radialSeg: 8, parent: animGroup }
      );
    }

    const pocketGeo = makeRecessedPanel(0.28, 0.19, 0.075, 0.018, 0.052, 0.006, { upAxis: '+y' });
    const pocketMesh = markNamedPart(makeMesh('kiosk_brochure_pocket', pocketGeo, matAccent));
    pocketMesh.position.set(L.mapX, L.mapY - L.mapH * 0.5 - 0.14, 0.045);
    animGroup.add(pocketMesh);
    mapGroupMeshes.push(pocketMesh);
    pocketGeo.dispose();

    makeStrutBetween(
      'kiosk_pocket_stay',
      [L.mapX, L.mapY - L.mapH * 0.5 + 0.02, 0.025],
      [L.mapX, L.mapY - L.mapH * 0.5 - 0.08, 0.035],
      0.018,
      matMetal,
      { embed: 0.02, radialSeg: 8, parent: animGroup }
    );

    const leafletGeo = makeRoundedBox(0.095, 0.18, 0.010, 0.002, 1, 2.6);
    for (const [lIdx, lx, rotZ] of [[1, -0.055, 0.07], [2, 0.055, -0.06]]) {
      const leaf = makeMesh(`kiosk_leaflet_${lIdx}`, leafletGeo, matPaper);
      leaf.position.set(L.mapX + lx, L.mapY - L.mapH * 0.5 - 0.09, 0.045);
      leaf.rotation.z = rotZ;
      animGroup.add(leaf);
    }
    leafletGeo.dispose();
  }

  // 8. Back-3/4 Polish: Rear Louver Vent Bay, Conduit Box & Authority Plate
  const rearVentW = 0.62;
  const rearVentH = 0.44;
  const rearVentY = L.bodyBotY + L.bodyH * 0.64;
  const rearVentGeo = makeRecessedPanel(rearVentW, rearVentH, 0.06, 0.036, 0.032, 0.008, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('kiosk_rear_vent_bay', rearVentGeo, matTrim));
  rearVent.position.set(0, rearVentY, L.bodyBackZ - 0.012);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(rearVentW - 0.08, 0.022, 0.028, 0.005, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`kiosk_rear_louver_${i + 1}`, louverGeo, matMetal);
    slat.position.set(0, rearVentY - 0.12 + i * 0.08, L.bodyBackZ - 0.026);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.18, 0.065, 0.010, 1, 2.8));
  const conduitBox = makeMesh('kiosk_rear_conduit_box', conduitBoxGeo, matTrim);
  conduitBox.position.set(-0.22, L.plinthH + 0.36, L.bodyBackZ - 0.022);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  makeStrutBetween(
    'kiosk_rear_conduit_pipe',
    [-0.22, L.plinthH + 0.28, L.bodyBackZ - 0.022],
    [-0.22, L.plinthH + 0.02, L.bodyBackZ - 0.022],
    0.022,
    matMetal,
    { embed: 0.025, radialSeg: 10, parent: animGroup }
  );

  mountSurfaceDecal('kiosk_rear_plate_decal', bodyMesh, matRearPlateDecal, [0.34, 0.17], {
    face: '-z',
    offsetUV: [0.16, -L.bodyH * 0.22],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 9. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.bayY, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0.10], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.22, counterTopY + 0.004, L.bodyFrontZ + 0.09], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, bodyMesh, counterMesh, roofCap], {
    name: 'col_kiosk_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (mapGroupMeshes.length > 0) {
    addAutoCollider(mapGroupMeshes, {
      name: 'col_kiosk_map_wing',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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