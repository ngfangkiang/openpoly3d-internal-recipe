// Asset: wireless_transmitter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wireless_transmitter',
  name: 'Wireless Transmitter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'signal_emitter', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'radio', 'transmitter', 'wireless', 'electronics', 'comms', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper oscillator bay for frequency crystals, data modules, or status VFX',
    top_stack: 'Top center of hinged protective cover for stacking field notes, meters, or small props',
    slot_1: 'Beacon tip of the articulated whip antenna for radio pulse or signal status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'field_olive',
      options: ['field_olive', 'studio_ivory', 'cyber_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.76,
      step: 0.04
    },
    hasBoosterModule: {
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
      label: 'Field Olive Transceiver',
      values: { colorway: 'field_olive', accentColor: '', chassisWidth: 0.58, hasBoosterModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Beacon',
      values: { colorway: 'cyber_graphite', accentColor: '', chassisWidth: 0.46, hasBoosterModule: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Relay Station',
      values: { colorway: 'field_olive', accentColor: '#FF9E2C', chassisWidth: 0.76, hasBoosterModule: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Telemetry Broadcast',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', chassisWidth: 0.62, hasBoosterModule: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio Ivory Desktop Unit',
      values: { colorway: 'studio_ivory', accentColor: '#FF3B6B', chassisWidth: 0.70, hasBoosterModule: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'handheld_walkie_talkie',
    'portable_oscilloscope',
    'field_battery_pack',
    'parabolic_relay_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['field_olive', 'studio_ivory', 'cyber_graphite'], 'field_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.46, 0.76, 0.58);
  const hasBoosterModule = options.hasBoosterModule !== undefined ? Boolean(options.hasBoosterModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasBoosterModule, openAmount, nightMode, scale: scaleVal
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
    field_olive:    { primary: '#4D614B', rubber: '#2B3036', metal: '#A8B4C0', brass: '#D4A24C', dark: '#333A42', lever: '#D6453A', glow: '#FF9E2C', screenBg: '#0E241C' },
    studio_ivory:   { primary: '#E5DFD3', rubber: '#3B4048', metal: '#BCC6D1', brass: '#CFA052', dark: '#2E343E', lever: '#E04B3E', glow: '#00E5FF', screenBg: '#0D1E2B' },
    cyber_graphite: { primary: '#3A424E', rubber: '#22262C', metal: '#98A4B3', brass: '#C99748', dark: '#242A32', lever: '#FF3B6B', glow: '#00E5FF', screenBg: '#0B1926' }
  };
  const pal = PALETTES[colorway] || PALETTES.field_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.36 * S;
  const footH = 0.032 * S;
  const lidW = bodyW * 0.96;
  const lidH = 0.072 * S;
  const lidD = bodyD * 0.94;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5 + 0.016 * S;
  const bayDepth = 0.095 * S;
  const deckFloorY = footH + bodyH - bayDepth;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const antLen = 0.54 * S;
  const antMountX = bodyW * 0.5 + 0.038 * S;
  const antMountY = footH + bodyH * 0.72;
  const antMountZ = -bodyD * 0.24;
  const leverX = -bodyW * 0.34;
  const leverY = footH + bodyH * 0.30;
  const leverZ = frontZ + 0.018 * S;
  const smoothness = roleProfile?.smoothness ?? 2.35;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, lidW, lidH, lidD,
    lidHingeY, lidHingeZ, bayDepth, deckFloorY, frontZ, rearZ,
    antLen, antMountX, antMountY, antMountZ, leverX, leverY, leverZ, smoothness
  });

  const matBody = makeMat('mat_tx_body', 'primary_surface', {
    color: pal.primary, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile?.weatheringPreset ?? 'subtle'
  });
  const matRubber = makeMat('mat_tx_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_tx_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tx_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_tx_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.65
  });
  const matLever = makeMat('mat_tx_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_tx_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_tx_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tx_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w - 20; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let x = 22; x <= w - 22; x += 6) {
      const t = (x - 22) / (w - 44);
      const env = Math.sin(t * Math.PI);
      const y = h * 0.56 + Math.sin(t * Math.PI * 10) * 34 * env;
      if (x === 22) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('433.92 MHz', 24, 56, w * 0.62);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TX LOCK', w - 148, 54, 128);
    for (let b = 0; b < 5; b++) {
      ctx2d.fillStyle = b < 4 ? glowHex : 'rgba(255,255,255,0.22)';
      ctx2d.fillRect(24 + b * 22, h - 38 - b * 6, 14, 18 + b * 6);
    }
    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CH-08  +24dBm', 165, h - 24, w - 190);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_tx_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.strokeStyle = i === 0 ? '#FF9E2C' : '#E2E8F0';
      ctx2d.lineWidth = i % 3 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.26, cy + Math.sin(a) * h * 0.26);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, roughness: 0.30, metalness: 0.20, clipCircle: true });

  const matSpecDecal = makeCanvasDecal('mat_tx_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('OP3D-TX400 RELAY', 20, 44, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UHF 400-470 MHz · 12V DC', 20, 82, w - 40);
    ctx2d.fillStyle = '#8E99A8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('SN: RT-8841-MK2  IP65', 20, 112, w - 40);
  }, { width: 320, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

  const matTopBadge = makeCanvasDecal('mat_tx_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('RF TRANSMITTER', 20, 52, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MULTI-BAND FIELD UNIT', 20, 84, w - 40);
  }, { width: 320, height: 104, roughness: 0.34, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.field_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tx_body) matByName.mat_tx_body.color.set(p.primary);
    if (matByName.mat_tx_rubber) matByName.mat_tx_rubber.color.set(p.rubber);
    if (matByName.mat_tx_metal) matByName.mat_tx_metal.color.set(p.metal);
    if (matByName.mat_tx_brass) matByName.mat_tx_brass.color.set(p.brass);
    if (matByName.mat_tx_dark) matByName.mat_tx_dark.color.set(p.dark);
    if (matByName.mat_tx_lever) matByName.mat_tx_lever.color.set(p.lever);
    if (matByName.mat_tx_emissive) {
      matByName.mat_tx_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_tx_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_tx_emissive, gHex, 1.45);
    }
    if (matByName.mat_tx_screen_decal) {
      setDayEmissive(matByName.mat_tx_screen_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_tx_screen_decal, gHex, 0.92);
    }
  });

  // 1. Primary Chassis with Hollow Top Oscillator Bay
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, L.bayDepth, 0.016 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('tx_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Rubber Feet & Corner Bumper Guards
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.008 * S], [0.034 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH * 0.88, 0.056 * S, 0.014 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tx_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.058 * S), 0, sz * (L.bodyD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`tx_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.footH + L.bodyH * 0.48, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // 2. Front Control Faceplate, Recessed OLED Telemetry Display & Knobs
  const bezelW = L.bodyW * 0.78;
  const bezelH = L.bodyH * 0.76;
  const bezelD = 0.032 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('tx_front_bezel', bezelGeo, matDark));
  bezelMesh.position.set(0, L.footH + L.bodyH * 0.50, L.frontZ + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenW = bezelW * 0.54;
  const screenH = bezelH * 0.46;
  const screenX = -bezelW * 0.14;
  const screenY = L.footH + L.bodyH * 0.62;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, 1, 2.6);
  const screenBack = markNamedPart(makeMesh('tx_oled_screen', screenBackGeo, matDark));
  screenBack.position.set(screenX, screenY, L.frontZ + 0.006 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('tx_oled_display_decal', screenBack, matScreenDecal, [screenW * 0.94, screenH * 0.90], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(screenW * 0.98, screenH * 0.94, 0.006 * S, 0.003 * S, 1, 2.4);
  const lensMesh = makeMesh('tx_oled_glass', lensGeo, matGlass, false);
  lensMesh.position.set(screenX, screenY, L.frontZ + 0.019 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Dual Rotary Tuning Dials
  const rDial = 0.036 * S;
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rDial * 1.12, 0], [rDial * 1.12, 0.010 * S],
    [rDial, 0.014 * S], [rDial * 0.94, 0.034 * S], [rDial * 0.78, 0.040 * S], [0, 0.040 * S]
  ], 18));
  const dialCapGeo = makeRoundedBox(rDial * 1.5, rDial * 1.5, 0.008 * S, 0.003 * S, 1, 2.4);
  const dialPositions = [
    [bezelW * 0.28, L.footH + L.bodyH * 0.66],
    [bezelW * 0.28, L.footH + L.bodyH * 0.34]
  ];
  for (const [idx, [dx, dy]] of dialPositions.entries()) {
    const dial = markNamedPart(makeMesh(`tx_tuning_dial_${idx + 1}`, dialGeo, idx === 0 ? matMetal : matBrass));
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(dx, dy, L.frontZ + 0.004 * S);
    animGroup.add(dial);

    const dialFace = makeMesh(`tx_dial_face_${idx + 1}`, dialCapGeo, matDark);
    dialFace.position.set(dx, dy, L.frontZ + 0.042 * S);
    animGroup.add(dialFace);

    mountSurfaceDecal(`tx_dial_scale_${idx + 1}`, dialFace, matDialDecal, [rDial * 1.32, rDial * 1.32], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  dialGeo.dispose();
  dialCapGeo.dispose();

  // Status LEDs (TX, LINK, PWR)
  const rLed = 0.010 * S;
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [rLed * 1.45, 0], [rLed * 1.35, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const ledLensGeo = new THREE.SphereGeometry(rLed, 10, 8);
  for (let i = 0; i < 3; i++) {
    const lx = -bezelW * 0.16 + i * 0.042 * S;
    const ly = L.footH + L.bodyH * 0.31;
    const ledBase = makeMesh(`tx_led_bezel_${i + 1}`, ledBezelGeo, matMetal);
    ledBase.rotation.x = Math.PI * 0.5;
    ledBase.position.set(lx, ly, L.frontZ + 0.008 * S);
    animGroup.add(ledBase);

    const ledBulb = makeMesh(`tx_status_led_${i + 1}`, ledLensGeo, i < 2 ? matEmissive : matBrass, false);
    ledBulb.position.set(lx, ly, L.frontZ + 0.020 * S);
    animGroup.add(ledBulb);
  }
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  // Perforated Speaker Grille Louvers
  const louverGeo = makeRoundedBox(bezelW * 0.34, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let g = 0; g < 3; g++) {
    const bar = makeMesh(`tx_speaker_louver_${g + 1}`, louverGeo, matRubber);
    bar.position.set(-bezelW * 0.10, L.footH + L.bodyH * 0.18 + g * 0.016 * S, L.frontZ + 0.012 * S);
    animGroup.add(bar);
  }
  louverGeo.dispose();

  // Tactile Transmit Toggle Lever (lever_pivot)
  const leverCollarGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const leverCollar = makeMesh('tx_lever_collar', leverCollarGeo, matBrass);
  leverCollar.rotation.x = Math.PI * 0.5;
  leverCollar.position.set(L.leverX, L.leverY, L.frontZ + 0.005 * S);
  animGroup.add(leverCollar);
  leverCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [nightMode ? -0.45 : 0.32, 0, 0] });
  const stalkGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.006 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const leverStalk = makeMesh('tx_lever_stalk', stalkGeo, matMetal);
  leverStalk.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverStalk);
  stalkGeo.dispose();

  const capGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.2);
  const leverCap = markNamedPart(makeMesh('tx_lever_cap', capGeo, matLever));
  leverCap.position.set(0, 0, 0.046 * S);
  leverOffset.add(leverCap);
  capGeo.dispose();

  // 3. Top Recessed Oscillator Bay (RF Crystal Core + Copper Coils)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deckFloorY + 0.036 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const cradleMesh = makeMesh('tx_core_cradle', cradleGeo, matBrass);
  cradleMesh.position.set(0, L.deckFloorY + 0.008 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('tx_oscillator_core', coreGeo, matEmissive, false));
  coreCrystal.scale.set(0.92, 1.18, 0.92);
  corePivot.add(coreCrystal);
  coreGeo.dispose();

  const rCoil = 0.024 * S;
  const coilGeo = makeLatheProfile([
    [0, 0], [rCoil, 0], [rCoil, 0.012 * S], [rCoil * 0.88, 0.016 * S],
    [rCoil, 0.022 * S], [rCoil, 0.034 * S], [rCoil * 0.88, 0.038 * S],
    [rCoil, 0.044 * S], [rCoil * 0.85, 0.056 * S], [0, 0.056 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const coil = makeMesh(`tx_rf_coil_${sx > 0 ? 'l' : 'r'}`, coilGeo, matBrass);
    coil.position.set(sx * L.bodyW * 0.28, L.deckFloorY - 0.004 * S, -0.02 * S);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  // 4. Rear Heatsink Fins, Battery Hatch, Screws & Hinge Knuckles (Back-3/4 Detail)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.68, 0.028 * S, 0.004 * S, 1, 2.8));
  for (let f = 0; f < 5; f++) {
    const fx = -L.bodyW * 0.34 + f * 0.028 * S;
    const fin = makeMesh(`tx_heatsink_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.footH + L.bodyH * 0.50, L.rearZ - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const hatchW = L.bodyW * 0.44;
  const hatchH = L.bodyH * 0.64;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.018 * S, 0.006 * S, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('tx_battery_hatch', hatchGeo, matDark));
  hatchMesh.position.set(L.bodyW * 0.16, L.footH + L.bodyH * 0.48, L.rearZ - 0.006 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  mountSurfaceDecal('tx_rear_spec_plate', hatchMesh, matSpecDecal, [hatchW * 0.84, hatchH * 0.64], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screwGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`tx_hatch_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.position.set(
        L.bodyW * 0.16 + sx * (hatchW * 0.42),
        L.footH + L.bodyH * 0.48 + sy * (hatchH * 0.40),
        L.rearZ - 0.014 * S
      );
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  const rHinge = 0.017 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.036 * S], [rHinge, -0.036 * S], [rHinge, 0.036 * S], [0, 0.036 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`tx_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.bodyW * 0.30, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 5. Hinged Protective Top Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.036 * S, L.lidH * 0.62, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('tx_protective_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5 - 0.008 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.84, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const [rIdx, rz] of [[1, 0.24], [2, 0.76]]) {
    const rib = makeMesh(`tx_lid_rib_${rIdx}`, ribGeo, matRubber);
    rib.position.set(0, L.lidH + 0.003 * S, L.lidD * rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const latch = markNamedPart(makeMesh('tx_lid_latch', latchGeo, matBrass));
  latch.position.set(0, 0.006 * S, L.lidD + 0.002 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  mountSurfaceDecal('tx_lid_top_badge', lidMesh, matTopBadge, [L.lidW * 0.56, L.lidD * 0.34], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Articulated Telescoping Whip Antenna (antenna_pivot on +X side, outside lid sweep)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.064 * S, 0.064 * S, 0.012 * S, 2, 2.4));
  const antBracket = markNamedPart(makeMesh('tx_antenna_bracket', bracketGeo, matDark));
  antBracket.position.set(L.bodyW * 0.5 + 0.014 * S, L.antMountY, L.antMountZ);
  animGroup.add(antBracket);
  bracketGeo.dispose();

  const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [L.antMountX, L.antMountY, L.antMountZ], {
    role: 'antenna_articulation',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-85, 25], z: [-35, 15] }
  }));
  const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_deploy_offset', { rot: [0, 0, -0.05] });

  const springGeo = makeLatheProfile([
    [0, -0.015 * S], [0.020 * S, -0.015 * S], [0.022 * S, 0.010 * S],
    [0.015 * S, 0.022 * S], [0.021 * S, 0.036 * S], [0.015 * S, 0.050 * S],
    [0.020 * S, 0.066 * S], [0.014 * S, 0.082 * S], [0, 0.082 * S]
  ], 14);
  const antSpring = makeMesh('tx_antenna_spring', springGeo, matBrass);
  antennaOffset.add(antSpring);
  springGeo.dispose();

  const rMastBase = 0.012 * S;
  const mastGeo = makeLatheProfile([
    [0, 0.072 * S], [rMastBase, 0.072 * S], [rMastBase * 0.85, L.antLen * 0.55],
    [rMastBase * 0.62, L.antLen * 0.56], [rMastBase * 0.48, L.antLen - 0.018 * S],
    [0, L.antLen - 0.018 * S]
  ], 14);
  const antMast = markNamedPart(makeMesh('tx_antenna_mast', mastGeo, matMetal));
  antennaOffset.add(antMast);
  mastGeo.dispose();

  const rBeacon = 0.018 * S;
  const beaconGeo = new THREE.SphereGeometry(rBeacon, 12, 10);
  const antBeacon = markNamedPart(makeMesh('tx_antenna_beacon', beaconGeo, matEmissive, false));
  antBeacon.position.set(0, L.antLen, 0);
  antennaOffset.add(antBeacon);
  beaconGeo.dispose();

  // 7. Structure Knob: Optional Side Signal Booster Pack & Auxiliary UHF Dipole (-X Side)
  const coaxGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0.012 * S, 0.028 * S], [0.012 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const coaxPort = makeMesh('tx_side_coax_port', coaxGeo, matBrass);
  coaxPort.rotation.z = Math.PI * 0.5;
  coaxPort.position.set(-L.bodyW * 0.5 + 0.008 * S, L.footH + L.bodyH * 0.58, 0.04 * S);
  animGroup.add(coaxPort);
  coaxGeo.dispose();

  if (hasBoosterModule) {
    const boostW = 0.092 * S;
    const boostH = L.bodyH * 0.72;
    const boostD = L.bodyD * 0.68;
    const boostX = -L.bodyW * 0.5 - boostW * 0.5 - 0.010 * S;
    const boostY = L.footH + L.bodyH * 0.46;

    const boostGeo = bakeConvexEdgeHighlight(makeRoundedBox(boostW, boostH, boostD, 0.016 * S, 2, L.smoothness));
    const boostMesh = markNamedPart(makeMesh('tx_booster_pack', boostGeo, matDark));
    boostMesh.position.set(boostX, boostY, -0.01 * S);
    animGroup.add(boostMesh);
    boostGeo.dispose();

    const clipStrutTop = makeStrutBetween(
      'tx_booster_mount_top',
      [-L.bodyW * 0.5 + 0.018 * S, boostY + boostH * 0.28, -0.01 * S],
      [boostX + boostW * 0.25, boostY + boostH * 0.28, -0.01 * S],
      0.014 * S, matMetal, { embed: 0.012 * S, parent: animGroup }
    );
    const clipStrutBot = makeStrutBetween(
      'tx_booster_mount_bot',
      [-L.bodyW * 0.5 + 0.018 * S, boostY - boostH * 0.28, -0.01 * S],
      [boostX + boostW * 0.25, boostY - boostH * 0.28, -0.01 * S],
      0.014 * S, matMetal, { embed: 0.012 * S, parent: animGroup }
    );
    void clipStrutTop;
    void clipStrutBot;

    const cableGeo = makeTaperedTube([
      [-L.bodyW * 0.5 - 0.018 * S, L.footH + L.bodyH * 0.58, 0.04 * S],
      [boostX - 0.025 * S, boostY + boostH * 0.22, 0.11 * S],
      [boostX, boostY + boostH * 0.05, 0.06 * S]
    ], 0.009 * S, 12, 8);
    const coaxCable = makeMesh('tx_booster_coax_cable', cableGeo, matRubber);
    animGroup.add(coaxCable);
    cableGeo.dispose();

    const stubGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.035 * S],
      [0.011 * S, 0.18 * S], [0.013 * S, 0.20 * S], [0, 0.20 * S]
    ], 12);
    const stubAnt = markNamedPart(makeMesh('tx_booster_uhf_stub', stubGeo, matRubber));
    stubAnt.position.set(boostX, boostY + boostH * 0.48, -0.05 * S);
    animGroup.add(stubAnt);
    stubGeo.dispose();

    const boostLed = makeMesh('tx_booster_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matEmissive, false);
    boostLed.position.set(boostX, boostY + boostH * 0.28, boostD * 0.5 - 0.004 * S);
    animGroup.add(boostLed);
  }

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.deckFloorY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', antennaOffset, [0, L.antLen + rBeacon, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_tx_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(antMast, {
    name: 'col_tx_antenna',
    type: 'capsule',
    parentNode: antennaOffset,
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