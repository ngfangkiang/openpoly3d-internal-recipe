// Asset: airport_flight_info_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding Airport Terminal FIDS Departure Board with modular recessed display bays,
// illuminated header canopy, terminal clock pod, and detailed rear service architecture.

export const meta = {
  id: 'airport_flight_info_board',
  name: 'Airport Flight Info Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'wayfinding_display', 'customizable_colorway'],
  sceneTags: ['airport', 'flight', 'departures', 'signage', 'billboard', 'terminal', 'display', 'kiosk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the board or clock canopy for terminal cameras, beacons, or signage toppers',
    slot_1: 'Left plinth side zone for brochure racks, stanchions, or passenger luggage props',
    slot_2: 'Right plinth side zone for passenger luggage or terminal kiosk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'international_blue',
      options: ['international_blue', 'vintage_splitflap', 'nordic_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 1.90,
      max: 3.20,
      step: 0.10
    },
    screenColumns: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasClockCanopy: {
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
      label: 'International Concourse FIDS',
      values: {
        colorway: 'international_blue',
        accentColor: '',
        boardWidth: 2.50,
        screenColumns: 2,
        hasClockCanopy: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Gate Monitor',
      values: {
        colorway: 'nordic_silver',
        accentColor: '',
        boardWidth: 1.90,
        screenColumns: 1,
        hasClockCanopy: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand 3-Bay Terminal Board',
      values: {
        colorway: 'international_blue',
        accentColor: '#FF9E2C',
        boardWidth: 3.20,
        screenColumns: 3,
        hasClockCanopy: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Red-Eye Split-Flap Night Mode',
      values: {
        colorway: 'vintage_splitflap',
        accentColor: '#00E5FF',
        boardWidth: 2.60,
        screenColumns: 2,
        hasClockCanopy: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Open-Top Split-Flap',
      values: {
        colorway: 'vintage_splitflap',
        accentColor: '#FF9E2C',
        boardWidth: 2.80,
        screenColumns: 3,
        hasClockCanopy: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'airport_checkin_kiosk',
    'airport_luggage_trolley',
    'airport_queue_stanchion',
    'airport_departure_gate_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['international_blue', 'vintage_splitflap', 'nordic_silver'], 'international_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.90, 3.20, 2.50);
  const screenColumns = clampInt(options.screenColumns, 1, 3, 2);
  const hasClockCanopy = options.hasClockCanopy !== undefined ? Boolean(options.hasClockCanopy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, screenColumns, hasClockCanopy, nightMode, scale: scaleVal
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
    international_blue: {
      body: '#2C425E',
      trim: '#1F2937',
      header: '#F5B82E',
      plinth: '#5A626E',
      metal: '#B8C4D0',
      glow: '#00E5FF',
      screenBg: '#0E1A2B',
      screenText: '#F4F8FC',
      screenHi: '#FFD147'
    },
    vintage_splitflap: {
      body: '#3B3F46',
      trim: '#23262B',
      header: '#D97B29',
      plinth: '#605B56',
      metal: '#D4A24C',
      glow: '#FF9E2C',
      screenBg: '#17181B',
      screenText: '#FFF3D6',
      screenHi: '#FF9E2C'
    },
    nordic_silver: {
      body: '#C8D0D8',
      trim: '#363E48',
      header: '#2F6FD6',
      plinth: '#6A717A',
      metal: '#9BA6B2',
      glow: '#38BDF8',
      screenBg: '#101824',
      screenText: '#EAF2FA',
      screenHi: '#38BDF8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.international_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = boardWidth * S;
  const cabH = 1.56 * S;
  const cabD = 0.28 * S;
  const plinthH = 0.14 * S;
  const plinthCapH = 0.055 * S;
  const plinthW = cabW * 0.88;
  const plinthD = 0.62 * S;
  const legH = 0.72 * S;
  const legW = 0.16 * S;
  const legD = 0.20 * S;
  const legSpanX = cabW * 0.34;
  const boardBotY = plinthH + plinthCapH + legH;
  const boardCenterY = boardBotY + cabH * 0.5;
  const boardTopY = boardBotY + cabH;
  const headerH = 0.24 * S;
  const headerY = boardTopY - headerH * 0.5 - 0.045 * S;
  const screenAreaH = cabH - headerH - 0.16 * S;
  const screenCenterY = boardBotY + 0.08 * S + screenAreaH * 0.5;
  const canopyY = boardTopY + 0.095 * S;
  const canopyH = 0.075 * S;
  const canopyD = cabD + 0.30 * S;
  const rClock = 0.19 * S;
  const rBolt = 0.015 * S;
  const rConduit = 0.026 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, cabW, cabH, cabD, plinthH, plinthCapH, plinthW, plinthD,
    legH, legW, legD, legSpanX, boardBotY, boardCenterY, boardTopY,
    headerH, headerY, screenAreaH, screenCenterY, canopyY, canopyH, canopyD,
    rClock, rBolt, rConduit, smooth, screenColumns, hasClockCanopy
  });

  const matPlinth = makeMat('mat_fids_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matBody = makeMat('mat_fids_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.24,
    hdrMetalness: 0.48,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_fids_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.12
  });
  const matHeader = makeMat('mat_fids_header', 'secondary_trim', {
    color: pal.header,
    roughness: 0.38,
    metalness: 0.08
  });
  const matMetal = makeMat('mat_fids_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_fids_glass', 'glass_clear', {
    color: '#B8E4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_fids_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const makeScreenDecalMat = (colIdx) => {
    const flightsA = [
      ['14:15', 'MH 002', 'LONDON LHR', 'C12', 'BOARDING', '#22C55E'],
      ['14:30', 'SQ 113', 'SINGAPORE', 'A04', 'ON TIME', '#38BDF8'],
      ['14:45', 'JL 724', 'TOKYO NRT', 'C08', 'FINAL CALL', '#F59E0B'],
      ['15:05', 'EK 347', 'DUBAI DXB', 'C22', 'ON TIME', '#38BDF8'],
      ['15:20', 'AK 512', 'PENANG PEN', 'B09', 'DELAYED', '#EF4444'],
      ['15:40', 'CX 722', 'HONG KONG', 'C15', 'ON TIME', '#38BDF8'],
      ['16:00', 'QF 036', 'SYDNEY SYD', 'C01', 'CHECK-IN', '#94A3B8']
    ];
    const flightsB = [
      ['16:15', 'QR 845', 'DOHA DOH', 'C18', 'ON TIME', '#38BDF8'],
      ['16:30', 'TG 418', 'BANGKOK', 'A11', 'BOARDING', '#22C55E'],
      ['16:50', 'KE 672', 'SEOUL ICN', 'C06', 'ON TIME', '#38BDF8'],
      ['17:10', 'GA 821', 'JAKARTA', 'B04', 'DELAYED', '#F59E0B'],
      ['17:25', 'BA 034', 'LONDON LHR', 'C14', 'ON TIME', '#38BDF8'],
      ['17:45', 'NH 816', 'TOKYO HND', 'C03', 'CHECK-IN', '#94A3B8'],
      ['18:05', 'TK 061', 'ISTANBUL', 'C20', 'ON TIME', '#38BDF8']
    ];
    const flightsC = [
      ['14:10', 'MH 122', 'SYDNEY', 'G02', 'LANDED', '#22C55E'],
      ['14:25', 'SQ 108', 'SINGAPORE', 'G07', 'BAGGAGE', '#38BDF8'],
      ['14:55', 'EK 346', 'DUBAI', 'G14', 'ARRIVED', '#22C55E'],
      ['15:15', 'JL 723', 'TOKYO', 'G11', 'ON TIME', '#38BDF8'],
      ['15:35', 'CX 723', 'HONG KONG', 'G05', 'DELAYED', '#EF4444'],
      ['15:50', 'OD 180', 'BALI DPS', 'G09', 'ON TIME', '#38BDF8'],
      ['16:10', 'TR 456', 'SINGAPORE', 'G03', 'ON TIME', '#38BDF8']
    ];
    const rows = colIdx === 0 ? flightsA : colIdx === 1 ? flightsB : flightsC;
    const panelTitle = colIdx === 2 ? 'ARRIVALS  ·  TERMINAL 1' : colIdx === 1 ? 'DEPARTURES  ·  INTL' : 'DEPARTURES  ·  MAIN';

    return makeCanvasDecal(`mat_fids_screen_${colIdx + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.screenBg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = '#1B2A3E';
      ctx2d.fillRect(0, 0, w, 58);
      ctx2d.fillStyle = pal.screenHi;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(panelTitle, 18, 30, w - 36);

      ctx2d.fillStyle = '#8FA5BF';
      ctx2d.font = 'bold 15px monospace';
      ctx2d.fillText('TIME', 16, 78, 64);
      ctx2d.fillText('FLIGHT', 86, 78, 78);
      ctx2d.fillText('DESTINATION', 174, 78, 138);
      ctx2d.fillText('GATE', 322, 78, 52);
      ctx2d.fillText('STATUS', 384, 78, 114);

      ctx2d.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(14, 94);
      ctx2d.lineTo(w - 14, 94);
      ctx2d.stroke();

      const rowH = 56;
      for (let r = 0; r < rows.length; r++) {
        const yTop = 104 + r * rowH;
        const yMid = yTop + rowH * 0.5;
        ctx2d.fillStyle = r % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.18)';
        ctx2d.fillRect(10, yTop + 3, w - 20, rowH - 6);

        const [tm, flt, dest, gate, stat, pillCol] = rows[r];
        ctx2d.font = 'bold 19px monospace';
        ctx2d.fillStyle = pal.screenHi;
        ctx2d.fillText(tm, 16, yMid, 62);

        ctx2d.fillStyle = pal.screenText;
        ctx2d.fillText(flt, 86, yMid, 78);
        ctx2d.fillText(dest, 174, yMid, 138);

        ctx2d.fillStyle = '#FFD147';
        ctx2d.fillText(gate, 322, yMid, 52);

        ctx2d.fillStyle = pillCol;
        ctx2d.fillRect(382, yTop + 12, 114, 30);
        ctx2d.fillStyle = '#0B111A';
        ctx2d.font = 'bold 15px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(stat, 439, yMid + 1, 104);
        ctx2d.textAlign = 'left';
      }
    }, {
      width: 512,
      height: 512,
      transparent: false,
      roughness: 0.24,
      metalness: 0.05,
      emissive: '#DDEEFF',
      emissiveIntensity: nightMode ? 0.85 : 0.24,
      dayEmissive: '#DDEEFF',
      dayEmissiveIntensity: 0.24,
      nightEmissive: '#FFFFFF',
      nightEmissiveIntensity: 0.85
    });
  };

  const matHeaderDecal = makeCanvasDecal('mat_fids_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.header;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#111827';
    ctx2d.fillRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = pal.header;
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.58);
    ctx2d.lineTo(86, h * 0.36);
    ctx2d.lineTo(96, h * 0.44);
    ctx2d.lineTo(66, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLIGHT DEPARTURES', w * 0.54, h * 0.52, w - 140);
  }, {
    width: 512,
    height: 128,
    transparent: false,
    roughness: 0.30,
    metalness: 0.05,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.55
  });

  const matClockDecal = makeCanvasDecal('mat_fids_clock_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const r0 = i % 3 === 0 ? r * 0.72 : r * 0.80;
      ctx2d.strokeStyle = '#1E293B';
      ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.90), cy + Math.sin(ang) * (r * 0.90));
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#0F172A';
    ctx2d.lineWidth = 9;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.42, cy - r * 0.26);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - r * 0.14, cy - r * 0.64);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#EF4444';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy + r * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#0F172A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#475569';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOCAL', cx, cy + r * 0.46, r * 0.9);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.26,
    metalness: 0.05,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.55
  });

  const matBackDecal = makeCanvasDecal('mat_fids_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(20, 22, w - 40, 42);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERMINAL 1  ·  FIDS-04', w * 0.5, 43, w - 52);

    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('GATES A1-A18   <-- LEFT', 26, 104, w - 52);
    ctx2d.fillText('GATES C1-C24   --> RIGHT', 26, 140, w - 52);
    ctx2d.fillText('BAGGAGE CLAIM  LEVEL 1', 26, 176, w - 52);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillText('SERVICE ACCESS: AUTHORIZED', 26, 218, w - 52);
  }, {
    width: 256,
    height: 256,
    transparent: false,
    roughness: 0.42,
    metalness: 0.08
  });

  const screenDecalMats = [];
  for (let i = 0; i < L.screenColumns; i++) {
    screenDecalMats.push(makeScreenDecalMat(i));
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.international_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fids_plinth) matByName.mat_fids_plinth.color.set(p.plinth);
    if (matByName.mat_fids_body) matByName.mat_fids_body.color.set(p.body);
    if (matByName.mat_fids_trim) matByName.mat_fids_trim.color.set(p.trim);
    if (matByName.mat_fids_header) matByName.mat_fids_header.color.set(p.header);
    if (matByName.mat_fids_metal) matByName.mat_fids_metal.color.set(p.metal);
    if (matByName.mat_fids_glow) {
      matByName.mat_fids_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fids_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_fids_glow, gHex, 1.45);
    }
    for (let i = 1; i <= 3; i++) {
      const sMat = matByName[`mat_fids_screen_${i}`];
      if (sMat) {
        setDayEmissive(sMat, '#DDEEFF', 0.24);
        setNightEmissive(sMat, '#FFFFFF', 0.85);
      }
    }
    if (matByName.mat_fids_header_decal) {
      setDayEmissive(matByName.mat_fids_header_decal, '#FFFFFF', 0.10);
      setNightEmissive(matByName.mat_fids_header_decal, '#FFFFFF', 0.55);
    }
    if (matByName.mat_fids_clock_decal) {
      setDayEmissive(matByName.mat_fids_clock_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_fids_clock_decal, '#FFFFFF', 0.55);
    }
  });

  // --- Primary Base Plinth & Stanchion Architecture ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('fids_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.09 * S, L.plinthCapH, L.plinthD - 0.10 * S, 0.014 * S, 2, L.smooth));
  const plinthCap = markNamedPart(makeMesh('fids_plinth_cap', plinthCapGeo, matTrim));
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.05 * S, L.legD, 0.022 * S, 2, L.smooth));
  const footFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.07 * S, 0.036 * S, L.legD + 0.07 * S, 0.010 * S, 1, 2.5));
  const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.05 * S, 0.042 * S, L.legD + 0.04 * S, 0.010 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 8);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'r' : 'l';
    const xPos = sx * L.legSpanX;
    const leg = markNamedPart(makeMesh(`fids_stanchion_${tag}`, legGeo, matBody));
    leg.position.set(xPos, L.plinthH + L.plinthCapH + L.legH * 0.5 - 0.01 * S, 0);
    animGroup.add(leg);

    const flange = makeMesh(`fids_foot_flange_${tag}`, footFlangeGeo, matMetal);
    flange.position.set(xPos, L.plinthH + L.plinthCapH + 0.012 * S, 0);
    animGroup.add(flange);

    const collar = makeMesh(`fids_top_collar_${tag}`, topCollarGeo, matMetal);
    collar.position.set(xPos, L.boardBotY - 0.018 * S, 0);
    animGroup.add(collar);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`fids_anchor_bolt_${sideIdx}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
        bolt.position.set(
          xPos + bx * (L.legW * 0.5 + 0.016 * S),
          L.plinthH + L.plinthCapH + 0.032 * S,
          bz * (L.legD * 0.5 + 0.016 * S)
        );
        animGroup.add(bolt);
      }
    }
  }
  legGeo.dispose(); footFlangeGeo.dispose(); topCollarGeo.dispose(); boltGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSpanX * 2 - L.legW * 0.6, 0.075 * S, 0.09 * S, 0.014 * S, 1, 2.4));
  const crossBar = markNamedPart(makeMesh('fids_lower_crossbar', crossBarGeo, matTrim));
  crossBar.position.set(0, L.plinthH + L.plinthCapH + L.legH * 0.38, 0);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [0, L.plinthH + L.plinthCapH - 0.015 * S, -0.02 * S],
      [0, L.plinthH + L.plinthCapH + L.legH * 0.45, -0.02 * S],
      [0, L.boardBotY + 0.03 * S, -0.02 * S]
    ],
    L.rConduit,
    8,
    lodSeg(10, 6)
  );
  const conduitMesh = markNamedPart(makeMesh('fids_cable_conduit', conduitGeo, matMetal));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // --- Main FIDS Display Cabinet ---
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.032 * S, 2, L.smooth, 0.988));
  const cabMesh = markNamedPart(makeMesh('fids_main_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.cabH - 0.08 * S, L.cabD + 0.028 * S, 0.014 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`fids_side_bumper_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
    cheek.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.boardCenterY, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.08 * S, 0.036 * S, L.cabD - 0.04 * S, 0.010 * S, 1, 2.4));
  const topCap = markNamedPart(makeMesh('fids_roof_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.boardTopY + 0.012 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // --- Front Header Fascia Band & Decal ---
  const fasciaW = L.cabW - 0.14 * S;
  const fasciaD = 0.036 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, L.headerH, fasciaD, 0.012 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('fids_header_fascia', fasciaGeo, matHeader));
  fasciaMesh.position.set(0, L.headerY, L.cabD * 0.5 + fasciaD * 0.35);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  mountSurfaceDecal('fids_header_banner', fasciaMesh, matHeaderDecal, [fasciaW * 0.92, L.headerH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Modular Recessed Flight Display Bays (1..3 Columns) ---
  const totalInnerW = L.cabW - 0.18 * S;
  const colGap = 0.048 * S;
  const colW = (totalInnerW - colGap * (L.screenColumns - 1)) / L.screenColumns;
  const bayD = 0.056 * S;
  const bayBorder = 0.034 * S;
  const bayRecessD = 0.028 * S;
  const bayZ = L.cabD * 0.5 + bayD * 0.34;
  const ledGeo = makeRoundedBox(colW * 0.28, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  const glassGeo = makeRoundedBox(colW - bayBorder * 1.9, L.screenAreaH - bayBorder * 1.9, 0.008 * S, 0.003 * S, 1, 2.0);
  const bayGeo = makeRecessedPanel(colW, L.screenAreaH, bayD, bayBorder, bayRecessD, 0.008 * S, { face: '+z' });

  for (let i = 0; i < L.screenColumns; i++) {
    const colX = -totalInnerW * 0.5 + colW * 0.5 + i * (colW + colGap);
    const bayMesh = markNamedPart(makeMesh(`fids_screen_bay_${i + 1}`, bayGeo, matTrim));
    bayMesh.position.set(colX, L.screenCenterY, bayZ);
    animGroup.add(bayMesh);

    mountSurfaceDecal(`fids_screen_display_${i + 1}`, bayMesh, screenDecalMats[i], [
      colW - bayBorder * 2.15,
      L.screenAreaH - bayBorder * 2.15
    ], {
      face: '+z',
      insideRecess: true,
      recessDepth: bayRecessD,
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const glassPane = makeMesh(`fids_screen_glass_${i + 1}`, glassGeo, matGlass, false);
    glassPane.position.set(colX, L.screenCenterY, bayZ + bayD * 0.5 - bayRecessD + 0.015 * S);
    animGroup.add(glassPane);

    const statusLed = makeMesh(`fids_status_led_${i + 1}`, ledGeo, matGlow, false);
    statusLed.position.set(colX, L.screenCenterY + L.screenAreaH * 0.5 - bayBorder * 0.5, bayZ + bayD * 0.5 + 0.004 * S);
    animGroup.add(statusLed);
  }
  bayGeo.dispose(); glassGeo.dispose(); ledGeo.dispose();

  // --- Back-3/4 Polish: Recessed Service Hatch, Louvers & Terminal Map ---
  const hatchW = Math.min(L.cabW * 0.42, 0.96 * S);
  const hatchH = L.cabH * 0.52;
  const hatchD = 0.036 * S;
  const hatchGeo = makeRecessedPanel(hatchW, hatchH, hatchD, 0.028 * S, 0.016 * S, 0.007 * S, { face: '-z' });
  const hatchMesh = markNamedPart(makeMesh('fids_rear_service_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(-L.cabW * 0.22, L.boardCenterY - 0.12 * S, -L.cabD * 0.5 - hatchD * 0.28);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.4));
  const latch = makeMesh('fids_rear_latch', latchGeo, matMetal);
  latch.position.set(-L.cabW * 0.22 + hatchW * 0.36, L.boardCenterY - 0.12 * S, -L.cabD * 0.5 - hatchD * 0.72);
  animGroup.add(latch);
  latchGeo.dispose();

  const louverFrameW = Math.min(L.cabW * 0.36, 0.84 * S);
  const louverFrameH = 0.32 * S;
  const louverFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(louverFrameW, louverFrameH, 0.032 * S, 0.009 * S, 1, 2.4));
  const louverFrame = markNamedPart(makeMesh('fids_rear_vent_frame', louverFrameGeo, matTrim));
  louverFrame.position.set(L.cabW * 0.24, L.boardCenterY + 0.36 * S, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(louverFrame);
  louverFrameGeo.dispose();

  const finGeo = makeRoundedBox(louverFrameW - 0.06 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.0);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`fids_rear_vent_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(
      L.cabW * 0.24,
      L.boardCenterY + 0.36 * S - 0.09 * S + f * 0.06 * S,
      -L.cabD * 0.5 - 0.018 * S
    );
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const mapPlateW = Math.min(L.cabW * 0.36, 0.84 * S);
  const mapPlateH = 0.56 * S;
  const mapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(mapPlateW, mapPlateH, 0.026 * S, 0.008 * S, 1, 2.4));
  const mapPlate = markNamedPart(makeMesh('fids_rear_info_plate', mapPlateGeo, matMetal));
  mapPlate.position.set(L.cabW * 0.24, L.boardCenterY - 0.22 * S, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(mapPlate);
  mapPlateGeo.dispose();

  mountSurfaceDecal('fids_rear_directory_decal', mapPlate, matBackDecal, [mapPlateW * 0.90, mapPlateH * 0.88], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Optional Illuminated Canopy, Terminal Clock Pod & Side Gate Blades ---
  let topSocketY = L.boardTopY + 0.030 * S;
  if (L.hasClockCanopy) {
    const canopyW = L.cabW + 0.14 * S;
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, L.canopyH, L.canopyD, 0.022 * S, 2, L.smooth, 0.96));
    const canopyMesh = markNamedPart(makeMesh('fids_header_canopy', canopyGeo, matBody));
    canopyMesh.position.set(0, L.canopyY, 0.09 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const lightBarGeo = makeRoundedBox(canopyW * 0.84, 0.018 * S, 0.044 * S, 0.006 * S, 1, 2.2);
    const lightBar = markNamedPart(makeMesh('fids_canopy_lightbar', lightBarGeo, matGlow, false));
    lightBar.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.004 * S, 0.17 * S);
    animGroup.add(lightBar);
    lightBarGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const strut = makeStrutBetween(
        `fids_canopy_strut_${tag}`,
        [sx * (L.cabW * 0.36), L.boardTopY - 0.01 * S, 0.02 * S],
        [sx * (L.cabW * 0.36), L.canopyY, 0.08 * S],
        0.026 * S,
        matMetal,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      markNamedPart(strut);
    }

    // Terminal Clock Pod (Watertight Lathe Drum rotated to face +Z)
    const clockStemGeo = new THREE.CylinderGeometry(0.045 * S, 0.056 * S, 0.08 * S, 10);
    const clockStem = makeMesh('fids_clock_stem', clockStemGeo, matMetal);
    clockStem.position.set(0, L.canopyY + L.canopyH * 0.5 + 0.025 * S, 0.06 * S);
    animGroup.add(clockStem);
    clockStemGeo.dispose();

    const clockD = 0.11 * S;
    const clockDrumGeo = makeLatheProfile([
      [0, -clockD * 0.5],
      [L.rClock * 0.90, -clockD * 0.5],
      [L.rClock, -clockD * 0.34],
      [L.rClock, clockD * 0.34],
      [L.rClock * 0.90, clockD * 0.5],
      [0, clockD * 0.5]
    ], lodSeg(22, 14));
    const clockCenterY = L.canopyY + L.canopyH * 0.5 + L.rClock + 0.036 * S;
    const clockMesh = markNamedPart(makeMesh('fids_terminal_clock', clockDrumGeo, matTrim));
    clockMesh.rotation.x = Math.PI * 0.5;
    clockMesh.position.set(0, clockCenterY, 0.06 * S);
    animGroup.add(clockMesh);
    clockDrumGeo.dispose();

    const clockBezelGeo = new THREE.TorusGeometry(L.rClock * 0.92, 0.015 * S, 8, lodSeg(22, 14));
    const clockBezel = makeMesh('fids_clock_bezel', clockBezelGeo, matMetal);
    clockBezel.position.set(0, clockCenterY, 0.06 * S + clockD * 0.5 + 0.002 * S);
    animGroup.add(clockBezel);
    clockBezelGeo.dispose();

    mountSurfaceDecal('fids_clock_face', clockMesh, matClockDecal, [L.rClock * 1.62, L.rClock * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric Wayfinding Gate Arrow Blade on Right Cheek (+X is viewer-left, -X is viewer-right)
    const arrowPts = [
      [0, -0.095 * S],
      [0.34 * S, -0.095 * S],
      [0.44 * S, 0],
      [0.34 * S, 0.095 * S],
      [0, 0.095 * S]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.028 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const arrowMesh = markNamedPart(makeMesh('fids_gate_wayfinder_blade', arrowGeo, matHeader));
    arrowMesh.position.set(L.cabW * 0.5 + 0.015 * S, L.headerY, 0);
    animGroup.add(arrowMesh);
    arrowGeo.dispose();

    topSocketY = clockCenterY + L.rClock;
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('top_stack', animGroup, [0, topSocketY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.5 - 0.18 * S, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.plinthW * 0.5 + 0.18 * S, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_airport_flight_info_board',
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