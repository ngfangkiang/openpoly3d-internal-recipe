// Asset: retro_printing_calculator | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_printing_calculator',
  name: 'Retro Printing Calculator',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'interactive_keypad', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'calculator', 'printing_calculator', 'office', 'vintage', 'desk_prop', 'accounting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside printer ribbon and platen bay under the hinged cover',
    top_stack: 'Top center of closed printer cover for small desk items',
    slot_1: 'Right-hand desk margin beside keypad for a pen or coin prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_beige',
      options: ['warm_beige', 'charcoal_pro', 'mint_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.30,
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
      min: 0.8,
      max: 2.0,
      step: 0.1
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Beige Accountant',
      values: { colorway: 'warm_beige', accentColor: '', bodyWidth: 0.24, hasPaperRoll: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Unit',
      values: { colorway: 'charcoal_pro', accentColor: '', bodyWidth: 0.20, hasPaperRoll: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Mint Service Mode',
      values: { colorway: 'mint_vintage', accentColor: '', bodyWidth: 0.30, hasPaperRoll: true, openAmount: 0.7, nightMode: false, scale: 1.8 }
    },
    night_or_state: {
      label: 'Late-Night Audit Glow',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', bodyWidth: 0.24, hasPaperRoll: true, openAmount: 0.4, nightMode: true, scale: 1.2 }
    },
    alt_silhouette: {
      label: 'Wide No-Roll Mint',
      values: { colorway: 'mint_vintage', accentColor: '#FF9E2C', bodyWidth: 0.28, hasPaperRoll: false, openAmount: 0.5, nightMode: false, scale: 1.4 }
    }
  },
  relatedAssets: [
    'thermal_paper_roll_pack',
    'retro_desk_lamp',
    'vintage_mechanical_stapler',
    'accounting_ledger_book'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_beige', 'charcoal_pro', 'mint_vintage'], 'warm_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.20, 0.30, 0.24);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 2.0, 1.0);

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
    warm_beige:   { body: '#E5DCC6', trim: '#3B3E46', keyLight: '#F6F1E5', keyDark: '#525864', keyAccent: '#D95338', vfd: '#39E6A8', metal: '#B8C4D0' },
    charcoal_pro: { body: '#3B414C', trim: '#23272F', keyLight: '#D8DEE6', keyDark: '#2E333C', keyAccent: '#E07A2F', vfd: '#00E5FF', metal: '#A8B4C2' },
    mint_vintage: { body: '#A4CBB9', trim: '#364542', keyLight: '#F4F7F2', keyDark: '#4D5F5B', keyAccent: '#DF5D44', vfd: '#6CF5B8', metal: '#C0CCD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_beige;
  const ledHex = resolveHex(accentColor, pal.vfd);

  const S = scaleVal;
  const W = bodyWidth * S;
  const D = 0.34 * S;
  const footH = 0.010 * S;
  const plinthH = 0.022 * S;
  const plinthY = footH + plinthH * 0.5;
  const deckBaseY = footH + plinthH - 0.004 * S;
  const splitZ = -0.010 * S;
  const frontZ = D * 0.5;
  const rearZ = -D * 0.5;
  const keypadFrontY = deckBaseY + 0.020 * S;
  const keypadRearY = deckBaseY + 0.048 * S;
  const keypadLen = frontZ - splitZ;
  const keypadSlope = Math.atan2(keypadRearY - keypadFrontY, keypadLen);
  const bayD = splitZ - rearZ;
  const bayH = 0.062 * S;
  const bayCenterZ = rearZ + bayD * 0.5;
  const bayTopY = deckBaseY + bayH;
  const lidH = 0.022 * S;
  const lidHingeZ = rearZ + 0.010 * S;
  const rPlaten = 0.011 * S;
  const rSpool = 0.020 * S;
  const rRoll = 0.028 * S;
  const rCore = 0.009 * S;
  const rWire = 0.0028 * S;
  const rLed = 0.0042 * S;
  const rollW = Math.min(W * 0.52, 0.115 * S);
  const rollCenterY = bayTopY - 0.006 * S;
  const rollCenterZ = rearZ - rRoll - 0.018 * S;

  const L = strictLayout({
    S, W, D, footH, plinthH, plinthY, deckBaseY, splitZ, frontZ, rearZ,
    keypadFrontY, keypadRearY, keypadLen, keypadSlope,
    bayD, bayH, bayCenterZ, bayTopY, lidH, lidHingeZ,
    rPlaten, rSpool, rRoll, rCore, rWire, rLed, rollW, rollCenterY, rollCenterZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_calc_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.03, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_calc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.05
  });
  const matRubber = makeMat('mat_calc_rubber', 'secondary_trim', {
    color: '#25282E', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matKeyLight = makeMat('mat_calc_key_light', 'primary_surface', {
    color: pal.keyLight, roughness: 0.42, metalness: 0.02
  });
  const matKeyDark = makeMat('mat_calc_key_dark', 'secondary_trim', {
    color: pal.keyDark, roughness: 0.44, metalness: 0.04
  });
  const matKeyAccent = makeMat('mat_calc_key_accent', 'secondary_trim', {
    color: pal.keyAccent, roughness: 0.40, metalness: 0.03
  });
  const matMetal = makeMat('mat_calc_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_calc_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_calc_paper', 'cloth_accent', {
    color: '#FAF7F0', roughness: 0.88, metalness: 0.0
  });
  const matRibbonRed = makeMat('mat_calc_ribbon_red', 'cloth_accent', {
    color: '#B83232', roughness: 0.78, metalness: 0.02
  });
  const matGlass = makeMat('mat_calc_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
  });
  const matLed = makeMat('mat_calc_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_calc_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1917';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D332E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B594B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PRINT  GT  M+', 22, 34, w - 44);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('183.91', w - 24, h - 24, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matReceiptDecal = makeCanvasDecal('mat_calc_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF7F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2C313A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('125.00 +', w - 18, 44, w - 36);
    ctx2d.fillText('48.50 +', w - 18, 82, w - 36);
    ctx2d.fillStyle = '#C43A32';
    ctx2d.fillText('-10.00 -', w - 18, 120, w - 36);
    ctx2d.fillStyle = '#2C313A';
    ctx2d.fillText('--------', w - 18, 152, w - 36);
    ctx2d.fillText('163.50 S', w - 18, 188, w - 36);
    ctx2d.fillText('20.41 T', w - 18, 224, w - 36);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('183.91 *', w - 18, 272, w - 36);
  }, { width: 256, height: 320, roughness: 0.88, metalness: 0.0, transparent: false });

  const matBackPlateDecal = makeCanvasDecal('mat_calc_backplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY PC-880', w * 0.5, 42, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('120V AC 60Hz  12W', w * 0.5, 78, w - 32);
    ctx2d.fillText('SERIAL NO. 8804-19', w * 0.5, 108, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_beige;
    const lHex = rHex(applied.accentColor, p.vfd);
    if (matByName.mat_calc_body) matByName.mat_calc_body.color.set(p.body);
    if (matByName.mat_calc_trim) matByName.mat_calc_trim.color.set(p.trim);
    if (matByName.mat_calc_key_light) matByName.mat_calc_key_light.color.set(p.keyLight);
    if (matByName.mat_calc_key_dark) matByName.mat_calc_key_dark.color.set(p.keyDark);
    if (matByName.mat_calc_key_accent) matByName.mat_calc_key_accent.color.set(p.keyAccent);
    if (matByName.mat_calc_metal) matByName.mat_calc_metal.color.set(p.metal);
    if (matByName.mat_calc_led) {
      matByName.mat_calc_led.color.set(lHex);
      setDayEmissive(matByName.mat_calc_led, lHex, 0.22);
      setNightEmissive(matByName.mat_calc_led, lHex, 1.45);
    }
    if (matByName.mat_calc_display_decal) {
      setDayEmissive(matByName.mat_calc_display_decal, lHex, 0.25);
      setNightEmissive(matByName.mat_calc_display_decal, lHex, 0.95);
    }
  });

  // 1. Lower dark plinth & 4 rubber feet
  const plinthGeo = makeRoundedBox(L.W - 0.016 * S, L.plinthH, L.D - 0.016 * S, 0.008 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('calc_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.015 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`calc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.W * 0.5 - 0.028 * S), 0, sz * (L.D * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Front sloped keypad housing (extruded along X so u -> +Z, v -> +Y)
  const frontShellPts = [
    [L.splitZ, L.deckBaseY],
    [L.frontZ, L.deckBaseY],
    [L.frontZ, L.keypadFrontY],
    [L.splitZ, L.keypadRearY]
  ];
  const frontShellGeo = makeBeveledExtrude(frontShellPts, L.W - 0.012 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const frontShellMesh = markNamedPart(makeMesh('calc_keypad_housing', frontShellGeo, matBody));
  frontShellMesh.position.set(0, 0, 0);
  animGroup.add(frontShellMesh);
  frontShellGeo.dispose();

  // 3. Rear hollow printer bay (native upward-opening recess for interior ribbon & platen)
  const bayGeo = makeRecessedPanel(L.W, L.bayH, L.bayD, 0.016 * S, L.bayH * 0.74, 0.007 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('calc_printer_bay', bayGeo, matBody));
  bayMesh.position.set(0, L.deckBaseY + L.bayH * 0.5, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // 4. Angled VFD display hood, opaque decal screen & protective glass lens
  const dispW = L.W * 0.78;
  const dispH = 0.036 * S;
  const dispD = 0.032 * S;
  const dispPivot = makeOffsetGroup(animGroup, 'calc_display_group', {
    rot: [-0.30, 0, 0],
    pos: [0, L.keypadRearY + 0.016 * S, L.splitZ + 0.014 * S]
  });
  const dispBezelGeo = makeRecessedPanel(dispW, dispH, dispD, 0.006 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const dispBezel = markNamedPart(makeMesh('calc_display_bezel', dispBezelGeo, matTrim));
  dispPivot.add(dispBezel);
  dispBezelGeo.dispose();

  const dispBackGeo = makeRoundedBox(dispW - 0.014 * S, dispH - 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const dispBack = makeMesh('calc_display_screen', dispBackGeo, matTrim);
  dispBack.position.set(0, 0, dispD * 0.5 - 0.008 * S);
  dispPivot.add(dispBack);
  dispBackGeo.dispose();

  mountSurfaceDecal('calc_vfd_readout', dispBack, matDisplayDecal, [dispW - 0.018 * S, dispH - 0.016 * S], {
    face: '+z',
    surfaceOffset: 0.002 * S,
    parent: dispPivot
  });

  const glassGeo = makeRoundedBox(dispW - 0.014 * S, dispH - 0.014 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('calc_display_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, dispD * 0.5 - 0.002 * S);
  dispPivot.add(glassMesh);
  glassGeo.dispose();

  // Power LED beside display
  const ledCollarGeo = makeLatheProfile([[0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.35, 0.004 * S], [0, 0.004 * S]], 10);
  const ledCollar = makeMesh('calc_led_bezel', ledCollarGeo, matMetal);
  ledCollar.rotation.x = Math.PI * 0.5;
  ledCollar.position.set(-dispW * 0.5 - 0.012 * S, 0, dispD * 0.5 - 0.008 * S);
  dispPivot.add(ledCollar);
  ledCollarGeo.dispose();

  const ledMesh = markNamedPart(makeMesh('calc_power_led', new THREE.SphereGeometry(L.rLed, 10, 8), matLed, false));
  ledMesh.position.set(-dispW * 0.5 - 0.012 * S, 0, dispD * 0.5 - 0.003 * S);
  dispPivot.add(ledMesh);

  // 5. Sloped Keypad Deck, Slide Switches & Sculpted Retro Keycaps
  const keypadMidZ = (L.splitZ + L.frontZ) * 0.5 + 0.008 * S;
  const keypadMidY = (L.keypadFrontY + L.keypadRearY) * 0.5;
  const keypadGroup = makeOffsetGroup(animGroup, 'calc_keypad_deck', {
    rot: [L.keypadSlope, 0, 0],
    pos: [0, keypadMidY, keypadMidZ]
  });

  const padWellW = L.W - 0.032 * S;
  const padWellD = L.keypadLen - 0.040 * S;
  const padWellGeo = makeRoundedBox(padWellW, 0.006 * S, padWellD, 0.003 * S, 1, smooth);
  const padWell = markNamedPart(makeMesh('calc_keypad_plate', padWellGeo, matTrim));
  padWell.position.set(0, 0.002 * S, 0.004 * S);
  keypadGroup.add(padWell);
  padWellGeo.dispose();

  // 2 retro slide switches along top of keypad plate
  const swSlotGeo = makeRoundedBox(0.032 * S, 0.004 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const swKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  for (const [si, sx] of [[1, -padWellW * 0.28], [2, padWellW * 0.02]]) {
    const slot = makeMesh(`calc_switch_slot_${si}`, swSlotGeo, matRubber);
    slot.position.set(sx, 0.005 * S, -padWellD * 0.5 + 0.011 * S);
    keypadGroup.add(slot);

    const knob = makeMesh(`calc_switch_knob_${si}`, swKnobGeo, matMetal);
    knob.position.set(sx + (si === 1 ? -0.006 * S : 0.005 * S), 0.009 * S, -padWellD * 0.5 + 0.011 * S);
    keypadGroup.add(knob);
  }
  swSlotGeo.dispose();
  swKnobGeo.dispose();

  // Sculpted tapered keycaps (4 cols x 5 rows, with wide '0' and tall '+')
  const cols = 4;
  const rows = 5;
  const gridW = padWellW - 0.018 * S;
  const gridD = padWellD - 0.034 * S;
  const cellX = gridW / cols;
  const cellZ = gridD / rows;
  const keyW = cellX * 0.78;
  const keyD = cellZ * 0.74;
  const keyH = 0.012 * S;
  const keyStartX = -gridW * 0.5 + cellX * 0.5;
  const keyStartZ = -padWellD * 0.5 + 0.028 * S + cellZ * 0.5;

  const keyStdGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.0028 * S, 1, 2.4, 0.84));
  const keyWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellX + keyW, keyH, keyD, 0.0028 * S, 1, 2.4, 0.86));
  const keyTallGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, cellZ + keyD, 0.0028 * S, 1, 2.4, 0.86));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Skip cells covered by wide '0' (r=4, c=1) and tall '+' (r=3, c=3)
      if (r === 4 && c === 1) continue;
      if (r === 3 && c === 3) continue;

      let geo = keyStdGeo;
      let kx = keyStartX + c * cellX;
      let kz = keyStartZ + r * cellZ;
      let mat = matKeyLight;

      if (r === 4 && c === 0) {
        geo = keyWideGeo;
        kx = keyStartX + 0.5 * cellX;
      } else if (r === 2 && c === 3) {
        geo = keyTallGeo;
        kz = keyStartZ + 2.5 * cellZ;
        mat = matKeyAccent;
      } else if (r === 0) {
        mat = c === 0 ? matKeyAccent : matKeyDark;
      } else if (c === 3) {
        mat = r === 4 ? matKeyAccent : matKeyDark;
      }

      const keyMesh = makeMesh(`calc_key_r${r}_c${c}`, geo, mat);
      keyMesh.position.set(kx, 0.005 * S + keyH * 0.5, kz);
      keypadGroup.add(keyMesh);
    }
  }
  keyStdGeo.dispose();
  keyWideGeo.dispose();
  keyTallGeo.dispose();

  // 6. Interior Printer Mechanism (visible inside hollow bay when cover opens)
  const platenY = L.deckBaseY + L.bayH * 0.56;
  const platenZ = L.bayCenterZ - 0.010 * S;
  const platenLen = L.W - 0.056 * S;
  const platenGeo = makeLatheProfile([
    [0, -platenLen * 0.5],
    [L.rPlaten, -platenLen * 0.5],
    [L.rPlaten, platenLen * 0.5],
    [0, platenLen * 0.5]
  ], 14);
  const platenMesh = markNamedPart(makeMesh('calc_platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = -Math.PI * 0.5;
  platenMesh.position.set(0, platenY, platenZ);
  animGroup.add(platenMesh);
  platenGeo.dispose();

  const shaftGeo = makeLatheProfile([
    [0, -(platenLen * 0.5 + 0.016 * S)],
    [0.0038 * S, -(platenLen * 0.5 + 0.016 * S)],
    [0.0038 * S, platenLen * 0.5 + 0.016 * S],
    [0, platenLen * 0.5 + 0.016 * S]
  ], 10);
  const platenShaft = makeMesh('calc_platen_shaft', shaftGeo, matMetal);
  platenShaft.rotation.z = -Math.PI * 0.5;
  platenShaft.position.set(0, platenY, platenZ);
  animGroup.add(platenShaft);
  shaftGeo.dispose();

  // Twin ink ribbon spools (red/black vintage spools)
  const spoolGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.003 * S], [L.rSpool * 0.72, 0.004 * S],
    [L.rSpool * 0.72, 0.012 * S], [L.rSpool, 0.013 * S], [L.rSpool, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const spoolHubGeo = makeLatheProfile([
    [0, 0], [L.rSpool * 0.35, 0], [L.rSpool * 0.35, 0.020 * S], [0, 0.020 * S]
  ], 10);
  const spoolY = L.deckBaseY + L.bayH * 0.30;
  const spoolZ = L.bayCenterZ + 0.028 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const spool = markNamedPart(makeMesh(`calc_ribbon_spool_${tag}`, spoolGeo, sx > 0 ? matTrim : matRibbonRed));
    spool.position.set(sx * (L.W * 0.24), spoolY, spoolZ);
    animGroup.add(spool);

    const hub = makeMesh(`calc_ribbon_hub_${tag}`, spoolHubGeo, matBrass);
    hub.position.set(sx * (L.W * 0.24), spoolY, spoolZ);
    animGroup.add(hub);
  }
  spoolGeo.dispose();
  spoolHubGeo.dispose();

  const printHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const printHead = markNamedPart(makeMesh('calc_printhead', printHeadGeo, matMetal));
  printHead.position.set(-0.014 * S, platenY - 0.002 * S, platenZ + 0.020 * S);
  animGroup.add(printHead);
  printHeadGeo.dispose();

  // 7. Hinged Printer Cover (Zeroed Rest Pose lid_pivot + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bayTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidLen = L.bayD - 0.010 * S;
  const lidShellGeo = makeRecessedPanel(L.W - 0.004 * S, L.lidH, lidLen, 0.012 * S, L.lidH * 0.65, 0.005 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('calc_printer_lid', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidH * 0.5, lidLen * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Recessed paper-exit slot bezel & serrated metal tear bar on top of lid
  const slotFrameW = L.rollW + 0.016 * S;
  const slotFrameGeo = makeRoundedBox(slotFrameW, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.2);
  const slotFrame = makeMesh('calc_paper_slot_bezel', slotFrameGeo, matTrim);
  slotFrame.position.set(0, L.lidH + 0.001 * S, lidLen * 0.58);
  lidOffset.add(slotFrame);
  slotFrameGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rollW + 0.006 * S, 0.004 * S, 0.008 * S, 0.001 * S, 1, 2.8));
  const tearBar = markNamedPart(makeMesh('calc_tear_bar', tearBarGeo, matMetal));
  tearBar.position.set(0, L.lidH + 0.005 * S, lidLen * 0.58 + 0.005 * S);
  tearBar.rotation.x = 0.25;
  lidOffset.add(tearBar);
  tearBarGeo.dispose();

  // Twin rear hinge knuckles bridging lid to bay
  const knuckleGeo = makeLatheProfile([
    [0, -0.010 * S], [0.006 * S, -0.010 * S], [0.006 * S, 0.010 * S], [0, 0.010 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`calc_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.rotation.z = -Math.PI * 0.5;
    kn.position.set(sx * (L.W * 0.34), 0, 0);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  // 8. Rear Paper Roll Cradle, Paper Roll & Curled Receipt Tape (structure knob)
  if (hasPaperRoll) {
    const armHalfX = L.rollW * 0.5 + 0.008 * S;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armPts = [
        [sx * armHalfX, L.bayTopY - 0.018 * S, L.rearZ + 0.016 * S],
        [sx * armHalfX, L.bayTopY - 0.016 * S, L.rearZ - 0.014 * S],
        [sx * armHalfX, L.rollCenterY, L.rollCenterZ],
        [sx * (L.rollW * 0.5 - 0.006 * S), L.rollCenterY, L.rollCenterZ]
      ];
      const armGeo = makeTaperedTube(armPts, L.rWire, 14, 8, { capEnds: true });
      const armMesh = markNamedPart(makeMesh(`calc_paper_arm_${tag}`, armGeo, matMetal));
      animGroup.add(armMesh);
      armGeo.dispose();
    }

    const rollGeo = makeLatheProfile([
      [0, -L.rollW * 0.5],
      [L.rRoll, -L.rollW * 0.5],
      [L.rRoll, L.rollW * 0.5],
      [0, L.rollW * 0.5]
    ], 20);
    const rollMesh = markNamedPart(makeMesh('calc_paper_roll', rollGeo, matPaper));
    rollMesh.rotation.z = -Math.PI * 0.5;
    rollMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, -(L.rollW * 0.5 + 0.0015 * S)],
      [L.rCore, -(L.rollW * 0.5 + 0.0015 * S)],
      [L.rCore, L.rollW * 0.5 + 0.0015 * S],
      [0, L.rollW * 0.5 + 0.0015 * S]
    ], 12);
    const coreMesh = makeMesh('calc_paper_core', coreGeo, matTrim);
    coreMesh.rotation.z = -Math.PI * 0.5;
    coreMesh.position.set(0, L.rollCenterY, L.rollCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Curled printed receipt strip emerging cleanly from tear-bar slot on lidOffset
    const tapeW = L.rollW * 0.90;
    const tapeH = 0.092 * S;
    const tapeGeo = makeSubdividedSheet(tapeW, tapeH, 0.0022 * S, {
      segX: 4, segY: 12, curveZ: -0.022 * S, slopeZ: -0.012 * S, centered: false
    });
    const tapeMesh = markNamedPart(makeMesh('calc_receipt_tape', tapeGeo, matPaper));
    tapeMesh.position.set(0, L.lidH + 0.002 * S, lidLen * 0.58 - 0.001 * S);
    lidOffset.add(tapeMesh);
    tapeGeo.dispose();

    mountSurfaceDecal('calc_receipt_print', tapeMesh, matReceiptDecal, [tapeW * 0.92, tapeH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0022 * S,
      conformToSurface: 'auto',
      parent: lidOffset
    });
  }

  // 9. Back-3/4 Details: AC Power Inlet Socket, Cooling Vents & Spec Nameplate
  const acBoxGeo = makeRecessedPanel(0.038 * S, 0.024 * S, 0.012 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' });
  const acBox = markNamedPart(makeMesh('calc_power_inlet', acBoxGeo, matRubber));
  acBox.position.set(L.W * 0.28, L.deckBaseY + 0.022 * S, L.rearZ - 0.002 * S);
  animGroup.add(acBox);
  acBoxGeo.dispose();

  const prongGeo = makeRoundedBox(0.003 * S, 0.008 * S, 0.007 * S, 0.0008 * S, 1, 2.2);
  for (const px of [-0.006 * S, 0.006 * S]) {
    const prong = makeMesh(`calc_power_prong_${px > 0 ? 'l' : 'r'}`, prongGeo, matBrass);
    prong.position.set(L.W * 0.28 + px, L.deckBaseY + 0.022 * S, L.rearZ - 0.003 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const ventGeo = makeRoundedBox(0.004 * S, 0.026 * S, 0.005 * S, 0.001 * S, 1, 2.2);
  for (let vi = 0; vi < 5; vi++) {
    const vent = makeMesh(`calc_rear_vent_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(-L.W * 0.34 + vi * 0.010 * S, L.deckBaseY + 0.024 * S, L.rearZ - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('calc_rear_nameplate', bayMesh, matBackPlateDecal, [0.068 * S, 0.032 * S], {
    face: '-z',
    offsetUV: [-0.004 * S, -0.008 * S],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 10. Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.deckBaseY + L.bayH * 0.45, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, lidLen * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.W * 0.5 + 0.035 * S), 0, L.frontZ * 0.35], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_calculator_body',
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