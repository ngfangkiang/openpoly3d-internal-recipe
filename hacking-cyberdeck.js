// Asset: hacking_cyberdeck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Ruggedized clamshell cyberdeck with hinged terminal screen, mechanical keyboard,
// trackball pod, glowing neural core, and optional folding signal array & ICE cartridge.

export const meta = {
  id: 'hacking_cyberdeck',
  name: 'Hacking Cyberdeck',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hackable_terminal', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'cyberdeck', 'hacking', 'retro_tech', 'terminal', 'computer', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed keyboard bay for data chips, dongles, or status VFX',
    top_stack: 'Top outer armor shell of the hinged display lid for stacking small props',
    slot_1: 'Right-side expansion port for plug-in ICE-breaker cartridges or neural cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_runner',
      options: ['midnight_runner', 'amber_mainframe', 'mil_spec_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasSignalArray: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Midnight Runner Deck',
      values: { colorway: 'midnight_runner', accentColor: '', deckWidth: 0.56, hasSignalArray: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Field Deck',
      values: { colorway: 'mil_spec_olive', accentColor: '', deckWidth: 0.44, hasSignalArray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Amber Mainframe Rig',
      values: { colorway: 'amber_mainframe', accentColor: '', deckWidth: 0.72, hasSignalArray: true, openAmount: 0.95, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Breach Active',
      values: { colorway: 'midnight_runner', accentColor: '#00E5FF', deckWidth: 0.60, hasSignalArray: true, openAmount: 0.90, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Stealth Deck',
      values: { colorway: 'amber_mainframe', accentColor: '#FF3B6B', deckWidth: 0.64, hasSignalArray: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'neon_data_terminal',
    'portable_tape_deck',
    'emp_breach_charge',
    'holo_storage_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_runner', 'amber_mainframe', 'mil_spec_olive'], 'midnight_runner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.44, 0.72, 0.56);
  const hasSignalArray = options.hasSignalArray !== undefined ? Boolean(options.hasSignalArray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasSignalArray, openAmount, nightMode, scale: scaleVal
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
    midnight_runner: {
      chassis: '#343B47',
      bumper: '#232830',
      keycap: '#4A5363',
      metal: '#A6B4C4',
      brass: '#D4A24C',
      cable: '#C93B4B',
      emissive: '#00E5FF',
      screenBg: '#091822'
    },
    amber_mainframe: {
      chassis: '#524B42',
      bumper: '#2B2723',
      keycap: '#6E6458',
      metal: '#B5ADA0',
      brass: '#E2AC44',
      cable: '#D97B29',
      emissive: '#FF9E2C',
      screenBg: '#1D1408'
    },
    mil_spec_olive: {
      chassis: '#465442',
      bumper: '#262C25',
      keycap: '#3B4239',
      metal: '#8F9B94',
      brass: '#C9A449',
      cable: '#3B8C5A',
      emissive: '#3FB950',
      screenBg: '#0A1C12'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_runner;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const baseW = deckWidth * S;
  const baseH = 0.084 * S;
  const baseD = 0.36 * S;
  const footH = 0.016 * S;
  const lidH = 0.048 * S;
  const wallBorder = 0.030 * S;
  const wellDepth = baseH * 0.38;
  const wellFloorY = footH + baseH - wellDepth;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const maxOpenRad = 1.96;
  const rTrackball = 0.022 * S;
  const rDial = 0.017 * S;
  const rHinge = 0.015 * S;
  const lidRecessDepth = lidH * 0.56;
  const lidShellBotY = 0.004 * S;
  const screenW = baseW - wallBorder * 2.5;
  const screenD = baseD - wallBorder * 2.6;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, wallBorder, wellDepth, wellFloorY,
    lidHingeY, lidHingeZ, maxOpenRad, rTrackball, rDial, rHinge,
    lidRecessDepth, lidShellBotY, screenW, screenD, smooth, hasSignalArray
  });

  const matChassis = makeMat('mat_deck_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.70, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_deck_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKeycap = makeMat('mat_deck_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.46, metalness: 0.05
  });
  const matMetal = makeMat('mat_deck_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCable = makeMat('mat_deck_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_deck_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.09, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_deck_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_deck_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = glowHex;
    ctx2d.globalAlpha = 0.22;
    ctx2d.lineWidth = 1;
    for (let y = 8; y < h; y += 8) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillStyle = '#091118';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ICE-BREAKER OS v4.9 // ROOT ACCESS', 22, 34, w - 44);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 16px monospace';
    const lines = [
      '> SCANNING SUBNET 192.168.99.0/24 ... OK',
      '> BYPASSING DAEMON FIREWALL [PORT 443]',
      '> INJECTING PAYLOAD 0x7F_A9_C2_FF',
      '> DECRYPTING VAULT KEY: 87% COMPLETE',
      '> TRACE RISK: LOW  |  LINK: ENCRYPTED'
    ];
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillText(lines[i], 24, 76 + i * 26, w * 0.62);
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, h - 48, w * 0.60, 22);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, h - 44, w * 0.50, 14);

    const cx = w * 0.80;
    const cy = h * 0.58;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(cx + 22, cy - 16, 6, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.24, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.34,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matTopStencil = makeCanvasDecal('mat_deck_top_stencil', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#1E232B',
      primaryColor: pal.brass,
      accentColor: glowHex,
      transparentBg: false
    });
    ctx2d.fillStyle = 'rgba(18, 22, 28, 0.84)';
    ctx2d.fillRect(14, h * 0.24, w - 28, h * 0.52);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(14, h * 0.24, w - 28, h * 0.52);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DECK-09 // CYBER', w * 0.5, h * 0.56, w - 44);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('MK-IV NEURAL BREACH UNIT', w * 0.5, h * 0.70, w - 44);
  }, {
    width: 256, height: 128,
    transparent: false,
    roughness: 0.44, metalness: 0.16
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_runner;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_deck_chassis) matByName.mat_deck_chassis.color.set(p.chassis);
    if (matByName.mat_deck_bumper) matByName.mat_deck_bumper.color.set(p.bumper);
    if (matByName.mat_deck_keycap) matByName.mat_deck_keycap.color.set(p.keycap);
    if (matByName.mat_deck_metal) matByName.mat_deck_metal.color.set(p.metal);
    if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
    if (matByName.mat_deck_cable) matByName.mat_deck_cable.color.set(p.cable);
    if (matByName.mat_deck_emissive) {
      matByName.mat_deck_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_deck_emissive, gHex, 0.26);
      setNightEmissive(matByName.mat_deck_emissive, gHex, 1.35);
    }
    if (matByName.mat_deck_screen_decal) {
      setDayEmissive(matByName.mat_deck_screen_decal, gHex, 0.34);
      setNightEmissive(matByName.mat_deck_screen_decal, gHex, 1.10);
    }
  });

  // ---- Primary Base Chassis & Rubberized Feet ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.wellDepth, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('deck_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- Side Rubber Bumpers & Front Palm Rest / Guard Bar ----
  const sideBumperGeo = makeRoundedBox(0.024 * S, L.baseH * 0.72, L.baseD * 0.86, 0.008 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`deck_bumper_${sx > 0 ? 'l' : 'r'}`, sideBumperGeo, matBumper));
    bumper.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(bumper);
  }
  sideBumperGeo.dispose();

  const palmGeo = makeRoundedBox(L.baseW * 0.74, 0.012 * S, 0.056 * S, 0.004 * S, 1, 2.4);
  const palmRest = markNamedPart(makeMesh('deck_palm_rest', palmGeo, matBumper));
  palmRest.position.set(-L.baseW * 0.04, L.wellFloorY + 0.004 * S, L.baseD * 0.5 - L.wallBorder - 0.032 * S);
  animGroup.add(palmRest);
  palmGeo.dispose();

  const guardBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.034 * S, 0.004 * S, 1, 2.6));
  const guardSpan = L.baseW * 0.34;
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`deck_guard_brk_${sx > 0 ? 'l' : 'r'}`, guardBracketGeo, matMetal);
    brk.position.set(sx * guardSpan, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(brk);
  }
  guardBracketGeo.dispose();
  makeStrutBetween('deck_front_guard_bar',
    [-guardSpan, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.024 * S],
    [guardSpan, L.footH + L.baseH * 0.42, L.baseD * 0.5 + 0.024 * S],
    0.008 * S, matMetal, { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
  );

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.030 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const frontLatch = markNamedPart(makeMesh('deck_front_latch', latchGeo, matBrass));
  frontLatch.position.set(0, L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(frontLatch);
  latchGeo.dispose();

  // ---- Mechanical Keyboard Deck & Trackball Control Pod ----
  const kbW = L.baseW * 0.62;
  const kbCenterX = -L.baseW * 0.11;
  const kbStartZ = -L.baseD * 0.5 + L.wallBorder + 0.030 * S;
  const rowStepZ = 0.044 * S;

  const kbBackGeo = makeRoundedBox(kbW + 0.014 * S, 0.006 * S, rowStepZ * 4.5, 0.002 * S, 1, 2.2);
  const kbBack = makeMesh('deck_kb_backplate', kbBackGeo, matEmissive, false);
  kbBack.position.set(kbCenterX, L.wellFloorY + 0.001 * S, kbStartZ + rowStepZ * 1.75);
  animGroup.add(kbBack);
  kbBackGeo.dispose();

  const keyH = Math.min(0.018 * S, L.wellDepth - 0.010 * S);
  const keyCols = 8;
  const keyPitchX = kbW / keyCols;
  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyPitchX * 0.82, keyH, 0.030 * S, 0.004 * S, 1, 2.4, 0.84));
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < keyCols; c++) {
      const isExec = r === 2 && c === keyCols - 1;
      const kx = kbCenterX - kbW * 0.5 + (c + 0.5) * keyPitchX;
      const kz = kbStartZ + r * rowStepZ;
      const key = makeMesh(`deck_key_r${r}_c${c}`, keyCapGeo, isExec ? matEmissive : matKeycap, !isExec);
      key.position.set(kx, L.wellFloorY + keyH * 0.5 + 0.003 * S, kz);
      animGroup.add(key);
    }
  }
  keyCapGeo.dispose();

  const spaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW * 0.56, keyH, 0.030 * S, 0.004 * S, 1, 2.4, 0.86));
  const spaceBar = makeMesh('deck_key_spacebar', spaceGeo, matKeycap);
  spaceBar.position.set(kbCenterX - kbW * 0.06, L.wellFloorY + keyH * 0.5 + 0.003 * S, kbStartZ + 3 * rowStepZ);
  animGroup.add(spaceBar);
  spaceGeo.dispose();

  const modKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW * 0.16, keyH, 0.030 * S, 0.004 * S, 1, 2.4, 0.86));
  for (const [mIdx, mx] of [[1, kbCenterX - kbW * 0.42], [2, kbCenterX + kbW * 0.36]]) {
    const mk = makeMesh(`deck_key_mod_${mIdx}`, modKeyGeo, matBrass);
    mk.position.set(mx, L.wellFloorY + keyH * 0.5 + 0.003 * S, kbStartZ + 3 * rowStepZ);
    animGroup.add(mk);
  }
  modKeyGeo.dispose();

  // Right-side Trackball, Rotary Encoder Dial & Toggle Switches
  const podX = L.baseW * 0.31;
  const tbZ = kbStartZ + rowStepZ * 2.25;
  const tbRing = makeMesh('deck_trackball_bezel', new THREE.TorusGeometry(L.rTrackball * 1.12, 0.006 * S, 8, 16), matMetal);
  tbRing.rotation.x = Math.PI * 0.5;
  tbRing.position.set(podX, L.wellFloorY + 0.007 * S, tbZ);
  animGroup.add(tbRing);

  const tbSphere = markNamedPart(makeMesh('deck_trackball', new THREE.SphereGeometry(L.rTrackball, 14, 10), matCable));
  tbSphere.position.set(podX, L.wellFloorY + L.rTrackball * 0.42, tbZ);
  animGroup.add(tbSphere);

  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.012 * S],
    [L.rDial * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const dialMesh = markNamedPart(makeMesh('deck_rotary_dial', dialGeo, matMetal));
  dialMesh.position.set(podX, L.wellFloorY + 0.002 * S, kbStartZ + rowStepZ * 0.85);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const toggleBaseGeo = new THREE.CylinderGeometry(0.005 * S, 0.006 * S, 0.008 * S, 8);
  const togglePinGeo = new THREE.CylinderGeometry(0.0025 * S, 0.003 * S, 0.014 * S, 8);
  for (let t = 0; t < 3; t++) {
    const tx = podX + (t - 1) * 0.022 * S;
    const tz = kbStartZ - 0.002 * S;
    const tb = makeMesh(`deck_toggle_base_${t + 1}`, toggleBaseGeo, matBrass);
    tb.position.set(tx, L.wellFloorY + 0.005 * S, tz);
    animGroup.add(tb);
    const tp = makeMesh(`deck_toggle_pin_${t + 1}`, togglePinGeo, t === 0 ? matEmissive : matMetal, t !== 0);
    tp.position.set(tx, L.wellFloorY + 0.012 * S, tz);
    tp.rotation.x = t === 1 ? -0.28 : 0.28;
    animGroup.add(tp);
  }
  toggleBaseGeo.dispose();
  togglePinGeo.dispose();

  // ---- Rear Heat-Sink Fins, I/O Port Bay & Neural Energy Core (`back_34` detail) ----
  const rearBarGeo = makeRoundedBox(L.baseW * 0.82, L.baseH * 0.58, 0.020 * S, 0.005 * S, 1, 2.5);
  const rearBar = markNamedPart(makeMesh('deck_rear_io_bar', rearBarGeo, matBumper));
  rearBar.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.baseH * 0.44, 0.022 * S, 0.002 * S, 1, 2.4));
  for (let f = 0; f < 5; f++) {
    const fin = makeMesh(`deck_heatsink_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(-L.baseW * 0.30 + f * 0.026 * S, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.008 * S, 0.014 * S], [0.008 * S, 0.008 * S], [0, 0.008 * S]
  ], 10);
  for (const [pIdx, px] of [[1, L.baseW * 0.22], [2, L.baseW * 0.31]]) {
    const port = makeMesh(`deck_rear_port_${pIdx}`, portGeo, matBrass);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.03 * S, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.015 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreCageGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const coreCage = makeMesh('deck_core_housing', coreCageGeo, matMetal);
  corePivot.add(coreCage);
  coreCageGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('deck_neural_core', coreCrystalGeo, matEmissive, false));
  coreCrystal.scale.set(1.6, 0.72, 0.72);
  coreCrystal.position.set(0, 0, -0.008 * S);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Left-side recessed intake vent
  const leftVentGeo = makeRecessedPanel(0.018 * S, L.baseH * 0.46, L.baseD * 0.36, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '-x' });
  const leftVent = makeMesh('deck_left_vent', leftVentGeo, matMetal);
  leftVent.position.set(-L.baseW * 0.5 - 0.007 * S, L.footH + L.baseH * 0.48, 0.04 * S);
  animGroup.add(leftVent);
  leftVentGeo.dispose();

  // ---- Twin Rear Barrel Hinges & Hinged Display Lid (`lid_pivot`) ----
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.068 * S, 12);
  for (const sx of [-1, 1]) {
    const hBarrel = makeMesh(`deck_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matMetal);
    hBarrel.rotation.z = Math.PI * 0.5;
    hBarrel.position.set(sx * L.baseW * 0.30, L.lidHingeY, L.lidHingeZ);
    animGroup.add(hBarrel);
  }
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

  const lidShellGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallBorder, L.lidRecessDepth, 0.010 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('deck_lid_shell', lidShellGeo, matChassis));
  lidShell.position.set(0, L.lidShellBotY + L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Recessed Hacking Terminal Display + Protective Glass Pane
  const backingThick = 0.006 * S;
  const backingCenterY = L.lidShellBotY + L.lidRecessDepth - backingThick * 0.5 - 0.002 * S;
  const screenBackGeo = makeRoundedBox(L.screenW, backingThick, L.screenD, 0.002 * S, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('deck_screen_backing', screenBackGeo, matBumper));
  screenBack.position.set(0, backingCenterY, L.baseD * 0.5);
  lidOffset.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('deck_screen_ui', screenBack, matScreenDecal, [L.screenW * 0.95, L.screenD * 0.93], {
    face: '-y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const screenGlassGeo = makeRoundedBox(L.screenW * 0.98, 0.003 * S, L.screenD * 0.96, 0.001 * S, 1, 2.0);
  const screenGlass = makeMesh('deck_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, backingCenterY - backingThick * 0.5 - 0.008 * S, L.baseD * 0.5);
  lidOffset.add(screenGlass);
  screenGlassGeo.dispose();

  // Inner Bezel Status LEDs & Optical Scanner Lens
  const ledGeo = makeRoundedBox(0.014 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`lid_status_led_${i + 1}`, ledGeo, i === 2 ? matBrass : matEmissive, i === 2);
    led.position.set(-L.baseW * 0.30 + i * 0.024 * S, L.lidShellBotY + 0.002 * S, L.wallBorder * 0.58);
    lidOffset.add(led);
  }
  ledGeo.dispose();

  const opticGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.006 * S, 10);
  const opticLens = makeMesh('lid_optic_scanner', opticGeo, matMetal);
  opticLens.position.set(0, L.lidShellBotY + 0.002 * S, L.baseD - L.wallBorder * 0.55);
  lidOffset.add(opticLens);
  opticGeo.dispose();

  // Outer Lid Armor Ribs, Cyber Stencil Badge, Glowing Accent Strip & Rivets (`back_34` + `top_down`)
  const lidTopY = L.lidShellBotY + L.lidH;
  const outerPlateGeo = makeRoundedBox(L.baseW * 0.52, 0.008 * S, L.baseD * 0.44, 0.004 * S, 1, 2.4);
  const outerPlate = markNamedPart(makeMesh('lid_outer_plate', outerPlateGeo, matBumper));
  outerPlate.position.set(0, lidTopY + 0.002 * S, L.baseD * 0.50);
  lidOffset.add(outerPlate);
  outerPlateGeo.dispose();

  mountSurfaceDecal('lid_outer_stencil', outerPlate, matTopStencil, [L.baseW * 0.46, L.baseD * 0.36], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, L.baseD * 0.78, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`lid_armor_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
    rib.position.set(sx * L.baseW * 0.36, lidTopY + 0.003 * S, L.baseD * 0.50);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const outerStripGeo = makeRoundedBox(L.baseW * 0.36, 0.007 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const outerStrip = makeMesh('lid_outer_led_strip', outerStripGeo, matEmissive, false);
  outerStrip.position.set(0, lidTopY + 0.003 * S, L.baseD * 0.84);
  lidOffset.add(outerStrip);
  outerStripGeo.dispose();

  const lidRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [rIdx, rz] of [[1, L.baseD * 0.16], [2, L.baseD * 0.84]]) {
      const rv = makeMesh(`lid_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx}`, lidRivetGeo, matBrass);
      rv.position.set(sx * (L.baseW * 0.5 - 0.024 * S), lidTopY + 0.001 * S, rz);
      lidOffset.add(rv);
    }
  }
  lidRivetGeo.dispose();

  // ---- Optional Signal Array, Removable ICE Cartridge & Neural-Link Cable (`hasSignalArray`) ----
  if (hasSignalArray) {
    // Folding Antenna Mast mounted strictly outside lid width (-X) for zero hinge-sweep collision
    const antBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.044 * S, 0.006 * S, 1, 2.6));
    const antBrk = makeMesh('deck_antenna_bracket', antBrkGeo, matMetal);
    antBrk.position.set(-L.baseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.54, -L.baseD * 0.34);
    animGroup.add(antBrk);
    antBrkGeo.dispose();

    const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [
      -L.baseW * 0.5 - 0.028 * S,
      L.footH + L.baseH * 0.68,
      -L.baseD * 0.34
    ], {
      role: 'antenna_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-15, 75] }
    }));

    const antMastGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.012 * S, -0.010 * S],
      [0.012 * S, 0.042 * S],
      [0.007 * S, 0.052 * S],
      [0.005 * S, 0.24 * S],
      [0.003 * S, 0.32 * S],
      [0, 0.32 * S]
    ], 10);
    const antMast = markNamedPart(makeMesh('deck_antenna_mast', antMastGeo, matMetal));
    antennaPivot.add(antMast);
    antMastGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.018 * S, 0], [0.018 * S, 0], [0.028 * S, 0.095 * S], [0, 0.118 * S], [-0.028 * S, 0.095 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const antPaddle = makeMesh('deck_antenna_paddle', paddleGeo, matBumper);
    antPaddle.position.set(0, 0.12 * S, 0);
    antennaPivot.add(antPaddle);
    paddleGeo.dispose();

    const antTip = makeMesh('deck_antenna_beacon', new THREE.SphereGeometry(0.011 * S, 10, 8), matEmissive, false);
    antTip.position.set(0, 0.324 * S, 0);
    antennaPivot.add(antTip);

    // Removable Right-Side ICE-Breaker Cartridge (`prismatic_slide` on +X)
    const cartridgePivot = markNamedPart(mountPivotAtLocal('cartridge_pivot', animGroup, [
      L.baseW * 0.5 + 0.006 * S,
      L.footH + L.baseH * 0.48,
      0.03 * S
    ], {
      role: 'cartridge_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [0, 0.075 * S] },
      defaultOpenRatio: 0
    }));

    const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.105 * S, 0.006 * S, 1, 2.5));
    const cartMesh = markNamedPart(makeMesh('deck_ice_cartridge', cartGeo, matBrass));
    cartMesh.position.set(0.010 * S, 0, 0);
    cartridgePivot.add(cartMesh);
    cartGeo.dispose();

    const cartGripGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.068 * S, 0.003 * S, 1, 2.2);
    const cartGrip = makeMesh('deck_cartridge_grip', cartGripGeo, matBumper);
    cartGrip.position.set(0.032 * S, 0, 0);
    cartridgePivot.add(cartGrip);
    cartGripGeo.dispose();

    const cartLedGeo = makeRoundedBox(0.008 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.2);
    const cartLed = makeMesh('deck_cartridge_led', cartLedGeo, matEmissive, false);
    cartLed.position.set(0.016 * S, 0.018 * S, 0);
    cartridgePivot.add(cartLed);
    cartLedGeo.dispose();

    // Braided Neural-Link Data Cable looping from Rear-Right Port to Side Expansion Bay
    const cablePts = [
      [L.baseW * 0.31, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.010 * S],
      [L.baseW * 0.42, L.footH + L.baseH * 0.42, -L.baseD * 0.5 - 0.056 * S],
      [L.baseW * 0.5 + 0.052 * S, L.footH + L.baseH * 0.36, -L.baseD * 0.36],
      [L.baseW * 0.5 + 0.042 * S, L.footH + L.baseH * 0.44, -L.baseD * 0.18],
      [L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.48, -L.baseD * 0.14]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0085 * S, 18, 8);
    const cableMesh = markNamedPart(makeMesh('deck_neural_cable', cableGeo, matCable));
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const plugGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.020 * S, 10);
    const sidePlug = makeMesh('deck_cable_side_plug', plugGeo, matBrass);
    sidePlug.rotation.z = Math.PI * 0.5;
    sidePlug.position.set(L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.48, -L.baseD * 0.14);
    animGroup.add(sidePlug);
    plugGeo.dispose();
  }

  // ---- Standard Interactive Prop Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.wellFloorY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY + 0.010 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.020 * S, L.footH + L.baseH * 0.48, 0.03 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'pipe_port']
  });

  addAutoCollider(baseMesh, {
    name: 'col_deck_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidShell, {
    name: 'col_deck_lid',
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