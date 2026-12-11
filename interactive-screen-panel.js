// Asset: interactive_screen_panel | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding interactive display screen panel with recessed telemetry display, slide-out console tray, and power override lever.

export const meta = {
  id: 'interactive_screen_panel',
  name: 'Interactive Screen Panel',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_display', 'slide_out_console', 'customizable_colorway'],
  sceneTags: ['screen', 'panel', 'display', 'kiosk', 'signage', 'terminal', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the screen hood for mounting a camera, beacon, or mini holo-projector',
    slot_1: 'Top of the slide-out console tray for placing a keycard, tablet, or diagnostic dongle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_silver',
      options: ['studio_silver', 'obsidian_pro', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasSidePods: {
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
      label: 'Studio Silver Terminal',
      values: { colorway: 'studio_silver', accentColor: '', panelWidth: 1.12, hasSidePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slim Kiosk',
      values: { colorway: 'obsidian_pro', accentColor: '', panelWidth: 0.85, hasSidePods: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hazard Command Wall',
      values: { colorway: 'hazard_amber', accentColor: '', panelWidth: 1.45, hasSidePods: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Telemetry Panel',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', panelWidth: 1.15, hasSidePods: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Billboard',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', panelWidth: 1.30, hasSidePods: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wall_mounted_status_board',
    'modular_server_rack',
    'standing_wayfinding_sign',
    'industrial_control_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_silver', 'obsidian_pro', 'hazard_amber'], 'studio_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.85, 1.45, 1.12);
  const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasSidePods, openAmount, nightMode, scale: scaleVal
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
    studio_silver: { body: '#C6CFD9', trim: '#383F49', steel: '#8B97A6', brass: '#D4A24C', accent: '#00E5FF', screenBg: '#0B1B2B', lever: '#E04848' },
    obsidian_pro:  { body: '#3B424D', trim: '#232830', steel: '#7A8594', brass: '#C79B4B', accent: '#3B82F6', screenBg: '#091322', lever: '#FF6B4A' },
    hazard_amber:  { body: '#D99B26', trim: '#2D323A', steel: '#6D7682', brass: '#E2B44B', accent: '#FF9E2C', screenBg: '#1C160C', lever: '#D93838' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_silver;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smoothness = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.38);
  const panelW = panelWidth * S;
  const panelH = 0.76 * S;
  const panelD = 0.16 * S;
  const bezelBorder = 0.058 * S;
  const recessD = 0.046 * S;
  const screenW = panelW - bezelBorder * 2.15;
  const screenH = panelH - bezelBorder * 2.15;
  const plinthH = 0.095 * S;
  const plinthW = Math.max(0.76 * S, panelW * 0.78);
  const plinthD = 0.56 * S;
  const footH = 0.024 * S;
  const standH = 0.78 * S;
  const chinH = 0.135 * S;
  const chinW = Math.min(panelW * 0.68, 0.78 * S);
  const chinD = 0.24 * S;
  const chinY = footH + plinthH + standH - chinH * 0.45;
  const panelBotY = chinY + chinH * 0.44;
  const panelCenterY = panelBotY + panelH * 0.5;
  const panelTopY = panelBotY + panelH;
  const hoodH = 0.052 * S;
  const colX = Math.min(panelW * 0.31, plinthW * 0.34);
  const trayW = chinW - 0.068 * S;
  const trayH = chinH - 0.054 * S;
  const trayD = chinD - 0.024 * S;
  const slideMax = 0.22 * S;
  const leverX = -panelW * 0.5 - 0.036 * S;
  const leverY = panelBotY + panelH * 0.26;
  const podW = 0.115 * S;
  const podH = panelH * 0.56;
  const podD = panelD * 0.82;
  const L = strictLayout({
    S, smoothness, panelW, panelH, panelD, bezelBorder, recessD, screenW, screenH,
    plinthH, plinthW, plinthD, footH, standH, chinH, chinW, chinD, chinY,
    panelBotY, panelCenterY, panelTopY, hoodH, colX, trayW, trayH, trayD,
    slideMax, leverX, leverY, podW, podH, podD, hasSidePods
  });

  const matBody = makeMat('mat_panel_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.66,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_panel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_panel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_panel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLever = makeMat('mat_panel_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_panel_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_panel_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_panel_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(255,255,255,0.07)';
    ctx2d.fillRect(18, 16, w - 36, 44);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(18, 16, 10, 44);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillStyle = '#EAF6FF';
    ctx2d.fillText('SYS-PANEL // LIVE TELEMETRY', 40, 45, w - 160);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillText('ONLINE', w - 112, 45, 92);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    const pts = [0.72, 0.58, 0.62, 0.36, 0.44, 0.28, 0.40, 0.22];
    for (let i = 0; i < pts.length; i++) {
      const px = 34 + (i / (pts.length - 1)) * (w * 0.54);
      const py = 86 + pts[i] * 145;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    const barX = Math.floor(w * 0.65);
    const barW = w - barX - 28;
    const ratios = [0.84, 0.62, 0.91, 0.48];
    const labels = ['PWR', 'CPU', 'NET', 'TMP'];
    for (let i = 0; i < 4; i++) {
      const by = 90 + i * 44;
      ctx2d.fillStyle = '#9FB7CC';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText(labels[i], barX, by + 16, 42);
      ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
      ctx2d.fillRect(barX + 46, by + 2, barW - 46, 18);
      ctx2d.fillStyle = i === 2 ? '#3FB950' : accentHex;
      ctx2d.fillRect(barX + 46, by + 2, (barW - 46) * ratios[i], 18);
    }

    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    ctx2d.fillRect(18, h - 46, w - 36, 28);
    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('NODE: A-04   SYNC: 99.8%   MODE: INTERACTIVE', 30, h - 27, w - 60);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: accentHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRearBadge = makeCanvasDecal('mat_panel_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('OP-3D DISPLAY UNIT', 22, 48, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V AC // IP65 RATED', 22, 86, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_panel_body) matByName.mat_panel_body.color.set(p.body);
    if (matByName.mat_panel_trim) matByName.mat_panel_trim.color.set(p.trim);
    if (matByName.mat_panel_steel) matByName.mat_panel_steel.color.set(p.steel);
    if (matByName.mat_panel_brass) matByName.mat_panel_brass.color.set(p.brass);
    if (matByName.mat_panel_lever) matByName.mat_panel_lever.color.set(p.lever);
    if (matByName.mat_panel_emissive) {
      matByName.mat_panel_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_panel_emissive, aHex, 0.24);
      setNightEmissive(matByName.mat_panel_emissive, aHex, 1.45);
    }
    if (matByName.mat_panel_screen_decal) {
      setDayEmissive(matByName.mat_panel_screen_decal, aHex, 0.22);
      setNightEmissive(matByName.mat_panel_screen_decal, aHex, 0.85);
    }
  });

  // 1. Weighted floor plinth & leveling feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`panel_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.08 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothness, 0.92));
  const plinthMesh = markNamedPart(makeMesh('panel_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.82, 0.032 * S, L.plinthD * 0.66, 0.012 * S, 1, L.smoothness));
  const collarMesh = makeMesh('panel_plinth_collar', collarGeo, matBody);
  collarMesh.position.set(0, L.footH + L.plinthH + 0.008 * S, -0.015 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Twin support columns, rear diagonal struts & armored cable conduit
  const colH = L.panelBotY + 0.05 * S - (L.footH + L.plinthH - 0.015 * S);
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, colH, 0.088 * S, 0.014 * S, 2, L.smoothness));
  const colCenterY = L.footH + L.plinthH - 0.015 * S + colH * 0.5;
  for (const sx of [-1, 1]) {
    const col = markNamedPart(makeMesh(`panel_column_${sx > 0 ? 'l' : 'r'}`, colGeo, matSteel));
    col.position.set(sx * L.colX, colCenterY, -0.022 * S);
    animGroup.add(col);

    makeStrutBetween(
      `panel_rear_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.colX + 0.02 * S), L.footH + L.plinthH + 0.01 * S, -L.plinthD * 0.36],
      [sx * L.colX, L.panelBotY + 0.14 * S, -L.panelD * 0.42],
      [0.020 * S, 0.016 * S],
      matSteel,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
  }
  colGeo.dispose();

  const crossBarGeo = makeRoundedBox(L.colX * 2.04, 0.052 * S, 0.048 * S, 0.010 * S, 1, 2.6);
  const crossBar = makeMesh('panel_cross_brace', crossBarGeo, matTrim);
  crossBar.position.set(0, L.footH + L.plinthH + L.standH * 0.44, -0.022 * S);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, L.footH + L.plinthH, -0.08 * S],
    [0, L.footH + L.plinthH + L.standH * 0.35, -0.15 * S],
    [0, L.panelBotY + 0.06 * S, -0.13 * S],
    [0, L.panelCenterY - 0.06 * S, -L.panelD * 0.48]
  ], 0.022 * S, 16, 10);
  const conduitMesh = makeMesh('panel_cable_conduit', conduitGeo, matTrim);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 3. Main recessed screen panel chassis, display decal & front glass lens
  const bezelGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, L.bezelBorder, L.recessD, 0.018 * S, { upAxis: '+z' });
  const panelMesh = markNamedPart(makeMesh('screen_panel_frame', bezelGeo, matBody));
  panelMesh.position.set(0, L.panelCenterY, 0);
  animGroup.add(panelMesh);
  bezelGeo.dispose();

  const backPlaneZ = L.panelD * 0.5 - L.recessD + 0.007 * S;
  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.012 * S, 0.003 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('screen_display_backing', screenBackGeo, matTrim));
  screenBack.position.set(0, L.panelCenterY, backPlaneZ);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('screen_display_ui', screenBack, matScreenDecal, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.012 * S, L.screenH + 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('screen_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.panelCenterY, L.panelD * 0.5 - 0.010 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Chunky corner bumpers, rivets, top anti-glare hood & status light bar
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.panelD + 0.018 * S, 0.014 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`panel_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.panelW * 0.5 - 0.022 * S), L.panelCenterY + sy * (L.panelH * 0.5 - 0.022 * S), 0);
      animGroup.add(bumper);

      const rivet = makeMesh(`panel_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.panelW * 0.5 - 0.024 * S), L.panelCenterY + sy * (L.panelH * 0.5 - 0.024 * S), L.panelD * 0.5 + 0.012 * S);
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.90, L.hoodH, L.panelD + 0.095 * S, 0.012 * S, 2, L.smoothness));
  const hoodMesh = markNamedPart(makeMesh('panel_sun_hood', hoodGeo, matTrim));
  hoodMesh.position.set(0, L.panelTopY + L.hoodH * 0.36, 0.036 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const lightBarGeo = makeRoundedBox(L.panelW * 0.54, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const lightBar = markNamedPart(makeMesh('panel_status_bar', lightBarGeo, matEmissive, false));
  lightBar.position.set(0, L.panelTopY + L.hoodH * 0.36, L.panelD * 0.5 + 0.084 * S);
  animGroup.add(lightBar);
  lightBarGeo.dispose();

  // 5. Rear service bay, heatsink cooling fins, handles & spec plate (back_34 & top_down polish)
  const rearBayW = L.panelW * 0.72;
  const rearBayH = L.panelH * 0.76;
  const rearBayD = 0.072 * S;
  const rearBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearBayW, rearBayH, rearBayD, 0.016 * S, 2, L.smoothness));
  const rearBay = markNamedPart(makeMesh('panel_rear_service_bay', rearBayGeo, matSteel));
  rearBay.position.set(0, L.panelCenterY, -L.panelD * 0.5 - rearBayD * 0.40);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = makeRoundedBox(rearBayW * 0.76, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`panel_rear_fin_${fi + 1}`, finGeo, matTrim);
    fin.position.set(0, L.panelCenterY + 0.06 * S + fi * 0.036 * S, -L.panelD * 0.5 - rearBayD * 0.88);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('panel_rear_spec_badge', rearBay, matRearBadge, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    const handleGeo = makeTaperedTube([
      [sx * (rearBayW * 0.44), L.panelCenterY + 0.14 * S, -L.panelD * 0.5 - rearBayD * 0.65],
      [sx * (rearBayW * 0.44), L.panelCenterY + 0.14 * S, -L.panelD * 0.5 - rearBayD * 1.15],
      [sx * (rearBayW * 0.44), L.panelCenterY - 0.14 * S, -L.panelD * 0.5 - rearBayD * 1.15],
      [sx * (rearBayW * 0.44), L.panelCenterY - 0.14 * S, -L.panelD * 0.5 - rearBayD * 0.65]
    ], 0.013 * S, 12, 8);
    animGroup.add(makeMesh(`panel_rear_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matTrim));
    handleGeo.dispose();
  }

  // 6. Lower control chin & prismatic slide-out diagnostic console tray
  const chinGeo = makeRecessedPanel(L.chinW, L.chinH, L.chinD, 0.024 * S, L.chinD * 0.70, 0.012 * S, { upAxis: '+z' });
  const chinMesh = markNamedPart(makeMesh('panel_lower_chin', chinGeo, matBody));
  chinMesh.position.set(0, L.chinY, 0.018 * S);
  animGroup.add(chinMesh);
  chinGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_console_pivot', animGroup, [0, L.chinY, 0.018 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.slideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.slideMax]
  });

  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.010 * S, 1, 2.6));
  const trayMesh = markNamedPart(makeMesh('console_drawer_tray', trayGeo, matTrim));
  trayMesh.position.set(0, -0.004 * S, 0.016 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const keyPadGeo = makeRoundedBox(L.trayW * 0.56, 0.016 * S, L.trayD * 0.52, 0.004 * S, 1, 2.4);
  const keyPad = makeMesh('console_keypad_deck', keyPadGeo, matSteel);
  keyPad.position.set(-L.trayW * 0.14, L.trayH * 0.5 + 0.002 * S, 0.018 * S);
  drawerOffset.add(keyPad);
  keyPadGeo.dispose();

  const keyGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  for (let ki = 0; ki < 3; ki++) {
    const key = makeMesh(`console_fn_key_${ki + 1}`, keyGeo, ki === 2 ? matEmissive : matBrass, ki !== 2);
    key.position.set(-L.trayW * 0.28 + ki * 0.068 * S, L.trayH * 0.5 + 0.013 * S, 0.020 * S);
    drawerOffset.add(key);
  }
  keyGeo.dispose();

  const rBall = 0.024 * S;
  const trackBall = makeMesh('console_trackball', new THREE.SphereGeometry(rBall, 12, 10), matLever);
  trackBall.position.set(L.trayW * 0.28, L.trayH * 0.5 + 0.008 * S, 0.020 * S);
  drawerOffset.add(trackBall);

  const pullGeo = makeTaperedTube([
    [-0.10 * S, 0, L.trayD * 0.5 + 0.010 * S],
    [-0.10 * S, 0, L.trayD * 0.5 + 0.042 * S],
    [0.10 * S, 0, L.trayD * 0.5 + 0.042 * S],
    [0.10 * S, 0, L.trayD * 0.5 + 0.010 * S]
  ], 0.011 * S, 10, 8);
  drawerOffset.add(makeMesh('console_drawer_handle', pullGeo, matBrass));
  pullGeo.dispose();

  // 7. Right-side physical power override lever (hinge_mechanism focal affordance)
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.14 * S, 0.095 * S, 0.010 * S, 1, 2.6));
  const leverBox = markNamedPart(makeMesh('panel_lever_housing', leverBoxGeo, matTrim));
  leverBox.position.set(-L.panelW * 0.5 - 0.016 * S, L.leverY, 0.008 * S);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, 0.008 * S], {
    role: 'lever_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [-0.42 + openAmount * 0.84, 0, 0]
  });

  const leverArmGeo = makeRoundedBox(0.018 * S, 0.13 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const leverArm = makeMesh('power_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(-0.012 * S, 0.056 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const rGrip = 0.018 * S;
  const leverGripGeo = new THREE.CylinderGeometry(rGrip, rGrip, 0.072 * S, 10);
  leverGripGeo.rotateZ(Math.PI * 0.5);
  const leverGrip = markNamedPart(makeMesh('power_lever_grip', leverGripGeo, matLever));
  leverGrip.position.set(-0.022 * S, 0.122 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Optional side sensor/speaker wing pods & asymmetric telemetry mast
  if (L.hasSidePods) {
    const podBridgeGeo = makeRoundedBox(0.048 * S, 0.075 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    const podLedGeo = makeRoundedBox(0.024 * S, 0.055 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const podFace = sx > 0 ? '+x' : '-x';
      const podGeo = makeRecessedPanel(L.podW, L.podH, L.podD, 0.022 * S, 0.024 * S, 0.012 * S, { upAxis: podFace });
      const podMesh = markNamedPart(makeMesh(`panel_side_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matBody));
      const podX = sx * (L.panelW * 0.5 + L.podW * 0.5 + 0.024 * S);
      podMesh.position.set(podX, L.panelCenterY + 0.06 * S, -0.006 * S);
      animGroup.add(podMesh);
      podGeo.dispose();

      const bridge = makeMesh(`panel_pod_bridge_${sx > 0 ? 'l' : 'r'}`, podBridgeGeo, matSteel);
      bridge.position.set(sx * (L.panelW * 0.5 + 0.012 * S), L.panelCenterY + 0.06 * S, -0.006 * S);
      animGroup.add(bridge);

      const podLed = makeMesh(`panel_pod_led_${sx > 0 ? 'l' : 'r'}`, podLedGeo, matEmissive, false);
      podLed.position.set(podX, L.panelCenterY + 0.06 * S + L.podH * 0.30, L.podD * 0.5 + 0.002 * S);
      animGroup.add(podLed);
    }
    podBridgeGeo.dispose();
    podLedGeo.dispose();

    const mastBaseX = L.panelW * 0.5 + L.podW * 0.5 + 0.024 * S;
    const mastBaseY = L.panelCenterY + 0.06 * S + L.podH * 0.5;
    const rMast = 0.010 * S;
    const mastGeo = new THREE.CylinderGeometry(rMast * 0.6, rMast, 0.28 * S, 8);
    const mastMesh = markNamedPart(makeMesh('panel_telemetry_antenna', mastGeo, matSteel));
    mastMesh.position.set(mastBaseX, mastBaseY + 0.125 * S, -0.006 * S);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const mastTip = makeMesh('panel_antenna_beacon', new THREE.SphereGeometry(0.018 * S, 10, 8), matEmissive, false);
    mastTip.position.set(mastBaseX, mastBaseY + 0.270 * S, -0.006 * S);
    animGroup.add(mastTip);
  }

  // 9. Sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.panelTopY + L.hoodH * 0.86, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOffset, [0, L.trayH * 0.5 + 0.01 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_screen_panel_body',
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