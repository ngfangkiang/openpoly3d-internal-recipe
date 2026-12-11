// Asset: hacking_cyberdeck_laptop | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Clamshell Tactical Cyberdeck
export const meta = {
  id: 'hacking_cyberdeck_laptop',
  name: 'Hacking Cyberdeck Laptop',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['cyberdeck', 'laptop', 'hacking', 'terminal', 'retro_tech', 'cyberpunk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of keyboard deck for holographic telemetry VFX or data-chip placement',
    top_stack: 'Outer top center of closed armored lid for stacking small field gear',
    slot_1: 'Right-side expansion port for external decryption dongles or data cartridges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stealth_slate',
      options: ['stealth_slate', 'phosphor_olive', 'cyber_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    antennaArray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.90,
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stealth Slate Cyberdeck',
      values: { colorway: 'stealth_slate', accentColor: '', deckWidth: 0.44, antennaArray: true, openAmount: 0.90, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Field Unit',
      values: { colorway: 'phosphor_olive', accentColor: '', deckWidth: 0.36, antennaArray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Crimson Heavy Rig',
      values: { colorway: 'cyber_crimson', accentColor: '', deckWidth: 0.54, antennaArray: true, openAmount: 1.0, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Breach Mode',
      values: { colorway: 'stealth_slate', accentColor: '#00E5FF', deckWidth: 0.46, antennaArray: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Recon Terminal',
      values: { colorway: 'phosphor_olive', accentColor: '#FF9E2C', deckWidth: 0.50, antennaArray: false, openAmount: 0.65, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'cyber_data_cartridge',
    'portable_signal_jammer',
    'retro_crt_terminal',
    'rugged_hardcase_briefcase'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stealth_slate', 'phosphor_olive', 'cyber_crimson'], 'stealth_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.36, 0.54, 0.44);
  const antennaArray = options.antennaArray !== undefined ? Boolean(options.antennaArray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.90);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, antennaArray, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    stealth_slate:  { body: '#3B424E', rubber: '#23272F', keycap: '#4E5766', metal: '#8E9AA8', brass: '#D4A24C', glow: '#00E5FF', screenBg: '#091822' },
    phosphor_olive: { body: '#4A5546', rubber: '#262B24', keycap: '#606B59', metal: '#9AA396', brass: '#D9A74A', glow: '#39FF88', screenBg: '#081B10' },
    cyber_crimson:  { body: '#522C34', rubber: '#251D20', keycap: '#6B3E47', metal: '#9EA7B3', brass: '#E0AC48', glow: '#FF3B6B', screenBg: '#1F0A12' }
  };
  const pal = PALETTES[colorway] || PALETTES.stealth_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = deckWidth * S;
  const baseD = 0.31 * S;
  const baseH = 0.056 * S;
  const footH = 0.012 * S;
  const lidH = 0.036 * S;
  const deckRecessD = baseH * 0.30;
  const deckRecessFloorY = footH + baseH - deckRecessD;
  const hingeY = footH + baseH + 0.004 * S;
  const hingeZ = -baseD * 0.5;
  const rHinge = 0.015 * S;
  const rTrackball = 0.017 * S;
  const rDial = 0.013 * S;
  const rAntenna = 0.0055 * S;
  const smooth = roleProfile.smoothness || 2.45;
  const L = strictLayout({
    S, baseW, baseD, baseH, footH, lidH, deckRecessD, deckRecessFloorY,
    hingeY, hingeZ, rHinge, rTrackball, rDial, rAntenna, smooth,
    antennaArray, openAmount
  });

  const matBody = makeMat('mat_deck_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_deck_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKeycap = makeMat('mat_deck_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.64, metalness: 0.04
  });
  const matMetal = makeMat('mat_deck_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_deck_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false
  });
  const matEmissive = makeMat('mat_deck_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_deck_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillStyle = '#071018';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ROOT@CYBERDECK // BREACH_OS v4.2', 20, 34, w - 40);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '16px monospace';
    const lines = [
      '> SCANNING SUBNET 10.42.0.0/24 ... OK',
      '> BYPASSING ICE FIREWALL [RSA-4096]',
      '> PACKET INJECTION: 94.8% COMPLETE',
      '> RF SDR CARRIER: 2.482 GHz LOCKED',
      '> KEYSTREAM: 7F A2 9C 04 E1 8B D3 55'
    ];
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillText(lines[i], 22, 74 + i * 24, w * 0.62);
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.68, 58, w * 0.27, 118);
    ctx2d.beginPath();
    for (let s = 0; s <= 24; s++) {
      const px = w * 0.69 + (s / 24) * (w * 0.25);
      const py = 117 + Math.sin(s * 0.9) * 32 * Math.cos(s * 0.35);
      if (s === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.strokeRect(22, h - 46, w - 44, 22);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(26, h - 42, (w - 52) * 0.84, 14);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matLidBadgeDecal = makeCanvasDecal('mat_deck_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(16, 16, 36, h - 32);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MK', 18, h * 0.58, 32);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('CYBERDECK-09', 64, 54, w - 80);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('FIELD TERMINAL // RF-SEC', 64, 92, w - 80);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stealth_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_deck_body) matByName.mat_deck_body.color.set(p.body);
    if (matByName.mat_deck_rubber) matByName.mat_deck_rubber.color.set(p.rubber);
    if (matByName.mat_deck_keycap) matByName.mat_deck_keycap.color.set(p.keycap);
    if (matByName.mat_deck_metal) matByName.mat_deck_metal.color.set(p.metal);
    if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
    if (matByName.mat_deck_emissive) {
      matByName.mat_deck_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_deck_emissive, gHex, 0.30);
      setNightEmissive(matByName.mat_deck_emissive, gHex, 1.45);
    }
    if (matByName.mat_deck_screen_decal) {
      setDayEmissive(matByName.mat_deck_screen_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_deck_screen_decal, gHex, 1.15);
    }
  });

  // --- Lower Deck Chassis ---
  const chassisGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.baseW, L.baseH, L.baseD, 0.022 * S, L.deckRecessD, 0.007 * S, { upAxis: '+y' }
  ));
  const chassisMesh = markNamedPart(makeMesh('deck_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.048 * S, 0.006 * S, 1, L.smooth);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH + 0.006 * S, 0.036 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`deck_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.038 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`deck_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.011 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.011 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Front carrying handle & twin latches
  const handleSpan = L.baseW * 0.34;
  const handleGeo = makeTaperedTube([
    [-handleSpan * 0.5, L.footH + L.baseH * 0.48, L.baseD * 0.5 - 0.006 * S],
    [-handleSpan * 0.5, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.030 * S],
    [-handleSpan * 0.36, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.038 * S],
    [handleSpan * 0.36, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.038 * S],
    [handleSpan * 0.5, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.030 * S],
    [handleSpan * 0.5, L.footH + L.baseH * 0.48, L.baseD * 0.5 - 0.006 * S]
  ], 0.009 * S, 18, 8);
  const carryHandle = markNamedPart(makeMesh('deck_carry_handle', handleGeo, matMetal));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`deck_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
    latch.position.set(sx * (L.baseW * 0.32), L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.005 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  // Keyboard Bay Plate, Underglow Strip & Sculpted Mechanical Key Rows
  const kbW = L.baseW - 0.068 * S;
  const kbD = L.baseD * 0.54;
  const kbZ = 0.028 * S;
  const kbPlateGeo = makeRoundedBox(kbW, 0.005 * S, kbD, 0.002 * S, 1, L.smooth);
  const kbPlate = makeMesh('deck_kb_plate', kbPlateGeo, matRubber);
  kbPlate.position.set(0, L.deckRecessFloorY + 0.0025 * S, kbZ);
  animGroup.add(kbPlate);
  kbPlateGeo.dispose();

  const underglowGeo = makeRoundedBox(kbW - 0.012 * S, 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const underglow = makeMesh('deck_kb_underglow', underglowGeo, matEmissive, false);
  underglow.position.set(0, L.deckRecessFloorY + 0.006 * S, kbZ - kbD * 0.5 + 0.008 * S);
  animGroup.add(underglow);
  underglowGeo.dispose();

  const keyZoneW = kbW * 0.74;
  const keyStartX = -kbW * 0.5 + 0.012 * S;
  const keyH = 0.010 * S;
  const keyD = 0.022 * S;
  const rowCount = 4;
  const keyRowGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyZoneW - 0.028 * S, keyH, keyD, 0.003 * S, 1, 2.5, 0.86));
  for (let r = 0; r < rowCount; r++) {
    const rz = kbZ - kbD * 0.34 + r * (keyD + 0.007 * S);
    const rowMesh = makeMesh(`deck_key_row_${r + 1}`, keyRowGeo, matKeycap);
    rowMesh.position.set(keyStartX + keyZoneW * 0.5 + 0.010 * S, L.deckRecessFloorY + 0.005 * S + keyH * 0.5, rz);
    animGroup.add(rowMesh);
  }
  keyRowGeo.dispose();

  const escKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, keyH + 0.001 * S, keyD, 0.003 * S, 1, 2.5, 0.86));
  const escKey = makeMesh('deck_esc_key', escKeyGeo, matEmissive, false);
  escKey.position.set(keyStartX + 0.011 * S, L.deckRecessFloorY + 0.005 * S + keyH * 0.5, kbZ - kbD * 0.34);
  animGroup.add(escKey);
  escKeyGeo.dispose();

  const spaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyZoneW * 0.58, keyH, keyD, 0.003 * S, 1, 2.5, 0.86));
  const spaceKey = makeMesh('deck_spacebar', spaceGeo, matKeycap);
  spaceKey.position.set(keyStartX + keyZoneW * 0.48, L.deckRecessFloorY + 0.005 * S + keyH * 0.5, kbZ + kbD * 0.34);
  animGroup.add(spaceKey);
  spaceGeo.dispose();

  // Right-side Trackball & Upper Tactical Control Strip
  const trackX = kbW * 0.5 - 0.044 * S;
  const trackZ = kbZ + 0.022 * S;
  const cupGeo = makeLatheProfile([
    [0, 0], [L.rTrackball * 1.45, 0], [L.rTrackball * 1.52, 0.007 * S],
    [L.rTrackball * 1.15, 0.011 * S], [L.rTrackball * 0.92, 0.004 * S], [0, 0.004 * S]
  ], 16);
  const trackCup = markNamedPart(makeMesh('deck_trackball_cup', cupGeo, matMetal));
  trackCup.position.set(trackX, L.deckRecessFloorY + 0.004 * S, trackZ);
  animGroup.add(trackCup);
  cupGeo.dispose();

  const ballGeo = new THREE.SphereGeometry(L.rTrackball * 0.84, 14, 10);
  const trackBall = makeMesh('deck_trackball', ballGeo, matEmissive, false);
  trackBall.position.set(trackX, L.deckRecessFloorY + 0.008 * S, trackZ);
  animGroup.add(trackBall);
  ballGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.011 * S], [L.rDial * 0.85, 0.013 * S], [0, 0.013 * S]
  ], 14);
  const gainDial = markNamedPart(makeMesh('deck_gain_dial', dialGeo, matBrass));
  gainDial.position.set(trackX, L.deckRecessFloorY + 0.002 * S, -L.baseD * 0.32);
  animGroup.add(gainDial);
  dialGeo.dispose();

  const swGuardGeo = makeRoundedBox(0.014 * S, 0.009 * S, 0.024 * S, 0.002 * S, 1, 2.4);
  const swPinGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0032 * S, 0.011 * S, 8);
  for (let i = 0; i < 3; i++) {
    const sx = -L.baseW * 0.32 + i * 0.034 * S;
    const guard = makeMesh(`deck_toggle_guard_${i + 1}`, swGuardGeo, matMetal);
    guard.position.set(sx, L.deckRecessFloorY + 0.0045 * S, -L.baseD * 0.32);
    animGroup.add(guard);

    const pin = makeMesh(`deck_toggle_pin_${i + 1}`, swPinGeo, matBrass);
    pin.position.set(sx, L.deckRecessFloorY + 0.009 * S, -L.baseD * 0.32);
    pin.rotation.x = (i === 1 ? -0.35 : 0.35);
    animGroup.add(pin);
  }
  swGuardGeo.dispose();
  swPinGeo.dispose();

  const ledPillGeo = makeRoundedBox(0.018 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const pill = makeMesh(`deck_status_led_${i + 1}`, ledPillGeo, matEmissive, false);
    pill.position.set(-0.028 * S + i * 0.028 * S, L.deckRecessFloorY + 0.004 * S, -L.baseD * 0.32);
    animGroup.add(pill);
  }
  ledPillGeo.dispose();

  // Rear Heatsink Exhaust Fins (Back 3/4 Detail) & Side I/O Expansion Bays
  const finGeo = makeRoundedBox(0.010 * S, L.baseH * 0.56, 0.018 * S, 0.002 * S, 1, 2.4);
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`deck_heatsink_fin_${i + 3}`, finGeo, matMetal);
    fin.position.set(i * 0.026 * S, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const ioRightGeo = makeRecessedPanel(0.016 * S, L.baseH * 0.54, 0.088 * S, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: '+x' });
  const ioRight = makeMesh('deck_io_bay_r', ioRightGeo, matMetal);
  ioRight.position.set(L.baseW * 0.5 + 0.002 * S, L.footH + L.baseH * 0.48, 0.036 * S);
  animGroup.add(ioRight);
  ioRightGeo.dispose();

  const ioLeftGeo = makeRecessedPanel(0.016 * S, L.baseH * 0.54, 0.088 * S, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: '-x' });
  const ioLeft = makeMesh('deck_io_bay_l', ioLeftGeo, matMetal);
  ioLeft.position.set(-L.baseW * 0.5 - 0.002 * S, L.footH + L.baseH * 0.48, 0.036 * S);
  animGroup.add(ioLeft);
  ioLeftGeo.dispose();

  // --- Articulated Clamshell Lid (`lid_pivot` -> `lid_open_offset`) ---
  const hingeGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rHinge, -0.024 * S], [L.rHinge, 0.024 * S], [0, 0.024 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const hBarrel = makeMesh(`deck_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hBarrel.rotation.z = Math.PI / 2;
    hBarrel.position.set(sx * (L.baseW * 0.30), L.hingeY, L.hingeZ + 0.006 * S);
    animGroup.add(hBarrel);
  }
  hingeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.96, 0, 0] });

  const lidRecessD = L.lidH * 0.44;
  const lidGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.baseW, L.lidH, L.baseD, 0.024 * S, lidRecessD, 0.007 * S, { upAxis: '-y' }
  ));
  const lidMesh = markNamedPart(makeMesh('cyberdeck_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.lidH + 0.005 * S, 0.032 * S, 0.007 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const lb = makeMesh(`lid_bumper_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, lidBumperGeo, matRubber);
      lb.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.lidH * 0.5, sz === 1 ? L.baseD - 0.010 * S : 0.012 * S);
      lidOffset.add(lb);
    }
  }
  lidBumperGeo.dispose();

  // Recessed Terminal Display Backing, Decal & Protective Glass
  const screenW = L.baseW - 0.064 * S;
  const screenD = L.baseD - 0.068 * S;
  const screenBackGeo = makeRoundedBox(screenW, 0.005 * S, screenD, 0.0015 * S, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('lid_screen_back', screenBackGeo, matRubber));
  screenBack.position.set(0, lidRecessD + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('lid_terminal_ui', screenBack, matScreenDecal, [screenW * 0.96, screenD * 0.94], {
    face: '-y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.98, 0.003 * S, screenD * 0.96, 0.001 * S, 1, 2.2);
  const screenGlass = makeMesh('lid_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, lidRecessD * 0.40, L.baseD * 0.5);
  lidOffset.add(screenGlass);
  screenGlassGeo.dispose();

  const camGeo = makeRoundedBox(0.034 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const camBody = makeMesh('lid_webcam', camGeo, matRubber);
  camBody.position.set(0, 0.003 * S, L.baseD - 0.014 * S);
  lidOffset.add(camBody);
  camGeo.dispose();

  const camLed = makeMesh('lid_webcam_led', new THREE.SphereGeometry(0.0035 * S, 8, 6), matEmissive, false);
  camLed.position.set(0.010 * S, 0.001 * S, L.baseD - 0.014 * S);
  lidOffset.add(camLed);

  // Outer Armored Lid Back Ribs, Status Strip & Badge Stencil (Back 3/4 + Top-Down Polish)
  const armorPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.baseW * 0.36, -L.baseD * 0.32],
    [L.baseW * 0.36, -L.baseD * 0.32],
    [L.baseW * 0.42, 0],
    [L.baseW * 0.36, L.baseD * 0.32],
    [-L.baseW * 0.36, L.baseD * 0.32],
    [-L.baseW * 0.42, 0]
  ], 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const armorPlate = markNamedPart(makeMesh('lid_armor_plate', armorPlateGeo, matRubber));
  armorPlate.position.set(0, L.lidH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(armorPlate);
  armorPlateGeo.dispose();

  mountSurfaceDecal('lid_back_stencil', armorPlate, matLidBadgeDecal, [L.baseW * 0.48, L.baseD * 0.34], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const lidLedGeo = makeRoundedBox(L.baseW * 0.28, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const lidBackLed = makeMesh('lid_back_led_strip', lidLedGeo, matEmissive, false);
  lidBackLed.position.set(0, L.lidH + 0.009 * S, L.baseD * 0.84);
  lidOffset.add(lidBackLed);
  lidLedGeo.dispose();

  // --- Modular Structure Toggle: Dual SDR Antenna Array + Hardware Data Dongle ---
  if (L.antennaArray) {
    const podW = 0.028 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, L.baseH * 0.78, 0.062 * S, 0.006 * S, 2, L.smooth));
    const smaGeo = makeLatheProfile([
      [0, 0], [L.rAntenna * 1.9, 0], [L.rAntenna * 1.9, 0.014 * S],
      [L.rAntenna * 1.4, 0.018 * S], [0, 0.018 * S]
    ], 8);
    const mastGeo = makeTaperedTube([
      [0, 0.012 * S, 0],
      [0, 0.11 * S, 0],
      [0, 0.22 * S, 0]
    ], [L.rAntenna * 1.15, L.rAntenna * 0.95, L.rAntenna * 0.65], 10, 8);
    const sleeveGeo = makeLatheProfile([
      [0, 0.045 * S], [L.rAntenna * 1.75, 0.050 * S],
      [L.rAntenna * 1.75, 0.105 * S], [0, 0.110 * S]
    ], 10);
    const tipGeo = new THREE.SphereGeometry(L.rAntenna * 0.95, 8, 6);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const podX = sx * (L.baseW * 0.5 + podW * 0.42);
      const podZ = -L.baseD * 0.34;
      const pod = markNamedPart(makeMesh(`rf_booster_pod_${side}`, podGeo, matBody));
      pod.position.set(podX, L.footH + L.baseH * 0.5, podZ);
      animGroup.add(pod);

      const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, animGroup, [
        sx * (L.baseW * 0.5 + podW * 0.52),
        L.footH + L.baseH * 0.86,
        podZ
      ], {
        role: 'antenna_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-90, 20] }
      }));
      const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.08, 0, -sx * 0.12] });

      const sma = makeMesh(`antenna_sma_${side}`, smaGeo, matBrass);
      antOffset.add(sma);

      const mast = makeMesh(`antenna_mast_${side}`, mastGeo, matRubber);
      antOffset.add(mast);

      const sleeve = makeMesh(`antenna_sleeve_${side}`, sleeveGeo, matMetal);
      antOffset.add(sleeve);

      const tip = makeMesh(`antenna_tip_${side}`, tipGeo, matEmissive, false);
      tip.position.set(0, 0.222 * S, 0);
      antOffset.add(tip);
    }
    podGeo.dispose();
    smaGeo.dispose();
    mastGeo.dispose();
    sleeveGeo.dispose();
    tipGeo.dispose();

    // Right-side decryption dongle & armored jumper cable
    const dongleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, L.smooth));
    const dongle = markNamedPart(makeMesh('side_data_dongle', dongleGeo, matMetal));
    dongle.position.set(L.baseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.48, 0.036 * S);
    animGroup.add(dongle);
    dongleGeo.dispose();

    const dongleLed = makeMesh('side_dongle_led', new THREE.BoxGeometry(0.006 * S, 0.005 * S, 0.012 * S), matEmissive, false);
    dongleLed.position.set(L.baseW * 0.5 + 0.041 * S, L.footH + L.baseH * 0.48, 0.036 * S);
    animGroup.add(dongleLed);

    const cableGeo = makeTaperedTube([
      [L.baseW * 0.5 + 0.026 * S, L.footH + L.baseH * 0.48, 0.024 * S],
      [L.baseW * 0.5 + 0.052 * S, L.footH + L.baseH * 0.44, -0.020 * S],
      [L.baseW * 0.5 + 0.046 * S, L.footH + L.baseH * 0.48, -0.068 * S],
      [L.baseW * 0.5 + 0.018 * S, L.footH + L.baseH * 0.50, -L.baseD * 0.34]
    ], 0.0045 * S, 14, 6);
    const cable = makeMesh('side_jumper_cable', cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // --- Standard Sockets & Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.deckRecessFloorY + 0.018 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.48, 0.036 * S], [0, Math.PI / 2, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_cyberdeck_body',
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