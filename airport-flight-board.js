// Asset: airport_flight_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding airport departures flight information display board (FIDS) with recessed screen,
// illuminated header light-box, optional double-sided terminal clock, and asymmetric gate wing sign.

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
  affordances: ['placeable_floor', 'illuminated_signage', 'wayfinding_display', 'customizable_colorway'],
  sceneTags: ['airport', 'flight_board', 'departures', 'signage', 'terminal', 'fids', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Viewer standing zone directly in front of the departure board',
    top_stack: 'Top crown anchor for beacon, camera dome, or status signifier',
    wall_mount: 'Left cabinet flank mount for auxiliary terminal signage or brochure rack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terminal_slate',
      options: ['terminal_slate', 'retro_solari', 'aurora_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.70,
      max: 2.80,
      step: 0.10
    },
    hasTerminalClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGateWingSign: {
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
      label: 'International Departures',
      values: {
        colorway: 'terminal_slate',
        accentColor: '',
        boardWidth: 2.20,
        hasTerminalClock: true,
        hasGateWingSign: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Gate Board',
      values: {
        colorway: 'aurora_white',
        accentColor: '',
        boardWidth: 1.70,
        hasTerminalClock: false,
        hasGateWingSign: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Concourse FIDS',
      values: {
        colorway: 'terminal_slate',
        accentColor: '#FF9E2C',
        boardWidth: 2.80,
        hasTerminalClock: true,
        hasGateWingSign: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Red-Eye Night Departures',
      values: {
        colorway: 'retro_solari',
        accentColor: '#FFB830',
        boardWidth: 2.30,
        hasTerminalClock: true,
        hasGateWingSign: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Retro Split-Flap Monolith',
      values: {
        colorway: 'retro_solari',
        accentColor: '#00E5FF',
        boardWidth: 2.50,
        hasTerminalClock: true,
        hasGateWingSign: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'airport_check_in_kiosk',
    'airport_luggage_trolley',
    'gate_boarding_counter',
    'terminal_wayfinding_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terminal_slate', 'retro_solari', 'aurora_white'], 'terminal_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.70, 2.80, 2.20);
  const hasTerminalClock = options.hasTerminalClock !== undefined ? Boolean(options.hasTerminalClock) : true;
  const hasGateWingSign = options.hasGateWingSign !== undefined ? Boolean(options.hasGateWingSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTerminalClock, hasGateWingSign, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    terminal_slate: {
      cabinet: '#343C48',
      trim: '#2F6FD6',
      metal: '#B8C4D0',
      darkMetal: '#262C36',
      plinth: '#4C5460',
      accent: '#FF9E2C',
      headerBg: '#1C3F7A',
      screenBg: '#0E1520'
    },
    retro_solari: {
      cabinet: '#2C2F36',
      trim: '#8A6738',
      metal: '#C9A45C',
      darkMetal: '#1F2228',
      plinth: '#3E424A',
      accent: '#FFB830',
      headerBg: '#23201B',
      screenBg: '#121316'
    },
    aurora_white: {
      cabinet: '#E4EAF0',
      trim: '#2D88C8',
      metal: '#BAC6D2',
      darkMetal: '#3E4854',
      plinth: '#7C8692',
      accent: '#00E5FF',
      headerBg: '#1B5E8C',
      screenBg: '#0C1824'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terminal_slate;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const plinthW = 0.42 * S;
  const plinthD = 0.56 * S;
  const pillarH = 0.88 * S;
  const pillarW = 0.15 * S;
  const pillarD = 0.22 * S;
  const boardW = boardWidth * S;
  const boardH = 1.24 * S;
  const boardD = 0.24 * S;
  const bezelBorder = 0.085 * S;
  const recessDepth = 0.055 * S;
  const pillarSpanX = Math.max(boardW * 0.34, 0.52 * S);
  const boardBotY = plinthH + pillarH - 0.04 * S;
  const boardMidY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const headerW = boardW * 0.90;
  const headerH = 0.27 * S;
  const headerD = boardD * 0.84;
  const headerGapY = 0.032 * S;
  const headerMidY = boardTopY + headerGapY + headerH * 0.5;
  const headerTopY = boardTopY + headerGapY + headerH;
  const rClock = 0.22 * S;
  const clockThick = 0.11 * S;
  const clockCenterY = headerTopY + 0.11 * S + rClock;
  const wingW = 0.56 * S;
  const wingH = 0.32 * S;
  const wingD = 0.078 * S;
  const wingGapX = 0.085 * S;
  const wingCenterX = boardW * 0.5 + wingGapX + wingW * 0.5;
  const wingCenterY = boardBotY + boardH * 0.72;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, pillarH, pillarW, pillarD, pillarSpanX,
    boardW, boardH, boardD, bezelBorder, recessDepth,
    boardBotY, boardMidY, boardTopY,
    headerW, headerH, headerD, headerGapY, headerMidY, headerTopY,
    rClock, clockThick, clockCenterY,
    wingW, wingH, wingD, wingGapX, wingCenterX, wingCenterY,
    smooth, hasTerminalClock, hasGateWingSign
  });

  const matCabinet = makeMat('mat_board_cabinet', 'primary_surface', {
    color: pal.cabinet,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.38,
    metalness: 0.14
  });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_board_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matPlinth = makeMat('mat_board_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_board_emissive', 'emissive_core', {
    color: accentHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matScheduleDecal = makeCanvasDecal('mat_flight_schedule_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(10, 10, w - 20, 32);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIME', 20, 26, 56);
    ctx2d.fillText('FLIGHT', 82, 26, 70);
    ctx2d.fillText('DESTINATION', 162, 26, 150);
    ctx2d.fillText('GATE', 330, 26, 54);
    ctx2d.fillText('STATUS', 392, 26, 104);

    const rows = [
      ['08:15', 'MH002', 'LONDON LHR', 'A12', 'BOARDING', '#3FB950'],
      ['08:40', 'SQ108', 'TOKYO HND', 'B04', 'ON TIME', '#00E5FF'],
      ['09:05', 'AK512', 'SEOUL ICN', 'A07', 'GATE OPEN', '#FFB830'],
      ['09:30', 'JL724', 'SYDNEY SYD', 'C02', 'DELAYED', '#FF5A5F'],
      ['10:10', 'QR845', 'DOHA DOH', 'B11', 'ON TIME', '#00E5FF'],
      ['10:45', 'EK343', 'DUBAI DXB', 'A15', 'CHECK-IN', '#A3B8CC']
    ];

    rows.forEach((row, idx) => {
      const y = 48 + idx * 32;
      ctx2d.fillStyle = idx % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.015)';
      ctx2d.fillRect(14, y, w - 28, 28);

      ctx2d.fillStyle = '#FFB830';
      ctx2d.font = 'bold 14px monospace';
      ctx2d.fillText(row[0], 20, y + 14, 54);

      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.fillText(row[1], 82, y + 14, 70);

      ctx2d.font = 'bold 13px sans-serif';
      ctx2d.fillText(row[2], 162, y + 14, 158);

      ctx2d.fillStyle = '#FFE08A';
      ctx2d.font = 'bold 14px monospace';
      ctx2d.fillText(row[3], 332, y + 14, 48);

      ctx2d.fillStyle = row[5];
      ctx2d.fillRect(390, y + 5, 102, 18);
      ctx2d.fillStyle = '#0D131A';
      ctx2d.font = 'bold 11px sans-serif';
      ctx2d.fillText(row[4], 396, y + 14, 90);
    });
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.24,
    metalness: 0.05,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.85 : 0.28,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.85
  });

  const matHeaderDecal = makeCanvasDecal('mat_flight_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(0, h - 10, w, 10);

    // Stylized takeoff airplane pictogram on left
    ctx2d.save();
    ctx2d.translate(58, h * 0.48);
    ctx2d.rotate(-0.26);
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(-26, 4);
    ctx2d.lineTo(24, -4);
    ctx2d.lineTo(30, 0);
    ctx2d.lineTo(22, 6);
    ctx2d.lineTo(-24, 10);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(-4, 0);
    ctx2d.lineTo(-14, -22);
    ctx2d.lineTo(-2, -22);
    ctx2d.lineTo(10, -2);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.restore();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPARTURES', 112, h * 0.46, 300);

    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TERM 1', 420, h * 0.46, 80);
  }, {
    width: 512,
    height: 128,
    transparent: false,
    roughness: 0.28,
    metalness: 0.06,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.72 : 0.20,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.72
  });

  const matClockDecal = makeCanvasDecal('mat_terminal_clock_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F6F4EE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 4, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const rIn = r * (isMajor ? 0.70 : 0.78);
      const rOut = r * 0.89;
      ctx2d.strokeStyle = '#1E242C';
      ctx2d.lineWidth = isMajor ? 7 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.sin(ang) * rIn, cy - Math.cos(ang) * rIn);
      ctx2d.lineTo(cx + Math.sin(ang) * rOut, cy - Math.cos(ang) * rOut);
      ctx2d.stroke();
    }

    // Hour hand (~10:10 iconic watch pose)
    ctx2d.strokeStyle = '#1A2028';
    ctx2d.lineWidth = 9;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - r * 0.42, cy - r * 0.24);
    ctx2d.stroke();

    // Minute hand
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
    ctx2d.stroke();

    // Accent second hand + hub
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.14);
    ctx2d.lineTo(cx, cy - r * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D93B3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.05,
    emissive: '#FFF4DC',
    emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: '#FFF4DC',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF4DC',
    nightEmissiveIntensity: 0.65
  });

  const matWingDecal = makeCanvasDecal('mat_gate_wing_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A3A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(0, 0, 14, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GATES', 28, h * 0.34, 150);
    ctx2d.fillStyle = '#FFE08A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('A1-A18', 28, h * 0.70, 150);

    // Right arrow
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(196, h * 0.28);
    ctx2d.lineTo(238, h * 0.50);
    ctx2d.lineTo(196, h * 0.72);
    ctx2d.lineTo(196, h * 0.58);
    ctx2d.lineTo(176, h * 0.58);
    ctx2d.lineTo(176, h * 0.42);
    ctx2d.lineTo(196, h * 0.42);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.30,
    metalness: 0.06,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.55 : 0.14,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.55
  });

  const matRearPlaqueDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFB830';
    ctx2d.fillRect(14, 14, w - 28, 22);
    ctx2d.fillStyle = '#151920';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIDS UNIT · 240V AC', 22, 25, w - 44);
    ctx2d.fillStyle = '#CBD6E2';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('TERMINAL OPS · BAY 04', 20, 56, w - 40);
    ctx2d.fillText('SERVICE ACCESS PANEL', 20, 78, w - 40);
  }, {
    width: 256,
    height: 104,
    transparent: false,
    roughness: 0.40,
    metalness: 0.18
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terminal_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_board_cabinet) matByName.mat_board_cabinet.color.set(p.cabinet);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_dark_metal) matByName.mat_board_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_board_plinth) matByName.mat_board_plinth.color.set(p.plinth);
    if (matByName.mat_board_emissive) {
      matByName.mat_board_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_board_emissive, aHex, 0.28);
      setNightEmissive(matByName.mat_board_emissive, aHex, 1.40);
    }
    if (matByName.mat_flight_schedule_decal) {
      setDayEmissive(matByName.mat_flight_schedule_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_flight_schedule_decal, '#FFFFFF', 0.85);
    }
    if (matByName.mat_flight_header_decal) {
      setDayEmissive(matByName.mat_flight_header_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_flight_header_decal, '#FFFFFF', 0.72);
    }
    if (matByName.mat_terminal_clock_decal) {
      setDayEmissive(matByName.mat_terminal_clock_decal, '#FFF4DC', 0.08);
      setNightEmissive(matByName.mat_terminal_clock_decal, '#FFF4DC', 0.65);
    }
    if (matByName.mat_gate_wing_decal) {
      setDayEmissive(matByName.mat_gate_wing_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_gate_wing_decal, '#FFFFFF', 0.55);
    }
  });

  // 1. Twin Floor Plinths, Anchor Bolts, Pillars & Crossbar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.86
  }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.056 * S, 0.052 * S, L.pillarD + 0.056 * S, 0.014 * S, 2, L.smooth));
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH + 0.06 * S, L.pillarD, 0.022 * S, 2, L.smooth));
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.022 * S, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const px = sx * L.pillarSpanX;

    const plinth = markNamedPart(makeMesh(`board_plinth_${sideTag}`, plinthGeo, matPlinth));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseCollar = makeMesh(`pillar_collar_bot_${sideTag}`, collarGeo, matDarkMetal);
    baseCollar.position.set(px, L.plinthH + 0.018 * S, 0);
    animGroup.add(baseCollar);

    const pillar = markNamedPart(makeMesh(`board_pillar_${sideTag}`, pillarGeo, matMetal));
    pillar.position.set(px, L.plinthH + (L.pillarH + 0.02 * S) * 0.5, 0);
    animGroup.add(pillar);

    const topCollar = makeMesh(`pillar_collar_top_${sideTag}`, collarGeo, matDarkMetal);
    topCollar.position.set(px, L.boardBotY - 0.012 * S, 0);
    animGroup.add(topCollar);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`plinth_bolt_${sideTag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.plinthW * 0.34), L.plinthH + 0.004 * S, bz * (L.plinthD * 0.35));
        animGroup.add(bolt);
      }
    }
  }
  plinthGeo.dispose();
  collarGeo.dispose();
  pillarGeo.dispose();
  boltGeo.dispose();

  // Lower horizontal tie-beam + power junction box + curved conduit pipes
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarSpanX * 2 - L.pillarW * 0.4, 0.078 * S, 0.095 * S, 0.016 * S, 2, L.smooth));
  const crossbar = markNamedPart(makeMesh('pillar_crossbar', crossbarGeo, matDarkMetal));
  crossbar.position.set(0, L.plinthH + L.pillarH * 0.46, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.135 * S, 0.018 * S, 2, L.smooth));
  const junctionBox = markNamedPart(makeMesh('power_junction_box', junctionGeo, matCabinet));
  junctionBox.position.set(0, L.plinthH + L.pillarH * 0.46, 0);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  for (const sx of [-1, 1]) {
    const conduitPts = [
      [sx * 0.08 * S, L.plinthH + L.pillarH * 0.46, -0.02 * S],
      [sx * (L.pillarSpanX * 0.55), L.plinthH + L.pillarH * 0.38, -0.05 * S],
      [sx * (L.pillarSpanX - 0.05 * S), L.plinthH + 0.12 * S, -0.06 * S],
      [sx * (L.pillarSpanX - 0.04 * S), L.plinthH - 0.02 * S, -0.06 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.016 * S, 10, 8);
    const conduit = makeMesh(`power_conduit_${sx < 0 ? 'l' : 'r'}`, conduitGeo, matDarkMetal);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  // 2. Main Recessed Flight Display Cabinet
  const cabinetGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, L.bezelBorder, L.recessDepth, 0.022 * S, { face: '+z' }
  ));
  const cabinetMesh = markNamedPart(makeMesh('flight_board_cabinet', cabinetGeo, matCabinet));
  cabinetMesh.position.set(0, L.boardMidY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // Inner screen backing + 512x256 FIDS Schedule Decal + protective front glass
  const screenW = L.boardW - L.bezelBorder * 2 - 0.012 * S;
  const screenH = L.boardH - L.bezelBorder * 2 - 0.012 * S;
  const screenBackZ = L.boardD * 0.5 - L.recessDepth + 0.010 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.018 * S, 0.004 * S, 1, 2.2);
  const screenBackMesh = markNamedPart(makeMesh('flight_screen_backing', screenBackGeo, matDarkMetal));
  screenBackMesh.position.set(0, L.boardMidY, screenBackZ);
  animGroup.add(screenBackMesh);
  screenBackGeo.dispose();

  mountSurfaceDecal('flight_schedule_display', screenBackMesh, matScheduleDecal, [screenW * 0.97, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW * 0.99, screenH * 0.99, 0.008 * S, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('flight_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardMidY, L.boardD * 0.5 - 0.016 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Bottom cabinet accent LED strip + left/right brushed edge trim bars
  const ledStripGeo = makeRoundedBox(L.boardW * 0.86, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('board_accent_strip', ledStripGeo, matEmissive, false));
  ledStrip.position.set(0, L.boardBotY + 0.032 * S, L.boardD * 0.5 + 0.006 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.boardH * 0.90, L.boardD * 0.74, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`board_side_trim_${sx < 0 ? 'l' : 'r'}`, sideTrimGeo, matMetal);
    sideTrim.position.set(sx * (L.boardW * 0.5 + 0.006 * S), L.boardMidY, 0);
    animGroup.add(sideTrim);
  }
  sideTrimGeo.dispose();

  // Rear Service Panel, Louver Vents & Spec Plaque (Back-3/4 Detail)
  const rearDoorW = L.boardW * 0.54;
  const rearDoorH = L.boardH * 0.68;
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.024 * S, 0.010 * S, 2, L.smooth));
  const rearDoor = markNamedPart(makeMesh('rear_service_panel', rearDoorGeo, matDarkMetal));
  rearDoor.position.set(0, L.boardMidY - 0.04 * S, -L.boardD * 0.5 - 0.008 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  mountSurfaceDecal('rear_spec_plaque', rearDoor, matRearPlaqueDecal, [0.46 * S, 0.19 * S], {
    face: '-z',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const louverGeo = makeRoundedBox(L.boardW * 0.14, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`rear_latch_${sx < 0 ? 'l' : 'r'}`, latchGeo, matMetal);
    latch.position.set(sx * (rearDoorW * 0.42), L.boardMidY - 0.04 * S, -L.boardD * 0.5 - 0.022 * S);
    animGroup.add(latch);

    for (let vi = 0; vi < 4; vi++) {
      const louver = makeMesh(`rear_louver_${sx < 0 ? 'l' : 'r'}_${vi + 1}`, louverGeo, matDarkMetal);
      louver.position.set(sx * (L.boardW * 0.38), L.boardMidY + (0.24 - vi * 0.085) * S, -L.boardD * 0.5 - 0.008 * S);
      louver.rotation.x = 0.28;
      animGroup.add(louver);
    }
  }
  latchGeo.dispose();
  louverGeo.dispose();

  // Top Crown Vent Rail & Corner Status Domes (Top-Down Detail)
  const topRiserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW * 0.92, L.headerGapY + 0.026 * S, L.headerD * 0.68, 0.008 * S, 1, 2.4));
  const topRiser = makeMesh('header_neck_riser', topRiserGeo, matDarkMetal);
  topRiser.position.set(0, L.boardTopY + L.headerGapY * 0.5, 0);
  animGroup.add(topRiser);
  topRiserGeo.dispose();

  const statusDomeGeo = new THREE.SphereGeometry(0.026 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  for (const sx of [-1, 1]) {
    const dome = makeMesh(`top_status_dome_${sx < 0 ? 'l' : 'r'}`, statusDomeGeo, matEmissive, false);
    dome.position.set(sx * (L.boardW * 0.46), L.boardTopY - 0.004 * S, 0);
    animGroup.add(dome);
  }
  statusDomeGeo.dispose();

  // 3. Illuminated Header Banner Light-Box ("DEPARTURES")
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.022 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('departures_header_box', headerGeo, matTrim));
  headerMesh.position.set(0, L.headerMidY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('departures_header_front', headerMesh, matHeaderDecal, [L.headerW * 0.92, L.headerH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('departures_header_rear', headerMesh, matHeaderDecal, [L.headerW * 0.92, L.headerH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Top-Mounted Double-Sided Terminal Clock
  if (L.hasTerminalClock) {
    const halfT = L.clockThick * 0.5;
    const clockProfile = [
      [0, -halfT],
      [L.rClock * 0.92, -halfT],
      [L.rClock, -halfT * 0.65],
      [L.rClock * 1.03, 0],
      [L.rClock, halfT * 0.65],
      [L.rClock * 0.92, halfT],
      [0, halfT]
    ];
    const clockGeo = bakeConvexEdgeHighlight(makeLatheProfile(clockProfile, 24));
    const clockDrum = markNamedPart(makeMesh('terminal_clock_drum', clockGeo, matMetal));
    clockDrum.rotation.x = Math.PI * 0.5;
    clockDrum.position.set(0, L.clockCenterY, 0);
    animGroup.add(clockDrum);
    clockGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rClock * 0.93, 0.015 * S, 8, 24);
    for (const sz of [-1, 1]) {
      const bezel = makeMesh(`clock_bezel_${sz > 0 ? 'f' : 'r'}`, bezelRingGeo, matDarkMetal);
      bezel.position.set(0, L.clockCenterY, sz * (halfT - 0.002 * S));
      animGroup.add(bezel);
    }
    bezelRingGeo.dispose();

    const faceDia = L.rClock * 1.72;
    mountSurfaceDecal('terminal_clock_face_front', clockDrum, matClockDecal, [faceDia, faceDia], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('terminal_clock_face_rear', clockDrum, matClockDecal, [faceDia, faceDia], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const sx of [-1, 1]) {
      const stanchion = makeStrutBetween(
        `clock_stanchion_${sx < 0 ? 'l' : 'r'}`,
        [sx * 0.095 * S, L.headerTopY - 0.015 * S, 0],
        [sx * 0.095 * S, L.clockCenterY - L.rClock * 0.85, 0],
        0.018 * S,
        matDarkMetal,
        { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
      markNamedPart(stanchion);
    }
  }

  // 5. Optional Asymmetric Cantilevered Side Gate Wing Sign (+X)
  if (L.hasGateWingSign) {
    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.016 * S, 2, L.smooth));
    const wingMesh = markNamedPart(makeMesh('gate_wing_sign', wingGeo, matCabinet));
    wingMesh.position.set(L.wingCenterX, L.wingCenterY, 0);
    animGroup.add(wingMesh);
    wingGeo.dispose();

    const wingEdgeGeo = makeRoundedBox(0.018 * S, L.wingH * 0.78, L.wingD * 0.56, 0.005 * S, 1, 2.2);
    const wingEdge = makeMesh('gate_wing_glow_bar', wingEdgeGeo, matEmissive, false);
    wingEdge.position.set(L.wingCenterX + L.wingW * 0.5 + 0.004 * S, L.wingCenterY, 0);
    animGroup.add(wingEdge);
    wingEdgeGeo.dispose();

    mountSurfaceDecal('gate_wing_front', wingMesh, matWingDecal, [L.wingW * 0.90, L.wingH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('gate_wing_rear', wingMesh, matWingDecal, [L.wingW * 0.90, L.wingH * 0.82], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const sy of [-1, 1]) {
      const bracketY = L.wingCenterY + sy * (L.wingH * 0.28);
      makeStrutBetween(
        `gate_wing_bracket_${sy > 0 ? 'top' : 'bot'}`,
        [L.boardW * 0.5 - 0.015 * S, bracketY, 0],
        [L.wingCenterX - L.wingW * 0.5 + 0.015 * S, bracketY, 0],
        0.017 * S,
        matMetal,
        { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
    }
  }

  // 6. Sockets & Analytical Colliders
  const topSocketY = L.hasTerminalClock ? L.clockCenterY + L.rClock + 0.01 * S : L.headerTopY + 0.01 * S;
  addSocket('front_entry', animGroup, [0, 0, L.boardD * 0.5 + 0.35 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-L.boardW * 0.5 - 0.012 * S, L.boardMidY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([cabinetMesh, headerMesh], {
    name: 'col_flight_board_upper',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([crossbar, junctionBox], {
    name: 'col_flight_board_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.06 * S,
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