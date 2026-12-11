// Asset: two_color_printing_calculator | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Desktop 12-digit two-color (black & red) ink-ribbon printing calculator with
// hinged printer cover, twin ribbon spools, VFD display, sloped keypad, and optional paper roll.

export const meta = {
  id: 'two_color_printing_calculator',
  name: 'Two-Color Printing Calculator',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'calculator', 'office', 'printing', 'accounting', 'desk_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged printer bay above the two-color ink ribbon spools',
    top_stack: 'Top of the closed printer bay cover for stacking small desk items or pens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_beige',
      options: ['classic_beige', 'executive_charcoal', 'mint_accounting']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.50,
      step: 0.02
    },
    hasPaperRoll: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Beige Printer',
      values: { colorway: 'classic_beige', accentColor: '', bodyWidth: 0.42, hasPaperRoll: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Charcoal Desk Unit',
      values: { colorway: 'executive_charcoal', accentColor: '', bodyWidth: 0.36, hasPaperRoll: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Mint Accounting Rig',
      values: { colorway: 'mint_accounting', accentColor: '', bodyWidth: 0.50, hasPaperRoll: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Audit VFD',
      values: { colorway: 'executive_charcoal', accentColor: '#00E5FF', bodyWidth: 0.44, hasPaperRoll: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Ribbon Service View',
      values: { colorway: 'classic_beige', accentColor: '#FF9E2C', bodyWidth: 0.46, hasPaperRoll: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_crt_monitor',
    'mechanical_typewriter',
    'desk_rotary_telephone',
    'cassette_tape_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_beige', 'executive_charcoal', 'mint_accounting'], 'classic_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.50, 0.42);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPaperRoll, openAmount, nightMode, scale: scaleVal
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
    classic_beige: {
      body: '#E5DCC8',
      dark: '#353A42',
      keyNum: '#F6F1E4',
      keyFn: '#4A525E',
      keyPlus: '#2E7D9B',
      keyRed: '#C93B4B',
      led: '#2EE6A8',
      vfd: '#39F5B8'
    },
    executive_charcoal: {
      body: '#434A54',
      dark: '#23272E',
      keyNum: '#D9DDE3',
      keyFn: '#2D323B',
      keyPlus: '#D48A2C',
      keyRed: '#D6404E',
      led: '#00E5FF',
      vfd: '#4CE8FF'
    },
    mint_accounting: {
      body: '#B9D6C8',
      dark: '#2F3D39',
      keyNum: '#F5F7F2',
      keyFn: '#3F5650',
      keyPlus: '#2F6FD6',
      keyRed: '#D44252',
      led: '#6BFFB0',
      vfd: '#6BFFB0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_beige;
  const vfdHex = resolveHex(accentColor, pal.vfd);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.50 * S;
  const halfD = bodyD * 0.5;
  const footH = 0.014 * S;
  const frontH = 0.038 * S;
  const deckEndZ = 0.02 * S;
  const deckEndY = 0.092 * S;
  const bayFloorY = 0.112 * S;
  const deckSlopeRad = Math.atan2(deckEndY - frontH, halfD - deckEndZ);
  const bayW = bodyW - 0.028 * S;
  const bayH = 0.072 * S;
  const bayD = 0.152 * S;
  const bayCenterZ = -0.158 * S;
  const bayTopY = footH + bayFloorY + bayH - 0.006 * S;
  const lidHingeY = bayTopY;
  const lidHingeZ = bayCenterZ - bayD * 0.5;
  const displayW = bodyW - 0.036 * S;
  const displayH = 0.068 * S;
  const displayD = 0.056 * S;
  const displayZ = -0.048 * S;
  const paperRollZ = -halfD - 0.068 * S;
  const paperRollY = footH + bayFloorY + 0.052 * S;
  const rRoll = 0.048 * S;
  const rCore = 0.016 * S;
  const rSpool = 0.034 * S;
  const rPlaten = 0.015 * S;
  const rLed = 0.0055 * S;

  const L = strictLayout({
    S, bodyW, bodyD, halfD, footH, frontH, deckEndZ, deckEndY, bayFloorY, deckSlopeRad,
    bayW, bayH, bayD, bayCenterZ, bayTopY, lidHingeY, lidHingeZ,
    displayW, displayH, displayD, displayZ,
    paperRollZ, paperRollY, rRoll, rCore, rSpool, rPlaten, rLed,
    hasPaperRoll: hasPaperRoll ? 1 : 0
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matBody = makeMat('mat_calc_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_calc_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_calc_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_calc_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_calc_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKeyNum = makeMat('mat_calc_key_num', 'primary_surface', {
    color: pal.keyNum, roughness: 0.44, metalness: 0.03
  });
  const matKeyFn = makeMat('mat_calc_key_fn', 'secondary_trim', {
    color: pal.keyFn, roughness: 0.52, metalness: 0.04
  });
  const matKeyPlus = makeMat('mat_calc_key_plus', 'cloth_accent', {
    color: pal.keyPlus, roughness: 0.40, metalness: 0.04
  });
  const matKeyRed = makeMat('mat_calc_key_red', 'cloth_accent', {
    color: pal.keyRed, roughness: 0.42, metalness: 0.04
  });
  const matRibbonBlack = makeMat('mat_ribbon_black', 'cloth_accent', {
    color: '#23272F', roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matRibbonRed = makeMat('mat_ribbon_red', 'cloth_accent', {
    color: '#D9303E', roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matPaper = makeMat('mat_calc_paper', 'cloth_accent', {
    color: '#FAF6EB', roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matCardboard = makeMat('mat_paper_core', 'wood_natural', {
    color: '#8C6A46', roughness: 0.84, metalness: 0.02
  });
  const matGlass = makeMat('mat_calc_glass', 'glass_clear', {
    color: '#9ED4EC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matSmokeGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#3A4652', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matLedGreen = makeMat('mat_led_power', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedRed = makeMat('mat_led_twocolor', 'emissive_core', {
    color: '#FF4557', roughness: 0.14, metalness: 0.10,
    emissive: '#FF4557', emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: '#FF4557', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF4557', nightEmissiveIntensity: 1.35
  });

  const matVfdDecal = makeCanvasDecal('mat_vfd_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1719';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3438';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#2B5B56';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('2-CLR  PRINT  GT  M', 22, 30, w - 44);

    ctx2d.fillStyle = vfdHex;
    ctx2d.font = 'bold 62px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('1,325.25', w - 24, 96, w - 48);

    ctx2d.fillStyle = '#FF4B5C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NEG', 22, 92, 80);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: vfdHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.22,
    nightEmissive: vfdHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('R-2000', 14, 34, 110);
    ctx2d.fillStyle = '#FF4B5C';
    ctx2d.fillRect(132, 16, 18, 18);
    ctx2d.fillStyle = '#191D22';
    ctx2d.fillRect(154, 16, 18, 18);
    ctx2d.fillStyle = '#C7D3DF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('2-COLOR PRINT', 14, 54, w - 28);
  }, { width: 256, height: 64, transparent: false, roughness: 0.34, metalness: 0.28 });

  const matSpecDecal = makeCanvasDecal('mat_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL R-2000 · 12-DIGIT', w * 0.5, 34, w - 24);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('RIBBON: BLK/RED · AC 220V', w * 0.5, 62, w - 24);
    ctx2d.fillText('SERIAL NO. 84-0921-MY', w * 0.5, 86, w - 24);
  }, { width: 256, height: 108, transparent: false, roughness: 0.36, metalness: 0.32 });

  const matReceiptDecal = makeCanvasDecal('mat_receipt_print', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF6EB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2DAC6';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(14, 0); ctx2d.lineTo(14, h);
    ctx2d.moveTo(w - 14, 0); ctx2d.lineTo(w - 14, h);
    ctx2d.stroke();

    const rows = [
      { txt: '  1,250.00 +', red: false },
      { txt: '    480.50 +', red: false },
      { txt: '  1,730.50 S', red: false },
      { txt: '   -320.00 -', red: true },
      { txt: '    -85.25 -', red: true },
      { txt: '------------', red: false },
      { txt: '  1,325.25 *', red: false },
      { txt: '    -42.00 -', red: true },
      { txt: '  1,283.25 T', red: false }
    ];
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'right';
    rows.forEach((row, idx) => {
      ctx2d.fillStyle = row.red ? '#C92A3A' : '#1E2228';
      ctx2d.fillText(row.txt, w - 24, 52 + idx * 48, w - 48);
    });
  }, { width: 256, height: 512, transparent: false, roughness: 0.84, metalness: 0.01 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_beige;
    const gLed = rHex(applied.accentColor, p.led);
    const gVfd = rHex(applied.accentColor, p.vfd);
    if (matByName.mat_calc_body) matByName.mat_calc_body.color.set(p.body);
    if (matByName.mat_calc_dark) matByName.mat_calc_dark.color.set(p.dark);
    if (matByName.mat_calc_key_num) matByName.mat_calc_key_num.color.set(p.keyNum);
    if (matByName.mat_calc_key_fn) matByName.mat_calc_key_fn.color.set(p.keyFn);
    if (matByName.mat_calc_key_plus) matByName.mat_calc_key_plus.color.set(p.keyPlus);
    if (matByName.mat_calc_key_red) matByName.mat_calc_key_red.color.set(p.keyRed);
    if (matByName.mat_led_power) {
      matByName.mat_led_power.color.set(gLed);
      setDayEmissive(matByName.mat_led_power, gLed, 0.25);
      setNightEmissive(matByName.mat_led_power, gLed, 1.45);
    }
    if (matByName.mat_led_twocolor) {
      setDayEmissive(matByName.mat_led_twocolor, '#FF4557', 0.22);
      setNightEmissive(matByName.mat_led_twocolor, '#FF4557', 1.35);
    }
    if (matByName.mat_vfd_screen) {
      setDayEmissive(matByName.mat_vfd_screen, gVfd, 0.22);
      setNightEmissive(matByName.mat_vfd_screen, gVfd, 0.95);
    }
  });

  // 1. Primary Wedge Chassis + Rubber Feet
  const chassisPts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [L.deckEndZ, L.deckEndY],
    [-0.018 * S, L.bayFloorY],
    [-L.halfD, L.bayFloorY]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    chassisPts, L.bodyW, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const chassisMesh = markNamedPart(makeMesh('calc_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.048 * S, L.footH + 0.008 * S, 0.048 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`calc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.bodyW * 0.5 - 0.048 * S),
        (L.footH + 0.008 * S) * 0.5,
        sz * (L.halfD - 0.048 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Side recessed finger grips + trim accents
  const sideGripGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.14 * S, 0.005 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matDark);
    grip.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.footH + 0.042 * S, -0.08 * S);
    animGroup.add(grip);
  }
  sideGripGeo.dispose();

  // 2. Sloped Tactile Keypad Deck (25 sculpted keys incl. double-height + and wide 0)
  const deckMidZ = 0.138 * S;
  const deckMidY = L.footH + L.frontH + (L.halfD - deckMidZ) * ((L.deckEndY - L.frontH) / (L.halfD - L.deckEndZ));
  const keypadGroup = markNamedPart(makeGroup('keypad_deck_group'));
  keypadGroup.position.set(0, deckMidY, deckMidZ);
  keypadGroup.rotation.x = L.deckSlopeRad;
  animGroup.add(keypadGroup);

  const trayW = L.bodyW - 0.044 * S;
  const trayD = 0.198 * S;
  const trayGeo = makeRecessedPanel(trayW, 0.016 * S, trayD, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const trayMesh = makeMesh('keypad_tray', trayGeo, matDark);
  trayMesh.position.set(0, 0.003 * S, 0);
  keypadGroup.add(trayMesh);
  trayGeo.dispose();

  const innerW = trayW - 0.036 * S;
  const innerD = trayD - 0.032 * S;
  const cols = 5;
  const rows = 5;
  const colStep = innerW / cols;
  const rowStep = innerD / rows;
  const keyW = colStep * 0.80;
  const keyD = rowStep * 0.78;
  const keyH = 0.018 * S;

  const keyStdGeo = makeRoundedBox(keyW, keyH, keyD, 0.0045 * S, { segments: 1, smoothness: smoothVal, taper: 0.84 });
  const keyTallGeo = makeRoundedBox(keyW, keyH * 1.12, rowStep + keyD, 0.005 * S, { segments: 1, smoothness: smoothVal, taper: 0.86 });
  const keyWideGeo = makeRoundedBox(colStep + keyW, keyH, keyD, 0.005 * S, { segments: 1, smoothness: smoothVal, taper: 0.86 });

  const keyMatGrid = [
    ['fn', 'fn', 'fn', 'red', 'red'],
    ['fn', 'num', 'num', 'num', 'fn'],
    ['fn', 'num', 'num', 'num', 'red'],
    ['fn', 'num', 'num', 'num', 'plus_top'],
    ['fn', 'wide0', 'skip', 'num', 'skip']
  ];
  const matLookup = {
    fn: matKeyFn,
    num: matKeyNum,
    red: matKeyRed,
    plus_top: matKeyPlus,
    wide0: matKeyNum
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const kind = keyMatGrid[r][c];
      if (kind === 'skip') continue;
      const kx = -innerW * 0.5 + (c + 0.5) * colStep;
      const kz = -innerD * 0.5 + (r + 0.5) * rowStep;
      if (kind === 'plus_top') {
        const kMesh = makeMesh('key_plus_tall', keyTallGeo, matKeyPlus);
        kMesh.position.set(kx, 0.013 * S, kz + rowStep * 0.5);
        keypadGroup.add(kMesh);
      } else if (kind === 'wide0') {
        const kMesh = makeMesh('key_zero_wide', keyWideGeo, matKeyNum);
        kMesh.position.set(kx + colStep * 0.5, 0.012 * S, kz);
        keypadGroup.add(kMesh);
      } else {
        const kMesh = makeMesh(`key_r${r}_c${c}`, keyStdGeo, matLookup[kind]);
        kMesh.position.set(kx, 0.012 * S, kz);
        keypadGroup.add(kMesh);
      }
    }
  }
  keyStdGeo.dispose();
  keyTallGeo.dispose();
  keyWideGeo.dispose();

  // 3. Function Slide Switch Strip & Dual Status LEDs
  const switchGroup = makeGroup('switch_strip_group');
  switchGroup.position.set(0, L.footH + L.deckEndY + 0.010 * S, L.deckEndZ - 0.012 * S);
  switchGroup.rotation.x = L.deckSlopeRad * 0.55;
  animGroup.add(switchGroup);

  const switchBarGeo = makeRecessedPanel(L.bodyW - 0.048 * S, 0.014 * S, 0.036 * S, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' });
  const switchBar = makeMesh('switch_bar', switchBarGeo, matDark);
  switchGroup.add(switchBar);
  switchBarGeo.dispose();

  const sliderGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.3);
  const switchOffsets = [-0.115, -0.045, 0.025];
  switchOffsets.forEach((ox, idx) => {
    const sl = makeMesh(`mode_switch_${idx + 1}`, sliderGeo, idx === 0 ? matKeyRed : matSteel);
    sl.position.set(ox * S, 0.008 * S, 0);
    switchGroup.add(sl);
  });
  sliderGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledPower = makeMesh('led_power', ledGeo, matLedGreen, false);
  ledPower.position.set(0.095 * S, 0.008 * S, 0);
  switchGroup.add(ledPower);

  const ledTwoColor = makeMesh('led_two_color', ledGeo, matLedRed, false);
  ledTwoColor.position.set(0.125 * S, 0.008 * S, 0);
  switchGroup.add(ledTwoColor);
  ledGeo.dispose();

  // 4. Angled 12-Digit VFD Display Pod + Brand Badge
  const displayGroup = markNamedPart(makeGroup('vfd_display_pod'));
  displayGroup.position.set(0, L.footH + L.bayFloorY + L.displayH * 0.42, L.displayZ);
  displayGroup.rotation.x = 0.28;
  animGroup.add(displayGroup);

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.displayW, L.displayH, L.displayD, 0.008 * S, { segments: 1, smoothness: smoothVal, taper: 0.94 }));
  const hoodMesh = makeMesh('display_hood', hoodGeo, matDark);
  displayGroup.add(hoodMesh);
  hoodGeo.dispose();

  const screenW = L.displayW * 0.66;
  const screenH = L.displayH * 0.62;
  const vfdBezelGeo = makeRecessedPanel(screenW + 0.016 * S, screenH + 0.014 * S, 0.014 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const vfdBezel = makeMesh('vfd_bezel', vfdBezelGeo, matRubber);
  vfdBezel.position.set(L.displayW * 0.12, 0.002 * S, L.displayD * 0.5 + 0.001 * S);
  displayGroup.add(vfdBezel);
  vfdBezelGeo.dispose();

  mountSurfaceDecal('vfd_screen_decal', vfdBezel, matVfdDecal, [screenW, screenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.002 * S,
    parent: displayGroup
  });

  const glassGeo = makeRoundedBox(screenW + 0.004 * S, screenH + 0.004 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  const glassMesh = makeMesh('vfd_glass_lens', glassGeo, matGlass, false);
  glassMesh.position.set(L.displayW * 0.12, 0.002 * S, L.displayD * 0.5 + 0.008 * S);
  displayGroup.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('brand_badge_decal', hoodMesh, matBadgeDecal, [L.displayW * 0.26, L.displayH * 0.56], {
    face: '+z',
    offsetUV: [-L.displayW * 0.34, 0],
    surfaceOffset: 0.0045 * S,
    parent: displayGroup
  });

  // 5. Hollow Printer Bay + Two-Color Black & Red Ink Ribbon Mechanism
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, L.bayH * 0.78, 0.008 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('printer_bay_housing', bayGeo, matBody));
  bayMesh.position.set(0, L.footH + L.bayFloorY + L.bayH * 0.5 - 0.006 * S, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayInnerY = L.footH + L.bayFloorY + 0.018 * S;
  const spoolProfile = [
    [0, 0],
    [L.rSpool, 0],
    [L.rSpool, 0.004 * S],
    [L.rSpool * 0.38, 0.004 * S],
    [L.rSpool * 0.38, 0.028 * S],
    [L.rSpool, 0.028 * S],
    [L.rSpool, 0.032 * S],
    [L.rSpool * 0.26, 0.032 * S],
    [L.rSpool * 0.26, 0.038 * S],
    [0, 0.038 * S]
  ];
  const spoolGeo = makeLatheProfile(spoolProfile, 16);
  const coilBlackGeo = new THREE.CylinderGeometry(L.rSpool * 0.84, L.rSpool * 0.84, 0.011 * S, 16);
  const coilRedGeo = new THREE.CylinderGeometry(L.rSpool * 0.84, L.rSpool * 0.84, 0.011 * S, 16);

  const spoolX = L.bayW * 0.27;
  const spoolZ = L.bayCenterZ + 0.014 * S;
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const sp = markNamedPart(makeMesh(`ribbon_spool_${sideTag}`, spoolGeo, matDark));
    sp.position.set(sx * spoolX, bayInnerY, spoolZ);
    animGroup.add(sp);

    const cBlk = makeMesh(`spool_ink_black_${sideTag}`, coilBlackGeo, matRibbonBlack);
    cBlk.position.set(sx * spoolX, bayInnerY + 0.021 * S, spoolZ);
    animGroup.add(cBlk);

    const cRed = makeMesh(`spool_ink_red_${sideTag}`, coilRedGeo, matRibbonRed);
    cRed.position.set(sx * spoolX, bayInnerY + 0.0095 * S, spoolZ);
    animGroup.add(cRed);
  }
  spoolGeo.dispose();
  coilBlackGeo.dispose();
  coilRedGeo.dispose();

  // Tensioned horizontal two-color ribbon strip across the print zone
  const bandW = spoolX * 2;
  const bandBlackGeo = makeRoundedBox(bandW, 0.009 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const bandBlack = makeMesh('ink_ribbon_black_band', bandBlackGeo, matRibbonBlack);
  bandBlack.position.set(0, bayInnerY + 0.022 * S, spoolZ + L.rSpool * 0.72);
  animGroup.add(bandBlack);
  bandBlackGeo.dispose();

  const bandRedGeo = makeRoundedBox(bandW, 0.009 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const bandRed = makeMesh('ink_ribbon_red_band', bandRedGeo, matRibbonRed);
  bandRed.position.set(0, bayInnerY + 0.011 * S, spoolZ + L.rSpool * 0.72);
  animGroup.add(bandRed);
  bandRedGeo.dispose();

  // Platen roller, steel axle, brass guide rod, and print-head carriage
  const platenZ = L.bayCenterZ - 0.032 * S;
  const platenY = bayInnerY + 0.022 * S;
  const platenLen = L.bayW - 0.056 * S;
  const platenGeo = makeLatheProfile([
    [0, -platenLen * 0.5],
    [L.rPlaten, -platenLen * 0.5],
    [L.rPlaten, platenLen * 0.5],
    [0, platenLen * 0.5]
  ], 14);
  const platenMesh = markNamedPart(makeMesh('platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = Math.PI * 0.5;
  platenMesh.position.set(0, platenY, platenZ);
  animGroup.add(platenMesh);
  platenGeo.dispose();

  makeStrutBetween(
    'platen_steel_axle',
    [-(L.bayW * 0.5 - 0.012 * S), platenY, platenZ],
    [L.bayW * 0.5 - 0.012 * S, platenY, platenZ],
    0.005 * S, matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'print_head_guide_rod',
    [-(L.bayW * 0.5 - 0.012 * S), bayInnerY + 0.016 * S, platenZ + 0.024 * S],
    [L.bayW * 0.5 - 0.012 * S, bayInnerY + 0.016 * S, platenZ + 0.024 * S],
    0.0045 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const printHead = markNamedPart(makeMesh('print_head_carriage', headGeo, matSteel));
  printHead.position.set(0.025 * S, bayInnerY + 0.020 * S, platenZ + 0.024 * S);
  animGroup.add(printHead);
  headGeo.dispose();

  // 6. Hinged Printer Bay Cover (`lid_pivot` at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidThick = 0.016 * S;
  const slotZ = 0.048 * S;
  const slotGap = 0.018 * S;
  const rearSlabD = slotZ - slotGap * 0.5;
  const frontSlabD = L.bayD - (slotZ + slotGap * 0.5);

  const lidRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, lidThick, rearSlabD, 0.005 * S, 1, smoothVal));
  const lidRear = markNamedPart(makeMesh('printer_lid_rear', lidRearGeo, matBody));
  lidRear.position.set(0, lidThick * 0.5, rearSlabD * 0.5);
  lidOffset.add(lidRear);
  lidRearGeo.dispose();

  const lidFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, lidThick, frontSlabD, 0.005 * S, 1, smoothVal));
  const lidFront = markNamedPart(makeMesh('printer_lid_front', lidFrontGeo, matBody));
  lidFront.position.set(0, lidThick * 0.5, L.bayD - frontSlabD * 0.5);
  lidOffset.add(lidFront);
  lidFrontGeo.dispose();

  const cheekW = 0.036 * S;
  const cheekGeo = makeRoundedBox(cheekW, lidThick, slotGap + 0.012 * S, 0.004 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`printer_lid_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
    cheek.position.set(sx * (L.bayW * 0.5 - cheekW * 0.5), lidThick * 0.5, slotZ);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  // Metallic serrated tear bar & smoke-tinted inspection window on lid
  const tearBarW = L.bayW - cheekW * 2 + 0.008 * S;
  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(tearBarW, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.5));
  const tearBar = markNamedPart(makeMesh('paper_tear_bar', tearBarGeo, matSteel));
  tearBar.position.set(0, lidThick + 0.003 * S, slotZ + slotGap * 0.5 + 0.004 * S);
  tearBar.rotation.x = -0.22;
  lidOffset.add(tearBar);
  tearBarGeo.dispose();

  const lidWinGeo = makeRoundedBox(L.bayW * 0.62, 0.006 * S, frontSlabD * 0.52, 0.002 * S, 1, 2.2);
  const lidWin = makeMesh('printer_lid_window', lidWinGeo, matSmokeGlass, false);
  lidWin.position.set(0, lidThick + 0.001 * S, L.bayD - frontSlabD * 0.5);
  lidOffset.add(lidWin);
  lidWinGeo.dispose();

  // 7. Optional Rear Paper Roll Assembly + Two-Color Printed Receipt Tape
  if (hasPaperRoll) {
    const rollW = Math.min(L.bayW * 0.52, 0.165 * S);
    const armX = rollW * 0.5 + 0.016 * S;

    const bossGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.3);
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const boss = makeMesh(`paper_arm_boss_${sideTag}`, bossGeo, matDark);
      boss.position.set(sx * armX, L.footH + L.bayFloorY - 0.014 * S, -L.halfD + 0.002 * S);
      animGroup.add(boss);

      const armPts = [
        [sx * armX, L.footH + L.bayFloorY - 0.014 * S, -L.halfD + 0.014 * S],
        [sx * armX, L.footH + L.bayFloorY + 0.010 * S, -L.halfD - 0.042 * S],
        [sx * armX, L.paperRollY, L.paperRollZ],
        [sx * (rollW * 0.48), L.paperRollY, L.paperRollZ]
      ];
      const armGeo = makeTaperedTube(armPts, 0.0055 * S, 16, 8);
      const armMesh = makeMesh(`paper_holder_arm_${sideTag}`, armGeo, matSteel);
      animGroup.add(armMesh);
      armGeo.dispose();
    }
    bossGeo.dispose();

    const rollProfile = [
      [0, -rollW * 0.5],
      [L.rCore, -rollW * 0.5],
      [L.rRoll, -rollW * 0.5],
      [L.rRoll, rollW * 0.5],
      [L.rCore, rollW * 0.5],
      [0, rollW * 0.5]
    ];
    const rollGeo = makeLatheProfile(rollProfile, 22);
    const rollMesh = markNamedPart(makeMesh('paper_roll', rollGeo, matPaper));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.position.set(0, L.paperRollY, L.paperRollZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const coreCapGeo = new THREE.CylinderGeometry(L.rCore, L.rCore, 0.006 * S, 14);
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const coreCap = makeMesh(`paper_core_${sideTag}`, coreCapGeo, matCardboard);
      coreCap.rotation.z = Math.PI * 0.5;
      coreCap.position.set(sx * (rollW * 0.5 + 0.001 * S), L.paperRollY, L.paperRollZ);
      animGroup.add(coreCap);
    }
    coreCapGeo.dispose();

    // Curved paper bridge feeding from the rear roll into the printer bay
    const feedGeo = makeSubdividedSheet(rollW * 0.92, 0.088 * S, 0.003 * S, {
      segX: 4, segY: 8, curveZ: 0.022 * S, centered: true
    });
    const feedMesh = makeMesh('paper_feed_bridge', feedGeo, matPaper);
    feedMesh.position.set(0, L.paperRollY - 0.008 * S, L.paperRollZ + L.rRoll * 0.72);
    feedMesh.rotation.x = 1.18;
    animGroup.add(feedMesh);
    feedGeo.dispose();

    // Two-color printed receipt tape arching out of the lid tear slot
    const tapeW = rollW * 0.90;
    const tapeH = 0.145 * S;
    const tapeGeo = makeSubdividedSheet(tapeW, tapeH, 0.003 * S, {
      segX: 4, segY: 12, curveZ: 0.028 * S, slopeZ: 0.026 * S, centered: false
    });
    const tapeMesh = markNamedPart(makeMesh('printed_receipt_tape', tapeGeo, matPaper));
    tapeMesh.position.set(0, lidThick + tapeH - 0.006 * S, slotZ);
    lidOffset.add(tapeMesh);
    tapeGeo.dispose();

    mountSurfaceDecal('receipt_two_color_print', tapeMesh, matReceiptDecal, [tapeW * 0.96, tapeH * 0.94], {
      face: '+z',
      conformToSurface: 'auto',
      conformSegX: 4,
      conformSegY: 10,
      surfaceOffset: 0.0035 * S,
      parent: lidOffset
    });
  }

  // 8. Back-3/4 Details: AC Power Bay, Cooling Louvers & Metallic Spec Plate
  const powerBayGeo = makeRecessedPanel(0.056 * S, 0.036 * S, 0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const powerBay = makeMesh('rear_power_socket', powerBayGeo, matDark);
  powerBay.position.set(L.bodyW * 0.28, L.footH + 0.048 * S, -L.halfD + 0.002 * S);
  animGroup.add(powerBay);
  powerBayGeo.dispose();

  const cordStubGeo = makeTaperedTube([
    [L.bodyW * 0.28, L.footH + 0.048 * S, -L.halfD + 0.008 * S],
    [L.bodyW * 0.28, L.footH + 0.046 * S, -L.halfD - 0.026 * S],
    [L.bodyW * 0.30, L.footH + 0.022 * S, -L.halfD - 0.044 * S]
  ], [0.009 * S, 0.007 * S, 0.006 * S], 10, 8);
  const cordStub = makeMesh('rear_power_cord_stub', cordStubGeo, matRubber);
  animGroup.add(cordStub);
  cordStubGeo.dispose();

  const ventGeo = makeRoundedBox(0.095 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`rear_vent_${v + 1}`, ventGeo, matDark);
    vent.position.set(-L.bodyW * 0.26, L.footH + 0.030 * S + v * 0.014 * S, -L.halfD - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.115 * S, 0.048 * S, 0.006 * S, 0.002 * S, 1, 2.3);
  const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matSteel);
  specPlate.position.set(0, L.footH + 0.052 * S, -L.halfD - 0.002 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', specPlate, matSpecDecal, [0.106 * S, 0.042 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, bayInnerY + 0.032 * S, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidThick + 0.004 * S, L.bayD - frontSlabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_printing_calculator',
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