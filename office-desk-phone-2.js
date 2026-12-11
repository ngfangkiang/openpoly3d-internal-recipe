// Asset: office_desk_phone | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted VoIP executive desk phone with articulated handset, tilt LCD screen, keypad deck, and optional BLF sidecar.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'office_desk_phone',
  name: 'Executive VoIP Office Phone',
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
  affordances: ['workstation_comm', 'liftable_handset', 'tiltable_display', 'customizable_colorway'],
  sceneTags: ['office', 'phone', 'voip', 'desk', 'tech', 'workstation', 'communication'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cradle reference point for status indicators or floating call icons',
    slot_1: 'Right-side expansion port for attendant sidecar or headset dock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'graphite_pro',
      options: ['graphite_pro', 'arctic_silver', 'executive_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.24,
      max: 0.34,
      step: 0.02
    },
    hasSidecarModule: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Graphite Executive VoIP',
      values: { colorway: 'graphite_pro', accentColor: '', bodyWidth: 0.28, hasSidecarModule: true, handsetLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Phone',
      values: { colorway: 'arctic_silver', accentColor: '', bodyWidth: 0.24, hasSidecarModule: false, handsetLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Receptionist Console Open',
      values: { colorway: 'executive_walnut', accentColor: '', bodyWidth: 0.34, hasSidecarModule: true, handsetLift: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Active Line',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', bodyWidth: 0.30, hasSidecarModule: true, handsetLift: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arctic Minimalist Solo',
      values: { colorway: 'arctic_silver', accentColor: '#3FB950', bodyWidth: 0.28, hasSidecarModule: false, handsetLift: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_ergonomic_chair',
    'dual_monitor_stand',
    'wireless_mechanical_keyboard',
    'executive_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['graphite_pro', 'arctic_silver', 'executive_walnut'], 'graphite_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.24, 0.34, 0.28);
  const hasSidecarModule = options.hasSidecarModule !== undefined ? Boolean(options.hasSidecarModule) : true;
  const handsetLift = clamp(options.handsetLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasSidecarModule, handsetLift, nightMode, scale: S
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
    graphite_pro:     { body: '#363C46', trim: '#9AA5B4', key: '#252A32', rubber: '#1D2128', accent: '#00E5FF', mute: '#D9434E', answer: '#3B9E62' },
    arctic_silver:    { body: '#D9DFE8', trim: '#8F9AA8', key: '#4B5360', rubber: '#333942', accent: '#2F6FD6', mute: '#D9434E', answer: '#3B9E62' },
    executive_walnut: { body: '#5C4332', trim: '#D4A24C', key: '#2D241E', rubber: '#221C18', accent: '#FF9E2C', mute: '#C93B4B', answer: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.graphite_pro;
  const ledHex = resolveHex(accentColor, pal.accent);

  const baseW = bodyWidth * S;
  const baseD = 0.215 * S;
  const halfD = baseD * 0.5;
  const footH = 0.010 * S;
  const frontH = 0.030 * S;
  const rearH = 0.096 * S;
  const slopeAngle = Math.atan2(rearH - frontH, baseD);
  const cradleX = baseW * 0.31;
  const cradleW = baseW * 0.28;
  const cradleRearZ = -halfD + 0.028 * S;
  const handsetLen = baseD * 0.88;
  const deckX = -baseW * 0.14;
  const screenW = baseW * 0.52;
  const screenH = 0.092 * S;
  const screenD = 0.018 * S;
  const screenZ = -halfD + 0.044 * S;
  const sidecarW = 0.105 * S;
  const sidecarGap = 0.008 * S;
  const sidecarX = -(baseW * 0.5 + sidecarGap + sidecarW * 0.5);
  const rCord = 0.0042 * S;
  const rNav = 0.020 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);

  const L = strictLayout({
    S, baseW, baseD, halfD, footH, frontH, rearH, slopeAngle,
    cradleX, cradleW, cradleRearZ, handsetLen, deckX,
    screenW, screenH, screenD, screenZ,
    sidecarW, sidecarGap, sidecarX, rCord, rNav, smooth, hasSidecarModule
  });

  const evalDeckY = (zVal) => L.footH + L.frontH + ((L.halfD - zVal) / L.baseD) * (L.rearH - L.frontH);

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_phone_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matKey = makeMat('mat_phone_key', 'secondary_trim', {
    color: pal.key, roughness: 0.56, metalness: 0.04
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMute = makeMat('mat_phone_mute', 'secondary_trim', {
    color: pal.mute, roughness: 0.42, metalness: 0.04
  });
  const matAnswer = makeMat('mat_phone_answer', 'secondary_trim', {
    color: pal.answer, roughness: 0.42, metalness: 0.04
  });
  const matLed = makeMat('mat_phone_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_phone_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#18324D';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EXT 4028 · VOIP HD', 24, 38, w - 160);
    ctx2d.fillStyle = '#49D49D';
    ctx2d.fillText('14:08', w - 110, 38, 92);

    ctx2d.strokeStyle = '#295073';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 74, w - 36, h - 148);

    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('READY · 2 LINES', 36, 134, w - 72);
    ctx2d.fillStyle = '#AFC4D8';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('LINE 1: MAIN OFFICE', 36, 178, w - 72);
    ctx2d.fillText('LINE 2: CONFERENCE', 36, 212, w - 72);

    const tabs = ['DIR', 'HIST', 'DND', 'MENU'];
    const tabW = (w - 36) / 4;
    for (let i = 0; i < 4; i++) {
      const tx = 18 + i * tabW;
      ctx2d.fillStyle = i === 0 ? '#1E4C75' : '#14263B';
      ctx2d.fillRect(tx + 3, h - 56, tabW - 6, 40);
      ctx2d.fillStyle = '#DCEEFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(tabs[i], tx + tabW * 0.5, h - 29, tabW - 14);
    }
    ctx2d.textAlign = 'left';
  }, {
    width: 512, height: 320, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: '#4AB8FF', emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: '#4AB8FF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#4AB8FF', nightEmissiveIntensity: 1.15
  });

  const matBlfDecal = makeCanvasDecal('mat_phone_blf_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1A28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B344E';
    ctx2d.fillRect(0, 0, w, 42);
    ctx2d.fillStyle = '#DFF2FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BLF SPEED DIAL', 14, 28, w - 28);
    const rows = ['RECEPTION', 'IT DESK', 'FINANCE', 'MEETING A'];
    for (let i = 0; i < rows.length; i++) {
      const ry = 62 + i * 54;
      ctx2d.fillStyle = '#16293D';
      ctx2d.fillRect(12, ry, w - 24, 42);
      ctx2d.fillStyle = i === 1 ? '#FFB84D' : '#49D49D';
      ctx2d.beginPath();
      ctx2d.arc(28, ry + 21, 7, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#D5E6F5';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(rows[i], 46, ry + 27, w - 66);
    }
  }, {
    width: 256, height: 300, roughness: 0.18, metalness: 0.08,
    transparent: false,
    emissive: '#4AB8FF', emissiveIntensity: nightMode ? 1.05 : 0.26,
    dayEmissive: '#4AB8FF', dayEmissiveIntensity: 0.26,
    nightEmissive: '#4AB8FF', nightEmissiveIntensity: 1.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_key) matByName.mat_phone_key.color.set(p.key);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_phone_mute) matByName.mat_phone_mute.color.set(p.mute);
    if (matByName.mat_phone_answer) matByName.mat_phone_answer.color.set(p.answer);
    if (matByName.mat_phone_led) {
      matByName.mat_phone_led.color.set(lHex);
      setDayEmissive(matByName.mat_phone_led, lHex, 0.28);
      setNightEmissive(matByName.mat_phone_led, lHex, 1.45);
    }
    if (matByName.mat_phone_lcd_decal) {
      setDayEmissive(matByName.mat_phone_lcd_decal, '#4AB8FF', 0.30);
      setNightEmissive(matByName.mat_phone_lcd_decal, '#4AB8FF', 1.15);
    }
    if (matByName.mat_phone_blf_decal) {
      setDayEmissive(matByName.mat_phone_blf_decal, '#4AB8FF', 0.26);
      setNightEmissive(matByName.mat_phone_blf_decal, '#4AB8FF', 1.05);
    }
  });

  // ---- Primary Wedge Chassis & Rubber Feet ----
  const wedgePts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [-L.halfD, L.rearH]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.baseW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('phone_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.032 * S, L.footH + 0.004 * S, 0.028 * S, 0.004 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.footH * 0.5 + 0.002 * S, sz * (L.halfD - 0.026 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- Rear Service Bay, Ethernet/Power Ports, Louvers & Stand Foot ----
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.62, L.rearH * 0.52, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('phone_rear_port_bay', rearBayGeo, matRubber));
  rearBay.position.set(0, L.footH + L.rearH * 0.44, -L.halfD + 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (const [pIdx, px] of [[1, -0.042 * S], [2, -0.014 * S], [3, 0.014 * S], [4, 0.042 * S]]) {
    const port = makeMesh(`phone_rear_port_${pIdx}`, portGeo, pIdx === 4 ? matTrim : matKey);
    port.position.set(px, L.footH + L.rearH * 0.42, -L.halfD - 0.001 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.56, 0.0045 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`phone_rear_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.footH + L.rearH * 0.78 + i * 0.0075 * S, -L.halfD - 0.002 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const standFoot = markNamedPart(makeMesh('phone_rear_stand_rib', makeRoundedBox(L.baseW * 0.74, 0.016 * S, 0.022 * S, 0.005 * S, 2, L.smooth), matTrim));
  standFoot.position.set(0, L.footH + 0.008 * S, -L.halfD - 0.004 * S);
  animGroup.add(standFoot);

  // ---- Sloped Top Deck Group (Cradle Pocket, Keypad, Nav Ring, Speaker) ----
  const deckGroup = makeGroup('phone_sloped_deck');
  deckGroup.position.set(0, evalDeckY(0), 0);
  deckGroup.rotation.x = L.slopeAngle;
  animGroup.add(deckGroup);

  const cradlePocketGeo = makeRecessedPanel(L.cradleW, 0.014 * S, L.handsetLen * 0.94, 0.009 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
  const cradlePocket = markNamedPart(makeMesh('phone_cradle_pocket', cradlePocketGeo, matRubber));
  cradlePocket.position.set(L.cradleX, -0.002 * S, 0);
  deckGroup.add(cradlePocket);
  cradlePocketGeo.dispose();

  const hookPlunger = makeMesh('phone_hook_switch', makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5), matTrim);
  hookPlunger.position.set(L.cradleX, 0.004 * S, -L.halfD * 0.56);
  deckGroup.add(hookPlunger);

  // Speakerphone grille bars on front-left of keypad deck
  const spkBezel = makeMesh('phone_speaker_bezel', makeRoundedBox(0.044 * S, 0.006 * S, 0.030 * S, 0.003 * S, 1, 2.5), matRubber);
  spkBezel.position.set(L.deckX + 0.044 * S, 0.001 * S, L.halfD * 0.68);
  deckGroup.add(spkBezel);
  const spkSlatGeo = makeRoundedBox(0.036 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`phone_speaker_slat_${i + 1}`, spkSlatGeo, matTrim);
    slat.position.set(L.deckX + 0.044 * S, 0.004 * S, L.halfD * 0.68 - 0.009 * S + i * 0.006 * S);
    deckGroup.add(slat);
  }
  spkSlatGeo.dispose();

  // 4-way circular navigation ring + center OK button
  const navRingGeo = new THREE.TorusGeometry(L.rNav, 0.0048 * S, 8, 18);
  const navRing = markNamedPart(makeMesh('phone_nav_ring', navRingGeo, matTrim));
  navRing.rotation.x = Math.PI * 0.5;
  navRing.position.set(L.deckX + 0.042 * S, 0.004 * S, L.halfD * 0.16);
  deckGroup.add(navRing);
  navRingGeo.dispose();

  const navOkGeo = makeLatheProfile([[0, 0], [0.0095 * S, 0], [0.0085 * S, 0.007 * S], [0, 0.008 * S]], 12);
  const navOk = makeMesh('phone_nav_ok', navOkGeo, matKey);
  navOk.position.set(L.deckX + 0.042 * S, 0.001 * S, L.halfD * 0.16);
  deckGroup.add(navOk);
  navOkGeo.dispose();

  // 12-key numeric dialpad (3 columns x 4 rows)
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.009 * S, 0.014 * S, 0.0028 * S, 1, 2.5));
  const kpOriginX = L.deckX - 0.036 * S;
  const kpOriginZ = L.halfD * 0.12;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const kMesh = makeMesh(`phone_key_${row * 3 + col + 1}`, keyGeo, matKey);
      kMesh.position.set(kpOriginX + (1 - col) * 0.025 * S, 0.003 * S, kpOriginZ + row * 0.019 * S);
      deckGroup.add(kMesh);
    }
  }
  keyGeo.dispose();

  // Dedicated function keys: Mute (red), Hold (trim), Speaker/Answer (green)
  const fnKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.009 * S, 0.014 * S, 0.0028 * S, 1, 2.5));
  const fnDefs = [
    ['phone_fn_mute', L.deckX + 0.056 * S, L.halfD * 0.44, matMute],
    ['phone_fn_hold', L.deckX + 0.036 * S, L.halfD * 0.44, matTrim],
    ['phone_fn_answer', L.deckX + 0.016 * S, L.halfD * 0.44, matAnswer]
  ];
  for (const [fnName, fx, fz, fMat] of fnDefs) {
    const fnMesh = makeMesh(fnName, fnKeyGeo, fMat);
    fnMesh.position.set(fx, 0.003 * S, fz);
    deckGroup.add(fnMesh);
  }
  fnKeyGeo.dispose();

  // 4 LCD soft-keys directly in front of the screen mount
  const softKeyGeo = makeRoundedBox(0.022 * S, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sx = L.deckX + (1.5 - i) * (L.screenW * 0.22);
    const sk = makeMesh(`phone_softkey_${i + 1}`, softKeyGeo, matTrim);
    sk.position.set(sx, 0.002 * S, -L.halfD * 0.22);
    deckGroup.add(sk);
  }
  softKeyGeo.dispose();

  // ---- Articulated Tiltable LCD Screen (Zeroed Rest Pose) ----
  const screenPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.deckX, evalDeckY(L.screenZ) + 0.004 * S, L.screenZ], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 15] },
    defaultOpenRatio: 0.4
  }));
  const screenOff = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.34, 0, 0] });

  const screenNeck = makeMesh('phone_screen_hinge_neck', makeRoundedBox(L.screenW * 0.48, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.5), matTrim);
  screenNeck.position.set(0, 0.002 * S, 0);
  screenOff.add(screenNeck);

  const screenHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenH, L.screenD, 0.006 * S, 2, L.smooth));
  const screenHousing = markNamedPart(makeMesh('phone_screen_housing', screenHousingGeo, matBody));
  screenHousing.position.set(0, L.screenH * 0.5 + 0.008 * S, 0);
  screenOff.add(screenHousing);
  screenHousingGeo.dispose();

  const screenTrimBezel = makeMesh('phone_screen_bezel', makeRecessedPanel(L.screenW - 0.008 * S, L.screenH - 0.008 * S, 0.008 * S, 0.007 * S, 0.005 * S, 0.002 * S, { upAxis: '+z' }), matRubber);
  screenTrimBezel.position.set(0, L.screenH * 0.5 + 0.008 * S, L.screenD * 0.5 + 0.001 * S);
  screenOff.add(screenTrimBezel);

  mountSurfaceDecal('phone_lcd_screen', screenHousing, matLcdDecal, [L.screenW - 0.024 * S, L.screenH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: screenOff
  });

  const mwiLed = markNamedPart(makeMesh('phone_mwi_led_bar', makeRoundedBox(L.screenW * 0.34, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matLed, false));
  mwiLed.position.set(0, L.screenH + 0.009 * S, 0.002 * S);
  screenOff.add(mwiLed);

  // ---- Articulated Handset (Zeroed Rest Pose) ----
  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [L.cradleX, evalDeckY(L.cradleRearZ) + 0.008 * S, L.cradleRearZ], {
    role: 'handset_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: handsetLift
  }));
  const handsetOff = makeOffsetGroup(handsetPivot, 'handset_lift_offset', { rot: [-handsetLift * 0.85, 0, 0] });
  const handsetDeck = makeGroup('handset_deck_align');
  handsetDeck.rotation.x = L.slopeAngle;
  handsetOff.add(handsetDeck);

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.032 * S, 0.052 * S, 0.011 * S, 2, L.smooth));
  const earPod = markNamedPart(makeMesh('phone_handset_earcup', podGeo, matBody));
  earPod.position.set(0, 0.016 * S, 0.014 * S);
  const micPod = markNamedPart(makeMesh('phone_handset_mouthpiece', podGeo, matBody));
  micPod.position.set(0, 0.016 * S, L.handsetLen - 0.022 * S);
  handsetDeck.add(earPod, micPod);
  podGeo.dispose();

  const grillGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.014 * S, 0.004 * S], [0, 0.0045 * S]], 12);
  const earGrill = makeMesh('phone_ear_grille', grillGeo, matRubber);
  earGrill.rotation.x = Math.PI;
  earGrill.position.set(0, 0.002 * S, 0.014 * S);
  const micGrill = makeMesh('phone_mic_grille', grillGeo, matRubber);
  micGrill.rotation.x = Math.PI;
  micGrill.position.set(0, 0.002 * S, L.handsetLen - 0.022 * S);
  handsetDeck.add(earGrill, micGrill);
  grillGeo.dispose();

  const spinePts = [
    [0, 0.024 * S, 0.016 * S],
    [0, 0.038 * S, L.handsetLen * 0.28],
    [0, 0.042 * S, L.handsetLen * 0.50],
    [0, 0.038 * S, L.handsetLen * 0.72],
    [0, 0.024 * S, L.handsetLen - 0.024 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.015 * S, 0.014 * S, 0.0135 * S, 0.014 * S, 0.015 * S], 18, 10, {
    profile: 'rect', aspect: 0.72, squareness: 0.55, normalHint: [0, 1, 0], capEnds: true
  });
  const spineMesh = markNamedPart(makeMesh('phone_handset_spine', spineGeo, matBody));
  handsetDeck.add(spineMesh);
  spineGeo.dispose();

  const gripPad = makeMesh('phone_handset_grip_inlay', makeRoundedBox(0.022 * S, 0.006 * S, L.handsetLen * 0.42, 0.003 * S, 1, 2.4), matRubber);
  gripPad.position.set(0, 0.031 * S, L.handsetLen * 0.50);
  handsetDeck.add(gripPad);

  // Coiled handset cord anchored cleanly along the left (+X) flank to the rear-left cradle pivot collar
  const cordPts = [];
  const coilTurns = 7;
  const cordSamples = 42;
  const cordStartZ = 0.045 * S;
  const cordEndZ = L.cradleRearZ + 0.008 * S;
  for (let i = 0; i <= cordSamples; i++) {
    const t = i / cordSamples;
    const zPos = cordStartZ + (cordEndZ - cordStartZ) * t;
    const baseY = L.footH + 0.018 * S + t * (evalDeckY(L.cradleRearZ) - L.footH - 0.012 * S);
    const amp = Math.sin(t * Math.PI) * 0.0085 * S;
    const ang = t * coilTurns * Math.PI * 2;
    const xPos = L.baseW * 0.5 + 0.012 * S + Math.cos(ang) * amp - (t > 0.85 ? (t - 0.85) / 0.15 * (L.baseW * 0.5 - L.cradleX + 0.004 * S) : 0);
    const yPos = baseY + Math.sin(ang) * amp;
    cordPts.push([xPos, Math.max(L.footH + 0.005 * S, yPos), zPos]);
  }
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 44, 6, { profile: 'round', capEnds: true });
  const cordMesh = markNamedPart(makeMesh('phone_coiled_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const cordJack = makeMesh('phone_cord_jack_boot', makeRoundedBox(0.016 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
  cordJack.position.set(L.baseW * 0.5 + 0.004 * S, L.footH + 0.018 * S, cordStartZ);
  animGroup.add(cordJack);

  // ---- Optional BLF Attendant Sidecar Expansion Module ----
  if (hasSidecarModule) {
    const bridgeMesh = makeMesh('phone_sidecar_bridge', makeRoundedBox(L.sidecarGap + 0.020 * S, 0.024 * S, L.baseD * 0.58, 0.004 * S, 1, 2.5), matTrim);
    bridgeMesh.position.set(-(L.baseW * 0.5 + L.sidecarGap * 0.5), L.footH + 0.024 * S, 0);
    animGroup.add(bridgeMesh);

    const scGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.sidecarW, 0.007 * S, {
      axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const scMesh = markNamedPart(makeMesh('phone_sidecar_chassis', scGeo, matBody));
    scMesh.position.set(L.sidecarX, L.footH, 0);
    animGroup.add(scMesh);
    scGeo.dispose();

    const scFootGeo = makeRoundedBox(0.026 * S, L.footH + 0.004 * S, 0.026 * S, 0.004 * S, 1, L.smooth);
    for (const sz of [-1, 1]) {
      const sFoot = makeMesh(`phone_sidecar_foot_${sz > 0 ? 'f' : 'b'}`, scFootGeo, matRubber);
      sFoot.position.set(L.sidecarX, L.footH * 0.5 + 0.002 * S, sz * (L.halfD - 0.026 * S));
      animGroup.add(sFoot);
    }
    scFootGeo.dispose();

    const scDeck = makeGroup('phone_sidecar_deck');
    scDeck.position.set(L.sidecarX, evalDeckY(0), 0);
    scDeck.rotation.x = L.slopeAngle;
    animGroup.add(scDeck);

    const blfPlate = markNamedPart(makeMesh('phone_blf_plate', makeRoundedBox(L.sidecarW * 0.72, 0.006 * S, L.baseD * 0.76, 0.002 * S, 1, 2.5), matRubber));
    blfPlate.position.set(0.008 * S, 0.001 * S, 0);
    scDeck.add(blfPlate);

    mountSurfaceDecal('phone_blf_screen', blfPlate, matBlfDecal, [L.sidecarW * 0.64, L.baseD * 0.70], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: scDeck
    });

    const blfBtnGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    const blfLedGeo = makeRoundedBox(0.004 * S, 0.005 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
      const bz = -L.baseD * 0.22 + i * 0.036 * S;
      const btn = makeMesh(`phone_blf_btn_${i + 1}`, blfBtnGeo, matKey);
      btn.position.set(-L.sidecarW * 0.36, 0.003 * S, bz);
      const bLed = makeMesh(`phone_blf_led_${i + 1}`, blfLedGeo, i === 1 ? matLed : matAnswer, false);
      bLed.position.set(-L.sidecarW * 0.25, 0.004 * S, bz);
      scDeck.add(btn, bLed);
    }
    blfBtnGeo.dispose();
    blfLedGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [L.deckX, evalDeckY(L.screenZ) + L.screenH + 0.02 * S, L.screenZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-(L.baseW * 0.5 + (hasSidecarModule ? L.sidecarW + L.sidecarGap : 0)), L.footH + 0.028 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_office_phone_main',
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