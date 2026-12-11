// Asset: home_game_console | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized retro-modern home game console with articulated disc bay, laser sled, rear I/O, and optional wired gamepad.

export const meta = {
  id: 'home_game_console',
  name: 'Home Game Console',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_electronics', 'customizable_colorway'],
  sceneTags: ['retro', 'console', 'gaming', 'electronics', 'prop', 'living_room'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top optical disc bay for game discs or glowing data cores',
    top_stack: 'Top center of closed disc lid for stacking controllers or small collectibles',
    slot_1: 'Front-left controller and memory card port 1',
    slot_2: 'Front-right controller and memory card port 2'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gray',
      options: ['classic_gray', 'midnight_indigo', 'atomic_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    hasDockedController: {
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
      label: 'Classic Gray Console',
      values: {
        colorway: 'classic_gray',
        accentColor: '',
        consoleWidth: 0.52,
        hasDockedController: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Cream Deck',
      values: {
        colorway: 'atomic_cream',
        accentColor: '',
        consoleWidth: 0.42,
        hasDockedController: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Wide Indigo Collector',
      values: {
        colorway: 'midnight_indigo',
        accentColor: '',
        consoleWidth: 0.64,
        hasDockedController: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Late-Night Session',
      values: {
        colorway: 'midnight_indigo',
        accentColor: '#00E5FF',
        consoleWidth: 0.54,
        hasDockedController: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Bay Solo Deck',
      values: {
        colorway: 'atomic_cream',
        accentColor: '#FF3B6B',
        consoleWidth: 0.58,
        hasDockedController: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'retro_crt_television',
    'wireless_gamepad_controller',
    'game_cartridge_stack',
    'arcade_joystick_fightstick'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gray', 'midnight_indigo', 'atomic_cream'], 'classic_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.42, 0.64, 0.52);
  const hasDockedController = options.hasDockedController !== undefined ? Boolean(options.hasDockedController) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasDockedController, openAmount, nightMode, scale: scaleVal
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
    classic_gray: {
      shell: '#C8CDD4',
      lower: '#8D95A2',
      trim: '#3D4450',
      rubber: '#262B33',
      metal: '#B8C4D0',
      btnPrimary: '#2F6FD6',
      btnSecondary: '#C93B4B',
      led: '#00E5FF',
      discLabel: '#2F6FD6'
    },
    midnight_indigo: {
      shell: '#3F4378',
      lower: '#2B2E54',
      trim: '#23263A',
      rubber: '#1B1E28',
      metal: '#C2CCD8',
      btnPrimary: '#FF9E2C',
      btnSecondary: '#56A846',
      led: '#FF9E2C',
      discLabel: '#FF3B6B'
    },
    atomic_cream: {
      shell: '#EDE5D4',
      lower: '#B8AD9B',
      trim: '#4D4842',
      rubber: '#2D2A27',
      metal: '#D4A24C',
      btnPrimary: '#C93B4B',
      btnSecondary: '#2F6FD6',
      led: '#3FB950',
      discLabel: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gray;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = consoleWidth * S;
  const bodyD = 0.42 * S;
  const footH = 0.018 * S;
  const lowerH = 0.056 * S;
  const upperH = 0.088 * S;
  const deckTopY = footH + lowerH + upperH;
  const deckBorder = 0.056 * S;
  const bayDepth = 0.052 * S;
  const bayFloorY = deckTopY - bayDepth;
  const lidW = bodyW - deckBorder * 1.45;
  const lidD = bodyD - deckBorder * 1.55;
  const lidThick = 0.022 * S;
  const lidHingeY = deckTopY + 0.002 * S;
  const lidHingeZ = -lidD * 0.5;
  const rDisc = Math.min(lidW, lidD) * 0.36;
  const rWindow = rDisc * 0.72;
  const rFoot = 0.026 * S;
  const portX = bodyW * 0.23;
  const portY = footH + lowerH * 0.52;
  const ctrlX = bodyW * 0.14;
  const ctrlZ = bodyD * 0.5 + 0.175 * S;
  const ctrlW = 0.22 * S;
  const ctrlH = 0.044 * S;
  const ctrlD = 0.118 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, upperH, deckTopY, deckBorder, bayDepth, bayFloorY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ, rDisc, rWindow, rFoot,
    portX, portY, ctrlX, ctrlZ, ctrlW, ctrlH, ctrlD,
    hasDockedController
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

  const matShell = makeMat('mat_console_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matLower = makeMat('mat_console_lower', 'secondary_trim', {
    color: pal.lower, roughness: 0.56, metalness: 0.05, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_console_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_console_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBtnPrimary = makeMat('mat_button_primary', 'primary_surface', {
    color: pal.btnPrimary, roughness: 0.34, metalness: 0.06
  });
  const matBtnSecondary = makeMat('mat_button_secondary', 'secondary_trim', {
    color: pal.btnSecondary, roughness: 0.36, metalness: 0.06
  });
  const matDiscFoil = makeMat('mat_disc_foil', 'metal_hardware', {
    color: '#D8E6F2', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRcaYellow = makeMat('mat_rca_yellow', 'secondary_trim', { color: '#F2C94C', roughness: 0.42, metalness: 0.05 });
  const matRcaWhite = makeMat('mat_rca_white', 'primary_surface', { color: '#F2F4F8', roughness: 0.42, metalness: 0.05 });
  const matRcaRed = makeMat('mat_rca_red', 'secondary_trim', { color: '#D9434E', roughness: 0.42, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gray;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_console_shell) matByName.mat_console_shell.color.set(p.shell);
    if (matByName.mat_console_lower) matByName.mat_console_lower.color.set(p.lower);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_rubber) matByName.mat_console_rubber.color.set(p.rubber);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_button_primary) matByName.mat_button_primary.color.set(p.btnPrimary);
    if (matByName.mat_button_secondary) matByName.mat_button_secondary.color.set(p.btnSecondary);
    if (matByName.mat_led_core) {
      matByName.mat_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_led_core, lHex, 0.32);
      setNightEmissive(matByName.mat_led_core, lHex, 1.55);
    }
  });

  // 1. Rubber Feet & Stepped Lower Chassis
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.86, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.94, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerGeo = makeRoundedBox(L.bodyW * 0.96, L.lowerH + 0.010 * S, L.bodyD * 0.95, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.04
  });
  const lowerMesh = markNamedPart(makeMesh('console_lower_chassis', lowerGeo, matLower));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // 2. Upper Deck with True Hollow Top Disc Bay
  const deckGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, L.deckBorder, L.bayDepth, 0.014 * S, {
    upAxis: '+y'
  });
  const deckMesh = markNamedPart(makeMesh('console_upper_deck', deckGeo, matShell));
  deckMesh.position.set(0, L.footH + L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Waistline Accent Seam Trim
  const seamGeo = makeRoundedBox(L.bodyW + 0.008 * S, 0.010 * S, L.bodyD + 0.008 * S, 0.004 * S, {
    segments: 1, smoothness: 2.3
  });
  const seamMesh = makeMesh('console_waist_trim', seamGeo, matTrim);
  seamMesh.position.set(0, L.footH + L.lowerH, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // 3. Interior Disc Well, Spindle, Optical Laser Sled & Game Disc
  const wellGeo = makeLatheProfile([
    [0, 0],
    [L.rDisc * 1.12, 0],
    [L.rDisc * 1.16, 0.008 * S],
    [L.rDisc * 1.16, 0.022 * S],
    [L.rDisc * 1.05, 0.022 * S],
    [L.rDisc * 1.04, 0.007 * S],
    [0, 0.007 * S]
  ], 24);
  const wellMesh = markNamedPart(makeMesh('disc_well_liner', wellGeo, matTrim));
  wellMesh.position.set(0, L.bayFloorY - 0.004 * S, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.014 * S],
    [0.016 * S, 0.018 * S],
    [0.015 * S, 0.030 * S],
    [0.010 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 16);
  const spindleMesh = markNamedPart(makeMesh('disc_spindle_hub', spindleGeo, matMetal));
  spindleMesh.position.set(0, L.bayFloorY + 0.002 * S, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const railGeo = makeRoundedBox(0.006 * S, 0.006 * S, L.rDisc * 0.82, 0.002 * S, 1, 2.2);
  for (const [ri, rx] of [[1, -0.020 * S], [2, 0.020 * S]]) {
    const rail = makeMesh(`laser_guide_rail_${ri}`, railGeo, matMetal);
    rail.position.set(rx, L.bayFloorY + 0.009 * S, L.rDisc * 0.46);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const sledGeo = makeRoundedBox(0.048 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.4);
  const sledMesh = makeMesh('laser_pickup_sled', sledGeo, matLower);
  sledMesh.position.set(0, L.bayFloorY + 0.012 * S, L.rDisc * 0.54);
  animGroup.add(sledMesh);
  sledGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.006 * S],
    [0.006 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 12);
  const lensMesh = makeMesh('laser_optical_lens', lensGeo, matLed, false);
  lensMesh.position.set(0, L.bayFloorY + 0.018 * S, L.rDisc * 0.54);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const discGeo = makeLatheProfile([
    [0, 0],
    [L.rDisc, 0],
    [L.rDisc, 0.005 * S],
    [0.018 * S, 0.005 * S],
    [0, 0.003 * S]
  ], 28);
  const discMesh = markNamedPart(makeMesh('optical_game_disc', discGeo, matDiscFoil));
  discMesh.position.set(0, L.bayFloorY + 0.024 * S, 0);
  animGroup.add(discMesh);
  discGeo.dispose();

  const matDiscDecal = makeCanvasDecal('mat_game_disc_art', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = pal.discLabel;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(w * 0.14, h * 0.58, w * 0.72, h * 0.18);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLYQUEST 64', cx, h * 0.67, w * 0.66);
    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.28 });

  mountSurfaceDecal('game_disc_label', discMesh, matDiscDecal, [L.rDisc * 1.82, L.rDisc * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 4. Side Cooling Louver Vents (+X and -X)
  const ventD = 0.026 * S;
  const ventH = L.upperH * 0.56;
  const ventZ = L.bodyD * 0.58;
  const slatGeo = makeRoundedBox(0.012 * S, 0.006 * S, ventZ - 0.022 * S, 0.002 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(ventD, ventH, ventZ, 0.009 * S, 0.014 * S, 0.004 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const ventMesh = makeMesh(`side_vent_bay_${tag}`, ventGeo, matTrim);
    ventMesh.position.set(sx * (L.bodyW * 0.5 - ventD * 0.35), L.footH + L.lowerH + L.upperH * 0.52, 0);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    for (let vi = 0; vi < 3; vi++) {
      const slat = makeMesh(`side_vent_slat_${tag}_${vi + 1}`, slatGeo, matLower);
      const yOff = (vi - 1) * (ventH * 0.23);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.001 * S), L.footH + L.lowerH + L.upperH * 0.52 + yOff, 0);
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // 5. Front Face: Controller Ports, Memory Card Slots, Power LED & Brand Decal
  const frontBayGeo = makeRecessedPanel(L.bodyW * 0.78, L.lowerH * 0.76, 0.026 * S, 0.010 * S, 0.014 * S, 0.004 * S, {
    upAxis: '+z'
  });
  const frontBay = markNamedPart(makeMesh('front_port_bay', frontBayGeo, matTrim));
  frontBay.position.set(0, L.portY, L.bodyD * 0.475);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const portBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const memSlotGeo = makeRoundedBox(0.054 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const [pIdx, px] of [[1, -L.portX], [2, L.portX]]) {
    const portBezel = markNamedPart(makeMesh(`controller_port_${pIdx}`, portBezelGeo, matMetal));
    portBezel.position.set(px, L.portY - 0.004 * S, L.bodyD * 0.488);
    animGroup.add(portBezel);

    const memSlot = makeMesh(`memory_slot_${pIdx}`, memSlotGeo, matRubber);
    memSlot.position.set(px, L.footH + L.lowerH + 0.024 * S, L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(memSlot);
  }
  portBezelGeo.dispose();
  memSlotGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.078 * S, 0.011 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('power_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.footH + L.lowerH + 0.026 * S, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Asymmetric Top-Front Control Buttons (Power, Reset, Eject)
  const btnPowerGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.012 * S],
    [0.020 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 18);
  const btnPower = markNamedPart(makeMesh('btn_power', btnPowerGeo, matBtnPrimary));
  btnPower.position.set(-L.bodyW * 0.36, L.deckTopY - 0.004 * S, L.bodyD * 0.39);
  animGroup.add(btnPower);
  btnPowerGeo.dispose();

  const btnResetGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.010 * S],
    [0.010 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 14);
  const btnReset = makeMesh('btn_reset', btnResetGeo, matLower);
  btnReset.position.set(-L.bodyW * 0.24, L.deckTopY - 0.004 * S, L.bodyD * 0.40);
  animGroup.add(btnReset);
  btnResetGeo.dispose();

  const btnEjectGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.015 * S, 0.032 * S, 0.006 * S, 1, 2.4));
  const btnEject = markNamedPart(makeMesh('btn_eject', btnEjectGeo, matBtnSecondary));
  btnEject.position.set(L.bodyW * 0.34, L.deckTopY + 0.003 * S, L.bodyD * 0.39);
  animGroup.add(btnEject);
  btnEjectGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_console_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLYBOX 64', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.20 });

  mountSurfaceDecal('console_front_badge', deckMesh, matBrandDecal, [0.135 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rear Face (-Z): I/O Bay, Color-Coded RCA Jacks, Power Inlet, Exhaust Fan & Spec Sticker
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.72, L.lowerH * 0.76, 0.024 * S, 0.009 * S, 0.012 * S, 0.004 * S, {
    upAxis: '-z'
  });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matTrim));
  rearBay.position.set(-L.bodyW * 0.08, L.portY, -L.bodyD * 0.474);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const avPortGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.3);
  const avPort = makeMesh('rear_av_port', avPortGeo, matMetal);
  avPort.position.set(-L.bodyW * 0.28, L.portY, -L.bodyD * 0.486);
  animGroup.add(avPort);
  avPortGeo.dispose();

  const acPortGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.3);
  const acPort = makeMesh('rear_ac_inlet', acPortGeo, matRubber);
  acPort.position.set(L.bodyW * 0.16, L.portY, -L.bodyD * 0.486);
  animGroup.add(acPort);
  acPortGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.014 * S],
    [0.007 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const rcaDefs = [
    ['yellow', -0.09 * S, matRcaYellow],
    ['white', -0.055 * S, matRcaWhite],
    ['red', -0.02 * S, matRcaRed]
  ];
  for (const [rTag, rx, rMat] of rcaDefs) {
    const jack = makeMesh(`rear_rca_${rTag}`, rcaGeo, rMat);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(rx, L.portY, -L.bodyD * 0.482);
    animGroup.add(jack);
  }
  rcaGeo.dispose();

  const fanRingGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.030 * S, 0.012 * S],
    [0.022 * S, 0.012 * S],
    [0.022 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 18);
  const fanRing = makeMesh('rear_exhaust_fan', fanRingGeo, matTrim);
  fanRing.rotation.x = -Math.PI * 0.5;
  fanRing.position.set(L.bodyW * 0.34, L.footH + L.lowerH + L.upperH * 0.46, -L.bodyD * 0.495);
  animGroup.add(fanRing);
  fanRingGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#ECEFF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E3440';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2E3440';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: PB-6400', 18, 34, w - 36);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('AC 100-240V ~ 50/60Hz', 18, 60, w - 36);
    for (let bi = 0; bi < 18; bi++) {
      ctx2d.fillRect(18 + bi * 11, 76, (bi % 3 === 0 ? 6 : 3), 26);
    }
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('rear_spec_sticker', deckMesh, matSpecDecal, [0.13 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [-0.08 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Articulated Hinged Top Disc Lid (Zeroed Rest Pose + See-Through Window)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * L.lidW * 0.30, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const halfLidW = L.lidW * 0.5;
  const halfLidD = L.lidD * 0.5;
  const lidOuterPts = [
    [-halfLidW, -halfLidD],
    [halfLidW, -halfLidD],
    [halfLidW, halfLidD],
    [-halfLidW, halfLidD]
  ];
  const winSegs = 20;
  const lidHolePts = [];
  for (let i = 0; i < winSegs; i++) {
    const a = (i / winSegs) * Math.PI * 2;
    lidHolePts.push([Math.cos(a) * L.rWindow, Math.sin(a) * L.rWindow]);
  }
  const lidFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidOuterPts, L.lidThick, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.016 * S,
    bevelSegments: 2,
    holes: [lidHolePts]
  }));
  lidFrameGeo.computeBoundingBox();
  const lidFrameMinY = lidFrameGeo.boundingBox ? lidFrameGeo.boundingBox.min.y : -L.lidThick * 0.5;
  const lidFrame = markNamedPart(makeMesh('console_lid_frame', lidFrameGeo, matShell));
  lidFrame.position.set(0, -lidFrameMinY, L.lidD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const winBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rWindow + 0.014 * S, 0],
    [L.rWindow + 0.014 * S, 0.008 * S],
    [L.rWindow - 0.002 * S, 0.008 * S],
    [L.rWindow - 0.002 * S, 0.002 * S],
    [0, 0.002 * S]
  ], 24);
  const winBezel = makeMesh('lid_window_bezel', winBezelGeo, matTrim);
  winBezel.position.set(0, L.lidThick - 0.002 * S, L.lidD * 0.5);
  lidOffset.add(winBezel);
  winBezelGeo.dispose();

  const winGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rWindow + 0.002 * S, 0],
    [L.rWindow + 0.002 * S, 0.006 * S],
    [L.rWindow * 0.65, 0.011 * S],
    [0, 0.013 * S]
  ], 24);
  const winGlass = markNamedPart(makeMesh('lid_acrylic_window', winGlassGeo, matGlass, false));
  winGlass.position.set(0, L.lidThick - 0.003 * S, L.lidD * 0.5);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const latchMesh = makeMesh('lid_front_latch', latchGeo, matLower);
  latchMesh.position.set(0, L.lidThick * 0.5, L.lidD + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 8. Optional Docked Gamepad Controller + Coiled Cable (Structure Knob)
  let ctrlGroup = null;
  if (L.hasDockedController) {
    ctrlGroup = makeGroup('gamepad_controller_group');
    ctrlGroup.position.set(L.ctrlX, 0, L.ctrlZ);
    animGroup.add(ctrlGroup);

    const padBodyGeo = makeRoundedBox(L.ctrlW * 0.72, L.ctrlH * 0.86, L.ctrlD * 0.76, 0.014 * S, {
      segments: 2, smoothness: 2.55
    });
    const padBody = markNamedPart(makeMesh('gamepad_body', padBodyGeo, matShell));
    padBody.position.set(0, L.ctrlH * 0.45, 0);
    ctrlGroup.add(padBody);
    padBodyGeo.dispose();

    const gripGeo = makeRoundedBox(0.056 * S, L.ctrlH * 0.92, L.ctrlD * 1.04, 0.020 * S, {
      segments: 2, smoothness: 2.6
    });
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const grip = makeMesh(`gamepad_grip_${sideTag}`, gripGeo, matLower);
      grip.position.set(sx * L.ctrlW * 0.36, L.ctrlH * 0.46, 0.012 * S);
      grip.rotation.y = -sx * 0.24;
      ctrlGroup.add(grip);

      const bumper = makeMesh(`gamepad_bumper_${sideTag}`, bumperGeo, matTrim);
      bumper.position.set(sx * L.ctrlW * 0.28, L.ctrlH * 0.62, -L.ctrlD * 0.40);
      ctrlGroup.add(bumper);
    }
    gripGeo.dispose();
    bumperGeo.dispose();

    // Cross D-Pad (stepped heights to guarantee zero coplanar Z-fighting)
    const dpadXGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.3);
    const dpadZGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.036 * S, 0.003 * S, 1, 2.3);
    const dpadX = makeMesh('gamepad_dpad_h', dpadXGeo, matRubber);
    dpadX.position.set(-L.ctrlW * 0.26, L.ctrlH * 0.90, -0.004 * S);
    ctrlGroup.add(dpadX);
    const dpadZ = makeMesh('gamepad_dpad_v', dpadZGeo, matRubber);
    dpadZ.position.set(-L.ctrlW * 0.26, L.ctrlH * 0.91, -0.004 * S);
    ctrlGroup.add(dpadZ);
    dpadXGeo.dispose();
    dpadZGeo.dispose();

    // Twin Analog Thumbsticks
    const stickGeo = makeLatheProfile([
      [0, 0],
      [0.007 * S, 0],
      [0.006 * S, 0.012 * S],
      [0.015 * S, 0.016 * S],
      [0.014 * S, 0.020 * S],
      [0, 0.018 * S]
    ], 14);
    for (const [si, sx] of [[1, -0.034 * S], [2, 0.034 * S]]) {
      const stick = makeMesh(`gamepad_stick_${si}`, stickGeo, matRubber);
      stick.position.set(sx, L.ctrlH * 0.84, 0.022 * S);
      ctrlGroup.add(stick);
    }
    stickGeo.dispose();

    // ABXY Face Buttons
    const faceBtnGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0],
      [0.0085 * S, 0.007 * S],
      [0.006 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 12);
    const abxy = [
      ['a', 0, 0.015 * S, matBtnPrimary],
      ['b', 0.015 * S, 0, matBtnSecondary],
      ['x', -0.015 * S, 0, matBtnPrimary],
      ['y', 0, -0.015 * S, matBtnSecondary]
    ];
    for (const [bTag, bx, bz, bMat] of abxy) {
      const fb = makeMesh(`gamepad_btn_${bTag}`, faceBtnGeo, bMat);
      fb.position.set(L.ctrlW * 0.26 + bx, L.ctrlH * 0.87, -0.004 * S + bz);
      ctrlGroup.add(fb);
    }
    faceBtnGeo.dispose();

    const homeLedGeo = makeLatheProfile([
      [0, 0],
      [0.007 * S, 0],
      [0.007 * S, 0.005 * S],
      [0, 0.006 * S]
    ], 10);
    const homeLed = makeMesh('gamepad_home_led', homeLedGeo, matLed, false);
    homeLed.position.set(0, L.ctrlH * 0.88, -0.012 * S);
    ctrlGroup.add(homeLed);
    homeLedGeo.dispose();

    // Sweeping Controller Cord from Port 1 to Gamepad Front Edge
    const rCable = 0.0055 * S;
    const cablePts = [
      [-L.portX, L.portY - 0.004 * S, L.bodyD * 0.485],
      [-L.portX, L.portY - 0.014 * S, L.bodyD * 0.5 + 0.042 * S],
      [-L.portX * 0.55, rCable + 0.004 * S, L.bodyD * 0.5 + 0.078 * S],
      [L.ctrlX * 0.55, rCable + 0.004 * S, L.ctrlZ - L.ctrlD * 0.68],
      [L.ctrlX, L.ctrlH * 0.48, L.ctrlZ - L.ctrlD * 0.36]
    ];
    const cableGeo = makeTaperedTube(cablePts, rCable, 18, 8);
    const cableMesh = markNamedPart(makeMesh('gamepad_cord', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 9. Standard Sockets & Tight Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.030 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.portX, L.portY - 0.004 * S, L.bodyD * 0.5 + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.portX, L.portY - 0.004 * S, L.bodyD * 0.5 + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerMesh, deckMesh], {
    name: 'col_console_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidFrame, {
    name: 'col_console_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (ctrlGroup) {
    addAutoCollider(ctrlGroup, {
      name: 'col_gamepad',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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