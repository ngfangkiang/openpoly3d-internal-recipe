// Asset: train_station_ticket_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Tactile vinyl-chibi transit ticket kiosk with recessed touchscreen, service bay, NFC pad, canopy & side map.

export const meta = {
  id: 'train_station_ticket_machine',
  name: 'Train Station Ticket Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'openable_service_bay', 'customizable_colorway'],
  sceneTags: ['train_station', 'ticket_machine', 'kiosk', 'metro', 'transit', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Ticket and coin dispenser tray recess for printed ticket or coin pickups',
    interior_socket: 'Inside lower service bay behind hinged maintenance door for cashbox or paper roll',
    top_stack: 'Top crown surface for mounting station beacons, cameras, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_cobalt',
      options: ['metro_cobalt', 'express_crimson', 'emerald_tram']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.92,
      min: 1.65,
      max: 2.15,
      step: 0.05
    },
    hasTopCanopy: {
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
      label: 'Metro Cobalt Kiosk',
      values: { colorway: 'metro_cobalt', accentColor: '', machineHeight: 1.92, hasTopCanopy: true, hasSideMapBoard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Tram Terminal',
      values: { colorway: 'emerald_tram', accentColor: '', machineHeight: 1.65, hasTopCanopy: false, hasSideMapBoard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Express Kiosk (Service Open)',
      values: { colorway: 'express_crimson', accentColor: '', machineHeight: 2.15, hasTopCanopy: true, hasSideMapBoard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Station Terminal',
      values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', machineHeight: 1.95, hasTopCanopy: true, hasSideMapBoard: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Canopy-Free Concourse Unit',
      values: { colorway: 'express_crimson', accentColor: '#FF9E2C', machineHeight: 1.80, hasTopCanopy: false, hasSideMapBoard: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'station_platform_bench',
    'metro_turnstile_gate',
    'hanging_departure_board',
    'station_trash_recycling_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_cobalt', 'express_crimson', 'emerald_tram'], 'metro_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineHeight = clamp(options.machineHeight, 1.65, 2.15, 1.92);
  const hasTopCanopy = options.hasTopCanopy !== undefined ? Boolean(options.hasTopCanopy) : true;
  const hasSideMapBoard = options.hasSideMapBoard !== undefined ? Boolean(options.hasSideMapBoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, machineHeight, hasTopCanopy, hasSideMapBoard, openAmount, nightMode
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
    metro_cobalt: {
      body: '#2F6FD6',
      bezel: '#DDE4EC',
      dark: '#38404B',
      metal: '#B8C4D0',
      accent: '#00E5FF',
      headerBg: '#1B3F8B',
      ticket: '#FFF6E5'
    },
    express_crimson: {
      body: '#C93B4B',
      bezel: '#EFE8DC',
      dark: '#353B43',
      metal: '#D4A24C',
      accent: '#FF9E2C',
      headerBg: '#7C1F2B',
      ticket: '#FFF8E8'
    },
    emerald_tram: {
      body: '#3B8C5A',
      bezel: '#EAE2D0',
      dark: '#3A3A36',
      metal: '#D4A24C',
      accent: '#4CE0A8',
      headerBg: '#1F5738',
      ticket: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_cobalt;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = machineHeight / 1.92;
  const bodyW = 0.86 * S;
  const bodyD = 0.58 * S;
  const footH = 0.075 * S;
  const lowerH = 0.72 * S;
  const serviceDepth = 0.22 * S;
  const bayW = bodyW - 0.14 * S;
  const bayH = lowerH - 0.14 * S;
  const doorThick = 0.028 * S;
  const consoleY = footH + lowerH;
  const consoleH = 0.26 * S;
  const consoleD = bodyD + 0.11 * S;
  const consoleZ = 0.055 * S;
  const consoleFrontZ = consoleZ + consoleD * 0.5;
  const upperH = 0.64 * S;
  const upperD = bodyD - 0.04 * S;
  const upperZ = -0.02 * S;
  const upperBaseY = consoleY + consoleH - 0.010 * S;
  const screenW = bodyW - 0.22 * S;
  const screenH = upperH - 0.18 * S;
  const crownY = upperBaseY + upperH;
  const canopyH = hasTopCanopy ? 0.22 * S : 0.055 * S;
  const totalH = crownY + canopyH;
  const rRoll = 0.068 * S;
  const rBeacon = 0.044 * S;
  const rBolt = 0.012 * S;
  const rConduit = 0.020 * S;
  const mapBoardW = 0.44 * S;
  const mapBoardH = 0.68 * S;
  const mapBoardD = 0.036 * S;
  const mapOffsetX = bodyW * 0.5 + 0.095 * S + mapBoardW * 0.5;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, serviceDepth, bayW, bayH, doorThick,
    consoleY, consoleH, consoleD, consoleZ, consoleFrontZ,
    upperH, upperD, upperZ, upperBaseY, screenW, screenH,
    crownY, canopyH, totalH, rRoll, rBeacon, rBolt, rConduit,
    mapBoardW, mapBoardH, mapBoardD, mapOffsetX
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBezel = makeMat('mat_kiosk_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.48, metalness: 0.06
  });
  const matDark = makeMat('mat_kiosk_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.03,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTicket = makeMat('mat_kiosk_ticket', 'cloth_accent', {
    color: pal.ticket, roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matEmissive = makeMat('mat_kiosk_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAlertBtn = makeMat('mat_kiosk_alert_btn', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.22, metalness: 0.08,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25
  });
  const matKeyGreen = makeMat('mat_kiosk_key_green', 'cloth_accent', {
    color: '#3FB950', roughness: 0.44, metalness: 0.04
  });
  const matKeyRed = makeMat('mat_kiosk_key_red', 'cloth_accent', {
    color: '#E04850', roughness: 0.44, metalness: 0.04
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1C2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E4C9A';
    ctx2d.fillRect(0, 0, w, 66);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO EXPRESS TICKETS', 22, 42, w - 130);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ZONE 1-3', w - 22, 41, 108);

    // Route strip diagram
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(42, 118);
    ctx2d.lineTo(w - 42, 118);
    ctx2d.stroke();
    const stops = [
      [58, 'WEST'],
      [182, 'CENTRAL'],
      [326, 'PLAZA'],
      [452, 'HARBOR']
    ];
    for (const [sx, label] of stops) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, 118, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#0F1C2E';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
      ctx2d.fillStyle = '#D8E6F8';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(label, sx, 148, 92);
    }

    // Fare tiles
    const fares = [
      ['SINGLE', '$2.50', '#2F6FD6'],
      ['RETURN', '$4.50', '#3B8C5A'],
      ['DAY PASS', '$8.00', '#D48A2C']
    ];
    for (let i = 0; i < fares.length; i++) {
      const fx = 24 + i * 160;
      const fy = 178;
      ctx2d.fillStyle = fares[i][2];
      ctx2d.fillRect(fx, fy, 144, 112);
      ctx2d.strokeStyle = '#8FD3F4';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(fx + 2, fy + 2, 140, 108);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(fares[i][0], fx + 72, fy + 40, 128);
      ctx2d.font = 'bold 30px monospace';
      ctx2d.fillText(fares[i][1], fx + 72, fy + 84, 128);
    }

    ctx2d.fillStyle = '#193252';
    ctx2d.fillRect(24, 310, w - 48, 48);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD OR INSERT COINS TO BEGIN', w * 0.5, 341, w - 72);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.04,
    transparent: false,
    dayEmissive: '#A8D8FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#C2E8FF', nightEmissiveIntensity: 1.05
  });

  const matHeaderDecal = makeCanvasDecal('mat_kiosk_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized train front icon
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(32, 34, 64, 72);
    ctx2d.fillStyle = '#102038';
    ctx2d.fillRect(42, 44, 44, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(46, 88, 6, 0, Math.PI * 2);
    ctx2d.arc(82, 88, 6, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TICKETS', 118, 92, w - 148);
  }, {
    width: 512, height: 140, roughness: 0.24, metalness: 0.04,
    transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFF4DC', nightEmissiveIntensity: 1.15
  });

  const matNfcDecal = makeCanvasDecal('mat_kiosk_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    for (const r of [24, 44, 64]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.46, r, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP PAY', w * 0.5, h - 24, w - 32);
  }, {
    width: 192, height: 192, roughness: 0.26, metalness: 0.06,
    transparent: false,
    dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matMapDecal = makeCanvasDecal('mat_kiosk_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#24344A';
    ctx2d.fillRect(0, 0, w, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RAIL NETWORK', w * 0.5, 34, w - 28);
    // Blue vertical line
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(82, 80);
    ctx2d.lineTo(82, 240);
    ctx2d.lineTo(176, 336);
    ctx2d.stroke();
    // Red diagonal line
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(212, 88);
    ctx2d.lineTo(140, 178);
    ctx2d.lineTo(54, 322);
    ctx2d.stroke();
    // Green loop line
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 178);
    ctx2d.lineTo(222, 178);
    ctx2d.stroke();
    const hubs = [[82, 178], [140, 178], [82, 240], [176, 336], [212, 88]];
    for (const [hx, hy] of hubs) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(hx, hy, 9, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#24344A';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 384, roughness: 0.36, metalness: 0.02,
    transparent: false
  });

  const matRearPlateDecal = makeCanvasDecal('mat_kiosk_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRANSIT KIOSK MK-IV', w * 0.5, 42, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('240V AC · SERVICE BAY', w * 0.5, 74, w - 28);
  }, {
    width: 256, height: 96, roughness: 0.34, metalness: 0.25,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_cobalt;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_bezel) matByName.mat_kiosk_bezel.color.set(p.bezel);
    if (matByName.mat_kiosk_dark) matByName.mat_kiosk_dark.color.set(p.dark);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_ticket) matByName.mat_kiosk_ticket.color.set(p.ticket);
    if (matByName.mat_kiosk_emissive) {
      matByName.mat_kiosk_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_kiosk_emissive, gHex, 1.45);
    }
    if (matByName.mat_kiosk_alert_btn) {
      setDayEmissive(matByName.mat_kiosk_alert_btn, '#FF9E2C', 0.18);
      setNightEmissive(matByName.mat_kiosk_alert_btn, '#FF9E2C', 1.25);
    }
    if (matByName.mat_kiosk_screen_decal) {
      setDayEmissive(matByName.mat_kiosk_screen_decal, '#A8D8FF', 0.28);
      setNightEmissive(matByName.mat_kiosk_screen_decal, '#C2E8FF', 1.05);
    }
    if (matByName.mat_kiosk_header_decal) {
      setDayEmissive(matByName.mat_kiosk_header_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_kiosk_header_decal, '#FFF4DC', 1.15);
    }
    if (matByName.mat_kiosk_nfc_decal) {
      setDayEmissive(matByName.mat_kiosk_nfc_decal, '#4CE8FF', 0.16);
      setNightEmissive(matByName.mat_kiosk_nfc_decal, gHex, 0.95);
    }
  });

  // 1. Plinth & Leveling Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04 * S, L.footH, L.bodyD + 0.04 * S, 0.016 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, L.footH * 0.62, 0.018 * S, 0.005 * S, 1, 2.8));
  const kickPlate = makeMesh('kiosk_kick_plate', kickPlateGeo, matMetal);
  kickPlate.position.set(0, L.footH * 0.45, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  // 2. Lower Pedestal with True Hollow Service Bay
  const lowerGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.068 * S, L.serviceDepth, 0.016 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('kiosk_lower_pedestal', lowerGeo, matBody));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Interior Service Bay Contents (Cashbox & Thermal Ticket Roll)
  const cashboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.42, L.bayH * 0.58, L.serviceDepth * 0.68, 0.014 * S, 2, 2.6));
  const cashbox = markNamedPart(makeMesh('service_cashbox', cashboxGeo, matDark));
  cashbox.position.set(L.bayW * 0.22, L.footH + L.lowerH * 0.42, L.bodyD * 0.5 - L.serviceDepth * 0.52);
  animGroup.add(cashbox);
  cashboxGeo.dispose();

  const cashHandleGeo = makeRoundedBox(L.bayW * 0.22, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const cashHandle = makeMesh('service_cashbox_handle', cashHandleGeo, matMetal);
  cashHandle.position.set(L.bayW * 0.22, L.footH + L.lowerH * 0.44, L.bodyD * 0.5 - L.serviceDepth * 0.16);
  animGroup.add(cashHandle);
  cashHandleGeo.dispose();

  const rollGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rRoll, -0.055 * S], [L.rRoll, 0.055 * S], [0, 0.055 * S]
  ], 18);
  const paperRoll = markNamedPart(makeMesh('service_paper_roll', rollGeo, matTicket));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(-L.bayW * 0.22, L.footH + L.lowerH * 0.52, L.bodyD * 0.5 - L.serviceDepth * 0.52);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const rollAxle = makeStrutBetween(
    'service_roll_axle',
    [-L.bayW * 0.36, L.footH + L.lowerH * 0.52, L.bodyD * 0.5 - L.serviceDepth * 0.52],
    [-L.bayW * 0.08, L.footH + L.lowerH * 0.52, L.bodyD * 0.5 - L.serviceDepth * 0.52],
    0.014 * S, matMetal, { embed: 0.012 * S, parent: animGroup }
  );
  void rollAxle;

  // Hinged Front Service Door (Zeroed Rest Pose)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.bayW * 0.5 - 0.008 * S,
    L.footH + L.lowerH * 0.5,
    L.bodyD * 0.5 + 0.006 * S
  ], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.024 * S, L.bayH + 0.024 * S, L.doorThick, 0.012 * S, 2, smoothVal));
  const doorMesh = markNamedPart(makeMesh('service_door_leaf', doorGeo, matBezel));
  doorMesh.position.set((L.bayW + 0.016 * S) * 0.5, 0, L.doorThick * 0.5);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const doorTrimGeo = makeRoundedBox(L.bayW * 0.86, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.6);
  const doorStripeTop = makeMesh('service_door_stripe_top', doorTrimGeo, matBody);
  doorStripeTop.position.set((L.bayW + 0.016 * S) * 0.5, L.bayH * 0.34, L.doorThick + 0.004 * S);
  doorLOffset.add(doorStripeTop);
  const doorStripeBot = makeMesh('service_door_stripe_bot', doorTrimGeo, matBody);
  doorStripeBot.position.set((L.bayW + 0.016 * S) * 0.5, -L.bayH * 0.34, L.doorThick + 0.004 * S);
  doorLOffset.add(doorStripeBot);
  doorTrimGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.13 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const doorHandle = makeMesh('service_door_handle', doorHandleGeo, matMetal);
  doorHandle.position.set(L.bayW - 0.055 * S, 0.02 * S, L.doorThick + 0.016 * S);
  doorLOffset.add(doorHandle);
  doorHandleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.055 * S, 8);
  for (const [hi, hy] of [[1, L.bayH * 0.30], [2, -L.bayH * 0.30]]) {
    const knuckle = makeMesh(`service_door_hinge_${hi}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(0.002 * S, hy, L.doorThick * 0.4);
    doorLOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 3. Ergonomic Protruding Control Console Desk
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.consoleH, L.consoleD, 0.022 * S, 2, smoothVal));
  const consoleMesh = markNamedPart(makeMesh('kiosk_control_console', consoleGeo, matBezel));
  consoleMesh.position.set(0, L.consoleY + L.consoleH * 0.5 - 0.006 * S, L.consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  // Recessed Ticket & Coin Pickup Hopper (Left-Lower Console)
  const hopperW = L.bodyW * 0.42;
  const hopperH = L.consoleH * 0.62;
  const hopperGeo = makeRecessedPanel(hopperW, hopperH, 0.095 * S, 0.024 * S, 0.068 * S, 0.010 * S, { upAxis: '+z' });
  const hopperMesh = markNamedPart(makeMesh('ticket_pickup_hopper', hopperGeo, matDark));
  hopperMesh.position.set(-L.bodyW * 0.21, L.consoleY + L.consoleH * 0.44, L.consoleFrontZ - 0.032 * S);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const printedTicketGeo = makeRoundedBox(0.095 * S, 0.008 * S, 0.058 * S, 0.002 * S, 1, 2.4);
  const printedTicket = makeMesh('dispensed_ticket_stub', printedTicketGeo, matTicket);
  printedTicket.position.set(-L.bodyW * 0.21, L.consoleY + L.consoleH * 0.28, L.consoleFrontZ - 0.012 * S);
  printedTicket.rotation.set(0.14, 0.08, 0);
  animGroup.add(printedTicket);
  printedTicketGeo.dispose();

  // Tactile Keypad Block (Center Console)
  const keypadFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.145 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const keypadFrame = markNamedPart(makeMesh('kiosk_keypad_frame', keypadFrameGeo, matDark));
  keypadFrame.position.set(0.085 * S, L.consoleY + L.consoleH * 0.52, L.consoleFrontZ + 0.006 * S);
  animGroup.add(keypadFrame);
  keypadFrameGeo.dispose();

  const keyGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const kMat = (r === 2 && c === 0) ? matKeyRed : (r === 2 && c === 2) ? matKeyGreen : matMetal;
      const key = makeMesh(`keypad_btn_${r}_${c}`, keyGeo, kMat);
      key.position.set(
        0.085 * S + (c - 1) * 0.036 * S,
        L.consoleY + L.consoleH * 0.52 + (1 - r) * 0.034 * S,
        L.consoleFrontZ + 0.020 * S
      );
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  // Bill Acceptor + Glowing Slot + Coin Slot + Articulated Coin Return Lever (Right Console)
  const billBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.032 * S, 0.009 * S, 1, 2.8));
  const billBezel = markNamedPart(makeMesh('bill_acceptor_bezel', billBezelGeo, matDark));
  billBezel.position.set(L.bodyW * 0.30, L.consoleY + L.consoleH * 0.68, L.consoleFrontZ + 0.008 * S);
  animGroup.add(billBezel);
  billBezelGeo.dispose();

  const billGlowGeo = makeRoundedBox(0.098 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const billGlow = makeMesh('bill_slot_glow', billGlowGeo, matEmissive, false);
  billGlow.position.set(L.bodyW * 0.30, L.consoleY + L.consoleH * 0.68, L.consoleFrontZ + 0.022 * S);
  animGroup.add(billGlow);
  billGlowGeo.dispose();

  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const coinPlate = makeMesh('coin_slot_plate', coinPlateGeo, matMetal);
  coinPlate.position.set(L.bodyW * 0.30, L.consoleY + L.consoleH * 0.30, L.consoleFrontZ + 0.006 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.bodyW * 0.30,
    L.consoleY + L.consoleH * 0.25,
    L.consoleFrontZ + 0.016 * S
  ], {
    role: 'coin_return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 38] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [openAmount * 0.52, 0, 0] });
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const leverMesh = makeMesh('coin_return_lever_tab', leverGeo, matKeyRed);
  leverMesh.position.set(0, -0.008 * S, 0.012 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  // Contactless NFC Tap Pad (Top-Left Console Shelf)
  const nfcPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.026 * S, 0.125 * S, 0.008 * S, 1, 2.6));
  const nfcPad = markNamedPart(makeMesh('nfc_tap_pad', nfcPadGeo, matDark));
  nfcPad.position.set(-L.bodyW * 0.28, L.consoleY + L.consoleH + 0.004 * S, L.consoleFrontZ - 0.072 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  mountSurfaceDecal('kiosk_nfc_decal', nfcPad, matNfcDecal, [0.115 * S, 0.098 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Upper Touchscreen Housing & Backlit Display
  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.upperD, 0.078 * S, 0.072 * S, 0.018 * S, { upAxis: '+z' });
  const upperMesh = markNamedPart(makeMesh('kiosk_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.upperBaseY + L.upperH * 0.5, L.upperZ);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const screenBackingZ = L.upperZ + L.upperD * 0.5 - 0.062 * S;
  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.024 * S, 0.006 * S, 1, 2.4);
  const screenBacking = markNamedPart(makeMesh('kiosk_screen_panel', screenBackGeo, matDark));
  screenBacking.position.set(0, L.upperBaseY + L.upperH * 0.5, screenBackingZ);
  animGroup.add(screenBacking);
  screenBackGeo.dispose();

  mountSurfaceDecal('kiosk_screen_ui', screenBacking, matScreenDecal, [L.screenW * 0.94, L.screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW + 0.016 * S, L.screenH + 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.upperBaseY + L.upperH * 0.5, screenBackingZ + 0.026 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Tactile Side Selection Buttons Flanking Screen
  const sideBtnGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (let bi = 0; bi < 3; bi++) {
      const btn = makeMesh(`screen_side_btn_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, sideBtnGeo, matMetal);
      btn.position.set(
        sx * (L.bodyW * 0.5 - 0.036 * S),
        L.upperBaseY + L.upperH * 0.34 + bi * 0.095 * S,
        L.upperZ + L.upperD * 0.5 + 0.006 * S
      );
      animGroup.add(btn);
    }
  }
  sideBtnGeo.dispose();

  // 5. Top Illuminated Canopy Lightbox OR Compact Crown Cap
  if (hasTopCanopy) {
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.06 * S, L.canopyH, L.upperD + 0.14 * S, 0.024 * S, 2, smoothVal));
    const canopyMesh = markNamedPart(makeMesh('kiosk_top_canopy', canopyGeo, matBody));
    canopyMesh.position.set(0, L.crownY + L.canopyH * 0.5 - 0.012 * S, L.upperZ + 0.065 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const lightboxGeo = makeRoundedBox(L.bodyW - 0.04 * S, L.canopyH * 0.68, 0.026 * S, 0.008 * S, 1, 2.6);
    const lightbox = markNamedPart(makeMesh('kiosk_header_lightbox', lightboxGeo, matBezel));
    lightbox.position.set(0, L.crownY + L.canopyH * 0.5 - 0.012 * S, L.upperZ + 0.065 * S + (L.upperD + 0.14 * S) * 0.5 + 0.004 * S);
    animGroup.add(lightbox);
    lightboxGeo.dispose();

    mountSurfaceDecal('kiosk_header_sign', lightbox, matHeaderDecal, [(L.bodyW - 0.08 * S), L.canopyH * 0.58], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Side Canopy Gusset Brackets
    const gussetPts = [[0, 0], [0.13 * S, 0], [0.13 * S, 0.032 * S], [0.028 * S, 0.12 * S], [0, 0.12 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const gusset = makeMesh(`canopy_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matMetal);
      gusset.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.crownY - 0.125 * S, L.upperZ + L.upperD * 0.5 - 0.012 * S);
      animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Top Status Beacon Dome
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const beaconBase = makeMesh('kiosk_beacon_base', beaconBaseGeo, matDark);
    beaconBase.position.set(0, L.totalH - 0.014 * S, L.upperZ + 0.04 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const beaconDome = markNamedPart(makeMesh('kiosk_status_beacon', beaconDomeGeo, matEmissive, false));
    beaconDome.position.set(0, L.totalH + 0.010 * S, L.upperZ + 0.04 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.canopyH, L.upperD + 0.024 * S, 0.016 * S, 2, smoothVal));
    const capMesh = markNamedPart(makeMesh('kiosk_crown_cap', capGeo, matBezel));
    capMesh.position.set(0, L.crownY + L.canopyH * 0.5 - 0.010 * S, L.upperZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const capStripGeo = makeRoundedBox(L.bodyW * 0.72, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const capStrip = makeMesh('kiosk_crown_led_strip', capStripGeo, matEmissive, false);
    capStrip.position.set(0, L.crownY + L.canopyH * 0.45 - 0.010 * S, L.upperZ + L.upperD * 0.5 + 0.014 * S);
    animGroup.add(capStrip);
    capStripGeo.dispose();
  }

  // 6. Hero Asymmetry: Left (-X) Emergency Help Intercom + Optional Right (+X) Transit Route Map Board
  const intercomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.24 * S, 0.16 * S, 0.012 * S, 2, 2.6));
  const intercom = markNamedPart(makeMesh('side_help_intercom', intercomGeo, matBezel));
  intercom.position.set(-L.bodyW * 0.5 - 0.022 * S, L.upperBaseY + L.upperH * 0.34, L.upperZ + 0.04 * S);
  animGroup.add(intercom);
  intercomGeo.dispose();

  const helpBtnGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.018 * S, 12);
  const helpBtn = makeMesh('side_help_button', helpBtnGeo, matAlertBtn, false);
  helpBtn.rotation.z = Math.PI * 0.5;
  helpBtn.position.set(-L.bodyW * 0.5 - 0.052 * S, L.upperBaseY + L.upperH * 0.28, L.upperZ + 0.04 * S);
  animGroup.add(helpBtn);
  helpBtnGeo.dispose();

  let mapBoardMesh = null;
  if (hasSideMapBoard) {
    const mapY = L.upperBaseY + L.upperH * 0.42;
    const mapFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mapBoardW, L.mapBoardH, L.mapBoardD, 0.014 * S, 2, smoothVal));
    mapBoardMesh = markNamedPart(makeMesh('side_route_map_board', mapFrameGeo, matMetal));
    mapBoardMesh.position.set(L.mapOffsetX, mapY, L.upperZ + 0.02 * S);
    animGroup.add(mapBoardMesh);
    mapFrameGeo.dispose();

    mountSurfaceDecal('kiosk_route_map_decal', mapBoardMesh, matMapDecal, [L.mapBoardW * 0.88, L.mapBoardH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [si, dy] of [[1, L.mapBoardH * 0.28], [2, -L.mapBoardH * 0.28]]) {
      makeStrutBetween(
        `map_mount_arm_${si}`,
        [L.bodyW * 0.5 - 0.015 * S, mapY + dy, L.upperZ + 0.02 * S],
        [L.mapOffsetX - L.mapBoardW * 0.5 + 0.015 * S, mapY + dy, L.upperZ + 0.02 * S],
        0.020 * S, matDark, { embed: 0.015 * S, parent: animGroup }
      );
    }
  }

  // 7. Back-3/4 & Top-Down Polish (Rear Louvers, Power Conduit, Nameplate & Roof Inspection Hatch)
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.72, L.upperH * 0.46, 0.045 * S, 0.032 * S, 0.026 * S, 0.010 * S, { upAxis: '-z' });
  const rearVentPanel = markNamedPart(makeMesh('rear_vent_panel', rearPanelGeo, matDark));
  rearVentPanel.position.set(0, L.upperBaseY + L.upperH * 0.56, L.upperZ - L.upperD * 0.5 - 0.010 * S);
  animGroup.add(rearVentPanel);
  rearPanelGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.56, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, slatGeo, matMetal);
    slat.position.set(
      0,
      L.upperBaseY + L.upperH * 0.44 + vi * 0.056 * S,
      L.upperZ - L.upperD * 0.5 - 0.014 * S
    );
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rearBackPlateGeo = makeRoundedBox(L.bodyW * 0.58, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const rearBackPlate = makeMesh('rear_serial_plate', rearBackPlateGeo, matMetal);
  rearBackPlate.position.set(0, L.footH + L.lowerH * 0.66, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearBackPlate);
  rearBackPlateGeo.dispose();

  mountSurfaceDecal('kiosk_rear_plate_decal', rearBackPlate, matRearPlateDecal, [L.bodyW * 0.52, 0.115 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Armored Power Conduit on Rear-Lower Pedestal
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.065 * S, 0.010 * S, 1, 2.6));
  const jbox = makeMesh('rear_power_jbox', jboxGeo, matDark);
  jbox.position.set(-L.bodyW * 0.24, L.footH + 0.18 * S, -L.bodyD * 0.5 - 0.024 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.bodyW * 0.24, L.footH + 0.14 * S, -L.bodyD * 0.5 - 0.025 * S],
    [-L.bodyW * 0.24, L.footH + 0.06 * S, -L.bodyD * 0.5 - 0.068 * S],
    [-L.bodyW * 0.14, L.footH + 0.03 * S, -L.bodyD * 0.5 - 0.055 * S],
    [-L.bodyW * 0.10, L.footH + 0.03 * S, -L.bodyD * 0.5 + 0.010 * S]
  ], L.rConduit, 16, 8);
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matMetal);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Top-Down Inspection Hatch & Corner Bolts
  const roofPlateGeo = makeRoundedBox(L.bodyW * 0.46, 0.016 * S, L.upperD * 0.42, 0.006 * S, 1, 2.6);
  const roofPlate = makeMesh('top_inspection_plate', roofPlateGeo, matMetal);
  roofPlate.position.set(0, L.totalH - 0.008 * S, L.upperZ - 0.06 * S);
  animGroup.add(roofPlate);
  roofPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`top_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matDark);
      bolt.position.set(sx * L.bodyW * 0.19, L.totalH + 0.002 * S, L.upperZ - 0.06 * S + sz * L.upperD * 0.16);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [
    -L.bodyW * 0.21, L.consoleY + L.consoleH * 0.30, L.consoleFrontZ - 0.012 * S
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [
    0, L.footH + L.lowerH * 0.45, L.bodyD * 0.5 - L.serviceDepth * 0.48
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [
    0, L.totalH + (hasTopCanopy ? L.rBeacon + 0.012 * S : 0.004 * S), L.upperZ
  ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerMesh, consoleMesh, upperMesh], {
    name: 'col_kiosk_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (mapBoardMesh) {
    addAutoCollider(mapBoardMesh, {
      name: 'col_kiosk_side_map',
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