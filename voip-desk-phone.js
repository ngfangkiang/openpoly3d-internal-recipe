// Asset: voip_desk_phone | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'voip_desk_phone',
  name: 'VoIP Desk Phone',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_device', 'interactive_handset', 'tilting_display', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['voip', 'phone', 'desk_phone', 'office', 'office_tech', 'telephony', 'communications', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Handset cradle bay for resting the ergonomic receiver or status props',
    top_stack: 'Upper LCD bezel mount for clip-on webcams or busy-light indicators',
    tabletop_center: 'Base reference point for desk workstation alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'graphite_pro',
      options: ['graphite_pro', 'nordic_silver', 'obsidian_executive']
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
      min: 0.21,
      max: 0.28,
      step: 0.01
    },
    hasExpansionModule: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    handsetLift: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Graphite Pro VoIP Phone',
      values: { colorway: 'graphite_pro', accentColor: '', bodyWidth: 0.24, hasExpansionModule: false, handsetLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Desk Phone',
      values: { colorway: 'nordic_silver', accentColor: '', bodyWidth: 0.21, hasExpansionModule: false, handsetLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Sidecar Console',
      values: { colorway: 'obsidian_executive', accentColor: '', bodyWidth: 0.28, hasExpansionModule: true, handsetLift: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Call Night Desk',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyWidth: 0.25, hasExpansionModule: true, handsetLift: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Receptionist Rig',
      values: { colorway: 'nordic_silver', accentColor: '#3FB950', bodyWidth: 0.23, hasExpansionModule: true, handsetLift: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'usb_conference_speaker',
    'wireless_office_headset',
    'dual_monitor_desk_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['graphite_pro', 'nordic_silver', 'obsidian_executive'], 'graphite_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.21, 0.28, 0.24);
  const hasExpansionModule = Boolean(options.hasExpansionModule);
  const handsetLift = clamp(options.handsetLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasExpansionModule, handsetLift, nightMode, scale: scaleVal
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
    graphite_pro:       { body: '#363C46', trim: '#252A32', rubber: '#1E2229', metal: '#B8C4D0', led: '#00E5FF', mute: '#E04856', screenBg: '#131C28' },
    nordic_silver:      { body: '#D6DCE3', trim: '#A9B4C0', rubber: '#454D59', metal: '#E4EAF0', led: '#2F6FD6', mute: '#D94350', screenBg: '#162333' },
    obsidian_executive: { body: '#22262E', trim: '#171A20', rubber: '#14171C', metal: '#D4A24C', led: '#FF9E2C', mute: '#FF3B6B', screenBg: '#121821' }
  };
  const pal = PALETTES[colorway] || PALETTES.graphite_pro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseD = 0.205 * S;
  const footH = 0.006 * S;
  const frontH = 0.026 * S;
  const rearH = 0.088 * S;
  const cradleW = 0.068 * S;
  const consoleW = baseW - cradleW;
  const cradleX = -baseW * 0.5 + cradleW * 0.5 + 0.005 * S;
  const consoleX = -baseW * 0.5 + cradleW + consoleW * 0.5 - 0.004 * S;
  const slopeDy = rearH - frontH;
  const slopeDz = baseD * 0.88;
  const slopeRad = Math.atan2(slopeDy, slopeDz);
  const deckLen = Math.hypot(slopeDy, slopeDz);
  const deckCenterY = footH + (frontH + rearH) * 0.5;
  const deckCenterZ = 0.004 * S;
  const screenW = consoleW * 0.86;
  const screenH = 0.088 * S;
  const screenThick = 0.015 * S;
  const screenHingeY = footH + rearH - 0.004 * S;
  const screenHingeZ = -baseD * 0.5 + 0.024 * S;
  const sidecarW = 0.095 * S;
  const sidecarX = baseW * 0.5 + sidecarW * 0.5 + 0.008 * S;
  const rCord = 0.0038 * S;
  const rDpad = 0.017 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, frontH, rearH, cradleW, consoleW,
    cradleX, consoleX, slopeRad, deckLen, deckCenterY, deckCenterZ,
    screenW, screenH, screenThick, screenHingeY, screenHingeZ,
    sidecarW, sidecarX, rCord, rDpad,
    hasExpansionModule: hasExpansionModule ? 1 : 0
  });

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.04,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_phone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.08
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.01, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_phone_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matLed = makeMat('mat_phone_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matMuteLed = makeMat('mat_phone_mute_led', 'emissive_core', {
    color: pal.mute, roughness: 0.18, metalness: 0.06,
    emissive: pal.mute, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.mute, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.mute, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_phone_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1E2C3E';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#E6F1FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('09:42 AM', 18, 31, 130);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SIP HD · PoE', w - 150, 30, 132);

    ctx2d.fillStyle = '#1B2838';
    ctx2d.fillRect(18, 62, w - 36, 118);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 62, w - 36, 118);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.beginPath();
    ctx2d.arc(46, 102, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ALEX CHEN · EXT 4012', 70, 110, w - 105);
    ctx2d.fillStyle = '#8FB8DE';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('ACTIVE CALL · 02:18 · HD AUDIO', 70, 148, w - 105);

    const pills = [['L1 MAIN', '#3FB950'], ['L2 OPS', '#00E5FF'], ['L3 CONF', '#FF9E2C']];
    for (let i = 0; i < pills.length; i++) {
      const px = 18 + i * 162;
      ctx2d.fillStyle = '#1D2B3B';
      ctx2d.fillRect(px, 198, 150, 44);
      ctx2d.fillStyle = pills[i][1];
      ctx2d.fillRect(px, 198, 8, 44);
      ctx2d.fillStyle = '#DCE8F5';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(pills[i][0], px + 18, 227, 122);
    }

    const keys = ['HOLD', 'XFER', 'CONF', 'END'];
    for (let i = 0; i < keys.length; i++) {
      const kx = 14 + i * 122;
      ctx2d.fillStyle = i === 3 ? '#B83240' : '#25364A';
      ctx2d.fillRect(kx, h - 54, 114, 42);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(keys[i], kx + 57, h - 27, 104);
    }
    ctx2d.textAlign = 'left';
  }, {
    width: 512, height: 320, roughness: 0.22, metalness: 0.04,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.88 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.88
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_phone_metal) matByName.mat_phone_metal.color.set(p.metal);
    if (matByName.mat_phone_led) {
      matByName.mat_phone_led.color.set(lHex);
      setDayEmissive(matByName.mat_phone_led, lHex, 0.28);
      setNightEmissive(matByName.mat_phone_led, lHex, 1.45);
    }
    if (matByName.mat_phone_mute_led) {
      matByName.mat_phone_mute_led.color.set(p.mute);
      setDayEmissive(matByName.mat_phone_mute_led, p.mute, 0.22);
      setNightEmissive(matByName.mat_phone_mute_led, p.mute, 1.15);
    }
    if (matByName.mat_phone_screen_ui) {
      setDayEmissive(matByName.mat_phone_screen_ui, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_phone_screen_ui, '#FFFFFF', 0.88);
    }
  });

  const footGeo = makeRoundedBox(0.026 * S, L.footH, 0.026 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.026 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const wedgePts = [
    [-L.baseD * 0.5, L.footH],
    [L.baseD * 0.5, L.footH],
    [L.baseD * 0.5, L.footH + L.frontH],
    [L.baseD * 0.44, L.footH + L.frontH + 0.005 * S],
    [-L.baseD * 0.42, L.footH + L.rearH],
    [-L.baseD * 0.5, L.footH + L.rearH - 0.008 * S]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.baseW, 0.007 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: true
  }));
  const chassisMesh = markNamedPart(makeMesh('phone_chassis_body', chassisGeo, matBody));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const sideTrimGeo = makeRoundedBox(L.baseW + 0.006 * S, 0.008 * S, L.baseD * 0.86, 0.003 * S, 1, 2.5);
  const sideTrim = makeMesh('phone_base_accent_rim', sideTrimGeo, matMetal);
  sideTrim.position.set(0, L.footH + 0.009 * S, 0);
  animGroup.add(sideTrim);
  sideTrimGeo.dispose();

  const deckPlane = makeGroup('phone_deck_plane');
  deckPlane.position.set(0, L.deckCenterY + 0.002 * S, L.deckCenterZ);
  deckPlane.rotation.x = L.slopeRad;
  animGroup.add(deckPlane);

  const cradleGeo = makeRecessedPanel(L.cradleW * 0.84, 0.014 * S, L.deckLen * 0.84, 0.007 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const cradleMesh = markNamedPart(makeMesh('handset_cradle_bed', cradleGeo, matTrim));
  cradleMesh.position.set(L.cradleX, -0.002 * S, 0.002 * S);
  deckPlane.add(cradleMesh);
  cradleGeo.dispose();

  const hookGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const hookSwitch = markNamedPart(makeMesh('hook_switch_plunger', hookGeo, matRubber));
  hookSwitch.position.set(L.cradleX, 0.006 * S, -L.deckLen * 0.25);
  deckPlane.add(hookSwitch);
  hookGeo.dispose();

  const lipGeo = makeRoundedBox(L.cradleW * 0.54, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  for (const [lIdx, lz] of [[1, -L.deckLen * 0.36], [2, L.deckLen * 0.38]]) {
    const lip = makeMesh(`cradle_retainer_${lIdx}`, lipGeo, matMetal);
    lip.position.set(L.cradleX, 0.006 * S, lz);
    deckPlane.add(lip);
  }
  lipGeo.dispose();

  const spkWellGeo = makeRoundedBox(L.cradleW * 0.62, 0.004 * S, 0.044 * S, 0.002 * S, 1, 2.4);
  const spkWell = makeMesh('speaker_grille_plate', spkWellGeo, matTrim);
  spkWell.position.set(L.cradleX, 0.001 * S, 0.008 * S);
  deckPlane.add(spkWell);
  spkWellGeo.dispose();

  const louverGeo = makeRoundedBox(L.cradleW * 0.48, 0.0025 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  for (let i = 0; i < 5; i++) {
    const lv = makeMesh(`speaker_louver_${i + 1}`, louverGeo, matMetal);
    lv.position.set(L.cradleX, 0.0036 * S, -0.008 * S + i * 0.008 * S);
    deckPlane.add(lv);
  }
  louverGeo.dispose();

  const keypadWellGeo = makeRoundedBox(L.consoleW * 0.88, 0.005 * S, L.deckLen * 0.56, 0.004 * S, 2, 2.5);
  const keypadWell = markNamedPart(makeMesh('keypad_console_deck', keypadWellGeo, matTrim));
  keypadWell.position.set(L.consoleX, 0.001 * S, L.deckLen * 0.16);
  deckPlane.add(keypadWell);
  keypadWellGeo.dispose();

  const numKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.007 * S, 0.011 * S, 0.0025 * S, 1, 2.4));
  const keyOriginX = L.consoleX - 0.024 * S;
  const keyOriginZ = L.deckLen * 0.12;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const idx = row * 3 + col + 1;
      const kMesh = makeMesh(`key_dial_${idx}`, numKeyGeo, matRubber);
      kMesh.position.set(keyOriginX + col * 0.022 * S, 0.0055 * S, keyOriginZ + row * 0.0155 * S);
      deckPlane.add(kMesh);
    }
  }
  numKeyGeo.dispose();

  const dpadX = L.consoleX + 0.044 * S;
  const dpadZ = L.deckLen * 0.15;
  const dpadRingGeo = new THREE.TorusGeometry(L.rDpad, 0.0042 * S, 8, 18);
  const dpadRing = markNamedPart(makeMesh('nav_dpad_ring', dpadRingGeo, matMetal));
  dpadRing.rotation.x = Math.PI / 2;
  dpadRing.position.set(dpadX, 0.006 * S, dpadZ);
  const dpadOkGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0085 * S, 0.006 * S, 12);
  const dpadOk = makeMesh('nav_dpad_ok', dpadOkGeo, matRubber);
  dpadOk.position.set(dpadX, 0.0065 * S, dpadZ);
  deckPlane.add(dpadRing, dpadOk);
  dpadRingGeo.dispose(); dpadOkGeo.dispose();

  const volGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.4));
  const volBar = markNamedPart(makeMesh('volume_rocker_bar', volGeo, matRubber));
  volBar.position.set(L.consoleX - 0.004 * S, 0.0055 * S, L.deckLen * 0.40);
  deckPlane.add(volBar);
  volGeo.dispose();

  const featGeo = makeRoundedBox(0.015 * S, 0.0065 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const featPos = [
    ['hold', dpadX - 0.010 * S, L.deckLen * 0.30],
    ['transfer', dpadX + 0.010 * S, L.deckLen * 0.30],
    ['mute', dpadX - 0.010 * S, L.deckLen * 0.39],
    ['speaker', dpadX + 0.010 * S, L.deckLen * 0.39]
  ];
  for (const [fName, fx, fz] of featPos) {
    const fBtn = makeMesh(`key_func_${fName}`, featGeo, matRubber);
    fBtn.position.set(fx, 0.0055 * S, fz);
    deckPlane.add(fBtn);
  }
  featGeo.dispose();

  const pipGeo = makeRoundedBox(0.007 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const mutePip = makeMesh('led_pip_mute', pipGeo, matMuteLed, false);
  mutePip.position.set(dpadX - 0.010 * S, 0.0095 * S, L.deckLen * 0.39);
  const spkPip = makeMesh('led_pip_speaker', pipGeo, matLed, false);
  spkPip.position.set(dpadX + 0.010 * S, 0.0095 * S, L.deckLen * 0.39);
  deckPlane.add(mutePip, spkPip);
  pipGeo.dispose();

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', animGroup, [L.consoleX, L.screenHingeY, L.screenHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 10] },
    defaultOpenRatio: 0.5
  }));
  const screenOffset = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.42, 0, 0] });

  const hingeGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.018 * S, 10);
  for (const [hIdx, hx] of [[1, -L.screenW * 0.30], [2, L.screenW * 0.30]]) {
    const hPin = makeMesh(`screen_hinge_${hIdx}`, hingeGeo, matMetal);
    hPin.rotation.z = Math.PI / 2;
    hPin.position.set(hx, 0, 0);
    screenPivot.add(hPin);
  }
  hingeGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.screenW, L.screenH, L.screenThick, 0.009 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('lcd_bezel_frame', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.screenH * 0.5 + 0.002 * S, 0.004 * S);
  screenOffset.add(bezelMesh);
  bezelGeo.dispose();

  const rimGeo = makeRoundedBox(L.screenW + 0.005 * S, L.screenH + 0.005 * S, L.screenThick * 0.55, 0.004 * S, 2, 2.6);
  const rimMesh = makeMesh('lcd_metal_rim', rimGeo, matMetal);
  rimMesh.position.set(0, L.screenH * 0.5 + 0.002 * S, 0.001 * S);
  screenOffset.add(rimMesh);
  rimGeo.dispose();

  const dispW = L.screenW - 0.020 * S;
  const dispH = L.screenH - 0.020 * S;
  const dispPlateGeo = makeRoundedBox(dispW, dispH, 0.003 * S, 0.001 * S, 1, 2.4);
  const dispPlate = makeMesh('lcd_display_plate', dispPlateGeo, matTrim, false);
  dispPlate.position.set(0, L.screenH * 0.5 + 0.002 * S, 0.004 * S + L.screenThick * 0.5 - 0.0045 * S);
  screenOffset.add(dispPlate);
  dispPlateGeo.dispose();

  mountSurfaceDecal('lcd_ui_screen', dispPlate, matScreenDecal, [dispW * 0.96, dispH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0015 * S,
    parent: screenOffset
  });

  const glassGeo = makeRoundedBox(dispW * 0.98, dispH * 0.98, 0.0018 * S, 0.001 * S, 1, 2.4);
  const glassMesh = makeMesh('lcd_cover_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.screenH * 0.5 + 0.002 * S, 0.004 * S + L.screenThick * 0.5 - 0.0012 * S);
  screenOffset.add(glassMesh);
  glassGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.screenW * 0.42, 0.0055 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('lcd_status_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.screenH + 0.005 * S, 0.005 * S);
  screenOffset.add(ledBar);
  ledBarGeo.dispose();

  const softKeyGeo = makeRoundedBox(0.018 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sx = (-1.5 + i) * (dispW * 0.24);
    const sk = makeMesh(`lcd_softkey_${i + 1}`, softKeyGeo, matMetal);
    sk.position.set(sx, 0.007 * S, 0.004 * S + L.screenThick * 0.5 + 0.001 * S);
    screenOffset.add(sk);
  }
  softKeyGeo.dispose();

  const lineKeyGeo = makeRoundedBox(0.005 * S, 0.009 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
  for (const sgn of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const lk = makeMesh(`lcd_linekey_${sgn > 0 ? 'r' : 'l'}_${i + 1}`, lineKeyGeo, matRubber);
      lk.position.set(sgn * (L.screenW * 0.5 - 0.004 * S), L.screenH * 0.30 + i * 0.018 * S, 0.004 * S + L.screenThick * 0.5 + 0.001 * S);
      screenOffset.add(lk);
    }
  }
  lineKeyGeo.dispose();

  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_lift_pivot', deckPlane, [L.cradleX, 0.014 * S, -L.deckLen * 0.24], {
    role: 'handset_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-48, 5], z: [-15, 25] },
    defaultOpenRatio: handsetLift
  }));
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_lift_offset', {
    rot: [-handsetLift * 0.62, handsetLift * 0.14, handsetLift * 0.22],
    pos: [0, handsetLift * 0.052 * S, handsetLift * 0.022 * S]
  });

  const handlePts = [
    [0, 0.006 * S, -0.022 * S],
    [0, 0.020 * S, 0.012 * S],
    [0, 0.026 * S, 0.052 * S],
    [0, 0.020 * S, 0.092 * S],
    [0, 0.006 * S, 0.124 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.017 * S, 0.013 * S, 0.012 * S, 0.013 * S, 0.017 * S], 18, 10, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('handset_handle_spine', handleGeo, matBody));
  handsetOffset.add(handleMesh);
  handleGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.048 * S, 0.008 * S, 2, 2.3));
  const earPod = markNamedPart(makeMesh('handset_earcup', podGeo, matBody));
  earPod.position.set(0, 0.005 * S, -0.022 * S);
  const mouthPod = markNamedPart(makeMesh('handset_mouthpiece', podGeo, matBody));
  mouthPod.position.set(0, 0.005 * S, 0.124 * S);
  handsetOffset.add(earPod, mouthPod);
  podGeo.dispose();

  const acousticCapGeo = new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.004 * S, 14);
  const earCap = makeMesh('handset_ear_acoustic', acousticCapGeo, matMetal);
  earCap.position.set(0, -0.005 * S, -0.022 * S);
  const mouthCap = makeMesh('handset_mouth_acoustic', acousticCapGeo, matTrim);
  mouthCap.position.set(0, -0.005 * S, 0.124 * S);
  handsetOffset.add(earCap, mouthCap);
  acousticCapGeo.dispose();

  const cordBootGeo = new THREE.CylinderGeometry(0.005 * S, 0.0065 * S, 0.014 * S, 8);
  const cordBoot = makeMesh('handset_cord_boot', cordBootGeo, matRubber);
  cordBoot.rotation.x = Math.PI / 2;
  cordBoot.position.set(0, 0.005 * S, 0.152 * S);
  handsetOffset.add(cordBoot);
  cordBootGeo.dispose();

  const cordStart = [L.cradleX - L.cradleW * 0.52, -0.004 * S, 0.022 * S];
  const cordEnd = [
    L.cradleX - 0.006 * S,
    0.018 * S + handsetLift * 0.056 * S,
    0.106 * S + handsetLift * 0.018 * S
  ];
  const cordPts = [];
  const coilSteps = 26;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const env = Math.sin(t * Math.PI);
    const ang = t * Math.PI * 10;
    const cx = cordStart[0] + (cordEnd[0] - cordStart[0]) * t - env * 0.022 * S + Math.cos(ang) * 0.0055 * S * env;
    const cy = cordStart[1] + (cordEnd[1] - cordStart[1]) * t - env * 0.008 * S + Math.sin(ang) * 0.0055 * S * env;
    const cz = cordStart[2] + (cordEnd[2] - cordStart[2]) * t;
    cordPts.push([cx, cy, cz]);
  }
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 32, 6, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('phone_coiled_cord', cordGeo, matRubber));
  deckPlane.add(cordMesh);
  cordGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.baseW * 0.64, 0.036 * S, 0.018 * S, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + 0.032 * S, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portGeo = makeRoundedBox(0.015 * S, 0.013 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (const [pName, px] of [['eth_poe', -0.044 * S], ['eth_pc', -0.022 * S], ['rj9_handset', 0.004 * S], ['rj9_headset', 0.024 * S]]) {
    const port = makeMesh(`rear_port_${pName}`, portGeo, pName.startsWith('eth') ? matMetal : matRubber);
    port.position.set(px, L.footH + 0.030 * S, -L.baseD * 0.5 + 0.003 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const dcPortGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.010 * S, 10);
  const dcPort = makeMesh('rear_port_dc_in', dcPortGeo, matMetal);
  dcPort.rotation.x = Math.PI / 2;
  dcPort.position.set(0.046 * S, L.footH + 0.030 * S, -L.baseD * 0.5 + 0.003 * S);
  animGroup.add(dcPort);
  dcPortGeo.dispose();

  const ventGeo = makeRoundedBox(L.baseW * 0.56, 0.0032 * S, 0.006 * S, 0.001 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const vent = makeMesh(`rear_vent_slat_${i + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.footH + 0.056 * S + i * 0.0065 * S, -L.baseD * 0.5 - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const standPivot = markNamedPart(mountPivotAtLocal('stand_hinge_pivot', animGroup, [0, L.footH + L.rearH * 0.72, -L.baseD * 0.5 + 0.012 * S], {
    role: 'kickstand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 20] },
    defaultOpenRatio: 0.0
  }));
  const standOffset = makeOffsetGroup(standPivot, 'stand_hinge_offset', { rot: [0, 0, 0] });
  const standSpanX = L.baseW * 0.34;
  const standFootY = -(L.footH + L.rearH * 0.72) + L.footH * 0.65;
  const standFootZ = -0.026 * S;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(`stand_arm_${sgn > 0 ? 'r' : 'l'}`,
      [sgn * standSpanX, 0, 0],
      [sgn * standSpanX, standFootY, standFootZ],
      0.0055 * S, matMetal, { parent: standOffset, embed: 0.006 * S });
  }
  const standBarGeo = makeRoundedBox(standSpanX * 2 + 0.018 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const standBar = markNamedPart(makeMesh('stand_foot_bar', standBarGeo, matRubber));
  standBar.position.set(0, standFootY, standFootZ);
  standOffset.add(standBar);
  standBarGeo.dispose();

  if (hasExpansionModule) {
    const bridgeGeo = makeRoundedBox(0.020 * S, 0.022 * S, 0.072 * S, 0.003 * S, 1, 2.4);
    const bridge = markNamedPart(makeMesh('sidecar_bridge_mount', bridgeGeo, matMetal));
    bridge.position.set(L.baseW * 0.5 + 0.004 * S, L.footH + 0.026 * S, 0);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const scWedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.sidecarW, 0.006 * S, {
      axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2, smoothBevel: true
    }));
    const scChassis = markNamedPart(makeMesh('sidecar_chassis_body', scWedgeGeo, matBody));
    scChassis.position.set(L.sidecarX, 0, 0);
    animGroup.add(scChassis);
    scWedgeGeo.dispose();

    const scFootGeo = makeRoundedBox(0.018 * S, L.footH, 0.018 * S, 0.002 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sf = makeMesh(`sidecar_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, scFootGeo, matRubber);
        sf.position.set(L.sidecarX + sx * (L.sidecarW * 0.5 - 0.016 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.024 * S));
        animGroup.add(sf);
      }
    }
    scFootGeo.dispose();

    const scPlateGeo = makeRoundedBox(L.sidecarW * 0.80, 0.005 * S, L.deckLen * 0.80, 0.003 * S, 1, 2.4);
    const scPlate = makeMesh('sidecar_key_deck', scPlateGeo, matTrim);
    scPlate.position.set(L.sidecarX, 0.001 * S, 0);
    deckPlane.add(scPlate);
    scPlateGeo.dispose();

    const scKeyGeo = makeRoundedBox(0.020 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    const scLedGeo = makeRoundedBox(0.004 * S, 0.0035 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 2; c++) {
        const kx = L.sidecarX + (c === 0 ? -0.018 * S : 0.018 * S);
        const kz = -L.deckLen * 0.28 + r * 0.026 * S;
        const sk = makeMesh(`sidecar_blf_key_${r * 2 + c + 1}`, scKeyGeo, matRubber);
        sk.position.set(kx, 0.0055 * S, kz);
        deckPlane.add(sk);
        if (r < 3) {
          const sl = makeMesh(`sidecar_blf_led_${r * 2 + c + 1}`, scLedGeo, (r + c) % 2 === 0 ? matLed : matMuteLed, false);
          sl.position.set(kx + (c === 0 ? -0.014 * S : 0.014 * S), 0.006 * S, kz);
          deckPlane.add(sl);
        }
      }
    }
    scKeyGeo.dispose(); scLedGeo.dispose();
  }

  addSocket('interior_socket', deckPlane, [L.cradleX, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', screenOffset, [0, L.screenH + 0.008 * S, 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, { name: 'col_voip_phone_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(screenOffset, { name: 'col_voip_screen', type: 'box', parentNode: screenOffset, layer: 'prop' });
  addAutoCollider(handsetOffset, { name: 'col_voip_handset', type: 'box', parentNode: handsetOffset, layer: 'prop' });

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