// Asset: space_base_console | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Unified vinyl_chibi Sci-Fi

export const meta = {
  id: 'space_base_console',
  name: 'Space Base Console',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_terminal', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['scifi', 'space', 'console', 'terminal', 'control', 'base', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top diagnostic core bay for swappable data cores or status VFX',
    top_stack: 'Top center of armored diagnostic hatch for small beacons or props',
    slot_1: 'Right magnetic deck dock pad for datapads, keycards, or coffee mugs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'mars_outpost', 'deep_space_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasCommsArray: {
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
      label: 'Orbital Command Console',
      values: { colorway: 'orbital_white', accentColor: '', consoleWidth: 1.18, hasCommsArray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Airlock Terminal',
      values: { colorway: 'deep_space_navy', accentColor: '', consoleWidth: 0.90, hasCommsArray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Mars Heavy Command Desk',
      values: { colorway: 'mars_outpost', accentColor: '', consoleWidth: 1.45, hasCommsArray: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Diagnostic Mode',
      values: { colorway: 'deep_space_navy', accentColor: '#00E5FF', consoleWidth: 1.20, hasCommsArray: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Colony Relay Desk',
      values: { colorway: 'mars_outpost', accentColor: '#FF9E2C', consoleWidth: 1.35, hasCommsArray: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_comms_relay_pillar',
    'scifi_airlock_control_panel',
    'space_station_data_core',
    'astronaut_command_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'mars_outpost', 'deep_space_navy'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.90, 1.45, 1.18);
  const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasCommsArray, openAmount, nightMode, scale: scaleVal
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
    orbital_white:   { hull: '#DCE4EE', frame: '#444E5C', dark: '#2A303B', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262A32', glow: '#00E5FF', alert: '#FF5A4E' },
    mars_outpost:    { hull: '#D67B3E', frame: '#3C3F47', dark: '#282A30', metal: '#B5BCC4', brass: '#E0AE48', rubber: '#2A2624', glow: '#FF9E2C', alert: '#FF4438' },
    deep_space_navy: { hull: '#3B567A', frame: '#2E394A', dark: '#1E2530', metal: '#A6B6C8', brass: '#D9A74A', rubber: '#22262E', glow: '#2EF2D0', alert: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = consoleWidth * S;
  const baseD = 0.64 * S;
  const footH = 0.032 * S;
  const plinthH = 0.095 * S;
  const plinthW = baseW * 1.03;
  const plinthD = baseD * 1.04;
  const plinthTopY = footH + plinthH;
  const pedestalW = baseW * 0.86;
  const pedestalH = 0.66 * S;
  const pedestalD = baseD * 0.74;
  const deskBaseY = plinthTopY + pedestalH - 0.014 * S;
  const deskW = baseW;
  const deskH = 0.135 * S;
  const deskD = baseD * 1.04;
  const deskZ = 0.065 * S;
  const deskTopY = deskBaseY + deskH;
  const hoodW = baseW * 0.84;
  const hoodH = 0.44 * S;
  const hoodD = 0.24 * S;
  const hoodZ = -0.125 * S;
  const hoodTopY = deskTopY + hoodH - 0.012 * S;
  const bayW = hoodW * 0.74;
  const bayH = 0.095 * S;
  const bayD = 0.20 * S;
  const bayZ = hoodZ - 0.012 * S;
  const lidHingeY = hoodTopY + bayH - 0.006 * S;
  const lidHingeZ = bayZ - bayD * 0.5;
  const rFoot = 0.042 * S;
  const rDial = 0.068 * S;
  const rCore = 0.036 * S;
  const rDish = 0.115 * S;
  const rRivet = 0.009 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, plinthW, plinthD, plinthTopY,
    pedestalW, pedestalH, pedestalD, deskBaseY, deskW, deskH, deskD, deskZ, deskTopY,
    hoodW, hoodH, hoodD, hoodZ, hoodTopY, bayW, bayH, bayD, bayZ,
    lidHingeY, lidHingeZ, rFoot, rDial, rCore, rDish, rRivet
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matHull = makeMat('mat_console_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matFrame = makeMat('mat_console_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.58, metalness: 0.18,
    microTexture: true, microKind: 'metal', normalScale: 0.25
  });
  const matDark = makeMat('mat_console_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.48, metalness: 0.32
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_console_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_console_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_console_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAlert = makeMat('mat_console_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.18, metalness: 0.08,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_console_hull) matByName.mat_console_hull.color.set(p.hull);
    if (matByName.mat_console_frame) matByName.mat_console_frame.color.set(p.frame);
    if (matByName.mat_console_dark) matByName.mat_console_dark.color.set(p.dark);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_brass) matByName.mat_console_brass.color.set(p.brass);
    if (matByName.mat_console_rubber) matByName.mat_console_rubber.color.set(p.rubber);
    if (matByName.mat_console_glow) {
      matByName.mat_console_glow.color.set(gHex);
      setDayEmissive(matByName.mat_console_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_console_glow, gHex, 1.45);
    }
    if (matByName.mat_console_alert) {
      matByName.mat_console_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_console_alert, p.alert, 0.24);
      setNightEmissive(matByName.mat_console_alert, p.alert, 1.25);
    }
  });

  // 1. Floor Plinth & Rubberized Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.65],
    [L.rFoot * 0.76, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.085 * S), 0, sz * (L.plinthD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.95
  }));
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const toeStripGeo = makeRoundedBox(L.plinthW * 0.72, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const toeStrip = makeMesh('console_plinth_strip', toeStripGeo, matGlow, false);
  toeStrip.position.set(0, L.footH + L.plinthH * 0.42, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(toeStrip);
  toeStripGeo.dispose();

  // 2. Main Sculpted Pedestal + Side & Rear Recessed Service Panels
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.032 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matHull));
  pedMesh.position.set(0, L.plinthTopY + L.pedestalH * 0.5 - 0.010 * S, -0.02 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontKneeGeo = makeRecessedPanel(L.pedestalW * 0.76, L.pedestalH * 0.72, 0.055 * S, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
  const frontKnee = makeMesh('console_front_bay', frontKneeGeo, matFrame);
  frontKnee.position.set(0, L.plinthTopY + L.pedestalH * 0.48, -0.02 * S + L.pedestalD * 0.5 + 0.006 * S);
  animGroup.add(frontKnee);
  frontKneeGeo.dispose();

  const ventSlatGeo = makeRoundedBox(L.pedestalW * 0.58, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`console_front_vent_${i + 1}`, ventSlatGeo, matDark);
    slat.position.set(0, L.plinthTopY + L.pedestalH * (0.28 + i * 0.11), -0.02 * S + L.pedestalD * 0.5 + 0.018 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideBayGeo = makeRecessedPanel(0.056 * S, L.pedestalH * 0.62, L.pedestalD * 0.66, 0.026 * S, 0.026 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const sideBay = makeMesh(`console_side_intake_${sx > 0 ? 'l' : 'r'}`, sideBayGeo, matFrame);
    sideBay.position.set(sx * (L.pedestalW * 0.5 + 0.006 * S), L.plinthTopY + L.pedestalH * 0.50, -0.02 * S);
    animGroup.add(sideBay);
    sideBayGeo.dispose();
  }

  // Rear Service Panel, Cooling Fins & Braided Power Conduits (Back 3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.pedestalW * 0.66, L.pedestalH * 0.68, 0.058 * S, 0.030 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('console_rear_service_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.plinthTopY + L.pedestalH * 0.50, -0.02 * S - L.pedestalD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = makeRoundedBox(0.018 * S, L.pedestalH * 0.48, 0.036 * S, 0.004 * S, 1, 2.4);
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`console_rear_fin_${i + 3}`, finGeo, matMetal);
    fin.position.set(i * 0.068 * S, L.plinthTopY + L.pedestalH * 0.50, -0.02 * S - L.pedestalD * 0.5 - 0.022 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sx of [-1, 1]) {
    const cx = sx * (L.pedestalW * 0.34);
    const cablePts = [
      [cx, L.deskBaseY + 0.02 * S, -0.02 * S - L.pedestalD * 0.44],
      [cx + sx * 0.03 * S, L.plinthTopY + L.pedestalH * 0.62, -0.02 * S - L.pedestalD * 0.64],
      [cx + sx * 0.02 * S, L.plinthTopY + L.pedestalH * 0.25, -0.02 * S - L.pedestalD * 0.62],
      [cx, L.footH + L.plinthH * 0.65, -L.plinthD * 0.44]
    ];
    const cableGeo = makeTaperedTube(cablePts, [0.020 * S, 0.022 * S, 0.022 * S, 0.024 * S], 14, 8);
    const cable = makeMesh(`console_rear_cable_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // 3. Cantilevered Control Desk, Wrist Bolster, Tactile Key Banks, Radar Dial & Override Lever
  const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.deskH, L.deskD, 0.028 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.97
  }));
  const deskMesh = markNamedPart(makeMesh('console_desk', deskGeo, matHull));
  deskMesh.position.set(0, L.deskBaseY + L.deskH * 0.5, L.deskZ);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `console_desk_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.pedestalW * 0.44), L.plinthTopY + L.pedestalH * 0.62, -0.02 * S + L.pedestalD * 0.42],
      [sx * (L.deskW * 0.42), L.deskBaseY + 0.02 * S, L.deskZ + L.deskD * 0.34],
      [0.022 * S, 0.018 * S],
      matMetal,
      { embed: 0.025 * S, parent: animGroup }
    );
  }

  const wristGeo = makeRoundedBox(L.deskW * 0.78, 0.032 * S, 0.068 * S, 0.014 * S, 2, 2.2);
  const wristPad = makeMesh('console_wrist_pad', wristGeo, matRubber);
  wristPad.position.set(0, L.deskTopY + 0.008 * S, L.deskZ + L.deskD * 0.43);
  animGroup.add(wristPad);
  wristGeo.dispose();

  // Slanted Operator Control Deck Sub-Assembly
  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskW * 0.56, 0.036 * S, 0.24 * S, 0.010 * S, 1, 2.6));
  const deckPlate = markNamedPart(makeMesh('console_key_deck', deckPlateGeo, matDark));
  deckPlate.position.set(-L.deskW * 0.08, L.deskTopY + 0.024 * S, L.deskZ + 0.11 * S);
  deckPlate.rotation.x = 0.24;
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const keyBankGeo = makeRoundedBox(0.115 * S, 0.024 * S, 0.072 * S, 0.005 * S, 1, 2.4);
  for (let row = 0; row < 2; row++) {
    for (let col = -1; col <= 1; col++) {
      const kMat = (row === 0 && col === 1) ? matGlow : (row === 1 && col === -1 ? matAlert : matMetal);
      const key = makeMesh(`console_keybank_${row + 1}_${col + 2}`, keyBankGeo, kMat, false);
      key.position.set(
        -L.deskW * 0.08 + col * (0.145 * S),
        L.deskTopY + 0.044 * S - row * 0.022 * S,
        L.deskZ + 0.065 * S + row * 0.088 * S
      );
      key.rotation.x = 0.24;
      animGroup.add(key);
    }
  }
  keyBankGeo.dispose();

  // Circular Radar Telemetry Dial (Left Front Desk) with clipCircle Decal
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.16, 0], [L.rDial * 1.12, 0.026 * S],
    [L.rDial * 0.96, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const dialBezel = markNamedPart(makeMesh('console_radar_bezel', dialBezelGeo, matBrass));
  dialBezel.position.set(-L.deskW * 0.36, L.deskTopY - 0.004 * S, L.deskZ + 0.18 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matRadarDecal = makeCanvasDecal('mat_console_radar_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#0D1C26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    for (const f of [0.32, 0.62, 0.90]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * f, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rad * 0.9, cy);
    ctx2d.lineTo(cx + rad * 0.9, cy);
    ctx2d.moveTo(cx, cy - rad * 0.9);
    ctx2d.lineTo(cx, cy + rad * 0.9);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx + rad * 0.34, cy - rad * 0.28, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx - rad * 0.42, cy + rad * 0.22, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('console_radar_face', dialBezel, matRadarDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Right Magnetic Dock Pad + Articulated Emergency Override Lever (`lever_pivot`)
  const dockPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.018 * S, 0.16 * S, 0.008 * S, 1, 2.5));
  const dockPad = markNamedPart(makeMesh('console_dock_pad', dockPadGeo, matFrame));
  dockPad.position.set(L.deskW * 0.35, L.deskTopY + 0.004 * S, L.deskZ + 0.17 * S);
  animGroup.add(dockPad);
  dockPadGeo.dispose();

  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.125 * S, 0.010 * S, 1, 2.5));
  const leverBase = makeMesh('console_lever_housing', leverBaseGeo, matDark);
  leverBase.position.set(L.deskW * 0.34, L.deskTopY + 0.016 * S, L.deskZ - 0.01 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.deskW * 0.34, L.deskTopY + 0.032 * S, L.deskZ - 0.01 * S], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.35) * 0.75, 0, 0] });

  const leverShaftGeo = makeRoundedBox(0.018 * S, 0.145 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const leverShaft = makeMesh('console_lever_shaft', leverShaftGeo, matMetal);
  leverShaft.position.set(0, 0.068 * S, 0);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.2));
  const leverGrip = makeMesh('console_lever_grip', leverGripGeo, matAlert);
  leverGrip.position.set(0, 0.142 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 4. Upper Angled Recessed Main Display Hood + 512x256 Telemetry Screen + Protective Glass
  const hoodGroup = makeGroup('console_hood_group');
  hoodGroup.position.set(0, L.deskTopY + L.hoodH * 0.5 - 0.012 * S, L.hoodZ);
  hoodGroup.rotation.x = -0.14;
  animGroup.add(hoodGroup);

  const hoodGeo = makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.052 * S, 0.062 * S, 0.018 * S, { upAxis: '+z' });
  const hoodMesh = markNamedPart(makeMesh('console_monitor_hood', hoodGeo, matHull));
  hoodGroup.add(hoodMesh);
  hoodGeo.dispose();

  const bezelTrimGeo = makeRecessedPanel(L.hoodW * 0.94, L.hoodH * 0.88, 0.024 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const bezelTrim = makeMesh('console_screen_bezel', bezelTrimGeo, matDark);
  bezelTrim.position.set(0, 0, L.hoodD * 0.5 - 0.006 * S);
  hoodGroup.add(bezelTrim);
  bezelTrimGeo.dispose();

  const screenW = L.hoodW - 0.125 * S;
  const screenH = L.hoodH - 0.125 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.018 * S, 0.004 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('console_screen_backing', screenBackGeo, matDark));
  screenBack.position.set(0, 0, L.hoodD * 0.5 - 0.052 * S);
  hoodGroup.add(screenBack);
  screenBackGeo.dispose();

  const matMainDisplay = makeCanvasDecal('mat_console_main_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#081520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#153A52';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Orbital trajectory planet + rings
    const px = w * 0.30;
    const py = h * 0.54;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath(); ctx2d.arc(px, py, 56, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.ellipse(px, py, 92, 30, -0.35, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath(); ctx2d.arc(px + 72, py - 24, 9, 0, Math.PI * 2); ctx2d.fill();
    // Telemetry bars
    const bx = w * 0.58;
    const barVals = [0.84, 0.62, 0.92, 0.48];
    barVals.forEach((v, idx) => {
      const by = 66 + idx * 38;
      ctx2d.fillStyle = '#16354A';
      ctx2d.fillRect(bx, by, 175, 22);
      ctx2d.fillStyle = idx === 3 ? '#FF5A4E' : glowHex;
      ctx2d.fillRect(bx, by, 175 * v, 22);
    });
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ORBITAL BASE // SYS ONLINE', 24, 40, w - 48);
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PWR 94%  O2 NOMINAL', bx, 232, 195);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('console_main_screen_ui', screenBack, matMainDisplay, [screenW * 0.94, screenH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: hoodGroup
  });

  const glassGeo = makeRoundedBox(screenW * 0.98, screenH * 0.96, 0.008 * S, 0.002 * S, 1, 2.2);
  const glassMesh = makeMesh('console_screen_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, 0, L.hoodD * 0.5 - 0.022 * S);
  hoodGroup.add(glassMesh);
  glassGeo.dispose();

  // Chunky Corner Bolts on Monitor Hood & Hazard Stencil on Front Desk Apron
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`console_hood_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.hoodW * 0.5 - 0.028 * S), sy * (L.hoodH * 0.5 - 0.028 * S), L.hoodD * 0.5 + 0.004 * S);
      hoodGroup.add(bolt);
    }
  }
  rivetGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_console_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(w * 0.24, 12, w * 0.52, h - 24);
    ctx2d.fillStyle = '#F5C443';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SECTOR 07', w * 0.5, h * 0.64, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('console_front_hazard_plate', deskMesh, matHazardDecal, [L.deskW * 0.36, 0.058 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Top Diagnostic Core Bay (Hollow Recessed Cavity) + Spinning `core_pivot` + Hinged Armored Hatch (`lid_pivot`)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.036 * S, L.bayH * 0.74, 0.010 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('console_diagnostic_bay', bayGeo, matFrame));
  bayMesh.position.set(0, L.hoodTopY + L.bayH * 0.5 - 0.014 * S, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hoodTopY + L.bayH * 0.48, L.bayZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = makeMesh('console_quantum_core', coreGeo, matGlow, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreCollarGeo = makeLatheProfile([
    [0, 0], [L.rCore * 1.45, 0], [L.rCore * 1.35, 0.018 * S], [L.rCore * 0.9, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const coreCollar = makeMesh('console_core_socket_ring', coreCollarGeo, matBrass);
  coreCollar.position.set(0, L.hoodTopY + 0.004 * S, L.bayZ);
  animGroup.add(coreCollar);
  coreCollarGeo.dispose();

  // Hinged Armored Maintenance Hatch (`lid_pivot` at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidThick = 0.036 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.022 * S, lidThick, L.bayD + 0.024 * S, 0.010 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const lidMesh = markNamedPart(makeMesh('console_diagnostic_hatch', lidGeo, matHull));
  lidMesh.position.set(0, lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const handlePts = [
    [-0.08 * S, lidThick - 0.004 * S, L.bayD * 0.82],
    [-0.08 * S, lidThick + 0.024 * S, L.bayD * 0.82],
    [0.08 * S, lidThick + 0.024 * S, L.bayD * 0.82],
    [0.08 * S, lidThick - 0.004 * S, L.bayD * 0.82]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 10, 8);
  const hatchHandle = makeMesh('console_hatch_handle', handleGeo, matBrass);
  lidOffset.add(hatchHandle);
  handleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.055 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`console_hatch_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.bayW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Optional Asymmetric Left-Side Comms Antenna Mast & Telemetry Dish (`hasCommsArray`)
  if (hasCommsArray) {
    const mastX = L.deskW * 0.5 + 0.045 * S;
    const mastZ = L.hoodZ - 0.02 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.06 * S, -0.05 * S], [0.06 * S, -0.05 * S], [0.05 * S, 0.05 * S], [-0.06 * S, 0.05 * S]],
      0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const mastBracket = makeMesh('console_comms_bracket', bracketGeo, matFrame);
    mastBracket.position.set(L.hoodW * 0.5 + 0.018 * S, L.deskTopY + L.hoodH * 0.52, mastZ);
    animGroup.add(mastBracket);
    bracketGeo.dispose();

    const mastBaseY = L.deskTopY + 0.02 * S;
    const mastTopY = L.hoodTopY + 0.34 * S;
    makeStrutBetween(
      'console_comms_mast',
      [mastX, mastBaseY, mastZ],
      [mastX, mastTopY, mastZ],
      [0.018 * S, 0.012 * S],
      matMetal,
      { embed: 0.02 * S, parent: animGroup }
    );
    makeStrutBetween(
      'console_comms_arm',
      [L.hoodW * 0.5 - 0.01 * S, L.deskTopY + L.hoodH * 0.52, mastZ],
      [mastX, L.deskTopY + L.hoodH * 0.52, mastZ],
      [0.014 * S, 0.014 * S],
      matFrame,
      { embed: 0.018 * S, parent: animGroup }
    );

    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.42, 0.006 * S], [L.rDish * 0.85, 0.026 * S],
      [L.rDish, 0.046 * S], [L.rDish * 0.94, 0.052 * S], [L.rDish * 0.35, 0.020 * S], [0, 0.014 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('console_comms_dish', dishGeo, matHull));
    dishMesh.position.set(mastX + 0.018 * S, mastTopY - 0.08 * S, mastZ + 0.012 * S);
    dishMesh.rotation.set(0.95, 0.42, -0.35);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const beacon = makeMesh('console_comms_beacon', beaconGeo, matAlert, false);
    beacon.position.set(mastX, mastTopY + 0.014 * S, mastZ);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.hoodTopY + L.bayH * 0.55, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidThick, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.deskW * 0.35, L.deskTopY + 0.015 * S, L.deskZ + 0.17 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });

  addAutoCollider([plinthMesh, pedMesh, deskMesh], {
    name: 'col_console_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoodMesh, bayMesh], {
    name: 'col_console_hood',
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