// Asset: arcade_joystick_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tabletop retro arcade fightstick console with hinged service deck, articulated ball-top joystick, and optional backlit mini-marquee.

export const meta = {
  id: 'arcade_joystick_console',
  name: 'Arcade Joystick Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_control', 'customizable_colorway'],
  sceneTags: ['arcade', 'joystick', 'console', 'retro', 'tech', 'fightstick', 'controller'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow console bay for spare microswitches, wiring modules, or pickups',
    top_stack: 'Top control deck surface for placing tokens, handhelds, or small props',
    slot_1: 'Rear I/O connector dock for attaching braided arcade cables or link ports'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_famicom',
      options: ['classic_famicom', 'neo_cyber', 'woodgrain_cabinet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.88,
      step: 0.05
    },
    hasMiniMarquee: {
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
      label: 'Classic Retro Arcade Deck',
      values: { colorway: 'classic_famicom', accentColor: '', consoleWidth: 0.72, hasMiniMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Fightstick',
      values: { colorway: 'neo_cyber', accentColor: '', consoleWidth: 0.58, hasMiniMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Deluxe Cabinet Deck',
      values: { colorway: 'woodgrain_cabinet', accentColor: '', consoleWidth: 0.88, hasMiniMarquee: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Night Mode',
      values: { colorway: 'neo_cyber', accentColor: '#FF3B6B', consoleWidth: 0.76, hasMiniMarquee: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Pro Tournament Stick',
      values: { colorway: 'woodgrain_cabinet', accentColor: '#FF9E2C', consoleWidth: 0.82, hasMiniMarquee: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_crt_monitor',
    'arcade_coin_token',
    'retro_game_cartridge',
    'neon_arcade_sign'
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

  const colorway = pick(options.colorway, ['classic_famicom', 'neo_cyber', 'woodgrain_cabinet'], 'classic_famicom');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.58, 0.88, 0.72);
  const hasMiniMarquee = options.hasMiniMarquee !== undefined ? Boolean(options.hasMiniMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasMiniMarquee, openAmount, nightMode, scale: scaleVal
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
    classic_famicom:   { body: '#EDE4D3', deck: '#2D323B', trim: '#C93B4B', metal: '#D4A24C', rubber: '#262A30', btnA: '#D93848', btnB: '#F2B83B', btnC: '#EFE9DC', led: '#00E5FF', pcb: '#2C6E49' },
    neo_cyber:         { body: '#2D3442', deck: '#1E232D', trim: '#00D8F0', metal: '#B8C4D0', rubber: '#181B22', btnA: '#FF3B6B', btnB: '#00E5FF', btnC: '#495366', led: '#FF3B6B', pcb: '#1E5B70' },
    woodgrain_cabinet: { body: '#7D4E2B', deck: '#323740', trim: '#E87A24', metal: '#D4A24C', rubber: '#262422', btnA: '#E85D24', btnB: '#F2B83B', btnC: '#3B8C5A', led: '#FF9E2C', pcb: '#2F6E49' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_famicom;
  const ledHex = resolveHex(accentColor, pal.led);
  const isWood = colorway === 'woodgrain_cabinet';

  const S = scaleVal;
  const baseW = consoleWidth * S;
  const baseD = 0.44 * S;
  const baseH = 0.132 * S;
  const footH = 0.028 * S;
  const lidThick = 0.030 * S;
  const hingeY = footH + baseH;
  const hingeZ = -baseD * 0.5;
  const cheekW = 0.036 * S;
  const deckTopY = lidThick;
  const joyX = -baseW * 0.27;
  const joyZ = baseD * 0.54;
  const stickH = 0.088 * S;
  const rBall = 0.030 * S;
  const rShaft = 0.0085 * S;
  const rWasher = 0.044 * S;
  const rBtn = 0.027 * S;
  const rSmallBtn = 0.014 * S;
  const buttonCols = consoleWidth >= 0.78 ? 4 : 3;
  const marqueeW = baseW * 0.62;
  const marqueeH = 0.086 * S;
  const marqueeD = 0.044 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, lidThick, hingeY, hingeZ,
    cheekW, deckTopY, joyX, joyZ, stickH, rBall, rShaft, rWasher,
    rBtn, rSmallBtn, buttonCols, marqueeW, marqueeH, marqueeD, smoothness
  });

  const matBody = makeMat('mat_console_body', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWood ? 0.70 : 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: isWood ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matDeck = makeMat('mat_console_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.66,
    metalness: 0.06,
    microTexture: true,
    microKind: 'leather'
  });
  const matTrim = makeMat('mat_console_trim', 'cloth_accent', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.08
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_console_chrome', 'metal_hardware', {
    color: '#D8E2EC',
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_console_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBtnA = makeMat('mat_btn_primary', 'primary_surface', {
    color: pal.btnA,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14
  });
  const matBtnB = makeMat('mat_btn_secondary', 'secondary_trim', {
    color: pal.btnB,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 0.65,
    clearcoatRoughness: 0.14
  });
  const matBtnC = makeMat('mat_btn_aux', 'secondary_trim', {
    color: pal.btnC,
    roughness: 0.16,
    metalness: 0.10,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18
  });
  const matPcb = makeMat('mat_console_pcb', 'secondary_trim', {
    color: pal.pcb,
    roughness: 0.52,
    metalness: 0.18
  });
  const matGlass = makeMat('mat_marquee_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_console_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMarqueeScreen = makeCanvasDecal('mat_marquee_screen', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#121828');
    grad.addColorStop(0.5, '#1D2942');
    grad.addColorStop(1, '#121828');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCADE PRO-88', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PLAYER 1 READY  ·  CREDIT 09', w * 0.5, h * 0.76, w - 48);
  }, {
    width: 512,
    height: 160,
    roughness: 0.24,
    metalness: 0.08,
    transparent: false,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_famicom;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_console_body) matByName.mat_console_body.color.set(p.body);
    if (matByName.mat_console_deck) matByName.mat_console_deck.color.set(p.deck);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_rubber) matByName.mat_console_rubber.color.set(p.rubber);
    if (matByName.mat_btn_primary) matByName.mat_btn_primary.color.set(p.btnA);
    if (matByName.mat_btn_secondary) matByName.mat_btn_secondary.color.set(p.btnB);
    if (matByName.mat_btn_aux) matByName.mat_btn_aux.color.set(p.btnC);
    if (matByName.mat_console_pcb) matByName.mat_console_pcb.color.set(p.pcb);
    if (matByName.mat_console_led) {
      matByName.mat_console_led.color.set(lHex);
      setDayEmissive(matByName.mat_console_led, lHex, 0.22);
      setNightEmissive(matByName.mat_console_led, lHex, 1.45);
    }
    if (matByName.mat_marquee_screen) {
      setDayEmissive(matByName.mat_marquee_screen, lHex, 0.18);
      setNightEmissive(matByName.mat_marquee_screen, lHex, 0.95);
    }
  });

  // 1. Hollow Main Console Base Housing (upward cavity for internal PCB & wiring)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.044 * S, L.baseH * 0.72, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('console_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 4 Chunky Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.008 * S], [0.034 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), 0, sz * (L.baseD * 0.5 - 0.064 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Left & Right Sculpted Side Cheek Bolsters + Recessed Carry Grips + Side LED Strips
  const cheekProfile = [
    [-L.baseD * 0.48, 0],
    [L.baseD * 0.48, 0],
    [L.baseD * 0.50, L.baseH * 0.58],
    [L.baseD * 0.42, L.baseH + 0.008 * S],
    [-L.baseD * 0.45, L.baseH + 0.012 * S],
    [-L.baseD * 0.50, L.baseH * 0.72]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekW, 0.009 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const sideLedGeo = makeRoundedBox(0.010 * S, 0.014 * S, L.baseD * 0.54, 0.004 * S, 1, 2.2);
  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.012 * S, 6);
  boltGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const cheek = markNamedPart(makeMesh(`side_cheek_${sideTag}`, cheekGeo, matTrim));
    cheek.position.set(sx * (L.baseW * 0.5 + L.cheekW * 0.32), L.footH, 0);
    animGroup.add(cheek);

    const sideLed = makeMesh(`side_led_strip_${sideTag}`, sideLedGeo, matLed, false);
    sideLed.position.set(sx * (L.baseW * 0.5 + L.cheekW * 0.80), L.footH + L.baseH * 0.62, 0.02 * S);
    animGroup.add(sideLed);

    for (const [bi, bz] of [[1, -L.baseD * 0.34], [2, L.baseD * 0.34]]) {
      const bolt = makeMesh(`cheek_bolt_${sideTag}_${bi}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.5 + L.cheekW * 0.80), L.footH + L.baseH * 0.28, bz);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  sideLedGeo.dispose();
  boltGeo.dispose();

  // Front Sculpted Ergonomic Wrist Bolster + Start/Select Sub-Panel + Release Latch
  const wristGeo = makeRoundedBox(L.baseW * 0.96, 0.044 * S, 0.056 * S, 0.014 * S, 2, L.smoothness);
  const wristMesh = markNamedPart(makeMesh('front_wrist_bolster', wristGeo, matRubber));
  wristMesh.position.set(0, L.footH + 0.026 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(wristMesh);
  wristGeo.dispose();

  const frontSubGeo = makeRecessedPanel(L.baseW * 0.34, 0.048 * S, 0.022 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const frontSub = makeMesh('front_aux_bezel', frontSubGeo, matDeck);
  frontSub.position.set(0, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontSub);
  frontSubGeo.dispose();

  const auxBtnGeo = makeLatheProfile([
    [0, 0], [L.rSmallBtn, 0], [L.rSmallBtn, 0.010 * S], [L.rSmallBtn * 0.82, 0.015 * S], [0, 0.016 * S]
  ], 12);
  auxBtnGeo.rotateX(Math.PI / 2);
  for (const [ai, ax, bMat] of [[1, -0.055 * S, matBtnB], [2, 0, matLed], [3, 0.055 * S, matBtnA]]) {
    const ab = makeMesh(`front_aux_btn_${ai}`, auxBtnGeo, bMat, ai !== 2);
    ab.position.set(ax, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(ab);
  }
  auxBtnGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const frontLatch = makeMesh('front_deck_latch', latchGeo, matMetal);
  frontLatch.position.set(-L.baseW * 0.32, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontLatch);
  latchGeo.dispose();

  // Rear Face Detail (4-view back_34 polish: I/O Port Bay, USB Jack, Rocker Switch, Cooling Louvers, Twin Hinges)
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.38, 0.058 * S, 0.020 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matDeck));
  rearBay.position.set(L.baseW * 0.16, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const usbJackGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const usbJack = makeMesh('rear_usb_port', usbJackGeo, matChrome);
  usbJack.position.set(L.baseW * 0.08, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.010 * S);
  animGroup.add(usbJack);
  usbJackGeo.dispose();

  const powerSwitchGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const powerSwitch = makeMesh('rear_power_rocker', powerSwitchGeo, matBtnA);
  powerSwitch.position.set(L.baseW * 0.24, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.010 * S);
  powerSwitch.rotation.x = 0.18;
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.28, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matRubber);
    louver.position.set(-L.baseW * 0.22, L.footH + 0.032 * S + li * 0.022 * S, -L.baseD * 0.5 - 0.005 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.072 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const kn = makeMesh(`rear_hinge_knuckle_${hi}`, hingeKnuckleGeo, matMetal);
    kn.position.set(hx, L.hingeY, L.hingeZ - 0.004 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // Internal Hollow Cavity Detail (Visible when openAmount > 0: PCB Board, Chips, Wiring Ribbon, Spare Button)
  const floorY = L.footH + L.baseH * 0.30;
  const pcbGeo = makeRoundedBox(L.baseW * 0.54, 0.012 * S, L.baseD * 0.50, 0.004 * S, 1, 2.4);
  const pcbMesh = markNamedPart(makeMesh('interior_pcb_board', pcbGeo, matPcb));
  pcbMesh.position.set(-L.baseW * 0.06, floorY + 0.008 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const icGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.056 * S, 0.003 * S, 1, 2.8);
  const icChip = makeMesh('interior_mcu_chip', icGeo, matRubber);
  icChip.position.set(-L.baseW * 0.08, floorY + 0.018 * S, -0.01 * S);
  animGroup.add(icChip);
  icGeo.dispose();

  const wireGeo = makeTaperedTube([
    [-L.baseW * 0.08, floorY + 0.016 * S, 0.02 * S],
    [0.02 * S, floorY + 0.028 * S, 0.05 * S],
    [L.baseW * 0.18, floorY + 0.018 * S, 0.04 * S],
    [L.baseW * 0.24, floorY + 0.020 * S, -0.06 * S]
  ], 0.008 * S, 14, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
  const wireMesh = makeMesh('interior_wire_harness', wireGeo, matTrim);
  animGroup.add(wireMesh);
  wireGeo.dispose();

  const spareBtnGeo = makeLatheProfile([
    [0, 0], [L.rBtn * 0.92, 0], [L.rBtn * 0.92, 0.018 * S], [L.rBtn * 0.78, 0.024 * S], [0, 0.025 * S]
  ], 14);
  const spareBtn = makeMesh('interior_spare_button', spareBtnGeo, matBtnB);
  spareBtn.position.set(L.baseW * 0.28, floorY + 0.004 * S, 0.06 * S);
  animGroup.add(spareBtn);
  spareBtnGeo.dispose();

  // 2. Hinged Top Control Deck (`lid_pivot` at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const deckBaseGeo = makeRoundedBox(L.baseW * 0.99, L.lidThick, L.baseD * 0.99, 0.010 * S, 2, L.smoothness);
  const deckBaseMesh = markNamedPart(makeMesh('control_deck_lid', deckBaseGeo, matDeck));
  deckBaseMesh.position.set(0, L.lidThick * 0.5, L.baseD * 0.5);
  lidOffset.add(deckBaseMesh);
  deckBaseGeo.dispose();

  const bezelStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, 0.010 * S, L.baseD * 0.88, 0.006 * S, 1, 2.4));
  const bezelPlate = makeMesh('deck_graphic_plate', bezelStripGeo, matBody);
  bezelPlate.position.set(0, L.lidThick + 0.004 * S, L.baseD * 0.51);
  lidOffset.add(bezelPlate);
  bezelStripGeo.dispose();

  // Top Deck Retro Graphic Decal
  const matDeckDecal = makeCanvasDecal('mat_deck_art_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(24, h - 54, w - 48, 12);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(24, h - 36, w * 0.55, 8);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.52, 56, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EFE9DC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURBO FIGHTER MK-IV', 34, 42, w - 68);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.14 });
  mountSurfaceDecal('deck_top_graphic', bezelPlate, matDeckDecal, [L.baseW * 0.88, L.baseD * 0.80], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4 Corner Deck Screws
  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sc = makeMesh(`deck_screw_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
      sc.position.set(sx * (L.baseW * 0.44), L.lidThick + 0.009 * S, L.baseD * 0.51 + sz * (L.baseD * 0.40));
      lidOffset.add(sc);
    }
  }
  screwGeo.dispose();

  // 3. Hero Arcade Joystick Assembly (Left Side -X of Deck, Articulated `lever_pivot`)
  const plateTopY = L.lidThick + 0.009 * S;
  const washerGeo = makeLatheProfile([
    [0, 0], [L.rWasher * 1.12, 0], [L.rWasher * 1.12, 0.007 * S],
    [L.rWasher * 0.96, 0.011 * S], [L.rWasher * 0.42, 0.012 * S], [0, 0.012 * S]
  ], 16);
  const dustWasher = markNamedPart(makeMesh('joystick_dust_washer', washerGeo, matRubber));
  dustWasher.position.set(L.joyX, plateTopY - 0.002 * S, L.joyZ);
  lidOffset.add(dustWasher);
  washerGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rWasher * 0.56, 0], [L.rWasher * 0.50, 0.016 * S], [L.rWasher * 0.36, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const joyCollar = makeMesh('joystick_gate_collar', collarGeo, matMetal);
  joyCollar.position.set(L.joyX, plateTopY + 0.004 * S, L.joyZ);
  lidOffset.add(joyCollar);
  collarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', lidOffset, [L.joyX, plateTopY + 0.010 * S, L.joyZ], {
    role: 'joystick_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-26, 26], z: [-26, 26] }
  }));

  const shaftGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rShaft * 1.35, -0.012 * S], [L.rShaft * 1.35, 0.022 * S],
    [L.rShaft, 0.028 * S], [L.rShaft, L.stickH], [0, L.stickH]
  ], 14);
  const shaftMesh = markNamedPart(makeMesh('joystick_shaft', shaftGeo, matChrome));
  leverPivot.add(shaftMesh);
  shaftGeo.dispose();

  const ballGeo = new THREE.SphereGeometry(L.rBall, 18, 14);
  const ballMesh = markNamedPart(makeMesh('joystick_ball_top', ballGeo, matBtnA));
  ballMesh.position.set(0, L.stickH + L.rBall * 0.72, 0);
  leverPivot.add(ballMesh);
  ballGeo.dispose();

  const ballRingGeo = new THREE.TorusGeometry(L.rBall * 0.42, 0.004 * S, 8, 16);
  ballRingGeo.rotateX(Math.PI / 2);
  const ballRing = makeMesh('joystick_ball_collar', ballRingGeo, matMetal);
  ballRing.position.set(0, L.stickH - 0.002 * S, 0);
  leverPivot.add(ballRing);
  ballRingGeo.dispose();

  // 4. Ergonomic Vewlix Arcade Pushbutton Array (Right Side +X of Deck, 6 or 8 buttons)
  const btnRimGeo = makeLatheProfile([
    [0, 0], [L.rBtn * 1.16, 0], [L.rBtn * 1.16, 0.010 * S], [L.rBtn * 1.02, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const btnCapGeo = makeLatheProfile([
    [0, 0], [L.rBtn * 0.90, 0], [L.rBtn * 0.90, 0.016 * S],
    [L.rBtn * 0.74, 0.023 * S], [L.rBtn * 0.36, 0.026 * S], [0, 0.0265 * S]
  ], 16);

  const btnStartX = L.baseW * 0.015;
  const btnStepX = 0.072 * S;
  const btnRowZ = [L.baseD * 0.43, L.baseD * 0.61];
  const colArcZ = [0.014 * S, -0.012 * S, -0.004 * S, 0.014 * S];

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < L.buttonCols; col++) {
      const bx = btnStartX + col * btnStepX;
      const bz = btnRowZ[row] + (colArcZ[col] || 0);
      const bMat = col === 3 ? matBtnC : (row === 0 ? matBtnA : matBtnB);
      const idx = row * L.buttonCols + col + 1;

      const rim = makeMesh(`arcade_btn_rim_${idx}`, btnRimGeo, matRubber);
      rim.position.set(bx, plateTopY - 0.002 * S, bz);
      lidOffset.add(rim);

      const cap = makeMesh(`arcade_btn_cap_${idx}`, btnCapGeo, bMat);
      cap.position.set(bx, plateTopY + 0.004 * S, bz);
      lidOffset.add(cap);
    }
  }
  btnRimGeo.dispose();
  btnCapGeo.dispose();

  // Status LED Indicator Row on Upper Left Deck
  const ledDotGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  for (let di = 0; di < 3; di++) {
    const dot = makeMesh(`deck_status_led_${di + 1}`, ledDotGeo, matLed, false);
    dot.position.set(-L.baseW * 0.34 + di * 0.026 * S, plateTopY + 0.005 * S, L.baseD * 0.25);
    lidOffset.add(dot);
  }
  ledDotGeo.dispose();

  // 5. Optional Backlit Mini-Marquee / Score Ticker Header (`hasMiniMarquee` structure knob)
  if (hasMiniMarquee) {
    const mqZ = 0.056 * S;
    const mqBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.marqueeH * 0.85, 0.036 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const br = makeMesh(`marquee_bracket_${sx > 0 ? 'r' : 'l'}`, mqBracketGeo, matMetal);
      br.position.set(sx * (L.marqueeW * 0.44), L.lidThick + L.marqueeH * 0.36, mqZ);
      lidOffset.add(br);
    }
    mqBracketGeo.dispose();

    const mqHoodGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.011 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
    const mqHood = markNamedPart(makeMesh('mini_marquee_hood', mqHoodGeo, matBody));
    mqHood.position.set(0, L.lidThick + L.marqueeH * 0.56, mqZ + 0.006 * S);
    lidOffset.add(mqHood);
    mqHoodGeo.dispose();

    const mqScreenHostGeo = makeRoundedBox(L.marqueeW - 0.024 * S, L.marqueeH - 0.024 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const mqScreenHost = makeMesh('mini_marquee_backing', mqScreenHostGeo, matDeck);
    mqScreenHost.position.set(0, L.lidThick + L.marqueeH * 0.56, mqZ + L.marqueeD * 0.5 - 0.012 * S);
    lidOffset.add(mqScreenHost);
    mqScreenHostGeo.dispose();

    mountSurfaceDecal('mini_marquee_display', mqScreenHost, matMarqueeScreen, [L.marqueeW - 0.028 * S, L.marqueeH - 0.028 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: lidOffset
    });

    const mqGlassGeo = makeRoundedBox(L.marqueeW - 0.022 * S, L.marqueeH - 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.0);
    const mqGlass = makeMesh('mini_marquee_glass', mqGlassGeo, matGlass, false);
    mqGlass.position.set(0, L.lidThick + L.marqueeH * 0.56, mqZ + L.marqueeD * 0.5 + 0.002 * S);
    lidOffset.add(mqGlass);
    mqGlassGeo.dispose();

    const mqTopBarGeo = makeRoundedBox(L.marqueeW * 0.72, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const mqTopBar = makeMesh('mini_marquee_led_bar', mqTopBarGeo, matLed, false);
    mqTopBar.position.set(0, L.lidThick + L.marqueeH * 1.04, mqZ + 0.006 * S);
    lidOffset.add(mqTopBar);
    mqTopBarGeo.dispose();
  }

  // 6. Standard Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, floorY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, plateTopY + 0.006 * S, L.baseD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.08, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_arcade_console',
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