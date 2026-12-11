// Asset: train_station_departure_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Iconic stylized train station departure board with split-flap timetable, optional station clock + overhead lamps, and asymmetric PA speaker.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'train_station_departure_board',
  name: 'Train Station Departure Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'timetable_display', 'customizable_colorway'],
  sceneTags: ['train', 'station', 'railway', 'departure', 'board', 'signage', 'clock', 'transit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center mounting point for status beacons, pigeons, or station finials',
    slot_1: 'Front concrete plinth ledge for luggage, warning cones, or small station props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_brass',
      options: ['heritage_brass', 'metro_slate', 'express_crimson']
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
      min: 1.60,
      max: 2.80,
      step: 0.10
    },
    hasTopClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideSpeaker: {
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
      label: 'Grand Heritage Terminal',
      values: { colorway: 'heritage_brass', accentColor: '', boardWidth: 2.20, hasTopClock: true, hasSideSpeaker: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Sign',
      values: { colorway: 'metro_slate', accentColor: '', boardWidth: 1.60, hasTopClock: false, hasSideSpeaker: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Express Concourse Master',
      values: { colorway: 'express_crimson', accentColor: '', boardWidth: 2.80, hasTopClock: true, hasSideSpeaker: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Express Illuminated',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', boardWidth: 2.30, hasTopClock: true, hasSideSpeaker: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Modern Commuter Canopy',
      values: { colorway: 'express_crimson', accentColor: '#FF9E2C', boardWidth: 2.00, hasTopClock: false, hasSideSpeaker: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'railway_platform_bench',
    'vintage_ticket_kiosk',
    'station_clock_tower_post',
    'platform_luggage_trolley'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_brass', 'metro_slate', 'express_crimson'], 'heritage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.60, 2.80, 2.20);
  const hasTopClock = options.hasTopClock !== undefined ? Boolean(options.hasTopClock) : true;
  const hasSideSpeaker = options.hasSideSpeaker !== undefined ? Boolean(options.hasSideSpeaker) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopClock, hasSideSpeaker, nightMode, scale: scaleVal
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
    heritage_brass:  { housing: '#26463B', frame: '#343B44', trim: '#D4A24C', plinth: '#7E858E', accent: '#FF9E2C', screenBg: '#151921', headerBg: '#1C352C' },
    metro_slate:     { housing: '#36495E', frame: '#2B313A', trim: '#B8C4D0', plinth: '#767D87', accent: '#00E5FF', screenBg: '#121722', headerBg: '#243344' },
    express_crimson: { housing: '#8E2B35', frame: '#323741', trim: '#E0B254', plinth: '#828790', accent: '#FF9E2C', screenBg: '#161820', headerBg: '#631D24' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_brass;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.40);
  const bevelSegs = Math.max(2, Math.round(roleProfile.bevelSegments || 2));

  const cabW = boardWidth * S;
  const cabH = 1.24 * S;
  const cabD = 0.30 * S;
  const cabBorder = 0.085 * S;
  const cabRecessD = 0.095 * S;

  const plinthLowerH = 0.12 * S;
  const plinthUpperH = 0.08 * S;
  const plinthH = plinthLowerH + plinthUpperH;
  const plinthW = cabW + 0.36 * S;
  const plinthD = 0.66 * S;

  const colW = 0.14 * S;
  const colD = 0.16 * S;
  const colX = cabW * 0.5 - 0.20 * S;
  const cabBotY = plinthH + 0.94 * S;
  const cabMidY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const colH = cabBotY - plinthH + 0.08 * S;

  const headerH = 0.24 * S;
  const headerW = cabW - 0.06 * S;
  const headerD = cabD - 0.03 * S;
  const headerMidY = cabTopY + headerH * 0.5 - 0.012 * S;
  const headerTopY = cabTopY + headerH - 0.012 * S;

  const screenW = cabW - cabBorder * 2 - 0.024 * S;
  const screenH = cabH - cabBorder * 2 - 0.024 * S;
  const screenZ = cabD * 0.5 - cabRecessD + 0.012 * S;
  const glassZ = cabD * 0.5 - 0.026 * S;

  const rClock = 0.24 * S;
  const clockCenterY = headerTopY + rClock + 0.05 * S;
  const topSocketY = hasTopClock ? (clockCenterY + rClock + 0.08 * S) : (headerTopY + 0.08 * S);

  const L = strictLayout({
    S, smoothVal, bevelSegs,
    cabW, cabH, cabD, cabBorder, cabRecessD,
    plinthLowerH, plinthUpperH, plinthH, plinthW, plinthD,
    colW, colD, colX, cabBotY, cabMidY, cabTopY, colH,
    headerH, headerW, headerD, headerMidY, headerTopY,
    screenW, screenH, screenZ, glassZ,
    rClock, clockCenterY, topSocketY,
    hasTopClock, hasSideSpeaker
  });

  const matPlinth = makeMat('mat_board_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matHousing = makeMat('mat_board_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.16, microTexture: true, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_board_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.56, metalness: 0.24, microTexture: true, microKind: 'metal'
  });
  const matHardware = makeMat('mat_board_hardware', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matScreenBack = makeMat('mat_board_screen_back', 'secondary_trim', {
    color: pal.screenBg, roughness: 0.62, metalness: 0.06
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false
  });
  const matEmissive = makeMat('mat_board_emissive', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_departure_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161E';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1E2532';
    ctx2d.fillRect(10, 10, w - 20, 38);
    ctx2d.strokeStyle = '#3A4659';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('TIME', 22, 35, 64);
    ctx2d.fillText('DESTINATION', 102, 35, 165);
    ctx2d.fillText('PLT', 292, 35, 48);
    ctx2d.fillText('STATUS', 356, 35, 130);

    const rows = [
      ['08:15', 'CENTRAL EXPRESS', '01', 'BOARDING', '#4ADE80'],
      ['08:24', 'HARBOR VIEW', '04', 'ON TIME', '#FACC15'],
      ['08:38', 'NORTH HIGHLANDS', '02', 'ON TIME', '#FACC15'],
      ['08:50', 'AIRPORT LINK', '07', 'GATE OPEN', '#38BDF8'],
      ['09:05', 'WESTFIELD LOCAL', '03', 'DELAY 5M', '#FB923C'],
      ['09:18', 'SOUTH TERMINAL', '05', 'ON TIME', '#FACC15']
    ];

    rows.forEach((row, idx) => {
      const yTop = 58 + idx * 41;
      ctx2d.fillStyle = idx % 2 === 0 ? '#181E29' : '#151A24';
      ctx2d.fillRect(16, yTop, w - 32, 34);
      ctx2d.strokeStyle = '#0B0E14';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(16, yTop + 17);
      ctx2d.lineTo(w - 16, yTop + 17);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 17px monospace';
      ctx2d.fillText(row[0], 22, yTop + 23, 66);
      ctx2d.fillText(row[1], 102, yTop + 23, 178);

      ctx2d.fillStyle = '#E2E8F0';
      ctx2d.fillText(row[2], 298, yTop + 23, 40);

      ctx2d.fillStyle = row[4];
      ctx2d.fillText(row[3], 356, yTop + 23, 132);
    });
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.36, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.68 : 0.10,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.68
  });

  const matHeaderDecal = makeCanvasDecal('mat_header_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEPARTURES  •  PLATFORMS 1–8', w * 0.5, h * 0.64, w - 44);
  }, {
    width: 512, height: 96, transparent: false, roughness: 0.42, metalness: 0.08,
    emissive: '#FFF4D8', emissiveIntensity: nightMode ? 0.42 : 0.05,
    dayEmissive: '#FFF4D8', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFF4D8', nightEmissiveIntensity: 0.42
  });

  const matClockDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rFace = w * 0.46;
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rFace, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#252B34';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rFace - 6, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const isMajor = i % 3 === 0;
      const rIn = rFace * (isMajor ? 0.72 : 0.80);
      const rOut = rFace * 0.90;
      ctx2d.strokeStyle = '#1E242D';
      ctx2d.lineWidth = isMajor ? 8 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#252B34';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CENTRAL', cx, cy + rFace * 0.42, rFace * 1.1);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.04,
    emissive: '#FFF4D4', emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: '#FFF4D4', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFF4D4', nightEmissiveIntensity: 0.55
  });

  const matMapDecal = makeCanvasDecal('mat_route_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('RAIL MAP', 22, 40, w - 44);

    const lines = [
      { color: '#C93B4B', pts: [[30, 80], [95, 110], [180, 110], [225, 160]] },
      { color: '#2F6FD6', pts: [[35, 195], [100, 145], [165, 145], [220, 75]] },
      { color: '#3B8C5A', pts: [[70, 58], [130, 125], [130, 215]] }
    ];
    for (const ln of lines) {
      ctx2d.strokeStyle = ln.color;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ln.pts.forEach((p, idx) => (idx === 0 ? ctx2d.moveTo(p[0], p[1]) : ctx2d.lineTo(p[0], p[1])));
      ctx2d.stroke();
      for (const p of ln.pts) {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(p[0], p[1], 7, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#1E293B';
        ctx2d.lineWidth = 2;
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 256, transparent: false, roughness: 0.55, metalness: 0.02 });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242D';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.44, w - 28);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 128, transparent: false, roughness: 0.48, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_brass;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_board_housing) matByName.mat_board_housing.color.set(p.housing);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_hardware) matByName.mat_board_hardware.color.set(p.trim);
    if (matByName.mat_board_plinth) matByName.mat_board_plinth.color.set(p.plinth);
    if (matByName.mat_board_emissive) {
      matByName.mat_board_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_board_emissive, aHex, 0.22);
      setNightEmissive(matByName.mat_board_emissive, aHex, 1.45);
    }
    if (matByName.mat_departure_screen_decal) {
      setDayEmissive(matByName.mat_departure_screen_decal, '#FFFFFF', 0.10);
      setNightEmissive(matByName.mat_departure_screen_decal, '#FFFFFF', 0.68);
    }
    if (matByName.mat_header_marquee_decal) {
      setDayEmissive(matByName.mat_header_marquee_decal, '#FFF4D8', 0.05);
      setNightEmissive(matByName.mat_header_marquee_decal, '#FFF4D8', 0.42);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#FFF4D4', 0.06);
      setNightEmissive(matByName.mat_clock_dial_decal, '#FFF4D4', 0.55);
    }
  });

  // --- 1. Stepped Concrete Plinth & Corner Bumpers ---
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.022 * S, L.bevelSegs, L.smoothVal));
  const plinthLow = markNamedPart(makeMesh('board_plinth_base', plinthLowGeo, matPlinth));
  plinthLow.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.12 * S, L.plinthUpperH, L.plinthD - 0.12 * S, 0.018 * S, L.bevelSegs, L.smoothVal));
  const plinthTop = markNamedPart(makeMesh('board_plinth_cap', plinthTopGeo, matPlinth));
  plinthTop.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.plinthLowerH * 0.72, 0.08 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthLowerH * 0.42, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // --- 2. Twin Structural Stanchion Columns, Base Flanges, Gussets & Lower Crossbar ---
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.10 * S, 0.044 * S, L.colD + 0.10 * S, 0.010 * S, 1, 2.8));
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.020 * S, L.bevelSegs, L.smoothVal));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.044 * S, 0.056 * S, L.colD + 0.044 * S, 0.012 * S, 1, 2.8));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.024 * S, 6);

  const gussetPts = [
    [0, 0], [0.22 * S, 0], [0.22 * S, 0.04 * S], [0.04 * S, 0.22 * S], [0, 0.22 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.colX;

    const flange = makeMesh(`column_flange_${tag}`, flangeGeo, matFrame);
    flange.position.set(xPos, L.plinthH + 0.016 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`flange_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
        bolt.position.set(xPos + bx * (L.colW * 0.5 + 0.022 * S), L.plinthH + 0.042 * S, bz * (L.colD * 0.5 + 0.022 * S));
        animGroup.add(bolt);
      }
    }

    const col = markNamedPart(makeMesh(`stanchion_column_${tag}`, colGeo, matFrame));
    col.position.set(xPos, L.plinthH + L.colH * 0.5 - 0.015 * S, 0);
    animGroup.add(col);

    const collar = makeMesh(`column_collar_${tag}`, collarGeo, matHardware);
    collar.position.set(xPos, L.cabBotY - 0.032 * S, 0);
    animGroup.add(collar);

    const gusset = makeMesh(`column_gusset_${tag}`, gussetGeo, matFrame);
    gusset.position.set(xPos - sx * (L.colW * 0.5 - 0.015 * S), L.cabBotY - 0.21 * S, 0);
    if (sx > 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  flangeGeo.dispose(); colGeo.dispose(); collarGeo.dispose(); gussetGeo.dispose();

  const crossBarW = L.colX * 2 - L.colW * 0.5;
  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossBarW, 0.09 * S, 0.08 * S, 0.014 * S, 1, 2.6));
  const crossBarLow = markNamedPart(makeMesh('lower_crossbar_beam', crossBarGeo, matFrame));
  crossBarLow.position.set(0, L.plinthH + 0.28 * S, 0);
  animGroup.add(crossBarLow);
  crossBarGeo.dispose();

  const kickPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossBarW - 0.16 * S, 0.20 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const kickPanel = makeMesh('lower_legend_rail', kickPanelGeo, matHousing);
  kickPanel.position.set(0, L.plinthH + 0.42 * S, 0);
  animGroup.add(kickPanel);
  kickPanelGeo.dispose();

  // --- 3. Main Departure Board Cabinet, Recessed Split-Flap Display & Front Glass ---
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.cabBorder, L.cabRecessD, 0.022 * S, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('departure_board_cabinet', cabGeo, matHousing));
  cabMesh.position.set(0, L.cabMidY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.022 * S, 0.005 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('departure_screen_panel', screenBackGeo, matScreenBack));
  screenBack.position.set(0, L.cabMidY, L.screenZ);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('departure_screen_decal', screenBack, matScreenDecal, [L.screenW * 0.985, L.screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const dividerGeo = makeRoundedBox(L.screenW * 0.98, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const divY = L.cabMidY + L.screenH * (0.28 - i * 0.14);
    const divider = makeMesh(`split_flap_divider_${i + 1}`, dividerGeo, matFrame);
    divider.position.set(0, divY, L.screenZ + 0.022 * S);
    animGroup.add(divider);
  }
  dividerGeo.dispose();

  const glassGeo = makeRoundedBox(L.screenW + 0.016 * S, L.screenH + 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('departure_front_glass', glassGeo, matGlass, false));
  glassPane.position.set(0, L.cabMidY, L.glassZ);
  animGroup.add(glassPane);
  glassGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.038 * S, L.cabD + 0.032 * S, 0.010 * S, 1, 2.8));
  for (const [tag, ty] of [['bot', L.cabBotY + 0.016 * S], ['top', L.cabTopY - 0.016 * S]]) {
    const trimBar = makeMesh(`cabinet_trim_${tag}`, trimBarGeo, matHardware);
    trimBar.position.set(0, ty, 0);
    animGroup.add(trimBar);
  }
  trimBarGeo.dispose();

  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rivet = makeMesh(`cabinet_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.cabW * 0.5 - 0.042 * S), L.cabMidY + sy * (L.cabH * 0.5 - 0.042 * S), L.cabD * 0.5 + 0.008 * S);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // --- 4. Top Marquee Header, LED Status Strip & Protective Overhang Awning ---
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.018 * S, L.bevelSegs, L.smoothVal));
  const headerMesh = markNamedPart(makeMesh('departure_header_marquee', headerGeo, matHousing));
  headerMesh.position.set(0, L.headerMidY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('header_marquee_decal', headerMesh, matHeaderDecal, [L.headerW * 0.90, L.headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const ledStripGeo = makeRoundedBox(L.headerW * 0.88, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('header_status_led_strip', ledStripGeo, matEmissive, false));
  ledStrip.position.set(0, L.cabTopY + 0.012 * S, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const awningPts = [
    [-L.headerD * 0.52, 0.036 * S],
    [L.headerD * 0.52, 0.036 * S],
    [L.headerD * 0.52 + 0.16 * S, -0.028 * S],
    [L.headerD * 0.52 + 0.14 * S, -0.052 * S],
    [L.headerD * 0.44, -0.006 * S],
    [-L.headerD * 0.52, -0.006 * S]
  ];
  const awningGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(awningPts, L.cabW + 0.08 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const awningMesh = markNamedPart(makeMesh('departure_rain_awning', awningGeo, matFrame));
  awningMesh.position.set(0, L.headerTopY + 0.004 * S, 0);
  animGroup.add(awningMesh);
  awningGeo.dispose();

  // --- 5. Back-3/4 & Top-Down Industrial Detail (Service Doors, Louvers, Conduit & Roof Boxes) ---
  const doorW = L.cabW * 0.36;
  const doorH = L.cabH * 0.62;
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.028 * S, 0.010 * S, 1, 2.6));
  const handleGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const door = markNamedPart(makeMesh(`rear_service_door_${tag}`, rearDoorGeo, matFrame));
    door.position.set(sx * (doorW * 0.54 + 0.04 * S), L.cabMidY - 0.10 * S, -L.cabD * 0.5 - 0.012 * S);
    animGroup.add(door);

    const handle = makeMesh(`rear_door_handle_${tag}`, handleGeo, matHardware);
    handle.position.set(sx * 0.08 * S, L.cabMidY - 0.10 * S, -L.cabD * 0.5 - 0.032 * S);
    animGroup.add(handle);

    if (sx > 0) {
      mountSurfaceDecal('rear_service_warning_decal', door, matRearPlateDecal, [doorW * 0.66, doorH * 0.28], {
        face: '-z',
        offsetUV: [0, 0.12 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
      });
    }
  }
  rearDoorGeo.dispose(); handleGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.72, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matFrame);
    louver.position.set(0, L.cabTopY - (0.14 + i * 0.052) * S, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rPipe = 0.020 * S;
  const conduitPts = [
    [L.colX - 0.02 * S, L.plinthH - 0.02 * S, -L.colD * 0.5 - 0.026 * S],
    [L.colX - 0.02 * S, L.cabBotY + 0.18 * S, -L.colD * 0.5 - 0.026 * S],
    [L.colX - 0.02 * S, L.cabBotY + 0.30 * S, -L.cabD * 0.5 - 0.018 * S],
    [L.colX - 0.08 * S, L.cabBotY + 0.34 * S, -L.cabD * 0.5 + 0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, rPipe, 14, 8, { profile: 'round', capEnds: true });
  const conduit = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matHardware));
  animGroup.add(conduit);
  conduitGeo.dispose();

  const roofBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.16 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const roofBox = makeMesh(`roof_junction_box_${sx > 0 ? 'l' : 'r'}`, roofBoxGeo, matFrame);
    roofBox.position.set(sx * (L.cabW * 0.34), L.headerTopY + 0.062 * S, -0.02 * S);
    animGroup.add(roofBox);
  }
  roofBoxGeo.dispose();

  // --- 6. Structure Knob 1: Optional Heritage Station Clock + Twin Overhead Gooseneck Lamps ---
  if (L.hasTopClock) {
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.12 * S, 0.20 * S, 0.016 * S, 1, 2.6));
    const ped = markNamedPart(makeMesh('clock_pedestal', pedGeo, matHousing));
    ped.position.set(0, L.headerTopY + 0.075 * S, 0);
    animGroup.add(ped);
    pedGeo.dispose();

    const clockBodyGeo = makeLatheProfile([
      [0, -0.095 * S], [L.rClock * 0.92, -0.095 * S], [L.rClock * 1.02, -0.072 * S],
      [L.rClock * 1.02, 0.072 * S], [L.rClock * 0.92, 0.095 * S], [0, 0.095 * S]
    ], 24);
    const clockBody = markNamedPart(makeMesh('station_clock_housing', clockBodyGeo, matHousing));
    clockBody.rotation.x = Math.PI * 0.5;
    clockBody.position.set(0, L.clockCenterY, 0);
    animGroup.add(clockBody);
    clockBodyGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rClock * 0.94, 0.026 * S, 10, 24);
    const bezelFront = makeMesh('clock_bezel_front', bezelGeo, matHardware);
    bezelFront.position.set(0, L.clockCenterY, 0.088 * S);
    animGroup.add(bezelFront);

    const bezelRear = makeMesh('clock_bezel_rear', bezelGeo, matHardware);
    bezelRear.position.set(0, L.clockCenterY, -0.088 * S);
    animGroup.add(bezelRear);
    bezelGeo.dispose();

    const dialCapGeo = new THREE.CylinderGeometry(L.rClock * 0.90, L.rClock * 0.90, 0.018 * S, 24);
    const dialCap = makeMesh('clock_dial_plate', dialCapGeo, matScreenBack);
    dialCap.rotation.x = Math.PI * 0.5;
    dialCap.position.set(0, L.clockCenterY, 0.084 * S);
    animGroup.add(dialCap);
    dialCapGeo.dispose();

    mountSurfaceDecal('clock_dial_decal', dialCap, matClockDecal, [L.rClock * 1.62, L.rClock * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const hourHandGeo = makeRoundedBox(0.018 * S, L.rClock * 0.50, 0.008 * S, 0.003 * S, 1, 2.4);
    const hourHand = makeMesh('clock_hand_hour', hourHandGeo, matFrame);
    hourHand.position.set(-0.042 * S, L.clockCenterY + 0.028 * S, 0.102 * S);
    hourHand.rotation.z = 0.92;
    animGroup.add(hourHand);
    hourHandGeo.dispose();

    const minHandGeo = makeRoundedBox(0.014 * S, L.rClock * 0.72, 0.008 * S, 0.003 * S, 1, 2.4);
    const minHand = makeMesh('clock_hand_minute', minHandGeo, matFrame);
    minHand.position.set(0.045 * S, L.clockCenterY + 0.056 * S, 0.108 * S);
    minHand.rotation.z = -0.58;
    animGroup.add(minHand);
    minHandGeo.dispose();

    const bossGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
    const boss = makeMesh('clock_center_boss', bossGeo, matHardware);
    boss.position.set(0, L.clockCenterY, 0.110 * S);
    animGroup.add(boss);
    bossGeo.dispose();

    const clockGlassGeo = new THREE.CylinderGeometry(L.rClock * 0.88, L.rClock * 0.88, 0.010 * S, 24);
    const clockGlass = makeMesh('clock_front_glass', clockGlassGeo, matGlass, false);
    clockGlass.rotation.x = Math.PI * 0.5;
    clockGlass.position.set(0, L.clockCenterY, 0.118 * S);
    animGroup.add(clockGlass);
    clockGlassGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0], [0.045 * S, 0.024 * S], [0.024 * S, 0.052 * S], [0.036 * S, 0.080 * S], [0, 0.105 * S]
    ], 14);
    const finial = makeMesh('clock_top_finial', finialGeo, matHardware);
    finial.position.set(0, L.clockCenterY + L.rClock - 0.010 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.08 * S], [0.032 * S, 0.08 * S], [0.055 * S, 0.045 * S], [0.115 * S, 0], [0.095 * S, 0], [0, 0.035 * S]
    ], 16);
    const bulbGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.cabW * 0.30);
      const armPts = [
        [lx, L.headerTopY + 0.010 * S, 0.04 * S],
        [lx, L.headerTopY + 0.18 * S, 0.12 * S],
        [lx, L.headerTopY + 0.22 * S, 0.28 * S],
        [lx, L.headerTopY + 0.12 * S, 0.36 * S]
      ];
      const armGeo = makeTaperedTube(armPts, 0.016 * S, 12, 8, { profile: 'round', capEnds: true });
      const arm = markNamedPart(makeMesh(`overhead_lamp_arm_${tag}`, armGeo, matHardware));
      animGroup.add(arm);
      armGeo.dispose();

      const shade = makeMesh(`overhead_lamp_shade_${tag}`, shadeGeo, matHousing);
      shade.position.set(lx, L.headerTopY + 0.05 * S, 0.36 * S);
      shade.rotation.x = 0.24;
      animGroup.add(shade);

      const bulb = makeMesh(`overhead_lamp_bulb_${tag}`, bulbGeo, matEmissive, false);
      bulb.position.set(lx, L.headerTopY + 0.048 * S, 0.36 * S);
      animGroup.add(bulb);
    }
    shadeGeo.dispose(); bulbGeo.dispose();
  }

  // --- 7. Structure Knob 2: Asymmetric PA Announcement Horn (-X) & Route Map Pocket (+X) ---
  if (L.hasSideSpeaker) {
    const spkX = -L.cabW * 0.5;
    const spkY = L.cabTopY - 0.24 * S;
    makeStrutBetween('pa_speaker_bracket', [spkX + 0.02 * S, spkY, 0], [spkX - 0.14 * S, spkY + 0.04 * S, 0.04 * S], 0.018 * S, matHardware, { parent: animGroup });

    const hornGeo = makeLatheProfile([
      [0, -0.04 * S], [0.048 * S, -0.04 * S], [0.056 * S, 0.02 * S],
      [0.082 * S, 0.09 * S], [0.145 * S, 0.19 * S], [0.132 * S, 0.19 * S],
      [0.068 * S, 0.09 * S], [0, 0.05 * S]
    ], 16);
    const horn = markNamedPart(makeMesh('pa_announcement_horn', hornGeo, matFrame));
    horn.position.set(spkX - 0.15 * S, spkY + 0.04 * S, 0.04 * S);
    horn.rotation.set(0.32, -0.35, 1.18);
    animGroup.add(horn);
    hornGeo.dispose();

    const mapCaseW = 0.34 * S;
    const mapCaseH = 0.44 * S;
    const mapCaseGeo = makeRecessedPanel(mapCaseW, mapCaseH, 0.065 * S, 0.028 * S, 0.024 * S, 0.010 * S, { face: '+z' });
    const mapCase = markNamedPart(makeMesh('side_route_map_box', mapCaseGeo, matHousing));
    mapCase.position.set(L.colX + L.colW * 0.5 + mapCaseW * 0.46, L.plinthH + 0.62 * S, 0.04 * S);
    animGroup.add(mapCase);
    mapCaseGeo.dispose();

    makeStrutBetween('route_map_mount_top', [L.colX, L.plinthH + 0.74 * S, 0.04 * S], [L.colX + L.colW * 0.5 + 0.06 * S, L.plinthH + 0.74 * S, 0.04 * S], 0.015 * S, matHardware, { parent: animGroup });
    makeStrutBetween('route_map_mount_bot', [L.colX, L.plinthH + 0.50 * S, 0.04 * S], [L.colX + L.colW * 0.5 + 0.06 * S, L.plinthH + 0.50 * S, 0.04 * S], 0.015 * S, matHardware, { parent: animGroup });

    const mapBackGeo = makeRoundedBox(mapCaseW - 0.062 * S, mapCaseH - 0.062 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const mapBack = makeMesh('side_route_map_plate', mapBackGeo, matScreenBack);
    mapBack.position.set(L.colX + L.colW * 0.5 + mapCaseW * 0.46, L.plinthH + 0.62 * S, 0.04 * S + 0.014 * S);
    animGroup.add(mapBack);
    mapBackGeo.dispose();

    mountSurfaceDecal('side_route_map_decal', mapBack, matMapDecal, [mapCaseW - 0.068 * S, mapCaseH - 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  boltGeo.dispose();

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_departure_board_body',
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