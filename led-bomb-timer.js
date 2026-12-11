// Asset: led_bomb_timer | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized rugged clamshell LED countdown timer prop with hollow vaulted lid, angled 7-segment display, keypad, arming toggle, and modular side power cells.

export const meta = {
  id: 'led_bomb_timer',
  name: 'LED Countdown Timer Prop',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.50,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['timer', 'led', 'trigger', 'defusal', 'hazard', 'industrial', 'prop', 'gameplay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside control bay for status VFX or defusal module attachments',
    top_stack: 'Top center of protective lid for stacking small props or signal beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'tactical_olive', 'cyber_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasSideCells: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      label: 'Hazard Yellow Active',
      values: { colorway: 'hazard_yellow', accentColor: '', caseWidth: 0.56, hasSideCells: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Unit',
      values: { colorway: 'tactical_olive', accentColor: '', caseWidth: 0.44, hasSideCells: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Rigged Console',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', caseWidth: 0.72, hasSideCells: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Countdown Armed',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', caseWidth: 0.60, hasSideCells: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Field Module',
      values: { colorway: 'tactical_olive', accentColor: '#FF3B6B', caseWidth: 0.64, hasSideCells: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'defusal_wire_cutters',
    'tactical_keypad_panel',
    'hazard_warning_beacon',
    'reinforced_detonator_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'cyber_slate'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.44, 0.72, 0.56);
  const hasSideCells = options.hasSideCells !== undefined ? Boolean(options.hasSideCells) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasSideCells, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow:  { body: '#D99B26', trim: '#2E343D', metal: '#9AA6B4', brass: '#D4A24C', deck: '#242930', led: '#FF3B3B', cell: '#C93B4B' },
    tactical_olive: { body: '#4F6346', trim: '#2B302C', metal: '#88929B', brass: '#C49A45', deck: '#202622', led: '#FF9E2C', cell: '#5E6B52' },
    cyber_slate:    { body: '#3B4657', trim: '#222730', metal: '#B8C4D0', brass: '#7FA8C9', deck: '#181E28', led: '#00E5FF', cell: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.22 * S;
  const baseD = 0.42 * S;
  const footH = 0.028 * S;
  const recessBorder = 0.040 * S;
  const recessDepth = 0.075 * S;
  const lidH = 0.095 * S;
  const archH = 0.065 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const deckY = lidHingeY - recessDepth;
  const innerW = baseW - recessBorder * 2;
  const innerD = baseD - recessBorder * 2;
  const dispW = Math.min(innerW * 0.72, 0.34 * S);
  const dispH = 0.112 * S;
  const dispD = 0.048 * S;
  const rCell = 0.042 * S;
  const cellLen = baseD * 0.62;
  const rRivet = 0.0085 * S;
  const rBeacon = 0.022 * S;
  const rHinge = 0.014 * S;
  const leverX = innerW * 0.30;
  const leverZ = innerD * 0.24;
  const beaconX = innerW * 0.34;
  const beaconZ = -innerD * 0.22;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, recessBorder, recessDepth,
    lidH, archH, lidHingeY, lidHingeZ, deckY, innerW, innerD,
    dispW, dispH, dispD, rCell, cellLen, rRivet, rBeacon, rHinge,
    leverX, leverZ, beaconX, beaconZ, hasSideCells
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matBody = makeMat('mat_timer_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_timer_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_timer_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.62, metalness: 0.14
  });
  const matMetal = makeMat('mat_timer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_timer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCell = makeMat('mat_timer_cell', 'cloth_accent', {
    color: pal.cell, roughness: 0.44, metalness: 0.10
  });
  const matWireRed = makeMat('mat_wire_red', 'cloth_accent', {
    color: '#D63848', roughness: 0.56, metalness: 0.04
  });
  const matWireBlue = makeMat('mat_wire_blue', 'cloth_accent', {
    color: '#2F7DE1', roughness: 0.56, metalness: 0.04
  });
  const matWireAmber = makeMat('mat_wire_amber', 'cloth_accent', {
    color: '#E8A838', roughness: 0.56, metalness: 0.04
  });
  const matKeyGreen = makeMat('mat_key_green', 'secondary_trim', {
    color: '#3BA55D', roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_timer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const drawSevenSegDigit = (ctx2d, digit, x, y, w, h, color) => {
    const t = Math.max(4, Math.floor(h * 0.11));
    const segs = {
      0: [1, 1, 1, 1, 1, 1, 0],
      1: [0, 1, 1, 0, 0, 0, 0],
      2: [1, 1, 0, 1, 1, 0, 1],
      3: [1, 1, 1, 1, 0, 0, 1],
      4: [0, 1, 1, 0, 0, 1, 1],
      5: [1, 0, 1, 1, 0, 1, 1],
      6: [1, 0, 1, 1, 1, 1, 1],
      7: [1, 1, 1, 0, 0, 0, 0],
      8: [1, 1, 1, 1, 1, 1, 1],
      9: [1, 1, 1, 1, 0, 1, 1]
    };
    const mask = segs[digit] || segs[0];
    const rects = [
      [x + t, y, w - t * 2, t],
      [x + w - t, y + t, t, h * 0.5 - t * 1.5],
      [x + w - t, y + h * 0.5 + t * 0.5, t, h * 0.5 - t * 1.5],
      [x + t, y + h - t, w - t * 2, t],
      [x, y + h * 0.5 + t * 0.5, t, h * 0.5 - t * 1.5],
      [x, y + t, t, h * 0.5 - t * 1.5],
      [x + t, y + h * 0.5 - t * 0.5, w - t * 2, t]
    ];
    for (let i = 0; i < 7; i++) {
      ctx2d.fillStyle = mask[i] ? color : 'rgba(255,255,255,0.06)';
      const r = rects[i];
      ctx2d.fillRect(r[0], r[1], r[2], r[3]);
    }
  };

  const matLedScreen = makeCanvasDecal('mat_led_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B0F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#253140';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = 'rgba(255,255,255,0.04)';
    for (let y = 18; y < h - 18; y += 12) ctx2d.fillRect(14, y, w - 28, 3);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ARMED // SEQ-04', 24, 46, w - 160);
    ctx2d.fillRect(w - 110, 24, 82, 22);
    ctx2d.fillStyle = '#0B0F14';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LIVE', w - 94, 41, 64);

    const dW = 74;
    const dH = 136;
    const dY = 82;
    drawSevenSegDigit(ctx2d, 0, 38, dY, dW, dH, ledHex);
    drawSevenSegDigit(ctx2d, 0, 128, dY, dW, dH, ledHex);
    ctx2d.fillStyle = ledHex;
    ctx2d.fillRect(236, dY + 34, 18, 18);
    ctx2d.fillRect(236, dY + 86, 18, 18);
    drawSevenSegDigit(ctx2d, 0, 286, dY, dW, dH, ledHex);
    drawSevenSegDigit(ctx2d, 7, 376, dY, dW, dH, ledHex);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.55,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.55,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181E';
    ctx2d.fillRect(34, 12, w - 68, h - 24);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, 12, w - 68, h - 24);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TIMER // UNIT', w * 0.5, h * 0.5 + 7, w - 84);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_timer_body) matByName.mat_timer_body.color.set(p.body);
    if (matByName.mat_timer_rubber) matByName.mat_timer_rubber.color.set(p.trim);
    if (matByName.mat_timer_metal) matByName.mat_timer_metal.color.set(p.metal);
    if (matByName.mat_timer_brass) matByName.mat_timer_brass.color.set(p.brass);
    if (matByName.mat_timer_deck) matByName.mat_timer_deck.color.set(p.deck);
    if (matByName.mat_timer_cell) matByName.mat_timer_cell.color.set(p.cell);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_led_core, lHex, 0.45);
      setNightEmissive(matByName.mat_led_core, lHex, 1.65);
    }
    if (matByName.mat_led_screen_decal) {
      setDayEmissive(matByName.mat_led_screen_decal, lHex, 0.55);
      setNightEmissive(matByName.mat_led_screen_decal, lHex, 1.45);
    }
  });

  // 1. Primary Chassis Base (Hollow Recessed Deck)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.recessBorder, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('timer_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckPlateGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.016 * S, L.innerD - 0.008 * S, 0.005 * S, 1, smooth);
  const deckPlate = markNamedPart(makeMesh('control_deck_plate', deckPlateGeo, matDeck));
  deckPlate.position.set(0, L.deckY + 0.006 * S, 0);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  // 2. Corner Feet, Bumpers, Rivets, Back Vents & Side Handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, 0.082 * S, 0.010 * S, 1, smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.008 * S, 0.044 * S, 0.010 * S, 1, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`timer_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`timer_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`timer_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Rear Battery Pack & Cooling Fins (Back-3/4 Polish)
  const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.52, L.baseH * 0.56, 0.036 * S, 0.008 * S, 1, smooth));
  const rearPack = markNamedPart(makeMesh('rear_battery_pack', rearPackGeo, matRubber));
  rearPack.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(rearPack);
  rearPackGeo.dispose();

  const finGeo = makeRoundedBox(L.baseW * 0.36, 0.012 * S, 0.014 * S, 0.003 * S, 1, smooth);
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`rear_vent_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, L.footH + L.baseH * (0.34 + fi * 0.14), -L.baseD * 0.5 - 0.030 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Front Latch Base & Hazard Stencil Decal
  const latchBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.032 * S], [0.048 * S, 0.032 * S], [0.038 * S, -0.038 * S], [-0.038 * S, -0.038 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchBase = markNamedPart(makeMesh('front_latch_base', latchBaseGeo, matMetal));
  latchBase.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(latchBase);
  latchBaseGeo.dispose();

  mountSurfaceDecal('case_front_hazard', baseMesh, matHazardDecal, [L.baseW * 0.56, L.baseH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Interior Angled 7-Segment LED Display Console
  const dispGroup = makeGroup('led_display_group');
  dispGroup.position.set(-L.innerW * 0.10, L.deckY + L.dispH * 0.44, -L.innerD * 0.18);
  dispGroup.rotation.x = -0.34;
  animGroup.add(dispGroup);

  const dispHousingGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const dispHousing = markNamedPart(makeMesh('led_display_housing', dispHousingGeo, matRubber));
  dispGroup.add(dispHousing);
  dispHousingGeo.dispose();

  const dispBackGeo = makeRoundedBox(L.dispW - 0.034 * S, L.dispH - 0.034 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const dispBack = makeMesh('led_display_backplate', dispBackGeo, matDeck, false);
  dispBack.position.set(0, 0, L.dispD * 0.5 - 0.013 * S);
  dispGroup.add(dispBack);
  dispBackGeo.dispose();

  mountSurfaceDecal('led_display_screen', dispBack, matLedScreen, [L.dispW - 0.040 * S, L.dispH - 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: dispGroup
  });

  const dispGlassGeo = makeRoundedBox(L.dispW - 0.032 * S, L.dispH - 0.032 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const dispGlass = makeMesh('led_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(0, 0, L.dispD * 0.5 - 0.003 * S);
  dispGroup.add(dispGlass);
  dispGlassGeo.dispose();

  // 4. Tactile Keypad Grid (3x3)
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, smooth));
  const padOriginX = -L.innerW * 0.24;
  const padOriginZ = L.innerD * 0.14;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      let keyMat = matRubber;
      if (row === 2 && col === 0) keyMat = matWireRed;
      if (row === 2 && col === 2) keyMat = matKeyGreen;
      const keyMesh = makeMesh(`keypad_btn_${row}_${col}`, keyGeo, keyMat);
      keyMesh.position.set(padOriginX + (col - 1) * 0.044 * S, L.deckY + 0.018 * S, padOriginZ + (row - 1) * 0.038 * S);
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  // 5. Color-Coded Defusal Wire Harness + Brass Terminal Lugs
  const lugGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]], 10);
  const wireConfigs = [
    { name: 'red', mat: matWireRed, zOff: -0.028 * S, archY: 0.044 * S },
    { name: 'blue', mat: matWireBlue, zOff: 0.0, archY: 0.052 * S },
    { name: 'amber', mat: matWireAmber, zOff: 0.028 * S, archY: 0.040 * S }
  ];
  const wireX0 = 0.005 * S;
  const wireX1 = L.innerW * 0.17;
  const wireBaseZ = L.innerD * 0.14;
  for (const wCfg of wireConfigs) {
    const zW = wireBaseZ + wCfg.zOff;
    const lugL = makeMesh(`wire_lug_${wCfg.name}_l`, lugGeo, matBrass);
    lugL.position.set(wireX0, L.deckY + 0.008 * S, zW);
    animGroup.add(lugL);
    const lugR = makeMesh(`wire_lug_${wCfg.name}_r`, lugGeo, matBrass);
    lugR.position.set(wireX1, L.deckY + 0.008 * S, zW);
    animGroup.add(lugR);

    const wPts = [
      [wireX0, L.deckY + 0.016 * S, zW],
      [wireX0 + (wireX1 - wireX0) * 0.28, L.deckY + wCfg.archY, zW + 0.006 * S],
      [wireX0 + (wireX1 - wireX0) * 0.72, L.deckY + wCfg.archY * 0.94, zW - 0.006 * S],
      [wireX1, L.deckY + 0.016 * S, zW]
    ];
    const wGeo = makeTaperedTube(wPts, 0.0065 * S, 12, 8);
    const wMesh = makeMesh(`defusal_wire_${wCfg.name}`, wGeo, wCfg.mat);
    animGroup.add(wMesh);
    wGeo.dispose();
  }
  lugGeo.dispose();

  // 6. Articulated Arming Toggle Switch (lever_pivot)
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, smooth));
  const leverBase = makeMesh('arming_switch_base', leverBaseGeo, matMetal);
  leverBase.position.set(L.leverX, L.deckY + 0.014 * S, L.leverZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.deckY + 0.024 * S, L.leverZ], {
    role: 'arming_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.42 : 0.28, 0, 0] });

  const leverShaft = makeStrutBetween('arming_lever_shaft', [0, -0.006 * S, 0], [0, 0.044 * S, 0], [0.007 * S, 0.006 * S], matMetal, { parent: leverOffset });
  leverShaft.castShadow = true;
  const leverCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, smooth));
  const leverCap = makeMesh('arming_lever_grip', leverCapGeo, matWireRed);
  leverCap.position.set(0, 0.046 * S, 0);
  leverOffset.add(leverCap);
  leverCapGeo.dispose();

  // 7. Energy Core Status Beacon (core_pivot)
  const beaconCollarGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.018 * S], [L.rBeacon * 0.92, 0.022 * S], [0, 0.022 * S]], 12);
  const beaconCollar = makeMesh('beacon_collar', beaconCollarGeo, matBrass);
  beaconCollar.position.set(L.beaconX, L.deckY + 0.008 * S, L.beaconZ);
  animGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.beaconX, L.deckY + 0.036 * S, L.beaconZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));
  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 10);
  const beaconDome = makeMesh('status_beacon_dome', beaconDomeGeo, matLedCore, false);
  corePivot.add(beaconDome);
  beaconDomeGeo.dispose();

  // 8. Optional Side Power Cells & Jumper Cables (hasSideCells structure knob)
  if (L.hasSideCells) {
    const cellGeo = makeLatheProfile([
      [0, -L.cellLen * 0.5],
      [L.rCell * 0.85, -L.cellLen * 0.5],
      [L.rCell, -L.cellLen * 0.42],
      [L.rCell, L.cellLen * 0.42],
      [L.rCell * 0.85, L.cellLen * 0.5],
      [0, L.cellLen * 0.5]
    ], 14);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCell * 1.45, 0.028 * S, 0.032 * S, 0.005 * S, 1, smooth));
    const capGeo = makeLatheProfile([[0, 0], [L.rCell * 0.72, 0], [L.rCell * 0.65, 0.016 * S], [0, 0.016 * S]], 12);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cellX = sx * (L.baseW * 0.5 + L.rCell + 0.012 * S);
      const cellY = L.footH + L.baseH * 0.50;

      const cellMesh = markNamedPart(makeMesh(`side_power_cell_${sideTag}`, cellGeo, matCell));
      cellMesh.rotation.x = Math.PI * 0.5;
      cellMesh.position.set(cellX, cellY, 0);
      animGroup.add(cellMesh);

      for (const [ci, cz] of [[1, -L.cellLen * 0.28], [2, L.cellLen * 0.28]]) {
        const clampMesh = makeMesh(`cell_clamp_${sideTag}_${ci}`, clampGeo, matMetal);
        clampMesh.position.set(sx * (L.baseW * 0.5 + L.rCell * 0.48), cellY, cz);
        animGroup.add(clampMesh);
      }

      const capF = makeMesh(`cell_cap_${sideTag}_f`, capGeo, matBrass);
      capF.rotation.x = Math.PI * 0.5;
      capF.position.set(cellX, cellY, L.cellLen * 0.5 - 0.002 * S);
      animGroup.add(capF);

      const cablePts = [
        [cellX, cellY, -L.cellLen * 0.46],
        [cellX + sx * 0.016 * S, cellY + 0.028 * S, -L.cellLen * 0.58],
        [sx * (L.baseW * 0.5 - 0.010 * S), cellY + 0.022 * S, -L.cellLen * 0.48]
      ];
      const cableGeo = makeTaperedTube(cablePts, 0.0085 * S, 10, 8);
      const cableMesh = makeMesh(`cell_jumper_${sideTag}`, cableGeo, matRubber);
      animGroup.add(cableMesh);
      cableGeo.dispose();
    }
    cellGeo.dispose();
    clampGeo.dispose();
    capGeo.dispose();
  }

  // 9. Hinged Hollow Vaulted Protective Lid (lid_pivot at upper-rear rim Z <= 0)
  const hingeGeo = makeLatheProfile([[0, -0.028 * S], [L.rHinge, -0.028 * S], [L.rHinge, 0.028 * S], [0, 0.028 * S]], 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hi}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.98, L.lidH, L.baseD, L.baseD * 0.98, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('timer_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.048 * S, L.lidH + 0.012 * S, L.baseD + 0.018 * S, L.baseD + 0.022 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [ri, rx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const rib = makeMesh(`timer_lid_rib_${ri}`, ribGeo, matRubber);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, smooth));
  const hasp = makeMesh('timer_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.006 * S, L.baseD + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, 0.018 * S, 0.022 * S, 0.006 * S, 1, smooth));
  const topHandle = makeMesh('timer_lid_handle', handleBarGeo, matMetal);
  topHandle.position.set(0, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5);
  lidOffset.add(topHandle);
  handleBarGeo.dispose();

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.022 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_timer_body',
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