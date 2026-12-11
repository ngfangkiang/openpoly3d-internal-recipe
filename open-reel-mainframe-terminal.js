// Asset: open_reel_mainframe_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (glass bay door + spinning reels + breaker lever)

export const meta = {
  id: 'open_reel_mainframe_terminal',
  name: 'Open-Reel Magnetic Tape Mainframe Terminal',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_console', 'customizable_colorway'],
  sceneTags: ['retro', 'mainframe', 'tape_drive', 'terminal', 'computer', 'crt', 'lab', 'vintage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper magnetic tape drive bay for diagnostic tools or tape cartridges',
    top_stack: 'Top cabinet crown for stacking indicator lamps, folders, or small lab props',
    slot_1: 'Right operator console deck surface for punch-card decks, manuals, or mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ibm_blue',
      options: ['ibm_blue', 'warm_beige', 'sage_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.16,
      step: 0.04
    },
    hasTelemetryPod: {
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
      label: 'Classic Blue Mainframe',
      values: { colorway: 'ibm_blue', accentColor: '', cabinetWidth: 0.96, hasTelemetryPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Beige Tape Unit',
      values: { colorway: 'warm_beige', accentColor: '', cabinetWidth: 0.80, hasTelemetryPod: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Sage Supercomputer',
      values: { colorway: 'sage_lab', accentColor: '', cabinetWidth: 1.16, hasTelemetryPod: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Diagnostic',
      values: { colorway: 'ibm_blue', accentColor: '#00E5FF', cabinetWidth: 1.00, hasTelemetryPod: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Console Variant',
      values: { colorway: 'warm_beige', accentColor: '#FF9E2C', cabinetWidth: 1.08, hasTelemetryPod: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'magnetic_tape_reel_rack',
    'punch_card_reader_desk',
    'retro_crt_oscilloscope',
    'server_room_cable_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, attachCenteredSpinMesh,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ibm_blue', 'warm_beige', 'sage_lab'], 'ibm_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.80, 1.16, 0.96);
  const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTelemetryPod, openAmount, nightMode, scale: scaleVal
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
    ibm_blue:   { body: '#3B6E9C', panel: '#D8DDE2', trim: '#2E3540', reel: '#C9D3DC', accent: '#00E5FF', phosphor: '#38FF8C', key: '#E6DEC8' },
    warm_beige: { body: '#CBBFA8', panel: '#E6DFD1', trim: '#3B3530', reel: '#D6C4A4', accent: '#FF9E2C', phosphor: '#FFB84D', key: '#5A524A' },
    sage_lab:   { body: '#567867', panel: '#D2DBD4', trim: '#2C3532', reel: '#C2CDD0', accent: '#4CE0B3', phosphor: '#66FF99', key: '#E8E3D5' }
  };
  const pal = PALETTES[colorway] || PALETTES.ibm_blue;
  const ledHex = resolveHex(accentColor, pal.accent);
  const crtHex = resolveHex(accentColor, pal.phosphor);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.64 * S;
  const footH = 0.048 * S;
  const plinthH = 0.085 * S;
  const lowerH = 0.72 * S;
  const consoleY = footH + plinthH + lowerH;
  const upperH = 0.86 * S;
  const crownH = 0.068 * S;
  const totalCabH = consoleY + upperH + crownH;
  const frontZ = cabD * 0.5;
  const rearZ = -cabD * 0.5;
  const deskD = 0.34 * S;
  const deskThick = 0.062 * S;
  const bayW = cabW - 0.088 * S;
  const bayH = 0.54 * S;
  const bayDepth = 0.16 * S;
  const bayCenterY = consoleY + 0.53 * S;
  const rReel = Math.min(0.155 * S, bayW * 0.215);
  const reelOffsetX = bayW * 0.255;
  const reelCenterY = bayCenterY + 0.055 * S;
  const reelZ = frontZ - bayDepth * 0.55;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, consoleY, upperH, crownH, totalCabH,
    frontZ, rearZ, deskD, deskThick, bayW, bayH, bayDepth, bayCenterY,
    rReel, reelOffsetX, reelCenterY, reelZ, smooth, hasTelemetryPod
  });

  const matBody = makeMat('mat_mainframe_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12, microTexture: true, microKind: 'panel_lines'
  });
  const matPanel = makeMat('mat_mainframe_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.52, metalness: 0.08
  });
  const matTrim = makeMat('mat_mainframe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.10, microTexture: true, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_mainframe_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_mainframe_chrome', 'metal_hardware', {
    color: '#BCC6D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_mainframe_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matKeycap = makeMat('mat_mainframe_keycap', 'cloth_accent', {
    color: pal.key, roughness: 0.58, metalness: 0.04
  });
  const matReelHub = makeMat('mat_tape_reel_hub', 'metal_hardware', {
    color: pal.reel, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.85, aoAxis: 'radial_z'
  });
  const matTapePack = makeMat('mat_tape_pack', 'secondary_trim', {
    color: '#342720', roughness: 0.36, metalness: 0.16, aoAxis: 'radial_z'
  });
  const matTapeRibbon = makeMat('mat_tape_ribbon', 'secondary_trim', {
    color: '#2B211B', roughness: 0.38, metalness: 0.14
  });
  const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: '#FF5A36', roughness: 0.12, metalness: 0.12,
    emissive: '#FF5A36', emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: '#FF5A36', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF5A36', nightEmissiveIntensity: 1.50
  });

  const matCrtDecal = makeCanvasDecal('mat_crt_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091A12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(80, 255, 160, 0.14)';
    ctx2d.lineWidth = 2;
    for (let y = 12; y < h; y += 16) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = crtHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = crtHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SYS/70 TAPE OS v2.4', 32, 62, w - 64);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('UNIT 01: READY [9-TRK]', 32, 108, w - 64);
    ctx2d.fillText('REEL-A : 1600 BPI OK', 32, 146, w - 64);
    ctx2d.fillText('REEL-B : SYNC LOCKED', 32, 184, w - 64);
    ctx2d.fillText('MEM    : 064K CORE', 32, 222, w - 64);
    ctx2d.fillStyle = crtHex;
    ctx2d.fillRect(32, 260, w - 96, 18);
    ctx2d.fillStyle = '#091A12';
    ctx2d.fillRect(36, 264, w - 160, 10);
    ctx2d.fillStyle = crtHex;
    ctx2d.fillText('> LOAD TAPE_04.BIN_', 32, 324, w - 64);
  }, {
    width: 512, height: 384, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: crtHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: crtHex, dayEmissiveIntensity: 0.32,
    nightEmissive: crtHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBlinkenDecal = makeCanvasDecal('mat_blinken_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ADDR BUS   DATA REG   PARITY', 22, 34, w - 44);
    const cols = 12;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = 30 + c * 39;
        const cy = 68 + r * 44;
        const lit = ((r * 7 + c * 5) % 3) === 0;
        ctx2d.fillStyle = lit ? (c % 4 === 0 ? '#FF5A36' : ledHex) : '#39424E';
        ctx2d.fillRect(cx - 10, cy - 8, 20, 16);
      }
    }
  }, {
    width: 512, height: 144, roughness: 0.30, metalness: 0.12, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_vu_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EAD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.54, w * 0.30, -Math.PI * 0.32, -Math.PI * 0.12);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 6; i++) {
      const a = -Math.PI * 0.85 + (i / 6) * Math.PI * 0.70;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.25, h * 0.54 + Math.sin(a) * w * 0.25);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.54 + Math.sin(a) * w * 0.34);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.62);
    ctx2d.lineTo(w * 0.66, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', w * 0.5, h * 0.80, w * 0.5);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.08, clipCircle: true });

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D0D8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF2';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MODEL MT-740 MAINFRAME', 20, 44, w - 40);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V AC 3-PHASE  60HZ', 20, 78, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', 20, 108, w - 40);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ibm_blue;
    const lHex = rHex(applied.accentColor, p.accent);
    const cHex = rHex(applied.accentColor, p.phosphor);
    if (matByName.mat_mainframe_body) matByName.mat_mainframe_body.color.set(p.body);
    if (matByName.mat_mainframe_panel) matByName.mat_mainframe_panel.color.set(p.panel);
    if (matByName.mat_mainframe_trim) matByName.mat_mainframe_trim.color.set(p.trim);
    if (matByName.mat_mainframe_keycap) matByName.mat_mainframe_keycap.color.set(p.key);
    if (matByName.mat_tape_reel_hub) matByName.mat_tape_reel_hub.color.set(p.reel);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.28);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
    if (matByName.mat_beacon_lens) {
      setDayEmissive(matByName.mat_beacon_lens, '#FF5A36', 0.22);
      setNightEmissive(matByName.mat_beacon_lens, '#FF5A36', 1.50);
    }
    if (matByName.mat_crt_screen_decal) {
      setDayEmissive(matByName.mat_crt_screen_decal, cHex, 0.32);
      setNightEmissive(matByName.mat_crt_screen_decal, cHex, 1.15);
    }
    if (matByName.mat_blinken_panel_decal) {
      setDayEmissive(matByName.mat_blinken_panel_decal, lHex, 0.18);
      setNightEmissive(matByName.mat_blinken_panel_decal, lHex, 0.85);
    }
  });

  // 1. Leveling Feet & Plinth Base
  const rFoot = 0.044 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.35],
    [rFoot * 0.62, L.footH * 0.65], [rFoot * 0.62, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`mainframe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036 * S, L.plinthH, L.cabD - 0.036 * S, 0.014 * S, { segments: 2, smoothness: L.smooth }));
  const plinthMesh = markNamedPart(makeMesh('mainframe_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Mainframe Cabinet + Recessed Front Intake Louvers
  const lowerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 0.985 }));
  const lowerBody = markNamedPart(makeMesh('mainframe_lower_cabinet', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.footH + L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const louverFrameGeo = makeRecessedPanel(L.cabW * 0.80, L.lowerH * 0.70, 0.055 * S, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' });
  const louverFrame = makeMesh('lower_vent_frame', louverFrameGeo, matTrim);
  louverFrame.position.set(0, L.footH + L.plinthH + L.lowerH * 0.46, L.frontZ - 0.008 * S);
  animGroup.add(louverFrame);
  louverFrameGeo.dispose();

  const slatGeo = makeRoundedBox(L.cabW * 0.72, 0.018 * S, 0.022 * S, 0.005 * S, { segments: 1, smoothness: 2.6 });
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`lower_louver_slat_${i + 1}`, slatGeo, matChrome);
    slat.position.set(0, L.footH + L.plinthH + L.lowerH * (0.24 + i * 0.088), L.frontZ + 0.006 * S);
    slat.rotation.x = 0.24;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 3. Upper Mainframe Cabinet + Recessed Hollow Tape Drive Bay
  const upperCoreD = L.cabD - L.bayDepth + 0.02 * S;
  const upperCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.upperH, upperCoreD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 0.975 }));
  const upperCore = markNamedPart(makeMesh('mainframe_upper_cabinet', upperCoreGeo, matBody));
  upperCore.position.set(0, L.consoleY + L.upperH * 0.5, L.rearZ + upperCoreD * 0.5);
  animGroup.add(upperCore);
  upperCoreGeo.dispose();

  const bayShellGeo = makeRecessedPanel(L.cabW - 0.016 * S, L.bayH + 0.068 * S, L.bayDepth + 0.024 * S, 0.038 * S, L.bayDepth, 0.014 * S, { upAxis: '+z' });
  const bayShell = markNamedPart(makeMesh('tape_drive_bay_housing', bayShellGeo, matPanel));
  bayShell.position.set(0, L.bayCenterY, L.frontZ - (L.bayDepth + 0.024 * S) * 0.5);
  animGroup.add(bayShell);
  bayShellGeo.dispose();

  const bayBackGeo = makeRoundedBox(L.bayW - 0.014 * S, L.bayH - 0.012 * S, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.6 });
  const bayBack = makeMesh('tape_bay_backplate', bayBackGeo, matTrim);
  bayBack.position.set(0, L.bayCenterY, L.frontZ - L.bayDepth + 0.012 * S);
  animGroup.add(bayBack);
  bayBackGeo.dispose();

  // Status Register Strip below the Tape Bay
  const blinkenH = 0.175 * S;
  const blinkenY = L.consoleY + 0.145 * S;
  const blinkenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.032 * S, blinkenH, L.bayDepth + 0.014 * S, 0.014 * S, { segments: 2, smoothness: L.smooth }));
  const blinkenBox = markNamedPart(makeMesh('register_status_panel', blinkenGeo, matTrim));
  blinkenBox.position.set(0, blinkenY, L.frontZ - (L.bayDepth + 0.014 * S) * 0.5);
  animGroup.add(blinkenBox);
  blinkenGeo.dispose();

  mountSurfaceDecal('blinken_register_decal', blinkenBox, matBlinkenDecal, [L.cabW * 0.84, blinkenH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Spinning Open-Reel Magnetic Tape Spools (Zeroed Rotary Pivots + radial_z AO)
  const buildTapeReel = (sideTag, xPos) => {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${sideTag}_pivot`, animGroup, [xPos, L.reelCenterY, L.reelZ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: sideTag === 'l' ? 24 : -24, spinAxis: 'z' }
    }));
    const reelCluster = makeGroup(`reel_${sideTag}_cluster`);

    const flangeGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rReel, -0.022 * S], [L.rReel, -0.013 * S],
      [L.rReel * 0.34, -0.013 * S], [L.rReel * 0.34, 0.013 * S],
      [L.rReel, 0.013 * S], [L.rReel, 0.022 * S], [0, 0.022 * S]
    ], 24);
    flangeGeo.rotateX(Math.PI * 0.5);
    const flangeMesh = makeMesh(`reel_${sideTag}_flange`, flangeGeo, matReelHub);
    reelCluster.add(flangeMesh);
    flangeGeo.dispose();

    const packR = sideTag === 'l' ? L.rReel * 0.84 : L.rReel * 0.68;
    const packGeo = makeLatheProfile([
      [0, -0.012 * S], [packR, -0.012 * S], [packR, 0.012 * S], [0, 0.012 * S]
    ], 24);
    packGeo.rotateX(Math.PI * 0.5);
    const packMesh = makeMesh(`reel_${sideTag}_tape_pack`, packGeo, matTapePack);
    reelCluster.add(packMesh);
    packGeo.dispose();

    const hubCapGeo = makeLatheProfile([
      [0, 0.018 * S], [L.rReel * 0.30, 0.018 * S], [L.rReel * 0.24, 0.044 * S],
      [L.rReel * 0.14, 0.048 * S], [0, 0.048 * S]
    ], 16);
    hubCapGeo.rotateX(Math.PI * 0.5);
    const hubCap = makeMesh(`reel_${sideTag}_hubcap`, hubCapGeo, matBrass);
    reelCluster.add(hubCap);
    hubCapGeo.dispose();

    const spokeGeo = makeRoundedBox(0.024 * S, L.rReel * 0.58, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.6 });
    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3 + (sideTag === 'l' ? 0.2 : 0.7);
      const spoke = makeMesh(`reel_${sideTag}_spoke_${k + 1}`, spokeGeo, matTrim);
      spoke.position.set(Math.cos(ang) * L.rReel * 0.58, Math.sin(ang) * L.rReel * 0.58, 0.019 * S);
      spoke.rotation.z = ang - Math.PI * 0.5;
      reelCluster.add(spoke);
    }
    spokeGeo.dispose();

    attachCenteredSpinMesh(reelPivot, reelCluster, 'z');
    return reelPivot;
  };
  buildTapeReel('l', -L.reelOffsetX);
  buildTapeReel('r', L.reelOffsetX);

  // Magnetic Read/Write Head Block, Capstan Rollers & Threaded Tape Path
  const headY = L.bayCenterY - 0.165 * S;
  const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.072 * S, 0.012 * S, { segments: 2, smoothness: 2.4 }));
  const headBlock = markNamedPart(makeMesh('tape_rw_head_block', headBlockGeo, matChrome));
  headBlock.position.set(0, headY, L.reelZ - 0.008 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  const rCapstan = 0.024 * S;
  const capstanGeo = makeLatheProfile([
    [0, -0.026 * S], [rCapstan, -0.026 * S], [rCapstan, 0.026 * S], [0, 0.026 * S]
  ], 14);
  capstanGeo.rotateX(Math.PI * 0.5);
  for (const [tag, cx, cy] of [
    ['l', -L.reelOffsetX * 0.72, headY + 0.018 * S],
    ['r', L.reelOffsetX * 0.72, headY + 0.018 * S],
    ['mid_l', -0.088 * S, headY - 0.016 * S],
    ['mid_r', 0.088 * S, headY - 0.016 * S]
  ]) {
    const cap = makeMesh(`tape_capstan_${tag}`, capstanGeo, matBrass);
    cap.position.set(cx, cy, L.reelZ);
    animGroup.add(cap);
  }
  capstanGeo.dispose();

  const tapePathGeo = makeTaperedTube([
    [-L.reelOffsetX, L.reelCenterY - L.rReel * 0.76, L.reelZ],
    [-L.reelOffsetX * 0.72, headY + 0.018 * S, L.reelZ],
    [-0.088 * S, headY - 0.024 * S, L.reelZ],
    [0, headY + 0.036 * S, L.reelZ],
    [0.088 * S, headY - 0.024 * S, L.reelZ],
    [L.reelOffsetX * 0.72, headY + 0.018 * S, L.reelZ],
    [L.reelOffsetX, L.reelCenterY - L.rReel * 0.64, L.reelZ]
  ], 0.010 * S, 24, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] });
  const tapePathMesh = makeMesh('magnetic_tape_ribbon', tapePathGeo, matTapeRibbon);
  animGroup.add(tapePathMesh);
  tapePathGeo.dispose();

  // 5. Hinged Smoked-Glass Tape Bay Door (Viewer-Left Hinge at -X, swings outward into +Z)
  const doorW = L.bayW + 0.032 * S;
  const doorH = L.bayH + 0.032 * S;
  const doorFrameT = 0.034 * S;
  const doorDepth = 0.024 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.bayCenterY, L.frontZ + 0.010 * S], {
    role: 'bay_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const railHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorFrameT, doorDepth, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const railVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorFrameT, doorH - doorFrameT * 2, doorDepth, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const topRail = makeMesh('bay_door_rail_top', railHorizGeo, matChrome);
  topRail.position.set(doorW * 0.5, doorH * 0.5 - doorFrameT * 0.5, 0);
  doorLOffset.add(topRail);
  const botRail = makeMesh('bay_door_rail_bot', railHorizGeo, matChrome);
  botRail.position.set(doorW * 0.5, -doorH * 0.5 + doorFrameT * 0.5, 0);
  doorLOffset.add(botRail);
  const leftRail = makeMesh('bay_door_rail_l', railVertGeo, matChrome);
  leftRail.position.set(doorFrameT * 0.5, 0, 0);
  doorLOffset.add(leftRail);
  const rightRail = makeMesh('bay_door_rail_r', railVertGeo, matChrome);
  rightRail.position.set(doorW - doorFrameT * 0.5, 0, 0);
  doorLOffset.add(rightRail);
  railHorizGeo.dispose(); railVertGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - doorFrameT * 1.85, doorH - doorFrameT * 1.85, 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const doorGlass = markNamedPart(makeMesh('bay_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(doorW * 0.5, 0, 0);
  doorLOffset.add(doorGlass);
  glassGeo.dispose();

  const handleBar = makeStrutBetween(
    'bay_door_handle',
    [doorW - 0.018 * S, -0.075 * S, 0.032 * S],
    [doorW - 0.018 * S, 0.075 * S, 0.032 * S],
    0.009 * S, matChrome, { embed: 0.004 * S, radialSeg: 10, parent: doorLOffset }
  );
  handleBar.castShadow = true;
  for (const hy of [-0.068 * S, 0.068 * S]) {
    makeStrutBetween(
      `bay_door_handle_post_${hy > 0 ? 'top' : 'bot'}`,
      [doorW - 0.018 * S, hy, 0.006 * S],
      [doorW - 0.018 * S, hy, 0.032 * S],
      0.008 * S, matChrome, { embed: 0.006 * S, radialSeg: 8, parent: doorLOffset }
    );
  }
  const hingeGeo = makeLatheProfile([
    [0, -0.022 * S], [0.012 * S, -0.022 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const hy of [-doorH * 0.34, doorH * 0.34]) {
    const hinge = makeMesh(`bay_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
    hinge.position.set(0, hy, 0);
    doorLOffset.add(hinge);
  }
  hingeGeo.dispose();

  // 6. Cantilevered Operator Console Shelf, CRT Monitor & Mechanical Keyboard
  const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.deskThick, L.deskD + 0.04 * S, 0.016 * S, { segments: 2, smoothness: L.smooth }));
  const deskMesh = markNamedPart(makeMesh('operator_console_desk', deskGeo, matPanel));
  deskMesh.position.set(0, L.consoleY, L.frontZ + L.deskD * 0.5 - 0.018 * S);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  const bracketPts = [[0, 0], [L.deskD * 0.85, 0], [0, -0.22 * S]];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`console_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
    brk.position.set(sx * (L.cabW * 0.42), L.consoleY - L.deskThick * 0.45, L.frontZ - 0.008 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  // Left-side Angled CRT Monitor Housing on Console Desk
  const crtW = Math.min(0.32 * S, L.cabW * 0.35);
  const crtH = 0.25 * S;
  const crtD = 0.24 * S;
  const crtX = -L.cabW * 0.26;
  const crtY = L.consoleY + L.deskThick * 0.5 + crtH * 0.46;
  const crtZ = L.frontZ + L.deskD * 0.44;
  const crtGroup = makeGroup('crt_monitor_unit');
  crtGroup.position.set(crtX, crtY, crtZ);
  crtGroup.rotation.set(-0.14, 0.12, 0);
  animGroup.add(crtGroup);

  const crtBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(crtW, crtH, crtD, 0.022 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  const crtBody = markNamedPart(makeMesh('crt_monitor_housing', crtBodyGeo, matBody));
  crtGroup.add(crtBody);
  crtBodyGeo.dispose();

  const crtBezelGeo = makeRecessedPanel(crtW * 0.90, crtH * 0.84, 0.036 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const crtBezel = makeMesh('crt_monitor_bezel', crtBezelGeo, matTrim);
  crtBezel.position.set(0, 0.005 * S, crtD * 0.5 - 0.006 * S);
  crtGroup.add(crtBezel);
  crtBezelGeo.dispose();

  mountSurfaceDecal('crt_screen_display', crtBezel, matCrtDecal, [crtW * 0.72, crtH * 0.62], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.018 * S,
    parent: crtGroup
  });

  // Mechanical Keyboard Deck + Chunky Keycap Rows + Power Toggle Indicators
  const kbW = Math.min(0.42 * S, L.cabW * 0.44);
  const kbD = 0.17 * S;
  const kbH = 0.044 * S;
  const kbX = L.cabW * 0.16;
  const kbY = L.consoleY + L.deskThick * 0.5 + kbH * 0.42;
  const kbZ = L.frontZ + L.deskD * 0.54;
  const kbGroup = makeGroup('keyboard_deck_group');
  kbGroup.position.set(kbX, kbY, kbZ);
  kbGroup.rotation.x = 0.14;
  animGroup.add(kbGroup);

  const kbBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW, kbH, kbD, 0.010 * S, { segments: 2, smoothness: 2.5 }));
  const kbBase = markNamedPart(makeMesh('mechanical_keyboard_base', kbBaseGeo, matTrim));
  kbGroup.add(kbBase);
  kbBaseGeo.dispose();

  const keyRowGeo = makeRoundedBox(kbW * 0.86, 0.016 * S, 0.024 * S, 0.004 * S, { segments: 1, smoothness: 2.6 });
  for (let r = 0; r < 3; r++) {
    const row = makeMesh(`keyboard_key_row_${r + 1}`, keyRowGeo, matKeycap);
    row.position.set(0, kbH * 0.5 + 0.004 * S, -kbD * 0.28 + r * 0.036 * S);
    kbGroup.add(row);
  }
  keyRowGeo.dispose();

  const spacebarGeo = makeRoundedBox(kbW * 0.48, 0.016 * S, 0.024 * S, 0.004 * S, { segments: 1, smoothness: 2.6 });
  const spacebar = makeMesh('keyboard_spacebar', spacebarGeo, matKeycap);
  spacebar.position.set(0, kbH * 0.5 + 0.004 * S, kbD * 0.34);
  kbGroup.add(spacebar);
  spacebarGeo.dispose();

  const ledPipGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  for (let i = 0; i < 3; i++) {
    const pip = makeMesh(`console_status_led_${i + 1}`, ledPipGeo, i === 0 ? matBeacon : matLed, false);
    pip.position.set(kbX - kbW * 0.34 + i * 0.032 * S, L.consoleY + L.deskThick * 0.5 + 0.010 * S, L.frontZ + 0.042 * S);
    animGroup.add(pip);
  }
  ledPipGeo.dispose();

  // 7. Side-Mounted Main Power Breaker Lever (Autonomous Kinetic Joint on Right Side -X)
  const breakerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.11 * S, 0.012 * S, { segments: 1, smoothness: 2.5 }));
  const breakerBox = makeMesh('side_breaker_box', breakerBoxGeo, matTrim);
  breakerBox.position.set(-L.cabW * 0.5 - 0.026 * S, L.consoleY + 0.24 * S, 0.04 * S);
  animGroup.add(breakerBox);
  breakerBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.cabW * 0.5 - 0.056 * S, L.consoleY + 0.24 * S, 0.04 * S], {
    role: 'power_breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });
  makeStrutBetween('breaker_lever_arm', [0, 0, 0], [-0.016 * S, 0.095 * S, 0], 0.009 * S, matChrome, { embed: 0.005 * S, radialSeg: 8, parent: leverOffset });
  const rKnob = 0.020 * S;
  const leverKnob = makeMesh('breaker_lever_knob', new THREE.SphereGeometry(rKnob, 10, 8), matBeacon);
  leverKnob.position.set(-0.016 * S, 0.102 * S, 0);
  leverOffset.add(leverKnob);

  // 8. Top Crown, Heat-Sink Fins & Optional Telemetry Pod (hasTelemetryPod)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.crownH, L.cabD + 0.020 * S, 0.016 * S, { segments: 2, smoothness: L.smooth }));
  const crownMesh = markNamedPart(makeMesh('mainframe_crown_cap', crownGeo, matTrim));
  crownMesh.position.set(0, L.totalCabH - L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const finGeo = makeRoundedBox(0.018 * S, 0.028 * S, L.cabD * 0.72, 0.004 * S, { segments: 1, smoothness: 2.6 });
  for (let i = -3; i <= 3; i++) {
    const fin = makeMesh(`top_heatsink_fin_${i + 4}`, finGeo, matChrome);
    fin.position.set(i * (L.cabW * 0.10), L.totalCabH + 0.008 * S, -0.02 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  if (L.hasTelemetryPod) {
    const podW = L.cabW * 0.54;
    const podH = 0.18 * S;
    const podD = 0.24 * S;
    const podY = L.totalCabH + podH * 0.5 - 0.006 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 }));
    const podMesh = markNamedPart(makeMesh('top_telemetry_pod', podGeo, matBody));
    podMesh.position.set(-L.cabW * 0.12, podY, 0.04 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const rGauge = 0.056 * S;
    const gaugeGeo = makeLatheProfile([
      [0, 0], [rGauge, 0], [rGauge, 0.024 * S], [rGauge * 0.88, 0.028 * S], [0, 0.028 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    for (const [gIdx, gx] of [[1, -podW * 0.24], [2, podW * 0.24]]) {
      const dial = makeMesh(`telemetry_vu_gauge_${gIdx}`, gaugeGeo, matChrome);
      dial.position.set(-L.cabW * 0.12 + gx, podY, 0.04 * S + podD * 0.5 - 0.004 * S);
      animGroup.add(dial);
      mountSurfaceDecal(`telemetry_vu_face_${gIdx}`, dial, matGaugeDecal, [rGauge * 1.62, rGauge * 1.62], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }
    gaugeGeo.dispose();

    // Asymmetric Warning Beacon + Telemetry Whip Antenna on Right Crown (+X)
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.044 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const beaconBase = makeMesh('top_beacon_base', beaconBaseGeo, matChrome);
    beaconBase.position.set(L.cabW * 0.28, L.totalCabH - 0.004 * S, 0.06 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.038 * S, 0.058 * S], [0.026 * S, 0.088 * S], [0, 0.096 * S]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('top_status_beacon', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(L.cabW * 0.28, L.totalCabH + 0.028 * S, 0.06 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    makeStrutBetween(
      'telemetry_whip_antenna',
      [L.cabW * 0.36, L.totalCabH - 0.008 * S, -0.14 * S],
      [L.cabW * 0.38, L.totalCabH + 0.32 * S, -0.16 * S],
      [0.011 * S, 0.005 * S], matChrome, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    const antTip = makeMesh('antenna_tip_ball', new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    antTip.position.set(L.cabW * 0.38, L.totalCabH + 0.324 * S, -0.16 * S);
    animGroup.add(antTip);
  }

  // 9. Rear Back-3/4 Polish: Cooling Fan Grille, Junction Box, Power Conduit & Spec Plate
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.78, L.upperH * 0.62, 0.048 * S, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_bay', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.consoleY + L.upperH * 0.50, L.rearZ + 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const fanRingGeo = makeLatheProfile([
    [0, -0.018 * S], [0.13 * S, -0.018 * S], [0.13 * S, 0.018 * S], [0, 0.018 * S]
  ], 18);
  fanRingGeo.rotateX(Math.PI * 0.5);
  const fanHousing = makeMesh('rear_exhaust_fan', fanRingGeo, matChrome);
  fanHousing.position.set(-L.cabW * 0.16, L.consoleY + L.upperH * 0.50, L.rearZ - 0.006 * S);
  animGroup.add(fanHousing);
  fanRingGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', lowerBody, matSpecDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.068 * S, 0.012 * S, { segments: 1, smoothness: 2.5 }));
  const jBox = makeMesh('rear_power_junction', jBoxGeo, matTrim);
  jBox.position.set(L.cabW * 0.24, L.footH + L.plinthH + 0.18 * S, L.rearZ - 0.024 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.cabW * 0.24, L.footH + L.plinthH + 0.14 * S, L.rearZ - 0.036 * S],
    [L.cabW * 0.24, L.footH + 0.05 * S, L.rearZ - 0.12 * S],
    [L.cabW * 0.10, L.footH + 0.025 * S, L.rearZ - 0.14 * S],
    [0.02 * S, L.footH + 0.035 * S, L.rearZ + 0.01 * S]
  ], 0.020 * S, 16, 8, { profile: 'round' });
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayCenterY - 0.04 * S, L.reelZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasTelemetryPod ? L.totalCabH + 0.175 * S : L.totalCabH, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.34, L.consoleY + L.deskThick * 0.5, L.frontZ + L.deskD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerBody, upperCore, crownMesh], {
    name: 'col_mainframe_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deskMesh, crtBody, kbBase], {
    name: 'col_console_desk',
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