// Asset: wall_computer_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted retro-industrial computer terminal with recessed CRT, sliding keyboard tray,
// hinged diagnostic tape bay, side breaker lever, and modular comms/beacon hardware.

export const meta = {
  id: 'wall_computer_terminal',
  name: 'Wall Computer Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_console', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'terminal', 'computer', 'wall_mount', 'scifi', 'console', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed left diagnostic bay for data cartridges, keycards, or status VFX',
    top_stack: 'Flat top chassis deck for stacking small props, folders, or beacons',
    slot_1: 'Right corner of the sliding keyboard tray for keycards, disks, or small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_beige',
      options: ['retro_beige', 'industrial_slate', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_comms',
      options: ['full_comms', 'beacon_only', 'handset_only', 'minimal']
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
      label: 'Retro Lab Terminal',
      values: { colorway: 'retro_beige', accentColor: '', terminalWidth: 0.68, accessoryKit: 'full_comms', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Keypad',
      values: { colorway: 'industrial_slate', accentColor: '', terminalWidth: 0.54, accessoryKit: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Command Console',
      values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', terminalWidth: 0.86, accessoryKit: 'full_comms', openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Cyber Terminal',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', terminalWidth: 0.72, accessoryKit: 'beacon_only', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Comms Relay Station',
      values: { colorway: 'retro_beige', accentColor: '#3FB950', terminalWidth: 0.64, accessoryKit: 'handset_only', openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_data_cartridge',
    'wall_cable_conduit_kit',
    'industrial_keycard_scanner',
    'magnetic_tape_server_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_beige', 'industrial_slate', 'cyber_obsidian'], 'retro_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalWidth = clamp(options.terminalWidth, 0.54, 0.86, 0.68);
  const accessoryKit = pick(options.accessoryKit, ['full_comms', 'beacon_only', 'handset_only', 'minimal'], 'full_comms');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalWidth, accessoryKit, openAmount, nightMode, scale: scaleVal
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
    retro_beige:      { body: '#D9CEB8', trim: '#525964', dark: '#363C45', metal: '#9AA5B1', keycap: '#EFE7D6', grip: '#C93B4B', screen: '#3FB950', beacon: '#FF9E2C' },
    industrial_slate: { body: '#6D7885', trim: '#3D444E', dark: '#2A3038', metal: '#B8C4D0', keycap: '#D8DDE3', grip: '#E07A2F', screen: '#FF9E2C', beacon: '#FF4B3E' },
    cyber_obsidian:   { body: '#3B4250', trim: '#252A34', dark: '#1B1F27', metal: '#8C9AB0', keycap: '#4E5869', grip: '#FF3B6B', screen: '#00E5FF', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_beige;
  const accentHex = resolveHex(accentColor, pal.screen);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const hasHandset = accessoryKit === 'full_comms' || accessoryKit === 'handset_only';
  const hasBeacon = accessoryKit === 'full_comms' || accessoryKit === 'beacon_only';
  const hasConduits = accessoryKit === 'full_comms' || accessoryKit === 'beacon_only';

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const bodyW = terminalWidth * S;
  const backPlateW = bodyW + 0.08 * S;
  const backPlateH = 0.94 * S;
  const backPlateD = 0.042 * S;
  const upperW = bodyW;
  const upperH = 0.48 * S;
  const upperD = 0.29 * S;
  const upperCenterY = 0.20 * S;
  const upperTopY = upperCenterY + upperH * 0.5;
  const lowerW = bodyW * 0.96;
  const lowerH = 0.34 * S;
  const lowerD = 0.25 * S;
  const lowerCenterY = upperCenterY - upperH * 0.5 - lowerH * 0.5 + 0.018 * S;
  const lowerBotY = lowerCenterY - lowerH * 0.5;
  const screenW = upperW * 0.78;
  const screenH = upperH * 0.70;
  const screenBezelD = 0.062 * S;
  const screenZ = backPlateD + upperD - 0.012 * S;
  const bayW = lowerW * 0.44;
  const bayH = lowerH * 0.62;
  const bayD = 0.11 * S;
  const bayCenterX = -lowerW * 0.23;
  const bayCenterY = lowerCenterY + 0.032 * S;
  const bayFrontZ = backPlateD + lowerD;
  const bayBackZ = bayFrontZ - bayD;
  const drawerW = lowerW * 0.84;
  const drawerH = 0.056 * S;
  const drawerD = 0.21 * S;
  const drawerY = lowerBotY + 0.058 * S;
  const drawerSlideMax = 0.20 * S;
  const rDial = 0.028 * S;
  const rReel = 0.036 * S;
  const rLed = 0.009 * S;
  const rTrackball = 0.018 * S;
  const rBeacon = 0.036 * S;
  const rPipe = 0.016 * S;

  const L = strictLayout({
    S, smooth, bodyW, backPlateW, backPlateH, backPlateD,
    upperW, upperH, upperD, upperCenterY, upperTopY,
    lowerW, lowerH, lowerD, lowerCenterY, lowerBotY,
    screenW, screenH, screenBezelD, screenZ,
    bayW, bayH, bayD, bayCenterX, bayCenterY, bayFrontZ, bayBackZ,
    drawerW, drawerH, drawerD, drawerY, drawerSlideMax,
    rDial, rReel, rLed, rTrackball, rBeacon, rPipe
  });

  const matBody = makeMat('mat_term_body', 'primary_surface', {
    color: pal.body, roughness: 0.66, metalness: 0.06,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_term_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.12,
    microKind: 'rubber'
  });
  const matDark = makeMat('mat_term_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.78, metalness: 0.08,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_term_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matKeycap = makeMat('mat_term_keycap', 'cloth_accent', {
    color: pal.keycap, roughness: 0.52, metalness: 0.04
  });
  const matGrip = makeMat('mat_term_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#AEE8F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_term_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.45,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_term_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_term_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091412';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx2d.lineWidth = 2;
    for (let y = 12; y < h; y += 12) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(26, 26, w - 52, 42);
    ctx2d.fillStyle = '#07100E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SYS.OP // WALL-TERM 04', 40, 56, w - 88);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('> CORE LINK: ONLINE', 38, 108, w - 76);
    ctx2d.fillText('> BUS TEMP : 34.2 C', 38, 140, w - 76);
    ctx2d.fillText('> TAPE DRV : READY', 38, 172, w - 76);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(38, 198, w - 76, 86);
    ctx2d.beginPath();
    for (let i = 0; i <= 24; i++) {
      const px = 46 + (i / 24) * (w - 92);
      const py = 241 + Math.sin(i * 0.9) * 24 * (i % 3 === 0 ? 1.15 : 0.7);
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    for (let b = 0; b < 6; b++) {
      const bh = 22 + ((b * 17) % 34);
      ctx2d.fillStyle = b === 5 ? '#FF9E2C' : accentHex;
      ctx2d.fillRect(42 + b * 68, h - 34 - bh, 48, bh);
    }
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05,
    transparent: false,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.42,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_term_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i + 14 - h * 0.5, h);
      ctx2d.lineTo(i - h * 0.5, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(14, 18, w - 28, h - 36);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 18, w - 28, h - 36);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('UNIT MK-IV // 240V', 26, h * 0.62, w - 52);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_beige;
    const aHex = rHex(applied.accentColor, p.screen);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_term_body) matByName.mat_term_body.color.set(p.body);
    if (matByName.mat_term_trim) matByName.mat_term_trim.color.set(p.trim);
    if (matByName.mat_term_dark) matByName.mat_term_dark.color.set(p.dark);
    if (matByName.mat_term_metal) matByName.mat_term_metal.color.set(p.metal);
    if (matByName.mat_term_keycap) matByName.mat_term_keycap.color.set(p.keycap);
    if (matByName.mat_term_grip) matByName.mat_term_grip.color.set(p.grip);
    if (matByName.mat_term_core) {
      matByName.mat_term_core.color.set(aHex);
      setDayEmissive(matByName.mat_term_core, aHex, 0.45);
      setNightEmissive(matByName.mat_term_core, aHex, 1.45);
    }
    if (matByName.mat_term_beacon) {
      matByName.mat_term_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_term_beacon, bHex, 0.35);
      setNightEmissive(matByName.mat_term_beacon, bHex, 1.55);
    }
    if (matByName.mat_term_screen_decal) {
      setDayEmissive(matByName.mat_term_screen_decal, aHex, 0.42);
      setNightEmissive(matByName.mat_term_screen_decal, aHex, 1.15);
    }
  });

  // --- Primary Massing: Wall Backplate & Rear Service Box ---
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.016 * S, 2, L.smooth));
  const backPlate = markNamedPart(makeMesh('wall_mount_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, 0.01 * S, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rearServiceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backPlateW * 0.62, L.backPlateH * 0.36, 0.024 * S, 0.008 * S, 1, 2.8));
  const rearService = makeMesh('rear_service_plate', rearServiceGeo, matDark);
  rearService.position.set(0, 0.02 * S, 0.014 * S);
  animGroup.add(rearService);
  rearServiceGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.020 * S, 6));
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.backPlateW * 0.5 - 0.032 * S), 0.01 * S + sy * (L.backPlateH * 0.5 - 0.036 * S), L.backPlateD + 0.006 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // --- Upper CRT Display Housing & Recessed Screen ---
  const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.028 * S, { segments: 2, smoothness: L.smooth, taper: 0.96 });
  const upperBody = markNamedPart(makeMesh('upper_crt_housing', upperGeo, matBody));
  upperBody.position.set(0, L.upperCenterY, L.backPlateD + L.upperD * 0.5 - 0.010 * S);
  animGroup.add(upperBody);
  upperGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.screenW, L.screenH, L.screenBezelD, 0.032 * S, 0.038 * S, 0.012 * S, { face: '+z' }));
  const screenBezel = markNamedPart(makeMesh('crt_screen_bezel', bezelGeo, matDark));
  screenBezel.position.set(0, L.upperCenterY + 0.008 * S, L.screenZ - L.screenBezelD * 0.25);
  animGroup.add(screenBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('crt_display_screen', screenBezel, matScreenDecal, [L.screenW - 0.068 * S, L.screenH - 0.068 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.034 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW - 0.062 * S, L.screenH - 0.062 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const screenGlass = markNamedPart(makeMesh('crt_screen_glass', glassGeo, matGlass, false));
  screenGlass.position.set(0, L.upperCenterY + 0.008 * S, L.screenZ + L.screenBezelD * 0.14);
  animGroup.add(screenGlass);
  glassGeo.dispose();

  const hoodPts = [
    [-L.upperW * 0.44, 0.0],
    [L.upperW * 0.44, 0.0],
    [L.upperW * 0.48, 0.036 * S],
    [-L.upperW * 0.48, 0.036 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.11 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const sunHood = markNamedPart(makeMesh('crt_sun_hood', hoodGeo, matTrim));
  sunHood.position.set(0, L.upperTopY - 0.038 * S, L.screenZ + 0.025 * S);
  animGroup.add(sunHood);
  hoodGeo.dispose();

  // Top Heat-Sink Cooling Fins (Top-Down & Back-3/4 Polish)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, L.upperD * 0.62, 0.004 * S, 1, 2.5));
  const finCount = 5;
  for (let i = 0; i < finCount; i++) {
    const fx = ((i - (finCount - 1) * 0.5) / finCount) * (L.upperW * 0.64);
    const fin = makeMesh(`top_cooling_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(fx, L.upperTopY + 0.006 * S, L.backPlateD + L.upperD * 0.45);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Status LED Strip beneath CRT
  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  for (let i = 0; i < 4; i++) {
    const lx = -L.screenW * 0.34 + i * 0.038 * S;
    const ledMat = i === 0 ? matCore : (i === 1 ? matBeacon : matGrip);
    const led = makeMesh(`status_led_${i + 1}`, ledGeo, ledMat, false);
    led.position.set(lx, L.upperCenterY - L.upperH * 0.5 + 0.038 * S, L.screenZ + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // --- Lower Control Console Chassis ---
  const lowerGeo = makeRoundedBox(L.lowerW, L.lowerH, L.lowerD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 1.03 });
  const lowerBody = markNamedPart(makeMesh('lower_console_body', lowerGeo, matBody));
  lowerBody.position.set(0, L.lowerCenterY, L.backPlateD + L.lowerD * 0.5 - 0.010 * S);
  animGroup.add(lowerBody);
  lowerGeo.dispose();

  // --- Left Recessed Diagnostic & Tape-Drive Bay + Hinged Door ---
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.018 * S, L.bayD * 0.78, 0.008 * S, { face: '+z' }));
  const diagBay = markNamedPart(makeMesh('diagnostic_bay_recess', bayGeo, matDark));
  diagBay.position.set(L.bayCenterX, L.bayCenterY, L.bayFrontZ - L.bayD * 0.46);
  animGroup.add(diagBay);
  bayGeo.dispose();

  // Internal Magnetic Tape Reels & Diagnostic Core
  const reelProfile = [
    [0, -0.010 * S], [L.rReel, -0.010 * S], [L.rReel, -0.005 * S],
    [L.rReel * 0.55, -0.005 * S], [L.rReel * 0.55, 0.005 * S],
    [L.rReel, 0.005 * S], [L.rReel, 0.010 * S], [0, 0.010 * S]
  ];
  const reelGeo = makeLatheProfile(reelProfile, 16);
  reelGeo.rotateX(Math.PI * 0.5);
  for (const [idx, dx] of [[1, -L.bayW * 0.20], [2, L.bayW * 0.20]]) {
    const reel = makeMesh(`tape_reel_${idx}`, reelGeo, matMetal);
    reel.position.set(L.bayCenterX + dx, L.bayCenterY + 0.022 * S, L.bayBackZ + 0.036 * S);
    animGroup.add(reel);
  }
  reelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bayCenterX, L.bayCenterY - 0.044 * S, L.bayBackZ + 0.040 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const coreMesh = markNamedPart(makeMesh('diagnostic_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matCore, false));
  corePivot.add(coreMesh);

  // Hinged Diagnostic Hatch Door (door_l_pivot)
  const doorHingeX = L.bayCenterX - L.bayW * 0.5 + 0.006 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.bayCenterY, L.bayFrontZ + 0.008 * S], {
    role: 'hatch_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.008 * S, L.bayH + 0.008 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const doorMesh = markNamedPart(makeMesh('diagnostic_hatch_door', doorGeo, matTrim));
  doorMesh.position.set(L.bayW * 0.5, 0, 0.009 * S);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const doorWindowGeo = makeRoundedBox(L.bayW * 0.62, L.bayH * 0.34, 0.008 * S, 0.003 * S, 1, 2.4);
  const doorWindow = makeMesh('diagnostic_hatch_glass', doorWindowGeo, matGlass, false);
  doorWindow.position.set(L.bayW * 0.5, L.bayH * 0.14, 0.018 * S);
  doorLOffset.add(doorWindow);
  doorWindowGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const doorHandle = makeMesh('diagnostic_hatch_handle', doorHandleGeo, matMetal);
  doorHandle.position.set(L.bayW - 0.022 * S, 0, 0.024 * S);
  doorLOffset.add(doorHandle);
  doorHandleGeo.dispose();

  // --- Right Control Panel: Keycard Slot, Rotary Dial & Serial Plate ---
  const rightPanelX = L.lowerW * 0.24;
  const cardSlotGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.11 * S, 0.044 * S, 0.028 * S, 0.012 * S, 0.018 * S, 0.005 * S, { face: '+z' }));
  const cardSlot = markNamedPart(makeMesh('keycard_reader_slot', cardSlotGeo, matDark));
  cardSlot.position.set(rightPanelX, L.bayCenterY + 0.048 * S, L.bayFrontZ + 0.004 * S);
  animGroup.add(cardSlot);
  cardSlotGeo.dispose();

  const dialProfile = [
    [0, 0], [L.rDial, 0], [L.rDial, 0.014 * S],
    [L.rDial * 0.82, 0.026 * S], [0, 0.026 * S]
  ];
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile(dialProfile, 14));
  dialGeo.rotateX(Math.PI * 0.5);
  const rotaryDial = markNamedPart(makeMesh('tuner_rotary_dial', dialGeo, matMetal));
  rotaryDial.position.set(rightPanelX - 0.036 * S, L.bayCenterY - 0.024 * S, L.bayFrontZ - 0.004 * S);
  animGroup.add(rotaryDial);
  dialGeo.dispose();

  const panicBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const panicBtn = markNamedPart(makeMesh('override_push_button', panicBtnGeo, matGrip));
  panicBtn.position.set(rightPanelX + 0.042 * S, L.bayCenterY - 0.024 * S, L.bayFrontZ + 0.006 * S);
  animGroup.add(panicBtn);
  panicBtnGeo.dispose();

  mountSurfaceDecal('unit_serial_badge', lowerBody, matBadgeDecal, [L.lowerW * 0.36, 0.048 * S], {
    face: '+z',
    offsetUV: [rightPanelX, -L.lowerH * 0.25],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Side Power Breaker Lever (lever_pivot) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.lowerW * 0.5 + 0.006 * S, L.lowerCenterY + 0.04 * S, L.backPlateD + L.lowerD * 0.55], {
    role: 'power_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_throw_offset', { rot: [(-0.45 + openAmount * 0.95), 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.056 * S, 0.009 * S, 1, 2.6));
  const leverHub = makeMesh('lever_mount_hub', leverHubGeo, matDark);
  leverHub.position.set(0.006 * S, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('lever_arm_rod', [0.012 * S, 0, 0], [0.044 * S, 0.11 * S, 0.018 * S], 0.010 * S, matMetal, {
    embed: 0.012 * S, radialSeg: 10, parent: leverOffset
  });

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, 0.028 * S, 0.009 * S, 1, 2.6));
  const leverGrip = markNamedPart(makeMesh('lever_handle_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0.054 * S, 0.115 * S, 0.020 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // --- Sliding Keyboard Console Drawer (drawer_keyboard_pivot) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_keyboard_pivot', animGroup, [0, L.drawerY, L.backPlateD + L.lowerD * 0.52], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_keyboard_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, 1, 2.8));
  const trayMesh = markNamedPart(makeMesh('keyboard_drawer_tray', trayGeo, matTrim));
  trayMesh.position.set(0, 0, 0.04 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const keyBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.64, 0.016 * S, L.drawerD * 0.54, 0.004 * S, 1, 2.4));
  const keyBlock = markNamedPart(makeMesh('keyboard_keycap_bed', keyBlockGeo, matKeycap));
  keyBlock.position.set(-L.drawerW * 0.11, L.drawerH * 0.5 + 0.004 * S, 0.036 * S);
  keyBlock.rotation.x = 0.08;
  drawerOffset.add(keyBlock);
  keyBlockGeo.dispose();

  const spaceBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.28, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const spaceBar = makeMesh('keyboard_spacebar', spaceBarGeo, matGrip);
  spaceBar.position.set(-L.drawerW * 0.12, L.drawerH * 0.5 + 0.009 * S, 0.105 * S);
  drawerOffset.add(spaceBar);
  spaceBarGeo.dispose();

  const trackball = makeMesh('keyboard_trackball', new THREE.SphereGeometry(L.rTrackball, 12, 10), matCore, false);
  trackball.position.set(L.drawerW * 0.30, L.drawerH * 0.5 + 0.005 * S, 0.045 * S);
  drawerOffset.add(trackball);

  const trayPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const trayPull = makeMesh('keyboard_drawer_pull', trayPullGeo, matMetal);
  trayPull.position.set(0, 0, L.drawerD * 0.5 + 0.046 * S);
  drawerOffset.add(trayPull);
  trayPullGeo.dispose();

  // --- Structure Kit Option 1: Retro Coiled-Cord Comms Handset ---
  if (hasHandset) {
    const cradleX = -L.upperW * 0.5 - 0.018 * S;
    const cradleY = L.upperCenterY - 0.04 * S;
    const cradleZ = L.backPlateD + L.upperD * 0.55;

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.18 * S, 0.068 * S, 0.010 * S, 1, 2.6));
    const cradle = markNamedPart(makeMesh('comms_handset_cradle', cradleGeo, matDark));
    cradle.position.set(cradleX, cradleY, cradleZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const handlePts = [
      [cradleX - 0.036 * S, cradleY + 0.095 * S, cradleZ + 0.010 * S],
      [cradleX - 0.052 * S, cradleY, cradleZ + 0.022 * S],
      [cradleX - 0.036 * S, cradleY - 0.095 * S, cradleZ + 0.010 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.015 * S, 0.018 * S], 14, 10, { capEnds: true });
    const handsetGrip = markNamedPart(makeMesh('comms_handset_body', handleGeo, matGrip));
    animGroup.add(handsetGrip);
    handleGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.052 * S, 0.014 * S, 1, 2.6));
    for (const [tag, dy] of [['ear', 0.098 * S], ['mic', -0.098 * S]]) {
      const cup = makeMesh(`comms_handset_${tag}`, cupGeo, matGrip);
      cup.position.set(cradleX - 0.024 * S, cradleY + dy, cradleZ + 0.012 * S);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const cordPts = [];
    const cordSteps = 18;
    for (let i = 0; i <= cordSteps; i++) {
      const t = i / cordSteps;
      const cx = cradleX - 0.028 * S + Math.sin(t * Math.PI * 5.0) * 0.014 * S + t * 0.026 * S;
      const cy = (cradleY - 0.115 * S) * (1 - t) + (L.lowerCenterY - 0.02 * S) * t - Math.sin(t * Math.PI) * 0.065 * S;
      const cz = cradleZ + Math.cos(t * Math.PI * 5.0) * 0.012 * S;
      cordPts.push([cx, cy, cz]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.007 * S, 24, 6, { capEnds: true });
    const cordMesh = makeMesh('comms_coiled_cord', cordGeo, matDark);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // --- Structure Kit Option 2: Top Warning Beacon & Dipole Antennas ---
  if (hasBeacon) {
    const bx = L.upperW * 0.28;
    const bz = L.backPlateD + L.upperD * 0.48;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.024 * S], [0, 0.024 * S]
    ], 14));
    const beaconBase = markNamedPart(makeMesh('top_beacon_base', beaconBaseGeo, matDark));
    beaconBase.position.set(bx, L.upperTopY - 0.008 * S, bz);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.045 * S], [L.rBeacon * 0.65, 0.072 * S], [0, 0.080 * S]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('top_beacon_lens', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(bx, L.upperTopY + 0.012 * S, bz);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const ang = (c / 3) * Math.PI * 2;
      const gx = bx + Math.cos(ang) * L.rBeacon * 1.12;
      const gz = bz + Math.sin(ang) * L.rBeacon * 1.12;
      makeStrutBetween(`beacon_cage_bar_${c + 1}`, [gx, L.upperTopY + 0.006 * S, gz], [bx, L.upperTopY + 0.098 * S, bz], 0.005 * S, matMetal, {
        embed: 0.006 * S, radialSeg: 6, parent: animGroup
      });
    }

    const antBaseX = -L.upperW * 0.30;
    const antBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.4));
    const antBase = makeMesh('antenna_mount_block', antBaseGeo, matDark);
    antBase.position.set(antBaseX, L.upperTopY + 0.006 * S, bz);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    makeStrutBetween('antenna_mast_primary', [antBaseX, L.upperTopY + 0.010 * S, bz], [antBaseX - 0.035 * S, L.upperTopY + 0.22 * S, bz - 0.02 * S], [0.008 * S, 0.004 * S], matMetal, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('antenna_mast_secondary', [antBaseX + 0.012 * S, L.upperTopY + 0.010 * S, bz], [antBaseX + 0.032 * S, L.upperTopY + 0.14 * S, bz - 0.01 * S], [0.006 * S, 0.003 * S], matMetal, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
  }

  // --- Structure Kit Option 3: External Side Power Conduit Pipes ---
  if (hasConduits) {
    const pipeX = L.upperW * 0.5 + 0.018 * S;
    const pipePts = [
      [pipeX - 0.028 * S, L.upperCenterY + 0.10 * S, L.backPlateD + 0.05 * S],
      [pipeX + 0.018 * S, L.upperCenterY + 0.08 * S, L.backPlateD + 0.06 * S],
      [pipeX + 0.018 * S, L.lowerCenterY + 0.09 * S, L.backPlateD + 0.06 * S],
      [pipeX - 0.028 * S, L.lowerCenterY + 0.09 * S, L.backPlateD + 0.06 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 18, 10, { capEnds: true });
    const pipeMesh = markNamedPart(makeMesh('side_power_conduit', pipeGeo, matMetal));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.5));
    for (const [ci, cy] of [[1, L.upperCenterY + 0.09 * S], [2, L.lowerCenterY + 0.09 * S]]) {
      const collar = makeMesh(`conduit_flange_${ci}`, collarGeo, matDark);
      collar.position.set(L.upperW * 0.5, cy, L.backPlateD + 0.06 * S);
      animGroup.add(collar);
    }
    collarGeo.dispose();
  }

  // --- Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [L.bayCenterX, L.bayCenterY, L.bayBackZ + 0.045 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.upperTopY, L.backPlateD + L.upperD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOffset, [L.drawerW * 0.30, L.drawerH * 0.5 + 0.006 * S, 0.095 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([backPlate, upperBody, lowerBody], {
    name: 'col_terminal_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayMesh, {
    name: 'col_keyboard_drawer',
    type: 'box',
    parentNode: drawerOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}