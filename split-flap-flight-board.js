// Asset: split_flap_flight_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Solari-inspired airport departures split-flap board with hinged flipping rows, manual test lever, and station clock pod.

export const meta = {
  id: 'split_flap_flight_board',
  name: 'Split-Flap Flight Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['airport', 'signage', 'billboard', 'departures', 'retro', 'split_flap', 'transit', 'clock'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of flight board housing for status beacons, cameras, or small signage props',
    slot_1: 'Lower pedestal crossbar ledge for stanchion bags, cones, or informational pamphlets',
    interior_socket: 'Front display focal center for alert holo-badges or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_solari',
      options: ['classic_solari', 'retro_brass', 'modern_terminal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.60,
      max: 2.60,
      step: 0.10
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasTopClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Classic Solari Departures',
      values: { colorway: 'classic_solari', accentColor: '', boardWidth: 2.10, scale: 1.0, hasTopClock: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Compact Gate Board',
      values: { colorway: 'modern_terminal', accentColor: '', boardWidth: 1.60, scale: 0.80, hasTopClock: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Brass Concourse',
      values: { colorway: 'retro_brass', accentColor: '', boardWidth: 2.60, scale: 1.25, hasTopClock: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Red-Eye Night Terminal',
      values: { colorway: 'classic_solari', accentColor: '#FF9E2C', boardWidth: 2.20, scale: 1.0, hasTopClock: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Mid-Flip Concourse',
      values: { colorway: 'retro_brass', accentColor: '#00E5FF', boardWidth: 2.40, scale: 0.95, hasTopClock: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'airport_baggage_trolley',
    'terminal_departure_kiosk',
    'retractable_queue_stanchion',
    'retro_terminal_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_solari', 'retro_brass', 'modern_terminal'], 'classic_solari');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.60, 2.60, 2.10);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const hasTopClock = options.hasTopClock !== undefined ? Boolean(options.hasTopClock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, scale: scaleVal, hasTopClock, openAmount, nightMode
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
    classic_solari:  { casing: '#2B313B', trim: '#B8C4D0', hardware: '#D4A24C', flap: '#1F242C', rubber: '#3A414A', accent: '#FF9E2C', lamp: '#FFF2D6' },
    retro_brass:     { casing: '#2D3E36', trim: '#D4A24C', hardware: '#E5B95C', flap: '#1D2522', rubber: '#3B342D', accent: '#FF9E2C', lamp: '#FFE7B3' },
    modern_terminal: { casing: '#3B4554', trim: '#C6D2DE', hardware: '#8F9EAD', flap: '#202630', rubber: '#2E343D', accent: '#00E5FF', lamp: '#E0F7FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_solari;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const plinthH = 0.085 * S;
  const plinthW = 0.34 * S;
  const plinthD = 0.56 * S;
  const colW = 0.13 * S;
  const colD = 0.16 * S;
  const legClearH = 0.88 * S;
  const boardW = boardWidth * S;
  const boardH = 1.22 * S;
  const boardD = 0.26 * S;
  const frameBorder = 0.075 * S;
  const recessDepth = 0.068 * S;
  const boardBotY = plinthH + legClearH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const colSpanX = Math.max(boardW * 0.37, 0.52 * S);
  const innerW = boardW - frameBorder * 2 - 0.016 * S;
  const innerH = boardH - frameBorder * 2 - 0.016 * S;
  const recessBackZ = boardD * 0.5 - recessDepth;
  const crossbarY = plinthH + legClearH * 0.34;
  const crossbarH = 0.075 * S;
  const crownH = 0.065 * S;
  const rClock = 0.165 * S;
  const clockD = 0.085 * S;
  const clockX = -boardW * 0.32;
  const clockY = boardTopY + crownH + rClock + 0.055 * S;
  const hoodZ = boardD * 0.5 + 0.14 * S;
  const hoodY = boardTopY + crownH + 0.085 * S;
  const leverX = -boardW * 0.5 - 0.018 * S;
  const leverY = boardCenterY - 0.12 * S;
  const topStackY = boardTopY + crownH + (hasTopClock ? 0.12 * S : 0.0);

  const L = strictLayout({
    S, sm, plinthH, plinthW, plinthD, colW, colD, legClearH,
    boardW, boardH, boardD, frameBorder, recessDepth,
    boardBotY, boardCenterY, boardTopY, colSpanX,
    innerW, innerH, recessBackZ, crossbarY, crossbarH, crownH,
    rClock, clockD, clockX, clockY, hoodZ, hoodY, leverX, leverY, topStackY,
    hasTopClock
  });

  const matCasing = makeMat('mat_board_casing', 'primary_surface', {
    color: pal.casing, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_board_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_board_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFlap = makeMat('mat_flap_card', 'secondary_trim', {
    color: pal.flap, roughness: 0.62, metalness: 0.08
  });
  const matRubber = makeMat('mat_plinth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matAccentLed = makeMat('mat_status_led', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLampStrip = makeMat('mat_hood_lamp', 'emissive_core', {
    color: pal.lamp, roughness: 0.18, metalness: 0.06,
    emissive: pal.lamp, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: pal.lamp, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.lamp, nightEmissiveIntensity: 1.55
  });

  const matBoardDecal = makeCanvasDecal('mat_flight_board_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14171D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#222834';
    ctx2d.fillRect(14, 14, w - 28, 66);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(14, 78, w - 28, 4);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPARTURES', 36, 48, 280);

    ctx2d.fillStyle = '#9AA7B8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('TIME', 36, 102, 100);
    ctx2d.fillText('DESTINATION', 155, 102, 260);
    ctx2d.fillText('FLIGHT', 455, 102, 130);
    ctx2d.fillText('GATE', 610, 102, 95);
    ctx2d.fillText('STATUS', 730, 102, 240);

    const rows = [
      { time: '08:15', dest: 'TOKYO NRT', flt: 'JL 724', gate: 'A12', status: 'BOARDING', col: '#FF9E2C' },
      { time: '08:40', dest: 'LONDON LHR', flt: 'BA 034', gate: 'C04', status: 'ON TIME', col: '#56D364' },
      { time: '09:05', dest: 'PARIS CDG', flt: 'AF 247', gate: 'B08', status: 'GATE OPEN', col: '#00E5FF' },
      { time: '09:30', dest: 'NEW YORK JFK', flt: 'SQ 024', gate: 'A03', status: 'DELAYED', col: '#FF5A5F' },
      { time: '10:10', dest: 'SYDNEY SYD', flt: 'MH 141', gate: 'D11', status: 'ON TIME', col: '#56D364' }
    ];

    const rowStartY = 124;
    const rowStepY = 74;
    for (let i = 0; i < rows.length; i++) {
      const ry = rowStartY + i * rowStepY;
      const r = rows[i];

      ctx2d.fillStyle = '#1C2029';
      ctx2d.fillRect(20, ry, w - 40, 58);
      ctx2d.strokeStyle = '#0D1014';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(20, ry, w - 40, 58);

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText(r.time, 34, ry + 30, 105);
      ctx2d.fillText(r.dest, 155, ry + 30, 280);
      ctx2d.fillStyle = '#D7E2EE';
      ctx2d.fillText(r.flt, 455, ry + 30, 135);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.fillText(r.gate, 610, ry + 30, 95);
      ctx2d.fillStyle = r.col;
      ctx2d.fillText(r.status, 730, ry + 30, 255);

      ctx2d.fillStyle = 'rgba(0,0,0,0.68)';
      ctx2d.fillRect(20, ry + 28, w - 40, 3);
    }
  }, {
    width: 1024,
    height: 512,
    transparent: false,
    roughness: 0.42,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.68 : 0.08,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF4E0',
    nightEmissiveIntensity: 0.68
  });

  const matClockDecal = makeCanvasDecal('mat_station_clock_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#1F242C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const r0 = i % 3 === 0 ? rad * 0.72 : rad * 0.80;
      const r1 = rad * 0.90;
      ctx2d.strokeStyle = '#1E232B';
      ctx2d.lineWidth = i % 3 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#1B2028';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - rad * 0.45, cy - rad * 0.22);
    ctx2d.stroke();

    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.48);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rad * 0.12, cy + rad * 0.14);
    ctx2d.lineTo(cx + rad * 0.62, cy + rad * 0.25);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D9383A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.04,
    emissive: '#FFF5DF',
    emissiveIntensity: nightMode ? 0.55 : 0.04,
    dayEmissive: '#FFF5DF',
    dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF5DF',
    nightEmissiveIntensity: 0.55
  });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLARI-40 SPLIT-FLAP', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('240V AC · TERMINAL UNIT', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.32 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_solari;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_board_casing) matByName.mat_board_casing.color.set(p.casing);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_hardware) matByName.mat_board_hardware.color.set(p.hardware);
    if (matByName.mat_flap_card) matByName.mat_flap_card.color.set(p.flap);
    if (matByName.mat_plinth_rubber) matByName.mat_plinth_rubber.color.set(p.rubber);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(aHex);
      setDayEmissive(matByName.mat_status_led, aHex, 0.25);
      setNightEmissive(matByName.mat_status_led, aHex, 1.45);
    }
    if (matByName.mat_hood_lamp) {
      matByName.mat_hood_lamp.color.set(p.lamp);
      setDayEmissive(matByName.mat_hood_lamp, p.lamp, 0.12);
      setNightEmissive(matByName.mat_hood_lamp, p.lamp, 1.55);
    }
    if (matByName.mat_flight_board_decal) {
      setDayEmissive(matByName.mat_flight_board_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_flight_board_decal, '#FFF4E0', 0.68);
    }
    if (matByName.mat_station_clock_decal) {
      setDayEmissive(matByName.mat_station_clock_decal, '#FFF5DF', 0.04);
      setNightEmissive(matByName.mat_station_clock_decal, '#FFF5DF', 0.55);
    }
  });

  // 1. Primary Structural Pedestal & Floor Plinths
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.sm, 0.94));
  const rubberFootGeo = makeRoundedBox(L.plinthW + 0.018 * S, 0.022 * S, L.plinthD + 0.018 * S, 0.008 * S, 1, 2.8);
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.legClearH + 0.045 * S, L.colD, 0.018 * S, 2, L.sm));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.048 * S, 0.046 * S, L.colD + 0.048 * S, 0.010 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 8);

  const pedestalColliders = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.colSpanX;

    const foot = makeMesh(`plinth_pad_${tag}`, rubberFootGeo, matRubber);
    foot.position.set(cx, 0.011 * S, 0);
    animGroup.add(foot);
    pedestalColliders.push(foot);

    const plinth = markNamedPart(makeMesh(`pedestal_plinth_${tag}`, plinthGeo, matCasing));
    plinth.position.set(cx, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinth);
    pedestalColliders.push(plinth);

    const col = markNamedPart(makeMesh(`pedestal_column_${tag}`, colGeo, matTrim));
    col.position.set(cx, L.plinthH + L.legClearH * 0.5, 0);
    animGroup.add(col);
    pedestalColliders.push(col);

    const botCollar = makeMesh(`column_collar_bot_${tag}`, collarGeo, matHardware);
    botCollar.position.set(cx, L.plinthH + 0.032 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`column_collar_top_${tag}`, collarGeo, matHardware);
    topCollar.position.set(cx, L.boardBotY - 0.016 * S, 0);
    animGroup.add(topCollar);

    for (const bz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(cx, L.plinthH + 0.020 * S, bz * (L.plinthD * 0.36));
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `gusset_brace_${tag}`,
      [cx, L.boardBotY - 0.22 * S, 0],
      [cx - sx * 0.18 * S, L.boardBotY + 0.01 * S, 0],
      [0.022 * S, 0.022 * S],
      matCasing,
      { embed: 0.02 * S, parent: animGroup }
    );
  }
  plinthGeo.dispose(); rubberFootGeo.dispose(); colGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 - L.colW * 0.6, L.crossbarH, 0.11 * S, 0.012 * S, 2, L.sm));
  const crossbar = markNamedPart(makeMesh('pedestal_crossbar', crossbarGeo, matCasing));
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  // 2. Main Recessed Split-Flap Housing & Display Backplate
  const housingGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('board_housing', housingGeo, matCasing));
  housingMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const backplateGeo = makeRoundedBox(L.innerW, L.innerH, 0.012 * S, 0.004 * S, 1, 2.5);
  const backplateMesh = markNamedPart(makeMesh('display_backplate', backplateGeo, matFlap));
  backplateMesh.position.set(0, L.boardCenterY, L.recessBackZ + 0.006 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  mountSurfaceDecal('flight_board_display_decal', backplateMesh, matBoardDecal, [L.innerW * 0.985, L.innerH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Corner Armor Brackets, Trim Rails & Mechanical Row Dividers
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.boardD + 0.024 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const corner = makeMesh(`housing_corner_${cTag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S), 0);
      animGroup.add(corner);

      const rivet = makeMesh(`housing_rivet_${cTag}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.028 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.028 * S), L.boardD * 0.5 + 0.014 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  const rowBarGeo = makeRoundedBox(L.innerW - 0.02 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  const rowCount = 5;
  const rowBaseY = L.boardCenterY + L.innerH * 0.255;
  const rowPitchY = L.innerH * 0.144;
  for (let i = 0; i < rowCount; i++) {
    const bar = makeMesh(`split_row_divider_${i + 1}`, rowBarGeo, matTrim);
    bar.position.set(0, rowBaseY - i * rowPitchY - rowPitchY * 0.48, L.recessBackZ + 0.022 * S);
    animGroup.add(bar);
  }
  rowBarGeo.dispose();

  // 4. Hinged Mechanical Flipping Split-Flap Rows (Active Animated Joints)
  const axleGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, L.innerW * 0.26, 8);
  axleGeo.rotateZ(Math.PI * 0.5);
  const flapTileW = L.innerW * 0.24;
  const flapTileH = rowPitchY * 0.44;
  const flapTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapTileW, flapTileH, 0.006 * S, 0.002 * S, 1, 2.4));

  const flapRow1Y = rowBaseY;
  const flapRow1Pivot = markNamedPart(mountPivotAtLocal('flap_row_1_pivot', animGroup, [L.innerW * 0.28, flapRow1Y, L.recessBackZ + 0.026 * S], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 165] },
    defaultOpenRatio: openAmount
  }));
  const flapRow1Axle = makeMesh('flap_row_1_axle', axleGeo, matHardware);
  flapRow1Pivot.add(flapRow1Axle);
  const flapRow1Offset = makeOffsetGroup(flapRow1Pivot, 'flap_row_1_offset', { rot: [openAmount * 2.15, 0, 0] });
  const flapRow1Card = markNamedPart(makeMesh('flap_row_1_card', flapTileGeo, matFlap));
  flapRow1Card.position.set(0, flapTileH * 0.5, 0.004 * S);
  flapRow1Offset.add(flapRow1Card);

  const flapRow2Y = rowBaseY - 2 * rowPitchY;
  const flapRow2Pivot = markNamedPart(mountPivotAtLocal('flap_row_2_pivot', animGroup, [-L.innerW * 0.14, flapRow2Y, L.recessBackZ + 0.026 * S], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 165] },
    defaultOpenRatio: Math.max(0, openAmount - 0.15)
  }));
  const flapRow2Axle = makeMesh('flap_row_2_axle', axleGeo, matHardware);
  flapRow2Pivot.add(flapRow2Axle);
  const flapRow2Offset = makeOffsetGroup(flapRow2Pivot, 'flap_row_2_offset', { rot: [Math.max(0, openAmount - 0.15) * 1.95, 0, 0] });
  const flapRow2Card = markNamedPart(makeMesh('flap_row_2_card', flapTileGeo, matFlap));
  flapRow2Card.position.set(0, flapTileH * 0.5, 0.004 * S);
  flapRow2Offset.add(flapRow2Card);
  axleGeo.dispose(); flapTileGeo.dispose();

  // 5. Roof Crown Trim, Side Gate Badge & Manual Refresh Lever (hinge_mechanism)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.05 * S, L.crownH, L.boardD + 0.05 * S, 0.014 * S, 2, L.sm));
  const crownMesh = markNamedPart(makeMesh('board_top_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.boardTopY + L.crownH * 0.5 - 0.006 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  for (const [idx, lx] of [[1, -L.boardW * 0.36], [2, L.boardW * 0.36]]) {
    const led = makeMesh(`status_led_${idx}`, statusLedGeo, matAccentLed, false);
    led.position.set(lx, L.boardTopY + L.crownH * 0.5 - 0.006 * S, L.boardD * 0.5 + 0.022 * S);
    animGroup.add(led);
  }
  statusLedGeo.dispose();

  // Asymmetric Left (+X) Side Directional Gate Arrow Sign
  const arrowPts = [
    [0, 0.075 * S], [0.16 * S, 0.075 * S], [0.24 * S, 0], [0.16 * S, -0.075 * S], [0, -0.075 * S]
  ];
  const gateBadgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.032 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const gateBadge = markNamedPart(makeMesh('side_gate_arrow_sign', gateBadgeGeo, matHardware));
  gateBadge.position.set(L.boardW * 0.5 - 0.012 * S, L.boardCenterY + 0.24 * S, 0);
  animGroup.add(gateBadge);
  gateBadgeGeo.dispose();

  // Right (-X) Manual Test-Cycle Lever (Canonical lever_pivot)
  const bossGeo = new THREE.CylinderGeometry(0.044 * S, 0.052 * S, 0.042 * S, 12);
  bossGeo.rotateZ(Math.PI * 0.5);
  const leverBoss = makeMesh('lever_mount_boss', bossGeo, matTrim);
  leverBoss.position.set(L.leverX + 0.012 * S, L.leverY, 0);
  animGroup.add(leverBoss);
  bossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX - 0.010 * S, L.leverY, 0], {
    role: 'manual_refresh_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.95, 0, 0] });
  makeStrutBetween('lever_arm', [0, 0, 0], [-0.045 * S, 0.22 * S, 0], [0.012 * S, 0.010 * S], matHardware, {
    embed: 0.012 * S, parent: leverOffset
  });
  const knobGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_knob', knobGeo, matAccentLed));
  leverKnob.position.set(-0.045 * S, 0.225 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Optional Top Station Clock Pod & Cantilevered Hood Light (hasTopClock structure knob)
  if (L.hasTopClock) {
    const clockLatheGeo = makeLatheProfile([
      [0, 0],
      [L.rClock * 0.88, 0],
      [L.rClock, L.clockD * 0.20],
      [L.rClock, L.clockD * 0.82],
      [L.rClock * 0.92, L.clockD],
      [0, L.clockD]
    ], 24);
    clockLatheGeo.rotateX(Math.PI * 0.5);
    const clockPod = markNamedPart(makeMesh('station_clock_pod', clockLatheGeo, matCasing));
    clockPod.position.set(L.clockX, L.clockY, -L.clockD * 0.5 + 0.015 * S);
    animGroup.add(clockPod);
    clockLatheGeo.dispose();

    const clockBezelGeo = new THREE.TorusGeometry(L.rClock * 0.93, 0.013 * S, 8, 24);
    const clockBezel = makeMesh('station_clock_bezel', clockBezelGeo, matHardware);
    clockBezel.position.set(L.clockX, L.clockY, L.clockD * 0.5 + 0.015 * S);
    animGroup.add(clockBezel);
    clockBezelGeo.dispose();

    mountSurfaceDecal('station_clock_face', clockPod, matClockDecal, [L.rClock * 1.62, L.rClock * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rClock * 0.88, L.rClock * 0.88, 0.008 * S, 20);
    lensGeo.rotateX(Math.PI * 0.5);
    const clockLens = makeMesh('station_clock_lens', lensGeo, matGlass, false);
    clockLens.position.set(L.clockX, L.clockY, L.clockD * 0.5 + 0.024 * S);
    animGroup.add(clockLens);
    lensGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `clock_mount_strut_${sx > 0 ? 'l' : 'r'}`,
        [L.clockX + sx * 0.065 * S, L.boardTopY + L.crownH * 0.7, 0.01 * S],
        [L.clockX + sx * 0.055 * S, L.clockY - L.rClock * 0.82, 0.01 * S],
        [0.014 * S, 0.012 * S],
        matTrim,
        { embed: 0.018 * S, parent: animGroup }
      );
    }

    // Cantilevered Overhead Light Hood
    const hoodW = L.boardW * 0.64;
    const hoodX = L.boardW * 0.14;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.052 * S, 0.13 * S, 0.012 * S, 2, L.sm));
    const hoodMesh = markNamedPart(makeMesh('overhead_light_hood', hoodGeo, matCasing));
    hoodMesh.position.set(hoodX, L.hoodY, L.hoodZ);
    hoodMesh.rotation.x = 0.22;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const lampGeo = makeRoundedBox(hoodW * 0.88, 0.014 * S, 0.055 * S, 0.004 * S, 1, 2.2);
    const lampMesh = markNamedPart(makeMesh('overhead_lamp_strip', lampGeo, matLampStrip, false));
    lampMesh.position.set(hoodX, L.hoodY - 0.024 * S, L.hoodZ - 0.005 * S);
    lampMesh.rotation.x = 0.22;
    animGroup.add(lampMesh);
    lampGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `hood_arm_${sx > 0 ? 'l' : 'r'}`,
        [hoodX + sx * hoodW * 0.36, L.boardTopY + L.crownH * 0.6, L.boardD * 0.25],
        [hoodX + sx * hoodW * 0.36, L.hoodY, L.hoodZ - 0.03 * S],
        [0.014 * S, 0.012 * S],
        matTrim,
        { embed: 0.018 * S, parent: animGroup }
      );
    }
  }

  // 7. Back-3/4 & Top-Down Mechanical Polish (Rear Service Panel, Louvers & Power Conduit)
  const rearPanelW = L.boardW * 0.72;
  const rearPanelH = L.boardH * 0.68;
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW, rearPanelH, 0.028 * S, 0.010 * S, 1, 2.6));
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.012 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(rearPanelW * 0.78, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matCasing);
    louver.position.set(0, L.boardCenterY + 0.22 * S - i * 0.068 * S, -L.boardD * 0.5 - 0.028 * S);
    louver.rotation.x = -0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_spec_plate_decal', rearPanel, matRearPlateDecal, [0.34 * S, 0.17 * S], {
    face: '-z',
    offsetUV: [0, -0.18 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Junction Box + Conduit Tube down to Right Pedestal Plinth
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.065 * S, 0.010 * S, 1, 2.6));
  const jBox = makeMesh('rear_junction_box', jBoxGeo, matCasing);
  jBox.position.set(-L.colSpanX, L.boardBotY + 0.16 * S, -L.boardD * 0.5 - 0.032 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitPts = [
    [-L.colSpanX, L.boardBotY + 0.08 * S, -L.boardD * 0.5 - 0.032 * S],
    [-L.colSpanX, L.boardBotY - 0.04 * S, -L.colD * 0.5 - 0.032 * S],
    [-L.colSpanX, L.plinthH + 0.18 * S, -L.colD * 0.5 - 0.032 * S],
    [-L.colSpanX, L.plinthH + 0.04 * S, -L.colD * 0.5 - 0.012 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 14, 8, { profile: 'round', capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matHardware));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.crossbarY + L.crossbarH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.boardCenterY, L.boardD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(housingMesh, {
    name: 'col_board_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pedestalColliders, {
    name: 'col_board_pedestal',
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