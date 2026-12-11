// Asset: self_destruct_console | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Interactive armored self-destruct terminal with hinged safety cover, arming lever, countdown display, and optional strobe beacon.

export const meta = {
  id: 'self_destruct_console',
  name: 'Self-Destruct Console',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_safety_cover', 'customizable_colorway'],
  sceneTags: ['scifi', 'industrial', 'console', 'trigger', 'hazard', 'self_destruct', 'control_panel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Centered over the main self-destruct button bay for trigger VFX or status holographic rings',
    top_stack: 'Flat armored top of the monitor hood for stacking small props, keycards, or status beacons',
    slot_1: 'Right-hand security keycard and override deck bay for key pickups or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_bunker',
      options: ['hazard_bunker', 'orbital_command', 'crimson_reactor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasWarningBeacon: {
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
      label: 'Hazard Bunker Terminal',
      values: { colorway: 'hazard_bunker', accentColor: '', consoleWidth: 0.86, hasWarningBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bridge Override',
      values: { colorway: 'orbital_command', accentColor: '', consoleWidth: 0.68, hasWarningBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Reactor Core Detonator',
      values: { colorway: 'crimson_reactor', accentColor: '', consoleWidth: 1.12, hasWarningBeacon: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Alert Countdown',
      values: { colorway: 'crimson_reactor', accentColor: '#FF2A4B', consoleWidth: 0.90, hasWarningBeacon: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Command Desk',
      values: { colorway: 'orbital_command', accentColor: '#00E5FF', consoleWidth: 1.04, hasWarningBeacon: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_keycard_reader',
    'wall_warning_klaxon',
    'industrial_power_conduit',
    'blast_door_control_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_bunker', 'orbital_command', 'crimson_reactor'], 'hazard_bunker');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.68, 1.12, 0.86);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasWarningBeacon, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_bunker:   { body: '#5A636E', dark: '#2B3038', trim: '#D4A24C', hazard: '#E8A825', steel: '#B4C0CC', core: '#FF2A3C', screen: '#FF7A2F' },
    orbital_command: { body: '#C8D1DC', dark: '#303846', trim: '#526075', hazard: '#E69A28', steel: '#DCE4EE', core: '#FF3B5C', screen: '#00E5FF' },
    crimson_reactor: { body: '#6D343C', dark: '#27232A', trim: '#C89B46', hazard: '#F2B029', steel: '#A8B3BF', core: '#FF2442', screen: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_bunker;
  const coreHex = resolveHex(accentColor, pal.core);
  const screenHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const W = consoleWidth * S;
  const D = 0.56 * S;
  const footH = 0.032 * S;
  const plinthH = 0.088 * S;
  const plinthW = W + 0.072 * S;
  const plinthD = D + 0.068 * S;
  const pedW = W * 0.78;
  const pedH = 0.64 * S;
  const pedD = D * 0.70;
  const pedY0 = footH + plinthH - 0.012 * S;
  const deckY0 = pedY0 + pedH - 0.016 * S;
  const deckFrontZ = D * 0.50;
  const deckRearTopZ = -D * 0.14;
  const deckFrontLipY = 0.13 * S;
  const deckRearTopY = 0.31 * S;
  const deckSpanZ = deckFrontZ - deckRearTopZ;
  const deckSpanY = deckRearTopY - deckFrontLipY;
  const deckSlopeRad = Math.atan2(deckSpanY, deckSpanZ);
  const deckMidZ = (deckFrontZ + deckRearTopZ) * 0.5;
  const deckMidY = deckY0 + (deckFrontLipY + deckRearTopY) * 0.5;
  const hoodW = W * 0.84;
  const hoodH = 0.30 * S;
  const hoodD = D * 0.36;
  const hoodCenterY = deckY0 + deckRearTopY + hoodH * 0.5 - 0.012 * S;
  const hoodCenterZ = -D * 0.30;
  const hoodTopY = hoodCenterY + hoodH * 0.5;
  const rCollar = 0.092 * S;
  const rButton = 0.066 * S;
  const btnAlongDeck = -0.022 * S;
  const btnCenterY = deckMidY - btnAlongDeck * Math.sin(deckSlopeRad);
  const btnCenterZ = deckMidZ + btnAlongDeck * Math.cos(deckSlopeRad);
  const lidHingeOffsetAlong = -rCollar - 0.012 * S;
  const lidHingeY = btnCenterY - lidHingeOffsetAlong * Math.sin(deckSlopeRad) + 0.018 * S * Math.cos(deckSlopeRad);
  const lidHingeZ = btnCenterZ + lidHingeOffsetAlong * Math.cos(deckSlopeRad) + 0.018 * S * Math.sin(deckSlopeRad);
  const leverX = W * 0.32;
  const leverAlong = 0.012 * S;
  const leverY = deckMidY - leverAlong * Math.sin(deckSlopeRad);
  const leverZ = deckMidZ + leverAlong * Math.cos(deckSlopeRad);

  const L = strictLayout({
    S, W, D, footH, plinthH, plinthW, plinthD,
    pedW, pedH, pedD, pedY0, deckY0,
    deckFrontZ, deckRearTopZ, deckFrontLipY, deckRearTopY,
    deckSpanZ, deckSpanY, deckSlopeRad, deckMidZ, deckMidY,
    hoodW, hoodH, hoodD, hoodCenterY, hoodCenterZ, hoodTopY,
    rCollar, rButton, btnAlongDeck, btnCenterY, btnCenterZ,
    lidHingeY, lidHingeZ, leverX, leverY, leverZ,
    hasWarningBeacon
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);
  const matBody = makeMat('mat_console_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_console_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_console_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_console_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_console_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.64, metalness: 0.04, weathering: 'subtle'
  });
  const matGlass = makeMat('mat_console_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matButtonCore = makeMat('mat_button_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedStatus = makeMat('mat_led_status', 'emissive_core', {
    color: screenHex, roughness: 0.16, metalness: 0.10,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.24,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = screenHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = coreHex;
    ctx2d.fillRect(26, 26, w - 52, 46);
    ctx2d.fillStyle = '#0B0E12';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SELF-DESTRUCT PROTOCOL', w * 0.5, 49, w - 72);
    ctx2d.fillStyle = screenHex;
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText(openAmount >= 0.5 ? 'T-00:45' : 'STANDBY', w * 0.5, 136, w - 64);
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.fillRect(36, 188, w - 72, 26);
    ctx2d.fillStyle = openAmount >= 0.5 ? coreHex : '#3FB950';
    ctx2d.fillRect(40, 192, (w - 80) * (0.28 + openAmount * 0.68), 18);
    ctx2d.fillStyle = '#B8C8D8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText(openAmount >= 0.5 ? 'STATUS: ARMED // CONFIRM' : 'AUTH: DUAL KEY REQUIRED', w * 0.5, 234, w - 72);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.30,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1F242B';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 18, h);
      ctx2d.lineTo(i - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(20, 26, w - 40, h - 52);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 30, w - 48, h - 60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // DETONATOR', w * 0.5, h * 0.5, w - 64);
  }, { width: 256, height: 128, roughness: 0.54, metalness: 0.08 });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rDial = w * 0.45;
    ctx2d.fillStyle = '#181E26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rDial, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#FF3B5C' : '#DCE4EE';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rDial * 0.68), cy + Math.sin(a) * (rDial * 0.68));
      ctx2d.lineTo(cx + Math.cos(a) * (rDial * 0.86), cy + Math.sin(a) * (rDial * 0.86));
      ctx2d.stroke();
    }
    const needleAng = Math.PI * 0.85 + openAmount * Math.PI * 1.15;
    ctx2d.strokeStyle = '#FF3B5C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * (rDial * 0.68), cy + Math.sin(needleAng) * (rDial * 0.68));
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CORE', cx, cy + rDial * 0.56, rDial * 0.9);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_bunker;
    const cHex = rHex(applied.accentColor, p.core);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_console_body) matByName.mat_console_body.color.set(p.body);
    if (matByName.mat_console_dark) matByName.mat_console_dark.color.set(p.dark);
    if (matByName.mat_console_trim) matByName.mat_console_trim.color.set(p.trim);
    if (matByName.mat_console_steel) matByName.mat_console_steel.color.set(p.steel);
    if (matByName.mat_console_hazard) matByName.mat_console_hazard.color.set(p.hazard);
    if (matByName.mat_button_core) {
      matByName.mat_button_core.color.set(cHex);
      setDayEmissive(matByName.mat_button_core, cHex, 0.28);
      setNightEmissive(matByName.mat_button_core, cHex, 1.55);
    }
    if (matByName.mat_led_status) {
      matByName.mat_led_status.color.set(sHex);
      setDayEmissive(matByName.mat_led_status, sHex, 0.24);
      setNightEmissive(matByName.mat_led_status, sHex, 1.35);
    }
    if (matByName.mat_screen_decal) {
      setDayEmissive(matByName.mat_screen_decal, sHex, 0.30);
      setNightEmissive(matByName.mat_screen_decal, sHex, 1.15);
    }
  });

  // 1. Floor Plinth & Heavy Stabilizer Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`console_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }));
  const plinthMesh = markNamedPart(makeMesh('console_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.92, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const frontBumper = makeMesh('plinth_hazard_bumper', bumperGeo, matHazard);
  frontBumper.position.set(0, L.footH + L.plinthH * 0.52, L.plinthD * 0.5 - 0.006 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  // 2. Tapered Armored Pedestal + Front/Rear/Side Panels
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, { segments: 2, smoothness: smoothVal, taper: 0.95 }));
  const pedMesh = markNamedPart(makeMesh('console_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.pedY0 + L.pedH * 0.5, -0.02 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const frontHatchGeo = makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.64, 0.036 * S, 0.032 * S, 0.018 * S, 0.008 * S, { face: '+z' });
  const frontHatch = markNamedPart(makeMesh('pedestal_front_hatch', frontHatchGeo, matDark));
  frontHatch.position.set(0, L.pedY0 + L.pedH * 0.48, -0.02 * S + L.pedD * 0.5 + 0.006 * S);
  animGroup.add(frontHatch);
  frontHatchGeo.dispose();

  mountSurfaceDecal('pedestal_hazard_stencil', frontHatch, matHazardDecal, [L.pedW * 0.56, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const sideVentGeoL = makeRecessedPanel(0.032 * S, L.pedH * 0.56, L.pedD * 0.54, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' });
  const sideVentGeoR = makeRecessedPanel(0.032 * S, L.pedH * 0.56, L.pedD * 0.54, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' });
  const sideVentL = makeMesh('pedestal_vent_l', sideVentGeoL, matDark);
  sideVentL.position.set(L.pedW * 0.5 + 0.005 * S, L.pedY0 + L.pedH * 0.50, -0.02 * S);
  animGroup.add(sideVentL);
  const sideVentR = makeMesh('pedestal_vent_r', sideVentGeoR, matDark);
  sideVentR.position.set(-L.pedW * 0.5 - 0.005 * S, L.pedY0 + L.pedH * 0.50, -0.02 * S);
  animGroup.add(sideVentR);
  sideVentGeoL.dispose();
  sideVentGeoR.dispose();

  // Rear Service Bay & Braided Power Conduits (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.pedW * 0.70, L.pedH * 0.68, 0.038 * S, 0.032 * S, 0.018 * S, 0.008 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.pedY0 + L.pedH * 0.50, -0.02 * S - L.pedD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.48, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.4));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`rear_cooling_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set(0, L.pedY0 + L.pedH * (0.28 + fi * 0.13), -0.02 * S - L.pedD * 0.5 - 0.020 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rConduit = 0.020 * S;
  for (const sx of [-1, 1]) {
    const cx = sx * L.pedW * 0.34;
    const cablePts = [
      [cx, L.deckY0 + 0.08 * S, -L.D * 0.36],
      [cx, L.deckY0 - 0.04 * S, -L.D * 0.46],
      [cx * 1.06, L.pedY0 + L.pedH * 0.42, -L.D * 0.45],
      [cx * 1.04, L.pedY0 + 0.06 * S, -L.D * 0.34]
    ];
    const cableGeo = makeTaperedTube(cablePts, rConduit, 16, 8, { profile: 'round' });
    const cableMesh = makeMesh(`rear_power_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matDark);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 3. Slanted Ergonomic Upper Control Deck Housing
  const deckProfile2D = [
    [-L.D * 0.46, 0],
    [L.D * 0.46, 0],
    [L.deckFrontZ, L.deckFrontLipY],
    [L.deckRearTopZ, L.deckRearTopY],
    [-L.D * 0.46, L.deckRearTopY]
  ];
  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckProfile2D, L.W, 0.016 * S, {
    axis: 'x', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const deckMesh = markNamedPart(makeMesh('console_deck_housing', deckGeo, matBody));
  deckMesh.position.set(0, L.deckY0, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cheekProfile2D = [
    [-L.D * 0.44, 0.02 * S],
    [L.deckFrontZ + 0.012 * S, L.deckFrontLipY + 0.016 * S],
    [L.deckRearTopZ, L.deckRearTopY + 0.026 * S],
    [-L.D * 0.44, L.deckRearTopY + 0.026 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile2D, 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`deck_cheek_guard_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDark);
    cheek.position.set(sx * (L.W * 0.5 + 0.008 * S), L.deckY0, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Sloped Deck Local Frame (Flush Control Surface)
  const deckSurfaceGroup = makeGroup('deck_surface_group');
  deckSurfaceGroup.position.set(0, L.deckMidY, L.deckMidZ);
  deckSurfaceGroup.rotation.set(L.deckSlopeRad, 0, 0);
  animGroup.add(deckSurfaceGroup);

  const deckInsetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.88, 0.018 * S, 0.30 * S, 0.006 * S, 1, 2.6));
  const deckInset = makeMesh('deck_control_plate', deckInsetGeo, matDark);
  deckInset.position.set(0, 0.004 * S, 0);
  deckSurfaceGroup.add(deckInset);
  deckInsetGeo.dispose();

  // Hero Centerpiece: Armored Button Collar + Big Red Self-Destruct Dome
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rCollar * 1.06, -0.010 * S],
    [L.rCollar * 1.04, 0.016 * S],
    [L.rCollar * 0.90, 0.032 * S],
    [L.rButton * 1.06, 0.030 * S],
    [L.rButton * 1.06, 0.012 * S],
    [0, 0.012 * S]
  ], 20));
  const collarMesh = markNamedPart(makeMesh('button_armored_collar', collarGeo, matHazard));
  collarMesh.position.set(0, 0.012 * S, L.btnAlongDeck);
  deckSurfaceGroup.add(collarMesh);
  collarGeo.dispose();

  const btnBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 0.98, 0],
    [L.rButton * 0.96, 0.022 * S],
    [L.rButton * 0.82, 0.044 * S],
    [L.rButton * 0.48, 0.056 * S],
    [0, 0.060 * S]
  ], 20);
  const btnMesh = markNamedPart(makeMesh('self_destruct_button', btnBaseGeo, matButtonCore, false));
  btnMesh.position.set(0, 0.020 * S, L.btnAlongDeck);
  deckSurfaceGroup.add(btnMesh);
  btnBaseGeo.dispose();

  // Bolt rivets around collar
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let ri = 0; ri < 6; ri++) {
    const a = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`collar_rivet_${ri + 1}`, rivetGeo, matSteel);
    rv.position.set(Math.cos(a) * L.rCollar * 0.94, 0.032 * S, L.btnAlongDeck + Math.sin(a) * L.rCollar * 0.94);
    deckSurfaceGroup.add(rv);
  }
  rivetGeo.dispose();

  // Right Deck: Circular Pressure Gauge + Security Key Switch + Status Pips
  const rGauge = 0.052 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.006 * S],
    [rGauge * 1.12, -0.006 * S],
    [rGauge * 1.08, 0.018 * S],
    [rGauge * 0.94, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('deck_pressure_gauge', gaugeBezelGeo, matSteel));
  gaugeBezel.position.set(-L.W * 0.29, 0.012 * S, -0.048 * S);
  deckSurfaceGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('deck_gauge_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: deckSurfaceGroup
  });

  const keyCylGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.026 * S, -0.006 * S],
    [0.024 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const keyCyl = markNamedPart(makeMesh('security_key_cylinder', keyCylGeo, matTrim));
  keyCyl.position.set(-L.W * 0.29, 0.012 * S, 0.064 * S);
  deckSurfaceGroup.add(keyCyl);
  keyCylGeo.dispose();

  const keyFobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const keyFob = makeMesh('security_key_fob', keyFobGeo, matHazard);
  keyFob.position.set(-L.W * 0.29, 0.050 * S, 0.064 * S);
  keyFob.rotation.y = openAmount * 1.25;
  deckSurfaceGroup.add(keyFob);
  keyFobGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let pi = 0; pi < 3; pi++) {
    const pip = makeMesh(`deck_status_led_${pi + 1}`, pipGeo, pi === 2 ? matButtonCore : matLedStatus, false);
    pip.position.set(-L.W * 0.18 + pi * 0.036 * S, 0.018 * S, 0.105 * S);
    deckSurfaceGroup.add(pip);
  }
  pipGeo.dispose();

  // Left Deck: Recessed Arming Lever Slot (Static Track)
  const slotGeo = makeRecessedPanel(0.068 * S, 0.024 * S, 0.14 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const slotMesh = markNamedPart(makeMesh('arming_lever_slot', slotGeo, matSteel));
  slotMesh.position.set(L.leverX, 0.014 * S, 0.012 * S);
  deckSurfaceGroup.add(slotMesh);
  slotGeo.dispose();

  // 4. Hinged Arming Lever (`lever_pivot`, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', {
    rot: [L.deckSlopeRad + (0.42 - openAmount * 0.84), 0, 0]
  });

  const leverShaft = makeStrutBetween('lever_shaft', [0, 0.005 * S, 0], [0, 0.118 * S, 0], [0.011 * S, 0.009 * S], matSteel, {
    embed: 0.010 * S, radialSeg: 10, parent: leverOffset
  });
  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.028 * S, 0.028 * S, 0.010 * S, 1, 2.5));
  const leverGrip = makeMesh('lever_t_grip', leverGripGeo, matHazard);
  leverGrip.position.set(0, 0.122 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();
  if (leverShaft) leverShaft.castShadow = true;

  // 5. Hinged Flip-Up Safety Cover (`lid_pivot`, Zeroed Rest Pose, Clear of Monitor Hood)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [L.deckSlopeRad - openAmount * 1.55, 0, 0]
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  const hingeKnuckle = makeMesh('safety_cover_hinge', hingeKnuckleGeo, matTrim);
  hingeKnuckle.position.set(0, 0.010 * S, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const coverW = L.rCollar * 2.16;
  const coverD = L.rCollar * 2.16;
  const coverH = 0.088 * S;
  const coverGlassGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, coverH, coverD, 0.022 * S, { segments: 2, smoothness: 2.3, taper: 0.88 }));
  const coverGlass = markNamedPart(makeMesh('safety_cover_shield', coverGlassGeo, matGlass, false));
  coverGlass.position.set(0, coverH * 0.5, coverD * 0.5 + 0.006 * S);
  lidOffset.add(coverGlass);
  coverGlassGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, coverD * 0.96, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`safety_cover_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matHazard);
    rail.position.set(sx * (coverW * 0.48), 0.010 * S, coverD * 0.5 + 0.006 * S);
    lidOffset.add(rail);
  }
  railGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  const pullTab = makeMesh('safety_cover_pull_tab', pullTabGeo, matTrim);
  pullTab.position.set(0, 0.012 * S, coverD + 0.016 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  // 6. Hooded Countdown Monitor Display
  const hoodGeo = makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.036 * S, 0.042 * S, 0.016 * S, { face: '+z' });
  const hoodMesh = markNamedPart(makeMesh('console_monitor_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodCenterY, L.hoodCenterZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const screenW = L.hoodW - 0.088 * S;
  const screenH = L.hoodH - 0.084 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.014 * S, 0.004 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('monitor_screen_panel', screenBackGeo, matDark));
  screenBack.position.set(0, L.hoodCenterY, L.hoodCenterZ + L.hoodD * 0.5 - 0.030 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('monitor_countdown_display', screenBack, matScreenDecal, [screenW * 0.94, screenH * 0.92], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.98, screenH * 0.96, 0.008 * S, 0.003 * S, 1, 2.4);
  const screenGlass = makeMesh('monitor_protective_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.hoodCenterY, L.hoodCenterZ + L.hoodD * 0.5 - 0.010 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // 7. Energy Core Pivot (`core_pivot`) & Optional Asymmetric Warning Beacon + Side Klaxon Horn
  if (L.hasWarningBeacon) {
    const beaconX = -L.hoodW * 0.34;
    const beaconZ = L.hoodCenterZ;
    const mastH = 0.14 * S;
    const mastMesh = makeStrutBetween('beacon_mast', [beaconX, L.hoodTopY - 0.014 * S, beaconZ], [beaconX, L.hoodTopY + mastH, beaconZ], [0.032 * S, 0.026 * S], matDark, {
      embed: 0.012 * S, radialSeg: 12, parent: animGroup
    });
    if (mastMesh) markNamedPart(mastMesh);

    const rBeacon = 0.062 * S;
    const beaconBaseY = L.hoodTopY + mastH;
    const beaconBaseGeo = makeLatheProfile([
      [0, -0.010 * S],
      [rBeacon * 1.15, -0.010 * S],
      [rBeacon * 1.08, 0.024 * S],
      [0, 0.024 * S]
    ], 16);
    const beaconBase = makeMesh('beacon_collar_base', beaconBaseGeo, matHazard);
    beaconBase.position.set(beaconX, beaconBaseY, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [beaconX, beaconBaseY + 0.068 * S, beaconZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));
    const strobeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBeacon * 0.52, 0)));
    const strobeMesh = makeMesh('beacon_strobe_core', strobeGeo, matButtonCore, false);
    strobeMesh.scale.set(0.85, 1.25, 0.85);
    corePivot.add(strobeMesh);
    strobeGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 0.96, 0],
      [rBeacon * 0.94, 0.088 * S],
      [rBeacon * 0.72, 0.128 * S],
      [0, 0.142 * S]
    ], 18);
    const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(beaconX, beaconBaseY + 0.018 * S, beaconZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(rBeacon * 1.04, 0.007 * S, 6, 16);
    for (const cyOff of [0.048 * S, 0.104 * S]) {
      const ring = makeMesh(`beacon_cage_ring_${cyOff > 0.07 * S ? 'top' : 'mid'}`, cageRingGeo, matSteel);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(beaconX, beaconBaseY + cyOff, beaconZ);
      animGroup.add(ring);
    }
    cageRingGeo.dispose();

    // Asymmetric Left-Side Klaxon Speaker Horn
    const hornX = L.hoodW * 0.5 + 0.036 * S;
    const hornY = L.hoodCenterY + 0.02 * S;
    makeStrutBetween('klaxon_mount_arm', [L.hoodW * 0.5 - 0.012 * S, hornY, L.hoodCenterZ], [hornX, hornY, L.hoodCenterZ], 0.016 * S, matDark, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
    const hornGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.024 * S, -0.022 * S],
      [0.028 * S, 0.018 * S],
      [0.056 * S, 0.072 * S],
      [0.046 * S, 0.072 * S],
      [0.018 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 14);
    const hornMesh = markNamedPart(makeMesh('side_klaxon_horn', hornGeo, matHazard));
    hornMesh.rotation.x = Math.PI / 2;
    hornMesh.position.set(hornX, hornY, L.hoodCenterZ + 0.022 * S);
    animGroup.add(hornMesh);
    hornGeo.dispose();
  } else {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hoodTopY + 0.028 * S, L.hoodCenterZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const capGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.052 * S, -0.012 * S],
      [0.044 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const capBase = makeMesh('telemetry_core_ring', capGeo, matTrim);
    capBase.position.set(0, L.hoodTopY, L.hoodCenterZ);
    animGroup.add(capBase);
    capGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const gemCore = makeMesh('telemetry_status_core', gemGeo, matLedStatus, false);
    corePivot.add(gemCore);
    gemGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.btnCenterY + 0.055 * S, L.btnCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.hasWarningBeacon ? L.hoodW * 0.14 : 0, L.hoodTopY + 0.004 * S, L.hoodCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.W * 0.29, L.deckMidY + 0.02 * S, L.deckMidZ + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, pedMesh], {
    name: 'col_console_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deckMesh, hoodMesh], {
    name: 'col_console_upper',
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