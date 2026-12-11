// Asset: office_desk_phone | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Unified vinyl_chibi Studio Quality
// Primary: Sloped VoIP console + hinged LCD + sculpted handset & coiled cord | Optional BLF expansion module

export const meta = {
  id: 'office_desk_phone',
  name: 'Office Desk Phone',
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
  affordances: ['placeable_surface', 'interactive_comm', 'hinged_screen', 'liftable_handset', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'phone', 'voip', 'communications', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Handset cradle bay for resting the handset or small desk tokens',
    top_stack: 'Top rim of the hinged VoIP display bezel for status flags or webcam clips',
    slot_1: 'Rear-right headset and auxiliary port anchor for wired office accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'slate_graphite',
      options: ['slate_graphite', 'ivory_studio', 'executive_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.30,
      step: 0.02
    },
    hasExpansionModule: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Slate VoIP Executive',
      values: { colorway: 'slate_graphite', accentColor: '', consoleWidth: 0.24, hasExpansionModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Desk Phone',
      values: { colorway: 'ivory_studio', accentColor: '', consoleWidth: 0.20, hasExpansionModule: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Reception Console',
      values: { colorway: 'executive_silver', accentColor: '', consoleWidth: 0.30, hasExpansionModule: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Active Call',
      values: { colorway: 'slate_graphite', accentColor: '#00E5FF', consoleWidth: 0.26, hasExpansionModule: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Ivory Active',
      values: { colorway: 'ivory_studio', accentColor: '#3FB950', consoleWidth: 0.22, hasExpansionModule: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_ergonomic_desk',
    'dual_monitor_workstation',
    'conference_speakerphone',
    'wireless_office_headset'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['slate_graphite', 'ivory_studio', 'executive_silver'], 'slate_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.20, 0.30, 0.24);
  const hasExpansionModule = options.hasExpansionModule !== undefined ? Boolean(options.hasExpansionModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasExpansionModule, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    slate_graphite:   { body: '#3B424D', dark: '#232830', key: '#505968', metal: '#B8C4D0', led: '#00E5FF', screenBg: '#0E2233' },
    ivory_studio:     { body: '#E5DFD3', dark: '#4A4E57', key: '#CFC8BA', metal: '#C6CED6', led: '#3FB950', screenBg: '#102937' },
    executive_silver: { body: '#A8B2BE', dark: '#2B313B', key: '#434B57', metal: '#D4A24C', led: '#FF9E2C', screenBg: '#122238' }
  };
  const pal = PALETTES[colorway] || PALETTES.slate_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const baseW = consoleWidth * S;
  const baseD = 0.21 * S;
  const footH = 0.011 * S;
  const frontH = 0.028 * S;
  const rearH = 0.092 * S;
  const deckSlopeRad = Math.atan2(rearH - frontH, baseD * 0.86);
  const cradleX = -baseW * 0.31;
  const rightZoneX = baseW * 0.145;
  const rightZoneW = baseW * 0.59;
  const screenW = rightZoneW * 0.96;
  const screenH = 0.088 * S;
  const screenThick = 0.015 * S;
  const hingeY = footH + rearH - 0.008 * S;
  const hingeZ = -baseD * 0.34;
  const handsetLen = baseD * 0.94;
  const rEarCup = 0.028 * S;
  const rCord = 0.0042 * S;
  const expW = 0.088 * S;
  const expGap = 0.008 * S;
  const expX = baseW * 0.5 + expGap + expW * 0.5;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseD, footH, frontH, rearH, deckSlopeRad,
    cradleX, rightZoneX, rightZoneW, screenW, screenH, screenThick,
    hingeY, hingeZ, handsetLen, rEarCup, rCord, expW, expGap, expX,
    hasExpansionModule: hasExpansionModule ? 1 : 0, smoothness
  });

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_phone_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matKey = makeMat('mat_phone_key', 'secondary_trim', {
    color: pal.key, roughness: 0.56, metalness: 0.03
  });
  const matMetal = makeMat('mat_phone_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matLed = makeMat('mat_phone_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_phone_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B3A57';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('10:42 AM', 18, 32, 160);
    ctx2d.fillStyle = '#5EEAD4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EXT 4082 · HD', w - 185, 31, 170);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('INCOMING CALL', 24, 108, w - 48);
    ctx2d.fillStyle = '#93C5FD';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('Ops Desk · +60 3-8000-4082', 24, 146, w - 48);

    const pills = ['ANSWER', 'HOLD', 'XFER', 'MUTE'];
    const pillW = (w - 50) / 4;
    for (let i = 0; i < pills.length; i++) {
      const px = 16 + i * (pillW + 6);
      ctx2d.fillStyle = i === 0 ? '#16A34A' : '#244666';
      ctx2d.fillRect(px, h - 54, pillW, 38);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(pills[i], px + 12, h - 28, pillW - 20);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_phone_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OP-VOIP 4080 PRO', 16, 36, w - 32);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('PoE 48V · LAN / PC · CE', 16, 66, w - 32);
    ctx2d.fillText('S/N: OP3D-2026-8841', 16, 94, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.slate_graphite;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_dark) matByName.mat_phone_dark.color.set(p.dark);
    if (matByName.mat_phone_key) matByName.mat_phone_key.color.set(p.key);
    if (matByName.mat_phone_metal) matByName.mat_phone_metal.color.set(p.metal);
    if (matByName.mat_phone_led) {
      matByName.mat_phone_led.color.set(gHex);
      setDayEmissive(matByName.mat_phone_led, gHex, 0.24);
      setNightEmissive(matByName.mat_phone_led, gHex, 1.45);
    }
    if (matByName.mat_phone_screen_decal) {
      setDayEmissive(matByName.mat_phone_screen_decal, '#38BDF8', 0.22);
      setNightEmissive(matByName.mat_phone_screen_decal, gHex, 1.10);
    }
  });

  // Helper to evaluate sloped top deck Y at any local Z
  const evalDeckY = (zVal) => {
    const t = clamp((L.baseD * 0.46 - zVal) / (L.baseD * 0.86), 0, 1, 0.5);
    return L.footH + L.frontH + t * (L.rearH - L.frontH);
  };

  // 1. Primary Console Wedge Body (axis: 'x' maps 2D (u, v) -> 3D (x, v, u), so +u = +Z front)
  const wedgePts = [
    [-L.baseD * 0.48, L.footH + 0.010 * S],
    [-L.baseD * 0.48, L.footH + L.rearH],
    [-L.baseD * 0.36, L.footH + L.rearH + 0.006 * S],
    [L.baseD * 0.46, L.footH + L.frontH],
    [L.baseD * 0.50, L.footH + 0.012 * S],
    [L.baseD * 0.44, L.footH],
    [-L.baseD * 0.42, L.footH]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.baseW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const bodyMesh = markNamedPart(makeMesh('phone_console_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Non-Slip Rubber Corner Feet & Rear Angled Kickstand Arch
  const footGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, L.footH * 0.65], [0.014 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const standSpanX = L.baseW * 0.34;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `phone_kickstand_leg_${tag}`,
      [sgn * standSpanX, L.footH + 0.006 * S, -L.baseD * 0.44],
      [sgn * standSpanX, L.footH + L.rearH * 0.72, -L.baseD * 0.46],
      0.0075 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
    );
  }
  makeStrutBetween(
    'phone_kickstand_bar',
    [-standSpanX, L.footH + 0.014 * S, -L.baseD * 0.44],
    [standSpanX, L.footH + 0.014 * S, -L.baseD * 0.44],
    0.0065 * S, matMetal, { parent: animGroup, embed: 0.006 * S }
  );

  // 3. Back 3/4 Polish: Recessed Rear I/O Port Bay, Ports, Louver Vents & Spec Plate
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.56, L.rearH * 0.46, 0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('phone_rear_io_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.footH + L.rearH * 0.38, -L.baseD * 0.48 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portGeo = makeRoundedBox(0.014 * S, 0.013 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  for (let pi = 0; pi < 4; pi++) {
    const px = (-0.036 + pi * 0.024) * S;
    const port = makeMesh(`phone_rear_port_${pi + 1}`, portGeo, pi === 3 ? matMetal : matKey);
    port.position.set(px, L.footH + L.rearH * 0.38, -L.baseD * 0.48 - 0.004 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const ventGeo = makeRoundedBox(L.baseW * 0.48, 0.0035 * S, 0.006 * S, 0.0012 * S, 1, 2.6);
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`phone_rear_vent_${vi + 1}`, ventGeo, matDark);
    vent.position.set(0, L.footH + L.rearH * (0.68 + vi * 0.085), -L.baseD * 0.48 - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('phone_rear_spec_plate', bodyMesh, matRearPlateDecal, [L.baseW * 0.34, 0.026 * S], {
    face: '-z', offsetUV: [0, -0.028 * S], surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 4. Sloped Top Deck Group (Cradle + Keypad + Navigation Cluster)
  const deckMidZ = 0.022 * S;
  const deckGroup = makeGroup('phone_top_deck_group');
  deckGroup.position.set(0, evalDeckY(deckMidZ), deckMidZ);
  deckGroup.rotation.x = L.deckSlopeRad;
  animGroup.add(deckGroup);

  // 4a. Left Handset Cradle Bay, Hookswitch & Speakerphone Grille
  const cradleBayGeo = makeRecessedPanel(L.baseW * 0.28, 0.016 * S, L.baseD * 0.78, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const cradleBay = markNamedPart(makeMesh('phone_cradle_bay', cradleBayGeo, matDark));
  cradleBay.position.set(L.cradleX, -0.004 * S, -0.012 * S);
  deckGroup.add(cradleBay);
  cradleBayGeo.dispose();

  const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.22, 0.012 * S, 0.020 * S, 0.004 * S, 2, L.smoothness));
  for (const [pTag, pz] of [['top', -L.baseD * 0.33], ['bot', L.baseD * 0.24]]) {
    const pocket = makeMesh(`phone_cradle_stop_${pTag}`, pocketGeo, matBody);
    pocket.position.set(L.cradleX, 0.003 * S, pz);
    deckGroup.add(pocket);
  }
  pocketGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const hookSwitch = markNamedPart(makeMesh('phone_hookswitch', hookGeo, matMetal));
  hookSwitch.position.set(L.cradleX, 0.004 * S + openAmount * 0.004 * S, -L.baseD * 0.20);
  deckGroup.add(hookSwitch);
  hookGeo.dispose();

  const grilleGeo = makeRoundedBox(L.baseW * 0.20, 0.004 * S, 0.004 * S, 0.0012 * S, 1, 2.6);
  for (let gi = 0; gi < 4; gi++) {
    const bar = makeMesh(`phone_speaker_bar_${gi + 1}`, grilleGeo, matKey);
    bar.position.set(L.cradleX, 0.001 * S, (0.015 + gi * 0.011) * S);
    deckGroup.add(bar);
  }
  grilleGeo.dispose();

  // 4b. Right Keypad Recessed Bay, 4-Way Nav Ring, 12-Key Dial Pad & Function Keys
  const keypadBayGeo = makeRecessedPanel(L.rightZoneW, 0.012 * S, L.baseD * 0.56, 0.007 * S, 0.006 * S, 0.0025 * S, { upAxis: '+y' });
  const keypadBay = markNamedPart(makeMesh('phone_keypad_bay', keypadBayGeo, matDark));
  keypadBay.position.set(L.rightZoneX, -0.003 * S, 0.018 * S);
  deckGroup.add(keypadBay);
  keypadBayGeo.dispose();

  const rNavRing = 0.018 * S;
  const navRing = markNamedPart(makeMesh('phone_nav_ring', new THREE.TorusGeometry(rNavRing, 0.0048 * S, 8, 18), matMetal));
  navRing.rotation.x = Math.PI * 0.5;
  navRing.position.set(L.rightZoneX - L.rightZoneW * 0.22, 0.0045 * S, -0.012 * S);
  const navOkGeo = makeLatheProfile([[0, 0], [0.0095 * S, 0], [0.0095 * S, 0.0065 * S], [0.0075 * S, 0.008 * S], [0, 0.008 * S]], 10);
  const navOk = makeMesh('phone_nav_ok', navOkGeo, matKey);
  navOk.position.set(L.rightZoneX - L.rightZoneW * 0.22, 0.001 * S, -0.012 * S);
  deckGroup.add(navRing, navOk);
  navOkGeo.dispose();

  const funcKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.008 * S, 0.010 * S, 0.0025 * S, 1, 2.5));
  for (let fi = 0; fi < 4; fi++) {
    const col = fi % 2;
    const row = Math.floor(fi / 2);
    const fk = makeMesh(`phone_func_key_${fi + 1}`, funcKeyGeo, fi === 0 ? matLed : matKey, fi !== 0);
    fk.position.set(
      L.rightZoneX + L.rightZoneW * (0.08 + col * 0.22),
      0.003 * S,
      (-0.022 + row * 0.018) * S
    );
    deckGroup.add(fk);
  }
  funcKeyGeo.dispose();

  const dialKeyW = (L.rightZoneW - 0.036 * S) / 3.4;
  const dialKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(dialKeyW, 0.009 * S, 0.0115 * S, 0.0028 * S, 1, 2.5));
  const dialStartX = L.rightZoneX - dialKeyW * 1.18;
  const dialStartZ = 0.014 * S;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const kIdx = r * 3 + c + 1;
      const keyMesh = makeMesh(`phone_dial_key_${kIdx}`, dialKeyGeo, matKey);
      keyMesh.position.set(dialStartX + c * (dialKeyW * 1.18), 0.0035 * S, dialStartZ + r * 0.0155 * S);
      deckGroup.add(keyMesh);
    }
  }
  dialKeyGeo.dispose();

  // 5. Hinged Tiltable VoIP LCD Screen (Mandatory hinge_mechanism lid_pivot at rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.rightZoneX, L.hingeY, L.hingeZ], {
    role: 'screen_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-0.22 - openAmount * 0.56, 0, 0] });

  const hingePinGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`phone_screen_hinge_${sgn > 0 ? 'l' : 'r'}`, hingePinGeo, matMetal);
    knuckle.position.set(sgn * (L.screenW * 0.30), 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingePinGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.screenW, L.screenH, L.screenThick, 0.009 * S, 0.0045 * S, 0.003 * S, { upAxis: '+z' }));
  const bezelMesh = markNamedPart(makeMesh('phone_screen_bezel', bezelGeo, matDark));
  bezelMesh.position.set(0, L.screenH * 0.5 + 0.006 * S, 0.002 * S);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  const screenBacking = makeMesh('phone_screen_backing', makeRoundedBox(L.screenW - 0.016 * S, L.screenH - 0.022 * S, 0.003 * S, 0.001 * S, 1, 2.6), matDark, false);
  screenBacking.position.set(0, L.screenH * 0.5 + 0.004 * S, L.screenThick * 0.5 - 0.004 * S);
  lidOffset.add(screenBacking);

  mountSurfaceDecal('phone_lcd_display', screenBacking, matScreenDecal, [L.screenW - 0.020 * S, L.screenH - 0.026 * S], {
    face: '+z', surfaceOffset: 0.0022 * S, parent: lidOffset
  });

  const lensGeo = makeRoundedBox(L.screenW - 0.015 * S, L.screenH - 0.020 * S, 0.0022 * S, 0.001 * S, 1, 2.8);
  const lensMesh = makeMesh('phone_screen_glass', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.screenH * 0.5 + 0.004 * S, L.screenThick * 0.5 + 0.0015 * S);
  lidOffset.add(lensMesh);
  lensGeo.dispose();

  const mwiLedGeo = makeRoundedBox(L.screenW * 0.34, 0.0055 * S, 0.007 * S, 0.002 * S, 1, 2.6);
  const mwiLed = markNamedPart(makeMesh('phone_mwi_led_bar', mwiLedGeo, matLed, false));
  mwiLed.position.set(0, L.screenH + 0.0055 * S, 0.0045 * S);
  lidOffset.add(mwiLed);
  mwiLedGeo.dispose();

  const softKeyGeo = makeRoundedBox(0.016 * S, 0.0055 * S, 0.006 * S, 0.0018 * S, 1, 2.6);
  for (let si = 0; si < 4; si++) {
    const sx = (-0.34 + si * 0.227) * L.screenW;
    const sk = makeMesh(`phone_softkey_${si + 1}`, softKeyGeo, matMetal);
    sk.position.set(sx, 0.012 * S, L.screenThick * 0.5 + 0.001 * S);
    lidOffset.add(sk);
  }
  softKeyGeo.dispose();

  // 6. Sculpted Handset (Articulated Lift Pivot + Ergonomic Arch + Earpiece/Mouthpiece)
  const hsPivotY = evalDeckY(0.012 * S) + 0.018 * S;
  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [L.cradleX, hsPivotY, 0.012 * S], {
    role: 'handset_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 0], z: [-14, 14] },
    defaultOpenRatio: openAmount
  }));
  const liftY = openAmount * 0.032 * S;
  const liftZ = openAmount * 0.014 * S;
  const liftRotX = -openAmount * 0.34;
  const liftRotZ = openAmount * 0.08;
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_lift_offset', {
    rot: [L.deckSlopeRad + liftRotX, 0, liftRotZ],
    pos: [0, liftY, liftZ]
  });

  const spinePts = [
    [0, 0.006 * S, -L.handsetLen * 0.36],
    [0, 0.025 * S, -L.handsetLen * 0.16],
    [0, 0.028 * S, 0],
    [0, 0.024 * S, L.handsetLen * 0.16],
    [0, 0.005 * S, L.handsetLen * 0.36]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.014 * S, 0.012 * S, 0.0115 * S, 0.012 * S, 0.014 * S], 18, 10, {
    profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
  });
  const handsetSpine = markNamedPart(makeMesh('phone_handset_spine', spineGeo, matBody));
  handsetOffset.add(handsetSpine);
  spineGeo.dispose();

  const spineTrimGeo = makeTaperedTube(
    spinePts.map(([px, py, pz]) => [px, py + 0.0085 * S, pz]),
    [0.004 * S, 0.005 * S, 0.005 * S, 0.005 * S, 0.004 * S], 14, 6
  );
  const spineTrim = makeMesh('phone_handset_trim', spineTrimGeo, matMetal);
  handsetOffset.add(spineTrim);
  spineTrimGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [L.rEarCup * 0.86, 0], [L.rEarCup, 0.008 * S],
    [L.rEarCup * 0.94, 0.020 * S], [L.rEarCup * 0.62, 0.028 * S], [0, 0.030 * S]
  ], 14);
  const meshDiscGeo = makeLatheProfile([[0, 0], [L.rEarCup * 0.66, 0], [L.rEarCup * 0.64, 0.003 * S], [0, 0.003 * S]], 12);

  for (const [cTag, cz] of [['ear', -L.handsetLen * 0.37], ['mouth', L.handsetLen * 0.37]]) {
    const cup = markNamedPart(makeMesh(`phone_handset_${cTag}`, cupGeo, matBody));
    cup.position.set(0, -0.004 * S, cz);
    const disc = makeMesh(`phone_handset_${cTag}_grille`, meshDiscGeo, matDark);
    disc.position.set(0, -0.0055 * S, cz);
    handsetOffset.add(cup, disc);
  }
  cupGeo.dispose();
  meshDiscGeo.dispose();

  // 7. Coiled Helical Handset Cord (Bridges console left side to lifted handset mouthpiece)
  const cordStart = [-L.baseW * 0.49, L.footH + 0.018 * S, 0.025 * S];
  const cordEnd = [
    L.cradleX - 0.006 * S,
    hsPivotY + liftY - Math.sin(L.deckSlopeRad + liftRotX) * (L.handsetLen * 0.42),
    0.012 * S + liftZ + Math.cos(L.deckSlopeRad + liftRotX) * (L.handsetLen * 0.42)
  ];
  const cordPts = [];
  const coilTurns = 7;
  const coilSteps = 44;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const bx = cordStart[0] + (cordEnd[0] - cordStart[0]) * t - Math.sin(t * Math.PI) * 0.028 * S;
    const by = cordStart[1] + (cordEnd[1] - cordStart[1]) * t - Math.sin(t * Math.PI) * 0.006 * S;
    const bz = cordStart[2] + (cordEnd[2] - cordStart[2]) * t + Math.sin(t * Math.PI) * 0.022 * S;
    const env = Math.sin(t * Math.PI);
    const ang = t * coilTurns * Math.PI * 2;
    const rHelix = 0.0085 * S * env;
    cordPts.push([bx + Math.cos(ang) * rHelix, by + Math.sin(ang) * rHelix, bz]);
  }
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 48, 6);
  const cordMesh = markNamedPart(makeMesh('phone_coiled_cord', cordGeo, matDark));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const bootGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const bootBase = makeMesh('phone_cord_boot_base', bootGeo, matDark);
  bootBase.position.set(cordStart[0] + 0.004 * S, cordStart[1], cordStart[2]);
  const bootHs = makeMesh('phone_cord_boot_handset', bootGeo, matDark);
  bootHs.position.set(0, 0.004 * S, L.handsetLen * 0.44);
  animGroup.add(bootBase);
  handsetOffset.add(bootHs);
  bootGeo.dispose();

  // 8. Optional Right-Side BLF Speed-Dial Expansion Module (Structure Knob)
  if (hasExpansionModule) {
    const expWedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.expW, 0.006 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const expBody = markNamedPart(makeMesh('phone_expansion_body', expWedgeGeo, matBody));
    expBody.position.set(L.expX, 0, 0);
    animGroup.add(expBody);
    expWedgeGeo.dispose();

    for (const bz of [-L.baseD * 0.24, L.baseD * 0.22]) {
      makeStrutBetween(
        `phone_expansion_bridge_${bz > 0 ? 'f' : 'b'}`,
        [L.baseW * 0.46, L.footH + 0.022 * S, bz],
        [L.expX - L.expW * 0.44, L.footH + 0.022 * S, bz],
        0.007 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
      );
    }

    const expFootGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.013 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]], 8);
    for (const sz of [-1, 1]) {
      const ef = makeMesh(`phone_exp_foot_${sz > 0 ? 'f' : 'b'}`, expFootGeo, matDark);
      ef.position.set(L.expX, 0, sz * L.baseD * 0.36);
      animGroup.add(ef);
    }
    expFootGeo.dispose();

    const expBayGeo = makeRecessedPanel(L.expW * 0.84, 0.012 * S, L.baseD * 0.74, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
    const expBay = makeMesh('phone_expansion_bay', expBayGeo, matDark);
    expBay.position.set(L.expX, -0.003 * S, -0.008 * S);
    deckGroup.add(expBay);
    expBayGeo.dispose();

    const blfKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5));
    const blfLedGeo = makeRoundedBox(0.004 * S, 0.005 * S, 0.004 * S, 0.001 * S, 1, 2.6);
    for (let r = 0; r < 5; r++) {
      const kz = (-0.060 + r * 0.024) * S;
      for (const [cIdx, sgn] of [[1, -1], [2, 1]]) {
        const bk = makeMesh(`phone_blf_key_${r + 1}_${cIdx}`, blfKeyGeo, matKey);
        bk.position.set(L.expX + sgn * 0.019 * S, 0.003 * S, kz);
        deckGroup.add(bk);
      }
      const led = makeMesh(`phone_blf_led_${r + 1}`, blfLedGeo, r < 3 ? matLed : matMetal, r >= 3);
      led.position.set(L.expX, 0.0035 * S, kz);
      deckGroup.add(led);
    }
    blfKeyGeo.dispose();
    blfLedGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.cradleX, evalDeckY(0) + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.screenH + 0.012 * S, 0.002 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.25, L.footH + L.rearH * 0.38, -L.baseD * 0.49], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(bodyMesh, { name: 'col_phone_console', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(bezelMesh, { name: 'col_phone_screen', type: 'box', parentNode: lidOffset, layer: 'prop' });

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