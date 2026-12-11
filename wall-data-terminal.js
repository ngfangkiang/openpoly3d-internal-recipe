// Asset: wall_data_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted data terminal with recessed CRT display, hinged service bay, slide-out keyboard tray, and side override lever.

export const meta = {
  id: 'wall_data_terminal',
  name: 'Wall Data Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_panel', 'interactive_console', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'terminal', 'computer', 'wall_mount', 'console', 'scifi', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed lower service bay for data cartridges or diagnostic cores',
    top_stack: 'Top center of the monitor housing for status beacons, trinkets, or small props',
    slot_1: 'On the slide-out keyboard tray for keycards, handheld scanners, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_retro',
      options: ['ivory_retro', 'industrial_slate', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasSideScanner: {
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
      label: 'Ivory Retro Terminal',
      values: { colorway: 'ivory_retro', accentColor: '', terminalWidth: 0.72, hasSideScanner: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Unit',
      values: { colorway: 'industrial_slate', accentColor: '', terminalWidth: 0.56, hasSideScanner: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Cyber Mainframe',
      values: { colorway: 'cyber_obsidian', accentColor: '', terminalWidth: 0.92, hasSideScanner: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Diagnostics',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', terminalWidth: 0.76, hasSideScanner: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Service Console',
      values: { colorway: 'ivory_retro', accentColor: '#FF9E2C', terminalWidth: 0.84, hasSideScanner: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_data_cartridge',
    'wall_conduit_junction',
    'biometric_keycard_pad',
    'crt_desktop_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_retro', 'industrial_slate', 'cyber_obsidian'], 'ivory_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalWidth = clamp(options.terminalWidth, 0.56, 0.92, 0.72);
  const hasSideScanner = options.hasSideScanner !== undefined ? Boolean(options.hasSideScanner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalWidth, hasSideScanner, openAmount, nightMode, scale: scaleVal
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
    ivory_retro: {
      body: '#DDD5C4',
      trim: '#525964',
      metal: '#A6B2BF',
      brass: '#D4A24C',
      rubber: '#343A42',
      keycap: '#EDE7DA',
      screenBg: '#0C2426',
      glow: '#00E5FF',
      lever: '#C93B4B'
    },
    industrial_slate: {
      body: '#636D7A',
      trim: '#363D47',
      metal: '#B4C0CC',
      brass: '#CC9842',
      rubber: '#2A2F36',
      keycap: '#9AA4B0',
      screenBg: '#1F1A0C',
      glow: '#FF9E2C',
      lever: '#D97B29'
    },
    cyber_obsidian: {
      body: '#2E3440',
      trim: '#1E232B',
      metal: '#7D8A99',
      brass: '#C9A255',
      rubber: '#1C2026',
      keycap: '#434C5E',
      screenBg: '#0B192C',
      glow: '#00E5FF',
      lever: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_retro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.42);
  const bodyW = terminalWidth * S;
  const bodyH = 0.84 * S;
  const bodyD = 0.24 * S;
  const wallPlateW = bodyW + 0.08 * S;
  const wallPlateH = bodyH + 0.08 * S;
  const wallPlateD = 0.028 * S;
  const upperH = bodyH * 0.56;
  const lowerH = bodyH * 0.44;
  const upperCenterY = bodyH * 0.5 - upperH * 0.5;
  const lowerCenterY = -bodyH * 0.5 + lowerH * 0.5;
  const upperZCenter = wallPlateD + bodyD * 0.5 - 0.008 * S;
  const upperFrontZ = upperZCenter + bodyD * 0.5;
  const lowerD = bodyD * 0.88;
  const lowerW = bodyW * 0.95;
  const lowerZCenter = wallPlateD + lowerD * 0.5 - 0.008 * S;
  const lowerFrontZ = lowerZCenter + lowerD * 0.5;
  const screenW = bodyW * 0.72;
  const screenH = upperH * 0.66;
  const bayW = lowerW * 0.62;
  const bayH = lowerH * 0.60;
  const bayD = lowerD * 0.62;
  const trayY = lowerCenterY + lowerH * 0.5 - 0.026 * S;
  const trayW = lowerW * 0.76;
  const trayH = 0.032 * S;
  const trayD = 0.16 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyH, bodyD, wallPlateW, wallPlateH, wallPlateD,
    upperH, lowerH, upperCenterY, lowerCenterY, upperZCenter, upperFrontZ,
    lowerW, lowerD, lowerZCenter, lowerFrontZ, screenW, screenH,
    bayW, bayH, bayD, trayY, trayW, trayH, trayD,
    hasSideScanner: hasSideScanner ? 1 : 0
  });

  const matBody = makeMat('mat_term_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_term_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.14, microKind: 'metal', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_term_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_term_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_term_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matKeycap = makeMat('mat_term_keycap', 'primary_surface', {
    color: pal.keycap, roughness: 0.42, metalness: 0.04
  });
  const matLever = makeMat('mat_term_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.38, metalness: 0.08
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_term_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAmberLed = makeMat('mat_term_amber_led', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.10,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.20 : 0.22,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.20
  });

  const matScreenDecal = makeCanvasDecal('mat_term_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = glowHex;
    ctx2d.globalAlpha = 0.14;
    for (let y = 0; y < h; y += 8) ctx2d.fillRect(0, y, w, 2);
    ctx2d.globalAlpha = 1.0;

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(24, 24, w - 48, 34);
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SYS://WALL-TERM 09 // ONLINE', 34, 48, w - 76);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 24; i++) {
      const px = 32 + (i / 24) * (w * 0.52);
      const py = 135 + Math.sin(i * 0.72) * 32 + Math.cos(i * 1.4) * 10;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LINK: 98.4%', w * 0.62, 98, w * 0.32);
    ctx2d.fillText('CORE: NOMINAL', w * 0.62, 128, w * 0.32);
    ctx2d.fillText('BUS : 0x4F2A', w * 0.62, 158, w * 0.32);

    const bars = [0.82, 0.64, 0.91, 0.48];
    bars.forEach((v, idx) => {
      const by = 204 + idx * 24;
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(32, by, w - 64, 14);
      ctx2d.fillStyle = idx === 2 ? '#FF9E2C' : glowHex;
      ctx2d.fillRect(35, by + 3, (w - 70) * v, 8);
    });
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.22, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_term_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(14, 16, w - 28, h - 32);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DATA BAY 01', 26, 44, w - 52);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_retro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_term_body) matByName.mat_term_body.color.set(p.body);
    if (matByName.mat_term_trim) matByName.mat_term_trim.color.set(p.trim);
    if (matByName.mat_term_metal) matByName.mat_term_metal.color.set(p.metal);
    if (matByName.mat_term_brass) matByName.mat_term_brass.color.set(p.brass);
    if (matByName.mat_term_rubber) matByName.mat_term_rubber.color.set(p.rubber);
    if (matByName.mat_term_keycap) matByName.mat_term_keycap.color.set(p.keycap);
    if (matByName.mat_term_lever) matByName.mat_term_lever.color.set(p.lever);
    if (matByName.mat_term_glow) {
      matByName.mat_term_glow.color.set(gHex);
      setDayEmissive(matByName.mat_term_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_term_glow, gHex, 1.45);
    }
    if (matByName.mat_term_amber_led) {
      setDayEmissive(matByName.mat_term_amber_led, '#FF9E2C', 0.22);
      setNightEmissive(matByName.mat_term_amber_led, '#FF9E2C', 1.20);
    }
    if (matByName.mat_term_screen_decal) {
      setDayEmissive(matByName.mat_term_screen_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_term_screen_decal, gHex, 1.15);
    }
  });

  // 1. Primary Wall-Mount Plate & Rear Hardware
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallPlateW, L.wallPlateH, L.wallPlateD, 0.014 * S, 2, L.smooth));
  const wallPlate = markNamedPart(makeMesh('wall_mount_plate', plateGeo, matTrim));
  wallPlate.position.set(0, 0, L.wallPlateD * 0.5);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const boltFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.010 * S], [0.014 * S, 0.016 * S], [0, 0.018 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltFlangeGeo, matMetal);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(sx * (L.wallPlateW * 0.5 - 0.032 * S), sy * (L.wallPlateH * 0.5 - 0.032 * S), L.wallPlateD - 0.004 * S);
      animGroup.add(bolt);
    }
  }
  boltFlangeGeo.dispose();

  // 2. Upper Monitor Recessed Housing & Glare Hood
  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, 0.056 * S, 0.072 * S, 0.016 * S, { upAxis: '+z' });
  const upperHousing = markNamedPart(makeMesh('upper_monitor_housing', upperGeo, matBody));
  upperHousing.position.set(0, L.upperCenterY, L.upperZCenter);
  animGroup.add(upperHousing);
  upperGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.bodyD * 0.20, 0], [0.058 * S, 0.012 * S], [0.048 * S, 0.038 * S], [-L.bodyD * 0.20, 0.032 * S]
  ], L.bodyW * 0.94, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const visorHood = markNamedPart(makeMesh('monitor_visor_hood', hoodGeo, matTrim));
  visorHood.position.set(0, L.upperCenterY + L.upperH * 0.5 - 0.016 * S, L.upperFrontZ - 0.012 * S);
  animGroup.add(visorHood);
  hoodGeo.dispose();

  // Screen Backing, Full-Bleed Decal, and Protective Glass
  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.018 * S, 0.006 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('screen_backing_plate', screenBackGeo, matTrim));
  screenBack.position.set(-0.028 * S, L.upperCenterY, L.upperFrontZ - 0.064 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('terminal_screen_decal', screenBack, matScreenDecal, [L.screenW * 0.94, L.screenH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.016 * S, L.screenH + 0.016 * S, 0.008 * S, 0.004 * S, 1, 2.2);
  const screenGlass = markNamedPart(makeMesh('screen_glass_pane', glassGeo, matGlass, false));
  screenGlass.position.set(-0.028 * S, L.upperCenterY, L.upperFrontZ - 0.034 * S);
  animGroup.add(screenGlass);
  glassGeo.dispose();

  // Right-side Bezel Status LEDs & Rotary Dial
  const ledBezelGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 10);
  const ledLensGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const ledX = L.bodyW * 0.5 - 0.044 * S;
  for (let i = 0; i < 3; i++) {
    const ly = L.upperCenterY + (0.095 - i * 0.045) * S;
    const bezel = makeMesh(`status_led_bezel_${i + 1}`, ledBezelGeo, matMetal);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(ledX, ly, L.upperFrontZ - 0.004 * S);
    animGroup.add(bezel);

    const lens = makeMesh(`status_led_${i + 1}`, ledLensGeo, i === 1 ? matAmberLed : matGlow, false);
    lens.position.set(ledX, ly, L.upperFrontZ + 0.006 * S);
    animGroup.add(lens);
  }
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.022 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
  ], 14));
  const rotaryDial = markNamedPart(makeMesh('bezel_rotary_dial', dialGeo, matBrass));
  rotaryDial.rotation.x = Math.PI / 2;
  rotaryDial.position.set(ledX, L.upperCenterY - 0.085 * S, L.upperFrontZ - 0.006 * S);
  animGroup.add(rotaryDial);
  dialGeo.dispose();

  // 3. Lower Service Chassis (True Recessed Cavity) & Internal Data Core
  const lowerGeo = makeRecessedPanel(L.lowerW, L.lowerH, L.lowerD, 0.048 * S, L.bayD, 0.014 * S, { upAxis: '+z' });
  const lowerChassis = markNamedPart(makeMesh('lower_service_chassis', lowerGeo, matBody));
  lowerChassis.position.set(0, L.lowerCenterY, L.lowerZCenter);
  animGroup.add(lowerChassis);
  lowerGeo.dispose();

  const backplaneGeo = makeRoundedBox(L.bayW * 0.88, L.bayH * 0.82, 0.016 * S, 0.004 * S, 1, 2.4);
  const backplane = makeMesh('bay_backplane', backplaneGeo, matTrim);
  backplane.position.set(0, L.lowerCenterY - 0.012 * S, L.lowerFrontZ - L.bayD + 0.012 * S);
  animGroup.add(backplane);
  backplaneGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bayH * 0.62, 0.068 * S, 0.006 * S, 1, 2.6));
  for (let ci = 0; ci < 3; ci++) {
    const cx = (-0.075 + ci * 0.056) * S;
    const cart = makeMesh(`data_cartridge_${ci + 1}`, cartGeo, ci === 1 ? matBrass : matMetal);
    cart.position.set(cx, L.lowerCenterY - 0.014 * S, L.lowerFrontZ - L.bayD + 0.046 * S);
    animGroup.add(cart);
  }
  cartGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.095 * S, L.lowerCenterY - 0.014 * S, L.lowerFrontZ - L.bayD + 0.052 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const coreMesh = makeMesh('data_core_crystal', coreGeo, matGlow, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 4. Hinged Lower Maintenance Door (door_l_pivot, opens outward -Y)
  const doorW = L.bayW + 0.042 * S;
  const doorH = L.bayH + 0.036 * S;
  const doorThick = 0.022 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.lowerCenterY - 0.014 * S, L.lowerFrontZ + 0.004 * S], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 1, L.smooth));
  const doorPanel = markNamedPart(makeMesh('service_door_panel', doorPanelGeo, matTrim));
  doorPanel.position.set(doorW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const louverGeo = makeRoundedBox(doorW * 0.56, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`door_louver_${li + 1}`, louverGeo, matMetal);
    louver.position.set(doorW * 0.46, (-0.018 - li * 0.024) * S, doorThick + 0.004 * S);
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const doorHandle = makeMesh('service_door_handle', handleGeo, matBrass);
  doorHandle.position.set(doorW - 0.028 * S, 0, doorThick + 0.010 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([[0, -0.022 * S], [0.011 * S, -0.022 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]], 8);
  for (const hy of [-doorH * 0.30, doorH * 0.30]) {
    const knuckle = makeMesh(`door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  mountSurfaceDecal('door_hazard_stencil', doorPanel, matHazardDecal, [doorW * 0.68, 0.044 * S], {
    face: '+z',
    offsetUV: [0, doorH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 5. Prismatic Slide-Out Keyboard Tray (drawer_tray_pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, L.lowerFrontZ - L.trayD * 0.35], {
    role: 'keyboard_drawer',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.16 * S] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.15 * S] });

  const trayDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.008 * S, 1, L.smooth));
  const trayDeck = markNamedPart(makeMesh('keyboard_tray_deck', trayDeckGeo, matBody));
  trayDeck.position.set(0, 0, L.trayD * 0.35);
  trayOffset.add(trayDeck);
  trayDeckGeo.dispose();

  const keyRowGeo = makeRoundedBox(L.trayW * 0.66, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.2);
  for (let kr = 0; kr < 3; kr++) {
    const row = makeMesh(`keyboard_row_${kr + 1}`, keyRowGeo, kr === 2 ? matTrim : matKeycap);
    row.position.set(-L.trayW * 0.09, L.trayH * 0.5 + 0.004 * S, L.trayD * 0.12 + kr * 0.032 * S);
    trayOffset.add(row);
  }
  keyRowGeo.dispose();

  const trackball = makeMesh('tray_trackball', new THREE.SphereGeometry(0.018 * S, 12, 10), matLever);
  trackball.position.set(L.trayW * 0.34, L.trayH * 0.5 + 0.002 * S, L.trayD * 0.42);
  trayOffset.add(trackball);

  const trayPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.34, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const trayPull = makeMesh('keyboard_tray_pull', trayPullGeo, matMetal);
  trayPull.position.set(0, -0.002 * S, L.trayD * 0.85 + 0.008 * S);
  trayOffset.add(trayPull);
  trayPullGeo.dispose();

  // 6. Side Power Override Lever (lever_pivot on +X)
  const leverBaseX = L.bodyW * 0.5 + 0.004 * S;
  const leverBaseY = L.upperCenterY - 0.04 * S;
  const leverBaseZ = L.upperZCenter + 0.01 * S;
  const leverMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.088 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  const leverMount = makeMesh('power_lever_box', leverMountGeo, matTrim);
  leverMount.position.set(leverBaseX + 0.012 * S, leverBaseY, leverBaseZ);
  animGroup.add(leverMount);
  leverMountGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBaseX + 0.026 * S, leverBaseY, leverBaseZ], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.58 : 0.48, 0, 0] });

  makeStrutBetween('power_lever_arm', [0, 0, 0], [0.022 * S, 0.095 * S, 0.028 * S], [0.009 * S, 0.008 * S], matMetal, {
    embed: 0.008 * S, parent: leverOffset
  });
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.026 * S, 0.009 * S, 1, 2.6));
  const leverGrip = markNamedPart(makeMesh('power_lever_grip', gripGeo, matLever));
  leverGrip.position.set(0.028 * S, 0.098 * S, 0.030 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 7. Top Conduit Pipes & Side/Rear Heatsink Fins (Top-Down & Back-3/4 Polish)
  const topY = L.upperCenterY + L.upperH * 0.5;
  const collarGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const [ci, px] of [-L.bodyW * 0.24, -L.bodyW * 0.12].entries()) {
    const pipeGeo = makeTaperedTube([
      [px, topY - 0.012 * S, L.upperZCenter - 0.02 * S],
      [px, topY + 0.072 * S, L.upperZCenter - 0.02 * S],
      [px, topY + 0.082 * S, L.wallPlateD + 0.032 * S],
      [px, topY + 0.025 * S, L.wallPlateD - 0.006 * S]
    ], 0.014 * S, 14, 10, { profile: 'round' });
    const pipe = makeMesh(`top_conduit_${ci + 1}`, pipeGeo, matRubber);
    animGroup.add(pipe);
    pipeGeo.dispose();

    const collar = makeMesh(`top_conduit_collar_${ci + 1}`, collarGeo, matBrass);
    collar.position.set(px, topY - 0.004 * S, L.upperZCenter - 0.02 * S);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const finGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.bodyD * 0.64, 0.003 * S, 1, 2.2);
  for (let fi = 0; fi < 5; fi++) {
    const fy = L.upperCenterY + (-0.11 + fi * 0.055) * S;
    const finR = makeMesh(`heatsink_fin_r_${fi + 1}`, finGeo, matMetal);
    finR.position.set(L.bodyW * 0.5 + 0.003 * S, fy, L.upperZCenter - 0.024 * S);
    animGroup.add(finR);
  }
  finGeo.dispose();

  // 8. Conditional Structure Knob: Side Biometric Scanner & Telemetry Antenna
  if (hasSideScanner) {
    const scanX = -L.bodyW * 0.5 - 0.044 * S;
    const scanY = L.upperCenterY - 0.02 * S;
    const scanZ = L.upperZCenter + 0.025 * S;
    const scanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.165 * S, 0.115 * S, 0.012 * S, 1, L.smooth));
    const scannerPod = markNamedPart(makeMesh('side_scanner_pod', scanGeo, matTrim));
    scannerPod.position.set(scanX, scanY, scanZ);
    animGroup.add(scannerPod);
    scanGeo.dispose();

    makeStrutBetween('scanner_bracket_top', [-L.bodyW * 0.5 + 0.01 * S, scanY + 0.045 * S, scanZ], [scanX + 0.02 * S, scanY + 0.045 * S, scanZ], 0.014 * S, matMetal, { embed: 0.010 * S, parent: animGroup });
    makeStrutBetween('scanner_bracket_bot', [-L.bodyW * 0.5 + 0.01 * S, scanY - 0.045 * S, scanZ], [scanX + 0.02 * S, scanY - 0.045 * S, scanZ], 0.014 * S, matMetal, { embed: 0.010 * S, parent: animGroup });

    const stripGeo = makeRoundedBox(0.048 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const scanStrip = makeMesh('scanner_glow_strip', stripGeo, matGlow, false);
    scanStrip.position.set(scanX, scanY + 0.048 * S, scanZ + 0.056 * S);
    animGroup.add(scanStrip);
    stripGeo.dispose();

    const cableGeo = makeTaperedTube([
      [scanX, scanY - 0.075 * S, scanZ],
      [scanX - 0.018 * S, L.lowerCenterY + 0.04 * S, scanZ],
      [-L.lowerW * 0.5 - 0.012 * S, L.lowerCenterY - 0.02 * S, L.lowerZCenter + 0.01 * S],
      [-L.lowerW * 0.5 + 0.012 * S, L.lowerCenterY - 0.02 * S, L.lowerZCenter + 0.01 * S]
    ], 0.011 * S, 14, 8, { profile: 'round' });
    const cable = makeMesh('scanner_conduit_cable', cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();

    const antBaseX = L.bodyW * 0.34;
    const antBaseGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.022 * S, 0.032 * S], [0.012 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const antBase = makeMesh('telemetry_antenna_base', antBaseGeo, matBrass);
    antBase.position.set(antBaseX, topY - 0.006 * S, L.upperZCenter - 0.018 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const whipGeo = makeTaperedTube([
      [antBaseX, topY + 0.030 * S, L.upperZCenter - 0.018 * S],
      [antBaseX + 0.012 * S, topY + 0.145 * S, L.upperZCenter - 0.022 * S],
      [antBaseX + 0.024 * S, topY + 0.255 * S, L.upperZCenter - 0.028 * S]
    ], [0.008 * S, 0.005 * S, 0.003 * S], 10, 8, { profile: 'round' });
    const antWhip = markNamedPart(makeMesh('telemetry_antenna_whip', whipGeo, matMetal));
    animGroup.add(antWhip);
    whipGeo.dispose();

    const beaconTip = makeMesh('telemetry_antenna_tip', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
    beaconTip.position.set(antBaseX + 0.024 * S, topY + 0.262 * S, L.upperZCenter - 0.028 * S);
    animGroup.add(beaconTip);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.lowerCenterY - 0.012 * S, L.lowerFrontZ - L.bayD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topY + 0.006 * S, L.upperZCenter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', trayOffset, [0, L.trayH * 0.5 + 0.004 * S, L.trayD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_terminal_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_service_door',
    type: 'box',
    parentNode: doorOffset,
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