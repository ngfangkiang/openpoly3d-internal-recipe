// Asset: departures_display | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Standalone floor-standing terminal flight departures display (FIDS) with recessed glass screen,
// rear service hatch + conduit, optional boarding-pass scanner shelf, and overhead clock crown.

export const meta = {
  id: 'departures_display',
  name: 'Terminal Departures Display',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'information_signage', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['airport', 'terminal', 'departures', 'signage', 'display', 'billboard', 'transit'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Floor-level front viewer interaction anchor in front of the display',
    slot_1: 'Waist-height scanner shelf or crossbar slot for handheld scanners or small props',
    top_stack: 'Top crown anchor for status beacons or wayfinding markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aviation_slate',
      options: ['aviation_slate', 'midnight_terminal', 'retro_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.00,
      min: 1.50,
      max: 2.60,
      step: 0.10
    },
    hasKioskShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasClockCrown: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aviation Slate Terminal',
      values: { colorway: 'aviation_slate', accentColor: '', boardWidth: 2.00, hasKioskShelf: true, hasClockCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gate Board',
      values: { colorway: 'midnight_terminal', accentColor: '', boardWidth: 1.50, hasKioskShelf: false, hasClockCrown: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Concourse FIDS',
      values: { colorway: 'retro_brass', accentColor: '', boardWidth: 2.60, hasKioskShelf: true, hasClockCrown: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Red-Eye Night Concourse',
      values: { colorway: 'midnight_terminal', accentColor: '#00E5FF', boardWidth: 2.10, hasKioskShelf: true, hasClockCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Retro Split-Board',
      values: { colorway: 'retro_brass', accentColor: '#FF9E2C', boardWidth: 2.30, hasKioskShelf: false, hasClockCrown: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_checkin_kiosk',
    'terminal_gate_sign',
    'retractable_queue_stanchion',
    'luggage_trolley_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aviation_slate', 'midnight_terminal', 'retro_brass'], 'aviation_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.50, 2.60, 2.00);
  const hasKioskShelf = options.hasKioskShelf !== undefined ? Boolean(options.hasKioskShelf) : true;
  const hasClockCrown = options.hasClockCrown !== undefined ? Boolean(options.hasClockCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasKioskShelf, hasClockCrown, nightMode, scale: scaleVal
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
    aviation_slate:    { body: '#4A5568', frame: '#B8C4D0', dark: '#2A313D', rubber: '#1F242D', glow: '#00E5FF', headerBg: '#162032', accent: '#FFB300' },
    midnight_terminal: { body: '#2B3240', frame: '#7D8B9E', dark: '#1B202A', rubber: '#151921', glow: '#38BDF8', headerBg: '#0F172A', accent: '#34D399' },
    retro_brass:       { body: '#3C4642', frame: '#D4A24C', dark: '#262B29', rubber: '#1E2120', glow: '#FF9E2C', headerBg: '#231F1B', accent: '#FBBF24' }
  };
  const pal = PALETTES[colorway] || PALETTES.aviation_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.8, 2.45) : 2.45;
  const cabW = boardWidth * S;
  const cabH = 1.18 * S;
  const cabD = 0.24 * S;
  const cabY = 1.88 * S;
  const border = 0.075 * S;
  const recessDepth = 0.055 * S;
  const screenW = cabW - border * 2 - 0.016 * S;
  const screenH = cabH - border * 2 - 0.016 * S;

  const footH = 0.032 * S;
  const baseW = cabW * 0.86;
  const baseH = 0.13 * S;
  const baseD = 0.62 * S;
  const baseTopY = footH + baseH;

  const pylonX = cabW * 0.34;
  const pylonW = 0.13 * S;
  const pylonD = 0.16 * S;
  const pylonBotY = baseTopY - 0.012 * S;
  const pylonTopY = cabY + cabH * 0.5 - 0.04 * S;
  const pylonH = pylonTopY - pylonBotY;

  const hdrW = cabW * 0.92;
  const hdrH = 0.24 * S;
  const hdrD = cabD * 0.84;
  const hdrY = cabY + cabH * 0.5 + hdrH * 0.5 - 0.012 * S;

  const shelfY = 1.02 * S;
  const shelfW = cabW * 0.56;
  const shelfH = 0.052 * S;
  const shelfD = 0.30 * S;
  const shelfZ = pylonD * 0.5 + shelfD * 0.5 - 0.012 * S;

  const clockW = 0.64 * S;
  const clockH = 0.21 * S;
  const clockD = 0.13 * S;
  const clockY = hdrY + hdrH * 0.5 + 0.095 * S + clockH * 0.5;
  const topStackY = hasClockCrown ? (clockY + clockH * 0.5 + 0.018 * S) : (hdrY + hdrH * 0.5);

  const L = strictLayout({
    S, smooth, cabW, cabH, cabD, cabY, border, recessDepth, screenW, screenH,
    footH, baseW, baseH, baseD, baseTopY,
    pylonX, pylonW, pylonD, pylonBotY, pylonTopY, pylonH,
    hdrW, hdrH, hdrD, hdrY,
    shelfY, shelfW, shelfH, shelfD, shelfZ,
    clockW, clockH, clockD, clockY, topStackY
  });

  const matBody = makeMat('mat_disp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.45,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_disp_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matDark = makeMat('mat_disp_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.16, hdrMetalness: 0.35
  });
  const matRubber = makeMat('mat_disp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_disp_glass', 'glass_clear', {
    color: '#A7D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_disp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBoardDecal = makeCanvasDecal('mat_disp_board_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1220';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#152238';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#FBBF24';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIME', 22, 33, 72);
    ctx2d.fillText('FLIGHT', 102, 33, 92);
    ctx2d.fillText('DESTINATION', 202, 33, 140);
    ctx2d.fillText('GATE', 350, 33, 56);
    ctx2d.fillText('STATUS', 412, 33, 88);

    const rows = [
      ['08:15', 'MH 004', 'LONDON LHR', 'C12', 'BOARDING', '#34D399'],
      ['08:40', 'SQ 106', 'SINGAPORE', 'A04', 'ON TIME', '#38BDF8'],
      ['09:05', 'JL 724', 'TOKYO NRT', 'B08', 'GATE OPEN', '#34D399'],
      ['09:25', 'AK 512', 'KUCHING', 'D02', 'DELAYED', '#F59E0B'],
      ['09:50', 'EK 347', 'DUBAI DXB', 'C05', 'ON TIME', '#38BDF8'],
      ['10:15', 'CX 722', 'HONG KONG', 'B11', 'ON TIME', '#38BDF8'],
      ['10:40', 'QF 036', 'SYDNEY SYD', 'A09', 'FINAL CALL', '#F87171']
    ];

    rows.forEach((row, idx) => {
      const ry = 62 + idx * 62;
      ctx2d.fillStyle = idx % 2 === 0 ? '#101B2E' : '#0D1626';
      ctx2d.fillRect(10, ry, w - 20, 56);
      ctx2d.strokeStyle = '#1E2D45';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(10, ry, w - 20, 56);

      ctx2d.font = 'bold 21px monospace';
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.fillText(row[0], 20, ry + 29, 74);
      ctx2d.fillStyle = '#FBBF24';
      ctx2d.fillText(row[1], 100, ry + 29, 92);
      ctx2d.fillStyle = '#E2E8F0';
      ctx2d.fillText(row[2], 200, ry + 29, 144);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillText(row[3], 352, ry + 29, 52);

      ctx2d.fillStyle = row[5];
      ctx2d.fillRect(410, ry + 12, 86, 32);
      ctx2d.fillStyle = '#09101D';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(row[4], 416, ry + 29, 74);
    });
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#DDEEFF', emissiveIntensity: nightMode ? 1.05 : 0.42,
    dayEmissive: '#DDEEFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#E6F4FF', nightEmissiveIntensity: 1.05
  });

  const matHeaderDecal = makeCanvasDecal('mat_disp_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(14, 14, 72, h - 28);

    ctx2d.fillStyle = '#111827';
    ctx2d.beginPath();
    ctx2d.moveTo(26, h * 0.62);
    ctx2d.lineTo(74, h * 0.36);
    ctx2d.lineTo(70, h * 0.56);
    ctx2d.lineTo(48, h * 0.60);
    ctx2d.lineTo(38, h * 0.74);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPARTURES', 102, h * 0.52, 286);

    ctx2d.fillStyle = pal.accent;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('T1 · INTL', 402, h * 0.52, 96);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.26, metalness: 0.06,
    emissive: '#FFF5DD', emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#FFF5DD', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFF5DD', nightEmissiveIntensity: 0.95
  });

  const matClockDecal = makeCanvasDecal('mat_disp_clock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0C1320';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 52px monospace';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('08:12', 20, h * 0.52, 138);
    ctx2d.fillStyle = '#FBBF24';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('GATE C', 166, h * 0.52, 76);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#D8F3FF', emissiveIntensity: nightMode ? 1.05 : 0.35,
    dayEmissive: '#D8F3FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#D8F3FF', nightEmissiveIntensity: 1.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aviation_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_disp_body) matByName.mat_disp_body.color.set(p.body);
    if (matByName.mat_disp_frame) matByName.mat_disp_frame.color.set(p.frame);
    if (matByName.mat_disp_dark) matByName.mat_disp_dark.color.set(p.dark);
    if (matByName.mat_disp_rubber) matByName.mat_disp_rubber.color.set(p.rubber);
    if (matByName.mat_disp_glow) {
      matByName.mat_disp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_disp_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_disp_glow, gHex, 1.35);
    }
    if (matByName.mat_disp_board_decal) {
      setDayEmissive(matByName.mat_disp_board_decal, '#DDEEFF', 0.42);
      setNightEmissive(matByName.mat_disp_board_decal, '#E6F4FF', 1.05);
    }
    if (matByName.mat_disp_header_decal) {
      setDayEmissive(matByName.mat_disp_header_decal, '#FFF5DD', 0.30);
      setNightEmissive(matByName.mat_disp_header_decal, '#FFF5DD', 0.95);
    }
    if (matByName.mat_disp_clock_decal) {
      setDayEmissive(matByName.mat_disp_clock_decal, '#D8F3FF', 0.35);
      setNightEmissive(matByName.mat_disp_clock_decal, '#D8F3FF', 1.05);
    }
  });

  // 1. Primary Base Plinth & Floor Bumper Pad
  const footPadGeo = makeRoundedBox(L.baseW + 0.04 * S, L.footH, L.baseD + 0.04 * S, 0.012 * S, 2, L.smooth);
  const footPad = markNamedPart(makeMesh('display_floor_pad', footPadGeo, matRubber));
  footPad.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footPad);
  footPadGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 0.93 }));
  const plinth = markNamedPart(makeMesh('display_base_plinth', plinthGeo, matBody));
  plinth.position.set(0, L.footH + L.baseH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const kickTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.96, 0.022 * S, L.baseD * 0.94, 0.008 * S, 2, L.smooth));
  const kickTrim = makeMesh('display_plinth_trim', kickTrimGeo, matFrame);
  kickTrim.position.set(0, L.baseTopY - 0.006 * S, 0);
  animGroup.add(kickTrim);
  kickTrimGeo.dispose();

  // 2. Twin Support Pylons, Base Flanges, Anchor Bolts & Lower Crossbar
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.022 * S, 2, L.smooth));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.09 * S, 0.036 * S, L.pylonD + 0.09 * S, 0.012 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.032 * S, 0.055 * S, L.pylonD + 0.032 * S, 0.012 * S, 2, L.smooth));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.016 * S, 6);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.pylonX;
    const pylon = markNamedPart(makeMesh(`display_pylon_${side}`, pylonGeo, matFrame));
    pylon.position.set(px, L.pylonBotY + L.pylonH * 0.5, 0);
    animGroup.add(pylon);

    const flange = makeMesh(`display_flange_${side}`, flangeGeo, matDark);
    flange.position.set(px, L.baseTopY + 0.012 * S, 0);
    animGroup.add(flange);

    const collar = makeMesh(`display_pylon_collar_${side}`, collarGeo, matDark);
    collar.position.set(px, L.cabY - L.cabH * 0.5 - 0.022 * S, 0);
    animGroup.add(collar);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`display_bolt_${side}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matFrame);
        bolt.position.set(px + bx * (L.pylonW * 0.5 + 0.022 * S), L.baseTopY + 0.032 * S, bz * (L.pylonD * 0.5 + 0.022 * S));
        animGroup.add(bolt);
      }
    }
  }
  pylonGeo.dispose();
  flangeGeo.dispose();
  collarGeo.dispose();
  boltGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonX * 2 - L.pylonW * 0.6, 0.085 * S, 0.085 * S, 0.016 * S, 2, L.smooth));
  const crossbar = markNamedPart(makeMesh('display_lower_crossbar', crossbarGeo, matDark));
  crossbar.position.set(0, 0.68 * S, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  // 3. Main Recessed Display Cabinet, Screen Decal & Protective Front Glass
  const cabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.border, L.recessDepth, 0.022 * S, { upAxis: '+z' }));
  const cabMesh = markNamedPart(makeMesh('display_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.012 * S, 0.004 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('display_screen_panel', screenBackGeo, matDark));
  screenBack.position.set(0, L.cabY, L.cabD * 0.5 - L.recessDepth + 0.006 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('departures_screen_decal', screenBack, matBoardDecal, [L.screenW * 0.985, L.screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.014 * S, L.screenH + 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('display_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.cabY, L.cabD * 0.5 - 0.015 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Corner Armor Bumper Caps & Side LED Accent Strips (<= 10% Emissive)
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.cabD + 0.016 * S, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`display_corner_cap_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, capGeo, matFrame);
      cap.position.set(sx * (L.cabW * 0.5 - 0.032 * S), L.cabY + sy * (L.cabH * 0.5 - 0.032 * S), 0);
      animGroup.add(cap);
    }
  }
  capGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.018 * S, L.cabH * 0.68, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const strip = makeMesh(`display_led_strip_${side}`, ledStripGeo, matGlow, false);
    strip.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.cabY, L.cabD * 0.25);
    animGroup.add(strip);
  }
  ledStripGeo.dispose();

  // 4. Header Marquee Bar & Front Glare Visor Hood
  const hdrGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hdrW, L.hdrH, L.hdrD, 0.020 * S, 2, L.smooth));
  const hdrMesh = markNamedPart(makeMesh('display_header_marquee', hdrGeo, matDark));
  hdrMesh.position.set(0, L.hdrY, 0);
  animGroup.add(hdrMesh);
  hdrGeo.dispose();

  mountSurfaceDecal('departures_header_decal', hdrMesh, matHeaderDecal, [L.hdrW * 0.92, L.hdrH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.04 * S, 0.032 * S, 0.14 * S, 0.010 * S, 2, L.smooth));
  const visor = markNamedPart(makeMesh('display_glare_visor', visorGeo, matFrame));
  visor.position.set(0, L.cabY + L.cabH * 0.5 - 0.016 * S, L.cabD * 0.5 + 0.056 * S);
  visor.rotation.x = 0.08;
  animGroup.add(visor);
  visorGeo.dispose();

  // 5. Back-3/4 Polish: Rear Service Hatch, Ventilation Louvers, Junction Box & Power Conduit
  const hatchW = L.cabW * 0.48;
  const hatchH = L.cabH * 0.66;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.024 * S, 0.010 * S, 2, L.smooth));
  const hatch = markNamedPart(makeMesh('display_rear_hatch', hatchGeo, matDark));
  hatch.position.set(0, L.cabY + 0.02 * S, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(hatch);
  hatchGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const hatchHandle = makeMesh('display_rear_handle', handleGeo, matFrame);
  hatchHandle.position.set(hatchW * 0.34, L.cabY + 0.02 * S, -L.cabD * 0.5 - 0.024 * S);
  animGroup.add(hatchHandle);
  handleGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.16, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    for (let i = 0; i < 5; i++) {
      const ly = L.cabY + 0.24 * S - i * 0.072 * S;
      const louver = makeMesh(`display_rear_louver_${side}_${i + 1}`, louverGeo, matFrame);
      louver.position.set(sx * (L.cabW * 0.36), ly, -L.cabD * 0.5 - 0.008 * S);
      louver.rotation.x = 0.28;
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.065 * S, 0.012 * S, 2, L.smooth));
  const jbox = makeMesh('display_rear_junction_box', jboxGeo, matFrame);
  jbox.position.set(-L.pylonX * 0.45, L.cabY - L.cabH * 0.34, -L.cabD * 0.5 - 0.025 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const rConduit = 0.018 * S;
  const conduitPts = [
    [-L.pylonX * 0.45, L.cabY - L.cabH * 0.36, -L.cabD * 0.5 - 0.032 * S],
    [-L.pylonX * 0.58, L.cabY - L.cabH * 0.56, -L.cabD * 0.5 - 0.038 * S],
    [-L.pylonX * 0.85, L.cabY - L.cabH * 0.66, -L.pylonD * 0.5 - 0.028 * S],
    [-L.pylonX, L.cabY - L.cabH * 0.72, -L.pylonD * 0.25]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, rConduit, 14, 8, { profile: 'round' });
  const conduit = markNamedPart(makeMesh('display_power_conduit', conduitGeo, matRubber));
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 6. Optional Waist-Height Boarding-Pass Scanner Shelf (`hasKioskShelf` structure knob)
  if (hasKioskShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.014 * S, 2, L.smooth));
    const shelfMesh = markNamedPart(makeMesh('display_kiosk_shelf', shelfGeo, matBody));
    shelfMesh.position.set(0, L.shelfY, L.shelfZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const scannerPodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.038 * S, 0.18 * S, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' }));
    const scannerPod = markNamedPart(makeMesh('display_barcode_scanner', scannerPodGeo, matDark));
    scannerPod.position.set(0, L.shelfY + L.shelfH * 0.5 + 0.014 * S, L.shelfZ + 0.01 * S);
    animGroup.add(scannerPod);
    scannerPodGeo.dispose();

    const scanLensGeo = makeRoundedBox(0.16 * S, 0.010 * S, 0.10 * S, 0.003 * S, 1, 2.4);
    const scanLens = makeMesh('display_scanner_glow', scanLensGeo, matGlow, false);
    scanLens.position.set(0, L.shelfY + L.shelfH * 0.5 + 0.018 * S, L.shelfZ + 0.01 * S);
    animGroup.add(scanLens);
    scanLensGeo.dispose();

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * Math.min(L.pylonX, L.shelfW * 0.42);
      makeStrutBetween(
        `display_shelf_bracket_${side}`,
        [sx * L.pylonX, L.shelfY - 0.24 * S, L.pylonD * 0.35],
        [bx, L.shelfY - L.shelfH * 0.25, L.shelfZ + L.shelfD * 0.25],
        [0.024 * S, 0.020 * S],
        matFrame,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 7. Optional Overhead Terminal Clock Crown (`hasClockCrown` structure knob)
  if (hasClockCrown) {
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `display_clock_strut_${side}`,
        [sx * (L.clockW * 0.32), L.hdrY + L.hdrH * 0.42, 0],
        [sx * (L.clockW * 0.32), L.clockY - L.clockH * 0.42, 0],
        [0.024 * S, 0.022 * S],
        matFrame,
        { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const clockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clockW, L.clockH, L.clockD, 0.032 * S, 2, L.smooth));
    const clockMesh = markNamedPart(makeMesh('display_clock_crown', clockGeo, matDark));
    clockMesh.position.set(0, L.clockY, 0);
    animGroup.add(clockMesh);
    clockGeo.dispose();

    mountSurfaceDecal('departures_clock_front', clockMesh, matClockDecal, [L.clockW * 0.84, L.clockH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('departures_clock_back', clockMesh, matClockDecal, [L.clockW * 0.84, L.clockH * 0.68], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const beaconGeo = makeRoundedBox(L.clockW * 0.56, 0.022 * S, 0.028 * S, 0.008 * S, 1, 2.4);
    const beacon = makeMesh('display_crown_status_bar', beaconGeo, matGlow, false);
    beacon.position.set(0, L.clockY + L.clockH * 0.5 + 0.008 * S, 0);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, hasKioskShelf ? (L.shelfY + L.shelfH * 0.5) : (0.68 * S + 0.042 * S), hasKioskShelf ? L.shelfZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([footPad, plinth, crossbar], {
    name: 'col_display_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cabMesh, hdrMesh], {
    name: 'col_display_cabinet',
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