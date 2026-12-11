// Asset: alien_control_console | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'alien_control_console',
  name: 'Alien Control Console',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'openable_hood', 'customizable_colorway'],
  sceneTags: ['alien', 'scifi', 'console', 'terminal', 'trigger', 'xenotech', 'hologram'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper emitter cradle inside the hood for alien data crystals or hologram VFX',
    top_stack: 'Top center of the articulated emitter hood for stacking small props or beacons',
    slot_1: 'Front control deck surface slot for keycards, alien datapads, or handheld scanners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenon_chitin',
      options: ['xenon_chitin', 'obsidian_void', 'amber_relic']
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
      min: 0.76,
      max: 1.18,
      step: 0.06
    },
    hasHoloArray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xenon Command Console',
      values: { colorway: 'xenon_chitin', accentColor: '', consoleWidth: 0.94, hasHoloArray: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Relay',
      values: { colorway: 'obsidian_void', accentColor: '', consoleWidth: 0.76, hasHoloArray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sovereign Bridge Deck',
      values: { colorway: 'amber_relic', accentColor: '', consoleWidth: 1.18, hasHoloArray: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Telemetry',
      values: { colorway: 'obsidian_void', accentColor: '#00E5FF', consoleWidth: 1.00, hasHoloArray: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Monolith Terminal',
      values: { colorway: 'amber_relic', accentColor: '#FF3B6B', consoleWidth: 1.06, hasHoloArray: false, openAmount: 0.15, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alien_data_crystal',
    'xenotech_power_pylon',
    'hologram_floor_projector',
    'alien_security_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenon_chitin', 'obsidian_void', 'amber_relic'], 'xenon_chitin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.76, 1.18, 0.94);
  const hasHoloArray = options.hasHoloArray !== undefined ? Boolean(options.hasHoloArray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasHoloArray, openAmount, nightMode, scale: scaleVal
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
    xenon_chitin:  { shell: '#4E5B73', frame: '#2B313D', metal: '#A8B8CC', conduit: '#384654', core: '#00E5FF', glass: '#8FD3F4' },
    obsidian_void: { shell: '#36324A', frame: '#221F2E', metal: '#9B94B8', conduit: '#2D2940', core: '#FF3B6B', glass: '#B794F4' },
    amber_relic:   { shell: '#5C5244', frame: '#322C25', metal: '#D4A24C', conduit: '#453A2E', core: '#FF9E2C', glass: '#F6D38B' }
  };
  const pal = PALETTES[colorway] || PALETTES.xenon_chitin;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const deckW = consoleWidth * S;
  const plinthW = deckW * 1.04;
  const plinthH = 0.095 * S;
  const plinthD = 0.64 * S;
  const pedW = deckW * 0.62;
  const pedH = 0.62 * S;
  const pedD = 0.42 * S;
  const pedZ = -0.04 * S;
  const pedTopY = plinthH + pedH - 0.016 * S;
  const deckH = 0.18 * S;
  const deckD = 0.56 * S;
  const deckZ = 0.04 * S;
  const deckY = pedTopY + deckH * 0.42;
  const deckTopY = deckY + deckH * 0.5;
  const screenW = deckW * 0.70;
  const screenH = 0.34 * S;
  const screenD = 0.13 * S;
  const screenY = deckTopY + screenH * 0.44;
  const screenZ = -0.10 * S;
  const cowlTopY = screenY + screenH * 0.46;
  const hoodW = screenW * 0.72;
  const hoodH = 0.085 * S;
  const hoodD = 0.24 * S;
  const hoodArchH = 0.095 * S;
  const lidHingeY = cowlTopY + 0.012 * S;
  const lidHingeZ = screenZ - hoodD * 0.52;
  const leverX = deckW * 0.36;
  const leverY = deckTopY - 0.004 * S;
  const leverZ = deckZ + 0.08 * S;

  const L = strictLayout({
    S, smooth, deckW, plinthW, plinthH, plinthD,
    pedW, pedH, pedD, pedZ, pedTopY,
    deckH, deckD, deckZ, deckY, deckTopY,
    screenW, screenH, screenD, screenY, screenZ, cowlTopY,
    hoodW, hoodH, hoodD, hoodArchH, lidHingeY, lidHingeZ,
    leverX, leverY, leverZ
  });

  const matShell = makeMat('mat_console_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_console_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matConduit = makeMat('mat_console_conduit', 'secondary_trim', {
    color: pal.conduit, roughness: 0.68, metalness: 0.06,
    microTexture: true, microKind: 'carbon_weave'
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_console_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_console_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A121E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.28)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 42) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    const cx = w * 0.34;
    const cy = h * 0.54;
    for (const rRing of [62, 42, 22]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rRing, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
    for (let b = 0; b < 5; b++) {
      const barW = 44 + ((b * 37) % 110);
      ctx2d.fillStyle = b % 2 === 0 ? coreHex : '#5EEAD4';
      ctx2d.fillRect(w * 0.58, 72 + b * 28, barW, 14);
    }
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('XENO-OS // NAV-LINK', 26, 44, w - 52);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_console_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = coreHex;
    for (let i = 0; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.arc(46 + i * 54, h * 0.5, 11, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#DDE7F2';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SECTOR-09', 26, 30, w - 52);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.16, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenon_chitin;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_console_shell) matByName.mat_console_shell.color.set(p.shell);
    if (matByName.mat_console_frame) matByName.mat_console_frame.color.set(p.frame);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_conduit) matByName.mat_console_conduit.color.set(p.conduit);
    if (matByName.mat_console_glass) matByName.mat_console_glass.color.set(p.glass);
    if (matByName.mat_console_core) {
      matByName.mat_console_core.color.set(cHex);
      setDayEmissive(matByName.mat_console_core, cHex, 0.28);
      setNightEmissive(matByName.mat_console_core, cHex, 1.45);
    }
    if (matByName.mat_console_screen_decal) {
      setDayEmissive(matByName.mat_console_screen_decal, cHex, 0.16);
      setNightEmissive(matByName.mat_console_screen_decal, cHex, 0.85);
    }
  });

  // 1. Armored Plinth & Stabilizer Feet
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.90
  });
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.068 * S, 0.13 * S, 0.016 * S, {
    segments: 2, smoothness: 2.5, taper: 0.88
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.46), 0.034 * S, sz * (L.plinthD * 0.45));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Pedestal Column, Twin Buttresses & Rear Service Bay
  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.032 * S, {
    segments: 2, smoothness: L.smooth, taper: 1.08
  });
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matShell));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5 - 0.016 * S, L.pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  mountSurfaceDecal('console_front_plaque', pedMesh, matPlaqueDecal, [L.pedW * 0.54, 0.15 * S], {
    face: '+z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.16 * S, 0], [0.11 * S, L.pedH * 0.94], [-0.10 * S, L.pedH * 0.94]],
    0.065 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  for (const sx of [-1, 1]) {
    const buttress = markNamedPart(makeMesh(`console_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matFrame));
    buttress.position.set(sx * (L.pedW * 0.5 + 0.018 * S), L.plinthH - 0.012 * S, L.pedZ + 0.01 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.pedW * 0.68, L.pedH * 0.54, 0.075 * S, 0.032 * S, 0.042 * S, 0.010 * S, {
    face: '-z'
  });
  const rearBay = markNamedPart(makeMesh('rear_service_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.plinthH + L.pedH * 0.50, L.pedZ - L.pedD * 0.5 - 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const cellGeo = makeRoundedBox(0.056 * S, 0.16 * S, 0.042 * S, 0.010 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const cell = makeMesh(`rear_power_cell_${sx > 0 ? 'l' : 'r'}`, cellGeo, matCore, false);
    cell.position.set(sx * (L.pedW * 0.16), L.plinthH + L.pedH * 0.50, L.pedZ - L.pedD * 0.5 - 0.022 * S);
    animGroup.add(cell);

    const conduitPts = [
      [sx * (L.pedW * 0.24), L.plinthH + L.pedH * 0.72, L.pedZ - L.pedD * 0.46],
      [sx * (L.pedW * 0.36), L.plinthH + L.pedH * 0.46, L.pedZ - L.pedD * 0.58],
      [sx * (L.pedW * 0.30), L.plinthH + 0.04 * S, L.pedZ - L.pedD * 0.52],
      [sx * (L.pedW * 0.26), L.plinthH - 0.01 * S, L.pedZ - L.pedD * 0.36]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, 12, 8);
    const conduitMesh = makeMesh(`rear_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matConduit);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }
  cellGeo.dispose();

  // 3. Cantilevered Control Deck, Keypad Bay, Palm Scanner & Cheek Bumpers
  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.036 * S, {
    segments: 2, smoothness: L.smooth, taper: 1.04
  });
  const deckMesh = markNamedPart(makeMesh('console_deck', deckGeo, matShell));
  deckMesh.position.set(0, L.deckY, L.deckZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.018 * S, 0.036 * S, L.deckD + 0.016 * S, 0.012 * S, 2, 2.5));
  const deckTrim = makeMesh('console_deck_trim', deckTrimGeo, matMetal);
  deckTrim.position.set(0, L.deckY - L.deckH * 0.12, L.deckZ);
  animGroup.add(deckTrim);
  deckTrimGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.deckH * 0.76, L.deckD * 0.72, 0.018 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`deck_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.deckW * 0.5 + 0.014 * S), L.deckY, L.deckZ + 0.02 * S);
    animGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      riv.position.set(sx * (L.deckW * 0.5 + 0.044 * S), L.deckY + 0.01 * S, L.deckZ + sz * (L.deckD * 0.24));
      animGroup.add(riv);
    }
  }
  cheekGeo.dispose();
  rivetGeo.dispose();

  const keypadGroup = makeGroup('deck_keypad_group');
  keypadGroup.position.set(-0.02 * S, L.deckTopY + 0.008 * S, L.deckZ + 0.12 * S);
  keypadGroup.rotation.x = 0.14;
  animGroup.add(keypadGroup);

  const keypadBayGeo = makeRecessedPanel(L.deckW * 0.48, 0.046 * S, 0.20 * S, 0.020 * S, 0.024 * S, 0.007 * S, {
    upAxis: '+y'
  });
  const keypadBay = markNamedPart(makeMesh('deck_keypad_bay', keypadBayGeo, matFrame));
  keypadGroup.add(keypadBay);
  keypadBayGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.046 * S, 0.006 * S, 1, 2.6));
  const keySpanX = L.deckW * 0.34;
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const kMesh = makeMesh(`console_key_${row}_${col}`, keyGeo, (row === 0 && col === 1) ? matCore : matMetal);
      kMesh.position.set((col - 1) * (keySpanX * 0.42), 0.006 * S, (row - 0.5) * 0.064 * S);
      keypadGroup.add(kMesh);
    }
  }
  keyGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const pip = makeMesh(`deck_status_pip_${i + 1}`, pipGeo, matCore, false);
    pip.position.set((-0.09 + i * 0.09) * S, 0.022 * S, -0.075 * S);
    keypadGroup.add(pip);
  }
  pipGeo.dispose();

  // Left Asymmetric Biometric Palm Scanner
  const palmBaseGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.082 * S, 0.024 * S], [0.066 * S, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const palmBase = markNamedPart(makeMesh('palm_scanner_base', palmBaseGeo, matFrame));
  palmBase.position.set(-L.deckW * 0.36, L.deckTopY - 0.008 * S, L.deckZ + 0.11 * S);
  animGroup.add(palmBase);
  palmBaseGeo.dispose();

  const palmRingGeo = new THREE.TorusGeometry(0.056 * S, 0.008 * S, 8, 16);
  const palmRing = makeMesh('palm_scanner_ring', palmRingGeo, matCore, false);
  palmRing.rotation.x = Math.PI / 2;
  palmRing.position.set(-L.deckW * 0.36, L.deckTopY + 0.024 * S, L.deckZ + 0.11 * S);
  animGroup.add(palmRing);
  palmRingGeo.dispose();

  // 4. Right Articulated Activation Lever (hinge_mechanism)
  const slotGeo = makeRecessedPanel(0.11 * S, 0.052 * S, 0.22 * S, 0.022 * S, 0.030 * S, 0.008 * S, {
    upAxis: '+y'
  });
  const leverSlot = markNamedPart(makeMesh('lever_slot_housing', slotGeo, matFrame));
  leverSlot.position.set(L.leverX, L.leverY + 0.008 * S, L.leverZ);
  animGroup.add(leverSlot);
  slotGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [(-0.42 + openAmount * 0.90), 0, 0]
  });

  const stemGeo = makeTaperedTube([[0, -0.01 * S, 0], [0, 0.11 * S, 0], [0, 0.21 * S, 0.015 * S]], [0.016 * S, 0.014 * S, 0.012 * S], 10, 8);
  const leverStem = makeMesh('lever_stem', stemGeo, matMetal);
  leverOffset.add(leverStem);
  stemGeo.dispose();

  const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.042 * S, 0.012 * S, 2, 2.4));
  const leverGrip = makeMesh('lever_grip_bar', gripBarGeo, matFrame);
  leverGrip.position.set(0, 0.215 * S, 0.016 * S);
  leverOffset.add(leverGrip);
  gripBarGeo.dispose();

  const rOrb = 0.022 * S;
  const leverOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rOrb, 0)));
  const leverOrb = makeMesh('lever_grip_orb', leverOrbGeo, matCore, false);
  leverOrb.position.set(0, 0.228 * S, 0.032 * S);
  leverOffset.add(leverOrb);
  leverOrbGeo.dispose();

  // 5. Recessed Upper Display Cowl, 512px Telemetry Screen & Rear Cooling Fins
  const displayGroup = makeGroup('display_cowl_group');
  displayGroup.position.set(0, L.screenY, L.screenZ);
  displayGroup.rotation.x = -0.18;
  animGroup.add(displayGroup);

  const cowlGeo = makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.038 * S, 0.046 * S, 0.014 * S, {
    face: '+z'
  });
  const cowlMesh = markNamedPart(makeMesh('display_cowl', cowlGeo, matShell));
  displayGroup.add(cowlMesh);
  cowlGeo.dispose();

  mountSurfaceDecal('console_screen_decal', cowlMesh, matScreenDecal, [L.screenW - 0.088 * S, L.screenH - 0.088 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.046 * S,
    surfaceOffset: 0.004 * S,
    parent: displayGroup
  });

  const glassGeo = makeRoundedBox(L.screenW - 0.072 * S, L.screenH - 0.072 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('display_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.screenD * 0.5 - 0.020 * S);
  displayGroup.add(glassMesh);
  glassGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.72, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.6));
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`display_rear_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, (-0.095 + f * 0.062) * S, -L.screenD * 0.5 - 0.016 * S);
    displayGroup.add(fin);
  }
  finGeo.dispose();

  // 6. Upper Emitter Cradle, Energy Core (core_pivot) & Articulated Armored Hood (lid_pivot)
  const dishGeo = makeLatheProfile([
    [0, 0], [0.13 * S, 0], [0.145 * S, 0.022 * S], [0.115 * S, 0.044 * S], [0.065 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const emitterDish = markNamedPart(makeMesh('emitter_cradle_dish', dishGeo, matMetal));
  emitterDish.position.set(0, L.cowlTopY - 0.012 * S, L.screenZ);
  animGroup.add(emitterDish);
  dishGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cowlTopY + 0.072 * S, L.screenZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014, bobHz: 0.85 }
  }));

  const rCrystal = 0.042 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
  const crystalMesh = markNamedPart(makeMesh('alien_energy_crystal', crystalGeo, matCore, false));
  crystalMesh.scale.set(0.85, 1.35, 0.85);
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const gyroGeo = new THREE.TorusGeometry(0.068 * S, 0.007 * S, 8, 18);
  for (const [gi, rx, rz] of [[1, 0.65, 0.45], [2, -0.65, -0.45]]) {
    const gyro = makeMesh(`core_gyro_ring_${gi}`, gyroGeo, matMetal);
    gyro.rotation.set(rx, 0, rz);
    gyro.userData.allowFloat = true;
    corePivot.add(gyro);
  }
  gyroGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.25, 0, 0]
  });

  const hoodGeo = makeVaultedChestBox(L.hoodW, L.hoodW * 0.90, L.hoodH, L.hoodD, L.hoodD * 0.92, L.hoodArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const hoodMesh = markNamedPart(makeMesh('emitter_hood_lid', hoodGeo, matShell));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.hoodD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.046 * S, 0.048 * S, L.hoodH + 0.014 * S, L.hoodD + 0.018 * S, L.hoodD + 0.020 * S, L.hoodArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [ri, rx] of [[1, -L.hoodW * 0.30], [2, L.hoodW * 0.30]]) {
    const rib = makeMesh(`hood_crest_rib_${ri}`, ribGeo, matMetal);
    rib.position.set(rx, L.hoodH * 0.5, L.hoodD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const hoodClasp = makeMesh('hood_front_clasp', claspGeo, matMetal);
  hoodClasp.position.set(0, 0.014 * S, L.hoodD + 0.010 * S);
  lidOffset.add(hoodClasp);
  claspGeo.dispose();

  // 7. Optional Structure Extension: Side Holo-Sensor Pods & Orbital Data Halo
  if (hasHoloArray) {
    const podDishGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0.016 * S], [0.082 * S, 0.046 * S], [0.064 * S, 0.052 * S], [0, 0.024 * S]
    ], 14);
    const rLens = 0.020 * S;
    const lensGeo = new THREE.SphereGeometry(rLens, 10, 8);

    for (const sx of [-1, 1]) {
      const pAnchor = [sx * (L.screenW * 0.46), L.screenY + 0.02 * S, L.screenZ];
      const pTip = [sx * (L.screenW * 0.5 + 0.145 * S), L.screenY + 0.11 * S, L.screenZ + 0.02 * S];
      const arm = makeStrutBetween(`holo_pod_arm_${sx > 0 ? 'l' : 'r'}`, pAnchor, pTip, [0.020 * S, 0.015 * S], matFrame, {
        embed: 0.022 * S, parent: animGroup
      });
      markNamedPart(arm);

      const pod = makeMesh(`holo_pod_dish_${sx > 0 ? 'l' : 'r'}`, podDishGeo, matMetal);
      pod.position.set(pTip[0], pTip[1], pTip[2]);
      pod.rotation.set(Math.PI * 0.42, 0, -sx * 0.35);
      animGroup.add(pod);

      const lens = makeMesh(`holo_pod_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matCore, false);
      lens.position.set(pTip[0] + sx * 0.010 * S, pTip[1] + 0.010 * S, pTip[2] + 0.026 * S);
      animGroup.add(lens);
    }
    podDishGeo.dispose();
    lensGeo.dispose();

    // Asymmetric Left Telemetry Spire (Hero Asymmetry)
    const spireStart = [-L.screenW * 0.5 - 0.145 * S, L.screenY + 0.10 * S, L.screenZ + 0.02 * S];
    const spireEnd = [-L.screenW * 0.5 - 0.165 * S, L.screenY + 0.38 * S, L.screenZ - 0.02 * S];
    makeStrutBetween('telemetry_spire_mast', spireStart, spireEnd, [0.012 * S, 0.006 * S], matMetal, {
      embed: 0.018 * S, parent: animGroup
    });
    const tipGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const spireTip = makeMesh('telemetry_spire_beacon', tipGeo, matCore, false);
    spireTip.position.set(spireEnd[0], spireEnd[1] + 0.008 * S, spireEnd[2]);
    animGroup.add(spireTip);
    tipGeo.dispose();

    const holoRingGeo = new THREE.TorusGeometry(0.115 * S, 0.006 * S, 8, 24);
    const holoRing = makeMesh('core_holo_halo', holoRingGeo, matCore, false);
    holoRing.rotation.x = Math.PI / 2;
    holoRing.position.set(0, 0.018 * S, 0);
    holoRing.userData.allowFloat = true;
    corePivot.add(holoRing);
    holoRingGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cowlTopY + 0.065 * S, L.screenZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + L.hoodArchH, L.hoodD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.028 * S, L.deckZ + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_alien_console',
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