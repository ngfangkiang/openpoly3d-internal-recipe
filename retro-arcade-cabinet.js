// Asset: retro_arcade_cabinet | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright 1980s CRT arcade cabinet with hinged coin service door, articulated joystick(s), backlit marquee & 4-view detail.
// Rig: hinge_mechanism (door_l_pivot + lever_pivot / lever_2_pivot) | Align: bottom-only | Forward: +Z

export const meta = {
  id: 'retro_arcade_cabinet',
  name: 'Retro Arcade Cabinet',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_controls',
    'openable_service_door',
    'emissive_screen',
    'customizable_colorway'
  ],
  sceneTags: ['arcade', 'cabinet', 'retro', 'gaming', 'crt', 'joystick', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top roof deck behind marquee for trophies, plushies, or desk lamps',
    slot_1: 'Control deck corner rest for drink cup or arcade token tray',
    interior_socket: 'Inside lower coin-service vault for coin bucket or diagnostic tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_vapor',
      options: ['neon_vapor', 'classic_woodgrain', 'cyber_cobalt']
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
      min: 0.62,
      max: 0.86,
      step: 0.04
    },
    playerCount: {
      type: 'select',
      group: 'structure',
      default: 'dual',
      options: ['single', 'dual']
    },
    hasTopper: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Vapor Dual Cabinet',
      values: {
        colorway: 'neon_vapor',
        accentColor: '',
        cabinetWidth: 0.72,
        playerCount: 'dual',
        hasTopper: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Classic 1P Woodgrain',
      values: {
        colorway: 'classic_woodgrain',
        accentColor: '',
        cabinetWidth: 0.62,
        playerCount: 'single',
        hasTopper: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Cyber Deluxe (Open Bay)',
      values: {
        colorway: 'cyber_cobalt',
        accentColor: '',
        cabinetWidth: 0.86,
        playerCount: 'dual',
        hasTopper: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Arcade Glow',
      values: {
        colorway: 'neon_vapor',
        accentColor: '#00E5FF',
        cabinetWidth: 0.76,
        playerCount: 'dual',
        hasTopper: true,
        openAmount: 0.0,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Vintage 1P Crowned Service',
      values: {
        colorway: 'classic_woodgrain',
        accentColor: '#FF9E2C',
        cabinetWidth: 0.68,
        playerCount: 'single',
        hasTopper: true,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arcade_bar_stool',
    'crt_retro_monitor',
    'coin_changer_machine',
    'neon_arcade_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_vapor', 'classic_woodgrain', 'cyber_cobalt'], 'neon_vapor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.62, 0.86, 0.72);
  const playerCount = pick(options.playerCount, ['single', 'dual'], 'dual');
  const hasTopper = options.hasTopper !== undefined ? Boolean(options.hasTopper) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, playerCount, hasTopper, openAmount, nightMode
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
    neon_vapor: {
      body: '#2A2344',
      trim: '#FF3B6B',
      deck: '#1D1830',
      steel: '#323846',
      btnA: '#FF3B6B',
      btnB: '#00E5FF',
      glow: '#FF3B6B',
      screenGlow: '#00E5FF'
    },
    classic_woodgrain: {
      body: '#7A4B28',
      trim: '#E8A838',
      deck: '#262328',
      steel: '#3A3E46',
      btnA: '#E03C31',
      btnB: '#F2C14E',
      glow: '#FF9E2C',
      screenGlow: '#66F0FF'
    },
    cyber_cobalt: {
      body: '#1F3A68',
      trim: '#00E5FF',
      deck: '#182438',
      steel: '#2E3644',
      btnA: '#00E5FF',
      btnB: '#FF9E2C',
      glow: '#00E5FF',
      screenGlow: '#3BF0A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_vapor;
  const glowHex = resolveHex(accentColor, pal.glow);
  const screenGlowHex = resolveHex(accentColor, pal.screenGlow);

  const isDual = playerCount === 'dual';
  const cabW = cabinetWidth;
  const sideThick = 0.036;
  const innerW = cabW - sideThick * 2;
  const footH = 0.036;
  const plinthH = 0.095;
  const yBot = footH;
  const zBack = -0.34;
  const zFrontBase = 0.24;
  const zDeckNose = 0.40;
  const zScreenBot = 0.20;
  const zScreenTop = 0.05;
  const zHoodTip = 0.34;
  const zRoofFront = 0.24;
  const yDeckBot = 0.79;
  const yDeckTop = 0.90;
  const yScreenBot = 0.92;
  const yScreenTop = 1.44;
  const yHoodBot = 1.47;
  const yHoodTop = 1.68;
  const yRoofBack = 1.62;
  const coinBayH = 0.50;
  const coinBayD = 0.16;
  const coinBayBorder = 0.052;
  const yCoinBayCenter = yBot + plinthH + coinBayH * 0.5;
  const screenTilt = Math.atan2(zScreenBot - zScreenTop, yScreenTop - yScreenBot);
  const marqueeTilt = Math.atan2(zHoodTip - zRoofFront, yHoodTop - yHoodBot);
  const deckTilt = 0.15;

  const L = strictLayout({
    cabW, sideThick, innerW, footH, plinthH, yBot,
    zBack, zFrontBase, zDeckNose, zScreenBot, zScreenTop, zHoodTip, zRoofFront,
    yDeckBot, yDeckTop, yScreenBot, yScreenTop, yHoodBot, yHoodTop, yRoofBack,
    coinBayH, coinBayD, coinBayBorder, yCoinBayCenter,
    screenTilt, marqueeTilt, deckTilt,
    isDual: isDual ? 1 : 0,
    hasTopper: hasTopper ? 1 : 0
  });

  const bodyMicro = colorway === 'classic_woodgrain' ? 'wood' : 'panel_lines';
  const matBody = makeMat('mat_arcade_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'classic_woodgrain' ? 0.68 : 0.48,
    metalness: 0.04,
    microTexture: true,
    microKind: bodyMicro,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_arcade_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.06
  });
  const matDeck = makeMat('mat_arcade_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.54,
    metalness: 0.05,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_arcade_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matChrome = makeMat('mat_arcade_chrome', 'metal_hardware', {
    color: '#C8D3DF',
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_arcade_rubber', 'stone_mineral', {
    color: '#252830',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_arcade_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBtnA = makeMat('mat_arcade_btn_a', 'cloth_accent', {
    color: pal.btnA,
    roughness: 0.16,
    metalness: 0.08
  });
  const matBtnB = makeMat('mat_arcade_btn_b', 'cloth_accent', {
    color: pal.btnB,
    roughness: 0.16,
    metalness: 0.08
  });
  const matBtnWhite = makeMat('mat_arcade_btn_white', 'cloth_accent', {
    color: '#F2F5FA',
    roughness: 0.18,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_arcade_crt_glass', 'glass_clear', {
    color: '#A9E6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const matLed = makeMat('mat_arcade_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrtScreen = makeCanvasDecal('mat_crt_screen', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#070A1A');
    grad.addColorStop(0.65, '#13163B');
    grad.addColorStop(1, '#261140');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFFFFF';
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 73 + 19) % (w - 24)) + 12;
      const sy = ((i * 41 + 29) % (h - 90)) + 48;
      ctx2d.fillRect(sx, sy, i % 3 === 0 ? 4 : 2, i % 3 === 0 ? 4 : 2);
    }

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.35)';
    ctx2d.lineWidth = 2;
    for (let y = Math.floor(h * 0.72); y < h; y += 16) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1UP 042800', 22, 38, 190);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('HI 099900', w - 22, 38, 190);

    const enemyCols = ['#FF3B6B', '#FF9E2C', '#00E5FF'];
    for (let row = 0; row < 3; row++) {
      ctx2d.fillStyle = enemyCols[row];
      for (let col = 0; col < 6; col++) {
        const ex = 76 + col * 68;
        const ey = 86 + row * 46;
        ctx2d.fillRect(ex - 16, ey - 10, 32, 18);
        ctx2d.fillRect(ex - 22, ey - 2, 44, 8);
        ctx2d.fillStyle = '#070A1A';
        ctx2d.fillRect(ex - 9, ey - 4, 5, 5);
        ctx2d.fillRect(ex + 4, ey - 4, 5, 5);
        ctx2d.fillStyle = enemyCols[row];
      }
    }

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.5 - 3, 210, 6, 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 272);
    ctx2d.lineTo(w * 0.5 + 26, 314);
    ctx2d.lineTo(w * 0.5 - 26, 314);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(w * 0.5 - 8, 294, 16, 14);

    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INSERT COIN', w * 0.5, h - 22, w - 48);

    ctx2d.fillStyle = 'rgba(0, 0, 0, 0.22)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }
  }, {
    width: 512,
    height: 384,
    transparent: false,
    roughness: 0.22,
    metalness: 0.04,
    emissive: screenGlowHex,
    emissiveIntensity: nightMode ? 1.05 : 0.26,
    dayEmissive: screenGlowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: screenGlowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matMarquee = makeCanvasDecal('mat_marquee_art', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B1040');
    grad.addColorStop(0.5, '#59165E');
    grad.addColorStop(1, '#122E5C');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 54, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(24, h * 0.62, w - 48, 10);

    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.lineWidth = 8;
    ctx2d.strokeStyle = '#120826';
    ctx2d.strokeText('POLY BLASTER', w * 0.5, h * 0.50, w - 64);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('POLY BLASTER', w * 0.5, h * 0.50, w - 64);
  }, {
    width: 512,
    height: 192,
    transparent: false,
    roughness: 0.20,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.10 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matSideArt = makeCanvasDecal('mat_side_art_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(20, h - 28);
    ctx2d.lineTo(w - 28, 36);
    ctx2d.lineTo(w - 16, 78);
    ctx2d.lineTo(48, h - 18);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(46, h - 18);
    ctx2d.lineTo(w - 14, 90);
    ctx2d.lineTo(w - 8, 122);
    ctx2d.lineTo(74, h - 12);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.34, 34, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.06, transparent: true });

  const matSpecPlate = makeCanvasDecal('mat_back_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY MODEL 84', w * 0.5, 42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('110-240V AC  50/60HZ', w * 0.5, 76, w - 32);
    ctx2d.fillText('SN: OP3D-1984-A01', w * 0.5, 102, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.38 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_vapor;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.screenGlow);
    if (matByName.mat_arcade_body) matByName.mat_arcade_body.color.set(p.body);
    if (matByName.mat_arcade_trim) matByName.mat_arcade_trim.color.set(p.trim);
    if (matByName.mat_arcade_deck) matByName.mat_arcade_deck.color.set(p.deck);
    if (matByName.mat_arcade_steel) matByName.mat_arcade_steel.color.set(p.steel);
    if (matByName.mat_arcade_btn_a) matByName.mat_arcade_btn_a.color.set(p.btnA);
    if (matByName.mat_arcade_btn_b) matByName.mat_arcade_btn_b.color.set(p.btnB);
    if (matByName.mat_arcade_led) {
      matByName.mat_arcade_led.color.set(gHex);
      setDayEmissive(matByName.mat_arcade_led, gHex, 0.22);
      setNightEmissive(matByName.mat_arcade_led, gHex, 1.35);
    }
    if (matByName.mat_crt_screen) {
      setDayEmissive(matByName.mat_crt_screen, sHex, 0.26);
      setNightEmissive(matByName.mat_crt_screen, sHex, 1.05);
    }
    if (matByName.mat_marquee_art) {
      setDayEmissive(matByName.mat_marquee_art, gHex, 0.24);
      setNightEmissive(matByName.mat_marquee_art, gHex, 1.10);
    }
  });

  // ---- 1. Leveling Feet & Lower Plinth ----
  const footGeo = makeLatheProfile(
    [[0, 0], [0.034, 0], [0.036, 0.016], [0.024, 0.026], [0.024, L.footH + 0.012], [0, L.footH + 0.012]],
    12
  );
  for (const sx of [-1, 1]) {
    for (const [fzTag, fz] of [['f', L.zFrontBase - 0.065], ['b', L.zBack + 0.075]]) {
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${fzTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.075), 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthD = (L.zFrontBase - L.zBack) - 0.02;
  const plinthGeo = makeRoundedBox(L.innerW + 0.008, L.plinthH + 0.01, plinthD, 0.010, 2, 2.4);
  const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.yBot + L.plinthH * 0.5, (L.zFrontBase + L.zBack) * 0.5);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // ---- 2. Iconic Sculpted Side Cheeks & T-Molding Edge Trim ----
  const cheekPts = [
    [L.zBack, L.yBot],
    [L.zFrontBase, L.yBot],
    [L.zFrontBase, L.yDeckBot],
    [L.zDeckNose, L.yDeckBot + 0.025],
    [L.zDeckNose, L.yDeckTop],
    [L.zScreenBot, L.yScreenBot],
    [L.zScreenTop, L.yScreenTop],
    [L.zHoodTip, L.yHoodBot],
    [L.zRoofFront, L.yHoodTop],
    [L.zBack, L.yRoofBack]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.007, {
    axis: 'x',
    cornerRadius: 0.014,
    bevelSegments: 2
  }));

  const trimPts = [
    [0, L.yBot + 0.01, L.zFrontBase + 0.004],
    [0, L.yDeckBot - 0.004, L.zFrontBase + 0.004],
    [0, L.yDeckBot + 0.022, L.zDeckNose + 0.005],
    [0, L.yDeckTop + 0.002, L.zDeckNose + 0.005],
    [0, L.yScreenBot, L.zScreenBot + 0.006],
    [0, L.yScreenTop, L.zScreenTop + 0.006],
    [0, L.yHoodBot, L.zHoodTip + 0.005],
    [0, L.yHoodTop + 0.003, L.zRoofFront + 0.003],
    [0, L.yRoofBack + 0.003, L.zBack + 0.012]
  ];
  const trimGeo = makeTaperedTube(trimPts, 0.011, 36, 8, {
    profile: 'd_trim',
    aspect: 1.55,
    normalHint: [0, 0, 1]
  });

  const cheekMeshes = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cabinet_side_${tag}`, cheekGeo, matBody));
    cheek.position.set(sx * (L.innerW * 0.5 + L.sideThick * 0.5), 0, 0);
    animGroup.add(cheek);
    cheekMeshes.push({ mesh: cheek, sx, tag });

    const molding = makeMesh(`cabinet_tmolding_${tag}`, trimGeo, matTrim);
    molding.position.set(sx * (L.innerW * 0.5 + L.sideThick * 0.5), 0, 0);
    animGroup.add(molding);
  }
  cheekGeo.dispose();
  trimGeo.dispose();

  for (const { mesh, sx, tag } of cheekMeshes) {
    mountSurfaceDecal(`cabinet_side_art_${tag}`, mesh, matSideArt, [0.34, 0.42], {
      face: sx > 0 ? '+x' : '-x',
      offsetUV: [sx > 0 ? 0.02 : -0.02, -0.34],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // ---- 3. Main Core Spine, Roof & Recessed Coin Service Vault ----
  const rearSpineD = (L.zFrontBase - L.coinBayD) - L.zBack;
  const rearSpineH = L.yRoofBack - L.yBot - 0.016;
  const rearSpineGeo = makeRoundedBox(L.innerW + 0.014, rearSpineH, rearSpineD + 0.012, 0.012, 2, 2.3);
  const rearSpineMesh = markNamedPart(makeMesh('cabinet_rear_core', rearSpineGeo, matBody));
  rearSpineMesh.position.set(0, L.yBot + rearSpineH * 0.5 + 0.008, L.zBack + rearSpineD * 0.5);
  animGroup.add(rearSpineMesh);
  rearSpineGeo.dispose();

  const upperApronH = (L.yDeckBot + 0.02) - (L.yBot + L.plinthH + L.coinBayH);
  const upperApronGeo = makeRoundedBox(L.innerW + 0.010, upperApronH + 0.016, L.coinBayD + 0.014, 0.010, 1, 2.4);
  const upperApron = makeMesh('cabinet_front_apron', upperApronGeo, matBody);
  upperApron.position.set(0, L.yBot + L.plinthH + L.coinBayH + upperApronH * 0.5, L.zFrontBase - L.coinBayD * 0.5);
  animGroup.add(upperApron);
  upperApronGeo.dispose();

  const coinBayGeo = makeRecessedPanel(
    L.innerW + 0.010,
    L.coinBayH,
    L.coinBayD,
    L.coinBayBorder,
    L.coinBayD - 0.028,
    0.009,
    { upAxis: '+z' }
  );
  const coinBayMesh = markNamedPart(makeMesh('cabinet_coin_bay', coinBayGeo, matSteel));
  coinBayMesh.position.set(0, L.yCoinBayCenter, L.zFrontBase - L.coinBayD * 0.5);
  animGroup.add(coinBayMesh);
  coinBayGeo.dispose();

  // Interior coin bucket inside hollow service vault (visible when coin door opens)
  const bucketW = Math.min(0.24, L.innerW - L.coinBayBorder * 2 - 0.08);
  const bucketGeo = makeRecessedPanel(bucketW, 0.14, 0.095, 0.014, 0.115, 0.005, { upAxis: '+y' });
  const bucketMesh = makeMesh('coin_vault_bucket', bucketGeo, matChrome);
  bucketMesh.position.set(0, L.yCoinBayCenter - L.coinBayH * 0.5 + L.coinBayBorder + 0.072, L.zFrontBase - L.coinBayD * 0.52);
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  const tokenStackGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.036, 10);
  for (const [ti, tx] of [[1, -0.045], [2, 0.0], [3, 0.045]]) {
    const stack = makeMesh(`coin_token_stack_${ti}`, tokenStackGeo, matBrass);
    stack.position.set(tx, L.yCoinBayCenter - L.coinBayH * 0.5 + L.coinBayBorder + 0.048, L.zFrontBase - L.coinBayD * 0.52);
    animGroup.add(stack);
  }
  tokenStackGeo.dispose();

  // ---- 4. Hinged Lower Coin Service Door (door_l_pivot) ----
  const doorW = L.innerW - L.coinBayBorder * 2 - 0.008;
  const doorH = L.coinBayH - L.coinBayBorder * 2 - 0.008;
  const doorThick = 0.022;
  const doorLPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [-doorW * 0.5, L.yCoinBayCenter, L.zFrontBase + 0.004],
    {
      role: 'service_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008, 2, 2.5));
  const doorMesh = markNamedPart(makeMesh('coin_service_door', doorGeo, matSteel));
  doorMesh.position.set(doorW * 0.5, 0, doorThick * 0.5);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  const doorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(doorW - 0.036, doorH - 0.036, 0.012, 0.018, 0.008, 0.004, { upAxis: '+z' }));
  const doorFrame = makeMesh('coin_door_bezel', doorFrameGeo, matRubber);
  doorFrame.position.set(doorW * 0.5, 0, doorThick + 0.004);
  doorLOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const slotXs = isDual ? [doorW * 0.34, doorW * 0.66] : [doorW * 0.50];
  const rejectGeo = makeRoundedBox(0.052, 0.064, 0.018, 0.007, 1, 2.4);
  const chuteGeo = makeRoundedBox(0.060, 0.052, 0.016, 0.006, 1, 2.4);
  for (const [si, sxLocal] of slotXs.entries()) {
    const rejectBtn = makeMesh(`coin_reject_led_${si + 1}`, rejectGeo, matLed, false);
    rejectBtn.position.set(sxLocal, 0.065, doorThick + 0.010);
    doorLOffset.add(rejectBtn);

    const chute = makeMesh(`coin_return_chute_${si + 1}`, chuteGeo, matChrome);
    chute.position.set(sxLocal, -0.072, doorThick + 0.009);
    doorLOffset.add(chute);
  }
  rejectGeo.dispose();
  chuteGeo.dispose();

  const rLock = 0.015;
  const lockCyl = makeMesh('coin_door_keylock', new THREE.CylinderGeometry(rLock, rLock, 0.018, 10), matChrome);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(doorW - 0.048, 0.0, doorThick + 0.010);
  doorLOffset.add(lockCyl);

  // ---- 5. Cantilevered Control Deck, Articulated Joysticks & Pushbuttons ----
  const deckD = (L.zDeckNose - L.zScreenBot) + 0.055;
  const deckH = 0.092;
  const deckCenterZ = (L.zDeckNose + L.zScreenBot) * 0.5 - 0.012;
  const deckCenterY = L.yDeckTop - deckH * 0.44;

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012, deckH, deckD, 0.014, 2, 2.35));
  const deckMesh = markNamedPart(makeMesh('control_deck_housing', deckGeo, matDeck));
  deckMesh.position.set(0, deckCenterY, deckCenterZ);
  deckMesh.rotation.x = L.deckTilt;
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.innerW + 0.016, 0.036, 0.036, 0.014, 2, 2.2);
  const bolster = makeMesh('control_wrist_bolster', bolsterGeo, matRubber);
  bolster.position.set(0, L.yDeckTop - 0.044, L.zDeckNose + 0.002);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const deckSurfaceYAtZ = (zPos) => deckCenterY + (deckH * 0.5) * Math.cos(L.deckTilt) - (zPos - deckCenterZ) * Math.sin(L.deckTilt);

  const stickShaftGeo = makeLatheProfile(
    [[0, -0.012], [0.007, -0.012], [0.007, 0.058], [0, 0.058]],
    10
  );
  const rBall = 0.022;
  const stickBallGeo = new THREE.SphereGeometry(rBall, 14, 12);
  const washerGeo = new THREE.CylinderGeometry(0.028, 0.030, 0.008, 12);
  const rBtn = 0.015;
  const btnBezelGeo = new THREE.CylinderGeometry(rBtn + 0.004, rBtn + 0.005, 0.012, 10);
  const btnCapGeo = makeLatheProfile(
    [[0, 0], [rBtn, 0], [rBtn, 0.011], [rBtn * 0.72, 0.016], [0, 0.014]],
    10
  );

  const playerOffsets = isDual ? [-L.innerW * 0.24, L.innerW * 0.24] : [0.0];
  for (const [pi, px] of playerOffsets.entries()) {
    const pTag = pi === 0 ? '1' : '2';
    const joyX = px - (isDual ? 0.068 : 0.095);
    const joyZ = deckCenterZ + 0.022;
    const joyY = deckSurfaceYAtZ(joyZ) - 0.004;

    const washer = makeMesh(`joystick_washer_p${pTag}`, washerGeo, matRubber);
    washer.position.set(joyX, joyY + 0.002, joyZ);
    washer.rotation.x = L.deckTilt;
    animGroup.add(washer);

    const pivotName = pi === 0 ? 'lever_pivot' : 'lever_2_pivot';
    const stickPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [joyX, joyY, joyZ], {
      role: 'joystick_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-28, 28], z: [-28, 28] }
    }));
    const stickTilt = makeOffsetGroup(stickPivot, `lever_tilt_p${pTag}`, { rot: [L.deckTilt, 0, 0] });

    const shaft = makeMesh(`joystick_shaft_p${pTag}`, stickShaftGeo, matChrome);
    stickTilt.add(shaft);

    const ball = makeMesh(`joystick_ball_p${pTag}`, stickBallGeo, pi === 0 ? matBtnA : matBtnB);
    ball.position.set(0, 0.062, 0);
    stickTilt.add(ball);

    const btnBaseX = px + (isDual ? 0.022 : 0.028);
    const btnCoords = [
      [0.00, 0.036, matBtnA],
      [0.038, 0.024, matBtnB],
      [0.076, 0.032, matBtnA],
      [0.004, 0.074, matBtnB],
      [0.042, 0.062, matBtnA],
      [0.080, 0.070, matBtnB]
    ];
    for (const [bi, [bxOff, bzOff, bMat]] of btnCoords.entries()) {
      const bx = btnBaseX + bxOff;
      const bz = deckCenterZ - 0.022 + bzOff;
      const by = deckSurfaceYAtZ(bz) - 0.003;

      const bezel = makeMesh(`btn_bezel_p${pTag}_${bi + 1}`, btnBezelGeo, matRubber);
      bezel.position.set(bx, by, bz);
      bezel.rotation.x = L.deckTilt;
      animGroup.add(bezel);

      const cap = makeMesh(`btn_cap_p${pTag}_${bi + 1}`, btnCapGeo, bMat);
      cap.position.set(bx, by + 0.004, bz);
      cap.rotation.x = L.deckTilt;
      animGroup.add(cap);
    }

    const startX = px - (isDual ? 0.025 : 0.035);
    const startZ = deckCenterZ - 0.062;
    const startY = deckSurfaceYAtZ(startZ) - 0.003;
    const startCap = makeMesh(`btn_start_p${pTag}`, btnCapGeo, matBtnWhite);
    startCap.position.set(startX, startY + 0.003, startZ);
    startCap.rotation.x = L.deckTilt;
    animGroup.add(startCap);
  }
  stickShaftGeo.dispose();
  stickBallGeo.dispose();
  washerGeo.dispose();
  btnBezelGeo.dispose();
  btnCapGeo.dispose();

  // ---- 6. Recessed Angled CRT Monitor Bay & Glass ----
  const bayH = Math.hypot(L.yScreenTop - L.yScreenBot, L.zScreenBot - L.zScreenTop) + 0.02;
  const bayCenterY = (L.yScreenBot + L.yScreenTop) * 0.5;
  const bayCenterZ = (L.zScreenBot + L.zScreenTop) * 0.5 - 0.045;

  const crtBezelGeo = makeRecessedPanel(L.innerW + 0.010, bayH, 0.11, 0.056, 0.072, 0.012, { upAxis: '+z' });
  const crtBezel = markNamedPart(makeMesh('crt_monitor_bezel', crtBezelGeo, matRubber));
  crtBezel.position.set(0, bayCenterY, bayCenterZ);
  crtBezel.rotation.x = -L.screenTilt;
  animGroup.add(crtBezel);
  crtBezelGeo.dispose();

  const screenW = L.innerW - 0.125;
  const screenH = bayH - 0.135;
  const crtBackingGeo = makeRoundedBox(screenW, screenH, 0.026, 0.010, 2, 2.2);
  const crtBacking = markNamedPart(makeMesh('crt_screen_housing', crtBackingGeo, matSteel));
  crtBacking.position.set(
    0,
    bayCenterY - Math.sin(L.screenTilt) * 0.016,
    bayCenterZ - Math.cos(L.screenTilt) * 0.016
  );
  crtBacking.rotation.x = -L.screenTilt;
  animGroup.add(crtBacking);
  crtBackingGeo.dispose();

  mountSurfaceDecal('crt_screen_display', crtBacking, matCrtScreen, [screenW - 0.018, screenH - 0.018], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const crtGlassGeo = makeRoundedBox(screenW + 0.016, screenH + 0.016, 0.008, 0.004, 1, 2.4);
  const crtGlass = markNamedPart(makeMesh('crt_protective_glass', crtGlassGeo, matGlass, false));
  crtGlass.position.set(
    0,
    bayCenterY + Math.sin(L.screenTilt) * 0.024,
    bayCenterZ + Math.cos(L.screenTilt) * 0.024
  );
  crtGlass.rotation.x = -L.screenTilt;
  animGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // ---- 7. Underside Speaker Grille & Backlit Marquee Hood ----
  const speakerPanelD = L.zHoodTip - L.zScreenTop;
  const speakerPanelGeo = makeRoundedBox(L.innerW + 0.010, 0.032, speakerPanelD, 0.008, 1, 2.4);
  const speakerPanel = makeMesh('marquee_speaker_deck', speakerPanelGeo, matDeck);
  speakerPanel.position.set(0, L.yHoodBot - 0.012, (L.zScreenTop + L.zHoodTip) * 0.5);
  animGroup.add(speakerPanel);
  speakerPanelGeo.dispose();

  const grilleGeo = makeRoundedBox(0.11, 0.010, 0.012, 0.003, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let gi = 0; gi < 4; gi++) {
      const slot = makeMesh(`speaker_slot_${sx > 0 ? 'l' : 'r'}_${gi + 1}`, grilleGeo, matRubber);
      slot.position.set(sx * (L.innerW * 0.28), L.yHoodBot - 0.029, L.zScreenTop + 0.075 + gi * 0.028);
      animGroup.add(slot);
    }
  }
  grilleGeo.dispose();

  const marqueeH = Math.hypot(L.yHoodTop - L.yHoodBot, L.zHoodTip - L.zRoofFront) - 0.016;
  const marqueeCenterY = (L.yHoodBot + L.yHoodTop) * 0.5;
  const marqueeCenterZ = (L.zHoodTip + L.zRoofFront) * 0.5 - 0.018;

  const marqueeBoxGeo = makeRoundedBox(L.innerW + 0.008, marqueeH, 0.044, 0.008, 1, 2.5);
  const marqueeBox = markNamedPart(makeMesh('marquee_lightbox', marqueeBoxGeo, matSteel));
  marqueeBox.position.set(0, marqueeCenterY, marqueeCenterZ);
  marqueeBox.rotation.x = -L.marqueeTilt;
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  mountSurfaceDecal('marquee_graphic_panel', marqueeBox, matMarquee, [L.innerW - 0.024, marqueeH - 0.028], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const retainerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016, 0.020, 0.026, 0.005, 1, 2.8));
  const rRivet = 0.0075;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [rTag, rSign] of [['top', 1], ['bot', -1]]) {
    const ry = marqueeCenterY + rSign * Math.cos(L.marqueeTilt) * (marqueeH * 0.5 - 0.004);
    const rz = marqueeCenterZ - rSign * Math.sin(L.marqueeTilt) * (marqueeH * 0.5 - 0.004) + 0.018;
    const bar = makeMesh(`marquee_retainer_${rTag}`, retainerGeo, matChrome);
    bar.position.set(0, ry, rz);
    bar.rotation.x = -L.marqueeTilt;
    animGroup.add(bar);

    for (const sx of [-1, 1]) {
      const rv = makeMesh(`marquee_rivet_${rTag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matChrome);
      rv.position.set(sx * (L.innerW * 0.44), ry, rz + 0.013);
      animGroup.add(rv);
    }
  }
  retainerGeo.dispose();
  rivetGeo.dispose();

  // ---- 8. Roof Panel & Optional Sculpted Arcade Crown Topper ----
  const roofD = (L.zRoofFront - L.zBack) - 0.015;
  const roofTilt = Math.atan2(L.yHoodTop - L.yRoofBack, L.zRoofFront - L.zBack);
  const roofGeo = makeRoundedBox(L.innerW + 0.010, 0.036, roofD, 0.009, 1, 2.4);
  const roofMesh = markNamedPart(makeMesh('cabinet_roof_panel', roofGeo, matBody));
  roofMesh.position.set(0, (L.yHoodTop + L.yRoofBack) * 0.5 - 0.018, (L.zRoofFront + L.zBack) * 0.5);
  roofMesh.rotation.x = -roofTilt;
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const roofVentGeo = makeRoundedBox(L.innerW * 0.52, 0.012, 0.022, 0.004, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const vz = -0.22 + vi * 0.048;
    const vy = L.yRoofBack + ((vz - L.zBack) / (L.zRoofFront - L.zBack)) * (L.yHoodTop - L.yRoofBack) - 0.002;
    const vent = makeMesh(`roof_cooling_vent_${vi + 1}`, roofVentGeo, matRubber);
    vent.position.set(0, vy, vz);
    vent.rotation.x = -roofTilt;
    animGroup.add(vent);
  }
  roofVentGeo.dispose();

  if (hasTopper) {
    const topperPts = [
      [-L.cabW * 0.36, 0],
      [L.cabW * 0.36, 0],
      [L.cabW * 0.29, 0.135],
      [L.cabW * 0.12, 0.165],
      [-L.cabW * 0.12, 0.165],
      [-L.cabW * 0.29, 0.135]
    ];
    const topperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topperPts, 0.038, 0.007, {
      axis: 'z',
      cornerRadius: 0.014,
      bevelSegments: 2
    }));
    const topperMesh = markNamedPart(makeMesh('arcade_crown_topper', topperGeo, matTrim));
    topperMesh.position.set(0, L.yHoodTop - 0.024, L.zRoofFront - 0.075);
    animGroup.add(topperMesh);
    topperGeo.dispose();

    const topperCoreGeo = makeRoundedBox(L.cabW * 0.42, 0.068, 0.046, 0.009, 1, 2.4);
    const topperCore = makeMesh('arcade_topper_emblem', topperCoreGeo, matLed, false);
    topperCore.position.set(0, L.yHoodTop + 0.062, L.zRoofFront - 0.075);
    animGroup.add(topperCore);
    topperCoreGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.095, 0.11, 0.008, 1, 2.4));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`arcade_topper_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matSteel);
      fin.position.set(sx * (L.cabW * 0.39), L.yHoodTop + 0.022, L.zRoofFront - 0.11);
      animGroup.add(fin);
    }
    finGeo.dispose();
  }

  // ---- 9. Back-3/4 Polish: Service Access Door, Cooling Louvers, Spec Plate, Handles, Casters & Power Cord ----
  const backDoorGeo = makeRecessedPanel(L.innerW * 0.78, 0.72, 0.028, 0.032, 0.014, 0.006, { upAxis: '-z' });
  const backDoor = markNamedPart(makeMesh('rear_service_panel', backDoorGeo, matSteel));
  backDoor.position.set(0, 0.62, L.zBack - 0.006);
  animGroup.add(backDoor);
  backDoorGeo.dispose();

  const louverGeo = makeRoundedBox(L.innerW * 0.62, 0.016, 0.018, 0.004, 1, 2.4);
  for (let li = 0; li < 6; li++) {
    const louver = makeMesh(`rear_crt_louver_${li + 1}`, louverGeo, matRubber);
    louver.position.set(0, 1.12 + li * 0.056, L.zBack - 0.009);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const plateBackGeo = makeRoundedBox(0.22, 0.11, 0.012, 0.004, 1, 2.4);
  const plateBack = makeMesh('rear_spec_plate_base', plateBackGeo, matSteel);
  plateBack.position.set(0, 0.84, L.zBack - 0.012);
  animGroup.add(plateBack);
  plateBackGeo.dispose();

  mountSurfaceDecal('rear_spec_plate_decal', plateBack, matSpecPlate, [0.20, 0.098], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Rear transport grab handles
  for (const sx of [-1, 1]) {
    const hx = sx * (L.innerW * 0.34);
    const bar = makeStrutBetween(
      `rear_grab_handle_${sx > 0 ? 'l' : 'r'}`,
      [hx, 1.28, L.zBack - 0.038],
      [hx, 1.48, L.zBack - 0.038],
      0.011,
      matChrome,
      { embed: 0.004, radialSeg: 8, parent: animGroup }
    );
    const topPost = makeStrutBetween(
      `rear_handle_post_t_${sx > 0 ? 'l' : 'r'}`,
      [hx, 1.48, L.zBack + 0.012],
      [hx, 1.48, L.zBack - 0.038],
      0.010,
      matChrome,
      { embed: 0.008, radialSeg: 8, parent: animGroup }
    );
    const botPost = makeStrutBetween(
      `rear_handle_post_b_${sx > 0 ? 'l' : 'r'}`,
      [hx, 1.28, L.zBack + 0.012],
      [hx, 1.28, L.zBack - 0.038],
      0.010,
      matChrome,
      { embed: 0.008, radialSeg: 8, parent: animGroup }
    );
    void bar; void topPost; void botPost;
  }

  // Rear bottom transport casters & coiled power cord
  const rCaster = 0.032;
  const casterGeo = new THREE.CylinderGeometry(rCaster, rCaster, 0.024, 12);
  const bracketGeo = makeRoundedBox(0.038, 0.056, 0.042, 0.006, 1, 2.4);
  for (const sx of [-1, 1]) {
    const cx = sx * (L.innerW * 0.36);
    const wheel = makeMesh(`rear_caster_wheel_${sx > 0 ? 'l' : 'r'}`, casterGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(cx, rCaster, L.zBack - 0.022);
    animGroup.add(wheel);

    const brk = makeMesh(`rear_caster_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matChrome);
    brk.position.set(cx, rCaster + 0.028, L.zBack - 0.010);
    animGroup.add(brk);
  }
  casterGeo.dispose();
  bracketGeo.dispose();

  const cordPts = [
    [L.innerW * 0.24, 0.22, L.zBack + 0.010],
    [L.innerW * 0.24, 0.20, L.zBack - 0.055],
    [L.innerW * 0.16, 0.12, L.zBack - 0.075],
    [L.innerW * 0.08, 0.04, L.zBack - 0.062],
    [L.innerW * 0.02, 0.018, L.zBack - 0.095]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.009, 18, 8);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // ---- 10. Sockets & Analytical Physics Collider ----
  addSocket('top_stack', animGroup, [0, L.yRoofBack + 0.03, L.zBack + 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.42, deckSurfaceYAtZ(deckCenterZ + 0.02), deckCenterZ + 0.02], [L.deckTilt, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.yCoinBayCenter, L.zFrontBase - L.coinBayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cabinet_body',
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