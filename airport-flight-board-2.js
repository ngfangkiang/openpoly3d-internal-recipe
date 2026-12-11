// Asset: airport_flight_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding Airport Departures & Arrivals Flight Information Display Board (FIDS)
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'airport_flight_board',
  name: 'Airport Flight Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'info_signage', 'emissive_display', 'customizable_colorway'],
  sceneTags: ['airport', 'flight', 'departures', 'signage', 'board', 'terminal', 'fids', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top gantry crown mount for beacons, security cameras, or hanging banners',
    slot_1: 'Front-left kiosk ledge slot for boarding pass scanners or intercoms',
    slot_2: 'Front-right kiosk ledge slot for terminal tablets or brochure stands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terminal_slate',
      options: ['terminal_slate', 'retro_solari', 'international_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.00,
      step: 0.15
    },
    hasTopClockHeader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInfoShelf: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Modern Terminal FIDS',
      values: { colorway: 'terminal_slate', accentColor: '', boardWidth: 2.40, hasTopClockHeader: true, hasInfoShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gate Board',
      values: { colorway: 'retro_solari', accentColor: '', boardWidth: 1.80, hasTopClockHeader: false, hasInfoShelf: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Concourse Display',
      values: { colorway: 'international_gold', accentColor: '', boardWidth: 3.00, hasTopClockHeader: true, hasInfoShelf: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Red-Eye Night Terminal',
      values: { colorway: 'terminal_slate', accentColor: '#00E5FF', boardWidth: 2.40, hasTopClockHeader: true, hasInfoShelf: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Split-Flap Kiosk',
      values: { colorway: 'retro_solari', accentColor: '#FF9E2C', boardWidth: 2.10, hasTopClockHeader: false, hasInfoShelf: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'airport_baggage_trolley',
    'terminal_check_in_kiosk',
    'stanchion_queue_barrier',
    'airport_gate_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terminal_slate', 'retro_solari', 'international_gold'], 'terminal_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.80, 3.00, 2.40);
  const hasTopClockHeader = options.hasTopClockHeader !== undefined ? Boolean(options.hasTopClockHeader) : true;
  const hasInfoShelf = options.hasInfoShelf !== undefined ? Boolean(options.hasInfoShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopClockHeader, hasInfoShelf, nightMode, scale: scaleVal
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
    terminal_slate:     { frame: '#4B5563', trim: '#252B33', metal: '#B8C4D0', stripe: '#2F6FD6', glow: '#00E5FF', screenGlow: '#D8F3FF' },
    retro_solari:       { frame: '#3A3E44', trim: '#1F2227', metal: '#C5CDD6', stripe: '#D97706', glow: '#FF9E2C', screenGlow: '#FFF0C2' },
    international_gold: { frame: '#2E394B', trim: '#1B222E', metal: '#D4A24C', stripe: '#D4A24C', glow: '#FFCA3A', screenGlow: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.terminal_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.35;
  const boardW = boardWidth * S;
  const boardH = 1.36 * S;
  const boardD = 0.24 * S;
  const plinthH = 0.09 * S;
  const plinthW = 0.42 * S;
  const plinthD = 0.66 * S;
  const legH = 1.02 * S;
  const legW = 0.145 * S;
  const legD = 0.175 * S;
  const legSpanX = boardW * 0.35;
  const boardBotY = plinthH + legH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const recessBorder = 0.092 * S;
  const recessDepth = 0.056 * S;
  const screenW = boardW - recessBorder * 2.18;
  const screenH = boardH - recessBorder * 2.30;
  const headerW = Math.min(boardW * 0.58, 1.48 * S);
  const headerH = 0.31 * S;
  const headerD = 0.18 * S;
  const shelfW = boardW * 0.62;
  const shelfH = 0.052 * S;
  const shelfD = 0.27 * S;
  const shelfY = boardBotY - 0.10 * S;
  const rClock = 0.125 * S;
  const rClockFace = 0.102 * S;
  const rBeacon = 0.026 * S;
  const rConduit = 0.018 * S;

  const L = strictLayout({
    S, sm, boardW, boardH, boardD, plinthH, plinthW, plinthD,
    legH, legW, legD, legSpanX, boardBotY, boardCenterY, boardTopY,
    recessBorder, recessDepth, screenW, screenH,
    headerW, headerH, headerD, shelfW, shelfH, shelfD, shelfY,
    rClock, rClockFace, rBeacon, rConduit
  });

  const matFrame = makeMat('mat_board_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.05,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_board_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.10
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#A7D8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.18, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_board_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFlightDecal = makeCanvasDecal('mat_flight_table_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161E';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1C2636';
    ctx2d.fillRect(10, 10, w - 20, 42);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPARTURES', 22, 31, 185);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('TERMINAL 1  ·  INTL', w - 22, 31, 195);

    ctx2d.fillStyle = '#8FA4BC';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TIME', 20, 66, 52);
    ctx2d.fillText('FLIGHT', 82, 66, 68);
    ctx2d.fillText('DESTINATION', 162, 66, 145);
    ctx2d.fillText('GATE', 322, 66, 48);
    ctx2d.fillText('STATUS', 382, 66, 112);

    const rows = [
      ['08:15', 'MH 370', 'TOKYO NRT', 'A12', 'BOARDING', '#3FB950'],
      ['08:40', 'SQ 118', 'SINGAPORE', 'B04', 'ON TIME', '#00E5FF'],
      ['09:05', 'AK 512', 'LONDON LHR', 'C08', 'GATE OPEN', '#FFCA3A'],
      ['09:30', 'JL 724', 'SEOUL ICN', 'A03', 'DELAYED', '#FF5252'],
      ['10:10', 'QF 082', 'SYDNEY SYD', 'B11', 'ON TIME', '#00E5FF']
    ];
    for (let i = 0; i < rows.length; i++) {
      const ry = 82 + i * 32;
      ctx2d.fillStyle = i % 2 === 0 ? '#18202B' : '#141B24';
      ctx2d.fillRect(12, ry, w - 24, 26);
      ctx2d.strokeStyle = '#0B0F15';
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(12, ry + 13);
      ctx2d.lineTo(w - 12, ry + 13);
      ctx2d.stroke();

      const [timeStr, fltStr, dstStr, gateStr, stStr, stCol] = rows[i];
      ctx2d.font = 'bold 14px monospace';
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillText(timeStr, 20, ry + 14, 54);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.fillText(fltStr, 82, ry + 14, 70);
      ctx2d.fillStyle = '#F1F5F9';
      ctx2d.fillText(dstStr, 162, ry + 14, 150);
      ctx2d.fillStyle = '#E2E8F0';
      ctx2d.fillText(gateStr, 322, ry + 14, 48);
      ctx2d.fillStyle = stCol;
      ctx2d.fillText(stStr, 382, ry + 14, 110);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.30, metalness: 0.04,
    emissive: pal.screenGlow, emissiveIntensity: nightMode ? 0.92 : 0.22,
    dayEmissive: pal.screenGlow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.screenGlow, nightEmissiveIntensity: 0.92
  });

  const matClockDecal = makeCanvasDecal('mat_clock_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const rIn = i % 3 === 0 ? rad * 0.72 : rad * 0.80;
      ctx2d.strokeStyle = '#1E293B';
      ctx2d.lineWidth = i % 3 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * (rad * 0.90), cy + Math.sin(ang) * (rad * 0.90));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#0F172A';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - rad * 0.42, cy - rad * 0.26);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E11D48';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.05,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.78 : 0.14,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.78
  });

  const matRearDecal = makeCanvasDecal('mat_rear_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIDS UNIT · T1-04', w * 0.5, 34, w - 32);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 12px monospace';
    ctx2d.fillText('240V AC · SERVICE ACCESS', w * 0.5, 64, w - 32);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '11px monospace';
    ctx2d.fillText('AUTHORIZED TECH ONLY', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.56, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terminal_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_stripe) matByName.mat_board_stripe.color.set(p.stripe);
    if (matByName.mat_board_glow) {
      matByName.mat_board_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_board_glow, gHex, 1.45);
    }
    if (matByName.mat_flight_table_decal) {
      setDayEmissive(matByName.mat_flight_table_decal, p.screenGlow, 0.22);
      setNightEmissive(matByName.mat_flight_table_decal, p.screenGlow, 0.92);
    }
    if (matByName.mat_clock_face_decal) {
      setDayEmissive(matByName.mat_clock_face_decal, '#FFF6E5', 0.14);
      setNightEmissive(matByName.mat_clock_face_decal, '#FFF6E5', 0.78);
    }
  });

  // 1. Floor Plinths, Stanchion Columns, Collars & Gusset Braces
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.sm, 0.88));
  const legGeo = makeRoundedBox(L.legW, L.legH + 0.04 * S, L.legD, 0.020 * S, 2, L.sm);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.036 * S, 0.055 * S, L.legD + 0.036 * S, 0.012 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.022 * S, 6);

  const baseNodes = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.legSpanX;

    const plinth = markNamedPart(makeMesh(`board_plinth_${tag}`, plinthGeo, matTrim));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseNodes.push(plinth);

    const leg = markNamedPart(makeMesh(`board_stanchion_${tag}`, legGeo, matFrame));
    leg.position.set(px, L.plinthH + L.legH * 0.5, 0);
    animGroup.add(leg);
    baseNodes.push(leg);

    const botCollar = makeMesh(`stanchion_collar_bot_${tag}`, collarGeo, matMetal);
    botCollar.position.set(px, L.plinthH + 0.024 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`stanchion_collar_top_${tag}`, collarGeo, matMetal);
    topCollar.position.set(px, L.boardBotY - 0.022 * S, 0);
    animGroup.add(topCollar);

    for (const bz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(px + sx * (L.plinthW * 0.30), L.plinthH + 0.006 * S, bz * (L.plinthD * 0.34));
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `stanchion_gusset_${tag}`,
      [px + sx * (L.legW * 0.45), L.boardBotY - 0.24 * S, 0],
      [px + sx * (L.legSpanX * 0.32), L.boardBotY + 0.015 * S, 0],
      [0.020 * S, 0.020 * S],
      matMetal,
      { embed: 0.018 * S, parent: animGroup }
    );
  }
  plinthGeo.dispose(); legGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSpanX * 2.0 - L.legW * 0.5, 0.085 * S, 0.095 * S, 0.016 * S, 2, L.sm));
  const crossBeam = markNamedPart(makeMesh('board_cross_beam', crossBeamGeo, matTrim));
  crossBeam.position.set(0, L.plinthH + L.legH * 0.28, 0);
  animGroup.add(crossBeam);
  baseNodes.push(crossBeam);
  crossBeamGeo.dispose();

  const floorBootGeo = makeRoundedBox(0.18 * S, L.plinthH + L.legH * 0.28, 0.14 * S, 0.018 * S, 2, L.sm, 0.86);
  const floorBoot = makeMesh('board_cable_boot', floorBootGeo, matTrim);
  floorBoot.position.set(0, (L.plinthH + L.legH * 0.28) * 0.5, -0.02 * S);
  animGroup.add(floorBoot);
  floorBootGeo.dispose();

  // 2. Main Display Cabinet, Recessed Screen, Flight Table Decal & Protective Glass
  const cabinetGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.recessBorder, L.recessDepth, 0.024 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('flight_board_cabinet', cabinetGeo, matFrame));
  cabinetMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.018 * S, 0.005 * S, 1, 2.8);
  const screenBack = markNamedPart(makeMesh('flight_screen_backing', screenBackGeo, matTrim));
  screenBack.position.set(0, L.boardCenterY - 0.018 * S, L.boardD * 0.5 - L.recessDepth + 0.010 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('flight_table_decal', screenBack, matFlightDecal, [L.screenW * 0.96, L.screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.014 * S, L.screenH + 0.014 * S, 0.008 * S, 0.003 * S, 1, 3.0);
  const glassPane = markNamedPart(makeMesh('flight_screen_glass', glassGeo, matGlass, false));
  glassPane.position.set(0, L.boardCenterY - 0.018 * S, L.boardD * 0.5 - 0.012 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.14 * S, 0.056 * S, 0.018 * S, 0.008 * S, 1, 2.8));
  const frontStripe = markNamedPart(makeMesh('board_accent_stripe', stripeGeo, matStripe));
  frontStripe.position.set(0, L.boardTopY - 0.048 * S, L.boardD * 0.5 + 0.006 * S);
  animGroup.add(frontStripe);
  stripeGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.014 * S, 0.006 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`board_status_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matGlow, false);
    led.position.set(sx * (L.boardW * 0.5 - 0.16 * S), L.boardTopY - 0.048 * S, L.boardD * 0.5 + 0.012 * S);
    animGroup.add(led);
  }
  ledStripGeo.dispose();

  // Top-Down Polish: Stepped Crown Cap & Cooling Grilles
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.06 * S, 0.032 * S, L.boardD - 0.04 * S, 0.010 * S, 1, 2.8));
  const topCap = markNamedPart(makeMesh('board_top_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.boardTopY + 0.014 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const grilleGeo = makeRoundedBox(0.28 * S, 0.016 * S, 0.08 * S, 0.005 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const grille = makeMesh(`board_top_grille_${sx > 0 ? 'l' : 'r'}`, grilleGeo, matMetal);
    grille.position.set(sx * (L.boardW * 0.34), L.boardTopY + 0.032 * S, 0);
    animGroup.add(grille);
  }
  grilleGeo.dispose();

  // Side Louver Pods
  for (const sx of [-1, 1]) {
    const louverGeo = makeRecessedPanel(0.034 * S, L.boardH * 0.44, L.boardD * 0.58, 0.018 * S, 0.014 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const louver = makeMesh(`board_side_vent_${sx > 0 ? 'l' : 'r'}`, louverGeo, matTrim);
    louver.position.set(sx * (L.boardW * 0.5 + 0.010 * S), L.boardCenterY, 0);
    animGroup.add(louver);
    louverGeo.dispose();
  }

  // 3. Back-3/4 Polish: Rear Service Hatch, Hinges, Fin Louvers, Conduit & Schematic Decal
  const rearHatchGeo = makeRecessedPanel(L.boardW * 0.42, L.boardH * 0.50, 0.032 * S, 0.026 * S, 0.012 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('board_rear_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.boardCenterY, -(L.boardD * 0.5 + 0.012 * S));
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('rear_service_plate_decal', rearHatch, matRearDecal, [L.boardW * 0.30, L.boardH * 0.24], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.8);
  for (const hy of [-0.18, 0.18]) {
    const hinge = makeMesh(`rear_hatch_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
    hinge.position.set(-L.boardW * 0.21, L.boardCenterY + hy * S, -(L.boardD * 0.5 + 0.022 * S));
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  const rearLatch = makeMesh('rear_hatch_latch', latchGeo, matMetal);
  rearLatch.position.set(L.boardW * 0.19, L.boardCenterY, -(L.boardD * 0.5 + 0.028 * S));
  animGroup.add(rearLatch);
  latchGeo.dispose();

  const finGeo = makeRoundedBox(0.028 * S, L.boardH * 0.54, 0.026 * S, 0.007 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (let fi = 0; fi < 3; fi++) {
      const fin = makeMesh(`rear_cooling_fin_${sx > 0 ? 'l' : 'r'}_${fi}`, finGeo, matMetal);
      fin.position.set(sx * (L.boardW * 0.28 + fi * 0.055 * S), L.boardCenterY, -(L.boardD * 0.5 + 0.008 * S));
      animGroup.add(fin);
    }
  }
  finGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.boardW * 0.10, L.boardCenterY - L.boardH * 0.24, -(L.boardD * 0.5 + 0.022 * S)],
    [-L.boardW * 0.10, L.boardBotY - 0.14 * S, -(L.boardD * 0.5 + 0.026 * S)],
    [-L.legSpanX + L.legW * 0.20, L.boardBotY - 0.22 * S, -(L.legD * 0.5 + 0.016 * S)],
    [-L.legSpanX + L.legW * 0.20, L.plinthH + L.legH * 0.30, -(L.legD * 0.5 + 0.012 * S)]
  ], L.rConduit, 16, 8);
  const rearConduit = makeMesh('rear_power_conduit', conduitGeo, matMetal);
  animGroup.add(rearConduit);
  conduitGeo.dispose();

  // 4. Structure Knob 1: Optional Overhead Clock Header & Airplane Emblem Crown
  const cabinetNodes = [cabinetMesh, topCap];
  if (hasTopClockHeader) {
    const riserGeo = makeRoundedBox(0.085 * S, 0.10 * S, 0.095 * S, 0.014 * S, 1, 2.8);
    for (const sx of [-1, 1]) {
      const riser = makeMesh(`header_riser_${sx > 0 ? 'l' : 'r'}`, riserGeo, matMetal);
      riser.position.set(sx * (L.headerW * 0.34), L.boardTopY + 0.052 * S, 0);
      animGroup.add(riser);
    }
    riserGeo.dispose();

    const headerPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.028 * S, 2, L.sm, 0.94));
    const headerPod = markNamedPart(makeMesh('header_clock_pod', headerPodGeo, matFrame));
    headerPod.position.set(0, L.boardTopY + 0.065 * S + L.headerH * 0.5, 0);
    animGroup.add(headerPod);
    cabinetNodes.push(headerPod);
    headerPodGeo.dispose();

    const headerBandGeo = makeRoundedBox(L.headerW - 0.08 * S, 0.036 * S, L.headerD + 0.014 * S, 0.008 * S, 1, 2.8);
    const headerBand = makeMesh('header_accent_band', headerBandGeo, matStripe);
    headerBand.position.set(0, L.boardTopY + 0.065 * S + L.headerH - 0.042 * S, 0);
    animGroup.add(headerBand);
    headerBandGeo.dispose();

    const clockHousingGeo = makeLatheProfile([
      [0, -0.028 * S],
      [L.rClock, -0.028 * S],
      [L.rClock * 1.03, 0.016 * S],
      [L.rClockFace, 0.028 * S],
      [0, 0.028 * S]
    ], 24);
    const clockHousing = markNamedPart(makeMesh('header_clock_bezel', clockHousingGeo, matMetal));
    clockHousing.rotation.x = Math.PI / 2;
    clockHousing.position.set(L.headerW * 0.14, L.boardTopY + 0.065 * S + L.headerH * 0.48, L.headerD * 0.5 + 0.008 * S);
    animGroup.add(clockHousing);
    clockHousingGeo.dispose();

    const clockFaceGeo = new THREE.CylinderGeometry(L.rClockFace * 0.98, L.rClockFace * 0.98, 0.012 * S, 24);
    const clockFace = makeMesh('header_clock_face_backing', clockFaceGeo, matTrim);
    clockFace.rotation.x = Math.PI / 2;
    clockFace.position.set(L.headerW * 0.14, L.boardTopY + 0.065 * S + L.headerH * 0.48, L.headerD * 0.5 + 0.032 * S);
    animGroup.add(clockFace);
    clockFaceGeo.dispose();

    mountSurfaceDecal('header_clock_dial', clockFace, matClockDecal, [L.rClockFace * 1.76, L.rClockFace * 1.76], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric Stylized Airplane Emblem on Left Side of Header
    const planeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.095 * S, 0.0],
      [0.035 * S, 0.022 * S],
      [-0.012 * S, 0.088 * S],
      [-0.034 * S, 0.082 * S],
      [-0.014 * S, 0.020 * S],
      [-0.068 * S, 0.016 * S],
      [-0.088 * S, 0.044 * S],
      [-0.098 * S, 0.038 * S],
      [-0.084 * S, 0.0],
      [-0.098 * S, -0.038 * S],
      [-0.088 * S, -0.044 * S],
      [-0.068 * S, -0.016 * S],
      [-0.014 * S, -0.020 * S],
      [-0.034 * S, -0.082 * S],
      [-0.012 * S, -0.088 * S],
      [0.035 * S, -0.022 * S]
    ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const planeEmblem = markNamedPart(makeMesh('header_airplane_emblem', planeGeo, matMetal));
    planeEmblem.rotation.z = 0.28;
    planeEmblem.position.set(-L.headerW * 0.22, L.boardTopY + 0.065 * S + L.headerH * 0.48, L.headerD * 0.5 + 0.010 * S);
    animGroup.add(planeEmblem);
    planeGeo.dispose();

    const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.35, 0.022 * S, 12);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
    for (const sx of [-1, 1]) {
      const bx = sx * (L.headerW * 0.42);
      const by = L.boardTopY + 0.065 * S + L.headerH;
      const bBase = makeMesh(`header_beacon_base_${sx > 0 ? 'l' : 'r'}`, beaconBaseGeo, matTrim);
      bBase.position.set(bx, by + 0.008 * S, 0);
      animGroup.add(bBase);

      const bDome = makeMesh(`header_beacon_lamp_${sx > 0 ? 'l' : 'r'}`, beaconDomeGeo, matGlow, false);
      bDome.position.set(bx, by + 0.026 * S, 0);
      animGroup.add(bDome);
    }
    beaconBaseGeo.dispose(); beaconDomeGeo.dispose();
  }

  // 5. Structure Knob 2: Optional Cantilevered Traveler Info Ledge & Rear Junction Cabinet
  if (hasInfoShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.014 * S, 2, L.sm));
    const infoShelf = markNamedPart(makeMesh('kiosk_info_shelf', shelfGeo, matTrim));
    infoShelf.position.set(0, L.shelfY, L.boardD * 0.5 + L.shelfD * 0.44);
    animGroup.add(infoShelf);
    baseNodes.push(infoShelf);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `shelf_support_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.shelfW * 0.36), L.shelfY - 0.26 * S, L.legD * 0.30],
        [sx * (L.shelfW * 0.36), L.shelfY - 0.01 * S, L.boardD * 0.5 + L.shelfD * 0.68],
        [0.018 * S, 0.018 * S],
        matMetal,
        { embed: 0.018 * S, parent: animGroup }
      );
    }

    const scannerGeo = makeRoundedBox(0.18 * S, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.8, 0.90);
    const scanner = markNamedPart(makeMesh('kiosk_pass_scanner', scannerGeo, matFrame));
    scanner.position.set(-L.shelfW * 0.30, L.shelfY + L.shelfH * 0.5 + 0.018 * S, L.boardD * 0.5 + L.shelfD * 0.44);
    animGroup.add(scanner);
    scannerGeo.dispose();

    const scanSlotGeo = makeRoundedBox(0.12 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.8);
    const scanSlot = makeMesh('kiosk_scanner_led', scanSlotGeo, matGlow, false);
    scanSlot.position.set(-L.shelfW * 0.30, L.shelfY + L.shelfH * 0.5 + 0.040 * S, L.boardD * 0.5 + L.shelfD * 0.48);
    animGroup.add(scanSlot);
    scanSlotGeo.dispose();

    const holderGeo = makeRoundedBox(0.15 * S, 0.11 * S, 0.08 * S, 0.008 * S, 1, 2.8);
    const holder = makeMesh('kiosk_brochure_holder', holderGeo, matMetal);
    holder.position.set(L.shelfW * 0.32, L.shelfY + L.shelfH * 0.5 + 0.050 * S, L.boardD * 0.5 + L.shelfD * 0.34);
    animGroup.add(holder);
    holderGeo.dispose();

    const pamphletGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.016 * S, 0.003 * S, 1, 2.8);
    const pamphlet = makeMesh('kiosk_brochure_stack', pamphletGeo, matStripe);
    pamphlet.rotation.x = -0.18;
    pamphlet.position.set(L.shelfW * 0.32, L.shelfY + L.shelfH * 0.5 + 0.082 * S, L.boardD * 0.5 + L.shelfD * 0.35);
    animGroup.add(pamphlet);
    pamphletGeo.dispose();

    const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.14 * S, 0.016 * S, 2, L.sm));
    const rearBox = markNamedPart(makeMesh('rear_junction_box', rearBoxGeo, matFrame));
    rearBox.position.set(-L.legSpanX * 0.35, L.plinthH + L.legH * 0.32, -(L.legD * 0.5 + 0.055 * S));
    animGroup.add(rearBox);
    rearBoxGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  const topSocketY = hasTopClockHeader ? (L.boardTopY + 0.065 * S + L.headerH) : (L.boardTopY + 0.030 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  const slotY = hasInfoShelf ? (L.shelfY + L.shelfH * 0.5) : (L.plinthH + L.legH * 0.33);
  const slotZ = hasInfoShelf ? (L.boardD * 0.5 + L.shelfD * 0.44) : (L.boardD * 0.5 + 0.04 * S);
  addSocket('slot_1', animGroup, [-L.boardW * 0.10, slotY, slotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.boardW * 0.10, slotY, slotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cabinetNodes, {
    name: 'col_board_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(baseNodes, {
    name: 'col_board_base',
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