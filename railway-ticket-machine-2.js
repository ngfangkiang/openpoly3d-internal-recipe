// Asset: railway_ticket_machine | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'railway_ticket_machine',
  name: 'Railway Ticket Machine',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_kiosk', 'customizable_colorway'],
  sceneTags: ['railway', 'station', 'transit', 'ticket', 'kiosk', 'machine', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower service vault bay for cash cassette or maintenance props',
    top_stack: 'Top center of kiosk roof or marquee canopy for cameras, beacons, or signage',
    slot_1: 'Front stainless steel counter shelf for resting bags, wallets, or tickets'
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
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.04,
      step: 0.04
    },
    hasCanopySign: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Kiosk',
      values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 0.86, hasCanopySign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Terminal',
      values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 0.72, hasCanopySign: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Express Crimson Terminal',
      values: { colorway: 'express_crimson', accentColor: '', kioskWidth: 1.04, hasCanopySign: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Commuter Kiosk',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', kioskWidth: 0.88, hasCanopySign: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Service Open',
      values: { colorway: 'heritage_brass', accentColor: '#FF9E2C', kioskWidth: 0.96, hasCanopySign: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'station_ticket_turnstile',
    'platform_departure_board',
    'metro_waiting_bench',
    'station_trash_recycling_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'express_crimson', 'heritage_brass'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.72, 1.04, 0.86);
  const hasCanopySign = options.hasCanopySign !== undefined ? Boolean(options.hasCanopySign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasCanopySign, openAmount, nightMode, scale: scaleVal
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
    metro_blue:      { body: '#2B5EA7', trim: '#2E3440', steel: '#BCC6D2', accent: '#E8B339', led: '#00E5FF', screenBg: '#10243E' },
    express_crimson: { body: '#B8323F', trim: '#2A2E36', steel: '#C2CBD6', accent: '#F2A93B', led: '#FF9E2C', screenBg: '#23131A' },
    heritage_brass:  { body: '#2F5E4E', trim: '#362D27', steel: '#C5B89E', accent: '#D4A24C', led: '#FFCA42', screenBg: '#162620' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = kioskWidth * S;
  const cabD = 0.56 * S;
  const plinthH = 0.10 * S;
  const lowerH = 0.74 * S;
  const shelfH = 0.048 * S;
  const upperH = 0.96 * S;
  const canopyGap = 0.055 * S;
  const signBoxH = 0.19 * S;
  const frontZ = cabD * 0.5;
  const shelfY = plinthH + lowerH + shelfH * 0.5;
  const upperBaseY = plinthH + lowerH + shelfH;
  const upperTopY = upperBaseY + upperH;
  const doorW = cabW - 0.116 * S;
  const doorH = lowerH - 0.092 * S;
  const doorT = 0.026 * S;
  const doorHingeX = -cabW * 0.5 + 0.058 * S;
  const doorHingeY = plinthH + lowerH * 0.5;
  const doorHingeZ = frontZ - 0.004 * S;
  const screenW = cabW * 0.52;
  const screenH = upperH * 0.50;
  const screenX = -cabW * 0.155;
  const screenY = upperBaseY + upperH * 0.56;
  const payColX = cabW * 0.285;
  const payColW = cabW * 0.30;
  const rRoll = 0.072 * S;
  const rLed = 0.042 * S;
  const rFoot = 0.036 * S;

  const L = strictLayout({
    S, cabW, cabD, plinthH, lowerH, shelfH, upperH, canopyGap, signBoxH,
    frontZ, shelfY, upperBaseY, upperTopY,
    doorW, doorH, doorT, doorHingeX, doorHingeY, doorHingeZ,
    screenW, screenH, screenX, screenY, payColX, payColW,
    rRoll, rLed, rFoot, hasCanopySign
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.08, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_kiosk_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: '#F4EFE4', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matLed = makeMat('mat_kiosk_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(0, 0, w, 78);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO TICKETS', w * 0.5, 40, w - 36);

    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(48, 130);
    ctx2d.lineTo(220, 130);
    ctx2d.lineTo(310, 215);
    ctx2d.lineTo(464, 215);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F59E0B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(54, 240);
    ctx2d.lineTo(190, 240);
    ctx2d.lineTo(275, 165);
    ctx2d.lineTo(458, 165);
    ctx2d.stroke();

    for (const [sx, sy] of [[80, 130], [205, 130], [310, 215], [430, 215], [140, 240], [275, 165], [410, 165]]) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#0F172A';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }

    const btns = [
      { label: 'SINGLE', price: '$2.50', x: 28, y: 292, col: '#1D4ED8' },
      { label: 'DAY PASS', price: '$8.00', x: 266, y: 292, col: '#047857' },
      { label: 'EXPRESS', price: '$5.00', x: 28, y: 394, col: '#B45309' },
      { label: 'TOP UP', price: 'CARD', x: 266, y: 394, col: '#4338CA' }
    ];
    for (const b of btns) {
      ctx2d.fillStyle = b.col;
      ctx2d.fillRect(b.x, b.y, 218, 84);
      ctx2d.strokeStyle = '#E2E8F0';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(b.x, b.y, 218, 84);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(b.label, b.x + 109, b.y + 30, 198);
      ctx2d.fillStyle = '#FDE68A';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText(b.price, b.x + 109, b.y + 62, 198);
    }
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#8FD3F4', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.22,
    nightEmissive: '#A5E8FF', nightEmissiveIntensity: 0.85
  });

  const matHeaderDecal = makeCanvasDecal('mat_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(0, 0, w, 14);
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAILWAY TICKETS', w * 0.5, h * 0.52, w - 40);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.08,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.92 : 0.16,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.92
  });

  const matNfcDecal = makeCanvasDecal('mat_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    for (const r of [24, 46, 68]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.5, r, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP', w * 0.5, h * 0.84, w - 32);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.10 });

  const matSerialDecal = makeCanvasDecal('mat_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TVM-042 METRO', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#FBBF24';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('240V AC · SERVICE', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_accent) matByName.mat_kiosk_accent.color.set(p.accent);
    if (matByName.mat_kiosk_led) {
      matByName.mat_kiosk_led.color.set(lHex);
      setDayEmissive(matByName.mat_kiosk_led, lHex, 0.24);
      setNightEmissive(matByName.mat_kiosk_led, lHex, 1.45);
    }
    if (matByName.mat_screen_decal) {
      setDayEmissive(matByName.mat_screen_decal, '#8FD3F4', 0.22);
      setNightEmissive(matByName.mat_screen_decal, '#A5E8FF', 0.85);
    }
    if (matByName.mat_header_decal) {
      setDayEmissive(matByName.mat_header_decal, '#FFF6E5', 0.16);
      setNightEmissive(matByName.mat_header_decal, '#FFF6E5', 0.92);
    }
  });

  // --- Primary Base Plinth & Leveling Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.plinthH, L.cabD + 0.044 * S, 0.014 * S, 2, 2.6));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = new THREE.CylinderGeometry(L.rFoot, L.rFoot * 1.12, 0.022 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(sx * (L.cabW * 0.5 - 0.04 * S), 0.011 * S, sz * (L.cabD * 0.5 - 0.04 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- Lower Recessed Service Cabinet (Hollow Bay for Articulated Door) ---
  const lowerGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.056 * S, 0.16 * S, 0.016 * S, { face: '+z' });
  const lowerMesh = markNamedPart(makeMesh('kiosk_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Interior Ticket Roll Drum & Cash Cassette (Visible when Door Opens)
  const rollGeo = new THREE.CylinderGeometry(L.rRoll, L.rRoll, 0.16 * S, 16);
  const rollMesh = markNamedPart(makeMesh('interior_ticket_roll', rollGeo, matPaper));
  rollMesh.rotation.z = Math.PI * 0.5;
  rollMesh.position.set(-L.cabW * 0.18, L.plinthH + L.lowerH * 0.64, L.frontZ - 0.088 * S);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const rollSpindleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.21 * S, 8);
  const rollSpindle = makeMesh('interior_roll_spindle', rollSpindleGeo, matSteel);
  rollSpindle.rotation.z = Math.PI * 0.5;
  rollSpindle.position.set(-L.cabW * 0.18, L.plinthH + L.lowerH * 0.64, L.frontZ - 0.088 * S);
  animGroup.add(rollSpindle);
  rollSpindleGeo.dispose();

  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.34, 0.22 * S, 0.11 * S, 0.012 * S, 2, 2.5));
  const cassetteMesh = markNamedPart(makeMesh('interior_cash_cassette', cassetteGeo, matTrim));
  cassetteMesh.position.set(L.cabW * 0.15, L.plinthH + L.lowerH * 0.32, L.frontZ - 0.095 * S);
  animGroup.add(cassetteMesh);
  cassetteGeo.dispose();

  const cassetteHandleGeo = makeRoundedBox(0.10 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const cassetteHandle = makeMesh('interior_cassette_handle', cassetteHandleGeo, matAccent);
  cassetteHandle.position.set(L.cabW * 0.15, L.plinthH + L.lowerH * 0.32, L.frontZ - 0.036 * S);
  animGroup.add(cassetteHandle);
  cassetteHandleGeo.dispose();

  const diagLedGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const diagLed = makeMesh('interior_status_led', diagLedGeo, matLed, false);
  diagLed.position.set(L.cabW * 0.15, L.plinthH + L.lowerH * 0.68, L.frontZ - 0.148 * S);
  animGroup.add(diagLed);
  diagLedGeo.dispose();

  // --- Hinged Lower Service Door (`door_l_pivot` -> Zeroed Rest Pose) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.010 * S, 2, 2.4));
  const doorSlab = markNamedPart(makeMesh('service_door_panel', doorSlabGeo, matBody));
  doorSlab.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const pin = makeMesh(`door_hinge_knuckle_${hi}`, hingePinGeo, matSteel);
    pin.position.set(0.004 * S, hy, L.doorT * 0.65);
    doorOffset.add(pin);
  }
  hingePinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.092 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const latchMesh = makeMesh('door_lock_latch', latchGeo, matSteel);
  latchMesh.position.set(L.doorW - 0.044 * S, 0.04 * S, L.doorT + 0.008 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  // Recessed Ticket Collection Hopper Mounted Proud on Service Door Front
  const hopperW = L.doorW * 0.54;
  const hopperH = 0.145 * S;
  const hopperD = 0.056 * S;
  const hopperGeo = makeRecessedPanel(hopperW, hopperH, hopperD, 0.020 * S, 0.036 * S, 0.008 * S, { face: '+z' });
  const hopperMesh = markNamedPart(makeMesh('ticket_pickup_hopper', hopperGeo, matTrim));
  hopperMesh.position.set(L.doorW * 0.44, 0.06 * S, L.doorT + hopperD * 0.5 - 0.006 * S);
  doorOffset.add(hopperMesh);
  hopperGeo.dispose();

  const hopperLedGeo = makeRoundedBox(hopperW * 0.68, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const hopperLed = makeMesh('hopper_guide_led', hopperLedGeo, matLed, false);
  hopperLed.position.set(L.doorW * 0.44, 0.06 * S + hopperH * 0.33, L.doorT + hopperD - 0.018 * S);
  doorOffset.add(hopperLed);
  hopperLedGeo.dispose();

  const ticketCardGeo = makeRoundedBox(0.088 * S, 0.006 * S, 0.058 * S, 0.002 * S, 1, 2.0);
  const ticketCard = makeMesh('dispensed_ticket_card', ticketCardGeo, matPaper);
  ticketCard.position.set(L.doorW * 0.42, 0.06 * S - hopperH * 0.24, L.doorT + hopperD * 0.62);
  ticketCard.rotation.x = 0.24;
  doorOffset.add(ticketCard);
  ticketCardGeo.dispose();

  const coinCupGeo = makeRecessedPanel(0.11 * S, 0.105 * S, 0.048 * S, 0.016 * S, 0.030 * S, 0.006 * S, { face: '+z' });
  const coinCup = makeMesh('coin_return_cup', coinCupGeo, matSteel);
  coinCup.position.set(L.doorW * 0.80, 0.05 * S, L.doorT + 0.018 * S);
  doorOffset.add(coinCup);
  coinCupGeo.dispose();

  // --- Stainless Steel Counter Ledge / Purse Shelf ---
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.048 * S, L.shelfH, L.cabD + 0.11 * S, 0.014 * S, 2, 2.5));
  const shelfMesh = markNamedPart(makeMesh('kiosk_counter_shelf', shelfGeo, matSteel));
  shelfMesh.position.set(0, L.shelfY, 0.042 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  // --- Upper Interactive Console Body ---
  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.upperH, L.cabD, 0.032 * S, 2, smooth, 0.96));
  const upperMesh = markNamedPart(makeMesh('kiosk_upper_console', upperGeo, matBody));
  upperMesh.position.set(0, L.upperBaseY + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Side Structural Trim Pillars
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.upperH + L.lowerH * 0.92, 0.056 * S, 0.009 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`kiosk_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.plinthH + (L.lowerH + L.upperH) * 0.5, L.frontZ - 0.045 * S);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  // --- Recessed Touchscreen Bay + 512px Route Map UI + Clear Glass ---
  const bezelD = 0.046 * S;
  const bezelGeo = makeRecessedPanel(L.screenW + 0.064 * S, L.screenH + 0.064 * S, bezelD, 0.032 * S, 0.028 * S, 0.010 * S, { face: '+z' });
  const bezelMesh = markNamedPart(makeMesh('touchscreen_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(L.screenX, L.screenY, L.frontZ + bezelD * 0.5 - 0.012 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.012 * S, 0.003 * S, 1, 2.0);
  const screenBackMesh = makeMesh('touchscreen_panel', screenBackGeo, matTrim);
  screenBackMesh.position.set(L.screenX, L.screenY, L.frontZ + 0.006 * S);
  animGroup.add(screenBackMesh);
  screenBackGeo.dispose();

  mountSurfaceDecal('touchscreen_ui_decal', screenBackMesh, matScreenDecal, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.012 * S, L.screenH + 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.0);
  const glassMesh = markNamedPart(makeMesh('touchscreen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.screenX, L.screenY, L.frontZ + 0.024 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // --- Right Payment Column (NFC Reader, Bill Acceptor, Coin Slot, PIN Keypad) ---
  const payPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.payColW, L.upperH * 0.78, 0.024 * S, 0.009 * S, 2, 2.5));
  const payPlate = markNamedPart(makeMesh('payment_faceplate', payPlateGeo, matSteel));
  payPlate.position.set(L.payColX, L.upperBaseY + L.upperH * 0.50, L.frontZ + 0.006 * S);
  animGroup.add(payPlate);
  payPlateGeo.dispose();

  const nfcPadY = L.upperBaseY + L.upperH * 0.74;
  const nfcRingGeo = new THREE.TorusGeometry(L.rLed + 0.010 * S, 0.009 * S, 8, 20);
  const nfcRing = makeMesh('nfc_glow_ring', nfcRingGeo, matLed, false);
  nfcRing.position.set(L.payColX, nfcPadY, L.frontZ + 0.024 * S);
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  const nfcDiscGeo = new THREE.CylinderGeometry(L.rLed, L.rLed, 0.016 * S, 16);
  const nfcDisc = markNamedPart(makeMesh('nfc_reader_pad', nfcDiscGeo, matTrim));
  nfcDisc.rotation.x = Math.PI * 0.5;
  nfcDisc.position.set(L.payColX, nfcPadY, L.frontZ + 0.022 * S);
  animGroup.add(nfcDisc);
  nfcDiscGeo.dispose();

  mountSurfaceDecal('nfc_icon_decal', nfcDisc, matNfcDecal, [L.rLed * 1.72, L.rLed * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Banknote Acceptor Hood & Guide LED
  const billY = L.upperBaseY + L.upperH * 0.54;
  const billHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.payColW * 0.74, 0.064 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const billHood = markNamedPart(makeMesh('banknote_acceptor', billHoodGeo, matTrim));
  billHood.position.set(L.payColX, billY, L.frontZ + 0.026 * S);
  animGroup.add(billHood);
  billHoodGeo.dispose();

  const billSlotLedGeo = makeRoundedBox(L.payColW * 0.54, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.0);
  const billSlotLed = makeMesh('banknote_slot_led', billSlotLedGeo, matLed, false);
  billSlotLed.position.set(L.payColX, billY, L.frontZ + 0.044 * S);
  animGroup.add(billSlotLed);
  billSlotLedGeo.dispose();

  // Coin Slot + Reject Button
  const coinY = L.upperBaseY + L.upperH * 0.40;
  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.022 * S, 0.007 * S, 1, 2.4));
  const coinBezel = makeMesh('coin_slot_bezel', coinBezelGeo, matAccent);
  coinBezel.position.set(L.payColX - 0.038 * S, coinY, L.frontZ + 0.022 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  const coinBtnGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.020 * S, 10);
  const coinBtn = makeMesh('coin_reject_button', coinBtnGeo, matTrim);
  coinBtn.rotation.x = Math.PI * 0.5;
  coinBtn.position.set(L.payColX + 0.042 * S, coinY, L.frontZ + 0.022 * S);
  animGroup.add(coinBtn);
  coinBtnGeo.dispose();

  // Tactile PIN Keypad Module
  const keypadY = L.upperBaseY + L.upperH * 0.22;
  const keypadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.payColW * 0.72, 0.135 * S, 0.026 * S, 0.008 * S, 1, 2.5));
  const keypadBase = markNamedPart(makeMesh('pin_keypad_module', keypadBaseGeo, matTrim));
  keypadBase.position.set(L.payColX, keypadY, L.frontZ + 0.022 * S);
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const keyRowGeo = makeRoundedBox(L.payColW * 0.56, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.0);
  for (const [ki, ky] of [[1, 0.038], [2, 0.006], [3, -0.026], [4, -0.050]]) {
    const keyRow = makeMesh(`keypad_row_${ki}`, keyRowGeo, ki === 4 ? matAccent : matSteel);
    keyRow.position.set(L.payColX, keypadY + ky * S, L.frontZ + 0.036 * S);
    animGroup.add(keyRow);
  }
  keyRowGeo.dispose();

  // Lower Screen Accent Strip & Speaker Louvers
  const spkGeo = makeRoundedBox(L.screenW * 0.42, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.2);
  const spkMesh = makeMesh('audio_speaker_grille', spkGeo, matTrim);
  spkMesh.position.set(L.screenX, L.upperBaseY + L.upperH * 0.16, L.frontZ + 0.006 * S);
  animGroup.add(spkMesh);
  spkGeo.dispose();

  // --- Macro Asymmetric Side Bumper Guard Rail (Viewer-Right / +X Side, Clear of Left Door Swing) ---
  const guardPts = [
    [L.cabW * 0.5 - 0.02 * S, L.plinthH + 0.18 * S, 0.10 * S],
    [L.cabW * 0.5 + 0.072 * S, L.plinthH + 0.22 * S, 0.10 * S],
    [L.cabW * 0.5 + 0.072 * S, L.upperBaseY + 0.44 * S, 0.10 * S],
    [L.cabW * 0.5 - 0.02 * S, L.upperBaseY + 0.48 * S, 0.10 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.016 * S, 18, 10);
  const guardMesh = markNamedPart(makeMesh('side_bumper_rail', guardGeo, matSteel));
  animGroup.add(guardMesh);
  guardGeo.dispose();

  // --- Back-3/4 & Top-Down Details (Cooling Louvers, Conduit Box, Serial Plaque, Roof Ribs) ---
  const ventGeo = makeRecessedPanel(L.cabW * 0.66, 0.32 * S, 0.036 * S, 0.024 * S, 0.020 * S, 0.007 * S, { face: '-z' });
  const ventMesh = markNamedPart(makeMesh('rear_vent_bay', ventGeo, matTrim));
  ventMesh.position.set(0, L.upperBaseY + L.upperH * 0.54, -L.frontZ - 0.012 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.56, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.0);
  for (let li = 0; li < 5; li++) {
    const louv = makeMesh(`rear_louver_${li + 1}`, louverGeo, matSteel);
    louv.position.set(0, L.upperBaseY + L.upperH * 0.42 + li * 0.056 * S, -L.frontZ - 0.018 * S);
    louv.rotation.x = 0.28;
    animGroup.add(louv);
  }
  louverGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.056 * S, 0.009 * S, 1, 2.4));
  const junctionMesh = makeMesh('rear_conduit_box', junctionGeo, matTrim);
  junctionMesh.position.set(-L.cabW * 0.22, L.plinthH + 0.34 * S, -L.frontZ - 0.020 * S);
  animGroup.add(junctionMesh);
  junctionGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.cabW * 0.22, L.plinthH + 0.28 * S, -L.frontZ - 0.024 * S],
    [-L.cabW * 0.22, L.plinthH + 0.14 * S, -L.frontZ - 0.052 * S],
    [-L.cabW * 0.22, L.plinthH * 0.65, -L.frontZ - 0.010 * S]
  ], 0.014 * S, 12, 8);
  const cableMesh = makeMesh('rear_power_conduit', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const plaqueGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.012 * S, 0.003 * S, 1, 2.0);
  const plaqueMesh = makeMesh('rear_serial_plaque', plaqueGeo, matSteel);
  plaqueMesh.position.set(L.cabW * 0.18, L.plinthH + 0.44 * S, -L.frontZ - 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('rear_serial_decal', plaqueMesh, matSerialDecal, [0.22 * S, 0.096 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top Rain-Shedding Cap + Drainage Ribs (Top-Down Detail)
  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.044 * S, L.cabD + 0.024 * S, 0.012 * S, 2, 2.5));
  const roofCap = markNamedPart(makeMesh('kiosk_roof_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.upperTopY + 0.014 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const roofRibGeo = makeRoundedBox(L.cabW * 0.78, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.2);
  for (const [ri, rz] of [[1, -0.14 * S], [2, 0.0], [3, 0.14 * S]]) {
    const rib = makeMesh(`roof_rib_${ri}`, roofRibGeo, matSteel);
    rib.position.set(0, L.upperTopY + 0.040 * S, rz);
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  let topSocketY = L.upperTopY + 0.048 * S;

  // --- Structural Knob (`hasCanopySign`): Overhead Backlit Marquee + Weather Visor + Side Quick-Tap Pod ---
  if (L.hasCanopySign) {
    const hoodPts = [
      [0, 0],
      [0.24 * S, -0.045 * S],
      [0.24 * S, 0.018 * S],
      [0, 0.068 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.cabW + 0.036 * S, 0.010 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const hoodMesh = markNamedPart(makeMesh('kiosk_weather_hood', hoodGeo, matAccent));
    hoodMesh.position.set(0, L.upperTopY - 0.028 * S, L.frontZ - 0.016 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const signY = L.upperTopY + 0.036 * S + L.canopyGap + L.signBoxH * 0.5;
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.signBoxH, 0.14 * S, 0.014 * S, 2, 2.4));
    const signBox = markNamedPart(makeMesh('marquee_lightbox', signBoxGeo, matTrim));
    signBox.position.set(0, signY, 0.04 * S);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    for (const sx of [-1, 1]) {
      const px = sx * (L.cabW * 0.34);
      makeStrutBetween(`marquee_post_${sx > 0 ? 'l' : 'r'}`, [px, L.upperTopY + 0.015 * S, 0.04 * S], [px, signY - L.signBoxH * 0.42, 0.04 * S], 0.022 * S, matSteel, {
        embed: 0.022 * S, radialSeg: 10, parent: animGroup
      });
    }

    mountSurfaceDecal('marquee_front_sign', signBox, matHeaderDecal, [(L.cabW - 0.04 * S), L.signBoxH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('marquee_rear_sign', signBox, matHeaderDecal, [(L.cabW - 0.04 * S), L.signBoxH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric Side Beacon Status Pod Mounted on +X Side
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.18 * S, 0.12 * S, 0.012 * S, 2, 2.4));
    const podMesh = markNamedPart(makeMesh('side_status_pod', podGeo, matTrim));
    podMesh.position.set(L.cabW * 0.5 + 0.036 * S, L.upperBaseY + L.upperH * 0.78, 0.02 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podLedGeo = makeRoundedBox(0.022 * S, 0.11 * S, 0.032 * S, 0.005 * S, 1, 2.2);
    const podLed = makeMesh('side_beacon_led', podLedGeo, matLed, false);
    podLed.position.set(L.cabW * 0.5 + 0.078 * S, L.upperBaseY + L.upperH * 0.78, 0.02 * S);
    animGroup.add(podLed);
    podLedGeo.dispose();

    topSocketY = signY + L.signBoxH * 0.5;
  }

  // --- Standard Strongly-Bound Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.lowerH * 0.48, L.frontZ - 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, L.hasCanopySign ? 0.04 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + L.shelfH * 0.5, L.frontZ + 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_kiosk_body',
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