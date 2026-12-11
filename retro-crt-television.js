// Asset: retro_crt_television | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl_chibi mid-century CRT television with curved screen, rotary dials, splayed legs & rabbit ears

export const meta = {
  id: 'retro_crt_television',
  name: 'Retro CRT Television',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.54,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'luminous_screen', 'customizable_colorway'],
  sceneTags: ['retro', 'television', 'tv', 'crt', 'electronics', 'vintage', 'living_room', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of TV cabinet for stacking small props, remotes, or potted plants',
    slot_1: 'Rear RF/AV terminal panel for cable or signal accessory attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_classic',
      options: ['walnut_classic', 'mint_space_age', 'charcoal_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasRabbitEars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloorStand: {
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
      label: 'Walnut Console TV',
      values: { colorway: 'walnut_classic', accentColor: '', screenWidth: 0.78, hasRabbitEars: true, hasFloorStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Portable',
      values: { colorway: 'mint_space_age', accentColor: '', screenWidth: 0.58, hasRabbitEars: false, hasFloorStand: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Studio Master Monitor',
      values: { colorway: 'charcoal_studio', accentColor: '', screenWidth: 1.02, hasRabbitEars: true, hasFloorStand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Broadcast',
      values: { colorway: 'walnut_classic', accentColor: '#00E5FF', screenWidth: 0.82, hasRabbitEars: true, hasFloorStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Space-Age Tabletop TV',
      values: { colorway: 'mint_space_age', accentColor: '#FF9E2C', screenWidth: 0.74, hasRabbitEars: true, hasFloorStand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_vhs_player',
    'vintage_tv_remote',
    'midcentury_media_console',
    'retro_boombox_radio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_classic', 'mint_space_age', 'charcoal_studio'], 'walnut_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.58, 1.02, 0.78);
  const hasRabbitEars = options.hasRabbitEars !== undefined ? Boolean(options.hasRabbitEars) : true;
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasRabbitEars, hasFloorStand, nightMode, scale: scaleVal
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
    walnut_classic:  { cab: '#8A5630', bezel: '#EFE5D2', dark: '#2E2622', chrome: '#C8D3DF', brass: '#D8A64B', led: '#FF3B6B', glow: '#9BE8FF' },
    mint_space_age:  { cab: '#67B8A5', bezel: '#F7F3E8', dark: '#2A333B', chrome: '#D0DCE8', brass: '#E0B254', led: '#FF9E2C', glow: '#A6F4FF' },
    charcoal_studio: { cab: '#3D4450', bezel: '#D8DEE6', dark: '#20242B', chrome: '#C2CDD9', brass: '#C99A44', led: '#00E5FF', glow: '#8CD8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const screenGlowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = screenWidth * S;
  const cabH = cabW * 0.74;
  const cabD = cabW * 0.54;
  const standH = hasFloorStand ? 0.35 * S : 0.036 * S;
  const cabBotY = standH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const frontZ = cabD * 0.5;
  const backZ = -cabD * 0.5;

  const bezelMargin = 0.046 * S;
  const ctrlPanelW = Math.max(0.14 * S, cabW * 0.23);
  const screenBayW = cabW - ctrlPanelW - bezelMargin * 1.95;
  const screenBayH = cabH - bezelMargin * 2.05;
  const screenBayX = -ctrlPanelW * 0.46;
  const ctrlX = cabW * 0.5 - ctrlPanelW * 0.5 - bezelMargin * 0.55;

  const rearBumpW = cabW * 0.64;
  const rearBumpH = cabH * 0.66;
  const rearBumpD = cabD * 0.30;
  const rearBumpX = screenBayX * 0.35;
  const rearBumpBackZ = backZ - rearBumpD * 0.72;

  const rDial = Math.min(ctrlPanelW * 0.25, 0.038 * S);
  const rFoot = 0.030 * S;
  const rAntennaBase = 0.032 * S;
  const rBall = 0.014 * S;
  const rTerminal = 0.011 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, standH, cabBotY, cabCenterY, cabTopY, frontZ, backZ,
    bezelMargin, ctrlPanelW, screenBayW, screenBayH, screenBayX, ctrlX,
    rearBumpW, rearBumpH, rearBumpD, rearBumpX, rearBumpBackZ,
    rDial, rFoot, rAntennaBase, rBall, rTerminal,
    hasRabbitEars, hasFloorStand
  });

  const cabSmooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matCabinet = makeMat('mat_tv_cabinet', colorway === 'walnut_classic' ? 'wood_natural' : 'primary_surface', {
    color: pal.cab,
    roughness: colorway === 'walnut_classic' ? 0.72 : 0.48,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'walnut_classic' ? 'wood' : 'panel_lines'
  });
  const matBezel = makeMat('mat_tv_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.44, metalness: 0.04
  });
  const matDark = makeMat('mat_tv_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.78, metalness: 0.05, microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tv_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_tv_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_tv_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matTubeGlow = makeMat('mat_tv_tube_glow', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.20, metalness: 0.05,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.05,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_tv_screen_decal', (ctx2d, w, h) => {
    const bars = ['#E6E9ED', '#F2D03B', '#38D6E8', '#4EC465', '#D953B8', '#E04848', '#3366CC'];
    const barW = w / bars.length;
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(Math.floor(i * barW), 0, Math.ceil(barW) + 1, Math.floor(h * 0.72));
    }
    const subBars = ['#2B58A8', '#1F242D', '#C944A8', '#1F242D', '#35C4D4', '#1F242D', '#DDE3EA'];
    for (let i = 0; i < subBars.length; i++) {
      ctx2d.fillStyle = subBars[i];
      ctx2d.fillRect(Math.floor(i * barW), Math.floor(h * 0.72), Math.ceil(barW) + 1, Math.floor(h * 0.10));
    }
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, Math.floor(h * 0.82), w, Math.ceil(h * 0.18));
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(Math.floor(w * 0.24), Math.floor(h * 0.82), Math.floor(w * 0.18), Math.ceil(h * 0.18));
    ctx2d.fillStyle = '#2B3340';
    ctx2d.fillRect(Math.floor(w * 0.42), Math.floor(h * 0.82), Math.floor(w * 0.22), Math.ceil(h * 0.18));

    ctx2d.strokeStyle = 'rgba(255,255,255,0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, h * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - h * 0.28, h * 0.40);
    ctx2d.lineTo(w * 0.5 + h * 0.28, h * 0.40);
    ctx2d.moveTo(w * 0.5, h * 0.40 - h * 0.28);
    ctx2d.lineTo(w * 0.5, h * 0.40 + h * 0.28);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(18,22,28,0.82)';
    ctx2d.fillRect(w * 0.30, h * 0.33, w * 0.40, h * 0.14);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w * 0.30, h * 0.33, w * 0.40, h * 0.14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CH-03 LIVE', w * 0.5, h * 0.40, w * 0.36);

    ctx2d.fillStyle = 'rgba(0,0,0,0.16)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }

    const vig = ctx2d.createRadialGradient(w * 0.5, h * 0.5, h * 0.28, w * 0.5, h * 0.5, w * 0.62);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(10,14,20,0.52)');
    ctx2d.fillStyle = vig;
    ctx2d.fillRect(0, 0, w, h);
  }, {
    width: 512,
    height: 384,
    roughness: 0.28,
    metalness: 0.04,
    transparent: false,
    emissive: screenGlowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: '#88C8E8',
    dayEmissiveIntensity: 0.20,
    nightEmissive: screenGlowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matBackLabel = makeCanvasDecal('mat_tv_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL CRT-78 COLOR', w * 0.5, 36, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('120V ~ 60Hz  75W', w * 0.5, 68, w - 28);
    ctx2d.fillText('VHF / UHF 75 OHM', w * 0.5, 96, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_classic;
    const lHex = rHex(applied.accentColor, p.led);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tv_cabinet) matByName.mat_tv_cabinet.color.set(p.cab);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_dark) matByName.mat_tv_dark.color.set(p.dark);
    if (matByName.mat_tv_chrome) matByName.mat_tv_chrome.color.set(p.chrome);
    if (matByName.mat_tv_brass) matByName.mat_tv_brass.color.set(p.brass);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(lHex);
      setDayEmissive(matByName.mat_tv_led, lHex, 0.28);
      setNightEmissive(matByName.mat_tv_led, lHex, 1.45);
    }
    if (matByName.mat_tv_tube_glow) {
      setDayEmissive(matByName.mat_tv_tube_glow, '#FF9E2C', 0.05);
      setNightEmissive(matByName.mat_tv_tube_glow, '#FF9E2C', 1.15);
    }
    if (matByName.mat_tv_screen_decal) {
      setDayEmissive(matByName.mat_tv_screen_decal, '#88C8E8', 0.20);
      setNightEmissive(matByName.mat_tv_screen_decal, gHex, 0.85);
    }
  });

  // 1. Primary Cabinet & Rear Tapered CRT Housing
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.040 * S, {
    segments: 3, smoothness: cabSmooth, taper: 0.97
  });
  const cabMesh = markNamedPart(makeMesh('tv_cabinet_main', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const rearBumpGeo = makeRoundedBox(L.rearBumpW, L.rearBumpH, L.rearBumpD, 0.034 * S, {
    segments: 2, smoothness: 2.30, taper: 0.88
  });
  const rearBumpMesh = markNamedPart(makeMesh('tv_rear_crt_housing', rearBumpGeo, matDark));
  rearBumpMesh.position.set(L.rearBumpX, L.cabCenterY + 0.010 * S, L.backZ - L.rearBumpD * 0.26);
  animGroup.add(rearBumpMesh);
  rearBumpGeo.dispose();

  const neckCapGeo = makeRoundedBox(L.rearBumpW * 0.44, L.rearBumpH * 0.42, 0.065 * S, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.82
  });
  const neckCap = makeMesh('tv_crt_neck_cap', neckCapGeo, matDark);
  neckCap.position.set(L.rearBumpX, L.cabCenterY - 0.010 * S, L.rearBumpBackZ - 0.016 * S);
  animGroup.add(neckCap);
  neckCapGeo.dispose();

  // 2. Front Recessed Screen Bezel, Curved CRT Picture Tube & Glass Lens
  const bezelFrameD = 0.044 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.screenBayW + 0.044 * S, L.screenBayH + 0.044 * S, bezelFrameD,
    0.028 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('tv_front_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(L.screenBayX, L.cabCenterY, L.frontZ + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackingGeo = makeCurvedPatch(
    L.screenBayW - 0.016 * S, L.screenBayH - 0.016 * S, 0.014 * S, 0.14, 0.14,
    { segX: 10, segY: 8, oval: 0.10 }
  );
  const screenBacking = markNamedPart(makeMesh('tv_crt_screen_backing', screenBackingGeo, matDark));
  screenBacking.position.set(L.screenBayX, L.cabCenterY, L.frontZ + 0.008 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('tv_screen_decal', screenBacking, matScreenDecal, [
    L.screenBayW - 0.026 * S, L.screenBayH - 0.026 * S
  ], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const glassGeo = makeCurvedPatch(
    L.screenBayW - 0.010 * S, L.screenBayH - 0.010 * S, 0.005 * S, 0.16, 0.16,
    { segX: 10, segY: 8, oval: 0.10 }
  );
  const glassMesh = markNamedPart(makeMesh('tv_crt_glass_lens', glassGeo, matGlass, false));
  glassMesh.position.set(L.screenBayX, L.cabCenterY, L.frontZ + 0.020 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Front Upper & Lower Chrome/Brass Trim Rails + Brand Emblem
  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.048 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const topTrim = makeMesh('tv_front_trim_top', trimRailGeo, matBrass);
  topTrim.position.set(0, L.cabTopY - 0.024 * S, L.frontZ + 0.006 * S);
  animGroup.add(topTrim);
  const botTrim = makeMesh('tv_front_trim_bot', trimRailGeo, matBrass);
  botTrim.position.set(0, L.cabBotY + 0.024 * S, L.frontZ + 0.006 * S);
  animGroup.add(botTrim);
  trimRailGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const brandBadge = makeMesh('tv_brand_badge', badgeGeo, matChrome);
  brandBadge.position.set(L.screenBayX, L.cabBotY + 0.024 * S, L.frontZ + 0.014 * S);
  animGroup.add(brandBadge);
  badgeGeo.dispose();

  // 3. Right-Hand Control Panel, Articulated Rotary Dials, Power Switch, LED & Speaker Grille
  const ctrlBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.ctrlPanelW, L.screenBayH + 0.040 * S, 0.032 * S,
    0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }
  ));
  const ctrlBayMesh = markNamedPart(makeMesh('tv_control_panel', ctrlBayGeo, matBezel));
  ctrlBayMesh.position.set(L.ctrlX, L.cabCenterY, L.frontZ + 0.004 * S);
  animGroup.add(ctrlBayMesh);
  ctrlBayGeo.dispose();

  const dialCollarGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.18, 0], [L.rDial * 1.18, 0.008 * S], [L.rDial * 1.02, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const dialBodyGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rDial * 0.96, 0.008 * S], [L.rDial * 0.90, 0.028 * S], [L.rDial * 0.72, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const dialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDial * 0.34, L.rDial * 1.65, 0.014 * S, 0.004 * S, 1, 2.8));

  const dialSpecs = [
    { name: 'dial_vhf', yOff: L.screenBayH * 0.30, rotZ: 0.45 },
    { name: 'dial_uhf', yOff: L.screenBayH * 0.08, rotZ: -0.65 }
  ];
  for (const ds of dialSpecs) {
    const dialPivot = markNamedPart(mountPivotAtLocal(`${ds.name}_pivot`, animGroup, [
      L.ctrlX, L.cabCenterY + ds.yOff, L.frontZ + 0.010 * S
    ], {
      role: 'rotary_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }));
    const dialOff = makeOffsetGroup(dialPivot, `${ds.name}_offset`, { rot: [0, 0, ds.rotZ] });

    const collar = makeMesh(`${ds.name}_collar`, dialCollarGeo, matChrome);
    collar.rotation.x = Math.PI * 0.5;
    dialOff.add(collar);

    const knob = makeMesh(`${ds.name}_knob`, dialBodyGeo, matDark);
    knob.rotation.x = Math.PI * 0.5;
    dialOff.add(knob);

    const bar = makeMesh(`${ds.name}_pointer`, dialBarGeo, matBrass);
    bar.position.set(0, 0, 0.030 * S);
    dialOff.add(bar);
  }
  dialCollarGeo.dispose(); dialBodyGeo.dispose(); dialBarGeo.dispose();

  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const pwrBtn = makeMesh('tv_power_button', pwrBtnGeo, matChrome);
  pwrBtn.position.set(L.ctrlX - L.ctrlPanelW * 0.16, L.cabCenterY - L.screenBayH * 0.10, L.frontZ + 0.016 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.008 * S], [0.010 * S, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const ledBezel = makeMesh('tv_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.ctrlX + L.ctrlPanelW * 0.18, L.cabCenterY - L.screenBayH * 0.10, L.frontZ + 0.010 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 1)));
  const ledMesh = markNamedPart(makeMesh('tv_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.ctrlX + L.ctrlPanelW * 0.18, L.cabCenterY - L.screenBayH * 0.10, L.frontZ + 0.020 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const speakerBackGeo = makeRoundedBox(L.ctrlPanelW * 0.72, L.screenBayH * 0.30, 0.008 * S, 0.002 * S, 1, 2.8);
  const speakerBack = makeMesh('tv_speaker_backing', speakerBackGeo, matDark);
  speakerBack.position.set(L.ctrlX, L.cabCenterY - L.screenBayH * 0.31, L.frontZ + 0.010 * S);
  animGroup.add(speakerBack);
  speakerBackGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlPanelW * 0.76, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 5; i++) {
    const sy = L.cabCenterY - L.screenBayH * 0.21 - i * (L.screenBayH * 0.050);
    const slat = makeMesh(`tv_speaker_slat_${i + 1}`, slatGeo, matBrass);
    slat.position.set(L.ctrlX, sy, L.frontZ + 0.018 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. Side Recessed Carry Grips
  const sideGripGeo = makeRecessedPanel(0.026 * S, 0.072 * S, 0.15 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
  const sideGripGeoNeg = makeRecessedPanel(0.026 * S, 0.072 * S, 0.15 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
  const gripL = makeMesh('tv_side_grip_l', sideGripGeo, matDark);
  gripL.position.set(L.cabW * 0.5 - 0.006 * S, L.cabCenterY + 0.04 * S, 0);
  animGroup.add(gripL);
  const gripR = makeMesh('tv_side_grip_r', sideGripGeoNeg, matDark);
  gripR.position.set(-L.cabW * 0.5 + 0.006 * S, L.cabCenterY + 0.04 * S, 0);
  animGroup.add(gripR);
  sideGripGeo.dispose(); sideGripGeoNeg.dispose();

  // 5. Back-3/4 Details: Vent Louvers, Internal Tube Glow, Spec Plate, RF Terminals & Power Cord Stub
  const tubeGlowGeo = makeRoundedBox(L.rearBumpW * 0.58, 0.075 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const tubeGlow = makeMesh('tv_rear_tube_glow', tubeGlowGeo, matTubeGlow, false);
  tubeGlow.position.set(L.rearBumpX, L.cabCenterY + L.rearBumpH * 0.22, L.rearBumpBackZ + 0.012 * S);
  animGroup.add(tubeGlow);
  tubeGlowGeo.dispose();

  const ventSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearBumpW * 0.68, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const vent = makeMesh(`tv_rear_vent_${i + 1}`, ventSlatGeo, matChrome);
    vent.position.set(L.rearBumpX, L.cabCenterY + L.rearBumpH * 0.32 - i * 0.024 * S, L.rearBumpBackZ - 0.004 * S);
    animGroup.add(vent);
  }
  ventSlatGeo.dispose();

  mountSurfaceDecal('tv_back_spec_decal', rearBumpMesh, matBackLabel, [
    Math.min(0.24 * S, L.rearBumpW * 0.48), 0.11 * S
  ], {
    face: '-z',
    offsetUV: [0, -L.rearBumpH * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rfGeo = makeLatheProfile([
    [0, 0], [L.rTerminal, 0], [L.rTerminal, 0.018 * S], [L.rTerminal * 0.65, 0.022 * S], [0, 0.022 * S]
  ], 12);
  for (const [ti, tx] of [[1, L.ctrlX - 0.024 * S], [2, L.ctrlX + 0.024 * S]]) {
    const rf = makeMesh(`tv_rf_terminal_${ti}`, rfGeo, matBrass);
    rf.rotation.x = -Math.PI * 0.5;
    rf.position.set(tx, L.cabCenterY - 0.06 * S, L.backZ + 0.008 * S);
    animGroup.add(rf);
  }
  rfGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.ctrlX - 0.02 * S, L.cabBotY + 0.09 * S, L.backZ + 0.015 * S],
    [L.ctrlX - 0.02 * S, L.cabBotY + 0.08 * S, L.backZ - 0.055 * S],
    [L.ctrlX - 0.08 * S, L.cabBotY + 0.055 * S, L.backZ - 0.068 * S],
    [L.ctrlX - 0.14 * S, L.cabBotY + 0.075 * S, L.backZ - 0.032 * S]
  ], [0.014 * S, 0.009 * S, 0.009 * S, 0.010 * S], 14, 8, { capEnds: true });
  const cordMesh = makeMesh('tv_power_cord_stub', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 6. Mid-Century Splayed Floor Stand OR Compact Desktop Feet
  if (L.hasFloorStand) {
    const apronGeo = makeRoundedBox(L.cabW * 0.84, 0.034 * S, L.cabD * 0.78, 0.008 * S, 1, 2.8);
    const apron = markNamedPart(makeMesh('tv_stand_apron', apronGeo, matCabinet));
    apron.position.set(0, L.cabBotY - 0.010 * S, 0);
    animGroup.add(apron);
    apronGeo.dispose();

    const topX = L.cabW * 0.34;
    const topZ = L.cabD * 0.30;
    const botX = L.cabW * 0.44;
    const botZ = L.cabD * 0.40;
    const ferruleY = L.standH * 0.24;
    const glideGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.008 * S], [0.015 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);

    const legMidPts = [];
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pTop = [sx * topX, L.cabBotY + 0.008 * S, sz * topZ];
        const pBot = [sx * botX, 0.008 * S, sz * botZ];
        const tFer = 1 - ferruleY / L.standH;
        const pFer = [
          pTop[0] + (pBot[0] - pTop[0]) * tFer,
          ferruleY,
          pTop[2] + (pBot[2] - pTop[2]) * tFer
        ];

        makeStrutBetween(`tv_leg_${tag}`, pTop, pFer, [0.024 * S, 0.017 * S], matCabinet, {
          embedA: 0.014 * S, embedB: 0.008 * S, radialSeg: 10, parent: animGroup
        });
        makeStrutBetween(`tv_ferrule_${tag}`, pFer, pBot, [0.018 * S, 0.014 * S], matBrass, {
          embedA: 0.006 * S, embedB: 0.006 * S, radialSeg: 10, parent: animGroup
        });

        const glide = makeMesh(`tv_leg_glide_${tag}`, glideGeo, matDark);
        glide.position.set(pBot[0], 0, pBot[2]);
        animGroup.add(glide);

        const tStr = 0.62;
        legMidPts.push([
          pTop[0] + (pBot[0] - pTop[0]) * tStr,
          pTop[1] + (pBot[1] - pTop[1]) * tStr,
          pTop[2] + (pBot[2] - pTop[2]) * tStr
        ]);
      }
    }
    glideGeo.dispose();

    // Cross stretchers tying legs together
    makeStrutBetween('tv_stretcher_r', legMidPts[0], legMidPts[1], 0.011 * S, matCabinet, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('tv_stretcher_l', legMidPts[2], legMidPts[3], 0.011 * S, matCabinet, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    const midR = [
      (legMidPts[0][0] + legMidPts[1][0]) * 0.5,
      (legMidPts[0][1] + legMidPts[1][1]) * 0.5,
      (legMidPts[0][2] + legMidPts[1][2]) * 0.5
    ];
    const midL = [
      (legMidPts[2][0] + legMidPts[3][0]) * 0.5,
      (legMidPts[2][1] + legMidPts[3][1]) * 0.5,
      (legMidPts[2][2] + legMidPts[3][2]) * 0.5
    ];
    makeStrutBetween('tv_stretcher_cross', midR, midL, 0.011 * S, matCabinet, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.88, 0], [L.rFoot * 1.05, L.standH * 0.55], [L.rFoot * 0.96, L.standH + 0.012 * S], [0, L.standH + 0.012 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tv_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
        foot.position.set(sx * (L.cabW * 0.36), 0, sz * (L.cabD * 0.34));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 7. Telescoping Rabbit-Ear V-Antennas & UHF Loop
  if (L.hasRabbitEars) {
    const antHubZ = -0.04 * S;
    const antBaseGeo = makeLatheProfile([
      [0, -0.012 * S], [L.rAntennaBase * 1.35, -0.012 * S], [L.rAntennaBase * 1.25, 0.016 * S],
      [L.rAntennaBase * 0.90, 0.036 * S], [0, 0.042 * S]
    ], 16);
    const antBase = markNamedPart(makeMesh('tv_antenna_hub', antBaseGeo, matChrome));
    antBase.position.set(0, L.cabTopY, antHubZ);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const rodLen = 0.38 * S;
    const rodLowerGeo = makeLatheProfile([
      [0, -0.010 * S], [0.0085 * S, -0.010 * S], [0.0072 * S, rodLen * 0.52], [0, rodLen * 0.52]
    ], 10);
    const rodUpperGeo = makeLatheProfile([
      [0, rodLen * 0.48], [0.0052 * S, rodLen * 0.48], [0.0040 * S, rodLen], [0, rodLen]
    ], 10);
    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 8);

    for (const [side, sgn, splayZ, tiltX] of [['l', 1, -0.56, -0.14], ['r', -1, 0.62, -0.18]]) {
      const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, animGroup, [
        sgn * 0.018 * S, L.cabTopY + 0.028 * S, antHubZ
      ], {
        role: 'antenna_swivel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-70, 70] }
      }));
      const antOff = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [tiltX, 0, splayZ] });

      antOff.add(makeMesh(`tv_antenna_rod_low_${side}`, rodLowerGeo, matChrome));
      antOff.add(makeMesh(`tv_antenna_rod_hi_${side}`, rodUpperGeo, matChrome));

      const tipBall = makeMesh(`tv_antenna_tip_${side}`, ballGeo, matBrass);
      tipBall.position.set(0, rodLen + L.rBall * 0.6, 0);
      antOff.add(tipBall);
    }
    rodLowerGeo.dispose(); rodUpperGeo.dispose(); ballGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.068 * S, 0.006 * S, 8, 20);
    const uhfLoop = makeMesh('tv_uhf_loop', loopGeo, matDark);
    uhfLoop.position.set(0, L.cabTopY + 0.095 * S, antHubZ - 0.026 * S);
    uhfLoop.rotation.x = -0.22;
    animGroup.add(uhfLoop);
    loopGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.screenBayX * 0.5, L.cabTopY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.ctrlX, L.cabCenterY - 0.06 * S, L.backZ - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(cabMesh, {
    name: 'col_tv_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasFloorStand) {
    addAutoCollider(animGroup, {
      name: 'col_tv_full_envelope',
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