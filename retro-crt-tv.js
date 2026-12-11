// Asset: retro_crt_tv | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Classic 80s CRT TV with sliding VHS tray & rabbit-ear antennas

export const meta = {
  id: 'retro_crt_tv',
  name: 'Retro CRT Television',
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
  affordances: ['placeable_floor', 'interactive_prop', 'screen_display', 'customizable_colorway'],
  sceneTags: ['retro', 'crt', 'tv', 'television', 'vintage', '80s', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat cabinet surface for stacking retro consoles, figurines, or small props',
    slot_1: 'Sliding lower VHS tray mount for cassettes or collectible props',
    interior_socket: 'Front CRT screen center anchor for retro HUD or static VFX overlays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_woodgrain',
      options: ['walnut_woodgrain', 'beige_plastic', 'charcoal_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasRabbitEars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStandLegs: {
      type: 'boolean',
      group: 'structure',
      default: false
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 80s Woodgrain CRT',
      values: { colorway: 'walnut_woodgrain', accentColor: '', screenWidth: 0.62, hasRabbitEars: true, hasStandLegs: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Dorm Portable',
      values: { colorway: 'beige_plastic', accentColor: '', screenWidth: 0.48, hasRabbitEars: false, hasStandLegs: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Console Floor Cabinet',
      values: { colorway: 'walnut_woodgrain', accentColor: '', screenWidth: 0.80, hasRabbitEars: true, hasStandLegs: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Late Night Broadcast',
      values: { colorway: 'charcoal_studio', accentColor: '#00E5FF', screenWidth: 0.66, hasRabbitEars: true, hasStandLegs: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Century Splayed Stand',
      values: { colorway: 'beige_plastic', accentColor: '#FF9E2C', screenWidth: 0.60, hasRabbitEars: false, hasStandLegs: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_game_console',
    'vhs_cassette_stack',
    'vintage_boombox_radio',
    'retro_crt_monitor_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_woodgrain', 'beige_plastic', 'charcoal_studio'], 'walnut_woodgrain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.48, 0.80, 0.62);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const hasStandLegs = options.hasStandLegs !== undefined ? Boolean(options.hasStandLegs) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasRabbitEars, hasStandLegs, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_woodgrain: {
      cab: '#7C4D2B', bezel: '#2C3038', trim: '#D4A24C', chrome: '#C4CED8',
      dark: '#22262E', rubber: '#262930', led: '#FF3B4E', glow: '#7FE8FF', cabRough: 0.72, isWood: true
    },
    beige_plastic: {
      cab: '#D6CBB8', bezel: '#444852', trim: '#B8A88E', chrome: '#C8D0D8',
      dark: '#2B2F38', rubber: '#333740', led: '#3FB950', glow: '#9CF2FF', cabRough: 0.56, isWood: false
    },
    charcoal_studio: {
      cab: '#383E48', bezel: '#1E222A', trim: '#8F9AA8', chrome: '#B8C4D0',
      dark: '#171A20', rubber: '#1C2026', led: '#00E5FF', glow: '#00E5FF', cabRough: 0.52, isWood: false
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_woodgrain;
  const ledHex = resolveHex(accentColor, pal.led);
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = screenWidth;
  const cabH = 0.48;
  const cabD = 0.34;
  const footH = hasStandLegs ? 0.28 : 0.032;
  const cabBotY = footH;
  const cabTopY = cabBotY + cabH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const ctrlW = 0.132;
  const innerPad = 0.022;
  const vhsH = 0.068;
  const screenBayW = cabW - ctrlW - innerPad * 2.5;
  const screenBayH = cabH - vhsH - innerPad * 2.6;
  const screenCenterX = ctrlW * 0.5 + 0.006;
  const screenCenterY = cabBotY + innerPad + vhsH + 0.014 + screenBayH * 0.5;
  const ctrlCenterX = -cabW * 0.5 + innerPad + ctrlW * 0.5;
  const vhsCenterY = cabBotY + innerPad + vhsH * 0.5;
  const frontZ = cabD * 0.5;
  const rearZ = -cabD * 0.5;
  const bustleDepth = 0.19;
  const bustleRearZ = rearZ - bustleDepth + 0.020;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.35);

  const L = strictLayout({
    cabW, cabH, cabD, footH, cabBotY, cabTopY, cabCenterY,
    ctrlW, innerPad, vhsH, screenBayW, screenBayH,
    screenCenterX, screenCenterY, ctrlCenterX, vhsCenterY,
    frontZ, rearZ, bustleDepth, bustleRearZ, smooth,
    hasRabbitEars, hasStandLegs
  });

  const matCab = makeMat('mat_tv_cabinet', pal.isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.cab, roughness: pal.cabRough, metalness: 0.03,
    microTexture: true, microKind: pal.isWood ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBezel = makeMat('mat_tv_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_tv_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.08
  });
  const matRubber = makeMat('mat_tv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_tv_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaYellow = makeMat('mat_rca_yellow', 'cloth_accent', { color: '#F0C42E', roughness: 0.42, metalness: 0.05 });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#D93B48', roughness: 0.42, metalness: 0.05 });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', { color: '#EAEFF4', roughness: 0.42, metalness: 0.05 });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    const bars = ['#E5E5E5', '#E8D838', '#3AD8E8', '#44D252', '#D84AD8', '#DF3E3E', '#3A58E8'];
    const barW = w / bars.length;
    const topH = Math.round(h * 0.72);
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(Math.floor(i * barW), 0, Math.ceil(barW) + 1, topH);
    }
    const midH = Math.round(h * 0.10);
    const midColors = ['#3A58E8', '#1A1C22', '#D84AD8', '#1A1C22', '#3AD8E8', '#1A1C22', '#E5E5E5'];
    for (let i = 0; i < midColors.length; i++) {
      ctx2d.fillStyle = midColors[i];
      ctx2d.fillRect(Math.floor(i * barW), topH, Math.ceil(barW) + 1, midH);
    }
    ctx2d.fillStyle = '#181B22';
    ctx2d.fillRect(0, topH + midH, w, h - topH - midH);
    ctx2d.fillStyle = '#2B3C64';
    ctx2d.fillRect(0, topH + midH, Math.round(w * 0.24), h - topH - midH);
    ctx2d.fillStyle = '#F2F4F8';
    ctx2d.fillRect(Math.round(w * 0.24), topH + midH, Math.round(w * 0.24), h - topH - midH);
    ctx2d.fillStyle = '#3B1E66';
    ctx2d.fillRect(Math.round(w * 0.48), topH + midH, Math.round(w * 0.24), h - topH - midH);

    ctx2d.fillStyle = 'rgba(10, 14, 22, 0.24)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.48)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(12, 22, 16, 0.72)';
    ctx2d.fillRect(w - 138, 22, 114, 42);
    ctx2d.fillStyle = '#5CFF85';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('CH 03', w - 34, 52, 98);
  }, {
    width: 512, height: 384, roughness: 0.20, metalness: 0.04, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_tv_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLYVISION 84', w * 0.5, h * 0.66, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35, transparent: false });

  const matSpecDecal = makeCanvasDecal('mat_tv_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DCE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: CRT-84V', 20, 42, w - 40);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 120V ~ 60Hz 75W', 20, 74, w - 40);
    ctx2d.fillText('VHF/UHF SOLID STATE', 20, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

  const matVhsLabel = makeCanvasDecal('mat_vhs_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EEDC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D94B38';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VHS T-120 HI-FI', w * 0.5, h * 0.72, w - 16);
  }, { width: 256, height: 64, roughness: 0.62, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_woodgrain;
    const lHex = rHex(applied.accentColor, p.led);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tv_cabinet) {
      matByName.mat_tv_cabinet.color.set(p.cab);
      setBasePbr(matByName.mat_tv_cabinet, { roughness: p.cabRough, metalness: 0.03 });
    }
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_dark) matByName.mat_tv_dark.color.set(p.dark);
    if (matByName.mat_tv_rubber) matByName.mat_tv_rubber.color.set(p.rubber);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.chrome);
    if (matByName.mat_tv_trim) matByName.mat_tv_trim.color.set(p.trim);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(lHex);
      setDayEmissive(matByName.mat_tv_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tv_led, lHex, 1.45);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_tv_screen_decal, gHex, 1.15);
    }
  });

  // 1. Primary Cabinet Body & Rear Cathode-Ray Tube Bustle
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026, 2, L.smooth);
  const cabMesh = markNamedPart(makeMesh('crt_cabinet_body', cabGeo, matCab));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.012, 0.016, L.cabD - 0.024, 0.005, 1, 2.8));
  const trimBot = makeMesh('crt_trim_bottom', trimBandGeo, matTrim);
  trimBot.position.set(0, L.cabBotY + 0.018, 0);
  animGroup.add(trimBot);
  trimBandGeo.dispose();

  const bustleGeo = makeRoundedBox(L.cabW * 0.66, L.bustleDepth, L.cabH * 0.68, 0.030, 2, 2.3, 0.66);
  const bustleMesh = markNamedPart(makeMesh('crt_rear_bustle', bustleGeo, matBezel));
  bustleMesh.rotation.x = -Math.PI * 0.5;
  bustleMesh.position.set(0, L.cabCenterY + 0.012, L.rearZ - L.bustleDepth * 0.5 + 0.020);
  animGroup.add(bustleMesh);
  bustleGeo.dispose();

  // Rear cooling vent recess, RCA jacks, spec plate, and power cord boot
  const rearVentW = L.cabW * 0.36;
  const rearVentH = L.cabH * 0.34;
  const rearVentGeo = makeRecessedPanel(rearVentW, rearVentH, 0.026, 0.016, 0.014, 0.006, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('crt_rear_vent_bay', rearVentGeo, matDark));
  rearVent.position.set(0, L.cabCenterY + 0.028, L.bustleRearZ - 0.004);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const ventSlatGeo = makeRoundedBox(rearVentW - 0.036, 0.008, 0.008, 0.002, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`crt_rear_slat_${i + 1}`, ventSlatGeo, matBezel);
    slat.position.set(0, L.cabCenterY + 0.028 + (i - 2) * 0.022, L.bustleRearZ - 0.011);
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.006], [0.008, 0.008], [0.008, 0.018], [0.004, 0.018], [0, 0.015]
  ], 10);
  const rcaMats = [matRcaYellow, matRcaWhite, matRcaRed];
  for (let i = 0; i < 3; i++) {
    const jack = makeMesh(`crt_rca_jack_${i + 1}`, jackGeo, rcaMats[i]);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(-0.042 + i * 0.042, L.cabCenterY - 0.088, L.bustleRearZ + 0.006);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.cabW * 0.22, L.cabBotY + 0.068, L.rearZ + 0.012],
    [L.cabW * 0.22, L.cabBotY + 0.056, L.rearZ - 0.052],
    [L.cabW * 0.16, L.cabBotY + 0.028, L.rearZ - 0.082],
    [L.cabW * 0.10, L.cabBotY + 0.018, L.rearZ - 0.042]
  ], [0.011, 0.007, 0.0065, 0.0065], 12, 8);
  const cordMesh = makeMesh('crt_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('crt_rear_spec_plate', cabMesh, matSpecDecal, [0.115, 0.058], {
    face: '-z',
    offsetUV: [-L.cabW * 0.34, -L.cabH * 0.26],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Top rear vent louvers (top-down polish, leaving front top clear for top_stack)
  const topVentGeo = makeRoundedBox(L.cabW * 0.54, 0.008, 0.012, 0.002, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const tv = makeMesh(`crt_top_vent_${i + 1}`, topVentGeo, matDark);
    tv.position.set(0, L.cabTopY + 0.001, -0.055 - i * 0.024);
    animGroup.add(tv);
  }
  topVentGeo.dispose();

  // 2. Front Recessed CRT Screen Bay, Curved Phosphor Screen & Glass Cover
  const scrBezelGeo = makeRecessedPanel(L.screenBayW, L.screenBayH, 0.042, 0.024, 0.024, 0.010, { upAxis: '+z' });
  const scrBezel = markNamedPart(makeMesh('crt_screen_bezel', scrBezelGeo, matBezel));
  scrBezel.position.set(L.screenCenterX, L.screenCenterY, L.frontZ + 0.015);
  animGroup.add(scrBezel);
  scrBezelGeo.dispose();

  const innerScrW = L.screenBayW - 0.052;
  const innerScrH = L.screenBayH - 0.052;
  const phosphorGeo = makeCurvedPatch(innerScrW, innerScrH, 0.014, 0.22, 0.18, { segX: 14, segY: 12, oval: 0.12 });
  const phosphorMesh = markNamedPart(makeMesh('crt_screen_phosphor', phosphorGeo, matDark));
  phosphorMesh.position.set(L.screenCenterX, L.screenCenterY, L.frontZ + 0.025);
  animGroup.add(phosphorMesh);
  phosphorGeo.dispose();

  mountSurfaceDecal('crt_screen_display', phosphorMesh, matScreenDecal, [innerScrW * 0.94, innerScrH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0035,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const glassGeo = makeCurvedPatch(innerScrW * 0.98, innerScrH * 0.98, 0.006, 0.23, 0.19, { segX: 14, segY: 12, oval: 0.12 });
  const glassMesh = markNamedPart(makeMesh('crt_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.screenCenterX, L.screenCenterY, L.frontZ + 0.032);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Brand nameplate above CRT bezel
  const brandPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112, 0.024, 0.010, 0.003, 1, 2.8));
  const brandPlate = makeMesh('crt_brand_plate', brandPlateGeo, matTrim);
  brandPlate.position.set(L.screenCenterX, L.cabTopY - 0.014, L.frontZ + 0.010);
  animGroup.add(brandPlate);
  brandPlateGeo.dispose();
  mountSurfaceDecal('crt_brand_logo', brandPlate, matBrandDecal, [0.102, 0.020], {
    face: '+z',
    surfaceOffset: 0.003,
    parent: animGroup
  });

  // 3. Right Control Column: Rotary VHF/UHF Dials, Speaker Grille, Power Button & LED
  const ctrlPlateH = L.cabH - L.innerPad * 2;
  const ctrlPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, ctrlPlateH, 0.024, 0.008, 1, 2.8));
  const ctrlPlate = markNamedPart(makeMesh('crt_control_panel', ctrlPlateGeo, matBezel));
  ctrlPlate.position.set(L.ctrlCenterX, L.cabCenterY, L.frontZ + 0.010);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  const dialRingGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.032, 0.006], [0.027, 0.010], [0.027, 0.018], [0.024, 0.022], [0, 0.022]
  ], 16);
  const dialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, 0.044, 0.014, 0.003, 1, 2.8));

  const dialConfigs = [
    { name: 'dial_vhf_pivot', y: L.cabTopY - 0.095, rotPreview: openAmount * 1.25 + 0.35 },
    { name: 'dial_uhf_pivot', y: L.cabTopY - 0.185, rotPreview: -openAmount * 0.9 - 0.45 }
  ];
  for (const dc of dialConfigs) {
    const dPivot = markNamedPart(mountPivotAtLocal(dc.name, animGroup, [L.ctrlCenterX, dc.y, L.frontZ + 0.020], {
      role: 'rotary_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }));
    const dOffset = makeOffsetGroup(dPivot, `${dc.name}_offset`, { rot: [0, 0, dc.rotPreview] });
    const knob = makeMesh(`${dc.name}_knob`, dialRingGeo, matChrome);
    knob.rotation.x = Math.PI * 0.5;
    dOffset.add(knob);
    const bar = makeMesh(`${dc.name}_bar`, dialBarGeo, matDark);
    bar.position.set(0, 0, 0.022);
    dOffset.add(bar);
  }
  dialRingGeo.dispose();
  dialBarGeo.dispose();

  // Tactile power button + glowing power LED
  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.022, 0.018, 0.004, 1, 2.8));
  const pwrBtn = markNamedPart(makeMesh('crt_power_button', pwrBtnGeo, matChrome));
  pwrBtn.position.set(L.ctrlCenterX + 0.020, L.cabBotY + 0.195, L.frontZ + 0.024);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.009, 10, 8);
  const ledMesh = markNamedPart(makeMesh('crt_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.ctrlCenterX - 0.024, L.cabBotY + 0.195, L.frontZ + 0.023);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Speaker grille slats on lower control column
  const spkSlatGeo = makeRoundedBox(L.ctrlW - 0.026, 0.007, 0.008, 0.002, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`crt_speaker_slat_${i + 1}`, spkSlatGeo, matTrim);
    slat.position.set(L.ctrlCenterX, L.cabBotY + 0.048 + i * 0.020, L.frontZ + 0.023);
    animGroup.add(slat);
  }
  spkSlatGeo.dispose();

  // 4. Lower Recessed VHS Deck Bay & Prismatic Sliding VHS Tray (hinge_mechanism)
  const vhsBayGeo = makeRecessedPanel(L.screenBayW, L.vhsH, 0.036, 0.011, 0.022, 0.005, { upAxis: '+z' });
  const vhsBay = markNamedPart(makeMesh('crt_vhs_bay', vhsBayGeo, matDark));
  vhsBay.position.set(L.screenCenterX, L.vhsCenterY, L.frontZ + 0.014);
  animGroup.add(vhsBay);
  vhsBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_vhs_pivot', animGroup, [L.screenCenterX, L.vhsCenterY, L.frontZ + 0.018], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.12] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_vhs_offset', { pos: [0, 0, openAmount * 0.11] });

  const trayW = Math.min(L.screenBayW - 0.032, 0.24);
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.036, 0.125, 0.005, 1, 2.8));
  const trayMesh = markNamedPart(makeMesh('vhs_tray_carriage', trayGeo, matBezel));
  trayMesh.position.set(0, 0, -0.048);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const tapeGeo = makeRoundedBox(trayW - 0.022, 0.022, 0.105, 0.004, 1, 2.8);
  const tapeMesh = makeMesh('vhs_cassette_body', tapeGeo, matRubber);
  tapeMesh.position.set(0, 0.008, -0.044);
  drawerOffset.add(tapeMesh);
  tapeGeo.dispose();

  const reelGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.006], [0, 0.006]], 12);
  for (const sx of [-1, 1]) {
    const reel = makeMesh(`vhs_reel_${sx > 0 ? 'l' : 'r'}`, reelGeo, matRcaWhite);
    reel.position.set(sx * (trayW * 0.22), 0.019, -0.042);
    drawerOffset.add(reel);
  }
  reelGeo.dispose();

  const trayFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.008, 0.038, 0.012, 0.004, 1, 2.8));
  const trayFace = makeMesh('vhs_tray_front_lip', trayFaceGeo, matChrome);
  trayFace.position.set(0, 0, 0.014);
  drawerOffset.add(trayFace);
  trayFaceGeo.dispose();

  mountSurfaceDecal('vhs_tray_label', trayFace, matVhsLabel, [trayW * 0.72, 0.020], {
    face: '+z',
    surfaceOffset: 0.003,
    parent: drawerOffset
  });

  // 5. Base Feet or Mid-Century Splayed Stand Legs
  const standGroup = makeGroup('crt_stand_group');
  animGroup.add(standGroup);

  if (L.hasStandLegs) {
    const legTopX = L.cabW * 0.40;
    const legTopZ = L.cabD * 0.36;
    const legBotX = L.cabW * 0.48;
    const legBotZ = L.cabD * 0.46;
    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.015, 0], [0.017, 0.042], [0, 0.042]
    ], 10);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pTop = [sx * legTopX, L.cabBotY + 0.016, sz * legTopZ];
        const pBot = [sx * legBotX, 0.018, sz * legBotZ];
        makeStrutBetween(`crt_stand_leg_${tag}`, pBot, pTop, [0.014, 0.022], matCab, {
          embedA: 0.006, embedB: 0.010, radialSeg: 10, parent: standGroup
        });
        const ferrule = makeMesh(`crt_leg_ferrule_${tag}`, ferruleGeo, matTrim);
        ferrule.position.set(sx * legBotX, 0, sz * legBotZ);
        standGroup.add(ferrule);
      }
      makeStrutBetween(
        `crt_stand_rail_${sx > 0 ? 'l' : 'r'}`,
        [sx * (legTopX + 0.028), L.cabBotY * 0.42, -legTopZ - 0.028],
        [sx * (legTopX + 0.028), L.cabBotY * 0.42, legTopZ + 0.028],
        0.011, matCab, { embed: 0.014, radialSeg: 8, parent: standGroup }
      );
    }
    makeStrutBetween(
      'crt_stand_crossbar',
      [-legTopX - 0.028, L.cabBotY * 0.42, 0],
      [legTopX + 0.028, L.cabBotY * 0.42, 0],
      0.011, matTrim, { embed: 0.014, radialSeg: 8, parent: standGroup }
    );
    ferruleGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [0.030, 0], [0.034, 0.008], [0.036, L.footH + 0.008], [0, L.footH + 0.008]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`crt_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.cabW * 0.40), 0, sz * (L.cabD * 0.36));
        standGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 6. Optional Telescoping Rabbit-Ear Antennas + UHF Loop
  if (L.hasRabbitEars) {
    const antBaseZ = -0.02;
    const antBaseGeo = makeLatheProfile([
      [0, 0], [0.056, 0], [0.054, 0.012], [0.040, 0.024], [0.034, 0.032], [0, 0.032]
    ], 14);
    const antBase = markNamedPart(makeMesh('crt_antenna_base', antBaseGeo, matBezel));
    antBase.position.set(0, L.cabTopY - 0.006, antBaseZ);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const rodGeo = makeLatheProfile([
      [0, 0], [0.008, 0], [0.007, 0.14], [0.0055, 0.145], [0.0045, 0.29], [0.0035, 0.39], [0, 0.39]
    ], 8);
    const tipGeo = new THREE.SphereGeometry(0.011, 10, 8);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const aPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, animGroup, [sx * 0.022, L.cabTopY + 0.022, antBaseZ], {
        role: 'antenna_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: sx > 0 ? [-15, 65] : [-65, 15] }
      }));
      const aOffset = makeOffsetGroup(aPivot, `antenna_${side}_offset`, { rot: [-0.16, 0, sx * -0.56] });
      const rod = makeMesh(`crt_antenna_rod_${side}`, rodGeo, matChrome);
      aOffset.add(rod);
      const tip = makeMesh(`crt_antenna_tip_${side}`, tipGeo, matTrim);
      tip.position.set(0, 0.392, 0);
      aOffset.add(tip);
    }
    rodGeo.dispose();
    tipGeo.dispose();

    const uhfLoop = makeMesh('crt_uhf_loop', new THREE.TorusGeometry(0.052, 0.0045, 8, 18), matChrome);
    uhfLoop.position.set(0, L.cabTopY + 0.072, antBaseZ - 0.022);
    uhfLoop.rotation.x = -0.18;
    animGroup.add(uhfLoop);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.cabTopY, 0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOffset, [0, 0.022, -0.044], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [L.screenCenterX, L.screenCenterY, L.frontZ + 0.038], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([cabMesh, bustleMesh, scrBezel], {
    name: 'col_crt_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasStandLegs) {
    addAutoCollider(standGroup, {
      name: 'col_crt_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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