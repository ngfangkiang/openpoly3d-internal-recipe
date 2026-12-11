// Asset: retro_game_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized vinyl_chibi home game console with hinged bay lid, slotted cartridge, rear I/O, and docked gamepad.

export const meta = {
  id: 'retro_game_console',
  name: 'Retro Game Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['retro', 'console', 'gaming', 'controller', 'cartridge', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed bay for game cartridges, discs, or glowing pickups',
    top_stack: 'Top center of closed console lid for stacking controllers or small props',
    slot_1: 'Front-right auxiliary controller port for plugged accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'famicom_cream',
      options: ['famicom_cream', 'super_slate', 'atomic_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.12,
      step: 0.04
    },
    hasDockedGamepad: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cream Console',
      values: { colorway: 'famicom_cream', accentColor: '', consoleWidth: 0.94, hasDockedGamepad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Deck',
      values: { colorway: 'super_slate', accentColor: '', consoleWidth: 0.78, hasDockedGamepad: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Collector Indigo Edition',
      values: { colorway: 'atomic_indigo', accentColor: '', consoleWidth: 1.12, hasDockedGamepad: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Session',
      values: { colorway: 'atomic_indigo', accentColor: '#00E5FF', consoleWidth: 0.98, hasDockedGamepad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Devkit',
      values: { colorway: 'super_slate', accentColor: '#FF9E2C', consoleWidth: 1.04, hasDockedGamepad: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_crt_television',
    'arcade_joystick_controller',
    'retro_game_cartridge_rack',
    'cassette_boombox_player'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['famicom_cream', 'super_slate', 'atomic_indigo'], 'famicom_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.78, 1.12, 0.94);
  const hasDockedGamepad = options.hasDockedGamepad !== undefined ? Boolean(options.hasDockedGamepad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasDockedGamepad, openAmount, nightMode, scale: scaleVal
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
    famicom_cream: {
      shell: '#F2EAD8',
      trim: '#B83344',
      dark: '#2E333B',
      metal: '#D4A24C',
      cart: '#3A5BA0',
      btnA: '#D93B4B',
      btnB: '#E6A82E',
      led: '#00E5FF'
    },
    super_slate: {
      shell: '#D6DCE5',
      trim: '#5A4BB8',
      dark: '#2B303A',
      metal: '#B8C4D0',
      cart: '#4C566A',
      btnA: '#7B61FF',
      btnB: '#38B2AC',
      led: '#FF9E2C'
    },
    atomic_indigo: {
      shell: '#3A407A',
      trim: '#E04F6D',
      dark: '#232732',
      metal: '#C4CDD8',
      cart: '#2B7A78',
      btnA: '#FF4F79',
      btnB: '#2DD4BF',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.famicom_cream;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

  const S = scaleVal;
  const baseW = consoleWidth * S;
  const baseD = 0.68 * S;
  const footH = 0.032 * S;
  const lowerH = 0.13 * S;
  const upperH = 0.19 * S;
  const deckY = footH + lowerH + upperH;
  const bayW = baseW * 0.56;
  const bayD = baseD * 0.50;
  const bayZ = -0.02 * S;
  const bayBorder = 0.048 * S;
  const lidThick = 0.036 * S;
  const lidHingeY = deckY;
  const lidHingeZ = bayZ - bayD * 0.5;
  const portX = Math.min(baseW * 0.20, 0.18 * S);
  const portY = footH + lowerH + upperH * 0.38;
  const gpW = 0.42 * S;
  const gpH = 0.068 * S;
  const gpD = 0.21 * S;
  const gpZ = baseD * 0.5 + 0.175 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, lowerH, upperH, deckY,
    bayW, bayD, bayZ, bayBorder, lidThick, lidHingeY, lidHingeZ,
    portX, portY, gpW, gpH, gpD, gpZ
  });

  const matShell = makeMat('mat_console_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.03, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_console_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04, weathering: 'subtle'
  });
  const matDark = makeMat('mat_console_dark', 'stone_mineral', {
    color: pal.dark, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCart = makeMat('mat_console_cart', 'cloth_accent', {
    color: pal.cart, roughness: 0.54, metalness: 0.04
  });
  const matBtnA = makeMat('mat_console_btn_a', 'cloth_accent', {
    color: pal.btnA, roughness: 0.36, metalness: 0.05
  });
  const matBtnB = makeMat('mat_console_btn_b', 'cloth_accent', {
    color: pal.btnB, roughness: 0.36, metalness: 0.05
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_console_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.famicom_cream;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_console_shell) matByName.mat_console_shell.color.set(p.shell);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_dark) matByName.mat_console_dark.color.set(p.dark);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_cart) matByName.mat_console_cart.color.set(p.cart);
    if (matByName.mat_console_btn_a) matByName.mat_console_btn_a.color.set(p.btnA);
    if (matByName.mat_console_btn_b) matByName.mat_console_btn_b.color.set(p.btnB);
    if (matByName.mat_console_led) {
      matByName.mat_console_led.color.set(lHex);
      setDayEmissive(matByName.mat_console_led, lHex, 0.22);
      setNightEmissive(matByName.mat_console_led, lHex, 1.45);
    }
  });

  // 1. Rubber Feet (4x)
  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.085 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Plinth Skirt & Side Cooling Intakes
  const lowerGeo = makeRoundedBox(L.baseW - 0.036 * S, L.lowerH, L.baseD - 0.036 * S, 0.022 * S, {
    segments: 2, smoothness: smooth, taper: 1.03
  });
  const lowerMesh = markNamedPart(makeMesh('console_lower_skirt', lowerGeo, matDark));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const intakeLGeo = makeRecessedPanel(0.028 * S, L.lowerH * 0.62, L.baseD * 0.48, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+x' });
  const intakeL = makeMesh('console_side_intake_l', intakeLGeo, matTrim);
  intakeL.position.set((L.baseW - 0.036 * S) * 0.5 + 0.006 * S, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(intakeL);
  intakeLGeo.dispose();

  const intakeRGeo = makeRecessedPanel(0.028 * S, L.lowerH * 0.62, L.baseD * 0.48, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '-x' });
  const intakeR = makeMesh('console_side_intake_r', intakeRGeo, matTrim);
  intakeR.position.set(-(L.baseW - 0.036 * S) * 0.5 - 0.006 * S, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(intakeR);
  intakeRGeo.dispose();

  // 3. Main Upper Chassis with Hollow Upward-Opening Cartridge Bay
  const upperGeo = makeRecessedPanel(L.baseW, L.upperH, L.baseD, L.bayBorder, L.upperH * 0.68, 0.018 * S, { upAxis: '+y' });
  const upperMesh = markNamedPart(makeMesh('console_upper_chassis', upperGeo, matShell));
  upperMesh.position.set(0, L.footH + L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Outer Accent Collar Band
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, 0.032 * S, L.baseD + 0.016 * S, 0.010 * S, 2, smooth));
  const collarMesh = markNamedPart(makeMesh('console_accent_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.footH + L.lowerH + 0.018 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Top-Down Shoulder Cooling Louvers & Corner Screws
  const louverGeo = makeRoundedBox(0.085 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (let li = 0; li < 4; li++) {
      const lMesh = makeMesh(`console_top_louver_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matDark);
      lMesh.position.set(sx * (L.baseW * 0.5 - 0.095 * S), L.deckY + 0.004 * S, -0.16 * S + li * 0.056 * S);
      animGroup.add(lMesh);
    }
  }
  louverGeo.dispose();

  const rScrew = 0.012 * S;
  const screwGeo = makeLatheProfile([[0, 0], [rScrew, 0], [rScrew, 0.006 * S], [rScrew * 0.72, 0.010 * S], [0, 0.010 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const screw = makeMesh(`console_deck_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
      screw.position.set(sx * (L.baseW * 0.5 - 0.036 * S), L.deckY - 0.002 * S, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 4. Front Fascia, Twin Controller Ports, Tactile Power/Reset Buttons & LED Strip
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, L.upperH * 0.62, 0.024 * S, 0.009 * S, 2, smooth));
  const fasciaMesh = markNamedPart(makeMesh('console_front_fascia', fasciaGeo, matDark));
  fasciaMesh.position.set(0, L.portY, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const portBezelGeo = makeRecessedPanel(0.11 * S, 0.064 * S, 0.026 * S, 0.012 * S, 0.016 * S, 0.004 * S, { upAxis: '+z' });
  const rPin = 0.007 * S;
  const pinGeo = makeLatheProfile([[0, 0], [rPin, 0], [rPin, 0.014 * S], [0, 0.016 * S]], 8);
  for (const [pIdx, px] of [[1, -L.portX], [2, L.portX]]) {
    const port = markNamedPart(makeMesh(`console_ctrl_port_${pIdx}`, portBezelGeo, matMetal));
    port.position.set(px, L.portY, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(port);

    for (const pinDx of [-0.022 * S, 0, 0.022 * S]) {
      const pin = makeMesh(`console_port_${pIdx}_pin_${pinDx === 0 ? 'c' : pinDx > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(px + pinDx, L.portY, L.baseD * 0.5 + 0.012 * S);
      animGroup.add(pin);
    }
  }
  portBezelGeo.dispose();
  pinGeo.dispose();

  const ledGeo = makeRoundedBox(L.baseW * 0.24, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.8);
  const ledStrip = markNamedPart(makeMesh('console_led_strip', ledGeo, matLed, false));
  ledStrip.position.set(0, L.portY + 0.022 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.044 * S, 0.008 * S, 2, smooth));
  const pwrBtn = markNamedPart(makeMesh('console_power_btn', pwrBtnGeo, matBtnA));
  pwrBtn.position.set(L.baseW * 0.34, L.deckY + 0.010 * S, L.baseD * 0.34);
  animGroup.add(pwrBtn);

  const rstBtn = markNamedPart(makeMesh('console_reset_btn', pwrBtnGeo, matBtnB));
  rstBtn.position.set(L.baseW * 0.23, L.deckY + 0.008 * S, L.baseD * 0.34);
  animGroup.add(rstBtn);
  pwrBtnGeo.dispose();

  // Front Brand Badge Decal
  const matFrontBadge = makeCanvasDecal('mat_console_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EAD8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLY-64', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('STEREO BIT SYSTEM', w * 0.5, h * 0.76, w - 36);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('console_front_badge_decal', fasciaMesh, matFrontBadge, [0.22 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear I/O Panel, Exhaust Louvers & Spec Plate (Back 3/4 Polish)
  const rearIoGeo = makeRecessedPanel(L.baseW * 0.62, L.upperH * 0.58, 0.028 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearIo = markNamedPart(makeMesh('console_rear_io_bay', rearIoGeo, matDark));
  rearIo.position.set(0, L.portY, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearIo);
  rearIoGeo.dispose();

  const avPortGeo = makeRoundedBox(0.095 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.8);
  const avPort = makeMesh('console_rear_av_port', avPortGeo, matMetal);
  avPort.position.set(-0.12 * S, L.portY, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(avPort);
  avPortGeo.dispose();

  const rDc = 0.022 * S;
  const dcJackGeo = makeLatheProfile([[0, 0], [rDc, 0], [rDc, 0.022 * S], [rDc * 0.78, 0.026 * S], [0, 0.026 * S]], 12);
  const dcJack = makeMesh('console_rear_dc_jack', dcJackGeo, matMetal);
  dcJack.rotation.x = -Math.PI * 0.5;
  dcJack.position.set(0.14 * S, L.portY, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(dcJack);
  dcJackGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_console_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: OP3D-64V', 20, 40, w - 40);
    ctx2d.fillText('DC 9V 1.5A  AV OUT', 20, 74, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('CE  FC  RETRO-TECH', 20, 106, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('console_rear_spec_decal', lowerMesh, matRearSpec, [0.22 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Interior Cartridge Slot & Slotted Retro Game Cartridge
  const bayFloorY = L.footH + L.lowerH + L.upperH * 0.34;
  const slotRailGeo = makeRoundedBox(L.bayW * 0.78, 0.032 * S, 0.072 * S, 0.007 * S, 1, 2.8);
  const slotRail = markNamedPart(makeMesh('console_cart_slot_rail', slotRailGeo, matDark));
  slotRail.position.set(0, bayFloorY + 0.016 * S, L.bayZ);
  animGroup.add(slotRail);
  slotRailGeo.dispose();

  const cartW = L.bayW * 0.70;
  const cartH = 0.062 * S;
  const cartD = L.bayD * 0.56;
  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(cartW, cartH, cartD, 0.012 * S, 2, smooth));
  const cartMesh = markNamedPart(makeMesh('console_game_cartridge', cartGeo, matCart));
  cartMesh.position.set(0, bayFloorY + 0.022 * S + cartH * 0.5, L.bayZ);
  animGroup.add(cartMesh);
  cartGeo.dispose();

  const matCartLabel = makeCanvasDecal('mat_console_cart_label', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#2B2D6E');
    grad.addColorStop(0.55, '#C93B4B');
    grad.addColorStop(1, '#FF9E2C');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAR QUEST', w * 0.5, h * 0.42, w - 40);
    ctx2d.fillStyle = '#FFE066';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('64-BIT CARTRIDGE', w * 0.5, h * 0.74, w - 40);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.08 });
  mountSurfaceDecal('console_cart_label_decal', cartMesh, matCartLabel, [cartW * 0.80, cartD * 0.72], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Hinged Top Cartridge Bay Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.bayW + 0.04 * S, L.lidThick, L.bayD + 0.04 * S, 0.046 * S, L.lidThick * 0.48, 0.009 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('console_bay_lid', lidFrameGeo, matTrim));
  lidFrame.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidWindowGeo = makeRoundedBox(L.bayW - 0.056 * S, 0.012 * S, L.bayD - 0.056 * S, 0.004 * S, 1, 2.6);
  const lidWindow = markNamedPart(makeMesh('console_lid_window', lidWindowGeo, matGlass, false));
  lidWindow.position.set(0, L.lidThick * 0.68, L.bayD * 0.5);
  lidOffset.add(lidWindow);
  lidWindowGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const liftTab = makeMesh('console_lid_lift_tab', liftTabGeo, matMetal);
  liftTab.position.set(0, L.lidThick * 0.52, L.bayD + 0.026 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const rHinge = 0.015 * S;
  const hingeGeo = makeLatheProfile([[0, -0.026 * S], [rHinge, -0.026 * S], [rHinge, 0.026 * S], [0, 0.026 * S]], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`console_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bayW * 0.32), 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // 8. Conditional Docked Retro Gamepad + Braided Cable
  if (hasDockedGamepad) {
    const gpGroup = makeGroup('console_gamepad_group');
    gpGroup.position.set(0, 0, L.gpZ);
    animGroup.add(gpGroup);

    const gpBodyGeo = makeRoundedBox(L.gpW, L.gpH, L.gpD, 0.026 * S, { segments: 3, smoothness: smooth });
    const gpBody = markNamedPart(makeMesh('gamepad_body', gpBodyGeo, matShell));
    gpBody.position.set(0, L.gpH * 0.5, 0);
    gpGroup.add(gpBody);
    gpBodyGeo.dispose();

    const gripGeo = makeRoundedBox(0.11 * S, L.gpH * 0.94, 0.14 * S, 0.032 * S, { segments: 2, smoothness: smooth });
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const grip = makeMesh(`gamepad_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matTrim);
      grip.position.set(sx * (L.gpW * 0.42), L.gpH * 0.47, 0.055 * S);
      grip.rotation.y = -sx * 0.22;
      gpGroup.add(grip);

      const bumper = makeMesh(`gamepad_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matDark);
      bumper.position.set(sx * (L.gpW * 0.30), L.gpH * 0.58, -L.gpD * 0.5 - 0.006 * S);
      gpGroup.add(bumper);
    }
    gripGeo.dispose();
    bumperGeo.dispose();

    // Sculpted Cross D-Pad (Left side of gamepad)
    const dArm = 0.044 * S;
    const dHalf = 0.015 * S;
    const dpadPts = [
      [-dHalf, dArm], [dHalf, dArm], [dHalf, dHalf],
      [dArm, dHalf], [dArm, -dHalf], [dHalf, -dHalf],
      [dHalf, -dArm], [-dHalf, -dArm], [-dHalf, -dHalf],
      [-dArm, -dHalf], [-dArm, dHalf], [-dHalf, dHalf]
    ];
    const dpadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dpadPts, 0.018 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const dpad = markNamedPart(makeMesh('gamepad_dpad', dpadGeo, matDark));
    dpad.position.set(-L.gpW * 0.28, L.gpH + 0.006 * S, 0.008 * S);
    gpGroup.add(dpad);
    dpadGeo.dispose();

    // ABXY Candy Buttons (Right side of gamepad)
    const rBtn = 0.018 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn, 0.012 * S], [rBtn * 0.78, 0.018 * S], [0, 0.019 * S]], 12);
    const btnDefs = [
      ['a', L.gpW * 0.28, 0.032 * S, matBtnA],
      ['b', L.gpW * 0.28 + 0.034 * S, 0.002 * S, matBtnB],
      ['x', L.gpW * 0.28 - 0.034 * S, 0.002 * S, matBtnB],
      ['y', L.gpW * 0.28, -0.028 * S, matBtnA]
    ];
    for (const [bName, bx, bz, bMat] of btnDefs) {
      const btn = makeMesh(`gamepad_btn_${bName}`, btnGeo, bMat);
      btn.position.set(bx, L.gpH - 0.002 * S, bz);
      gpGroup.add(btn);
    }
    btnGeo.dispose();

    // Start / Select Center Pills
    const pillGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.014 * S, 0.005 * S, 1, 2.6);
    for (const [pName, px] of [['select', -0.028 * S], ['start', 0.028 * S]]) {
      const pill = makeMesh(`gamepad_${pName}_btn`, pillGeo, matDark);
      pill.position.set(px, L.gpH + 0.003 * S, 0.018 * S);
      gpGroup.add(pill);
    }
    pillGeo.dispose();

    // Braided Cord Bridging Port 1 to Gamepad Rear Edge
    const rCable = 0.010 * S;
    const cordPts = [
      [-L.portX, L.portY, L.baseD * 0.5 + 0.014 * S],
      [-L.portX * 0.86, L.portY * 0.52, L.baseD * 0.5 + 0.068 * S],
      [-L.portX * 0.36, L.gpH * 0.55, L.gpZ - L.gpD * 0.5 - 0.032 * S],
      [0, L.gpH * 0.52, L.gpZ - L.gpD * 0.5 + 0.012 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, rCable, 16, 8);
    const cordMesh = markNamedPart(makeMesh('gamepad_cable', cordGeo, matDark));
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // 9. Hardware Interface Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.045 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.portX, L.portY, L.baseD * 0.5 + 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_console_body',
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