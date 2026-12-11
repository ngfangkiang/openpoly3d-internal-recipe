// Asset: fare_vending_machine | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Modern transit fare vending kiosk with recessed touchscreen, NFC reader, hinged service vault, optional canopy & side route map.

export const meta = {
  id: 'fare_vending_machine',
  name: 'Transit Fare Vending Machine',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.76,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'ticket_dispenser', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['transit', 'metro', 'station', 'kiosk', 'vending', 'ticket', 'signage', 'civic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ticket pickup hopper bay for dispensed fare cards or receipt pickups',
    top_stack: 'Top roof deck center for mounting station status beacons, CCTV domes, or small props',
    slot_1: 'Contactless NFC reader pad on front payment console for tapping transit smartcards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'transit_red', 'eco_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.16,
      step: 0.04
    },
    hasOverheadCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideMapWing: {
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
      label: 'Metro Hub Kiosk',
      values: { colorway: 'metro_blue', accentColor: '', kioskWidth: 0.94, hasOverheadCanopy: true, hasSideMapWing: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Platform Terminal',
      values: { colorway: 'eco_silver', accentColor: '', kioskWidth: 0.76, hasOverheadCanopy: false, hasSideMapWing: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Concourse Machine',
      values: { colorway: 'transit_red', accentColor: '', kioskWidth: 1.16, hasOverheadCanopy: true, hasSideMapWing: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Express Kiosk',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', kioskWidth: 0.98, hasOverheadCanopy: true, hasSideMapWing: false, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Service Terminal',
      values: { colorway: 'transit_red', accentColor: '#FF9E2C', kioskWidth: 0.88, hasOverheadCanopy: false, hasSideMapWing: true, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'metro_turnstile_gate',
    'station_route_totem',
    'platform_bench_modern',
    'transit_arrival_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'transit_red', 'eco_silver'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.76, 1.16, 0.94);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const hasSideMapWing = options.hasSideMapWing !== undefined ? Boolean(options.hasSideMapWing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasOverheadCanopy, hasSideMapWing, openAmount, nightMode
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
    metro_blue:  { body: '#275DAD', trim: '#2E3540', metal: '#C2CDD8', rubber: '#22262C', glow: '#00E5FF', ticket: '#F4F7FA' },
    transit_red: { body: '#C43843', trim: '#30343B', metal: '#CBD3DC', rubber: '#23262B', glow: '#FF9E2C', ticket: '#FFF6E8' },
    eco_silver:  { body: '#DCE3EA', trim: '#37414C', metal: '#A8B6C4', rubber: '#252A30', glow: '#38E08A', ticket: '#F6FAF7' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const footH = 0.026 * S;
  const plinthH = 0.115 * S;
  const bodyW = kioskWidth * S;
  const bodyH = 1.72 * S;
  const bodyD = 0.62 * S;
  const bodyBotY = footH + plinthH;
  const bodyMidY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;

  const headerW = bodyW * 0.94;
  const headerH = 0.21 * S;
  const headerD = bodyD * 0.86;
  const headerMidY = bodyTopY + headerH * 0.5;

  const screenBayW = bodyW * 0.78;
  const screenBayH = 0.46 * S;
  const screenBayD = 0.074 * S;
  const screenBayY = bodyBotY + 1.32 * S;
  const screenBayZ = frontZ + 0.012 * S;

  const consoleW = bodyW * 0.84;
  const consoleH = 0.28 * S;
  const consoleD = 0.044 * S;
  const consoleY = bodyBotY + 0.90 * S;

  const vaultW = bodyW * 0.42;
  const vaultH = 0.50 * S;
  const vaultD = 0.096 * S;
  const vaultX = -bodyW * 0.22;
  const vaultY = bodyBotY + 0.36 * S;
  const vaultZ = frontZ + 0.016 * S;
  const vaultFrontZ = vaultZ + vaultD * 0.5;

  const hopperW = bodyW * 0.36;
  const hopperH = 0.32 * S;
  const hopperD = 0.096 * S;
  const hopperX = bodyW * 0.24;
  const hopperY = bodyBotY + 0.42 * S;
  const hopperZ = frontZ + 0.016 * S;

  const mapW = 0.34 * S;
  const mapH = 0.72 * S;
  const mapD = 0.036 * S;
  const mapX = bodyW * 0.5 + 0.08 * S + mapW * 0.5;
  const mapY = bodyBotY + 1.18 * S;

  const L = strictLayout({
    S, smooth, footH, plinthH, bodyW, bodyH, bodyD, bodyBotY, bodyMidY, bodyTopY,
    frontZ, backZ, headerW, headerH, headerD, headerMidY,
    screenBayW, screenBayH, screenBayD, screenBayY, screenBayZ,
    consoleW, consoleH, consoleD, consoleY,
    vaultW, vaultH, vaultD, vaultX, vaultY, vaultZ, vaultFrontZ,
    hopperW, hopperH, hopperD, hopperX, hopperY, hopperZ,
    mapW, mapH, mapD, mapX, mapY, hasOverheadCanopy, hasSideMapWing
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.08, weathering: 'subtle'
  });
  const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_kiosk_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_kiosk_paper', 'cloth_accent', {
    color: pal.ticket, roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1626';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#143866';
    ctx2d.fillRect(0, 0, w, 68);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 64, w, 5);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO FARE KIOSK', 24, 44, w - 140);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('EN | BM', w - 24, 42, 110);

    const cards = [
      { x: 24, y: 92, bw: 220, bh: 112, bg: '#1B4B8A', title: 'SINGLE TRIP', price: '$2.50' },
      { x: 268, y: 92, bw: 220, bh: 112, bg: '#1F6B5C', title: 'DAY PASS', price: '$7.00' },
      { x: 24, y: 220, bw: 220, bh: 112, bg: '#5B3A7A', title: 'TOP-UP CARD', price: 'NFC' },
      { x: 268, y: 220, bw: 220, bh: 112, bg: '#8A4B1B', title: 'AIRPORT LINK', price: '$12.00' }
    ];
    for (const c of cards) {
      ctx2d.fillStyle = c.bg;
      ctx2d.fillRect(c.x, c.y, c.bw, c.bh);
      ctx2d.strokeStyle = '#6AC8FF';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(c.x + 2, c.y + 2, c.bw - 4, c.bh - 4);
      ctx2d.fillStyle = '#EAF6FF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(c.title, c.x + 14, c.y + 42, c.bw - 28);
      ctx2d.fillStyle = '#FFE066';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText(c.price, c.x + 14, c.y + 90, c.bw - 28);
    }
    ctx2d.fillStyle = '#10243C';
    ctx2d.fillRect(24, 346, w - 48, 26);
    ctx2d.fillStyle = '#9AD8FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD OR SELECT TICKET TO BEGIN', w * 0.5, 365, w - 64);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.24, metalness: 0.04,
    dayEmissive: '#9EDBFF', dayEmissiveIntensity: 0.34,
    nightEmissive: '#B8ECFF', nightEmissiveIntensity: 1.05
  });

  const matMarqueeDecal = makeCanvasDecal('mat_kiosk_marquee_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1C2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(14, 14, 72, h - 28);
    ctx2d.fillStyle = '#0F1C2E';
    ctx2d.fillRect(28, 30, 44, 42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(34, 38, 32, 22);
    ctx2d.fillStyle = '#0F1C2E';
    ctx2d.beginPath();
    ctx2d.arc(38, 86, 6, 0, Math.PI * 2);
    ctx2d.arc(62, 86, 6, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TICKETS  •  FARE', 106, 80, w - 126);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.05,
    dayEmissive: '#B8E8FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#D6F5FF', nightEmissiveIntensity: 1.15
  });

  const matNfcDecal = makeCanvasDecal('mat_kiosk_nfc_icon', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#16202C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    for (const rWave of [18, 34, 50]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.5, rWave, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.5, 6, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 192, height: 192, clipCircle: true, roughness: 0.30, metalness: 0.08,
    dayEmissive: '#80EEFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });

  const matMapDecal = makeCanvasDecal('mat_kiosk_route_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B365D';
    ctx2d.fillRect(0, 0, w, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRANSIT MAP', w * 0.5, 40, w - 24);

    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.strokeStyle = '#E03C31';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 108); ctx2d.lineTo(128, 224); ctx2d.lineTo(212, 348); ctx2d.lineTo(212, 460);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1E6FD9';
    ctx2d.beginPath();
    ctx2d.moveTo(214, 112); ctx2d.lineTo(128, 224); ctx2d.lineTo(54, 340); ctx2d.lineTo(54, 452);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2CA567';
    ctx2d.beginPath();
    ctx2d.moveTo(36, 256); ctx2d.lineTo(220, 256);
    ctx2d.stroke();

    const stops = [
      [42, 108], [214, 112], [128, 224], [88, 256], [168, 256], [54, 340], [212, 348], [54, 452], [212, 460]
    ];
    for (const [sx, sy] of stops) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 9, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1B365D';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A3544';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ZONE A • ZONE B • EXPRESS', w * 0.5, h - 14, w - 24);
  }, {
    width: 256, height: 512, transparent: false, roughness: 0.34, metalness: 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#D8EEFF', nightEmissiveIntensity: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
    if (matByName.mat_kiosk_rubber) matByName.mat_kiosk_rubber.color.set(p.rubber);
    if (matByName.mat_kiosk_paper) matByName.mat_kiosk_paper.color.set(p.ticket);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_kiosk_glow, gHex, 1.45);
    }
    if (matByName.mat_kiosk_screen_ui) {
      setDayEmissive(matByName.mat_kiosk_screen_ui, '#9EDBFF', 0.34);
      setNightEmissive(matByName.mat_kiosk_screen_ui, '#B8ECFF', 1.05);
    }
    if (matByName.mat_kiosk_marquee_sign) {
      setDayEmissive(matByName.mat_kiosk_marquee_sign, '#B8E8FF', 0.32);
      setNightEmissive(matByName.mat_kiosk_marquee_sign, '#D6F5FF', 1.15);
    }
    if (matByName.mat_kiosk_nfc_icon) {
      setDayEmissive(matByName.mat_kiosk_nfc_icon, '#80EEFF', 0.20);
      setNightEmissive(matByName.mat_kiosk_nfc_icon, gHex, 0.85);
    }
    if (matByName.mat_kiosk_route_map) {
      setDayEmissive(matByName.mat_kiosk_route_map, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_kiosk_route_map, '#D8EEFF', 0.65);
    }
  });

  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`kiosk_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.08 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.044 * S, L.plinthH, L.bodyD - 0.044 * S, 0.014 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('kiosk_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const scuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.08 * S, 0.048 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  const scuffMesh = makeMesh('kiosk_scuff_bar', scuffGeo, matMetal);
  scuffMesh.position.set(0, L.footH + L.plinthH * 0.45, L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(scuffMesh);
  scuffGeo.dispose();

  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, 2, L.smooth);
  const bodyMesh = markNamedPart(makeMesh('kiosk_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyMidY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.88, 0.056 * S, 0.008 * S, 1, 2.4));
  for (const [idx, sx] of [-1, 1].entries()) {
    const rail = makeMesh(`kiosk_side_trim_${idx === 0 ? 'r' : 'l'}`, sideRailGeo, matMetal);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyMidY, L.frontZ - 0.07 * S);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const screenFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.screenBayW, L.screenBayH, L.screenBayD, 0.032 * S, 0.030 * S, 0.012 * S, { face: '+z' }
  ));
  const screenFrame = markNamedPart(makeMesh('kiosk_screen_bezel', screenFrameGeo, matTrim));
  screenFrame.position.set(0, L.screenBayY, L.screenBayZ);
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenBayW - 0.068 * S, L.screenBayH - 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const screenBack = makeMesh('kiosk_screen_panel', screenBackGeo, matTrim);
  screenBack.position.set(0, L.screenBayY, L.screenBayZ + L.screenBayD * 0.5 - 0.026 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('kiosk_screen_decal', screenBack, matScreenDecal, [L.screenBayW - 0.082 * S, L.screenBayH - 0.082 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenBayW - 0.072 * S, L.screenBayH - 0.072 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenBayY, L.screenBayZ + L.screenBayD * 0.5 - 0.008 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const btnGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`kiosk_tactile_btn_${i + 1}`, btnGeo, matMetal);
    btn.position.set(L.screenBayW * 0.5 + 0.024 * S, L.screenBayY + (1.5 - i) * 0.056 * S, L.frontZ + 0.010 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.012 * S, 2, 2.4));
  const consoleMesh = markNamedPart(makeMesh('kiosk_payment_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.consoleY, L.frontZ + 0.008 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const consoleFrontZ = L.frontZ + 0.008 * S + L.consoleD * 0.5;

  const rNfc = 0.058 * S;
  const nfcGeo = makeLatheProfile([
    [0, 0], [rNfc, 0], [rNfc, 0.014 * S], [rNfc * 0.92, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const nfcPad = markNamedPart(makeMesh('kiosk_nfc_reader', nfcGeo, matMetal));
  nfcPad.rotation.x = Math.PI * 0.5;
  nfcPad.position.set(-L.consoleW * 0.32, L.consoleY + 0.012 * S, consoleFrontZ - 0.004 * S);
  animGroup.add(nfcPad);
  nfcGeo.dispose();

  const nfcRingGeo = new THREE.TorusGeometry(rNfc * 0.96, 0.0055 * S, 8, 18);
  const nfcRing = makeMesh('kiosk_nfc_ring', nfcRingGeo, matGlow, false);
  nfcRing.position.set(-L.consoleW * 0.32, L.consoleY + 0.012 * S, consoleFrontZ + 0.017 * S);
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  mountSurfaceDecal('kiosk_nfc_decal', nfcPad, matNfcDecal, [rNfc * 1.66, rNfc * 1.66], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const pinHoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.145 * S, 0.145 * S, 0.056 * S, 0.016 * S, 0.032 * S, 0.008 * S, { face: '+z' }));
  const pinHood = markNamedPart(makeMesh('kiosk_pin_keypad_hood', pinHoodGeo, matMetal));
  pinHood.position.set(0, L.consoleY - 0.006 * S, consoleFrontZ + 0.014 * S);
  animGroup.add(pinHood);
  pinHoodGeo.dispose();

  const pinKeyGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const key = makeMesh(`kiosk_pin_key_${row}_${col}`, pinKeyGeo, matBody);
      key.position.set((col - 1) * 0.028 * S, L.consoleY - 0.006 * S + (1 - row) * 0.028 * S, consoleFrontZ + 0.014 * S);
      animGroup.add(key);
    }
  }
  pinKeyGeo.dispose();

  const billHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.042 * S, 0.010 * S, 1, 2.4));
  const billHood = markNamedPart(makeMesh('kiosk_bill_acceptor', billHoodGeo, matMetal));
  billHood.position.set(L.consoleW * 0.30, L.consoleY + 0.048 * S, consoleFrontZ + 0.008 * S);
  animGroup.add(billHood);
  billHoodGeo.dispose();

  const billSlotGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const billSlot = makeMesh('kiosk_bill_slot', billSlotGeo, matRubber);
  billSlot.position.set(L.consoleW * 0.30, L.consoleY + 0.046 * S, consoleFrontZ + 0.026 * S);
  animGroup.add(billSlot);
  billSlotGeo.dispose();

  const billLedGeo = makeRoundedBox(0.048 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const billLed = makeMesh('kiosk_bill_led', billLedGeo, matGlow, false);
  billLed.position.set(L.consoleW * 0.30, L.consoleY + 0.066 * S, consoleFrontZ + 0.028 * S);
  animGroup.add(billLed);
  billLedGeo.dispose();

  const rCoin = 0.024 * S;
  const coinBezelGeo = makeLatheProfile([[0, 0], [rCoin, 0], [rCoin, 0.018 * S], [rCoin * 0.85, 0.022 * S], [0, 0.022 * S]], 14);
  const coinBezel = makeMesh('kiosk_coin_acceptor', coinBezelGeo, matMetal);
  coinBezel.rotation.x = Math.PI * 0.5;
  coinBezel.position.set(L.consoleW * 0.24, L.consoleY - 0.056 * S, consoleFrontZ - 0.002 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  const receiptStubGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.005 * S, 0.001 * S, 1, 2.2);
  const receiptStub = makeMesh('kiosk_receipt_stub', receiptStubGeo, matPaper);
  receiptStub.rotation.x = 0.42;
  receiptStub.position.set(L.consoleW * 0.36, L.consoleY - 0.062 * S, consoleFrontZ + 0.016 * S);
  animGroup.add(receiptStub);
  receiptStubGeo.dispose();

  const vaultBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.vaultW, L.vaultH, L.vaultD, 0.024 * S, 0.054 * S, 0.010 * S, { face: '+z' }
  ));
  const vaultBay = markNamedPart(makeMesh('kiosk_service_vault_bay', vaultBayGeo, matTrim));
  vaultBay.position.set(L.vaultX, L.vaultY, L.vaultZ);
  animGroup.add(vaultBay);
  vaultBayGeo.dispose();

  const rRoll = 0.058 * S;
  const rollGeo = makeLatheProfile([[0, -0.05 * S], [rRoll, -0.05 * S], [rRoll, 0.05 * S], [0, 0.05 * S]], 14);
  const ticketRoll = markNamedPart(makeMesh('kiosk_internal_ticket_roll', rollGeo, matPaper));
  ticketRoll.rotation.z = Math.PI * 0.5;
  ticketRoll.position.set(L.vaultX, L.vaultY + 0.10 * S, L.vaultFrontZ - 0.032 * S);
  animGroup.add(ticketRoll);
  rollGeo.dispose();

  const cashBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaultW * 0.66, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const cashBox = makeMesh('kiosk_internal_cashbox', cashBoxGeo, matMetal);
  cashBox.position.set(L.vaultX, L.vaultY - 0.10 * S, L.vaultFrontZ - 0.032 * S);
  animGroup.add(cashBox);
  cashBoxGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot', animGroup, [L.vaultX - L.vaultW * 0.5 + 0.014 * S, L.vaultY, L.vaultFrontZ + 0.002 * S], {
      role: 'service_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-95, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.35, 0] });

  const doorLeafW = L.vaultW - 0.028 * S;
  const doorLeafH = L.vaultH - 0.028 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW, doorLeafH, 0.022 * S, 0.008 * S, 2, 2.5));
  const doorMesh = markNamedPart(makeMesh('kiosk_service_door', doorGeo, matBody));
  doorMesh.position.set(doorLeafW * 0.5, 0, 0.011 * S);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const lockHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const lockHandle = makeMesh('kiosk_service_door_lock', lockHandleGeo, matMetal);
  lockHandle.position.set(doorLeafW - 0.036 * S, 0.02 * S, 0.024 * S);
  doorLOffset.add(lockHandle);
  lockHandleGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 8);
  for (const hy of [-doorLeafH * 0.32, doorLeafH * 0.32]) {
    const knuckle = makeMesh(`kiosk_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
    knuckle.position.set(0, hy, 0.010 * S);
    doorLOffset.add(knuckle);
  }
  hingeGeo.dispose();

  const hopperGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.hopperW, L.hopperH, L.hopperD, 0.026 * S, 0.056 * S, 0.012 * S, { face: '+z' }
  ));
  const hopperMesh = markNamedPart(makeMesh('kiosk_pickup_hopper', hopperGeo, matMetal));
  hopperMesh.position.set(L.hopperX, L.hopperY, L.hopperZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const hopperFlapGeo = makeRoundedBox(L.hopperW - 0.062 * S, L.hopperH * 0.52, 0.008 * S, 0.003 * S, 1, 2.2);
  const hopperFlap = makeMesh('kiosk_hopper_flap', hopperFlapGeo, matGlass, false);
  hopperFlap.rotation.x = -0.22;
  hopperFlap.position.set(L.hopperX, L.hopperY + 0.025 * S, L.hopperZ + L.hopperD * 0.5 - 0.016 * S);
  animGroup.add(hopperFlap);
  hopperFlapGeo.dispose();

  const dispensedTicketGeo = makeRoundedBox(0.086 * S, 0.005 * S, 0.054 * S, 0.002 * S, 1, 2.2);
  const dispensedTicket = makeMesh('kiosk_dispensed_ticket', dispensedTicketGeo, matPaper);
  dispensedTicket.rotation.y = 0.24;
  dispensedTicket.position.set(L.hopperX, L.hopperY - L.hopperH * 0.5 + 0.032 * S, L.hopperZ + L.hopperD * 0.5 - 0.026 * S);
  animGroup.add(dispensedTicket);
  dispensedTicketGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.024 * S, 2, 2.4, 0.96));
  const headerMesh = markNamedPart(makeMesh('kiosk_marquee_header', headerGeo, matTrim));
  headerMesh.position.set(0, L.headerMidY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const marqueePanelGeo = makeRoundedBox(L.headerW - 0.09 * S, L.headerH - 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  const marqueePanel = makeMesh('kiosk_marquee_face', marqueePanelGeo, matTrim);
  marqueePanel.position.set(0, L.headerMidY, L.headerD * 0.5 + 0.006 * S);
  animGroup.add(marqueePanel);
  marqueePanelGeo.dispose();

  mountSurfaceDecal('kiosk_marquee_decal', marqueePanel, matMarqueeDecal, [L.headerW - 0.11 * S, L.headerH - 0.072 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const ledPillGeo = makeRoundedBox(0.022 * S, L.headerH * 0.54, 0.022 * S, 0.008 * S, 1, 2.2);
  for (const [idx, sx] of [-1, 1].entries()) {
    const pill = makeMesh(`kiosk_status_beacon_${idx === 0 ? 'r' : 'l'}`, ledPillGeo, matGlow, false);
    pill.position.set(sx * (L.headerW * 0.5 - 0.024 * S), L.headerMidY, L.headerD * 0.5 + 0.004 * S);
    animGroup.add(pill);
  }
  ledPillGeo.dispose();

  const roofHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW * 0.56, 0.022 * S, L.headerD * 0.54, 0.008 * S, 1, 2.4));
  const roofHatch = makeMesh('kiosk_roof_hatch', roofHatchGeo, matMetal);
  roofHatch.position.set(0, L.bodyTopY + L.headerH + 0.006 * S, -0.02 * S);
  animGroup.add(roofHatch);
  roofHatchGeo.dispose();

  const rAntenna = 0.018 * S;
  const antennaGeo = makeLatheProfile([[0, 0], [rAntenna, 0], [rAntenna * 0.65, 0.07 * S], [0, 0.078 * S]], 10);
  const antenna = makeMesh('kiosk_telemetry_fin', antennaGeo, matTrim);
  antenna.position.set(-L.headerW * 0.34, L.bodyTopY + L.headerH - 0.008 * S, -L.headerD * 0.22);
  animGroup.add(antenna);
  antennaGeo.dispose();

  const rearPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.72, 0.86 * S, 0.044 * S, 0.026 * S, 0.018 * S, 0.008 * S, { face: '-z' }));
  const rearPanel = markNamedPart(makeMesh('kiosk_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.bodyBotY + 0.96 * S, L.backZ - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.56, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`kiosk_rear_louver_${i + 1}`, louverGeo, matMetal);
    slat.rotation.x = 0.35;
    slat.position.set(0, L.bodyBotY + 1.46 * S + i * 0.042 * S, L.backZ - 0.010 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.064 * S, 0.010 * S, 1, 2.4));
  const conduitBox = makeMesh('kiosk_rear_conduit_box', conduitBoxGeo, matMetal);
  conduitBox.position.set(-L.bodyW * 0.24, L.bodyBotY + 0.24 * S, L.backZ - 0.022 * S);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  if (L.hasOverheadCanopy) {
    const canopyPts = [
      [-L.headerD * 0.42, 0.04 * S],
      [L.frontZ + 0.36 * S, -0.02 * S],
      [L.frontZ + 0.34 * S, -0.08 * S],
      [-L.headerD * 0.42, -0.01 * S]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      canopyPts, L.bodyW + 0.08 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ));
    const canopyMesh = markNamedPart(makeMesh('kiosk_weather_canopy', canopyGeo, matMetal));
    canopyMesh.position.set(0, L.bodyTopY + L.headerH + 0.055 * S, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const taskLightGeo = makeRoundedBox(L.bodyW * 0.72, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.2);
    const taskLight = makeMesh('kiosk_canopy_task_light', taskLightGeo, matGlow, false);
    taskLight.position.set(0, L.bodyTopY + L.headerH - 0.012 * S, L.frontZ + 0.18 * S);
    animGroup.add(taskLight);
    taskLightGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
      const bx = sx * (L.bodyW * 0.5 - 0.03 * S);
      animGroup.add(makeStrutBetween(
        `kiosk_canopy_strut_${idx === 0 ? 'r' : 'l'}`,
        [bx, L.bodyTopY - 0.08 * S, L.frontZ - 0.03 * S],
        [bx, L.bodyTopY + L.headerH + 0.01 * S, L.frontZ + 0.24 * S],
        0.016 * S, matTrim, { embed: 0.025 * S, radialSeg: 8 }
      ));
    }
  }

  if (L.hasSideMapWing) {
    const mapFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mapW, L.mapH, L.mapD, 0.012 * S, 2, 2.4));
    const mapFrame = markNamedPart(makeMesh('kiosk_side_map_wing', mapFrameGeo, matMetal));
    mapFrame.position.set(L.mapX, L.mapY, 0.04 * S);
    animGroup.add(mapFrame);
    mapFrameGeo.dispose();

    mountSurfaceDecal('kiosk_route_map_decal', mapFrame, matMapDecal, [L.mapW - 0.036 * S, L.mapH - 0.044 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    for (const [idx, dy] of [-L.mapH * 0.30, L.mapH * 0.30].entries()) {
      animGroup.add(makeStrutBetween(
        `kiosk_map_arm_${idx === 0 ? 'bot' : 'top'}`,
        [L.bodyW * 0.5 - 0.02 * S, L.mapY + dy, 0.04 * S],
        [L.mapX - L.mapW * 0.5 + 0.02 * S, L.mapY + dy, 0.04 * S],
        0.016 * S, matTrim, { embed: 0.022 * S, radialSeg: 8 }
      ));
    }
  }

  addSocket('interior_socket', animGroup, [L.hopperX, L.hopperY - L.hopperH * 0.5 + 0.04 * S, L.hopperZ + L.hopperD * 0.5 - 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + L.headerH + (L.hasOverheadCanopy ? 0.105 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.consoleW * 0.32, L.consoleY + 0.012 * S, consoleFrontZ + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, bodyMesh, headerMesh], {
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