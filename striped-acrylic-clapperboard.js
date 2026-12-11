// Asset: striped_acrylic_clapperboard | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged Striped Acrylic Timecode Slate

export const meta = {
  id: 'striped_acrylic_clapperboard',
  name: 'Striped Acrylic Clapperboard',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'hinged_clapper', 'customizable_colorway'],
  sceneTags: ['film', 'cinema', 'studio', 'clapperboard', 'slate', 'acrylic', 'production', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged clapper stick for small studio tags or markers',
    slot_1: 'Front cradle tray slot for dry-erase markers, erasers, or small tools',
    interior_socket: 'Center of acrylic slate face for status overlays or production labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_classic',
      options: ['studio_classic', 'color_bars', 'noir_director']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasTimecodeModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMarkerTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clapOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Studio Timecode Slate',
      values: {
        colorway: 'studio_classic',
        accentColor: '',
        boardWidth: 0.46,
        hasTimecodeModule: true,
        hasMarkerTray: true,
        clapOpenAmount: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Classic Acrylic Slate',
      values: {
        colorway: 'studio_classic',
        accentColor: '',
        boardWidth: 0.36,
        hasTimecodeModule: false,
        hasMarkerTray: false,
        clapOpenAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Color-Bar Cinema Slate',
      values: {
        colorway: 'color_bars',
        accentColor: '',
        boardWidth: 0.56,
        hasTimecodeModule: true,
        hasMarkerTray: true,
        clapOpenAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Shoot LED Slate',
      values: {
        colorway: 'noir_director',
        accentColor: '#00E5FF',
        boardWidth: 0.48,
        hasTimecodeModule: true,
        hasMarkerTray: false,
        clapOpenAmount: 0.45,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Color-Bar Tabletop Slate',
      values: {
        colorway: 'color_bars',
        accentColor: '#FF9E2C',
        boardWidth: 0.44,
        hasTimecodeModule: false,
        hasMarkerTray: true,
        clapOpenAmount: 0.85,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'studio_cinema_camera',
    'director_folding_chair',
    'boom_microphone_stand',
    'vintage_film_reel_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_classic', 'color_bars', 'noir_director'], 'studio_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.36, 0.56, 0.46);
  const hasTimecodeModule = options.hasTimecodeModule !== undefined ? Boolean(options.hasTimecodeModule) : true;
  const hasMarkerTray = options.hasMarkerTray !== undefined ? Boolean(options.hasMarkerTray) : true;
  const clapOpenAmount = clamp(options.clapOpenAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTimecodeModule, hasMarkerTray, clapOpenAmount, nightMode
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
    studio_classic: {
      acrylic: '#F2F5F8',
      frame: '#2C323B',
      bolt: '#C4CDD6',
      rubber: '#23272E',
      stand: '#363D47',
      stripeA: '#1E2228',
      stripeB: '#F7F9FB',
      stripeC: '#1E2228',
      stripeD: '#F7F9FB',
      stripeE: '#1E2228',
      stripeF: '#F7F9FB',
      accent: '#E53935',
      led: '#FF3B30'
    },
    color_bars: {
      acrylic: '#F4F7FA',
      frame: '#3A434F',
      bolt: '#D0D8E0',
      rubber: '#252A32',
      stand: '#2F3845',
      stripeA: '#F5C438',
      stripeB: '#26C6DA',
      stripeC: '#43A047',
      stripeD: '#D81B60',
      stripeE: '#E53935',
      stripeF: '#2962FF',
      accent: '#2962FF',
      led: '#00E5FF'
    },
    noir_director: {
      acrylic: '#2B3038',
      frame: '#C79B46',
      bolt: '#E2C278',
      rubber: '#1A1D22',
      stand: '#20242B',
      stripeA: '#181B20',
      stripeB: '#EDE3CE',
      stripeC: '#181B20',
      stripeD: '#EDE3CE',
      stripeE: '#181B20',
      stripeF: '#EDE3CE',
      accent: '#FF9E2C',
      led: '#FF9E2C'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.studio_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = boardWidth / 0.46;
  const boardW = boardWidth;
  const boardH = 0.285 * S;
  const boardD = 0.016 * S;
  const stickH = 0.044 * S;
  const stickD = 0.024 * S;
  const standH = 0.036 * S;
  const standD = 0.135 * S;
  const bumperH = 0.018 * S;
  const boardBotY = hasMarkerTray ? standH * 0.52 : bumperH * 0.85;
  const boardCenterY = boardBotY + boardH * 0.5;
  const railCenterY = boardBotY + boardH + stickH * 0.5 - 0.004 * S;
  const hingeY = railCenterY + stickH * 0.5 + 0.003 * S;
  const hingeX = -boardW * 0.5 + 0.018 * S;
  const tcW = boardW * 0.84;
  const tcH = 0.068 * S;
  const tcD = 0.022 * S;
  const tcCenterY = boardBotY + boardH - tcH * 0.5 - 0.014 * S;
  const openAng = clapOpenAmount * (52 * Math.PI / 180);

  const L = strictLayout({
    S, boardW, boardH, boardD, stickH, stickD, standH, standD, bumperH,
    boardBotY, boardCenterY, railCenterY, hingeY, hingeX,
    tcW, tcH, tcD, tcCenterY, openAng,
    hasTimecodeModule, hasMarkerTray
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matAcrylic = makeMat('mat_slate_acrylic', 'primary_surface', {
    color: pal.acrylic,
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    surfaceFinish: 'glossy'
  });
  const matFrame = makeMat('mat_slate_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBolt = makeMat('mat_slate_bolt', 'metal_hardware', {
    color: pal.bolt,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_slate_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matStand = makeMat('mat_slate_stand', 'secondary_trim', {
    color: pal.stand,
    roughness: 0.52,
    metalness: 0.18,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matAccent = makeMat('mat_slate_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.36,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_slate_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLed = makeMat('mat_slate_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const stripeKeys = ['stripeA', 'stripeB', 'stripeC', 'stripeD', 'stripeE', 'stripeF'];
  const stripeMats = stripeKeys.map((k, idx) =>
    makeMat(`mat_clapper_stripe_${idx + 1}`, 'secondary_trim', {
      color: pal[k],
      roughness: idx % 2 === 0 ? 0.38 : 0.26,
      metalness: 0.04,
      clearcoat: 0.45,
      clearcoatRoughness: 0.16
    })
  );

  const isDarkSlate = colorway === 'noir_director';
  const matSlateFrontDecal = makeCanvasDecal('mat_slate_front_decal', (ctx2d, w, h) => {
    const bg = isDarkSlate ? '#262B33' : '#F6F8FA';
    const ink = isDarkSlate ? '#ECE7D8' : '#1E232A';
    const subInk = isDarkSlate ? '#9CA6B4' : '#586370';
    const markerInk = isDarkSlate ? '#6BE5FF' : '#1D4ED8';
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    const row1Y = 78;
    const row2Y = 178;
    const row3Y = 266;
    const row4Y = 356;

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(14, row1Y); ctx2d.lineTo(w - 14, row1Y);
    ctx2d.moveTo(14, row2Y); ctx2d.lineTo(w - 14, row2Y);
    ctx2d.moveTo(14, row3Y); ctx2d.lineTo(w - 14, row3Y);
    ctx2d.moveTo(14, row4Y); ctx2d.lineTo(w - 14, row4Y);
    ctx2d.moveTo(175, row1Y); ctx2d.lineTo(175, row2Y);
    ctx2d.moveTo(340, row1Y); ctx2d.lineTo(340, row2Y);
    ctx2d.moveTo(260, row3Y); ctx2d.lineTo(260, h - 14);
    ctx2d.stroke();

    ctx2d.fillStyle = subInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRODUCTION', 28, 40, 180);
    ctx2d.fillText('ROLL', 28, row1Y + 26, 120);
    ctx2d.fillText('SCENE', 190, row1Y + 26, 120);
    ctx2d.fillText('TAKE', 356, row1Y + 26, 120);
    ctx2d.fillText('DIRECTOR', 28, row2Y + 26, 180);
    ctx2d.fillText('CAMERA', 28, row3Y + 26, 180);
    ctx2d.fillText('DATE', 276, row3Y + 26, 180);
    ctx2d.fillText('INT / EXT   DAY / NIGHT', 28, row4Y + 34, 215);
    ctx2d.fillText('SYNC  ·  MOS  ·  24FPS', 276, row4Y + 34, 210);

    ctx2d.fillStyle = markerInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NEON HORIZON', 180, 62, 300);
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('A04', 44, row1Y + 82, 115);
    ctx2d.fillText('24B', 200, row1Y + 82, 125);
    ctx2d.fillText('03', 385, row1Y + 82, 100);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('M. CHEN', 148, row2Y + 62, 330);
    ctx2d.fillText('A-CAM 35MM', 32, row3Y + 66, 215);
    ctx2d.fillText('12 · 08 · 26', 280, row3Y + 66, 205);

    ctx2d.strokeStyle = '#E53935';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, row4Y + 52, 82, 34);
    ctx2d.fillStyle = '#E53935';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EXT · NITE', 30, row4Y + 76, 72);
  }, { width: 512, height: 420, roughness: 0.18, metalness: 0.04, transparent: false });

  const matSlateBackDecal = makeCanvasDecal('mat_slate_back_decal', (ctx2d, w, h) => {
    const bg = isDarkSlate ? '#22272F' : '#EAEFF4';
    const ink = isDarkSlate ? '#D8DEE9' : '#2E3440';
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    const patches = ['#D32F2F', '#F57C00', '#FBC02D', '#388E3C', '#0288D1', '#7B1FA2', '#FFFFFF', '#9E9E9E', '#212121'];
    const pw = (w - 96) / patches.length;
    patches.forEach((hex, idx) => {
      ctx2d.fillStyle = hex;
      ctx2d.fillRect(48 + idx * pw, 48, pw - 6, 62);
    });

    ctx2d.fillStyle = ink;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('STUDIO ACRYLIC SLATE · MODEL TS-46', 48, 160, w - 96);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('OPTICAL CALIBRATION & DRY-ERASE SURFACE', 48, 198, w - 96);
    ctx2d.fillText('FRAME RATE: 23.976 / 24 / 25 / 30 FPS', 48, 232, w - 96);
    ctx2d.fillText('SERIAL: OP3D-2026-0482', 48, 266, w - 96);
  }, { width: 512, height: 320, roughness: 0.24, metalness: 0.06, transparent: false });

  const matTimecodeDecal = makeCanvasDecal('mat_timecode_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1014';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252C36';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('01:24:18:09', 26, 84, w - 52);

    ctx2d.fillStyle = '#9BA6B5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('24.00 FPS  ·  INT SYNC  ·  BAT 94%', 28, 114, w - 56);
  }, {
    width: 512,
    height: 128,
    roughness: 0.16,
    metalness: 0.05,
    transparent: false,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_classic;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_slate_acrylic) matByName.mat_slate_acrylic.color.set(p.acrylic);
    if (matByName.mat_slate_frame) matByName.mat_slate_frame.color.set(p.frame);
    if (matByName.mat_slate_bolt) matByName.mat_slate_bolt.color.set(p.bolt);
    if (matByName.mat_slate_rubber) matByName.mat_slate_rubber.color.set(p.rubber);
    if (matByName.mat_slate_stand) matByName.mat_slate_stand.color.set(p.stand);
    if (matByName.mat_slate_accent) matByName.mat_slate_accent.color.set(aHex);
    stripeKeys.forEach((k, idx) => {
      const m = matByName[`mat_clapper_stripe_${idx + 1}`];
      if (m) m.color.set(p[k]);
    });
    if (matByName.mat_slate_led) {
      matByName.mat_slate_led.color.set(lHex);
      setDayEmissive(matByName.mat_slate_led, lHex, 0.35);
      setNightEmissive(matByName.mat_slate_led, lHex, 1.55);
    }
    if (matByName.mat_timecode_screen_decal) {
      setDayEmissive(matByName.mat_timecode_screen_decal, lHex, 0.42);
      setNightEmissive(matByName.mat_timecode_screen_decal, lHex, 1.15);
    }
  });

  // ---- Primary Massing: Main Frosted Acrylic Slate Board ----
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, { segments: 2, smoothness: smooth });
  const boardMesh = markNamedPart(makeMesh('slate_acrylic_board', boardGeo, matAcrylic));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Protective side aluminum edge trims + subtle night edge-light strip
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.boardH - 0.016 * S, L.boardD + 0.006 * S, 0.004 * S, { segments: 2, smoothness: 2.5 }));
  const edgeLedGeo = makeRoundedBox(0.005 * S, L.boardH * 0.46, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
  for (const [sIdx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx > 0 ? 'r' : 'l';
    const trim = makeMesh(`slate_side_trim_${tag}`, sideTrimGeo, matFrame);
    trim.position.set(sx * (L.boardW * 0.5 + 0.002 * S), L.boardCenterY, 0);
    animGroup.add(trim);

    const edgeLed = makeMesh(`slate_edge_led_${tag}`, edgeLedGeo, matLed, false);
    edgeLed.position.set(sx * (L.boardW * 0.5 + 0.0075 * S), L.boardCenterY, 0);
    animGroup.add(edgeLed);
  }
  sideTrimGeo.dispose();
  edgeLedGeo.dispose();

  // Corner bumper guards (bottom-left & bottom-right)
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, L.boardD + 0.010 * S, 0.006 * S, { segments: 2, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const corner = makeMesh(`slate_corner_${sx > 0 ? 'r' : 'l'}`, cornerGeo, matRubber);
    corner.position.set(sx * (L.boardW * 0.5 - 0.006 * S), L.boardBotY + 0.012 * S, 0);
    animGroup.add(corner);
  }
  cornerGeo.dispose();

  // Front & Back Slate Decals
  const frontDecalH = L.hasTimecodeModule ? L.boardH - L.tcH - 0.032 * S : L.boardH - 0.034 * S;
  const frontDecalOffsetY = L.hasTimecodeModule ? -(L.tcH * 0.5 + 0.006 * S) : 0;
  mountSurfaceDecal('slate_front_grid', boardMesh, matSlateFrontDecal, [L.boardW - 0.034 * S, frontDecalH], {
    face: '+z',
    offsetUV: [0, frontDecalOffsetY],
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  const backDecalH = L.hasTimecodeModule ? L.boardH * 0.44 : L.boardH * 0.68;
  const backDecalOffsetY = L.hasTimecodeModule ? -L.boardH * 0.22 : 0;
  mountSurfaceDecal('slate_back_chart', boardMesh, matSlateBackDecal, [L.boardW * 0.78, backDecalH], {
    face: '-z',
    offsetUV: [0, backDecalOffsetY],
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // ---- Lower Fixed Striped Clapper Rail ----
  const railSpineGeo = makeRoundedBox(L.boardW + 0.004 * S, L.stickH * 0.76, L.stickD * 0.62, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const railSpine = markNamedPart(makeMesh('clapper_lower_spine', railSpineGeo, matFrame));
  railSpine.position.set(0, L.railCenterY, 0);
  animGroup.add(railSpine);
  railSpineGeo.dispose();

  const stripeCount = 6;
  const segW = L.boardW / stripeCount;
  const slant = 0.015 * S;
  const gap = 0.0018 * S;
  const halfStickH = L.stickH * 0.5;

  for (let i = 0; i < stripeCount; i++) {
    const x0 = -L.boardW * 0.5 + i * segW;
    const x1 = x0 + segW;
    const bL = i === 0 ? x0 : x0 - slant + gap * 0.5;
    const tL = i === 0 ? x0 : x0 + slant + gap * 0.5;
    const bR = i === stripeCount - 1 ? x1 : x1 - slant - gap * 0.5;
    const tR = i === stripeCount - 1 ? x1 : x1 + slant - gap * 0.5;

    const lowerPts = [
      [bL, -halfStickH],
      [bR, -halfStickH],
      [tR, halfStickH],
      [tL, halfStickH]
    ];
    const stripeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, L.stickD, 0.0032 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const stripeMesh = makeMesh(`clapper_lower_stripe_${i + 1}`, stripeGeo, stripeMats[i]);
    stripeMesh.position.set(0, L.railCenterY, 0);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();
  }

  // Embedded neodymium magnet disc on top-right of fixed lower rail
  const rMagnet = 0.0085 * S;
  const magGeo = new THREE.CylinderGeometry(rMagnet, rMagnet, 0.006 * S, 12);
  const lowerMag = makeMesh('clapper_magnet_lower', magGeo, matBolt);
  lowerMag.position.set(L.boardW * 0.5 - 0.036 * S, L.railCenterY + halfStickH - 0.001 * S, 0);
  animGroup.add(lowerMag);

  // ---- Metal Hinge Gussets (Front & Back Straddle Brackets) ----
  const gussetPts = [
    [-0.022 * S, -0.056 * S],
    [0.054 * S, -0.056 * S],
    [0.032 * S, 0.030 * S],
    [-0.022 * S, 0.030 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.0055 * S, 0.0018 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sz of [-1, 1]) {
    const gusset = markNamedPart(makeMesh(`hinge_gusset_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matFrame));
    gusset.position.set(L.hingeX, L.hingeY, sz * (L.stickD * 0.5 + 0.0055 * S));
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Hinge pivot bolt & mounting rivets
  const rBolt = 0.0075 * S;
  const boltGeo = makeLatheProfile([
    [0, -0.022 * S], [rBolt * 1.15, -0.022 * S], [rBolt * 1.15, -0.017 * S],
    [rBolt * 0.72, -0.017 * S], [rBolt * 0.72, 0.017 * S],
    [rBolt * 1.15, 0.017 * S], [rBolt * 1.15, 0.022 * S], [0, 0.022 * S]
  ], 14);
  boltGeo.rotateX(Math.PI * 0.5);
  const hingeBolt = markNamedPart(makeMesh('hinge_pivot_bolt', boltGeo, matBolt));
  hingeBolt.position.set(L.hingeX, L.hingeY + halfStickH * 0.48, 0);
  animGroup.add(hingeBolt);
  boltGeo.dispose();

  const rRivet = 0.0042 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [rx, ry] of [[-0.008 * S, -0.038 * S], [0.028 * S, -0.038 * S], [0.010 * S, -0.016 * S]]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`hinge_rivet_${sz > 0 ? 'f' : 'b'}_${Math.round((rx + 1) * 100)}`, rivetGeo, matBolt);
      rv.position.set(L.hingeX + rx, L.hingeY + ry, sz * (L.stickD * 0.5 + 0.0085 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // ---- Articulated Upper Hinged Clapper Stick (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 55] },
    defaultOpenRatio: clapOpenAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, L.openAng] });

  const stickStartX = -0.014 * S;
  const upperStickW = L.boardW - 0.004 * S;
  const upperSpineGeo = makeRoundedBox(upperStickW, L.stickH * 0.74, L.stickD * 0.62, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const upperSpine = markNamedPart(makeMesh('clapper_upper_spine', upperSpineGeo, matFrame));
  upperSpine.position.set(stickStartX + upperStickW * 0.5, halfStickH + 0.002 * S, 0);
  lidOffset.add(upperSpine);
  upperSpineGeo.dispose();

  // Upper chevron stripes (mirrored slant to form iconic V-chevron against lower rail)
  const uSegW = upperStickW / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    const x0 = stickStartX + i * uSegW;
    const x1 = x0 + uSegW;
    const bL = i === 0 ? x0 : x0 + slant + gap * 0.5;
    const tL = i === 0 ? x0 : x0 - slant + gap * 0.5;
    const bR = i === stripeCount - 1 ? x1 : x1 + slant - gap * 0.5;
    const tR = i === stripeCount - 1 ? x1 : x1 - slant - gap * 0.5;

    const upperPts = [
      [bL, 0.002 * S],
      [bR, 0.002 * S],
      [tR, L.stickH + 0.002 * S],
      [tL, L.stickH + 0.002 * S]
    ];
    const uStripeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperPts, L.stickD, 0.0032 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const uStripeMesh = makeMesh(`clapper_upper_stripe_${i + 1}`, uStripeGeo, stripeMats[i]);
    lidOffset.add(uStripeMesh);
    uStripeGeo.dispose();
  }

  // Mating neodymium magnet disc on underside of upper clapper stick
  const upperMag = makeMesh('clapper_magnet_upper', magGeo, matBolt);
  upperMag.position.set(stickStartX + upperStickW - 0.034 * S, 0.003 * S, 0);
  lidOffset.add(upperMag);
  magGeo.dispose();

  // Rubber tip bumper on far-right end of upper clapper stick
  const tipCapGeo = makeRoundedBox(0.014 * S, L.stickH + 0.004 * S, L.stickD + 0.004 * S, 0.004 * S, { segments: 2, smoothness: 2.3 });
  const tipCap = makeMesh('clapper_tip_cap', tipCapGeo, matRubber);
  tipCap.position.set(stickStartX + upperStickW + 0.003 * S, halfStickH + 0.002 * S, 0);
  lidOffset.add(tipCap);
  tipCapGeo.dispose();

  // ---- Structure Knob 1: Digital LED Timecode Module (Front Display + Rear Battery Pack) ----
  if (L.hasTimecodeModule) {
    const tcBezelGeo = makeRecessedPanel(L.tcW, L.tcH, L.tcD, 0.010 * S, 0.009 * S, 0.004 * S, { face: '+z' });
    const tcBezel = markNamedPart(makeMesh('timecode_bezel', tcBezelGeo, matFrame));
    tcBezel.position.set(0, L.tcCenterY, L.boardD * 0.5 + L.tcD * 0.5 - 0.004 * S);
    animGroup.add(tcBezel);
    tcBezelGeo.dispose();

    mountSurfaceDecal('timecode_led_readout', tcBezel, matTimecodeDecal, [L.tcW - 0.024 * S, L.tcH - 0.022 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.007 * S,
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    const lensGeo = makeRoundedBox(L.tcW - 0.020 * S, L.tcH - 0.018 * S, 0.003 * S, 0.001 * S, { segments: 1, smoothness: 2.0 });
    const lensMesh = makeMesh('timecode_glass_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.tcCenterY, L.boardD * 0.5 + L.tcD - 0.0045 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const rLed = 0.0045 * S;
    const statusLedGeo = new THREE.SphereGeometry(rLed, 10, 8);
    const statusLed = makeMesh('timecode_status_led', statusLedGeo, matLed, false);
    statusLed.position.set(L.tcW * 0.5 - 0.012 * S, L.tcCenterY + L.tcH * 0.5 - 0.010 * S, L.boardD * 0.5 + L.tcD - 0.003 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();

    // Rear battery & sync pack for rich back-3/4 silhouette
    const packW = L.tcW * 0.62;
    const packH = L.tcH * 1.12;
    const packD = 0.028 * S;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.006 * S, { segments: 2, smoothness: 2.4 }));
    const packMesh = markNamedPart(makeMesh('timecode_battery_pack', packGeo, matStand));
    packMesh.position.set(-L.boardW * 0.08, L.tcCenterY, -(L.boardD * 0.5 + packD * 0.5 - 0.004 * S));
    animGroup.add(packMesh);
    packGeo.dispose();

    const rDial = 0.011 * S;
    const dialGeo = makeLatheProfile([
      [0, 0], [rDial, 0], [rDial, 0.010 * S], [rDial * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 14);
    dialGeo.rotateX(-Math.PI * 0.5);
    const dialMesh = makeMesh('timecode_brightness_dial', dialGeo, matBolt);
    dialMesh.position.set(-L.boardW * 0.08 + packW * 0.30, L.tcCenterY, -(L.boardD * 0.5 + packD - 0.004 * S));
    animGroup.add(dialMesh);
    dialGeo.dispose();

    const toggleGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.2 });
    const toggleMesh = makeMesh('timecode_power_switch', toggleGeo, matAccent);
    toggleMesh.position.set(-L.boardW * 0.08 - packW * 0.32, L.tcCenterY + packH * 0.14, -(L.boardD * 0.5 + packD - 0.002 * S));
    animGroup.add(toggleMesh);
    toggleGeo.dispose();

    const rPort = 0.0065 * S;
    const portGeo = new THREE.CylinderGeometry(rPort, rPort, 0.016 * S, 12);
    portGeo.rotateZ(Math.PI * 0.5);
    const syncPort = makeMesh('timecode_bnc_port', portGeo, matBolt);
    syncPort.position.set(-L.boardW * 0.08 + packW * 0.5 + 0.005 * S, L.tcCenterY - packH * 0.12, -(L.boardD * 0.5 + packD * 0.45));
    animGroup.add(syncPort);
    portGeo.dispose();

    const cablePts = [
      [-L.boardW * 0.08 + packW * 0.5 + 0.011 * S, L.tcCenterY - packH * 0.12, -(L.boardD * 0.5 + packD * 0.45)],
      [-L.boardW * 0.08 + packW * 0.5 + 0.042 * S, L.tcCenterY - packH * 0.18, -(L.boardD * 0.5 + packD * 0.38)],
      [-L.boardW * 0.08 + packW * 0.5 + 0.048 * S, L.tcCenterY + packH * 0.10, -(L.boardD * 0.5 + 0.008 * S)],
      [-L.boardW * 0.08 + packW * 0.5 + 0.026 * S, L.tcCenterY + packH * 0.24, -(L.boardD * 0.5 - 0.002 * S)]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0038 * S, 16, 8);
    const syncCable = makeMesh('timecode_sync_cable', cableGeo, matRubber);
    animGroup.add(syncCable);
    cableGeo.dispose();
  }

  // ---- Structure Knob 2: Studio Display Cradle Stand + Dry-Erase Marker & Eraser ----
  if (L.hasMarkerTray) {
    const standW = L.boardW * 0.90;
    const standGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, L.standH, L.standD, 0.008 * S, {
      segments: 2, smoothness: 2.4, taper: 0.94
    }));
    const standMesh = markNamedPart(makeMesh('studio_cradle_stand', standGeo, matStand));
    standMesh.position.set(0, L.standH * 0.5, 0.014 * S);
    animGroup.add(standMesh);
    standGeo.dispose();

    // Front & rear clamping cheeks gripping bottom of acrylic slate
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW * 0.84, 0.026 * S, 0.014 * S, 0.004 * S, { segments: 2, smoothness: 2.3 }));
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`stand_clamp_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matFrame);
      cheek.position.set(0, L.standH + 0.007 * S, sz * (L.boardD * 0.5 + 0.005 * S));
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Dry-erase marker resting in front tray groove (left side)
    const rMarker = 0.009 * S;
    const markerLen = 0.135 * S;
    const markerBodyGeo = makeLatheProfile([
      [0, -markerLen * 0.5],
      [rMarker * 0.85, -markerLen * 0.5],
      [rMarker, -markerLen * 0.42],
      [rMarker, markerLen * 0.22],
      [rMarker * 0.88, markerLen * 0.24],
      [0, markerLen * 0.24]
    ], 14);
    markerBodyGeo.rotateZ(-Math.PI * 0.5);
    const markerBody = markNamedPart(makeMesh('dry_erase_marker_body', markerBodyGeo, matAcrylic));
    markerBody.position.set(-L.boardW * 0.16, L.standH + rMarker * 0.82, L.standD * 0.34);
    animGroup.add(markerBody);
    markerBodyGeo.dispose();

    const markerCapGeo = makeLatheProfile([
      [0, markerLen * 0.18],
      [rMarker * 1.08, markerLen * 0.18],
      [rMarker * 1.08, markerLen * 0.48],
      [rMarker * 0.85, markerLen * 0.52],
      [0, markerLen * 0.52]
    ], 14);
    markerCapGeo.rotateZ(-Math.PI * 0.5);
    const markerCap = makeMesh('dry_erase_marker_cap', markerCapGeo, matAccent);
    markerCap.position.set(-L.boardW * 0.16, L.standH + rMarker * 0.82, L.standD * 0.34);
    animGroup.add(markerCap);
    markerCapGeo.dispose();

    const clipGeo = makeRoundedBox(0.036 * S, 0.004 * S, 0.005 * S, 0.001 * S, { segments: 1, smoothness: 2.0 });
    const markerClip = makeMesh('dry_erase_marker_clip', clipGeo, matBolt);
    markerClip.position.set(-L.boardW * 0.16 + markerLen * 0.30, L.standH + rMarker * 1.92, L.standD * 0.34);
    animGroup.add(markerClip);
    clipGeo.dispose();

    // Compact magnetic felt eraser block (right side of front tray)
    const eraserW = 0.078 * S;
    const eraserH = 0.022 * S;
    const eraserD = 0.034 * S;
    const eraserPadGeo = makeRoundedBox(eraserW, eraserH * 0.36, eraserD, 0.002 * S, { segments: 1, smoothness: 2.2 });
    const eraserPad = makeMesh('magnetic_eraser_pad', eraserPadGeo, matRubber);
    eraserPad.position.set(L.boardW * 0.22, L.standH + eraserH * 0.16, L.standD * 0.32);
    animGroup.add(eraserPad);
    eraserPadGeo.dispose();

    const eraserBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(eraserW * 0.96, eraserH * 0.72, eraserD * 0.94, 0.005 * S, { segments: 2, smoothness: 2.4 }));
    const eraserBody = markNamedPart(makeMesh('magnetic_eraser_body', eraserBodyGeo, matFrame));
    eraserBody.position.set(L.boardW * 0.22, L.standH + eraserH * 0.62, L.standD * 0.32);
    animGroup.add(eraserBody);
    eraserBodyGeo.dispose();
  } else {
    // Low-profile rubberized bottom rail + rear stabilizer feet for standalone tabletop placement
    const bumperGeo = makeRoundedBox(L.boardW + 0.008 * S, L.bumperH, L.boardD + 0.010 * S, 0.005 * S, { segments: 2, smoothness: 2.3 });
    const bumperMesh = markNamedPart(makeMesh('board_bottom_bumper', bumperGeo, matRubber));
    bumperMesh.position.set(0, L.bumperH * 0.5, 0);
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    const footGeo = makeRoundedBox(0.036 * S, L.bumperH * 0.92, 0.068 * S, 0.005 * S, { segments: 2, smoothness: 2.3 });
    for (const sx of [-1, 1]) {
      const foot = makeMesh(`standalone_foot_${sx > 0 ? 'r' : 'l'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boardW * 0.34), L.bumperH * 0.46, 0);
      animGroup.add(foot);
    }
    footGeo.dispose();
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('top_stack', lidOffset, [stickStartX + upperStickW * 0.5, L.stickH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hasMarkerTray ? L.standH + 0.008 * S : L.bumperH, L.hasMarkerTray ? L.standD * 0.34 : 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', animGroup, [0, L.boardCenterY, L.boardD * 0.5 + 0.006 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_clapperboard_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_clapper_stick',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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