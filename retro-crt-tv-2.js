// Asset: retro_crt_tv | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century / 80s retro CRT television with curved phosphor screen, rotary VHF/UHF dials,
// optional splayed wood legs, articulated rabbit-ear antennas, and rear I/O terminal bay.

export const meta = {
  id: 'retro_crt_tv',
  name: 'Retro CRT Television',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_surface', 'power_toggle', 'customizable_colorway'],
  sceneTags: ['retro', 'tv', 'crt', 'television', 'vintage', 'electronics', 'prop', '80s'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top surface ahead of antenna hub for stacking a remote, console, or small prop',
    slot_1: 'Front screen center anchor for optional static, hologram, or broadcast status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_70s',
      options: ['walnut_70s', 'beige_80s', 'charcoal_90s']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasRabbitEars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodLegs: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: '70s Walnut Console TV',
      values: { colorway: 'walnut_70s', accentColor: '', screenWidth: 0.54, hasRabbitEars: true, hasWoodLegs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 80s Tabletop CRT',
      values: { colorway: 'beige_80s', accentColor: '', screenWidth: 0.44, hasRabbitEars: false, hasWoodLegs: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Living Room Console',
      values: { colorway: 'walnut_70s', accentColor: '', screenWidth: 0.68, hasRabbitEars: true, hasWoodLegs: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Broadcast CRT',
      values: { colorway: 'charcoal_90s', accentColor: '#00E5FF', screenWidth: 0.56, hasRabbitEars: true, hasWoodLegs: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Beige Studio Monitor on Legs',
      values: { colorway: 'beige_80s', accentColor: '#FF9E2C', screenWidth: 0.60, hasRabbitEars: false, hasWoodLegs: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_vhs_player',
    'crt_tv_remote_control',
    'retro_game_console',
    'vintage_cassette_boombox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_70s', 'beige_80s', 'charcoal_90s'], 'walnut_70s');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.44, 0.68, 0.54);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const hasWoodLegs = options.hasWoodLegs !== undefined ? Boolean(options.hasWoodLegs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasRabbitEars, hasWoodLegs, nightMode, scale: scaleVal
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
    walnut_70s: {
      cabinet: '#7D4E2B',
      bezel: '#DED3BC',
      mask: '#252930',
      panel: '#3B3F47',
      chrome: '#C4CDD6',
      brass: '#D4A24C',
      rubber: '#24272D',
      led: '#FF9E2C',
      btnPower: '#C93B4B',
      isWood: true
    },
    beige_80s: {
      cabinet: '#D2C6AE',
      bezel: '#9B9486',
      mask: '#2A2E35',
      panel: '#4C4A46',
      chrome: '#B8C4D0',
      brass: '#B89B5E',
      rubber: '#262A30',
      led: '#3FB950',
      btnPower: '#D9534F',
      isWood: false
    },
    charcoal_90s: {
      cabinet: '#363C45',
      bezel: '#252930',
      mask: '#181B20',
      panel: '#2B3038',
      chrome: '#9AA5B4',
      brass: '#7A8492',
      rubber: '#1C1F24',
      led: '#00E5FF',
      btnPower: '#E04856',
      isWood: false
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_70s;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = (screenWidth + 0.22) * S;
  const cabH = (screenWidth * 0.76 + 0.08) * S;
  const cabD = 0.34 * S;
  const legH = hasWoodLegs ? 0.24 * S : 0.0;
  const apronH = hasWoodLegs ? 0.036 * S : 0.0;
  const footH = hasWoodLegs ? 0.0 : 0.028 * S;
  const cabBotY = hasWoodLegs ? (legH + apronH) : footH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const cabFrontZ = cabD * 0.5;
  const cabBackZ = -cabD * 0.5;

  const rearW = cabW * 0.72;
  const rearH = cabH * 0.74;
  const rearD = 0.20 * S;
  const rearCenterZ = cabBackZ - rearD * 0.40;
  const rearBackZ = rearCenterZ - rearD * 0.5;

  const bezelD = 0.044 * S;
  const screenBayW = screenWidth * S;
  const screenBayH = cabH * 0.84;
  const ctrlW = cabW - screenBayW - 0.064 * S;
  const ctrlH = screenBayH;
  const screenCenterX = -cabW * 0.5 + 0.028 * S + screenBayW * 0.5;
  const ctrlCenterX = cabW * 0.5 - 0.024 * S - ctrlW * 0.5;

  const rDial = Math.min(ctrlW * 0.28, 0.036 * S);
  const rKnob = rDial * 0.52;
  const rAntennaBase = 0.008 * S;
  const rAntennaTip = 0.009 * S;
  const rLegTop = 0.024 * S;
  const rLegBot = 0.014 * S;
  const rFoot = 0.026 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, legH, apronH, footH, cabBotY, cabCenterY, cabTopY,
    cabFrontZ, cabBackZ, rearW, rearH, rearD, rearCenterZ, rearBackZ,
    bezelD, screenBayW, screenBayH, ctrlW, ctrlH, screenCenterX, ctrlCenterX,
    rDial, rKnob, rAntennaBase, rAntennaTip, rLegTop, rLegBot, rFoot,
    hasRabbitEars, hasWoodLegs
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matCabinet = makeMat('mat_tv_cabinet', pal.isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.cabinet,
    roughness: pal.isWood ? 0.72 : 0.58,
    metalness: 0.03,
    microTexture: true,
    microKind: pal.isWood ? 'wood' : 'panel_lines'
  });
  const matBezel = makeMat('mat_tv_bezel', 'secondary_trim', {
    color: pal.bezel,
    roughness: 0.46,
    metalness: 0.04
  });
  const matMask = makeMat('mat_tv_mask', 'primary_surface', {
    color: pal.mask,
    roughness: 0.76,
    metalness: 0.05
  });
  const matPanel = makeMat('mat_tv_panel', 'secondary_trim', {
    color: pal.panel,
    roughness: 0.52,
    metalness: 0.14
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tv_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_tv_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPowerBtn = makeMat('mat_tv_power_btn', 'cloth_accent', {
    color: pal.btnPower,
    roughness: 0.42,
    metalness: 0.04
  });
  const matRcaYellow = makeMat('mat_tv_rca_yellow', 'secondary_trim', { color: '#E8C53A', roughness: 0.38, metalness: 0.05 });
  const matRcaWhite = makeMat('mat_tv_rca_white', 'secondary_trim', { color: '#ECEFF4', roughness: 0.38, metalness: 0.05 });
  const matRcaRed = makeMat('mat_tv_rca_red', 'secondary_trim', { color: '#D64545', roughness: 0.38, metalness: 0.05 });

  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: '#1C2630',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    const bars = ['#C8C8C8', '#D8C828', '#2AC8D8', '#30B848', '#C838C8', '#D03030', '#2848D8'];
    const barW = w / bars.length;
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(Math.floor(i * barW), 0, Math.ceil(barW) + 1, Math.floor(h * 0.72));
    }
    const subBars = ['#2848D8', '#14161A', '#C838C8', '#14161A', '#2AC8D8', '#14161A', '#C8C8C8'];
    for (let i = 0; i < subBars.length; i++) {
      ctx2d.fillStyle = subBars[i];
      ctx2d.fillRect(Math.floor(i * barW), Math.floor(h * 0.72), Math.ceil(barW) + 1, Math.floor(h * 0.10));
    }
    const grad = ctx2d.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#0F141A');
    grad.addColorStop(0.5, '#58626E');
    grad.addColorStop(1, '#DCE4EC');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, Math.floor(h * 0.82), w, Math.ceil(h * 0.18));

    ctx2d.fillStyle = 'rgba(0, 0, 0, 0.24)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }

    const vig = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.65);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(0, 0, 0, 0.48)');
    ctx2d.fillStyle = vig;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#3CFF68';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('CH 03', w - 26, 48, 160);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.fillText('VIDEO 1', 26, 42, 160);
  }, {
    width: 512,
    height: 384,
    roughness: 0.28,
    metalness: 0.04,
    transparent: false,
    dayEmissive: '#384654',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#D8EEFF',
    nightEmissiveIntensity: 0.72,
    nightUseAccent: false
  });

  const matDialDecal = makeCanvasDecal('mat_tv_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1D2128';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C4CDD6';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#ECEFF4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rx = cx + Math.cos(ang) * (w * 0.34);
      const ry = cy + Math.sin(ang) * (h * 0.34);
      ctx2d.fillText(String(i + 2), rx, ry, 24);
    }
  }, {
    width: 192,
    height: 192,
    roughness: 0.36,
    metalness: 0.12,
    clipCircle: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_tv_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', w * 0.5, 36, w - 32);
    ctx2d.fillStyle = '#D0D7E2';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('MODEL CRT-780 · 120V ~ 60Hz · 85W', w * 0.5, 66, w - 32);
    ctx2d.fillText('DO NOT REMOVE BACK COVER', w * 0.5, 92, w - 32);
  }, {
    width: 320,
    height: 112,
    roughness: 0.48,
    metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_70s;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tv_cabinet) matByName.mat_tv_cabinet.color.set(p.cabinet);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_mask) matByName.mat_tv_mask.color.set(p.mask);
    if (matByName.mat_tv_panel) matByName.mat_tv_panel.color.set(p.panel);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.chrome);
    if (matByName.mat_tv_brass) matByName.mat_tv_brass.color.set(p.brass);
    if (matByName.mat_tv_rubber) matByName.mat_tv_rubber.color.set(p.rubber);
    if (matByName.mat_tv_power_btn) matByName.mat_tv_power_btn.color.set(p.btnPower);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(lHex);
      setDayEmissive(matByName.mat_tv_led, lHex, 0.16);
      setNightEmissive(matByName.mat_tv_led, lHex, 1.4);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, '#384654', 0.08);
      setNightEmissive(matByName.mat_tv_screen_decal, applied.accentColor ? lHex : '#D8EEFF', 0.72);
    }
  });

  // 1. Primary Main Cabinet & Rear Tapered CRT Bell
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028 * S, {
    segments: 2,
    smoothness: smoothVal
  });
  const cabMesh = markNamedPart(makeMesh('tv_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const rearBellGeo = makeRoundedBox(L.rearW, L.rearD, L.rearH, 0.024 * S, {
    segments: 2,
    smoothness: smoothVal,
    taper: 0.76
  });
  const rearBell = markNamedPart(makeMesh('tv_rear_bell', rearBellGeo, matMask));
  rearBell.rotation.x = -Math.PI * 0.5;
  rearBell.position.set(0, L.cabCenterY, L.rearCenterZ);
  animGroup.add(rearBell);
  rearBellGeo.dispose();

  const neckCapGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.062 * S, 0.048 * S],
    [0.048 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 14);
  const neckCap = markNamedPart(makeMesh('tv_rear_neck_cap', neckCapGeo, matMask));
  neckCap.rotation.x = -Math.PI * 0.5;
  neckCap.position.set(0, L.cabCenterY + 0.015 * S, L.rearBackZ + 0.014 * S);
  animGroup.add(neckCap);
  neckCapGeo.dispose();

  // 2. Front Recessed CRT Screen Bay, Phosphor Screen & Convex Glass
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.screenBayW, L.screenBayH, L.bezelD, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('tv_screen_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(L.screenCenterX, L.cabCenterY, L.cabFrontZ + L.bezelD * 0.5 - 0.008 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenInnerW = L.screenBayW - 0.056 * S;
  const screenInnerH = L.screenBayH - 0.056 * S;
  const screenBackZ = L.cabFrontZ + 0.012 * S;
  const screenBackingGeo = makeRoundedBox(screenInnerW, screenInnerH, 0.010 * S, 0.004 * S, 1, 2.5);
  const screenBacking = markNamedPart(makeMesh('tv_screen_backing', screenBackingGeo, matMask));
  screenBacking.position.set(L.screenCenterX, L.cabCenterY, screenBackZ);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('tv_screen_display', screenBacking, matScreenDecal, [screenInnerW * 0.94, screenInnerH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crtGlassGeo = makeCurvedPatch(screenInnerW * 0.98, screenInnerH * 0.98, 0.008 * S, 0.36, 0.34, {
    segX: 12,
    segY: 10,
    oval: 0.14
  });
  const crtGlass = markNamedPart(makeMesh('tv_crt_glass', crtGlassGeo, matGlass, false));
  crtGlass.position.set(L.screenCenterX, L.cabCenterY, screenBackZ + 0.018 * S);
  animGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // Front chrome accent trim along bottom of bezel
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const trimBar = makeMesh('tv_front_trim_bar', trimBarGeo, matBrass);
  trimBar.position.set(0, L.cabBotY + 0.018 * S, L.cabFrontZ + 0.008 * S);
  animGroup.add(trimBar);
  trimBarGeo.dispose();

  // 3. Right-Side Control Panel: VHF/UHF Rotary Dials, Knobs, Power Button & Speaker Grille
  const ctrlPanelGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, 0.026 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('tv_control_panel', ctrlPanelGeo, matPanel));
  ctrlPanel.position.set(L.ctrlCenterX, L.cabCenterY, L.cabFrontZ + 0.007 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const dialFaceZ = L.cabFrontZ + 0.016 * S;
  const dialRingGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.18, 0],
    [L.rDial * 1.18, 0.010 * S],
    [L.rDial * 1.04, 0.012 * S],
    [0, 0.012 * S]
  ], 16);
  const dialBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.72, 0],
    [L.rDial * 0.68, 0.022 * S],
    [L.rDial * 0.56, 0.026 * S],
    [0, 0.026 * S]
  ], 14);
  const dialFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDial * 1.48, 0.011 * S, 0.016 * S, 0.003 * S, 1, 2.8));

  const dialSpecs = [
    { name: 'dial_vhf', yOff: L.ctrlH * 0.30, rotZ: 0.42 },
    { name: 'dial_uhf', yOff: L.ctrlH * 0.10, rotZ: -0.65 }
  ];
  for (const ds of dialSpecs) {
    const ring = makeMesh(`tv_${ds.name}_bezel`, dialRingGeo, matChrome);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(L.ctrlCenterX, L.cabCenterY + ds.yOff, dialFaceZ - 0.004 * S);
    animGroup.add(ring);

    mountSurfaceDecal(`tv_${ds.name}_numbers`, ring, matDialDecal, [L.rDial * 2.08, L.rDial * 2.08], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const dPivot = markNamedPart(mountPivotAtLocal(`${ds.name}_pivot`, animGroup, [L.ctrlCenterX, L.cabCenterY + ds.yOff, dialFaceZ + 0.008 * S], {
      role: 'rotary_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }));
    const dOffset = makeOffsetGroup(dPivot, `${ds.name}_offset`, { rot: [0, 0, ds.rotZ] });

    const dBody = makeMesh(`tv_${ds.name}_knob`, dialBodyGeo, matMask);
    dBody.rotation.x = Math.PI * 0.5;
    dOffset.add(dBody);

    const dFin = makeMesh(`tv_${ds.name}_fin`, dialFinGeo, matChrome);
    dFin.position.set(0, 0, 0.022 * S);
    dOffset.add(dFin);
  }
  dialRingGeo.dispose(); dialBodyGeo.dispose(); dialFinGeo.dispose();

  // 3 small tuning knobs (Volume / Contrast / Brightness)
  const smallKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob * 0.92, 0.018 * S],
    [L.rKnob * 0.72, 0.021 * S],
    [0, 0.021 * S]
  ], 12);
  for (const [ki, kxFrac] of [-0.28, 0.0, 0.28].entries()) {
    const knob = makeMesh(`tv_tune_knob_${ki + 1}`, smallKnobGeo, matBrass);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(L.ctrlCenterX + kxFrac * L.ctrlW, L.cabCenterY - L.ctrlH * 0.06, dialFaceZ);
    animGroup.add(knob);
  }
  smallKnobGeo.dispose();

  // Power button + glowing status LED
  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.28, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const pwrBtn = markNamedPart(makeMesh('tv_power_button', pwrBtnGeo, matPowerBtn));
  pwrBtn.position.set(L.ctrlCenterX - L.ctrlW * 0.16, L.cabCenterY - L.ctrlH * 0.16, dialFaceZ + 0.006 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const pwrLed = markNamedPart(makeMesh('tv_power_led', ledGeo, matLed, false));
  pwrLed.position.set(L.ctrlCenterX + L.ctrlW * 0.20, L.cabCenterY - L.ctrlH * 0.16, dialFaceZ + 0.006 * S);
  animGroup.add(pwrLed);
  ledGeo.dispose();

  // Slotted Speaker Grille (bottom of right control panel)
  const spkBackGeo = makeRoundedBox(L.ctrlW * 0.78, L.ctrlH * 0.24, 0.008 * S, 0.002 * S, 1, 2.5);
  const spkBack = makeMesh('tv_speaker_backing', spkBackGeo, matMask);
  spkBack.position.set(L.ctrlCenterX, L.cabCenterY - L.ctrlH * 0.34, dialFaceZ - 0.002 * S);
  animGroup.add(spkBack);
  spkBackGeo.dispose();

  const slatGeo = makeRoundedBox(L.ctrlW * 0.74, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.5);
  for (let si = 0; si < 5; si++) {
    const sy = L.cabCenterY - L.ctrlH * 0.26 - si * (L.ctrlH * 0.04);
    const slat = makeMesh(`tv_speaker_slat_${si + 1}`, slatGeo, matBezel);
    slat.position.set(L.ctrlCenterX, sy, dialFaceZ + 0.007 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. Support Base: Mid-Century Splayed Wood Legs OR Compact Rubber Feet
  if (L.hasWoodLegs) {
    const apronGeo = makeRoundedBox(L.cabW * 0.88, L.apronH + 0.012 * S, L.cabD * 0.84, 0.008 * S, 1, 2.6);
    const apron = markNamedPart(makeMesh('tv_leg_apron', apronGeo, matCabinet));
    apron.position.set(0, L.legH + L.apronH * 0.5 + 0.006 * S, 0);
    animGroup.add(apron);
    apronGeo.dispose();

    const legTopY = L.legH + 0.012 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pTop = [sx * (L.cabW * 0.36), legTopY, sz * (L.cabD * 0.31)];
        const pBot = [sx * (L.cabW * 0.43), 0.0, sz * (L.cabD * 0.38)];
        makeStrutBetween(`tv_wood_leg_${tag}`, pTop, pBot, [L.rLegTop, L.rLegBot], matCabinet, {
          embedA: 0.018 * S,
          embedB: 0,
          radialSeg: 10,
          parent: animGroup
        });
        const ferruleTop = [
          pBot[0] + (pTop[0] - pBot[0]) * 0.22,
          pBot[1] + (pTop[1] - pBot[1]) * 0.22,
          pBot[2] + (pTop[2] - pBot[2]) * 0.22
        ];
        makeStrutBetween(`tv_leg_ferrule_${tag}`, ferruleTop, pBot, [L.rLegBot + 0.003 * S, L.rLegBot + 0.0015 * S], matBrass, {
          embedA: 0,
          embedB: 0,
          radialSeg: 10,
          parent: animGroup
        });
      }
    }
  } else {
    const footGeo = makeLatheProfile([
      [0, 0],
      [L.rFoot * 0.86, 0],
      [L.rFoot, L.footH * 0.65],
      [L.rFoot * 0.94, L.footH + 0.010 * S],
      [0, L.footH + 0.010 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tv_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.cabW * 0.40), 0, sz * (L.cabD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 5. Top-Down Polish: Recessed Top Cooling Louvres & Optional Rabbit-Ear Antennas
  const topVentGeo = makeRoundedBox(L.cabW * 0.64, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let vi = 0; vi < 5; vi++) {
    const vz = L.cabBackZ + 0.036 * S + vi * (0.022 * S);
    const vent = makeMesh(`tv_top_vent_${vi + 1}`, topVentGeo, matMask);
    vent.position.set(0, L.cabTopY + 0.002 * S, vz);
    animGroup.add(vent);
  }
  topVentGeo.dispose();

  if (L.hasRabbitEars) {
    const hubZ = L.cabBackZ + 0.095 * S;
    const hubGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.056 * S, -0.010 * S],
      [0.052 * S, 0.016 * S],
      [0.038 * S, 0.032 * S],
      [0, 0.036 * S]
    ], 16);
    const antHub = markNamedPart(makeMesh('tv_antenna_hub', hubGeo, matMask));
    antHub.position.set(0, L.cabTopY, hubZ);
    animGroup.add(antHub);
    hubGeo.dispose();

    const whipLen = 0.42 * S;
    const tipGeo = new THREE.SphereGeometry(L.rAntennaTip, 10, 8);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, animGroup, [sx * 0.022 * S, L.cabTopY + 0.022 * S, hubZ], {
        role: 'antenna_swivel',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-45, 35], z: sx > 0 ? [-50, 10] : [-10, 50] }
      }));
      const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_offset`, {
        rot: [-0.16, 0, -sx * 0.56]
      });

      makeStrutBetween(`tv_antenna_${side}_seg1`, [0, 0, 0], [0, whipLen * 0.42, 0], [L.rAntennaBase, L.rAntennaBase * 0.82], matChrome, {
        embedA: 0.014 * S, embedB: 0.006 * S, radialSeg: 8, parent: antOffset
      });
      makeStrutBetween(`tv_antenna_${side}_seg2`, [0, whipLen * 0.40, 0], [0, whipLen * 0.74, 0], [L.rAntennaBase * 0.72, L.rAntennaBase * 0.56], matChrome, {
        embedA: 0.008 * S, embedB: 0.006 * S, radialSeg: 8, parent: antOffset
      });
      makeStrutBetween(`tv_antenna_${side}_seg3`, [0, whipLen * 0.72, 0], [0, whipLen, 0], [L.rAntennaBase * 0.48, L.rAntennaBase * 0.34], matChrome, {
        embedA: 0.008 * S, embedB: 0, radialSeg: 8, parent: antOffset
      });

      const tip = makeMesh(`tv_antenna_${side}_tip`, tipGeo, matChrome);
      tip.position.set(0, whipLen, 0);
      antOffset.add(tip);
    }
    tipGeo.dispose();

    const uhfLoop = markNamedPart(makeMesh('tv_uhf_loop', new THREE.TorusGeometry(0.068 * S, 0.0055 * S, 8, 22), matChrome));
    uhfLoop.position.set(0, L.cabTopY + 0.095 * S, hubZ - 0.012 * S);
    animGroup.add(uhfLoop);

    makeStrutBetween('tv_uhf_stem', [0, L.cabTopY + 0.020 * S, hubZ - 0.012 * S], [0, L.cabTopY + 0.036 * S, hubZ - 0.012 * S], [0.008 * S, 0.007 * S], matMask, {
      embedA: 0.010 * S, embedB: 0.008 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 6. Back-3/4 Polish: Rear Ventilation Slats, Recessed RCA/RF I/O Bay, Spec Plate & Power Cord
  const rearSlatGeo = makeRoundedBox(L.rearW * 0.24, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let ri = 0; ri < 4; ri++) {
      const ry = L.cabCenterY + 0.075 * S - ri * (0.026 * S);
      const rSlat = makeMesh(`tv_rear_vent_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, rearSlatGeo, matPanel);
      rSlat.position.set(sx * (L.rearW * 0.24), ry, L.rearBackZ - 0.002 * S);
      animGroup.add(rSlat);
    }
  }
  rearSlatGeo.dispose();

  const ioBayW = 0.16 * S;
  const ioBayH = 0.068 * S;
  const ioBayD = 0.022 * S;
  const ioBayGeo = makeRecessedPanel(ioBayW, ioBayH, ioBayD, 0.009 * S, 0.011 * S, 0.003 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('tv_rear_io_bay', ioBayGeo, matPanel));
  ioBay.position.set(L.rearW * 0.16, L.cabCenterY - L.rearH * 0.24, L.rearBackZ + 0.003 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const rcaCollarGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  const rcaCoreGeo = makeLatheProfile([
    [0, 0],
    [0.0055 * S, 0],
    [0.0055 * S, 0.015 * S],
    [0, 0.015 * S]
  ], 8);
  const rcaDefs = [
    { tag: 'video', dx: -0.044 * S, mat: matRcaYellow },
    { tag: 'audio_l', dx: -0.016 * S, mat: matRcaWhite },
    { tag: 'audio_r', dx: 0.012 * S, mat: matRcaRed },
    { tag: 'rf_coax', dx: 0.044 * S, mat: matBrass }
  ];
  for (const rd of rcaDefs) {
    const collar = makeMesh(`tv_io_${rd.tag}_collar`, rcaCollarGeo, matChrome);
    collar.rotation.x = -Math.PI * 0.5;
    collar.position.set(L.rearW * 0.16 + rd.dx, L.cabCenterY - L.rearH * 0.24, L.rearBackZ - 0.001 * S);
    animGroup.add(collar);

    const core = makeMesh(`tv_io_${rd.tag}_core`, rcaCoreGeo, rd.mat);
    core.rotation.x = -Math.PI * 0.5;
    core.position.set(L.rearW * 0.16 + rd.dx, L.cabCenterY - L.rearH * 0.24, L.rearBackZ - 0.001 * S);
    animGroup.add(core);
  }
  rcaCollarGeo.dispose(); rcaCoreGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.18 * S, 0.064 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const specPlate = makeMesh('tv_rear_spec_plate', specPlateGeo, matPanel);
  specPlate.position.set(0, L.cabCenterY + L.rearH * 0.28, L.rearBackZ - 0.002 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('tv_rear_spec_decal', specPlate, matRearSpecDecal, [0.168 * S, 0.056 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Power Cord Strain Relief & Coiled Cable Loop (anchored cleanly to rear bell)
  const cordX = -L.rearW * 0.22;
  const cordY = L.cabCenterY - L.rearH * 0.24;
  const cordBootGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.010 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  const cordBoot = makeMesh('tv_cord_strain_boot', cordBootGeo, matRubber);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(cordX, cordY, L.rearBackZ + 0.008 * S);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cordPts = [
    [cordX, cordY, L.rearBackZ + 0.002 * S],
    [cordX, cordY - 0.008 * S, L.rearBackZ - 0.036 * S],
    [cordX - 0.028 * S, cordY - 0.036 * S, L.rearBackZ - 0.042 * S],
    [cordX - 0.012 * S, cordY - 0.062 * S, L.rearBackZ - 0.018 * S],
    [cordX + 0.018 * S, cordY - 0.048 * S, L.rearBackZ + 0.004 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 16, 8);
  const cordMesh = markNamedPart(makeMesh('tv_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.cabTopY, L.cabD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.screenCenterX, L.cabCenterY, L.cabFrontZ + 0.045 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_crt_tv_body',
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