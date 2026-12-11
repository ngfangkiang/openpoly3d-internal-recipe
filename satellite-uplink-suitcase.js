// Asset: satellite_uplink_suitcase | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Rugged hinged satellite uplink suitcase with recessed telemetry console, internal display, and articulated parabolic dish.
// Rig: hinge_mechanism (lid_pivot + core_pivot + optional dish_yaw_pivot / dish_pitch_pivot).

export const meta = {
  id: 'satellite_uplink_suitcase',
  name: 'Satellite Uplink Suitcase',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'satellite', 'uplink', 'suitcase', 'comms', 'tactical', 'terminal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed uplink console bay for data cartridges or status VFX',
    top_stack: 'Top center of closed lid for stacking field radios, clipboards, or small props',
    slot_1: 'Dedicated encryption module dock on the upper-left console deck'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'arctic_rescue', 'stealth_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasExternalDish: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.80,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Field Uplink Terminal',
      values: { colorway: 'tactical_olive', accentColor: '', caseWidth: 0.78, hasExternalDish: true, openAmount: 0.80, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Transit Case',
      values: { colorway: 'stealth_obsidian', accentColor: '', caseWidth: 0.62, hasExternalDish: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Command Relay Station',
      values: { colorway: 'arctic_rescue', accentColor: '', caseWidth: 0.98, hasExternalDish: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Uplink',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', caseWidth: 0.82, hasExternalDish: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Compact Console Deck',
      values: { colorway: 'arctic_rescue', accentColor: '#FF9E2C', caseWidth: 0.74, hasExternalDish: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_radio_transceiver',
    'portable_radar_beacon',
    'encrypted_data_drive',
    'solar_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'arctic_rescue', 'stealth_obsidian'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.62, 0.98, 0.78);
  const hasExternalDish = options.hasExternalDish !== undefined ? Boolean(options.hasExternalDish) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.80);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasExternalDish, openAmount, nightMode, scale: scaleVal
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
    tactical_olive:   { shell: '#4E5D46', rubber: '#2B3036', deck: '#3B424A', metal: '#A8B3BE', brass: '#D4A24C', dish: '#D8DEE6', glow: '#00E5FF', alert: '#FF9E2C' },
    arctic_rescue:    { shell: '#D9642C', rubber: '#2E343B', deck: '#424A54', metal: '#B8C4D0', brass: '#E0AC48', dish: '#EEF5FB', glow: '#38F2A8', alert: '#FF3B6B' },
    stealth_obsidian: { shell: '#363C45', rubber: '#20242A', deck: '#2B3038', metal: '#8994A2', brass: '#C99846', dish: '#9AA4B0', glow: '#00E5FF', alert: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseD = 0.54 * S;
  const baseH = 0.18 * S;
  const footH = 0.026 * S;
  const lidH = 0.088 * S;
  const wallT = 0.042 * S;
  const cavityDepth = 0.052 * S;
  const deckH = 0.016 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const deckY = footH + baseH - cavityDepth + deckH;
  const innerW = baseW - wallT * 2.15;
  const innerD = baseD - wallT * 2.15;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const mastX = -(baseW * 0.5 + 0.036 * S);
  const mastZ = -baseD * 0.14;
  const mastBaseY = footH + baseH * 0.42;
  const mastTopY = footH + baseH + 0.34 * S;
  const rMast = 0.016 * S;
  const rDish = 0.175 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, lidH, wallT, cavityDepth, deckH,
    lidHingeY, lidHingeZ, deckY, innerW, innerD, smooth,
    mastX, mastZ, mastBaseY, mastTopY, rMast, rDish, hasExternalDish
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.56, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_console_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.44, metalness: 0.24,
    microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDish = makeMat('mat_sat_dish', 'primary_surface', {
    color: pal.dish, roughness: 0.38, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_display_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_uplink_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAlert = makeMat('mat_uplink_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.14, metalness: 0.10,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#134459';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.56, 62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#38F2A8';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.34, h * 0.56, 86, 28, -0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34 + 62, h * 0.56 - 24, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SAT-LINK // LOCKED', 24, 44, w - 48);
    ctx2d.fillStyle = '#9FE8FF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('AZ 142.8  EL 58.4', w * 0.56, 92, w * 0.40);
    ctx2d.fillText('FREQ 14.25 GHz', w * 0.56, 122, w * 0.40);
    ctx2d.fillText('TX PWR +42 dBm', w * 0.56, 152, w * 0.40);
    for (let b = 0; b < 6; b++) {
      ctx2d.fillStyle = b < 5 ? '#38F2A8' : '#FF9E2C';
      const bh = 16 + b * 9;
      ctx2d.fillRect(w * 0.56 + b * 24, h - 28 - bh, 16, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matLidBadgeDecal = makeCanvasDecal('mat_lid_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(16 + i * 38, h - 26, 22, 10);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ORBITAL UPLINK', 22, 48, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('MK-IV FIELD RELAY', 22, 78, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  const matMeterDecal = makeCanvasDecal('mat_signal_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, w * 0.34, Math.PI * 1.1, Math.PI * 1.9);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.58);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('dB', w * 0.40, h * 0.84, w * 0.26);
  }, { width: 128, height: 128, roughness: 0.22, metalness: 0.10, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_rubber) matByName.mat_case_rubber.color.set(p.rubber);
    if (matByName.mat_console_deck) matByName.mat_console_deck.color.set(p.deck);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_sat_dish) matByName.mat_sat_dish.color.set(p.dish);
    if (matByName.mat_uplink_glow) {
      matByName.mat_uplink_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uplink_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_uplink_glow, gHex, 1.45);
    }
    if (matByName.mat_uplink_alert) {
      matByName.mat_uplink_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_uplink_alert, p.alert, 0.22);
      setNightEmissive(matByName.mat_uplink_alert, p.alert, 1.25);
    }
    if (matByName.mat_telemetry_screen) {
      setDayEmissive(matByName.mat_telemetry_screen, gHex, 0.38);
      setNightEmissive(matByName.mat_telemetry_screen, gHex, 1.10);
    }
  });

  // ---- 1. Rugged Lower Case Base Shell (Hollow Upward Cavity) ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('suitcase_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.deckH, L.innerD, 0.006 * S, 1, L.smooth));
  const deckMesh = markNamedPart(makeMesh('console_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY - L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Molded rubber feet & corner bumpers
  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 1, L.smooth);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH - 0.016 * S, 0.064 * S, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose(); bumperGeo.dispose();

  // Exterior structural ribs (front & rear)
  const ribGeo = makeRoundedBox(0.026 * S, L.baseH * 0.68, L.baseD + 0.018 * S, 0.006 * S, 1, L.smooth);
  for (const [rIdx, rx] of [-L.baseW * 0.24, 0, L.baseW * 0.24].entries()) {
    const rib = makeMesh(`case_rib_${rIdx + 1}`, ribGeo, matShell);
    rib.position.set(rx, L.footH + L.baseH * 0.46, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Front carry handle & dual tactical draw latches (+Z face)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
    brk.position.set(sx * 0.115 * S, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const handleBarGeo = makeTaperedTube([
    [-0.115 * S, 0, 0],
    [-0.115 * S, 0, 0.056 * S],
    [-0.080 * S, 0, 0.072 * S],
    [0.080 * S, 0, 0.072 * S],
    [0.115 * S, 0, 0.056 * S],
    [0.115 * S, 0, 0]
  ], 0.015 * S, 16, 10, { profile: 'round', capEnds: true });
  const handleBar = markNamedPart(makeMesh('carry_handle', handleBarGeo, matRubber));
  handleBar.position.set(0, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.082 * S, 0.024 * S, 0.006 * S, 1, L.smooth));
  const latchPinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.062 * S, 8);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const latch = markNamedPart(makeMesh(`front_latch_${sTag}`, latchBodyGeo, matMetal));
    latch.position.set(sx * L.baseW * 0.31, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(latch);

    const pin = makeMesh(`latch_pin_${sTag}`, latchPinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.baseW * 0.31, L.footH + L.baseH * 0.86, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(pin);
  }
  latchBodyGeo.dispose(); latchPinGeo.dispose();

  // Rear hinge knuckles & recessed I/O port bay (-Z back_34 detail)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.030 * S, 0.008 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.position.set(sx * L.baseW * 0.30, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const ioBayGeo = makeRecessedPanel(0.24 * S, 0.088 * S, 0.028 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('rear_io_bay', ioBayGeo, matDeck));
  ioBay.position.set(0, L.footH + L.baseH * 0.48, L.lidHingeZ - 0.006 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const portGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.018 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]], 10);
  for (const [pIdx, px] of [-0.055 * S, 0.0, 0.055 * S].entries()) {
    const port = makeMesh(`rear_io_port_${pIdx + 1}`, portGeo, pIdx === 1 ? matMetal : matBrass);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, L.footH + L.baseH * 0.48, L.lidHingeZ - 0.006 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  // ---- 2. Interior Recessed Console Deck Details ----
  // Tactile Keyboard Module (left-front)
  const kbW = L.innerW * 0.54;
  const kbD = L.innerD * 0.48;
  const kbX = -L.innerW * 0.16;
  const kbZ = L.innerD * 0.16;
  const kbBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW, 0.014 * S, kbD, 0.005 * S, 1, L.smooth));
  const kbBezel = markNamedPart(makeMesh('keyboard_bezel', kbBezelGeo, matRubber));
  kbBezel.position.set(kbX, L.deckY + 0.005 * S, kbZ);
  animGroup.add(kbBezel);
  kbBezelGeo.dispose();

  const keyRowGeo = makeRoundedBox(kbW * 0.86, 0.012 * S, 0.024 * S, 0.004 * S, 1, L.smooth);
  for (let row = 0; row < 4; row++) {
    const keyRow = makeMesh(`keyboard_row_${row + 1}`, keyRowGeo, row === 3 ? matMetal : matShell);
    keyRow.position.set(kbX, L.deckY + 0.014 * S, kbZ - kbD * 0.30 + row * (kbD * 0.20));
    animGroup.add(keyRow);
  }
  keyRowGeo.dispose();

  // Upper-left encryption drive bay + status LEDs
  const slotBayGeo = makeRecessedPanel(L.innerW * 0.34, 0.018 * S, L.innerD * 0.28, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const slotBay = makeMesh('crypto_slot_bay', slotBayGeo, matRubber);
  slotBay.position.set(L.innerW * 0.26, L.deckY + 0.006 * S, -L.innerD * 0.24);
  animGroup.add(slotBay);
  slotBayGeo.dispose();

  // Round analog signal dB meter (left-rear)
  const rMeter = 0.048 * S;
  const meterGeo = makeLatheProfile([[0, 0], [rMeter, 0], [rMeter, 0.018 * S], [rMeter * 0.90, 0.022 * S], [0, 0.022 * S]], 16);
  const meterMesh = markNamedPart(makeMesh('signal_meter_housing', meterGeo, matMetal));
  meterMesh.position.set(-L.innerW * 0.30, L.deckY - 0.002 * S, -L.innerD * 0.24);
  animGroup.add(meterMesh);
  meterGeo.dispose();

  mountSurfaceDecal('signal_meter_face', meterMesh, matMeterDecal, [rMeter * 1.66, rMeter * 1.66], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // Rotary tuning knobs & toggle switches (right-front)
  const rKnob = 0.022 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.92, 0.022 * S], [rKnob * 0.78, 0.026 * S], [0, 0.026 * S]], 12);
  for (const [kIdx, kz] of [-0.045 * S, 0.055 * S].entries()) {
    const knob = makeMesh(`tuning_knob_${kIdx + 1}`, knobGeo, matBrass);
    knob.position.set(L.innerW * 0.34, L.deckY - 0.002 * S, kz + 0.04 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const toggleGeo = new THREE.CylinderGeometry(0.005 * S, 0.007 * S, 0.026 * S, 8);
  for (let t = 0; t < 3; t++) {
    const sw = makeMesh(`toggle_switch_${t + 1}`, toggleGeo, matMetal);
    sw.position.set(-L.innerW * 0.06 + t * 0.042 * S, L.deckY + 0.010 * S, -L.innerD * 0.25);
    sw.rotation.x = t === 1 ? -0.35 : 0.32;
    animGroup.add(sw);
  }
  toggleGeo.dispose();

  // Status LED strip
  const rLed = 0.008 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`status_led_${i + 1}`, ledGeo, i === 0 ? matAlert : matGlow, false);
    led.position.set(-L.innerW * 0.14 + i * 0.032 * S, L.deckY + 0.006 * S, -L.innerD * 0.36);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Standard core_pivot energy core: Illuminated UPLINK launch button
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.innerW * 0.18, L.deckY + 0.004 * S, L.innerD * 0.22], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const btnCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.064 * S, 0.006 * S, 1, L.smooth));
  const btnCollar = makeMesh('uplink_btn_collar', btnCollarGeo, matMetal);
  btnCollar.position.set(0, 0.006 * S, 0);
  corePivot.add(btnCollar);
  btnCollarGeo.dispose();

  const btnCapGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.044 * S, 0.007 * S, 1, L.smooth);
  const btnCap = markNamedPart(makeMesh('uplink_core_button', btnCapGeo, matGlow, false));
  btnCap.position.set(0, 0.018 * S, 0);
  corePivot.add(btnCap);
  btnCapGeo.dispose();

  // ---- 3. Hinged Upper Lid & Internal Telemetry Display ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.62, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('suitcase_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid exterior top ribs & corner bumpers (top_down polish)
  const lidBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, L.lidH - 0.010 * S, 0.060 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const lb = makeMesh(`lid_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidBumperGeo, matRubber);
      lb.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.lidH * 0.5, sz === 0 ? 0.018 * S : L.baseD - 0.018 * S);
      lidOffset.add(lb);
    }
  }
  lidBumperGeo.dispose();

  const topRibGeo = makeRoundedBox(0.028 * S, 0.014 * S, L.baseD * 0.84, 0.005 * S, 1, L.smooth);
  for (const [trIdx, rx] of [-L.baseW * 0.34, L.baseW * 0.34].entries()) {
    const tr = makeMesh(`lid_top_rib_${trIdx + 1}`, topRibGeo, matRubber);
    tr.position.set(rx, L.lidH + 0.003 * S, L.baseD * 0.5);
    lidOffset.add(tr);
  }
  topRibGeo.dispose();

  mountSurfaceDecal('lid_top_badge', lidMesh, matLidBadgeDecal, [0.28 * S, 0.14 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // Internal telemetry monitor seated inside the hollow lid (-Y interior face)
  const scrW = L.innerW * 0.86;
  const scrD = L.innerD * 0.72;
  const bezelGeo = makeRecessedPanel(scrW + 0.036 * S, 0.024 * S, scrD + 0.036 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-y' });
  const monitorBezel = markNamedPart(makeMesh('monitor_bezel', bezelGeo, matDeck));
  monitorBezel.position.set(0, L.lidH * 0.42, L.baseD * 0.52);
  lidOffset.add(monitorBezel);
  bezelGeo.dispose();

  const scrHostGeo = makeRoundedBox(scrW, 0.012 * S, scrD, 0.003 * S, 1, L.smooth);
  const scrHost = markNamedPart(makeMesh('monitor_screen_host', scrHostGeo, matRubber));
  scrHost.position.set(0, L.lidH * 0.44, L.baseD * 0.52);
  lidOffset.add(scrHost);
  scrHostGeo.dispose();

  mountSurfaceDecal('monitor_screen_decal', scrHost, matScreenDecal, [scrW * 0.96, scrD * 0.94], {
    face: '-y', surfaceOffset: 0.0035 * S, parent: lidOffset
  });

  const glassGeo = makeRoundedBox(scrW * 0.98, 0.005 * S, scrD * 0.96, 0.002 * S, 1, L.smooth);
  const glassMesh = makeMesh('monitor_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.lidH * 0.44 - 0.014 * S, L.baseD * 0.52);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  // ---- 4. Optional External Articulated Parabolic Satellite Dish Assembly ----
  let mastMesh = null;
  if (L.hasExternalDish) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.084 * S, 0.072 * S, 0.008 * S, 1, L.smooth));
    const clampMesh = markNamedPart(makeMesh('dish_mount_clamp', clampGeo, matMetal));
    clampMesh.position.set(-L.baseW * 0.5 - 0.014 * S, L.mastBaseY, L.mastZ);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const mastH = L.mastTopY - L.mastBaseY;
    const mastGeo = makeLatheProfile([
      [0, 0], [L.rMast * 1.35, 0], [L.rMast * 1.35, 0.04 * S],
      [L.rMast, 0.045 * S], [L.rMast, mastH * 0.55],
      [L.rMast * 0.78, mastH * 0.58], [L.rMast * 0.78, mastH], [0, mastH]
    ], 12);
    mastMesh = markNamedPart(makeMesh('dish_mast', mastGeo, matMetal));
    mastMesh.position.set(L.mastX, L.mastBaseY, L.mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const collarGeo = new THREE.CylinderGeometry(L.rMast * 1.32, L.rMast * 1.32, 0.028 * S, 10);
    const collar = makeMesh('mast_lock_collar', collarGeo, matBrass);
    collar.position.set(L.mastX, L.mastBaseY + mastH * 0.56, L.mastZ);
    animGroup.add(collar);
    collarGeo.dispose();

    // Flexible coax jumper cable from mast base into right case wall
    const cableGeo = makeTaperedTube([
      [L.mastX, L.mastBaseY + 0.03 * S, L.mastZ + 0.01 * S],
      [L.mastX - 0.03 * S, L.mastBaseY - 0.02 * S, L.mastZ + 0.06 * S],
      [-L.baseW * 0.5 - 0.02 * S, L.mastBaseY - 0.01 * S, L.mastZ + 0.11 * S],
      [-L.baseW * 0.5 + 0.015 * S, L.mastBaseY, L.mastZ + 0.12 * S]
    ], 0.008 * S, 14, 8, { profile: 'round', capEnds: true });
    const cableMesh = makeMesh('dish_coax_cable', cableGeo, matRubber);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const dishYawPivot = markNamedPart(mountPivotAtLocal('dish_yaw_pivot', animGroup, [L.mastX, L.mastTopY, L.mastZ], {
      role: 'turret_yaw',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-180, 180] }
    }));
    const dishPitchPivot = markNamedPart(mountPivotAtLocal('dish_pitch_pivot', dishYawPivot, [0, 0.022 * S, 0], {
      role: 'turret_pitch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-70, 15] }
    }));
    const dishAimOffset = makeOffsetGroup(dishPitchPivot, 'dish_aim_offset', { rot: [-0.52, 0.32, 0] });

    const dishHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.044 * S, 0.010 * S, 1, L.smooth));
    const dishHub = makeMesh('dish_rear_hub', dishHubGeo, matDeck);
    dishHub.position.set(0, 0, -0.016 * S);
    dishAimOffset.add(dishHub);
    dishHubGeo.dispose();

    // Watertight parabolic reflector shell (revolved around Y, rotated +90 deg X so concave face points +Z)
    const dishPts = [
      [0, -0.010 * S],
      [L.rDish * 0.45, -0.004 * S],
      [L.rDish * 0.85, 0.026 * S],
      [L.rDish, 0.056 * S],
      [L.rDish * 0.96, 0.064 * S],
      [L.rDish * 0.78, 0.036 * S],
      [L.rDish * 0.40, 0.010 * S],
      [0, 0.004 * S]
    ];
    const dishGeo = makeLatheProfile(dishPts, 24);
    const dishReflector = markNamedPart(makeMesh('parabolic_dish', dishGeo, matDish));
    dishReflector.rotation.x = Math.PI * 0.5;
    dishReflector.position.set(0, 0, 0.006 * S);
    dishAimOffset.add(dishReflector);
    dishGeo.dispose();

    // Tripod feed-horn struts & LNB receiver
    const lnbZ = 0.145 * S;
    for (let s = 0; s < 3; s++) {
      const ang = (s * Math.PI * 2) / 3 + Math.PI / 6;
      const pRim = [Math.cos(ang) * L.rDish * 0.82, Math.sin(ang) * L.rDish * 0.82, 0.044 * S];
      makeStrutBetween(`dish_feed_strut_${s + 1}`, pRim, [0, 0, lnbZ], [0.006 * S, 0.005 * S], matMetal, {
        embed: 0.010 * S, radialSeg: 8, parent: dishAimOffset
      });
    }

    const lnbGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.022 * S, 0.028 * S], [0.014 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const lnbMesh = markNamedPart(makeMesh('dish_lnb_receiver', lnbGeo, matBrass));
    lnbMesh.rotation.x = -Math.PI * 0.5;
    lnbMesh.position.set(0, 0, lnbZ + 0.022 * S);
    dishAimOffset.add(lnbMesh);
    lnbGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const beaconMesh = makeMesh('dish_beacon_led', beaconGeo, matGlow, false);
    beaconMesh.position.set(0, 0, lnbZ + 0.028 * S);
    dishAimOffset.add(beaconMesh);
    beaconGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.02 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.26, L.deckY + 0.014 * S, -L.innerD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_case_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_case_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (mastMesh) {
    addAutoCollider(mastMesh, {
      name: 'col_dish_mast',
      type: 'capsule',
      axis: 'y',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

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