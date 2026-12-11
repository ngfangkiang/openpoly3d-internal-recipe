// Asset: bowling_score_monitor | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bowling_score_monitor',
  name: 'Bowling Score Monitor',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'illuminated_display', 'openable_service_hatch', 'customizable_colorway'],
  sceneTags: ['bowling', 'scoreboard', 'monitor', 'arcade', 'retro', 'console', 'display'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the hinged diagnostic service lid for small props or trophies',
    interior_socket: 'Inside the top diagnostic circuit bay revealed when the service hood opens',
    cup_slot: 'Recessed drink coaster on the right side of the player scoring console',
    slot_1: 'Left-hand chalk and pencil tray on the player scoring console'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_alley',
      options: ['classic_alley', 'cosmic_neon', 'vintage_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monitorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasLaneMarquee: {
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
      label: 'Classic Alley Scorer',
      values: { colorway: 'classic_alley', accentColor: '', monitorWidth: 0.86, hasLaneMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lane Terminal',
      values: { colorway: 'classic_alley', accentColor: '', monitorWidth: 0.68, hasLaneMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Championship Dual-Lane Rig',
      values: { colorway: 'vintage_walnut', accentColor: '', monitorWidth: 1.12, hasLaneMarquee: true, openAmount: 0.2, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cosmic Bowling Night Mode',
      values: { colorway: 'cosmic_neon', accentColor: '#FF3B6B', monitorWidth: 0.92, hasLaneMarquee: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Hood Vintage Console',
      values: { colorway: 'vintage_walnut', accentColor: '#FF9E2C', monitorWidth: 1.04, hasLaneMarquee: false, openAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bowling_ball_return_rack',
    'bowling_pin_set',
    'retro_arcade_stool',
    'bowling_shoe_rental_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_alley', 'cosmic_neon', 'vintage_walnut'], 'classic_alley');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monitorWidth = clamp(options.monitorWidth, 0.68, 1.12, 0.86);
  const hasLaneMarquee = options.hasLaneMarquee !== undefined ? Boolean(options.hasLaneMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, monitorWidth, hasLaneMarquee, openAmount, nightMode, scale: scaleVal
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
    classic_alley:  { body: '#E8DFCE', trim: '#C93B4B', dark: '#343A44', metal: '#B8C4D0', glow: '#00E5FF', screenBg: '#0B1D36', bodyRough: 0.44 },
    cosmic_neon:    { body: '#2E3342', trim: '#FF3B6B', dark: '#1E222D', metal: '#8E99A8', glow: '#00E5FF', screenBg: '#120C28', bodyRough: 0.42 },
    vintage_walnut: { body: '#8B5A32', trim: '#EFE4D0', dark: '#3B2C22', metal: '#D4A24C', glow: '#FF9E2C', screenBg: '#10241A', bodyRough: 0.72 }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_alley;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.20, 2.60, 2.38);
  const footH = 0.032 * S;
  const baseW = Math.max(0.56 * S, monitorWidth * 0.72 * S);
  const baseH = 0.095 * S;
  const baseD = 0.56 * S;
  const pedW = 0.24 * S;
  const pedH = 1.06 * S;
  const pedD = 0.22 * S;
  const pedZ = -0.05 * S;
  const consoleY = footH + baseH + 0.78 * S;
  const consoleW = Math.max(0.62 * S, monitorWidth * 0.80 * S);
  const consoleH = 0.12 * S;
  const consoleD = 0.34 * S;
  const consoleZ = 0.16 * S;
  const monW = monitorWidth * S;
  const monH = 0.52 * S;
  const monD = 0.38 * S;
  const monY = footH + baseH + pedH + monH * 0.44;
  const monZ = -0.02 * S;
  const monTopY = monY + monH * 0.5;
  const lidW = monW * 0.70;
  const lidD = monD * 0.56;
  const lidThick = 0.036 * S;
  const lidHingeY = monTopY + 0.008 * S;
  const lidHingeZ = monZ - monD * 0.34;
  const marqueeW = monW * 0.86;
  const marqueeH = 0.19 * S;
  const marqueeD = 0.085 * S;
  const marqueeY = monTopY + lidD + marqueeH * 0.5 + 0.06 * S;
  const marqueeZ = monZ - 0.02 * S;

  const L = strictLayout({
    S, smooth, footH, baseW, baseH, baseD,
    pedW, pedH, pedD, pedZ,
    consoleY, consoleW, consoleH, consoleD, consoleZ,
    monW, monH, monD, monY, monZ, monTopY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    marqueeW, marqueeH, marqueeD, marqueeY, marqueeZ
  });

  const matBody = makeMat('mat_monitor_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: 0.04,
    microTexture: true, microKind: colorway === 'vintage_walnut' ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_monitor_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06
  });
  const matDark = makeMat('mat_monitor_dark', 'stone_mineral', {
    color: pal.dark, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_monitor_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_monitor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBtnRed = makeMat('mat_btn_red', 'cloth_accent', {
    color: '#D93848', roughness: 0.36, metalness: 0.05
  });
  const matBtnAmber = makeMat('mat_btn_amber', 'cloth_accent', {
    color: '#F2A93B', roughness: 0.36, metalness: 0.05
  });
  const matBtnTeal = makeMat('mat_btn_teal', 'cloth_accent', {
    color: '#2FB5A8', roughness: 0.36, metalness: 0.05
  });
  const matPcb = makeMat('mat_diag_pcb', 'secondary_trim', {
    color: '#1F5C3A', roughness: 0.54, metalness: 0.18
  });

  const matScoreScreen = makeCanvasDecal('mat_score_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#18365E';
    ctx2d.fillRect(14, 12, w - 28, 36);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('STRIKE ZONE • LANE 07', 24, 37, 290);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('FRAME 10', w - 24, 37, 130);

    const gridX = 18;
    const gridY = 58;
    const cellW = 47.6;
    const cellH = 66;
    const marks = [
      ['', 'X'], ['9', '/'], ['', 'X'], ['', 'X'], ['8', '1'],
      ['', 'X'], ['7', '/'], ['', 'X'], ['', 'X'], ['X', 'X']
    ];
    const totals = ['20', '40', '68', '87', '96', '116', '136', '166', '196', '225'];

    for (let i = 0; i < 10; i++) {
      const cx = gridX + i * cellW;
      ctx2d.strokeStyle = '#3B6DA8';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(cx, gridY, cellW, cellH);
      ctx2d.fillStyle = '#102744';
      ctx2d.fillRect(cx + 1, gridY + 1, cellW - 2, 18);

      ctx2d.fillStyle = '#8FD3F4';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(String(i + 1), cx + cellW * 0.5, gridY + 14, cellW - 6);

      ctx2d.strokeRect(cx + cellW * 0.48, gridY + 18, cellW * 0.52, 22);
      ctx2d.fillStyle = marks[i][1] === 'X' ? '#FF9E2C' : '#FFFFFF';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(marks[i][0], cx + cellW * 0.24, gridY + 34, cellW * 0.44);
      ctx2d.fillText(marks[i][1], cx + cellW * 0.74, gridY + 34, cellW * 0.46);

      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText(totals[i], cx + cellW * 0.5, gridY + 59, cellW - 6);
    }

    ctx2d.fillStyle = '#163254';
    ctx2d.fillRect(18, 138, 340, 44);
    ctx2d.fillStyle = '#0E223B';
    ctx2d.fillRect(18, 188, 340, 44);

    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('P1  ALEX', 30, 167, 180);
    ctx2d.fillStyle = '#A8C4E0';
    ctx2d.fillText('P2  MAYA', 30, 217, 180);

    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('225', 344, 168, 90);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillText('198', 344, 218, 90);

    ctx2d.fillStyle = '#122845';
    ctx2d.fillRect(370, 138, 124, 94);
    ctx2d.strokeStyle = '#3B6DA8';
    ctx2d.strokeRect(370, 138, 124, 94);
    const pinRows = [[432, 214], [418, 196], [446, 196], [404, 178], [432, 178], [460, 178], [390, 160], [418, 160], [446, 160], [474, 160]];
    for (let pi = 0; pi < pinRows.length; pi++) {
      ctx2d.fillStyle = pi === 0 || pi === 4 ? '#FF9E2C' : '#E8F4FF';
      ctx2d.beginPath();
      ctx2d.arc(pinRows[pi][0], pinRows[pi][1], 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A2233';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(10, 10, w - 20, 14);
    ctx2d.fillRect(10, h - 24, w - 20, 14);
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LANE 07', w * 0.5, h * 0.67, w - 80);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#FFF2D6', emissiveIntensity: nightMode ? 0.92 : 0.22,
    dayEmissive: '#FFF2D6', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFF2D6', nightEmissiveIntensity: 0.92
  });

  const matRearBadge = makeCanvasDecal('mat_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACCUSCORE BS-700', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#C8D4E2';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('120V AC • 60HZ • LANE CTRL', w * 0.5, 82, w - 36);
    ctx2d.fillStyle = '#E04848';
    ctx2d.fillRect(36, 98, w - 72, 10);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_alley;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_monitor_body) {
      matByName.mat_monitor_body.color.set(p.body);
      setBasePbr(matByName.mat_monitor_body, { roughness: p.bodyRough });
    }
    if (matByName.mat_monitor_trim) matByName.mat_monitor_trim.color.set(p.trim);
    if (matByName.mat_monitor_dark) matByName.mat_monitor_dark.color.set(p.dark);
    if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
    if (matByName.mat_monitor_glow) {
      matByName.mat_monitor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_monitor_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_monitor_glow, gHex, 1.35);
    }
    if (matByName.mat_score_screen) {
      setDayEmissive(matByName.mat_score_screen, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_score_screen, '#FFFFFF', 0.95);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF2D6', 0.22);
      setNightEmissive(matByName.mat_marquee_decal, '#FFF2D6', 0.92);
    }
  });

  // 1. Floor Base Plinth, Leveling Feet & Collar
  const pedestalGroup = makeGroup('pedestal_assembly');
  animGroup.add(pedestalGroup);

  const rFoot = 0.042 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH * 0.65], [rFoot * 0.72, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`monitor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.07 * S), 0, sz * (L.baseD * 0.5 - 0.07 * S));
      pedestalGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 });
  const baseMesh = markNamedPart(makeMesh('monitor_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  pedestalGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.09 * S, 0.042 * S, L.pedD + 0.09 * S, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 0.92 }));
  const collarMesh = makeMesh('monitor_base_collar', collarGeo, matMetal);
  collarMesh.position.set(0, L.footH + L.baseH + 0.016 * S, L.pedZ);
  pedestalGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Central Pedestal Column, Twin Structural Arms & Rear Cable Management
  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.022 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const pedMesh = markNamedPart(makeMesh('monitor_pedestal', pedGeo, matDark));
  pedMesh.position.set(0, L.footH + L.baseH + L.pedH * 0.5, L.pedZ);
  pedestalGroup.add(pedMesh);
  pedGeo.dispose();

  const stripeGeo = makeRoundedBox(L.pedW + 0.016 * S, 0.036 * S, L.pedD + 0.016 * S, 0.008 * S, 1, 2.5);
  for (const [si, sy] of [0.28, 0.58].entries()) {
    const stripe = makeMesh(`pedestal_trim_band_${si + 1}`, stripeGeo, matTrim);
    stripe.position.set(0, L.footH + L.baseH + L.pedH * sy, L.pedZ);
    pedestalGroup.add(stripe);
  }
  stripeGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideStrut = makeStrutBetween(
      `pedestal_side_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.baseW * 0.36), L.footH + L.baseH * 0.85, L.pedZ + 0.02 * S],
      [sx * (L.monW * 0.34), L.monY - L.monH * 0.44, L.monZ],
      [0.024 * S, 0.020 * S],
      matMetal,
      { embed: 0.022 * S, radialSeg: 10, parent: pedestalGroup }
    );
    sideStrut.castShadow = true;
  }

  const rCable = 0.018 * S;
  const cableGeo = makeTaperedTube([
    [0.055 * S, L.footH + L.baseH * 0.82, L.pedZ - L.pedD * 0.48],
    [0.075 * S, L.footH + L.baseH + L.pedH * 0.30, L.pedZ - L.pedD * 0.72],
    [0.045 * S, L.footH + L.baseH + L.pedH * 0.68, L.pedZ - L.pedD * 0.68],
    [0.050 * S, L.monY - L.monH * 0.20, L.monZ - L.monD * 0.46]
  ], rCable, 18, 8);
  const cableMesh = makeMesh('monitor_rear_conduit', cableGeo, matDark);
  pedestalGroup.add(cableMesh);
  cableGeo.dispose();

  // 3. Player Scoring Console Desk, Keypad & Trays
  const consoleGroup = makeGroup('console_desk_group');
  consoleGroup.position.set(0, L.consoleY, L.consoleZ);
  consoleGroup.rotation.x = 0.22;
  animGroup.add(consoleGroup);

  const consoleDeckGeo = makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.020 * S, { segments: 2, smoothness: L.smooth, taper: 0.96 });
  const consoleDeck = markNamedPart(makeMesh('console_deck', consoleDeckGeo, matBody));
  consoleGroup.add(consoleDeck);
  consoleDeckGeo.dispose();

  const consoleBracket = makeStrutBetween(
    'console_support_brace',
    [0, L.consoleY - 0.24 * S, L.pedZ + L.pedD * 0.35],
    [0, L.consoleY - 0.03 * S, L.consoleZ + 0.04 * S],
    [0.032 * S, 0.028 * S],
    matMetal,
    { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
  );
  consoleBracket.castShadow = true;

  const keyWellW = L.consoleW * 0.50;
  const keyWellD = L.consoleD * 0.68;
  const keyWellGeo = makeRecessedPanel(keyWellW, 0.032 * S, keyWellD, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const keyWell = makeMesh('console_keypad_well', keyWellGeo, matDark);
  keyWell.position.set(-L.consoleW * 0.05, L.consoleH * 0.5 + 0.004 * S, 0.01 * S);
  consoleGroup.add(keyWell);
  keyWellGeo.dispose();

  const btnGeo = makeRoundedBox(0.040 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.5);
  const btnMats = [matBtnTeal, matBtnTeal, matBtnAmber, matBtnRed];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const btn = makeMesh(`console_key_${row + 1}_${col + 1}`, btnGeo, btnMats[col]);
      btn.position.set(
        -L.consoleW * 0.05 + (col - 1.5) * 0.056 * S,
        L.consoleH * 0.5 + 0.014 * S,
        (row - 0.5) * 0.054 * S + 0.01 * S
      );
      consoleGroup.add(btn);
    }
  }
  btnGeo.dispose();

  const rTrackball = 0.034 * S;
  const trackBaseGeo = makeLatheProfile([[0, 0], [rTrackball * 1.25, 0], [rTrackball * 1.15, 0.018 * S], [0, 0.018 * S]], 14);
  const trackBase = makeMesh('console_trackball_ring', trackBaseGeo, matMetal);
  trackBase.position.set(L.consoleW * 0.25, L.consoleH * 0.5 - 0.002 * S, -0.04 * S);
  consoleGroup.add(trackBase);
  trackBaseGeo.dispose();

  const trackBallGeo = new THREE.SphereGeometry(rTrackball, 12, 10);
  const trackBall = markNamedPart(makeMesh('console_trackball', trackBallGeo, matTrim));
  trackBall.position.set(L.consoleW * 0.25, L.consoleH * 0.5 + 0.012 * S, -0.04 * S);
  consoleGroup.add(trackBall);
  trackBallGeo.dispose();

  const rCoaster = 0.048 * S;
  const coasterGeo = makeLatheProfile([
    [rCoaster * 0.78, 0], [rCoaster, 0], [rCoaster, 0.022 * S],
    [rCoaster * 0.82, 0.022 * S], [rCoaster * 0.82, 0.008 * S], [0, 0.008 * S], [0, 0]
  ], 16);
  const coasterMesh = makeMesh('console_cup_coaster', coasterGeo, matMetal);
  coasterMesh.position.set(L.consoleW * 0.36, L.consoleH * 0.5 - 0.002 * S, 0.06 * S);
  consoleGroup.add(coasterMesh);
  coasterGeo.dispose();

  const trayGeo = makeRecessedPanel(0.11 * S, 0.024 * S, 0.16 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const trayMesh = makeMesh('console_chalk_tray', trayGeo, matTrim);
  trayMesh.position.set(-L.consoleW * 0.38, L.consoleH * 0.5 + 0.004 * S, 0.01 * S);
  consoleGroup.add(trayMesh);
  trayGeo.dispose();

  // 4. Main CRT/LED Scoreboard Monitor Housing, Recessed Screen & Rear Detail
  const monitorGroup = makeGroup('monitor_head_group');
  monitorGroup.position.set(0, L.monY, L.monZ);
  animGroup.add(monitorGroup);

  const monBezelBorder = 0.056 * S;
  const monRecessDepth = 0.046 * S;
  const monHousingGeo = makeRecessedPanel(L.monW, L.monH, L.monD, monBezelBorder, monRecessDepth, 0.020 * S, { upAxis: '+z' });
  const monHousing = markNamedPart(makeMesh('monitor_housing', monHousingGeo, matBody));
  monitorGroup.add(monHousing);
  monHousingGeo.dispose();

  const screenW = L.monW - monBezelBorder * 2 - 0.016 * S;
  const screenH = L.monH - monBezelBorder * 2 - 0.016 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.016 * S, 0.004 * S, 1, 2.6);
  const screenBack = markNamedPart(makeMesh('monitor_screen_backing', screenBackGeo, matDark, false));
  screenBack.position.set(0, 0, L.monD * 0.5 - monRecessDepth + 0.008 * S);
  monitorGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('monitor_score_screen', screenBack, matScoreScreen, [screenW * 0.96, screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: monitorGroup
  });

  const glassGeo = makeRoundedBox(screenW * 0.99, screenH * 0.99, 0.008 * S, 0.003 * S, 1, 2.5);
  const glassPane = makeMesh('monitor_screen_glass', glassGeo, matGlass, false);
  glassPane.position.set(0, 0, L.monD * 0.5 - 0.014 * S);
  monitorGroup.add(glassPane);
  glassGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW + 0.018 * S, 0.032 * S, L.monD * 0.72, 0.010 * S, 1, 2.6));
  const chinTrim = makeMesh('monitor_chin_trim', trimBarGeo, matTrim);
  chinTrim.position.set(0, -L.monH * 0.5 + 0.014 * S, 0.015 * S);
  monitorGroup.add(chinTrim);
  trimBarGeo.dispose();

  const neonStripGeo = makeRoundedBox(0.018 * S, L.monH * 0.66, 0.022 * S, 0.006 * S, 1, 2.5);
  const spkPodGeo = makeRecessedPanel(0.042 * S, 0.22 * S, 0.16 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' });
  const spkPodGeoL = makeRecessedPanel(0.042 * S, 0.22 * S, 0.16 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' });
  for (const sx of [-1, 1]) {
    const neonBar = makeMesh(`monitor_neon_strip_${sx > 0 ? 'l' : 'r'}`, neonStripGeo, matGlow, false);
    neonBar.position.set(sx * (L.monW * 0.5 + 0.006 * S), 0, L.monD * 0.28);
    monitorGroup.add(neonBar);

    const spkPod = makeMesh(`monitor_speaker_pod_${sx > 0 ? 'l' : 'r'}`, sx > 0 ? spkPodGeo : spkPodGeoL, matDark);
    spkPod.position.set(sx * (L.monW * 0.5 + 0.014 * S), -0.02 * S, -0.02 * S);
    monitorGroup.add(spkPod);
  }
  neonStripGeo.dispose(); spkPodGeo.dispose(); spkPodGeoL.dispose();

  // Rear Vent & Serial Plate for Back-3/4 Polish
  const rearVentGeo = makeRecessedPanel(L.monW * 0.56, L.monH * 0.42, 0.032 * S, 0.024 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = makeMesh('monitor_rear_vent', rearVentGeo, matDark);
  rearVent.position.set(0, 0.06 * S, -L.monD * 0.5 - 0.004 * S);
  monitorGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.monW * 0.46, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`monitor_rear_louver_${li + 1}`, louverGeo, matMetal);
    louver.position.set(0, 0.11 * S - li * 0.036 * S, -L.monD * 0.5 - 0.008 * S);
    monitorGroup.add(louver);
  }
  louverGeo.dispose();

  const rearPlateGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const rearPlate = makeMesh('monitor_rear_plate', rearPlateGeo, matMetal);
  rearPlate.position.set(0, -L.monH * 0.28, -L.monD * 0.5 - 0.006 * S);
  monitorGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('monitor_rear_serial_decal', rearPlate, matRearBadge, [0.22 * S, 0.095 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: monitorGroup
  });

  // 5. Recessed Top Diagnostic Bay & Hinged Service Hood (lid_pivot at Z <= baseCenter.z)
  const bayGeo = makeRecessedPanel(L.lidW - 0.02 * S, 0.054 * S, L.lidD - 0.02 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' });
  const diagBay = markNamedPart(makeMesh('monitor_diag_bay', bayGeo, matDark));
  diagBay.position.set(0, L.monTopY - 0.018 * S, L.lidHingeZ + L.lidD * 0.5);
  animGroup.add(diagBay);
  bayGeo.dispose();

  const pcbGeo = makeRoundedBox(L.lidW - 0.09 * S, 0.012 * S, L.lidD - 0.09 * S, 0.003 * S, 1, 2.5);
  const pcbMesh = makeMesh('monitor_diag_pcb', pcbGeo, matPcb);
  pcbMesh.position.set(0, L.monTopY - 0.022 * S, L.lidHingeZ + L.lidD * 0.5);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const rTube = 0.016 * S;
  const tubeGeo = makeLatheProfile([[0, 0], [rTube, 0], [rTube, 0.036 * S], [rTube * 0.65, 0.044 * S], [0, 0.046 * S]], 10);
  for (const [ti, tx] of [-0.09 * S, 0, 0.09 * S].entries()) {
    const tube = makeMesh(`monitor_diag_tube_${ti + 1}`, tubeGeo, matGlow, false);
    tube.position.set(tx, L.monTopY - 0.018 * S, L.lidHingeZ + L.lidD * 0.5);
    animGroup.add(tube);
  }
  tubeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.010 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 }));
  const lidMesh = markNamedPart(makeMesh('monitor_service_lid', lidGeo, matTrim));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  const lidClasp = makeMesh('monitor_lid_handle', claspGeo, matMetal);
  lidClasp.position.set(0, L.lidThick * 0.55, L.lidD + 0.008 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.046 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * L.lidW * 0.34, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Optional Overhead Lane Number Marquee & Stylized Bowling Pin Finials
  const marqueeGroup = makeGroup('lane_marquee_group');
  animGroup.add(marqueeGroup);

  if (hasLaneMarquee) {
    const armX = L.monW * 0.5 - 0.032 * S;
    for (const sx of [-1, 1]) {
      const riser = makeStrutBetween(
        `marquee_riser_${sx > 0 ? 'l' : 'r'}`,
        [sx * armX, L.monTopY - 0.01 * S, L.marqueeZ],
        [sx * (L.marqueeW * 0.44), L.marqueeY - L.marqueeH * 0.42, L.marqueeZ],
        [0.022 * S, 0.018 * S],
        matMetal,
        { embed: 0.020 * S, radialSeg: 10, parent: marqueeGroup }
      );
      riser.castShadow = true;
    }

    const mqGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.022 * S, 0.018 * S, 0.012 * S, { upAxis: '+z' });
    const mqMesh = markNamedPart(makeMesh('lane_marquee_housing', mqGeo, matTrim));
    mqMesh.position.set(0, L.marqueeY, L.marqueeZ);
    marqueeGroup.add(mqMesh);
    mqGeo.dispose();

    const mqBackGeo = makeRoundedBox(L.marqueeW - 0.048 * S, L.marqueeH - 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const mqBack = makeMesh('lane_marquee_backing', mqBackGeo, matDark, false);
    mqBack.position.set(0, L.marqueeY, L.marqueeZ + L.marqueeD * 0.5 - 0.014 * S);
    marqueeGroup.add(mqBack);
    mqBackGeo.dispose();

    mountSurfaceDecal('lane_marquee_banner', mqBack, matMarqueeDecal, [L.marqueeW - 0.056 * S, L.marqueeH - 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: marqueeGroup
    });

    const rPin = 0.030 * S;
    const pinGeo = makeLatheProfile([
      [0, 0], [rPin * 0.65, 0], [rPin, 0.045 * S], [rPin * 0.92, 0.080 * S],
      [rPin * 0.42, 0.118 * S], [rPin * 0.46, 0.138 * S], [rPin * 0.62, 0.165 * S],
      [rPin * 0.48, 0.185 * S], [0, 0.194 * S]
    ], 14);
    const pinStripeGeo = new THREE.TorusGeometry(rPin * 0.45, 0.005 * S, 6, 12);
    for (const sx of [-1, 1]) {
      const pinMesh = makeMesh(`marquee_pin_finial_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBody);
      pinMesh.position.set(sx * (L.marqueeW * 0.36), L.marqueeY + L.marqueeH * 0.5 - 0.008 * S, L.marqueeZ);
      pinMesh.rotation.z = -sx * 0.10;
      marqueeGroup.add(pinMesh);

      const pinStripe = makeMesh(`marquee_pin_ring_${sx > 0 ? 'l' : 'r'}`, pinStripeGeo, matBtnRed);
      pinStripe.rotation.x = Math.PI / 2;
      pinStripe.position.set(sx * (L.marqueeW * 0.36) + sx * 0.012 * S, L.marqueeY + L.marqueeH * 0.5 + 0.114 * S, L.marqueeZ);
      marqueeGroup.add(pinStripe);
    }
    pinGeo.dispose(); pinStripeGeo.dispose();
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.monTopY - 0.012 * S, L.lidHingeZ + L.lidD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('cup_slot', consoleGroup, [L.consoleW * 0.36, L.consoleH * 0.5 + 0.010 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', consoleGroup, [-L.consoleW * 0.38, L.consoleH * 0.5 + 0.012 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([pedestalGroup, consoleGroup], {
    name: 'col_monitor_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hasLaneMarquee ? [monitorGroup, marqueeGroup] : monitorGroup, {
    name: 'col_monitor_head',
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