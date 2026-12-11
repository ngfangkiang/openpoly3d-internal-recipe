// Asset: subway_ticket_kiosk | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'subway_ticket_kiosk',
  name: 'Subway Ticket Kiosk',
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
  affordances: ['placeable_floor', 'interactive_terminal', 'openable_service_bay', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'transit', 'kiosk', 'ticket', 'signage', 'urban', 'terminal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower recessed service bay for cashbox, ticket spool, or diagnostic pickup',
    top_stack: 'Top crown or canopy roof center for status beacons, cameras, or small props',
    slot_1: 'Right-side contactless NFC tap pad surface for transit cards or handheld devices'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'tokyo_emerald', 'crimson_express']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.05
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Kiosk',
      values: { colorway: 'metro_blue', accentColor: '', kioskHeight: 2.05, hasCanopySign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Emerald Terminal',
      values: { colorway: 'tokyo_emerald', accentColor: '', kioskHeight: 1.75, hasCanopySign: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Express (Open)',
      values: { colorway: 'crimson_express', accentColor: '', kioskHeight: 2.35, hasCanopySign: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Station Metro Kiosk',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', kioskHeight: 2.10, hasCanopySign: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Canopy-Free Service Unit',
      values: { colorway: 'tokyo_emerald', accentColor: '#FF9E2C', kioskHeight: 1.90, hasCanopySign: false, openAmount: 0.6, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'subway_turnstile_gate',
    'metro_platform_bench',
    'station_route_map_board',
    'transit_smart_card_pickup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'tokyo_emerald', 'crimson_express'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.75, 2.35, 2.05);
  const hasCanopySign = options.hasCanopySign !== undefined ? Boolean(options.hasCanopySign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasCanopySign, openAmount, nightMode, scale: scaleVal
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
    metro_blue:      { body: '#2F6FD6', chassis: '#343C48', steel: '#BCC6D2', rubber: '#262B33', accent: '#00E5FF', stripe: '#FFCA3A', paper: '#FFF6E5' },
    tokyo_emerald:   { body: '#2C8C68', chassis: '#353F44', steel: '#C4CDD6', rubber: '#242A2D', accent: '#FF9E2C', stripe: '#F4F7FA', paper: '#FFF6E5' },
    crimson_express: { body: '#C93B4B', chassis: '#333842', steel: '#C8CFD8', rubber: '#262930', accent: '#FFCA3A', stripe: '#EEF5FB', paper: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = kioskHeight * S;
  const bodyW = 0.86 * S;
  const bodyD = 0.56 * S;
  const plinthH = 0.11 * S;
  const plinthW = bodyW + 0.07 * S;
  const plinthD = bodyD + 0.06 * S;
  const lowerH = totalH * 0.40;
  const upperH = totalH - plinthH - lowerH;
  const lowerCenterY = plinthH + lowerH * 0.5;
  const midShelfY = plinthH + lowerH;
  const upperCenterY = midShelfY + upperH * 0.5;
  const topY = plinthH + lowerH + upperH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const bayBorder = 0.068 * S;
  const bayDepth = 0.15 * S;
  const doorW = bodyW - bayBorder * 2 + 0.012 * S;
  const doorH = lowerH - bayBorder * 2 + 0.012 * S;
  const doorThick = 0.028 * S;
  const screenW = bodyW * 0.72;
  const screenH = upperH * 0.48;
  const screenCenterY = midShelfY + upperH * 0.62;
  const shelfY = midShelfY + 0.036 * S;
  const nfcPodX = bodyW * 0.5 + 0.115 * S;
  const nfcPodY = midShelfY + 0.08 * S;
  const rNfc = 0.062 * S;
  const rSpool = 0.068 * S;
  const rBeacon = 0.046 * S;
  const canopyY = topY + 0.055 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalH, bodyW, bodyD, plinthH, plinthW, plinthD,
    lowerH, upperH, lowerCenterY, midShelfY, upperCenterY, topY,
    frontZ, backZ, bayBorder, bayDepth, doorW, doorH, doorThick,
    screenW, screenH, screenCenterY, shelfY,
    nfcPodX, nfcPodY, rNfc, rSpool, rBeacon, canopyY, smoothVal
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
  });
  const matChassis = makeMat('mat_kiosk_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.72, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_kiosk_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_kiosk_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matStripe = makeMat('mat_kiosk_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.46, metalness: 0.04
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.02
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#9BD8F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matAccent = makeMat('mat_kiosk_accent', 'emissive_core', {
    color: accentHex, roughness: 0.18, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1B2D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1C3558';
    ctx2d.fillRect(0, 0, w, 72);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 68, w, 6);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO TICKETS', 26, 48, w - 130);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('M1·M3', w - 24, 46, 100);

    ctx2d.fillStyle = '#15253C';
    ctx2d.fillRect(22, 90, w - 44, 186);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 90, w - 44, 186);

    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 145);
    ctx2d.lineTo(190, 145);
    ctx2d.lineTo(270, 215);
    ctx2d.lineTo(456, 215);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F43F5E';
    ctx2d.beginPath();
    ctx2d.moveTo(58, 244);
    ctx2d.lineTo(185, 195);
    ctx2d.lineTo(340, 128);
    ctx2d.lineTo(458, 128);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#34D399';
    ctx2d.beginPath();
    ctx2d.moveTo(135, 108);
    ctx2d.lineTo(185, 195);
    ctx2d.lineTo(245, 256);
    ctx2d.stroke();

    for (const [sx, sy] of [[86, 145], [185, 195], [270, 215], [340, 128], [412, 215]]) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#0F1B2D';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }

    const buttons = [
      { x: 22, y: 296, bw: 224, bh: 86, bg: '#2563EB', title: 'SINGLE RIDE', price: '$2.50' },
      { x: 266, y: 296, bw: 224, bh: 86, bg: '#059669', title: 'DAY PASS', price: '$8.00' },
      { x: 22, y: 398, bw: 224, bh: 86, bg: '#D97706', title: 'TOP-UP CARD', price: 'NFC' },
      { x: 266, y: 398, bw: 224, bh: 86, bg: '#475569', title: 'ROUTE MAP', price: 'INFO' }
    ];
    for (const b of buttons) {
      ctx2d.fillStyle = b.bg;
      ctx2d.fillRect(b.x, b.y, b.bw, b.bh);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(b.title, b.x + 14, b.y + 36, b.bw - 28);
      ctx2d.fillStyle = '#FEF08A';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(b.price, b.x + 14, b.y + 70, b.bw - 28);
    }
  }, {
    width: 512, height: 512, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#DDEEFF', emissiveIntensity: nightMode ? 0.92 : 0.32,
    dayEmissive: '#DDEEFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matNfcDecal = makeCanvasDecal('mat_kiosk_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#162436';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 12;
    ctx2d.strokeStyle = '#FFFFFF';
    for (const rad of [28, 52, 76]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.46, h * 0.5, rad, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP', w * 0.5, h * 0.86, w * 0.65);
  }, {
    width: 256, height: 256, roughness: 0.28, metalness: 0.08, clipCircle: true,
    emissive: '#A8F0FF', emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: '#A8F0FF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#E0FAFF', nightEmissiveIntensity: 0.85
  });

  const matSignDecal = makeCanvasDecal('mat_kiosk_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#112238';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(14, 14, 96, h - 28);
    ctx2d.fillStyle = '#112238';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('M', 62, h * 0.68, 84);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TICKETS', 132, h * 0.66, w - 152);
  }, {
    width: 512, height: 128, roughness: 0.26, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.25,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_chassis) matByName.mat_kiosk_chassis.color.set(p.chassis);
    if (matByName.mat_kiosk_steel) matByName.mat_kiosk_steel.color.set(p.steel);
    if (matByName.mat_kiosk_rubber) matByName.mat_kiosk_rubber.color.set(p.rubber);
    if (matByName.mat_kiosk_stripe) matByName.mat_kiosk_stripe.color.set(p.stripe);
    if (matByName.mat_kiosk_accent) {
      matByName.mat_kiosk_accent.color.set(aHex);
      setDayEmissive(matByName.mat_kiosk_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_kiosk_accent, aHex, 1.35);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#DDEEFF', 0.32);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#FFFFFF', 0.92);
    }
    if (matByName.mat_kiosk_nfc_decal) {
      setDayEmissive(matByName.mat_kiosk_nfc_decal, '#A8F0FF', 0.20);
      setNightEmissive(matByName.mat_kiosk_nfc_decal, '#E0FAFF', 0.85);
    }
    if (matByName.mat_kiosk_sign_decal) {
      setDayEmissive(matByName.mat_kiosk_sign_decal, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_kiosk_sign_decal, '#FFFFFF', 1.05);
    }
  });

  // --- Primary: Plinth & Anchor Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const kickPlate = makeMesh('kiosk_toe_kick', kickPlateGeo, matSteel);
  kickPlate.position.set(0, L.plinthH * 0.45, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.026 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // --- Primary: Recessed Lower Service Cabinet (True Hollow Bay) ---
  const lowerBayGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, L.bayBorder, L.bayDepth, 0.018 * S, { upAxis: '+z' });
  const lowerBayMesh = markNamedPart(makeMesh('kiosk_lower_cabinet', lowerBayGeo, matChassis));
  lowerBayMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  // Interior service bay components (visible when door_l_pivot opens)
  const bayBackZ = L.frontZ - L.bayDepth;
  const cashBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.36, L.lowerH * 0.32, 0.10 * S, 0.012 * S, 1, 2.8));
  const cashBox = markNamedPart(makeMesh('interior_cashbox', cashBoxGeo, matSteel));
  cashBox.position.set(-L.bodyW * 0.16, L.plinthH + L.bayBorder + L.lowerH * 0.17, bayBackZ + 0.055 * S);
  animGroup.add(cashBox);
  cashBoxGeo.dispose();

  const cashHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const cashHandle = makeMesh('interior_cashbox_handle', cashHandleGeo, matRubber);
  cashHandle.position.set(-L.bodyW * 0.16, L.plinthH + L.bayBorder + L.lowerH * 0.17, bayBackZ + 0.112 * S);
  animGroup.add(cashHandle);
  cashHandleGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, -0.048 * S], [L.rSpool, -0.048 * S], [L.rSpool, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const ticketSpool = markNamedPart(makeMesh('interior_ticket_spool', spoolGeo, matPaper));
  ticketSpool.rotation.z = Math.PI * 0.5;
  ticketSpool.position.set(L.bodyW * 0.18, L.lowerCenterY + L.lowerH * 0.10, bayBackZ + 0.072 * S);
  animGroup.add(ticketSpool);
  spoolGeo.dispose();

  const spindleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.125 * S, 8);
  const spindle = makeMesh('interior_spool_spindle', spindleGeo, matSteel);
  spindle.rotation.z = Math.PI * 0.5;
  spindle.position.copy(ticketSpool.position);
  animGroup.add(spindle);
  spindleGeo.dispose();

  const serviceLed = makeMesh('interior_status_led', new THREE.SphereGeometry(0.015 * S, 8, 6), matAccent, false);
  serviceLed.position.set(-L.bodyW * 0.24, L.lowerCenterY + L.lowerH * 0.24, bayBackZ + 0.012 * S);
  animGroup.add(serviceLed);

  // --- Articulated Joint: Hinged Front Service Door (door_l_pivot at viewer-left -X) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.lowerCenterY, L.frontZ + 0.006 * S], {
    role: 'service_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.012 * S, 2, L.smoothVal));
  const doorPanel = markNamedPart(makeMesh('service_door_panel', doorPanelGeo, matBody));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Recessed ticket pickup bin on lower door face
  const binW = L.doorW * 0.54;
  const binH = L.doorH * 0.26;
  const binGeo = makeRecessedPanel(binW, binH, 0.036 * S, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const pickupBin = markNamedPart(makeMesh('ticket_pickup_bin', binGeo, matChassis));
  pickupBin.position.set(L.doorW * 0.5, -L.doorH * 0.22, L.doorThick + 0.014 * S);
  doorOffset.add(pickupBin);
  binGeo.dispose();

  const flapGeo = makeRoundedBox(binW - 0.044 * S, binH * 0.58, 0.008 * S, 0.003 * S, 1, 2.5);
  const pickupFlap = makeMesh('ticket_pickup_flap', flapGeo, matGlass, false);
  pickupFlap.position.set(L.doorW * 0.5, -L.doorH * 0.20, L.doorThick + 0.028 * S);
  doorOffset.add(pickupFlap);
  flapGeo.dispose();

  const lockCylinderGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.018 * S, 8);
  const doorLock = makeMesh('service_door_lock', lockCylinderGeo, matSteel);
  doorLock.rotation.x = Math.PI * 0.5;
  doorLock.position.set(L.doorW - 0.048 * S, L.doorH * 0.24, L.doorThick + 0.008 * S);
  doorOffset.add(doorLock);
  lockCylinderGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.056 * S, 8);
  for (const [hIdx, hy] of [-L.doorH * 0.30, L.doorH * 0.30].entries()) {
    const knuckle = makeMesh(`service_door_hinge_${hIdx + 1}`, hingeGeo, matSteel);
    knuckle.position.set(0.004 * S, hy, L.doorThick * 0.45);
    doorOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // --- Primary: Upper Console Housing & Swept Side Cheeks ---
  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.upperH, L.bodyD, 0.026 * S, 2, L.smoothVal, 0.96));
  const upperMesh = markNamedPart(makeMesh('kiosk_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const cheekPts = [
    [-L.bodyD * 0.48, -L.totalH * 0.42],
    [L.bodyD * 0.50, -L.totalH * 0.42],
    [L.bodyD * 0.54, L.totalH * 0.02],
    [L.bodyD * 0.44, L.totalH * 0.46],
    [-L.bodyD * 0.48, L.totalH * 0.46]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.044 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`kiosk_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matChassis);
    cheek.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.plinthH + L.totalH * 0.45, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Accent stripe band around upper torso
  const stripeGeo = makeRoundedBox(L.bodyW + 0.012 * S, 0.046 * S, L.bodyD + 0.012 * S, 0.010 * S, 1, 2.8);
  const stripeBand = makeMesh('kiosk_accent_stripe', stripeGeo, matStripe);
  stripeBand.position.set(0, L.midShelfY + 0.004 * S, 0);
  animGroup.add(stripeBand);
  stripeGeo.dispose();

  // --- Secondary: Recessed Touchscreen Bezel, UI Decal & Protective Glass ---
  const bezelW = L.screenW + 0.085 * S;
  const bezelH = L.screenH + 0.085 * S;
  const bezelD = 0.056 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.036 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('kiosk_screen_bezel', bezelGeo, matChassis));
  screenBezel.position.set(0, L.screenCenterY, L.frontZ + 0.012 * S);
  animGroup.add(screenBezel);
  bezelGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.screenW + 0.01 * S, L.screenH + 0.01 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const screenBacking = makeMesh('kiosk_screen_backing', screenBackingGeo, matRubber);
  screenBacking.position.set(0, L.screenCenterY, L.frontZ + 0.015 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('kiosk_touchscreen_ui', screenBacking, matScreenDecal, [L.screenW, L.screenH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW + 0.014 * S, L.screenH + 0.014 * S, 0.008 * S, 0.004 * S, 1, 2.5);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenCenterY, L.frontZ + 0.030 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Side vertical LED accent bars framing touchscreen
  const ledStripGeo = makeRoundedBox(0.016 * S, bezelH * 0.86, 0.014 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`screen_led_strip_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matAccent, false);
    strip.position.set(sx * (bezelW * 0.5 + 0.014 * S), L.screenCenterY, L.frontZ + 0.012 * S);
    animGroup.add(strip);
  }
  ledStripGeo.dispose();

  // --- Secondary: Ergonomic Hardware Control Shelf (Bill/Coin/Keypad/Ticket Slot) ---
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, 0.056 * S, 0.145 * S, 0.014 * S, 2, L.smoothVal));
  const controlShelf = markNamedPart(makeMesh('kiosk_control_shelf', shelfGeo, matSteel));
  controlShelf.position.set(0, L.shelfY + 0.03 * S, L.frontZ + 0.054 * S);
  animGroup.add(controlShelf);
  shelfGeo.dispose();

  // PIN Keypad on shelf center-left
  const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const keypad = markNamedPart(makeMesh('kiosk_pin_keypad', keypadGeo, matRubber));
  keypad.position.set(-0.15 * S, L.shelfY + 0.064 * S, L.frontZ + 0.064 * S);
  keypad.rotation.x = 0.24;
  animGroup.add(keypad);
  keypadGeo.dispose();

  const keyBtnGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const btn = makeMesh(`keypad_btn_${row}_${col}`, keyBtnGeo, matSteel);
      btn.position.set(
        -0.15 * S + (col - 1) * 0.034 * S,
        L.shelfY + 0.074 * S - (row - 1) * 0.006 * S,
        L.frontZ + 0.064 * S + (row - 1) * 0.024 * S
      );
      btn.rotation.x = 0.24;
      animGroup.add(btn);
    }
  }
  keyBtnGeo.dispose();

  // Bill Acceptor + Illuminated Lip (center-right above shelf)
  const billBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  const billAcceptor = markNamedPart(makeMesh('kiosk_bill_acceptor', billBezelGeo, matChassis));
  billAcceptor.position.set(0.16 * S, L.shelfY + 0.145 * S, L.frontZ + 0.018 * S);
  animGroup.add(billAcceptor);
  billBezelGeo.dispose();

  const billLipGeo = makeRoundedBox(0.105 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const billLip = makeMesh('kiosk_bill_slot_glow', billLipGeo, matAccent, false);
  billLip.position.set(0.16 * S, L.shelfY + 0.148 * S, L.frontZ + 0.038 * S);
  animGroup.add(billLip);
  billLipGeo.dispose();

  // Coin Slot + Coin Return Button (far-right above shelf)
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.115 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const coinPlate = makeMesh('kiosk_coin_plate', coinPlateGeo, matSteel);
  coinPlate.position.set(0.31 * S, L.shelfY + 0.145 * S, L.frontZ + 0.012 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const coinBtnGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 10);
  const coinReturnBtn = makeMesh('kiosk_coin_return_btn', coinBtnGeo, matStripe);
  coinReturnBtn.rotation.x = Math.PI * 0.5;
  coinReturnBtn.position.set(0.31 * S, L.shelfY + 0.112 * S, L.frontZ + 0.026 * S);
  animGroup.add(coinReturnBtn);
  coinBtnGeo.dispose();

  // Ticket Dispensing Slot + Half-Ejected Ticket (center-left above shelf)
  const ticketSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const ticketSlot = makeMesh('kiosk_ticket_dispenser', ticketSlotGeo, matChassis);
  ticketSlot.position.set(-0.24 * S, L.shelfY + 0.145 * S, L.frontZ + 0.014 * S);
  animGroup.add(ticketSlot);
  ticketSlotGeo.dispose();

  const printedTicketGeo = makeRoundedBox(0.072 * S, 0.006 * S, 0.068 * S, 0.002 * S, 1, 2.4);
  const printedTicket = makeMesh('kiosk_ejected_ticket', printedTicketGeo, matPaper);
  printedTicket.position.set(-0.24 * S, L.shelfY + 0.144 * S, L.frontZ + 0.044 * S);
  printedTicket.rotation.x = 0.14;
  animGroup.add(printedTicket);
  printedTicketGeo.dispose();

  // --- Hero Asymmetry: Right-Side Contactless NFC Card Reader Pod (+X) ---
  const nfcPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.115 * S, 0.185 * S, 0.022 * S, 2, L.smoothVal));
  const nfcPod = markNamedPart(makeMesh('kiosk_nfc_reader_pod', nfcPodGeo, matChassis));
  nfcPod.position.set(L.nfcPodX, L.nfcPodY, 0.04 * S);
  animGroup.add(nfcPod);
  nfcPodGeo.dispose();

  makeStrutBetween(
    'nfc_pod_bracket_upper',
    [L.bodyW * 0.5 - 0.015 * S, L.nfcPodY + 0.026 * S, 0.04 * S],
    [L.nfcPodX - 0.05 * S, L.nfcPodY + 0.026 * S, 0.04 * S],
    0.018 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'nfc_pod_bracket_lower',
    [L.bodyW * 0.5 - 0.015 * S, L.nfcPodY - 0.028 * S, 0.04 * S],
    [L.nfcPodX - 0.05 * S, L.nfcPodY - 0.028 * S, 0.04 * S],
    0.018 * S, matSteel, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  const nfcPadGeo = makeLatheProfile([
    [0, 0], [L.rNfc, 0], [L.rNfc, 0.016 * S], [L.rNfc * 0.90, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const nfcPadMesh = makeMesh('kiosk_nfc_tap_pad', nfcPadGeo, matRubber);
  nfcPadMesh.position.set(L.nfcPodX, L.nfcPodY + 0.056 * S, 0.04 * S);
  animGroup.add(nfcPadMesh);
  nfcPadGeo.dispose();

  mountSurfaceDecal('kiosk_nfc_tap_graphic', nfcPadMesh, matNfcDecal, [L.rNfc * 1.62, L.rNfc * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const nfcRing = makeMesh('kiosk_nfc_glow_ring', new THREE.TorusGeometry(L.rNfc + 0.004 * S, 0.007 * S, 8, 18), matAccent, false);
  nfcRing.rotation.x = Math.PI * 0.5;
  nfcRing.position.set(L.nfcPodX, L.nfcPodY + 0.068 * S, 0.04 * S);
  animGroup.add(nfcRing);

  // Left-side slim transit brochure holder (-X)
  const pocketGeo = makeRecessedPanel(0.056 * S, 0.24 * S, 0.19 * S, 0.014 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' });
  const brochurePocket = makeMesh('kiosk_brochure_pocket', pocketGeo, matSteel);
  brochurePocket.position.set(-L.bodyW * 0.5 - 0.044 * S, L.midShelfY + 0.10 * S, 0.02 * S);
  animGroup.add(brochurePocket);
  pocketGeo.dispose();

  const brochureCardGeo = makeRoundedBox(0.012 * S, 0.19 * S, 0.13 * S, 0.003 * S, 1, 2.4);
  const brochureCard = makeMesh('kiosk_transit_map_leaflet', brochureCardGeo, matPaper);
  brochureCard.position.set(-L.bodyW * 0.5 - 0.044 * S, L.midShelfY + 0.16 * S, 0.02 * S);
  brochureCard.rotation.z = 0.06;
  animGroup.add(brochureCard);
  brochureCardGeo.dispose();

  // --- Back-3/4 & Top-Down Polish (Vent Louvers, Power Conduit, Roof Hatch) ---
  const ventGeo = makeRecessedPanel(L.bodyW * 0.62, L.upperH * 0.36, 0.044 * S, 0.028 * S, 0.026 * S, 0.010 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('kiosk_rear_vent_bay', ventGeo, matChassis));
  rearVent.position.set(0, L.upperCenterY + 0.05 * S, L.backZ - 0.006 * S);
  animGroup.add(rearVent);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.52, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(0, L.upperCenterY + (-0.06 + i * 0.068) * S, L.backZ - 0.014 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.055 * S, 0.012 * S, 1, 2.8));
  const rearJunction = makeMesh('kiosk_rear_junction_box', junctionGeo, matSteel);
  rearJunction.position.set(-L.bodyW * 0.18, L.plinthH + 0.24 * S, L.backZ - 0.022 * S);
  animGroup.add(rearJunction);
  junctionGeo.dispose();

  const conduitPts = [
    [-L.bodyW * 0.18, L.plinthH + 0.19 * S, L.backZ - 0.028 * S],
    [-L.bodyW * 0.18, L.plinthH + 0.09 * S, L.backZ - 0.064 * S],
    [-L.bodyW * 0.09, L.plinthH * 0.62, L.backZ - 0.052 * S],
    [-L.bodyW * 0.05, L.plinthH * 0.55, L.backZ + 0.012 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 12, 8, { profile: 'round' });
  const rearConduit = makeMesh('kiosk_rear_power_conduit', conduitGeo, matRubber);
  animGroup.add(rearConduit);
  conduitGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.58, 0.026 * S, L.bodyD * 0.56, 0.008 * S, 1, 2.8));
  const roofHatch = makeMesh('kiosk_roof_service_hatch', hatchGeo, matSteel);
  roofHatch.position.set(0, L.topY + 0.010 * S, -0.02 * S);
  animGroup.add(roofHatch);
  hatchGeo.dispose();

  // --- Structure Knob: Optional Overhead Metro Canopy & Illuminated Sign ---
  let topSocketY = L.topY + 0.026 * S;
  if (hasCanopySign) {
    const visorPts = [
      [-L.bodyD * 0.44, 0],
      [L.bodyD * 0.56 + 0.22 * S, 0.02 * S],
      [L.bodyD * 0.56 + 0.18 * S, 0.088 * S],
      [-L.bodyD * 0.44, 0.115 * S]
    ];
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, L.bodyW + 0.14 * S, 0.016 * S, {
      axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const canopyVisor = markNamedPart(makeMesh('kiosk_canopy_visor', visorGeo, matBody));
    canopyVisor.position.set(0, L.canopyY, 0);
    animGroup.add(canopyVisor);
    visorGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `canopy_support_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.bodyW * 0.5 - 0.02 * S), L.topY - 0.10 * S, L.frontZ - 0.06 * S],
        [sx * (L.bodyW * 0.5 - 0.01 * S), L.canopyY + 0.03 * S, L.frontZ + 0.12 * S],
        0.020 * S, matSteel, { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const signBoxW = L.bodyW * 0.94;
    const signBoxH = 0.21 * S;
    const signBoxD = 0.14 * S;
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(signBoxW, signBoxH, signBoxD, 0.018 * S, 2, L.smoothVal));
    const signBox = markNamedPart(makeMesh('kiosk_header_signbox', signBoxGeo, matChassis));
    signBox.position.set(0, L.canopyY + 0.115 * S + signBoxH * 0.5 - 0.012 * S, 0.06 * S);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    mountSurfaceDecal('kiosk_sign_front_graphic', signBox, matSignDecal, [signBoxW * 0.88, signBoxH * 0.72], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
    mountSurfaceDecal('kiosk_sign_rear_graphic', signBox, matSignDecal, [signBoxW * 0.88, signBoxH * 0.72], {
      face: '-z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const beaconBaseY = L.canopyY + 0.115 * S + signBoxH - 0.016 * S;
    const beaconGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.038 * S], [L.rBeacon * 0.72, 0.066 * S], [0, 0.074 * S]
    ], 14);
    const statusBeacon = markNamedPart(makeMesh('kiosk_status_beacon', beaconGeo, matAccent, false));
    statusBeacon.position.set(L.bodyW * 0.30, beaconBaseY, 0.06 * S);
    animGroup.add(statusBeacon);
    beaconGeo.dispose();

    topSocketY = beaconBaseY + 0.006 * S;
  }

  // --- Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.lowerCenterY, bayBackZ + 0.075 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.nfcPodX, L.nfcPodY + 0.082 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, lowerBayMesh, upperMesh, nfcPod], {
    name: 'col_kiosk_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorPanel, {
    name: 'col_service_door',
    type: 'box',
    parentNode: doorOffset,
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