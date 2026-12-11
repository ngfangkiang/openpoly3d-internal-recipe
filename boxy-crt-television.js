// Asset: boxy_crt_television | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Boxy 1980s/90s tabletop CRT television with recessed phosphor screen,
// hinged front AV hatch, rotary VHF/UHF dials, rear CRT hump, and rabbit-ear antennas.

export const meta = {
  id: 'boxy_crt_television',
  name: 'Boxy CRT Television',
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
  affordances: ['placeable_floor', 'openable_hatch', 'interactive_dials', 'emissive_screen', 'customizable_colorway'],
  sceneTags: ['retro', 'crt', 'television', 'tv', 'electronics', 'vintage', '80s', '90s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat front-top deck of the CRT cabinet for stacking VHS decks, consoles, or small props',
    interior_socket: 'Inside the hinged front AV compartment for RCA plugs or small retro accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_walnut',
      options: ['classic_walnut', 'graphite_studio', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.02
    },
    hasRabbitEars: {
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
      label: 'Classic Walnut CRT',
      values: { colorway: 'classic_walnut', accentColor: '', cabinetWidth: 0.72, hasRabbitEars: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Portable',
      values: { colorway: 'retro_cream', accentColor: '', cabinetWidth: 0.58, hasRabbitEars: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Studio Broadcast Monitor',
      values: { colorway: 'graphite_studio', accentColor: '', cabinetWidth: 0.86, hasRabbitEars: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Broadcast',
      values: { colorway: 'graphite_studio', accentColor: '#00E5FF', cabinetWidth: 0.74, hasRabbitEars: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Retro Cable Set',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', cabinetWidth: 0.80, hasRabbitEars: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_vhs_player',
    'vintage_tv_stand_cabinet',
    'classic_8bit_game_console',
    'retro_tv_remote_control'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_walnut', 'graphite_studio', 'retro_cream'], 'classic_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.86, 0.72);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasRabbitEars, openAmount, nightMode, scale: scaleVal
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
    classic_walnut:  { cab: '#8C5832', bezel: '#2C313A', trim: '#C6CED8', knob: '#363C47', rubber: '#23272E', led: '#FF3B4E', tip: '#C93B4B', screenGlow: '#B4ECFF' },
    graphite_studio: { cab: '#454C57', bezel: '#252A32', trim: '#B8C4D0', knob: '#2C323B', rubber: '#1F2329', led: '#00E5FF', tip: '#3B82F6', screenGlow: '#A8F0FF' },
    retro_cream:     { cab: '#DDD3BE', bezel: '#3A3E45', trim: '#C9B38C', knob: '#4A463F', rubber: '#2C2A27', led: '#FF9E2C', tip: '#D97724', screenGlow: '#FFE4B5' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_walnut;
  const ledHex = resolveHex(accentColor, pal.led);
  const screenGlowHex = resolveHex(accentColor, pal.screenGlow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.54 * S;
  const cabD = 0.34 * S;
  const footH = 0.042 * S;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const cabFrontZ = cabD * 0.5;
  const cabBackZ = -cabD * 0.5;
  const humpD = 0.22 * S;

  const ctrlStripW = Math.max(0.145 * S, cabW * 0.22);
  const bezelPad = 0.030 * S;
  const scrBoxW = cabW - ctrlStripW - bezelPad * 2.2;
  const scrBoxH = cabH - bezelPad * 2.0;
  const scrCenterX = -cabW * 0.5 + bezelPad + scrBoxW * 0.5;
  const ctrlCenterX = cabW * 0.5 - bezelPad * 0.65 - ctrlStripW * 0.5;

  const bezelD = 0.056 * S;
  const bezelEmbed = 0.014 * S;
  const bezelRecess = 0.024 * S;
  const bezelBorder = 0.032 * S;
  const scrInnerW = scrBoxW - bezelBorder * 2.0;
  const scrInnerH = scrBoxH - bezelBorder * 2.0;

  const avBayW = ctrlStripW * 0.86;
  const avBayH = cabH * 0.21;
  const avBayY = footH + bezelPad + avBayH * 0.5 + 0.012 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, cabCenterY, cabTopY, cabFrontZ, cabBackZ, humpD,
    ctrlStripW, bezelPad, scrBoxW, scrBoxH, scrCenterX, ctrlCenterX,
    bezelD, bezelEmbed, bezelRecess, bezelBorder, scrInnerW, scrInnerH,
    avBayW, avBayH, avBayY, hasRabbitEars
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const cabMicroKind = colorway === 'classic_walnut' ? 'wood' : 'panel_lines';

  const matCab = makeMat('mat_tv_cabinet', 'primary_surface', {
    color: pal.cab,
    roughness: colorway === 'classic_walnut' ? 0.74 : 0.62,
    metalness: 0.03,
    microTexture: true,
    microKind: cabMicroKind,
    weathering: 'subtle'
  });
  const matBezel = makeMat('mat_tv_bezel', 'secondary_trim', {
    color: pal.bezel,
    roughness: 0.50,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_tv_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matKnob = makeMat('mat_tv_knurled', 'metal_hardware', {
    color: pal.knob,
    roughness: 0.34,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: '#A8D8EA',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matTip = makeMat('mat_tv_antenna_tip', 'secondary_trim', {
    color: pal.tip,
    roughness: 0.36,
    metalness: 0.08
  });
  const matRcaYellow = makeMat('mat_rca_yellow', 'secondary_trim', { color: '#F2C13B', roughness: 0.36, metalness: 0.08 });
  const matRcaWhite = makeMat('mat_rca_white', 'secondary_trim', { color: '#EAEFF5', roughness: 0.36, metalness: 0.08 });
  const matRcaRed = makeMat('mat_rca_red', 'secondary_trim', { color: '#D64545', roughness: 0.36, metalness: 0.08 });
  const matBrass = makeMat('mat_tv_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182028';
    ctx2d.fillRect(0, 0, w, h);

    const bars = ['#E5E5E5', '#E8D838', '#2ED8D8', '#38D248', '#D838C8', '#D83838', '#2E58D8'];
    const barW = w / bars.length;
    const topH = Math.floor(h * 0.70);
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(i * barW, 0, Math.ceil(barW) + 1, topH);
    }

    const midBars = ['#2E58D8', '#1A1F26', '#D838C8', '#1A1F26', '#2ED8D8', '#1A1F26', '#E5E5E5'];
    const midH = Math.floor(h * 0.10);
    for (let i = 0; i < midBars.length; i++) {
      ctx2d.fillStyle = midBars[i];
      ctx2d.fillRect(i * barW, topH, Math.ceil(barW) + 1, midH);
    }

    const botY = topH + midH;
    const botH = h - botY;
    ctx2d.fillStyle = '#102A48';
    ctx2d.fillRect(0, botY, w * 0.25, botH);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(w * 0.25, botY, w * 0.25, botH);
    ctx2d.fillStyle = '#2A1848';
    ctx2d.fillRect(w * 0.50, botY, w * 0.25, botH);
    ctx2d.fillStyle = '#12161C';
    ctx2d.fillRect(w * 0.75, botY, w * 0.25, botH);

    ctx2d.fillStyle = 'rgba(0, 0, 0, 0.22)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }

    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, h * 0.28, w * 0.5, h * 0.5, w * 0.68);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(12, 24, 16, 0.75)';
    ctx2d.fillRect(w - 138, 18, 118, 42);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillStyle = '#5BFF6E';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CH 03', w - 28, 39, 102);
  }, {
    width: 512,
    height: 384,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: nightMode ? screenGlowHex : '#1E2A36',
    emissiveIntensity: nightMode ? 0.65 : 0.10,
    dayEmissive: '#1E2A36',
    dayEmissiveIntensity: 0.10,
    nightEmissive: screenGlowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: false
  });

  const matBadgeDecal = makeCanvasDecal('mat_tv_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6CED8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLYVISION 88', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, transparent: false, roughness: 0.28, metalness: 0.35 });

  const matRearSpecDecal = makeCanvasDecal('mat_tv_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E2D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22262C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(10, 10, w - 20, 28);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', w * 0.5, 24, w - 32);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('MODEL CRT-88B  COLOR TV', w * 0.5, 64, w - 32);
    ctx2d.font = '14px monospace';
    ctx2d.fillText('AC 240V ~ 50/60Hz   95W', w * 0.5, 92, w - 32);
    ctx2d.fillText('SER NO. OP3D-1988-042', w * 0.5, 112, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.72, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_walnut;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextGlow = rHex(applied.accentColor, p.screenGlow);
    if (matByName.mat_tv_cabinet) matByName.mat_tv_cabinet.color.set(p.cab);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.trim);
    if (matByName.mat_tv_knurled) matByName.mat_tv_knurled.color.set(p.knob);
    if (matByName.mat_tv_rubber) matByName.mat_tv_rubber.color.set(p.rubber);
    if (matByName.mat_tv_antenna_tip) matByName.mat_tv_antenna_tip.color.set(p.tip);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(nextLed);
      setDayEmissive(matByName.mat_tv_led, nextLed, 0.24);
      setNightEmissive(matByName.mat_tv_led, nextLed, 1.45);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, '#1E2A36', 0.10);
      setNightEmissive(matByName.mat_tv_screen_decal, nextGlow, 0.65);
    }
  });

  // --- Primary: Main Boxy CRT Cabinet & Feet ---
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, { segments: 2, smoothness: smoothVal });
  const cabMesh = markNamedPart(makeMesh('tv_cabinet', cabGeo, matCab));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.036 * S, 0.008 * S],
    [0.044 * S, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tv_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- Primary: Molded Rear CRT Electron-Gun Housing (Loft along -Z) ---
  const rRectPts = [
    [-0.42, -0.50], [0.42, -0.50], [0.50, -0.42],
    [0.50,  0.42], [0.42,  0.50], [-0.42, 0.50],
    [-0.50, 0.42], [-0.50, -0.42]
  ];
  const humpGeo = makeLoftSurface(
    [
      [0, L.cabCenterY, L.cabBackZ + 0.024 * S],
      [0, L.cabCenterY, L.cabBackZ - L.humpD * 0.35],
      [0, L.cabCenterY - 0.008 * S, L.cabBackZ - L.humpD * 0.78],
      [0, L.cabCenterY - 0.012 * S, L.cabBackZ - L.humpD]
    ],
    [
      { t: 0.00, profile: rRectPts, scaleX: L.cabW * 0.86, scaleY: L.cabH * 0.82 },
      { t: 0.35, profile: rRectPts, scaleX: L.cabW * 0.76, scaleY: L.cabH * 0.72 },
      { t: 0.78, profile: rRectPts, scaleX: L.cabW * 0.50, scaleY: L.cabH * 0.48 },
      { t: 1.00, profile: rRectPts, scaleX: L.cabW * 0.42, scaleY: L.cabH * 0.42 }
    ],
    { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
  );
  const humpMesh = markNamedPart(makeMesh('tv_rear_crt_hump', humpGeo, matBezel));
  animGroup.add(humpMesh);
  humpGeo.dispose();

  mountSurfaceDecal('tv_rear_spec_decal', humpMesh, matRearSpecDecal, [L.cabW * 0.30, L.cabH * 0.22], {
    face: '-z',
    offsetUV: [0, 0.035 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Front Recessed CRT Screen Bezel, Phosphor Screen & Curved Glass ---
  const bezelGeo = makeRecessedPanel(
    L.scrBoxW, L.scrBoxH, L.bezelD, L.bezelBorder, L.bezelRecess, 0.012 * S, { upAxis: '+z' }
  );
  const bezelMesh = markNamedPart(makeMesh('tv_screen_bezel', bezelGeo, matBezel));
  const bezelCenterZ = L.cabFrontZ + L.bezelD * 0.5 - L.bezelEmbed;
  bezelMesh.position.set(L.scrCenterX, L.cabCenterY, bezelCenterZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackZ = bezelCenterZ + L.bezelD * 0.5 - L.bezelRecess + 0.009 * S;
  const screenBackGeo = makeRoundedBox(L.scrInnerW * 0.99, L.scrInnerH * 0.99, 0.018 * S, 0.008 * S, { segments: 1, smoothness: 2.3 });
  const screenBackMesh = markNamedPart(makeMesh('tv_crt_screen_backing', screenBackGeo, matBezel));
  screenBackMesh.position.set(L.scrCenterX, L.cabCenterY, screenBackZ);
  animGroup.add(screenBackMesh);
  screenBackGeo.dispose();

  mountSurfaceDecal('tv_crt_screen_decal', screenBackMesh, matScreenDecal, [L.scrInnerW * 0.94, L.scrInnerH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeCurvedPatch(L.scrInnerW * 0.98, L.scrInnerH * 0.98, 0.006 * S, 0.42, 0.42, { segX: 10, segY: 8 });
  const glassMesh = markNamedPart(makeMesh('tv_crt_glass', glassGeo, matGlass, false));
  glassMesh.receiveShadow = false;
  glassMesh.position.set(L.scrCenterX, L.cabCenterY, bezelCenterZ + L.bezelD * 0.5 - 0.002 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('tv_brand_badge_decal', bezelMesh, matBadgeDecal, [0.135 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, -L.scrBoxH * 0.5 + L.bezelBorder * 0.48],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Right-Side Control Fascia, Speaker Grille, Rotary Dials & Power Controls ---
  const ctrlPlateD = 0.026 * S;
  const ctrlPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlStripW, L.scrBoxH, ctrlPlateD, 0.009 * S, { segments: 1, smoothness: 2.4 }));
  const ctrlPlate = markNamedPart(makeMesh('tv_ctrl_fascia', ctrlPlateGeo, matBezel));
  const ctrlPlateFrontZ = L.cabFrontZ + ctrlPlateD * 0.5;
  ctrlPlate.position.set(L.ctrlCenterX, L.cabCenterY, L.cabFrontZ);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const grilleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlStripW * 0.78, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const speakerTopY = L.cabCenterY + L.scrBoxH * 0.42;
  for (let i = 0; i < 5; i++) {
    const bar = makeMesh(`tv_speaker_slat_${i + 1}`, grilleBarGeo, matChrome);
    bar.position.set(L.ctrlCenterX, speakerTopY - i * 0.017 * S, ctrlPlateFrontZ + 0.005 * S);
    animGroup.add(bar);
  }
  grilleBarGeo.dispose();

  const rDial = 0.028 * S;
  const dialCollarGeo = makeLatheProfile([
    [0, 0],
    [rDial * 1.18, 0],
    [rDial * 1.12, 0.010 * S],
    [rDial * 0.88, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial * 0.94, 0.024 * S],
    [rDial * 0.76, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  const dialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, rDial * 1.55, 0.012 * S, 0.003 * S, 1, 2.4));

  const dialDefs = [
    { name: 'dial_vhf_pivot', y: L.cabCenterY + 0.055 * S, tiltZ: 0.35 },
    { name: 'dial_uhf_pivot', y: L.cabCenterY - 0.028 * S, tiltZ: -0.62 }
  ];
  for (const d of dialDefs) {
    const collar = makeMesh(`${d.name}_collar`, dialCollarGeo, matChrome);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(L.ctrlCenterX, d.y, ctrlPlateFrontZ - 0.003 * S);
    animGroup.add(collar);

    const dPivot = markNamedPart(mountPivotAtLocal(d.name, animGroup, [L.ctrlCenterX, d.y, ctrlPlateFrontZ + 0.004 * S], {
      role: 'tuner_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }));
    const dOffset = makeOffsetGroup(dPivot, `${d.name}_offset`, { rot: [0, 0, d.tiltZ] });

    const knob = makeMesh(`${d.name}_knob`, dialKnobGeo, matKnob);
    knob.rotation.x = Math.PI * 0.5;
    dOffset.add(knob);

    const bar = makeMesh(`${d.name}_pointer`, dialBarGeo, matChrome);
    bar.position.set(0, 0, 0.024 * S);
    dOffset.add(bar);
  }
  dialCollarGeo.dispose(); dialKnobGeo.dispose(); dialBarGeo.dispose();

  const pwrY = L.cabCenterY - 0.095 * S;
  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const pwrBtn = markNamedPart(makeMesh('tv_power_button', pwrBtnGeo, matChrome));
  pwrBtn.position.set(L.ctrlCenterX - 0.022 * S, pwrY, ctrlPlateFrontZ + 0.006 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const rLed = 0.009 * S;
  const ledRingGeo = new THREE.TorusGeometry(rLed * 1.15, 0.003 * S, 8, 12);
  const ledRing = makeMesh('tv_led_bezel', ledRingGeo, matChrome);
  ledRing.position.set(L.ctrlCenterX + 0.028 * S, pwrY, ctrlPlateFrontZ + 0.003 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const ledBulbGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledBulb = markNamedPart(makeMesh('tv_power_led', ledBulbGeo, matLed, false));
  ledBulb.position.set(L.ctrlCenterX + 0.028 * S, pwrY, ctrlPlateFrontZ + 0.005 * S);
  animGroup.add(ledBulb);
  ledBulbGeo.dispose();

  // --- Recessed Front AV Bay & Hinged Control Hatch (door_l_pivot) ---
  const avBayD = 0.044 * S;
  const avBayRecess = 0.022 * S;
  const avBayGeo = makeRecessedPanel(L.avBayW, L.avBayH, avBayD, 0.013 * S, avBayRecess, 0.005 * S, { upAxis: '+z' });
  const avBayMesh = markNamedPart(makeMesh('tv_av_bay', avBayGeo, matKnob));
  const avBayCenterZ = ctrlPlateFrontZ + avBayD * 0.5 - 0.012 * S;
  const avBayFrontZ = avBayCenterZ + avBayD * 0.5;
  const avBayBackZ = avBayFrontZ - avBayRecess;
  avBayMesh.position.set(L.ctrlCenterX, L.avBayY, avBayCenterZ);
  animGroup.add(avBayMesh);
  avBayGeo.dispose();

  const rJack = 0.009 * S;
  const rcaGeo = makeLatheProfile([
    [0, 0],
    [rJack, 0],
    [rJack, 0.010 * S],
    [rJack * 0.65, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  const rcaMats = [
    { name: 'video_y', mat: matRcaYellow, dx: -0.028 * S },
    { name: 'audio_w', mat: matRcaWhite, dx: 0 },
    { name: 'audio_r', mat: matRcaRed, dx: 0.028 * S }
  ];
  for (const rca of rcaMats) {
    const jack = makeMesh(`tv_rca_${rca.name}`, rcaGeo, rca.mat);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(L.ctrlCenterX + rca.dx, L.avBayY, avBayBackZ - 0.002 * S);
    animGroup.add(jack);
  }
  rcaGeo.dispose();

  const doorHingeX = L.ctrlCenterX - L.avBayW * 0.5 + 0.005 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.avBayY, avBayFrontZ + 0.002 * S], {
    role: 'av_hatch_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorW = L.avBayW - 0.008 * S;
  const doorH = L.avBayH - 0.008 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.010 * S, 0.003 * S, 1, 2.4));
  const doorMesh = markNamedPart(makeMesh('tv_av_hatch_door', doorGeo, matBezel));
  doorMesh.position.set(doorW * 0.5, 0, 0.005 * S);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, doorH * 0.45, 0.012 * S, 0.002 * S, 1, 2.4));
  const doorTab = makeMesh('tv_av_hatch_tab', doorTabGeo, matChrome);
  doorTab.position.set(doorW - 0.008 * S, 0, 0.012 * S);
  doorOffset.add(doorTab);
  doorTabGeo.dispose();

  // --- Top Surface & Rear Back-3/4 Details ---
  const topVentW = L.cabW * 0.62;
  const topVentD = 0.095 * S;
  const topVentFrameGeo = makeRecessedPanel(topVentW, 0.022 * S, topVentD, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
  const topVentFrame = markNamedPart(makeMesh('tv_top_vent_frame', topVentFrameGeo, matBezel));
  topVentFrame.position.set(0, L.cabTopY + 0.002 * S, -L.cabD * 0.24);
  animGroup.add(topVentFrame);
  topVentFrameGeo.dispose();

  const topSlatGeo = makeRoundedBox(topVentW - 0.036 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`tv_top_vent_slat_${i + 1}`, topSlatGeo, matKnob);
    slat.position.set(0, L.cabTopY + 0.009 * S, -L.cabD * 0.24 - 0.024 * S + i * 0.016 * S);
    animGroup.add(slat);
  }
  topSlatGeo.dispose();

  const rearFinGeo = makeRoundedBox(L.cabW * 0.56, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const fin = makeMesh(`tv_rear_vent_fin_${i + 1}`, rearFinGeo, matKnob);
    fin.position.set(0, L.cabTopY - 0.068 * S - i * 0.019 * S, L.cabBackZ - 0.008 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  const rfPlateGeo = makeRecessedPanel(0.11 * S, 0.068 * S, 0.028 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rfPlate = markNamedPart(makeMesh('tv_rear_rf_plate', rfPlateGeo, matKnob));
  rfPlate.position.set(L.cabW * 0.26, L.footH + 0.088 * S, L.cabBackZ - 0.008 * S);
  animGroup.add(rfPlate);
  rfPlateGeo.dispose();

  const coaxGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.018 * S],
    [0.006 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  const coaxNut = makeMesh('tv_rear_coax_port', coaxGeo, matBrass);
  coaxNut.rotation.x = -Math.PI * 0.5;
  coaxNut.position.set(L.cabW * 0.26 - 0.020 * S, L.footH + 0.088 * S, L.cabBackZ - 0.014 * S);
  animGroup.add(coaxNut);
  coaxGeo.dispose();

  const rCord = 0.008 * S;
  const cordPts = [
    [-L.cabW * 0.24, L.footH + 0.082 * S, L.cabBackZ + 0.010 * S],
    [-L.cabW * 0.24, L.footH + 0.065 * S, L.cabBackZ - 0.048 * S],
    [-L.cabW * 0.16, L.footH + 0.026 * S, L.cabBackZ - 0.095 * S],
    [-L.cabW * 0.05, L.footH * 0.55, L.cabBackZ - 0.105 * S],
    [L.cabW * 0.04, L.footH * 0.55, L.cabBackZ - 0.072 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, 18, 8, { profile: 'round' });
  const cordMesh = markNamedPart(makeMesh('tv_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  const plugMesh = makeMesh('tv_power_plug', plugGeo, matRubber);
  plugMesh.position.set(L.cabW * 0.055, L.footH * 0.55, L.cabBackZ - 0.062 * S);
  plugMesh.rotation.y = 0.42;
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // --- Optional Structure Knob: Rabbit-Ear V-Dipole Antennas & UHF Loop ---
  if (L.hasRabbitEars) {
    const antBaseZ = -L.cabD * 0.02;
    const antBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.038 * S, 0.088 * S, 0.012 * S, { segments: 1, smoothness: 2.35, taper: 0.88 }));
    const antBase = markNamedPart(makeMesh('tv_antenna_base', antBaseGeo, matBezel));
    antBase.position.set(0, L.cabTopY + 0.014 * S, antBaseZ);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const rLoop = 0.068 * S;
    const uhfLoopGeo = new THREE.TorusGeometry(rLoop, 0.0055 * S, 8, 20);
    const uhfLoop = markNamedPart(makeMesh('tv_uhf_loop', uhfLoopGeo, matChrome));
    uhfLoop.position.set(0, L.cabTopY + 0.032 * S + rLoop, antBaseZ - 0.014 * S);
    uhfLoop.rotation.x = -0.18;
    animGroup.add(uhfLoop);
    uhfLoopGeo.dispose();

    const rodGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.008 * S, 0.14 * S],
      [0.0055 * S, 0.145 * S],
      [0.004 * S, 0.34 * S],
      [0, 0.34 * S]
    ], 10);
    const rTip = 0.011 * S;
    const tipGeo = new THREE.SphereGeometry(rTip, 10, 8);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, animGroup, [sgn * 0.038 * S, L.cabTopY + 0.028 * S, antBaseZ + 0.012 * S], {
        role: 'rabbit_ear_antenna',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-60, 60] }
      }));
      const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.14, 0, -sgn * 0.46] });

      const rod = makeMesh(`tv_antenna_rod_${side}`, rodGeo, matChrome);
      antOffset.add(rod);

      const tip = makeMesh(`tv_antenna_tip_${side}`, tipGeo, matTip);
      tip.position.set(0, 0.345 * S, 0);
      antOffset.add(tip);
    }
    rodGeo.dispose();
    tipGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.cabTopY, L.cabD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.ctrlCenterX, L.avBayY, avBayBackZ + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(cabMesh, {
    name: 'col_tv_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(humpMesh, {
    name: 'col_tv_rear_hump',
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