// Asset: glow_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Illuminated LED Acrylic Glow Board with perimeter edge-lighting, control console, rear power unit,
// optional marquee crown bar, and optional magnetic neon marker tray.

export const meta = {
  id: 'glow_board',
  name: 'Illuminated LED Glow Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'customizable_colorway', 'night_glow'],
  sceneTags: ['glow', 'board', 'neon', 'led', 'signage', 'display', 'acrylic', 'studio', 'cyber'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rail of the glow board for small decorative props or status VFX',
    slot_1: 'Front plinth accessory slot for tabletop items, flyers, or markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyber',
      options: ['neon_cyber', 'warm_cafe', 'pastel_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.68,
      max: 1.32,
      step: 0.04
    },
    hasMarkerTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopCrown: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Studio Glow Board',
      values: { colorway: 'neon_cyber', accentColor: '', boardWidth: 0.96, hasMarkerTray: true, hasTopCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Board',
      values: { colorway: 'pastel_studio', accentColor: '', boardWidth: 0.68, hasMarkerTray: false, hasTopCrown: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cafe Menu Board',
      values: { colorway: 'warm_cafe', accentColor: '', boardWidth: 1.32, hasMarkerTray: true, hasTopCrown: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Night Glow Mode',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', boardWidth: 1.00, hasMarkerTray: true, hasTopCrown: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Cafe Marquee Board',
      values: { colorway: 'warm_cafe', accentColor: '#FF9E2C', boardWidth: 1.12, hasMarkerTray: false, hasTopCrown: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'neon_menu_easel',
    'wall_led_signbox',
    'studio_ring_lamp',
    'counter_tablet_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyber', 'warm_cafe', 'pastel_studio'], 'neon_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.68, 1.32, 0.96);
  const hasMarkerTray = options.hasMarkerTray !== undefined ? Boolean(options.hasMarkerTray) : true;
  const hasTopCrown = options.hasTopCrown !== undefined ? Boolean(options.hasTopCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasMarkerTray, hasTopCrown, nightMode, scale: scaleVal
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
    neon_cyber: {
      frame: '#2C3340',
      plinth: '#232934',
      metal: '#B8C4D0',
      trim: '#3D4657',
      rubber: '#1F232B',
      backing: '#141923',
      glow: '#00E5FF',
      glowAlt: '#FF3B6B',
      markerA: '#00E5FF',
      markerB: '#FF3B6B',
      markerC: '#FFD43B'
    },
    warm_cafe: {
      frame: '#7D5130',
      plinth: '#5B3A22',
      metal: '#D4A24C',
      trim: '#432B1A',
      rubber: '#262220',
      backing: '#1B1E24',
      glow: '#FF9E2C',
      glowAlt: '#FFF1C9',
      markerA: '#FF9E2C',
      markerB: '#56D364',
      markerC: '#FFF6E5'
    },
    pastel_studio: {
      frame: '#E8ECF2',
      plinth: '#CFD7E3',
      metal: '#A6B4C4',
      trim: '#8A98AC',
      rubber: '#3C424E',
      backing: '#1D2433',
      glow: '#FF6B9D',
      glowAlt: '#56E0FF',
      markerA: '#FF6B9D',
      markerB: '#56E0FF',
      markerC: '#B8FF6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.032 * S;
  const plinthW = (boardWidth + 0.14) * S;
  const plinthH = 0.088 * S;
  const plinthD = 0.34 * S;
  const legH = 0.24 * S;
  const boardW = boardWidth * S;
  const boardH = Math.max(0.62, boardWidth * 0.72) * S;
  const boardD = 0.072 * S;
  const borderW = 0.052 * S;
  const innerW = boardW - borderW * 2;
  const innerH = boardH - borderW * 2;
  const boardCenterY = footH + plinthH + legH + boardH * 0.5;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const boardZ = 0.02 * S;
  const rearFootZ = -0.26 * S;
  const crownH = 0.075 * S;
  const crownY = boardTopY + 0.095 * S;
  const smoothness = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.45) : 2.45;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, legH,
    boardW, boardH, boardD, borderW, innerW, innerH,
    boardCenterY, boardBotY, boardTopY, boardZ, rearFootZ,
    crownH, crownY, smoothness, hasMarkerTray, hasTopCrown
  });

  const matFrame = makeMat('mat_board_frame', 'primary_surface', {
    color: pal.frame,
    roughness: colorway === 'warm_cafe' ? 0.68 : 0.44,
    metalness: colorway === 'warm_cafe' ? 0.04 : 0.16,
    microTexture: true,
    microKind: colorway === 'warm_cafe' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_board_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: colorway === 'warm_cafe' ? 0.74 : 0.52,
    metalness: colorway === 'warm_cafe' ? 0.04 : 0.14,
    microTexture: true,
    microKind: colorway === 'warm_cafe' ? 'wood' : 'metal'
  });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.12
  });
  const matRubber = makeMat('mat_board_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBacking = makeMat('mat_board_backing', 'stone_mineral', {
    color: pal.backing,
    roughness: 0.84,
    metalness: 0.04
  });
  const matAcrylic = makeMat('mat_board_acrylic', 'glass_clear', {
    color: '#D8F6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    renderOrder: 6
  });
  const matGlow = makeMat('mat_board_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlowAlt = makeMat('mat_board_glow_alt', 'emissive_core', {
    color: pal.glowAlt,
    roughness: 0.16,
    metalness: 0.10,
    emissive: pal.glowAlt,
    emissiveIntensity: nightMode ? 1.25 : 0.26,
    dayEmissive: pal.glowAlt,
    dayEmissiveIntensity: 0.26,
    nightEmissive: pal.glowAlt,
    nightEmissiveIntensity: 1.25
  });
  const matMarkerA = makeMat('mat_marker_a', 'cloth_accent', { color: pal.markerA, roughness: 0.28, metalness: 0.06 });
  const matMarkerB = makeMat('mat_marker_b', 'cloth_accent', { color: pal.markerB, roughness: 0.28, metalness: 0.06 });
  const matMarkerC = makeMat('mat_marker_c', 'cloth_accent', { color: pal.markerC, roughness: 0.28, metalness: 0.06 });

  const matScreenDecal = makeCanvasDecal('mat_glow_board_screen', (ctx2d, w, h) => {
    const bgGrad = ctx2d.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#101522');
    bgGrad.addColorStop(1, '#181F30');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 16);
      ctx2d.lineTo(gx, h - 16);
      ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, gy);
      ctx2d.lineTo(w - 16, gy);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.strokeStyle = pal.glowAlt;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GLOW BOARD', w * 0.5, h * 0.31, w - 96);

    ctx2d.strokeStyle = pal.glowAlt;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(84, h * 0.44);
    ctx2d.lineTo(w - 84, h * 0.44);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('NEON LED DISPLAY', w * 0.5, h * 0.57, w - 110);

    ctx2d.fillStyle = pal.glowAlt;
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('OPEN · CREATE · ILLUMINATE', w * 0.5, h * 0.71, w - 110);

    for (const [sx, sy, sr] of [[86, h * 0.84, 10], [w * 0.5, h * 0.84, 12], [w - 86, h * 0.84, 10]]) {
      ctx2d.fillStyle = glowHex;
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512,
    height: 384,
    roughness: 0.30,
    metalness: 0.05,
    transparent: false,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_plinth) matByName.mat_board_plinth.color.set(p.plinth);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_rubber) matByName.mat_board_rubber.color.set(p.rubber);
    if (matByName.mat_board_backing) matByName.mat_board_backing.color.set(p.backing);
    if (matByName.mat_marker_a) matByName.mat_marker_a.color.set(p.markerA);
    if (matByName.mat_marker_b) matByName.mat_marker_b.color.set(p.markerB);
    if (matByName.mat_marker_c) matByName.mat_marker_c.color.set(p.markerC);
    if (matByName.mat_board_glow) {
      matByName.mat_board_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_board_glow, gHex, 1.45);
    }
    if (matByName.mat_board_glow_alt) {
      matByName.mat_board_glow_alt.color.set(p.glowAlt);
      setDayEmissive(matByName.mat_board_glow_alt, p.glowAlt, 0.26);
      setNightEmissive(matByName.mat_board_glow_alt, p.glowAlt, 1.25);
    }
    if (matByName.mat_glow_board_screen) {
      setDayEmissive(matByName.mat_glow_board_screen, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_glow_board_screen, '#FFFFFF', 1.05);
    }
  });

  // 1. Plinth Base & Floor-Resting Rubber Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothness, 0.94));
  const plinthMesh = markNamedPart(makeMesh('glow_board_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.boardZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.88, 0.008 * S, 1, 2.8));
  const plinthCollar = makeMesh('plinth_top_collar', plinthCollarGeo, matMetal);
  plinthCollar.position.set(0, L.footH + L.plinthH + 0.006 * S, L.boardZ);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.042 * S, L.footH * 0.45],
    [0.032 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), 0, L.boardZ + sz * (L.plinthD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Twin Upright Stanchions & Rear A-Frame Stabilizer Struts
  const postX = L.boardW * 0.5 - 0.085 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.legH + 0.045 * S, 0.064 * S, 0.012 * S, 2, L.smoothness));
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.048 * S, 0.080 * S, 0.010 * S, 1, 2.8));
  const rearPadGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.034 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matMetal));
    post.position.set(sx * postX, L.footH + L.plinthH + L.legH * 0.5, L.boardZ);
    animGroup.add(post);

    const lowerSleeve = makeMesh(`stand_sleeve_bot_${tag}`, sleeveGeo, matTrim);
    lowerSleeve.position.set(sx * postX, L.footH + L.plinthH + 0.022 * S, L.boardZ);
    animGroup.add(lowerSleeve);

    const upperSleeve = makeMesh(`stand_sleeve_top_${tag}`, sleeveGeo, matTrim);
    upperSleeve.position.set(sx * postX, L.boardBotY - 0.012 * S, L.boardZ);
    animGroup.add(upperSleeve);

    const rearPad = makeMesh(`rear_stabilizer_pad_${tag}`, rearPadGeo, matRubber);
    rearPad.position.set(sx * postX, 0, L.rearFootZ);
    animGroup.add(rearPad);

    makeStrutBetween(
      `rear_stabilizer_strut_${tag}`,
      [sx * postX, L.boardCenterY - L.boardH * 0.14, L.boardZ - L.boardD * 0.35],
      [sx * postX, 0.018 * S, L.rearFootZ],
      [0.018 * S, 0.020 * S],
      matMetal,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  }
  postGeo.dispose();
  sleeveGeo.dispose();
  rearPadGeo.dispose();

  makeStrutBetween(
    'rear_stabilizer_crossbar',
    [-postX, L.footH + L.plinthH + L.legH * 0.42, (L.boardZ + L.rearFootZ) * 0.45],
    [postX, L.footH + L.plinthH + L.legH * 0.42, (L.boardZ + L.rearFootZ) * 0.45],
    0.015 * S,
    matTrim,
    { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
  );

  // 3. Main Recessed Glow Board Housing, Dark Backing, Neon Decal & Acrylic Pane
  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.borderW, L.boardD * 0.56, 0.014 * S, { face: '+z' }));
  const frameMesh = markNamedPart(makeMesh('glow_board_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const backingThick = 0.018 * S;
  const backingZ = L.boardZ + L.boardD * 0.5 - L.boardD * 0.56 + backingThick * 0.5 + 0.002 * S;
  const backingGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, backingThick, 0.006 * S, 1, 2.4);
  const backingMesh = markNamedPart(makeMesh('glow_board_backing', backingGeo, matBacking));
  backingMesh.position.set(0, L.boardCenterY, backingZ);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  mountSurfaceDecal('glow_board_screen_decal', backingMesh, matScreenDecal, [L.innerW * 0.94, L.innerH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const acrylicGeo = makeRoundedBox(L.innerW - 0.004 * S, L.innerH - 0.004 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const acrylicMesh = markNamedPart(makeMesh('glow_board_acrylic', acrylicGeo, matAcrylic, false));
  acrylicMesh.position.set(0, L.boardCenterY, L.boardZ + L.boardD * 0.5 - 0.008 * S);
  animGroup.add(acrylicMesh);
  acrylicGeo.dispose();

  // 4. Perimeter LED Edge-Light Strips & Corner Hardware Clamps
  const stripThick = 0.013 * S;
  const stripZ = L.boardZ + L.boardD * 0.5 + 0.004 * S;
  const hStripGeo = makeRoundedBox(L.innerW + 0.012 * S, stripThick, stripThick, 0.004 * S, 1, 2.2);
  const vStripGeo = makeRoundedBox(stripThick, L.innerH + 0.012 * S, stripThick, 0.004 * S, 1, 2.2);
  for (const sy of [-1, 1]) {
    const hStrip = makeMesh(`led_edge_bar_${sy > 0 ? 'top' : 'bot'}`, hStripGeo, matGlow, false);
    hStrip.position.set(0, L.boardCenterY + sy * (L.innerH * 0.5 + stripThick * 0.72), stripZ);
    animGroup.add(hStrip);
  }
  for (const sx of [-1, 1]) {
    const vStrip = makeMesh(`led_edge_bar_${sx > 0 ? 'l' : 'r'}`, vStripGeo, matGlow, false);
    vStrip.position.set(sx * (L.innerW * 0.5 + stripThick * 0.72), L.boardCenterY, stripZ);
    animGroup.add(vStrip);
  }
  hStripGeo.dispose();
  vStripGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.boardD + 0.018 * S, 0.012 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const clampMesh = makeMesh(`corner_clamp_${cTag}`, clampGeo, matMetal);
      clampMesh.position.set(sx * (L.boardW * 0.5 - 0.018 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.018 * S), L.boardZ);
      animGroup.add(clampMesh);

      const frontRivet = makeMesh(`corner_rivet_f_${cTag}`, rivetGeo, matTrim);
      frontRivet.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S), L.boardZ + L.boardD * 0.5 + 0.011 * S);
      animGroup.add(frontRivet);

      const rearRivet = makeMesh(`corner_rivet_b_${cTag}`, rivetGeo, matTrim);
      rearRivet.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S), L.boardZ - L.boardD * 0.5 - 0.011 * S);
      animGroup.add(rearRivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // 5. Lower-Right Tactile Control Console (Dimmer Dial, Mode Switch, Status LED)
  const consoleX = L.plinthW * 0.30;
  const consoleY = L.footH + L.plinthH * 0.56;
  const consoleZ = L.boardZ + L.plinthD * 0.5 + 0.006 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.058 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const consoleMesh = markNamedPart(makeMesh('control_console', consoleGeo, matTrim));
  consoleMesh.position.set(consoleX, consoleY, consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.018 * S],
    [0.016 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const dialMesh = markNamedPart(makeMesh('dimmer_dial', dialGeo, matMetal));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(consoleX - 0.042 * S, consoleY, consoleZ + 0.012 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const switchMesh = makeMesh('power_rocker_switch', switchGeo, matMarkerB);
  switchMesh.position.set(consoleX + 0.022 * S, consoleY, consoleZ + 0.018 * S);
  switchMesh.rotation.x = -0.18;
  animGroup.add(switchMesh);
  switchGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const statusLed = makeMesh('power_status_led', statusLedGeo, matGlowAlt, false);
  statusLed.position.set(consoleX + 0.064 * S, consoleY, consoleZ + 0.018 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // 6. Rear Power Controller Unit & Cooling Louvers (Back-3/4 Polish)
  const rearPackW = L.boardW * 0.44;
  const rearPackH = L.boardH * 0.34;
  const rearPackD = 0.056 * S;
  const rearPackZ = L.boardZ - L.boardD * 0.5 - rearPackD * 0.42;
  const rearPackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(rearPackW, rearPackH, rearPackD, 0.026 * S, rearPackD * 0.36, 0.010 * S, { face: '-z' }));
  const rearPack = markNamedPart(makeMesh('rear_power_module', rearPackGeo, matTrim));
  rearPack.position.set(0, L.boardCenterY + 0.04 * S, rearPackZ);
  animGroup.add(rearPack);
  rearPackGeo.dispose();

  const finGeo = makeRoundedBox(rearPackW * 0.72, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`rear_cooling_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(
      0,
      L.boardCenterY + 0.04 * S + (fi - 1.5) * (rearPackH * 0.16),
      rearPackZ - rearPackD * 0.44
    );
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 7. Optional Structure Knob A: Top Glowing Marquee Crown Bar
  if (hasTopCrown) {
    const crownW = L.boardW * 0.78;
    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, L.crownH, 0.052 * S, 0.014 * S, 2, L.smoothness));
    const crownMesh = markNamedPart(makeMesh('top_marquee_crown', crownGeo, matFrame));
    crownMesh.position.set(0, L.crownY, L.boardZ);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crownTubeGeo = makeRoundedBox(crownW * 0.86, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    const crownTubeF = makeMesh('crown_neon_bar_f', crownTubeGeo, matGlowAlt, false);
    crownTubeF.position.set(0, L.crownY, L.boardZ + 0.028 * S);
    animGroup.add(crownTubeF);

    const crownTubeB = makeMesh('crown_neon_bar_b', crownTubeGeo, matGlowAlt, false);
    crownTubeB.position.set(0, L.crownY, L.boardZ - 0.028 * S);
    animGroup.add(crownTubeB);
    crownTubeGeo.dispose();

    const beaconGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.022 * S, 0.028 * S],
      [0.012 * S, 0.042 * S],
      [0, 0.045 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `crown_mount_strut_${tag}`,
        [sx * (crownW * 0.36), L.boardTopY - 0.012 * S, L.boardZ],
        [sx * (crownW * 0.36), L.crownY - L.crownH * 0.38, L.boardZ],
        0.014 * S,
        matMetal,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      );

      const beacon = makeMesh(`crown_end_beacon_${tag}`, beaconGeo, matGlow, false);
      beacon.position.set(sx * (crownW * 0.44), L.crownY + L.crownH * 0.45, L.boardZ);
      animGroup.add(beacon);
    }
    beaconGeo.dispose();
  }

  // 8. Optional Structure Knob B: Magnetic Front Marker Tray, 3 Neon Markers & Felt Eraser
  if (hasMarkerTray) {
    const trayW = Math.min(L.boardW * 0.62, 0.56 * S);
    const trayH = 0.044 * S;
    const trayD = 0.088 * S;
    const trayY = L.boardBotY + 0.014 * S;
    const trayZ = L.boardZ + L.boardD * 0.5 + trayD * 0.44;
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(trayW, trayH, trayD, 0.012 * S, trayH * 0.58, 0.006 * S, { upAxis: '+y' }));
    const trayMesh = markNamedPart(makeMesh('magnetic_marker_tray', trayGeo, matMetal));
    trayMesh.position.set(-L.boardW * 0.08, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const markerLen = 0.135 * S;
    const rMarker = 0.011 * S;
    const markerBodyGeo = makeLatheProfile([
      [0, -markerLen * 0.5],
      [rMarker, -markerLen * 0.5],
      [rMarker, markerLen * 0.24],
      [rMarker * 1.15, markerLen * 0.24],
      [rMarker * 1.15, markerLen * 0.46],
      [rMarker * 0.72, markerLen * 0.5],
      [0, markerLen * 0.5]
    ], 10);
    const markerMats = [matMarkerA, matMarkerB, matMarkerC];
    const markerBaseY = trayY - trayH * 0.08 + rMarker;
    for (let mi = 0; mi < 3; mi++) {
      const m = makeMesh(`neon_marker_${mi + 1}`, markerBodyGeo, markerMats[mi]);
      m.rotation.z = Math.PI * 0.5;
      m.rotation.y = (mi - 1) * 0.06;
      m.position.set(
        -L.boardW * 0.08 - trayW * 0.16 + (mi - 1) * 0.025 * S,
        markerBaseY,
        trayZ + (mi - 1) * (rMarker * 2.15)
      );
      animGroup.add(m);
    }
    markerBodyGeo.dispose();

    const eraserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.4));
    const eraser = markNamedPart(makeMesh('board_felt_eraser', eraserGeo, matRubber));
    eraser.position.set(-L.boardW * 0.08 + trayW * 0.28, trayY + 0.012 * S, trayZ);
    eraser.rotation.y = -0.08;
    animGroup.add(eraser);
    eraserGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  const topSocketY = hasTopCrown ? (L.crownY + L.crownH * 0.5) : L.boardTopY;
  addSocket('top_stack', animGroup, [0, topSocketY, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.24, L.footH + L.plinthH + 0.018 * S, L.boardZ + L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_glow_board',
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