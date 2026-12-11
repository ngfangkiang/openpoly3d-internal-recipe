// Asset: encrypted_laptop_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Ruggedized hinged cyberdeck field terminal with recessed mechanical keyboard,
// encrypted display UI, biometric scanner, and modular hardware cipher dongle + folding antenna.

export const meta = {
  id: 'encrypted_laptop_terminal',
  name: 'Encrypted Laptop Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'laptop', 'terminal', 'cyberdeck', 'encrypted', 'prop', 'computer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Keyboard deck surface for placing data cartridges, smartcards, or hologram VFX',
    top_stack: 'Outer top surface of the armored lid for stacking notebooks or small field gear',
    slot_1: 'Left-side armored expansion port for plugging external cipher keys or cable rigs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_obsidian',
      options: ['tactical_obsidian', 'field_olive', 'arctic_cipher']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasCryptoModule: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Cyberdeck',
      values: { colorway: 'tactical_obsidian', accentColor: '', terminalWidth: 0.58, hasCryptoModule: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Unit',
      values: { colorway: 'field_olive', accentColor: '', terminalWidth: 0.46, hasCryptoModule: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Command Cipher Station',
      values: { colorway: 'arctic_cipher', accentColor: '', terminalWidth: 0.72, hasCryptoModule: true, openAmount: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Terminal',
      values: { colorway: 'tactical_obsidian', accentColor: '#00E5FF', terminalWidth: 0.62, hasCryptoModule: true, openAmount: 0.9, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Field Recon Half-Open',
      values: { colorway: 'field_olive', accentColor: '#FF9E2C', terminalWidth: 0.54, hasCryptoModule: false, openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hardware_cipher_dongle',
    'armored_data_briefcase',
    'portable_signal_jammer',
    'crt_field_oscilloscope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_obsidian', 'field_olive', 'arctic_cipher'], 'tactical_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalWidth = clamp(options.terminalWidth, 0.46, 0.72, 0.58);
  const hasCryptoModule = options.hasCryptoModule !== undefined ? Boolean(options.hasCryptoModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalWidth, hasCryptoModule, openAmount, nightMode, scale: scaleVal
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
    tactical_obsidian: { chassis: '#3A414A', rubber: '#22262C', metal: '#9AA6B4', darkMetal: '#2B3139', keycap: '#323842', accent: '#00E5FF', screenBg: '#071722' },
    field_olive:       { chassis: '#4E5B45', rubber: '#262A24', metal: '#B8A26A', darkMetal: '#31372D', keycap: '#363C32', accent: '#FF9E2C', screenBg: '#191307' },
    arctic_cipher:     { chassis: '#CFD7E0', rubber: '#3A424D', metal: '#7D8B99', darkMetal: '#3C444F', keycap: '#48525E', accent: '#00E5FF', screenBg: '#081A24' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_obsidian;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = terminalWidth * S;
  const baseD = 0.42 * S;
  const baseH = 0.068 * S;
  const footH = 0.016 * S;
  const recessBorder = 0.032 * S;
  const recessDepth = 0.014 * S;
  const baseTopY = footH + baseH;
  const deckY = baseTopY - recessDepth;
  const lidW = baseW - 0.012 * S;
  const lidD = baseD - 0.022 * S;
  const lidThick = 0.040 * S;
  const lidRecessBorder = 0.034 * S;
  const lidRecessDepth = 0.014 * S;
  const lidHingeY = baseTopY + 0.002 * S;
  const lidHingeZ = -baseD * 0.5 + 0.024 * S;
  const rHinge = 0.017 * S;
  const rAntenna = 0.008 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, recessBorder, recessDepth,
    baseTopY, deckY, lidW, lidD, lidThick, lidRecessBorder, lidRecessDepth,
    lidHingeY, lidHingeZ, rHinge, rAntenna, smooth
  });

  const matChassis = makeMat('mat_term_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.66,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_term_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_term_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_term_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matKeycap = makeMat('mat_term_keycap', 'secondary_trim', {
    color: pal.keycap,
    roughness: 0.76,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#A9E4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const matLed = makeMat('mat_term_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_term_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = ledHex;
    ctx2d.globalAlpha = 0.22;
    ctx2d.lineWidth = 1;
    for (let gx = 24; gx < w; gx += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('AES-512 // CIPHER TERMINAL', 26, 37, w - 140);
    ctx2d.fillText('LOCKED', w - 98, 37, 78);

    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('> HANDSHAKE: VERIFIED [OK]', 28, 82, w * 0.56);
    ctx2d.fillText('> KEY_HASH: 9F4A-7C2E-88B1', 28, 108, w * 0.56);
    ctx2d.fillText('> TUNNEL:   QUANTUM_RELAY_04', 28, 134, w * 0.56);
    ctx2d.fillText('> CIPHER:   ACTIVE // 4096-BIT', 28, 160, w * 0.56);

    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 184, w * 0.54, 104);
    ctx2d.beginPath();
    for (let i = 0; i <= 36; i++) {
      const px = 36 + (i / 36) * (w * 0.54 - 16);
      const py = 236 + Math.sin(i * 0.65) * 26 * Math.cos(i * 0.22);
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    const cx = w * 0.78;
    const cy = h * 0.56;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(cx - 22, cy - 6, 44, 34);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 8, 14, Math.PI, 0);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 10, 5, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 320,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 0.92 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matLidBadge = makeCanvasDecal('mat_term_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(20, 20, 14, h - 40);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SEC-TERM IV', 48, 52, w - 68);
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = '15px monospace';
    ctx2d.fillText('ENCRYPTED FIELD UNIT', 48, 80, w - 68);
  }, {
    width: 256,
    height: 104,
    roughness: 0.36,
    metalness: 0.28,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_term_chassis) matByName.mat_term_chassis.color.set(p.chassis);
    if (matByName.mat_term_rubber) matByName.mat_term_rubber.color.set(p.rubber);
    if (matByName.mat_term_metal) matByName.mat_term_metal.color.set(p.metal);
    if (matByName.mat_term_dark_metal) matByName.mat_term_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_term_keycap) matByName.mat_term_keycap.color.set(p.keycap);
    if (matByName.mat_term_led) {
      matByName.mat_term_led.color.set(aHex);
      setDayEmissive(matByName.mat_term_led, aHex, 0.26);
      setNightEmissive(matByName.mat_term_led, aHex, 1.50);
    }
    if (matByName.mat_term_screen_decal) {
      setDayEmissive(matByName.mat_term_screen_decal, aHex, 0.24);
      setNightEmissive(matByName.mat_term_screen_decal, aHex, 0.92);
    }
  });

  // ---- Primary Base Chassis (Recessed Keyboard Deck) ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.recessBorder, L.recessDepth, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('terminal_base_body', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.072 * S, L.footH + 0.008 * S, 0.064 * S, 0.008 * S, 1, L.smooth);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.056 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`terminal_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`terminal_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`terminal_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.baseTopY + 0.004 * S, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // ---- Keyboard Deck, Mechanical Keycaps, Trackpad & Biometric Scanner ----
  const innerW = L.baseW - L.recessBorder * 2 - 0.008 * S;
  const innerD = L.baseD - L.recessBorder * 2 - 0.008 * S;
  const deckPlateGeo = makeRoundedBox(innerW, 0.008 * S, innerD, 0.003 * S, 1, 2.4);
  const deckPlate = markNamedPart(makeMesh('keyboard_deck_plate', deckPlateGeo, matDarkMetal));
  deckPlate.position.set(0, L.deckY + 0.003 * S, 0);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const kbW = innerW * 0.90;
  const keyH = 0.012 * S;
  const keyD = 0.026 * S;
  const kbStartZ = -innerD * 0.36;
  const rowStepZ = 0.034 * S;

  const rowGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW, keyH, keyD, 0.004 * S, 1, 2.5, 0.92));
  for (let r = 0; r < 4; r++) {
    const kRow = makeMesh(`keyboard_row_${r + 1}`, rowGeo, matKeycap);
    kRow.position.set(0, L.deckY + 0.007 * S + keyH * 0.5, kbStartZ + r * rowStepZ);
    animGroup.add(kRow);
  }
  rowGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, keyH + 0.003 * S, keyD + 0.002 * S, 0.004 * S, 1, 2.5));
  const escKey = makeMesh('keyboard_key_esc', escGeo, matMetal);
  escKey.position.set(-kbW * 0.5 + 0.018 * S, L.deckY + 0.008 * S + keyH * 0.5, kbStartZ);
  animGroup.add(escKey);
  escGeo.dispose();

  const spaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW * 0.44, keyH, keyD, 0.004 * S, 1, 2.5, 0.92));
  const spaceKey = makeMesh('keyboard_spacebar', spaceGeo, matKeycap);
  spaceKey.position.set(-kbW * 0.05, L.deckY + 0.007 * S + keyH * 0.5, kbStartZ + 4 * rowStepZ);
  animGroup.add(spaceKey);
  spaceGeo.dispose();

  const modGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW * 0.21, keyH, keyD, 0.004 * S, 1, 2.5, 0.92));
  for (const [mTag, mx] of [['l', -kbW * 0.39], ['r', kbW * 0.34]]) {
    const mKey = makeMesh(`keyboard_mod_${mTag}`, modGeo, matKeycap);
    mKey.position.set(mx, L.deckY + 0.007 * S + keyH * 0.5, kbStartZ + 4 * rowStepZ);
    animGroup.add(mKey);
  }
  modGeo.dispose();

  const padW = Math.min(0.145 * S, innerW * 0.32);
  const padD = 0.088 * S;
  const padZ = innerD * 0.31;
  const padGeo = makeRoundedBox(padW, 0.007 * S, padD, 0.003 * S, 1, 2.4);
  const trackpad = markNamedPart(makeMesh('terminal_trackpad', padGeo, matChassis));
  trackpad.position.set(-0.02 * S, L.deckY + 0.006 * S, padZ);
  animGroup.add(trackpad);
  padGeo.dispose();

  const clickGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW * 0.46, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  for (const [cTag, cx] of [['l', -padW * 0.25], ['r', padW * 0.25]]) {
    const btn = makeMesh(`trackpad_click_${cTag}`, clickGeo, matMetal);
    btn.position.set(-0.02 * S + cx, L.deckY + 0.008 * S, padZ + padD * 0.5 + 0.014 * S);
    animGroup.add(btn);
  }
  clickGeo.dispose();

  // Biometric fingerprint scanner (right palm rest affordance)
  const bioX = innerW * 0.33;
  const bioZ = padZ + 0.004 * S;
  const bioBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.010 * S, 0.064 * S, 0.008 * S, 1, 2.6));
  const bioBase = markNamedPart(makeMesh('biometric_scanner_base', bioBaseGeo, matMetal));
  bioBase.position.set(bioX, L.deckY + 0.008 * S, bioZ);
  animGroup.add(bioBase);
  bioBaseGeo.dispose();

  const bioRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0038 * S, 8, 16);
  const bioRing = makeMesh('biometric_scanner_led', bioRingGeo, matLed, false);
  bioRing.rotation.x = Math.PI * 0.5;
  bioRing.position.set(bioX, L.deckY + 0.014 * S, bioZ);
  animGroup.add(bioRing);
  bioRingGeo.dispose();

  // Localized status LED strip above keyboard
  const ledStripGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`status_led_${i + 1}`, ledStripGeo, matLed, false);
    led.position.set(-innerW * 0.36 + i * 0.036 * S, L.deckY + 0.009 * S, -innerD * 0.46);
    animGroup.add(led);
  }
  ledStripGeo.dispose();

  // ---- Front Latches, Side I/O Bay, Side Vents & Rear Heat-Sink Spine ----
  const frontLatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.016 * S], [0.024 * S, 0.016 * S], [0.020 * S, -0.016 * S], [-0.020 * S, -0.016 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [lTag, lx] of [['l', -L.baseW * 0.28], ['r', L.baseW * 0.28]]) {
    const latch = makeMesh(`front_latch_${lTag}`, frontLatchGeo, matMetal);
    latch.position.set(lx, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.005 * S);
    animGroup.add(latch);
  }
  frontLatchGeo.dispose();

  const ioBayGeo = makeRecessedPanel(0.022 * S, L.baseH * 0.62, 0.16 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
  const ioBay = markNamedPart(makeMesh('side_io_bay_l', ioBayGeo, matDarkMetal));
  ioBay.position.set(-L.baseW * 0.5 - 0.002 * S, L.footH + L.baseH * 0.50, 0.02 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.014 * S, L.baseH * 0.42, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 4; v++) {
    const fin = makeMesh(`side_vent_${v + 1}`, ventFinGeo, matDarkMetal);
    fin.position.set(L.baseW * 0.5 + 0.002 * S, L.footH + L.baseH * 0.50, -0.06 * S + v * 0.036 * S);
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  // Rear armored battery pack & heat-sink fins (back_34 detail)
  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.68, L.baseH * 0.72, 0.030 * S, 0.008 * S, 1, L.smooth));
  const batteryPack = markNamedPart(makeMesh('rear_battery_spine', batteryGeo, matDarkMetal));
  batteryPack.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const rearFinGeo = makeRoundedBox(0.012 * S, L.baseH * 0.54, 0.016 * S, 0.002 * S, 1, 2.2);
  for (let f = -2; f <= 2; f++) {
    const rFin = makeMesh(`rear_heatsink_${f + 3}`, rearFinGeo, matMetal);
    rFin.position.set(f * 0.034 * S, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(rFin);
  }
  rearFinGeo.dispose();

  // Twin cylindrical barrel hinges at rear deck
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S], [L.rHinge * 0.85, -0.044 * S], [L.rHinge, -0.038 * S],
    [L.rHinge, 0.038 * S], [L.rHinge * 0.85, 0.044 * S], [0, 0.044 * S]
  ], 14));
  for (const [hTag, hx] of [['l', -L.baseW * 0.30], ['r', L.baseW * 0.30]]) {
    const barrel = makeMesh(`hinge_barrel_${hTag}`, hingeGeo, matMetal);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(barrel);
  }
  hingeGeo.dispose();

  // ---- Optional Modular Crypto Hardware (Structure Knob: Dongle + Antenna + Carry Handle) ----
  if (hasCryptoModule) {
    // 1. Left-side hardware encryption dongle with core_pivot energy core
    const dongleX = -L.baseW * 0.5 - 0.042 * S;
    const dongleY = L.footH + L.baseH * 0.50;
    const dongleZ = 0.04 * S;

    const donglePlug = makeStrutBetween(
      'crypto_dongle_plug',
      [-L.baseW * 0.5 + 0.006 * S, dongleY, dongleZ],
      [dongleX + 0.022 * S, dongleY, dongleZ],
      [0.010 * S, 0.010 * S],
      matMetal,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(donglePlug);

    const dongleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.6));
    const dongleBody = markNamedPart(makeMesh('crypto_dongle_body', dongleBodyGeo, matDarkMetal));
    dongleBody.position.set(dongleX - 0.010 * S, dongleY, dongleZ);
    animGroup.add(dongleBody);
    dongleBodyGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [dongleX - 0.044 * S, dongleY, dongleZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-180, 180] }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const coreGem = makeMesh('crypto_core_crystal', coreGeo, matLed, false);
    corePivot.add(coreGem);
    coreGeo.dispose();

    // 2. Folding tactical comms antenna mounted outside lid width (zero sweep clip)
    const antPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [-L.baseW * 0.5 - 0.016 * S, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.006 * S], {
      role: 'antenna_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-90, 0] },
      defaultOpenRatio: openAmount
    }));
    const antFoldRad = (1.0 - openAmount) * 1.45;
    const antOffset = makeOffsetGroup(antPivot, 'antenna_fold_offset', { rot: [0, 0, antFoldRad] });

    const antMount = makeStrutBetween(
      'antenna_collar_bridge',
      [0.022 * S, 0, 0],
      [0, 0, 0],
      [0.012 * S, 0.012 * S],
      matMetal,
      { embed: 0.008 * S, radialSeg: 8, parent: antPivot }
    );
    markNamedPart(antMount);

    const antGeo = makeLatheProfile([
      [0, 0], [L.rAntenna * 1.6, 0], [L.rAntenna * 1.5, 0.036 * S],
      [L.rAntenna * 0.95, 0.042 * S], [L.rAntenna * 0.65, 0.22 * S],
      [L.rAntenna * 1.15, 0.235 * S], [L.rAntenna * 0.8, 0.255 * S], [0, 0.26 * S]
    ], 10);
    const antMast = markNamedPart(makeMesh('comms_antenna_mast', antGeo, matRubber));
    antOffset.add(antMast);
    antGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(L.rAntenna * 0.95, 8, 6);
    const antTip = makeMesh('comms_antenna_led', antTipGeo, matLed, false);
    antTip.position.set(0, 0.258 * S, 0);
    antOffset.add(antTip);
    antTipGeo.dispose();

    // 3. Integrated front armored carry handle
    const handleW = L.baseW * 0.42;
    const handleZ = L.baseD * 0.5 + 0.046 * S;
    const handleY = L.footH + L.baseH * 0.44;
    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.5));
    const handleBar = markNamedPart(makeMesh('carry_handle_grip', handleBarGeo, matRubber));
    handleBar.position.set(0, handleY, handleZ);
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    for (const [gTag, gx] of [['l', -handleW * 0.44], ['r', handleW * 0.44]]) {
      makeStrutBetween(
        `carry_handle_arm_${gTag}`,
        [gx, handleY, L.baseD * 0.5 - 0.006 * S],
        [gx, handleY, handleZ],
        [0.010 * S, 0.010 * S],
        matMetal,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // ---- Hinged Display Lid (Zeroed Rest Pose + Recessed Screen + Back Armor) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.84, 0, 0] });

  const lidShellGeo = makeRecessedPanel(L.lidW, L.lidThick, L.lidD, L.lidRecessBorder, L.lidRecessDepth, 0.010 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('terminal_lid_shell', lidShellGeo, matChassis));
  lidShell.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Lid 4-corner shock bumpers
  const lidBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.lidThick + 0.008 * S, 0.052 * S, 0.011 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const [zTag, lz] of [['b', 0.020 * S], ['f', L.lidD - 0.020 * S]]) {
      const lb = makeMesh(`lid_bumper_${sx > 0 ? 'l' : 'r'}_${zTag}`, lidBumpGeo, matRubber);
      lb.position.set(sx * (L.lidW * 0.5 - 0.016 * S), L.lidThick * 0.5, lz);
      lidOffset.add(lb);
    }
  }
  lidBumpGeo.dispose();

  // Outer armored ribs & serial badge on lid back (+Y face -> back_34 & top_down focal detail)
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, L.lidD * 0.74, 0.004 * S, 1, 2.5));
  for (const [rTag, rx] of [['l', -L.lidW * 0.30], ['r', L.lidW * 0.30]]) {
    const rib = makeMesh(`lid_armor_rib_${rTag}`, lidRibGeo, matDarkMetal);
    rib.position.set(rx, L.lidThick + 0.004 * S, L.lidD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  mountSurfaceDecal('lid_top_stencil', lidShell, matLidBadge, [L.lidW * 0.38, L.lidD * 0.22], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Recessed Encrypted Display Backing, Decal & Protective Anti-Glare Glass
  const screenW = L.lidW - L.lidRecessBorder * 2 - 0.008 * S;
  const screenD = L.lidD - L.lidRecessBorder * 2 - 0.008 * S;
  const screenBackGeo = makeRoundedBox(screenW, 0.006 * S, screenD, 0.002 * S, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('terminal_screen_backing', screenBackGeo, matDarkMetal));
  screenBack.position.set(0, L.lidRecessDepth + 0.002 * S, L.lidD * 0.5);
  lidOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('terminal_screen_ui', screenBack, matScreenDecal, [screenW * 0.96, screenD * 0.96], {
    face: '-y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const glassGeo = makeRoundedBox(screenW * 0.99, 0.004 * S, screenD * 0.99, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('terminal_screen_glass', glassGeo, matGlass, false);
  screenGlass.position.set(0, L.lidRecessDepth - 0.006 * S, L.lidD * 0.5);
  lidOffset.add(screenGlass);
  glassGeo.dispose();

  // Top bezel optical sensor / webcam + indicator LED
  const camGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const camBar = makeMesh('lid_optical_sensor', camGeo, matDarkMetal);
  camBar.position.set(0, 0.004 * S, L.lidD - L.lidRecessBorder * 0.52);
  lidOffset.add(camBar);
  camGeo.dispose();

  const camLedGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const camLed = makeMesh('lid_sensor_led', camLedGeo, matLed, false);
  camLed.position.set(0.016 * S, -0.001 * S, L.lidD - L.lidRecessBorder * 0.52);
  lidOffset.add(camLed);
  camLedGeo.dispose();

  // Twin lid front clasps mating with base latches
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  for (const [cTag, cx] of [['l', -L.lidW * 0.28], ['r', L.lidW * 0.28]]) {
    const clasp = makeMesh(`lid_clasp_${cTag}`, claspGeo, matMetal);
    clasp.position.set(cx, L.lidThick * 0.36, L.lidD + 0.005 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // ---- Standard Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.020 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - 0.008 * S, L.footH + L.baseH * 0.50, 0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_terminal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidShell, {
    name: 'col_terminal_lid',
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