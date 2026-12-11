// Asset: mech_diagnostic_pc | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Ruggedized clamshell mech diagnostic PC with recessed telemetry display, mechanical deck, and optional umbilical dock.

export const meta = {
  id: 'mech_diagnostic_pc',
  name: 'Mech Diagnostic PC',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'diagnostic_terminal', 'customizable_colorway'],
  sceneTags: ['mech', 'diagnostic', 'pc', 'terminal', 'retro_tech', 'scifi', 'hangar', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Diagnostic keyboard deck center for data drives, styluses, or hologram overlays',
    top_stack: 'Armored outer lid center for stacking rugged cases or tools when closed',
    slot_1: 'Rear umbilical data port for connecting mech diagnostic harness cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hangar_amber',
      options: ['hangar_amber', 'tactical_olive', 'cyber_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasTelemetryDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hangar Diagnostic Rig',
      values: { colorway: 'hangar_amber', accentColor: '', chassisWidth: 0.68, hasTelemetryDock: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Field Toughbook',
      values: { colorway: 'tactical_olive', accentColor: '', chassisWidth: 0.56, hasTelemetryDock: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Command Deck',
      values: { colorway: 'cyber_slate', accentColor: '', chassisWidth: 0.84, hasTelemetryDock: true, openAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Hangar Telemetry',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', chassisWidth: 0.72, hasTelemetryDock: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Field Terminal',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', chassisWidth: 0.80, hasTelemetryDock: false, openAmount: 0.60, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mech_power_cell_crate',
    'hangar_diagnostic_cart',
    'umbilical_cable_reel',
    'hydraulic_calibration_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hangar_amber', 'tactical_olive', 'cyber_slate'], 'hangar_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.56, 0.84, 0.68);
  const hasTelemetryDock = options.hasTelemetryDock !== undefined ? Boolean(options.hasTelemetryDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasTelemetryDock, openAmount, nightMode, scale: scaleVal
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
    hangar_amber:   { primary: '#C98A2C', trim: '#3A414A', rubber: '#252A31', metal: '#B4C0CC', keycap: '#48515E', screen: '#00E5FF', status: '#FF9E2C' },
    tactical_olive: { primary: '#52684A', trim: '#2E343B', rubber: '#21252B', metal: '#A6B0B8', keycap: '#3B424A', screen: '#38F28A', status: '#FFB020' },
    cyber_slate:    { primary: '#495668', trim: '#242A33', rubber: '#1C2128', metal: '#BCC8D6', keycap: '#363F4D', screen: '#00E5FF', status: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hangar_amber;
  const screenHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const baseW = chassisWidth * S;
  const baseH = 0.115 * S;
  const baseD = 0.46 * S;
  const footH = 0.022 * S;
  const deckRecessD = 0.022 * S;
  const deckFloorY = footH + baseH - deckRecessD;
  const lidH = 0.048 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5 + 0.024 * S;
  const lidSpanD = baseD - 0.024 * S;
  const dockW = 0.115 * S;
  const dockH = baseH * 0.88;
  const dockD = baseD * 0.62;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.5);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, deckRecessD, deckFloorY,
    lidH, lidHingeY, lidHingeZ, lidSpanD, dockW, dockH, dockD, smoothness
  });

  const matChassis = makeMat('mat_pc_chassis', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.20,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_pc_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pc_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matKeycap = makeMat('mat_pc_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.58, metalness: 0.04
  });
  const matGlass = makeMat('mat_pc_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_pc_emissive', 'emissive_core', {
    color: screenHex, roughness: 0.16, metalness: 0.10,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.35,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_pc_status', 'emissive_core', {
    color: pal.status, roughness: 0.18, metalness: 0.10,
    emissive: pal.status, emissiveIntensity: nightMode ? 1.30 : 0.28,
    dayEmissive: pal.status, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.status, nightEmissiveIntensity: 1.30
  });

  const matScreenDecal = makeCanvasDecal('mat_pc_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#071520';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.lineWidth = 1;
    for (let x = 24; x < w; x += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 24; y < h; y += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#0E2A3D';
    ctx2d.fillRect(14, 12, w - 28, 34);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, 12, w - 28, 34);
    ctx2d.fillStyle = '#E0FAFF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MECH-OS v4.2 // UNIT-09 DIAG', 26, 35, w - 130);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('SYNC OK', w - 102, 35, 82);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    const mx = 148;
    ctx2d.strokeRect(mx - 20, 74, 40, 26);
    ctx2d.strokeRect(mx - 42, 106, 84, 68);
    ctx2d.strokeRect(mx - 76, 110, 28, 56);
    ctx2d.strokeRect(mx + 48, 110, 28, 56);
    ctx2d.strokeRect(mx - 36, 182, 28, 86);
    ctx2d.strokeRect(mx + 8, 182, 28, 86);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(mx, 138, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#38F28A';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(mx + 16, 138);
    ctx2d.lineTo(256, 112);
    ctx2d.lineTo(286, 112);
    ctx2d.stroke();

    const bars = [
      ['REACTOR CORE', 0.88, '#00E5FF'],
      ['HYDRAULIC PSI', 0.74, '#38F28A'],
      ['SERVO TORQUE', 0.92, '#00E5FF'],
      ['THERMAL LOAD', 0.62, '#FF9E2C']
    ];
    bars.forEach(([label, ratio, col], idx) => {
      const by = 78 + idx * 52;
      ctx2d.fillStyle = '#A8D8EA';
      ctx2d.font = 'bold 14px monospace';
      ctx2d.fillText(label, 286, by + 12, 198);
      ctx2d.fillStyle = '#0D2231';
      ctx2d.fillRect(286, by + 18, 198, 18);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(288, by + 20, Math.round(194 * ratio), 14);
    });

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, 284, w - 28, 22);
    ctx2d.fillStyle = '#38F28A';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('LINK: ACTIVE  |  BUS: 128-BIT  |  ERR: 00', 26, 299, w - 52);
  }, {
    width: 512, height: 320, roughness: 0.24, metalness: 0.05,
    transparent: false,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.15 : 0.34,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.34,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matLidStencil = makeCanvasDecal('mat_pc_lid_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -32; x < w + 32; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 2, 18); ctx2d.lineTo(x - 12, 18);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18); ctx2d.lineTo(x + 14, h - 18);
      ctx2d.lineTo(x + 2, h); ctx2d.lineTo(x - 12, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 22, w - 16, h - 44);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MECH-DIAG 09', w * 0.5, h * 0.5 + 2, w - 32);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('FIELD TELEMETRY TERMINAL', w * 0.5, h * 0.5 + 24, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.16 });

  const matGaugeDecal = makeCanvasDecal('mat_pc_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#121B24';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad - 4, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#E6F7FF';
    ctx2d.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad - 18), cy + Math.sin(a) * (rad - 18));
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 8), cy + Math.sin(a) * (rad - 8));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.65) * (rad - 14), cy + Math.sin(-0.65) * (rad - 14));
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 7, 0, Math.PI * 2); ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hangar_amber;
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_pc_chassis) matByName.mat_pc_chassis.color.set(p.primary);
    if (matByName.mat_pc_trim) matByName.mat_pc_trim.color.set(p.trim);
    if (matByName.mat_pc_rubber) matByName.mat_pc_rubber.color.set(p.rubber);
    if (matByName.mat_pc_metal) matByName.mat_pc_metal.color.set(p.metal);
    if (matByName.mat_pc_keycap) matByName.mat_pc_keycap.color.set(p.keycap);
    if (matByName.mat_pc_emissive) {
      matByName.mat_pc_emissive.color.set(sHex);
      setDayEmissive(matByName.mat_pc_emissive, sHex, 0.35);
      setNightEmissive(matByName.mat_pc_emissive, sHex, 1.45);
    }
    if (matByName.mat_pc_status) {
      matByName.mat_pc_status.color.set(p.status);
      setDayEmissive(matByName.mat_pc_status, p.status, 0.28);
      setNightEmissive(matByName.mat_pc_status, p.status, 1.30);
    }
    if (matByName.mat_pc_screen_decal) {
      setDayEmissive(matByName.mat_pc_screen_decal, sHex, 0.34);
      setNightEmissive(matByName.mat_pc_screen_decal, sHex, 1.15);
    }
  });

  // ---- Lower Ruggedized Chassis Base ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.042 * S, L.deckRecessD, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pc_base_chassis', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.082 * S, 0.010 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH * 0.92, 0.056 * S, 0.014 * S, 2, L.smoothness));
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`pc_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`pc_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`pc_deck_bolt_${tag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH + L.baseH + 0.002 * S, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

  // Front Heavy Carry Handle (+Z)
  const handleSpan = Math.min(L.baseW * 0.42, 0.28 * S);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.068 * S, 0.008 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`pc_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
    brk.position.set(sx * handleSpan * 0.5, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();
  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan + 0.022 * S, 0.028 * S, 0.030 * S, 0.010 * S, 2, L.smoothness));
  const handleGrip = markNamedPart(makeMesh('pc_carry_handle', handleGripGeo, matRubber));
  handleGrip.position.set(0, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.050 * S);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  // ---- Mechanical Keyboard Deck & Diagnostic Controls ----
  const innerW = L.baseW - 0.096 * S;
  const keyAreaW = innerW * 0.66;
  const keyCenterX = -innerW * 0.5 + keyAreaW * 0.5 + 0.008 * S;
  const keyPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyAreaW, 0.012 * S, 0.21 * S, 0.004 * S, 1, 2.5));
  const keyPlate = markNamedPart(makeMesh('pc_keyboard_plate', keyPlateGeo, matTrim));
  keyPlate.position.set(keyCenterX, L.deckFloorY + 0.004 * S, 0.045 * S);
  animGroup.add(keyPlate);
  keyPlateGeo.dispose();

  for (let r = 0; r < 4; r++) {
    const rowW = r === 3 ? keyAreaW * 0.72 : keyAreaW * 0.92;
    const rowGeo = bakeConvexEdgeHighlight(makeRoundedBox(rowW, 0.014 * S, 0.034 * S, 0.005 * S, 1, 2.5));
    const rowMesh = makeMesh(`pc_key_row_${r + 1}`, rowGeo, matKeycap);
    rowMesh.position.set(keyCenterX, L.deckFloorY + 0.014 * S, -0.025 * S + r * 0.046 * S);
    animGroup.add(rowMesh);
    rowGeo.dispose();
  }

  // Trackball + Analog Sync Gauge on Right Deck (-X)
  const ctrlX = innerW * 0.5 - innerW * 0.16;
  const rTrackHousing = 0.044 * S;
  const trackHousingGeo = makeLatheProfile([
    [0, 0], [rTrackHousing, 0], [rTrackHousing * 0.96, 0.018 * S],
    [rTrackHousing * 0.72, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const trackHousing = markNamedPart(makeMesh('pc_trackball_housing', trackHousingGeo, matTrim));
  trackHousing.position.set(ctrlX, L.deckFloorY - 0.002 * S, 0.085 * S);
  animGroup.add(trackHousing);
  trackHousingGeo.dispose();

  const trackball = makeMesh('pc_trackball_sphere', new THREE.SphereGeometry(0.026 * S, 14, 10), matStatus);
  trackball.position.set(ctrlX, L.deckFloorY + 0.022 * S, 0.085 * S);
  animGroup.add(trackball);

  const rGauge = 0.040 * S;
  const gaugeGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.016 * S], [rGauge * 0.90, 0.020 * S], [0, 0.020 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('pc_sync_gauge', gaugeGeo, matMetal));
  gaugeBezel.position.set(ctrlX, L.deckFloorY - 0.002 * S, -0.025 * S);
  animGroup.add(gaugeBezel);
  gaugeGeo.dispose();

  mountSurfaceDecal('pc_sync_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.68, rGauge * 1.68], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // Upper Deck Status Strip & Energy Core Power Button (core_pivot)
  const statusBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.94, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.5));
  const statusBar = makeMesh('pc_deck_status_bar', statusBarGeo, matTrim);
  statusBar.position.set(0, L.deckFloorY + 0.006 * S, -0.125 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-innerW * 0.36, L.deckFloorY + 0.016 * S, -0.125 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreBtnGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const coreBtn = makeMesh('pc_power_core_btn', coreBtnGeo, matEmissive, false);
  corePivot.add(coreBtn);
  coreBtnGeo.dispose();

  const ledGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`pc_status_led_${i + 1}`, ledGeo, i === 2 ? matStatus : matEmissive, false);
    led.position.set(-innerW * 0.14 + i * 0.036 * S, L.deckFloorY + 0.015 * S, -0.125 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // ---- Rear Cooling Louvers, Battery Pack & Umbilical Ports (-Z) ----
  const rearBatteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.38, L.baseH * 0.62, 0.042 * S, 0.010 * S, 2, L.smoothness));
  const rearBattery = markNamedPart(makeMesh('pc_rear_battery', rearBatteryGeo, matTrim));
  rearBattery.position.set(L.baseW * 0.16, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearBattery);
  rearBatteryGeo.dispose();

  const rPort = 0.020 * S;
  const portGeo = makeLatheProfile([
    [0, 0], [rPort, 0], [rPort, 0.022 * S], [rPort * 0.72, 0.028 * S], [0, 0.028 * S]
  ], 14);
  for (const [pIdx, px] of [[1, -L.baseW * 0.22], [2, -L.baseW * 0.10]]) {
    const port = makeMesh(`pc_rear_port_${pIdx}`, portGeo, matMetal);
    port.rotation.x = -Math.PI / 2;
    port.position.set(px, L.footH + L.baseH * 0.48, -L.baseD * 0.5 + 0.006 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  // Left-side (+X) Recessed Exhaust Vent
  const sideVentGeo = makeRecessedPanel(0.024 * S, L.baseH * 0.58, L.baseD * 0.46, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
  const sideVent = markNamedPart(makeMesh('pc_side_exhaust', sideVentGeo, matTrim));
  sideVent.position.set(L.baseW * 0.5 + 0.002 * S, L.footH + L.baseH * 0.48, -0.02 * S);
  animGroup.add(sideVent);
  sideVentGeo.dispose();

  // ---- Optional Side Mech Telemetry Dock (-X, adds/removes meshes) ----
  const baseColliderTargets = [baseMesh, handleGrip, rearBattery];
  if (hasTelemetryDock) {
    const dockX = -L.baseW * 0.5 - L.dockW * 0.5 + 0.014 * S;
    const dockY = L.footH + L.dockH * 0.5 + 0.004 * S;
    const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.014 * S, 2, L.smoothness));
    const dockMesh = markNamedPart(makeMesh('pc_telemetry_dock', dockGeo, matTrim));
    dockMesh.position.set(dockX, dockY, -0.02 * S);
    animGroup.add(dockMesh);
    baseColliderTargets.push(dockMesh);
    dockGeo.dispose();

    const rDial = 0.026 * S;
    const dialGeo = makeLatheProfile([
      [0, 0], [rDial, 0], [rDial, 0.018 * S], [rDial * 0.80, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const dialMesh = makeMesh('pc_dock_dial', dialGeo, matMetal);
    dialMesh.position.set(dockX - 0.006 * S, dockY + L.dockH * 0.5 - 0.004 * S, 0.04 * S);
    animGroup.add(dialMesh);
    dialGeo.dispose();

    const dockLedGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.056 * S, 0.004 * S, 1, 2.2);
    const dockLed = makeMesh('pc_dock_status_strip', dockLedGeo, matEmissive, false);
    dockLed.position.set(dockX - L.dockW * 0.5 - 0.002 * S, dockY + 0.010 * S, 0.02 * S);
    animGroup.add(dockLed);
    dockLedGeo.dispose();

    // Coiled Umbilical Conduit linking Dock Rear to Base Rear Port
    const cablePts = [
      [dockX, dockY, -0.02 * S - L.dockD * 0.5 + 0.015 * S],
      [dockX - 0.025 * S, dockY + 0.012 * S, -L.baseD * 0.5 - 0.055 * S],
      [-L.baseW * 0.34, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.068 * S],
      [-L.baseW * 0.22, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.012 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.012 * S, 18, 8);
    const cableMesh = markNamedPart(makeMesh('pc_umbilical_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    // Side-Mounted Collapsible Whip Antenna (Outside Lid Width, Zero Sweep Conflict)
    const antX = dockX - L.dockW * 0.18;
    const antZ = -0.02 * S - L.dockD * 0.34;
    const antGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.036 * S], [0.007 * S, 0.046 * S],
      [0.005 * S, 0.25 * S], [0.010 * S, 0.265 * S], [0, 0.278 * S]
    ], 12);
    const antMesh = markNamedPart(makeMesh('pc_telemetry_antenna', antGeo, matMetal));
    antMesh.position.set(antX, dockY + L.dockH * 0.5 - 0.008 * S, antZ);
    animGroup.add(antMesh);
    antGeo.dispose();
  }

  // ---- Articulated Clamshell Screen Lid (Zeroed Rest Pose + Offset Sink) ----
  const rHinge = 0.018 * S;
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`pc_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.baseW * 0.32), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.85, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.lidSpanD, 0.040 * S, 0.018 * S, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('pc_lid_shell', lidGeo, matChassis));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidSpanD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Recessed Mech Diagnostic Display & Clear Protective Glass (-Y side of Lid)
  const screenW = L.baseW - 0.092 * S;
  const screenD = L.lidSpanD - 0.092 * S;
  const screenBackGeo = makeRoundedBox(screenW, 0.008 * S, screenD, 0.002 * S, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('pc_screen_backing', screenBackGeo, matTrim));
  screenBack.position.set(0, 0.022 * S, L.lidSpanD * 0.5);
  lidOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('pc_screen_display', screenBack, matScreenDecal, [screenW * 0.96, screenD * 0.94], {
    face: '-y', surfaceOffset: 0.003 * S, parent: lidOffset
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.98, 0.004 * S, screenD * 0.96, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('pc_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, 0.008 * S, L.lidSpanD * 0.5);
  lidOffset.add(screenGlass);
  screenGlassGeo.dispose();

  // Armored Lid Exterior Ribs, Stencil Plate & Front Latches (+Y / +Z of Lid)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, L.lidSpanD * 0.84, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`pc_lid_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (L.baseW * 0.36), L.lidH + 0.004 * S, L.lidSpanD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const stencilPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.48, 0.010 * S, L.lidSpanD * 0.42, 0.004 * S, 1, 2.5));
  const stencilPlate = markNamedPart(makeMesh('pc_lid_stencil_plate', stencilPlateGeo, matTrim));
  stencilPlate.position.set(0, L.lidH + 0.003 * S, L.lidSpanD * 0.5);
  lidOffset.add(stencilPlate);
  stencilPlateGeo.dispose();

  mountSurfaceDecal('pc_lid_hazard_stencil', stencilPlate, matLidStencil, [L.baseW * 0.44, L.lidSpanD * 0.38], {
    face: '+y', surfaceOffset: 0.0035 * S, parent: lidOffset
  });

  const latchPts = [[-0.022 * S, -0.022 * S], [0.022 * S, -0.022 * S], [0.018 * S, 0.020 * S], [-0.018 * S, 0.020 * S]];
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(latchPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`pc_lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matMetal);
    latch.position.set(sx * (L.baseW * 0.34), L.lidH * 0.42, L.lidSpanD + 0.004 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const lidLedGeo = makeRoundedBox(0.048 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const lidLed = makeMesh('pc_lid_power_indicator', lidLedGeo, matEmissive, false);
  lidLed.position.set(0, L.lidH + 0.002 * S, L.lidSpanD - 0.036 * S);
  lidOffset.add(lidLed);
  lidLedGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH, 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.lidSpanD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.16, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(baseColliderTargets, {
    name: 'col_pc_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_pc_lid',
    type: 'box',
    parentNode: lidOffset,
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