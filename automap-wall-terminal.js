// Asset: automap_wall_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted retro-futuristic automap CRT terminal with hinged armored visor hood,
// prismatic sliding keypad deck, side sync lever, and optional armored power conduits.

export const meta = {
  id: 'automap_wall_terminal',
  name: 'Automap Wall Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_terminal', 'openable_visor', 'sliding_deck', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'terminal', 'automap', 'crt', 'wall_mounted', 'scifi', 'console', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Data-cartridge dock on the sliding keypad deck for small pickups or status beacons',
    top_stack: 'Top surface of the hinged armored visor hood for small props or indicator modules',
    pipe_port_l: 'Left side armored conduit port for wall cable or pipe routing',
    pipe_port_r: 'Right side armored conduit port for wall cable or pipe routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amber_bunker',
      options: ['amber_bunker', 'cobalt_station', 'hazard_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 1.04,
      step: 0.04
    },
    hasSideConduits: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amber Bunker Automap',
      values: { colorway: 'amber_bunker', accentColor: '', terminalWidth: 0.78, hasSideConduits: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Compact Unit',
      values: { colorway: 'cobalt_station', accentColor: '', terminalWidth: 0.64, hasSideConduits: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Foundry Master Map',
      values: { colorway: 'hazard_foundry', accentColor: '', terminalWidth: 1.04, hasSideConduits: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Station Map',
      values: { colorway: 'cobalt_station', accentColor: '#00E5FF', terminalWidth: 0.84, hasSideConduits: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Flush Corridor Unit',
      values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', terminalWidth: 0.92, hasSideConduits: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_data_cartridge',
    'wall_power_junction_box',
    'corridor_status_beacon',
    'armored_cable_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amber_bunker', 'cobalt_station', 'hazard_foundry'], 'amber_bunker');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalWidth = clamp(options.terminalWidth, 0.64, 1.04, 0.78);
  const hasSideConduits = options.hasSideConduits !== undefined ? Boolean(options.hasSideConduits) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalWidth, hasSideConduits, openAmount, nightMode, scale: scaleVal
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
    amber_bunker:   { body: '#8C897A', trim: '#3B3F46', metal: '#B8C0C8', dark: '#2E333B', accent: '#C93B4B', glow: '#FF9E2C', screenBg: '#191208' },
    cobalt_station: { body: '#6D7E94', trim: '#2E3642', metal: '#C2CCD6', dark: '#262D38', accent: '#2F6FD6', glow: '#00E5FF', screenBg: '#071520' },
    hazard_foundry: { body: '#C89B3C', trim: '#34383F', metal: '#A6B0BA', dark: '#292D34', accent: '#D94E2A', glow: '#56E37A', screenBg: '#091A10' }
  };
  const pal = PALETTES[colorway] || PALETTES.amber_bunker;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const wallPlateW = (terminalWidth + 0.10) * S;
  const wallPlateH = 0.96 * S;
  const wallPlateD = 0.042 * S;
  const bodyW = terminalWidth * S;
  const screenBayH = 0.56 * S;
  const lowerBayH = 0.28 * S;
  const bodyD = 0.28 * S;
  const lowerD = 0.32 * S;
  const totalBodyH = screenBayH + lowerBayH;
  const screenCenterY = lowerBayH * 0.5 + screenBayH * 0.5 - totalBodyH * 0.5 + 0.04 * S;
  const lowerCenterY = -totalBodyH * 0.5 + lowerBayH * 0.5 + 0.04 * S;
  const bodyTopY = screenCenterY + screenBayH * 0.5;
  const bodyBotY = lowerCenterY - lowerBayH * 0.5;
  const bodyFrontZ = wallPlateD + bodyD;
  const lowerFrontZ = wallPlateD + lowerD;
  const lidHingeY = bodyTopY - 0.012 * S;
  const lidHingeZ = wallPlateD + bodyD * 0.36;
  const lidW = bodyW * 0.90;
  const lidTopLen = bodyFrontZ - lidHingeZ + 0.036 * S;
  const lidDropH = screenBayH * 0.84;
  const rDial = 0.026 * S;
  const rTrackball = 0.024 * S;
  const rConduit = 0.022 * S;
  const rBeacon = 0.028 * S;

  const L = strictLayout({
    S, wallPlateW, wallPlateH, wallPlateD, bodyW, screenBayH, lowerBayH,
    bodyD, lowerD, totalBodyH, screenCenterY, lowerCenterY, bodyTopY, bodyBotY,
    bodyFrontZ, lowerFrontZ, lidHingeY, lidHingeZ, lidW, lidTopLen, lidDropH,
    rDial, rTrackball, rConduit, rBeacon, hasSideConduits
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_term_body', 'primary_surface', {
    color: pal.body, roughness: 0.70, metalness: 0.05, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_term_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_term_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_term_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matAccent = makeMat('mat_term_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_term_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_automap_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx2d.lineWidth = 1;
    for (let x = 24; x < w; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 42); ctx2d.lineTo(x, h - 42); ctx2d.stroke();
    }
    for (let y = 48; y < h - 36; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(20, y); ctx2d.lineTo(w - 20, y); ctx2d.stroke();
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 16, w - 36, h - 32);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AUTOMAP // SEC-04B', 30, 44, w - 180);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SYNC: OK', w - 132, 44, 108);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 110); ctx2d.lineTo(175, 110); ctx2d.lineTo(175, 160);
    ctx2d.lineTo(250, 160); ctx2d.lineTo(250, 96); ctx2d.lineTo(395, 96);
    ctx2d.lineTo(395, 220); ctx2d.lineTo(310, 220); ctx2d.lineTo(310, 290);
    ctx2d.lineTo(150, 290); ctx2d.lineTo(150, 225); ctx2d.lineTo(64, 225);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.10)';
    ctx2d.fill();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(274, 122, 92, 68);
    ctx2d.strokeRect(86, 134, 62, 66);
    ctx2d.beginPath();
    ctx2d.moveTo(148, 168); ctx2d.lineTo(274, 168);
    ctx2d.moveTo(320, 190); ctx2d.lineTo(320, 255); ctx2d.lineTo(205, 255);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(320, 156, 20, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(212, 168); ctx2d.lineTo(192, 158); ctx2d.lineTo(198, 168); ctx2d.lineTo(192, 178);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('GRID 128M   EXIT: NE-02', 30, h - 28, w - 60);

    ctx2d.fillStyle = 'rgba(0,0,0,0.22)';
    for (let y = 0; y < h; y += 6) ctx2d.fillRect(0, y, w, 2);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_term_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A938';
    for (let i = -h; i < w; i += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, h); ctx2d.lineTo(i + 10, h); ctx2d.lineTo(i + 26, 0); ctx2d.lineTo(i + 16, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(28, 10, w - 56, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 12, w - 60, h - 24);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAP-UNIT MK4', w * 0.5, h * 0.63, w - 76);
  }, { width: 256, height: 64, transparent: false, roughness: 0.42, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amber_bunker;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_term_body) matByName.mat_term_body.color.set(p.body);
    if (matByName.mat_term_trim) matByName.mat_term_trim.color.set(p.trim);
    if (matByName.mat_term_metal) matByName.mat_term_metal.color.set(p.metal);
    if (matByName.mat_term_dark) matByName.mat_term_dark.color.set(p.dark);
    if (matByName.mat_term_accent) matByName.mat_term_accent.color.set(p.accent);
    if (matByName.mat_term_glow) {
      matByName.mat_term_glow.color.set(gHex);
      setDayEmissive(matByName.mat_term_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_term_glow, gHex, 1.45);
    }
    if (matByName.mat_automap_screen) {
      setDayEmissive(matByName.mat_automap_screen, gHex, 0.42);
      setNightEmissive(matByName.mat_automap_screen, gHex, 1.15);
    }
  });

  // --- Wall Mounting Plate & Back Detail (flush at z = 0) ---
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallPlateW, L.wallPlateH, L.wallPlateD, 0.012 * S, 2, smooth));
  const wallPlate = markNamedPart(makeMesh('wall_mount_plate', wallPlateGeo, matDark));
  wallPlate.position.set(0, 0.03 * S, L.wallPlateD * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.wallPlateW * 0.5 - 0.036 * S), 0.03 * S + sy * (L.wallPlateH * 0.5 - 0.042 * S), L.wallPlateD - 0.004 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const backGrommetGeo = makeRoundedBox(L.bodyW * 0.42, 0.16 * S, 0.016 * S, 0.008 * S, 1, 2.6);
  const backGrommet = makeMesh('back_cable_grommet', backGrommetGeo, matTrim);
  backGrommet.position.set(0, 0.02 * S, 0.008 * S);
  animGroup.add(backGrommet);
  backGrommetGeo.dispose();

  // --- Primary Upper CRT Screen Bay (True Recessed Cavity) ---
  const screenBorder = 0.052 * S;
  const recessDepth = 0.072 * S;
  const upperBayGeo = makeRecessedPanel(L.bodyW, L.screenBayH, L.bodyD, screenBorder, recessDepth, 0.014 * S, { face: '+z' });
  const upperBay = markNamedPart(makeMesh('terminal_screen_bay', upperBayGeo, matBody));
  upperBay.position.set(0, L.screenCenterY, L.wallPlateD + L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(upperBay);
  upperBayGeo.dispose();

  const innerScreenW = L.bodyW - screenBorder * 2.25;
  const innerScreenH = L.screenBayH - screenBorder * 2.25;
  const screenBackZ = L.bodyFrontZ - 0.008 * S - recessDepth + 0.010 * S;
  const crtPlateGeo = makeRoundedBox(innerScreenW, innerScreenH, 0.016 * S, 0.006 * S, 1, 2.5);
  const crtPlate = markNamedPart(makeMesh('crt_screen_plate', crtPlateGeo, matDark));
  crtPlate.position.set(0, L.screenCenterY, screenBackZ);
  animGroup.add(crtPlate);
  crtPlateGeo.dispose();

  mountSurfaceDecal('automap_screen_decal', crtPlate, matScreenDecal, [innerScreenW * 0.94, innerScreenH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crtGlassGeo = makeRoundedBox(innerScreenW * 0.98, innerScreenH * 0.96, 0.008 * S, 0.004 * S, 1, 2.4);
  const crtGlass = markNamedPart(makeMesh('crt_protective_glass', crtGlassGeo, matGlass, false));
  crtGlass.position.set(0, L.screenCenterY, screenBackZ + 0.022 * S);
  animGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // --- Lower Sloped Control Pedestal & Recessed Deck Bay ---
  const lowerBayGeo = makeRecessedPanel(L.bodyW * 1.02, L.lowerBayH, L.lowerD, 0.044 * S, 0.14 * S, 0.014 * S, { face: '+z' });
  const lowerBay = markNamedPart(makeMesh('terminal_lower_bay', lowerBayGeo, matBody));
  lowerBay.position.set(0, L.lowerCenterY, L.wallPlateD + L.lowerD * 0.5 - 0.008 * S);
  animGroup.add(lowerBay);
  lowerBayGeo.dispose();

  // Corner bumper guards & top cooling fins
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, L.bodyD * 0.42, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [tag, by] of [['top', L.bodyTopY - 0.028 * S], ['bot', L.bodyBotY + 0.028 * S]]) {
      const bumper = makeMesh(`chassis_bumper_${sx > 0 ? 'l' : 'r'}_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), by, L.bodyFrontZ - L.bodyD * 0.24);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const finGeo = makeRoundedBox(L.bodyW * 0.62, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`top_heatsink_fin_${i + 1}`, finGeo, matDark);
    fin.position.set(0, L.bodyTopY + 0.006 * S, L.wallPlateD + 0.032 * S + i * 0.024 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Front status strip, rotary dial & ID nameplate between upper and lower bays
  const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.062 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const strip = markNamedPart(makeMesh('front_status_strip', stripGeo, matTrim));
  strip.position.set(0, L.lowerCenterY + L.lowerBayH * 0.5 - 0.004 * S, L.lowerFrontZ - 0.016 * S);
  animGroup.add(strip);
  stripGeo.dispose();

  mountSurfaceDecal('terminal_nameplate_decal', strip, matBadgeDecal, [0.22 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`status_led_${i + 1}`, ledGeo, i === 0 ? matGlow : matAccent, false);
    led.position.set(-L.bodyW * 0.34 + i * 0.034 * S, L.lowerCenterY + L.lowerBayH * 0.5 - 0.004 * S, L.lowerFrontZ + 0.002 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.016 * S], [L.rDial * 0.82, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const dial = markNamedPart(makeMesh('tuning_dial', dialGeo, matMetal));
  dial.rotation.x = Math.PI * 0.5;
  dial.position.set(L.bodyW * 0.34, L.lowerCenterY + L.lowerBayH * 0.5 - 0.004 * S, L.lowerFrontZ - 0.004 * S);
  animGroup.add(dial);
  dialGeo.dispose();

  // --- Articulated Joint 1: Hinged Armored Visor Hood (lid_pivot at upper-rear rim) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.024 * S], [0.018 * S, -0.024 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`visor_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.lidW * 0.38), 0.006 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const visorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.028 * S, L.lidTopLen, 0.008 * S, 2, smooth));
  const visorTop = markNamedPart(makeMesh('visor_hood_top', visorTopGeo, matBody));
  visorTop.position.set(0, 0.020 * S, L.lidTopLen * 0.5 - 0.008 * S);
  lidOffset.add(visorTop);
  visorTopGeo.dispose();

  const visorShieldPts = [
    [-L.lidW * 0.5, 0],
    [L.lidW * 0.5, 0],
    [L.lidW * 0.46, -L.lidDropH],
    [-L.lidW * 0.46, -L.lidDropH]
  ];
  const visorShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorShieldPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const visorShield = markNamedPart(makeMesh('visor_front_shield', visorShieldGeo, matTrim));
  visorShield.position.set(0, 0.016 * S, L.lidTopLen - 0.018 * S);
  lidOffset.add(visorShield);
  visorShieldGeo.dispose();

  const handleBarGeo = makeRoundedBox(L.lidW * 0.36, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const visorHandle = makeMesh('visor_grab_handle', handleBarGeo, matMetal);
  visorHandle.position.set(0, -L.lidDropH * 0.78, L.lidTopLen + 0.006 * S);
  lidOffset.add(visorHandle);
  handleBarGeo.dispose();

  const visorStripeGeo = makeRoundedBox(L.lidW * 0.72, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const visorStripe = makeMesh('visor_accent_stripe', visorStripeGeo, matAccent);
  visorStripe.position.set(0, -L.lidDropH * 0.24, L.lidTopLen - 0.002 * S);
  lidOffset.add(visorStripe);
  visorStripeGeo.dispose();

  // --- Articulated Joint 2: Prismatic Sliding Keypad & Cartridge Deck ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_deck_pivot', animGroup, [0, L.lowerCenterY - 0.028 * S, L.lowerFrontZ - 0.12 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.16 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerDeckOffset = makeOffsetGroup(drawerPivot, 'drawer_deck_offset', { pos: [0, 0, openAmount * 0.14 * S] });

  const deckW = L.bodyW * 0.84;
  const deckD = 0.20 * S;
  const deckTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.048 * S, deckD, 0.010 * S, 2, smooth));
  const deckTray = markNamedPart(makeMesh('keypad_deck_tray', deckTrayGeo, matDark));
  deckTray.position.set(0, 0, 0.04 * S);
  drawerDeckOffset.add(deckTray);
  deckTrayGeo.dispose();

  const keyGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.5);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 5; col++) {
      const kx = -deckW * 0.34 + col * 0.044 * S;
      const kz = 0.015 * S + row * 0.038 * S;
      const keyMesh = makeMesh(`deck_key_${row}_${col}`, keyGeo, row === 1 && col === 4 ? matAccent : matMetal);
      keyMesh.position.set(kx, 0.028 * S, kz);
      drawerDeckOffset.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const trackballCollarGeo = makeLatheProfile([
    [0, 0], [L.rTrackball * 1.25, 0], [L.rTrackball * 1.25, 0.012 * S], [L.rTrackball * 0.98, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const trackballCollar = makeMesh('deck_trackball_collar', trackballCollarGeo, matTrim);
  trackballCollar.position.set(deckW * 0.26, 0.020 * S, 0.042 * S);
  drawerDeckOffset.add(trackballCollar);
  trackballCollarGeo.dispose();

  const trackball = markNamedPart(makeMesh('deck_trackball', new THREE.SphereGeometry(L.rTrackball, 12, 10), matAccent));
  trackball.position.set(deckW * 0.26, 0.036 * S, 0.042 * S);
  drawerDeckOffset.add(trackball);

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.068 * S, 0.005 * S, 1, 2.6));
  const cartMesh = makeMesh('data_cartridge_module', cartGeo, matBody);
  cartMesh.position.set(deckW * 0.04, 0.032 * S, 0.095 * S);
  drawerDeckOffset.add(cartMesh);
  cartGeo.dispose();

  const cartGlowGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const cartGlow = makeMesh('data_cartridge_led', cartGlowGeo, matGlow, false);
  cartGlow.position.set(deckW * 0.04, 0.040 * S, 0.126 * S);
  drawerDeckOffset.add(cartGlow);
  cartGlowGeo.dispose();

  // --- Articulated Joint 3: Right-Side Manual Sync Lever ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bodyW * 0.5 - 0.012 * S, L.lowerCenterY + 0.02 * S, L.wallPlateD + L.lowerD * 0.45], {
    role: 'sync_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 0.85, 0, 0] });

  const leverHubGeo = makeLatheProfile([[0, -0.018 * S], [0.028 * S, -0.018 * S], [0.028 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matDark);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('lever_arm_rod', [-0.012 * S, 0, 0], [-0.028 * S, 0.15 * S, 0.02 * S], [0.010 * S, 0.009 * S], matMetal, {
    embed: 0.012 * S, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, -0.028 * S], [0.018 * S, -0.024 * S], [0.022 * S, 0], [0.018 * S, 0.024 * S], [0, 0.028 * S]
  ], 10);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matAccent));
  leverKnob.rotation.z = Math.PI * 0.5;
  leverKnob.position.set(-0.044 * S, 0.15 * S, 0.02 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // --- Structure Knob: Armored Side Conduits & Telemetry Beacon Mast ---
  if (L.hasSideConduits) {
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.12 * S, 0.095 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const jBox = makeMesh(`side_junction_box_${sx > 0 ? 'l' : 'r'}`, jBoxGeo, matDark);
      jBox.position.set(sx * (L.bodyW * 0.5 + 0.028 * S), L.screenCenterY - 0.06 * S, L.wallPlateD + 0.068 * S);
      animGroup.add(jBox);

      const tubePts = [
        [sx * (L.bodyW * 0.5 + 0.032 * S), L.screenCenterY - 0.11 * S, L.wallPlateD + 0.068 * S],
        [sx * (L.bodyW * 0.5 + 0.068 * S), L.lowerCenterY + 0.06 * S, L.wallPlateD + 0.088 * S],
        [sx * (L.bodyW * 0.5 + 0.056 * S), L.lowerCenterY - 0.05 * S, L.wallPlateD + 0.095 * S],
        [sx * (L.bodyW * 0.5 - 0.010 * S), L.lowerCenterY - 0.06 * S, L.wallPlateD + 0.110 * S]
      ];
      const conduitGeo = makeTaperedTube(tubePts, [L.rConduit, L.rConduit * 0.92, L.rConduit * 0.92, L.rConduit], 14, 10);
      const conduit = makeMesh(`armored_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matMetal);
      animGroup.add(conduit);
      conduitGeo.dispose();
    }
    jBoxGeo.dispose();

    // Left-side telemetry antenna mast (strictly outside lid_pivot width for zero sweep clipping)
    const mastX = L.bodyW * 0.5 + 0.046 * S;
    const mastZ = L.wallPlateD + 0.072 * S;
    makeStrutBetween('telemetry_antenna_mast', [mastX, L.screenCenterY - 0.02 * S, mastZ], [mastX, L.bodyTopY + 0.22 * S, mastZ], [0.014 * S, 0.009 * S], matMetal, {
      embed: 0.015 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [mastX, L.bodyTopY + 0.23 * S, mastZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y']
    }));
    const beaconBaseGeo = makeLatheProfile([[0, -0.018 * S], [L.rBeacon * 1.15, -0.018 * S], [L.rBeacon * 1.15, 0.006 * S], [0, 0.006 * S]], 10);
    const beaconBase = makeMesh('beacon_collar', beaconBaseGeo, matDark);
    corePivot.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('beacon_core_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconDome.position.set(0, 0.018 * S, 0);
    corePivot.add(beaconDome);
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.22 * S, 0.14 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`side_armor_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matTrim);
      cap.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.screenCenterY, L.wallPlateD + L.bodyD * 0.48);
      animGroup.add(cap);
    }
    capGeo.dispose();
  }

  // --- Standard Hardware Sockets & Analytical Colliders ---
  addSocket('interior_socket', drawerDeckOffset, [deckW * 0.04, 0.044 * S, 0.095 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.036 * S, L.lidTopLen * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_l', animGroup, [L.bodyW * 0.5 + (L.hasSideConduits ? 0.062 : 0.018) * S, L.screenCenterY - 0.06 * S, L.wallPlateD + 0.068 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('pipe_port_r', animGroup, [-(L.bodyW * 0.5 + (L.hasSideConduits ? 0.062 : 0.018) * S), L.screenCenterY - 0.06 * S, L.wallPlateD + 0.068 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_terminal_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerDeckOffset, {
    name: 'col_terminal_deck',
    type: 'box',
    parentNode: drawerDeckOffset,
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