// Asset: upright_arcade_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright retro arcade cabinet with recessed angled CRT, glowing marquee, articulated joysticks & hinged coin door.

export const meta = {
  id: 'upright_arcade_machine',
  name: 'Upright Arcade Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_console', 'customizable_colorway'],
  sceneTags: ['arcade', 'retro', 'gaming', 'cabinet', 'crt', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower coin-door maintenance bay for token box or collectible pickup',
    top_stack: 'Flat upper cabinet roof behind marquee for trophies, plushies, or small props',
    slot_1: 'Right edge of control deck for a soda cup, token stack, or handheld prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_galaga',
      options: ['cyber_galaga', 'crimson_fighter', 'sunburst_classic']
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
      step: 0.04
    },
    playerLayout: {
      type: 'select',
      group: 'structure',
      default: 'two_player',
      options: ['one_player', 'two_player']
    },
    hasTopperFin: {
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
      label: 'Cyber Galaga 2P Cabinet',
      values: { colorway: 'cyber_galaga', accentColor: '', cabinetWidth: 0.72, playerLayout: 'two_player', hasTopperFin: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Sunburst 1P',
      values: { colorway: 'sunburst_classic', accentColor: '', cabinetWidth: 0.58, playerLayout: 'one_player', hasTopperFin: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Deluxe Crimson Fighter 2P',
      values: { colorway: 'crimson_fighter', accentColor: '', cabinetWidth: 0.86, playerLayout: 'two_player', hasTopperFin: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Arcade Night Mode',
      values: { colorway: 'cyber_galaga', accentColor: '#00E5FF', cabinetWidth: 0.74, playerLayout: 'two_player', hasTopperFin: true, openAmount: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Classic 1P Crown Edition',
      values: { colorway: 'crimson_fighter', accentColor: '#FF9E2C', cabinetWidth: 0.66, playerLayout: 'one_player', hasTopperFin: true, openAmount: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'arcade_bar_stool',
    'token_change_machine',
    'retro_neon_arcade_sign',
    'claw_crane_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_galaga', 'crimson_fighter', 'sunburst_classic'], 'cyber_galaga');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.86, 0.72);
  const playerLayout = pick(options.playerLayout, ['one_player', 'two_player'], 'two_player');
  const hasTopperFin = options.hasTopperFin !== undefined ? Boolean(options.hasTopperFin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, playerLayout, hasTopperFin, openAmount, nightMode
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
    cyber_galaga: {
      body: '#263358',
      trim: '#00C8FF',
      deck: '#1D253C',
      bezel: '#252A34',
      metal: '#B8C4D0',
      iron: '#363D47',
      glow: '#00E5FF',
      coinGlow: '#FF9E2C',
      p1Ball: '#FF3B6B',
      p2Ball: '#00E5FF',
      title: 'STAR BLASTER'
    },
    crimson_fighter: {
      body: '#A92E3A',
      trim: '#F2C14E',
      deck: '#2A232B',
      bezel: '#22242B',
      metal: '#C2CCD6',
      iron: '#343A42',
      glow: '#FF9E2C',
      coinGlow: '#FF4B3E',
      p1Ball: '#FFD166',
      p2Ball: '#3FA7D6',
      title: 'HYPER BRAWL'
    },
    sunburst_classic: {
      body: '#E29E2B',
      trim: '#2F6FD6',
      deck: '#2B3548',
      bezel: '#262A32',
      metal: '#BFC9D4',
      iron: '#3A414A',
      glow: '#FF3B6B',
      coinGlow: '#FF9E2C',
      p1Ball: '#E63946',
      p2Ball: '#52B788',
      title: 'PIXEL QUEST'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_galaga;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const smooth = roleProfile.smoothness || 2.35;
  const cabW = cabinetWidth * S;
  const cabH = 1.72 * S;
  const halfD = 0.36 * S;
  const footH = 0.032 * S;
  const sideWallT = 0.036 * S;
  const innerW = cabW - sideWallT * 2 + 0.012 * S;
  const frontLowerZ = 0.24 * S;
  const deckUnderY = 0.80 * S;
  const deckTopY = 0.91 * S;
  const deckFrontZ = 0.38 * S;
  const screenBotZ = 0.20 * S;
  const screenBotY = 0.95 * S;
  const screenTopZ = 0.06 * S;
  const screenTopY = 1.45 * S;
  const marqueeFrontZ = 0.30 * S;
  const marqueeBotY = 1.50 * S;
  const lowerH = deckUnderY - footH;
  const lowerD = frontLowerZ + halfD;
  const lowerCenterZ = (-halfD + frontLowerZ) * 0.5;
  const bayBorder = Math.min(0.11 * S, innerW * 0.22);
  const bayW = innerW - bayBorder * 2;
  const bayH = lowerH - bayBorder * 2;
  const bayRecessD = 0.16 * S;
  const bayCenterY = footH + lowerH * 0.5;
  const doorW = bayW + 0.024 * S;
  const doorH = bayH + 0.024 * S;
  const doorThick = 0.022 * S;
  const crtH = Math.hypot(screenTopY - screenBotY, screenTopZ - screenBotZ);
  const crtTiltX = -Math.atan2(screenBotZ - screenTopZ, screenTopY - screenBotY);
  const crtCenterY = (screenBotY + screenTopY) * 0.5;
  const crtCenterZ = (screenBotZ + screenTopZ) * 0.5;
  const screenW = innerW - 0.116 * S;
  const screenH = crtH - 0.108 * S;
  const rCaster = 0.024 * S;
  const isTwoPlayer = playerLayout === 'two_player';

  const L = strictLayout({
    S, smooth, cabW, cabH, halfD, footH, sideWallT, innerW,
    frontLowerZ, deckUnderY, deckTopY, deckFrontZ,
    screenBotZ, screenBotY, screenTopZ, screenTopY,
    marqueeFrontZ, marqueeBotY, lowerH, lowerD, lowerCenterZ,
    bayBorder, bayW, bayH, bayRecessD, bayCenterY,
    doorW, doorH, doorThick, crtH, crtTiltX, crtCenterY, crtCenterZ,
    screenW, screenH, rCaster, isTwoPlayer, hasTopperFin
  });

  const matBody = makeMat('mat_arcade_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_arcade_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_arcade_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.52, metalness: 0.05
  });
  const matBezel = makeMat('mat_arcade_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.78, metalness: 0.04
  });
  const matMetal = makeMat('mat_arcade_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_arcade_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_arcade_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_arcade_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlowAccent = makeMat('mat_arcade_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matCoinGlow = makeMat('mat_coin_slot_glow', 'emissive_core', {
    color: pal.coinGlow, roughness: 0.18, metalness: 0.08,
    emissive: pal.coinGlow, emissiveIntensity: nightMode ? 1.4 : 0.28,
    dayEmissive: pal.coinGlow, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.coinGlow, nightEmissiveIntensity: 1.4
  });
  const matBallP1 = makeMat('mat_joy_ball_p1', 'cloth_accent', {
    color: pal.p1Ball, roughness: 0.18, metalness: 0.06
  });
  const matBallP2 = makeMat('mat_joy_ball_p2', 'cloth_accent', {
    color: pal.p2Ball, roughness: 0.18, metalness: 0.06
  });
  const matBtnGreen = makeMat('mat_btn_green', 'cloth_accent', {
    color: '#3FB950', roughness: 0.22, metalness: 0.05
  });
  const matBtnYellow = makeMat('mat_btn_yellow', 'cloth_accent', {
    color: '#F2C14E', roughness: 0.22, metalness: 0.05
  });
  const matBtnWhite = makeMat('mat_btn_white', 'cloth_accent', {
    color: '#F4F7FA', roughness: 0.24, metalness: 0.04
  });

  const matCrtScreen = makeCanvasDecal('mat_crt_screen', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#070B1E');
    bg.addColorStop(1, '#141B3E');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFFFFF';
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 73 + 19) % (w - 24)) + 12;
      const sy = ((i * 47 + 44) % (h - 90)) + 48;
      ctx2d.fillRect(sx, sy, (i % 3 === 0) ? 3 : 2, (i % 3 === 0) ? 3 : 2);
    }

    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#FF5964';
    ctx2d.fillText('1UP  042800', 22, 34, 175);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillText('HI-SCORE 099900', w * 0.5 - 92, 34, 210);

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        const ax = 78 + c * 62;
        const ay = 82 + r * 42;
        ctx2d.fillStyle = r === 0 ? '#FF3B6B' : (r === 1 ? '#00E5FF' : '#F2C14E');
        ctx2d.fillRect(ax - 14, ay - 8, 28, 16);
        ctx2d.fillRect(ax - 18, ay - 2, 36, 8);
        ctx2d.fillStyle = '#070B1E';
        ctx2d.fillRect(ax - 8, ay - 4, 4, 4);
        ctx2d.fillRect(ax + 4, ay - 4, 4, 4);
      }
    }

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.5 - 3, 214, 6, 22);
    ctx2d.fillRect(w * 0.5 - 3, 250, 6, 18);

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 290);
    ctx2d.lineTo(w * 0.5 + 24, 332);
    ctx2d.lineTo(w * 0.5 - 24, 332);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(w * 0.5 - 8, 314, 16, 14);

    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INSERT COIN  -  PUSH START', w * 0.5, h - 18, w - 40);

    ctx2d.fillStyle = 'rgba(0,0,0,0.22)';
    for (let sy = 0; sy < h; sy += 6) {
      ctx2d.fillRect(0, sy, w, 2);
    }
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matMarquee = makeCanvasDecal('mat_arcade_marquee', (ctx2d, w, h) => {
    const grd = ctx2d.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#161B3A');
    grd.addColorStop(0.5, '#3E1C5A');
    grd.addColorStop(1, '#142B52');
    ctx2d.fillStyle = grd;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(26, h * 0.5 - 3, 56, 6);
    ctx2d.fillRect(w - 82, h * 0.5 - 3, 56, 6);

    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#070B1E';
    ctx2d.fillText(pal.title, w * 0.5 + 4, h * 0.5 + 4, w - 180);
    ctx2d.fillStyle = '#FFE46B';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.5, w - 180);
  }, {
    width: 512, height: 144, transparent: false, roughness: 0.24, metalness: 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.18
  });

  const matSideArt = makeCanvasDecal('mat_arcade_side_art', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h - 42);
    ctx2d.lineTo(w - 28, 70);
    ctx2d.lineTo(w - 28, 126);
    ctx2d.lineTo(28, h - 10);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.p1Ball;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h - 108);
    ctx2d.lineTo(w - 28, 22);
    ctx2d.lineTo(w - 28, 56);
    ctx2d.lineTo(28, h - 64);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.body;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.46, metalness: 0.04
  });

  const matSerialPlate = makeCanvasDecal('mat_rear_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ARCADE UNIT V-84', 18, 36, w - 36);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('120V AC  60HZ  2.5A', 18, 66, w - 36);
    ctx2d.fillText('S/N: OP3D-1984-042', 18, 92, w - 36);
  }, {
    width: 256, height: 112, transparent: false, roughness: 0.36, metalness: 0.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_galaga;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arcade_body) matByName.mat_arcade_body.color.set(p.body);
    if (matByName.mat_arcade_trim) matByName.mat_arcade_trim.color.set(p.trim);
    if (matByName.mat_arcade_deck) matByName.mat_arcade_deck.color.set(p.deck);
    if (matByName.mat_arcade_bezel) matByName.mat_arcade_bezel.color.set(p.bezel);
    if (matByName.mat_arcade_metal) matByName.mat_arcade_metal.color.set(p.metal);
    if (matByName.mat_arcade_iron) matByName.mat_arcade_iron.color.set(p.iron);
    if (matByName.mat_joy_ball_p1) matByName.mat_joy_ball_p1.color.set(p.p1Ball);
    if (matByName.mat_joy_ball_p2) matByName.mat_joy_ball_p2.color.set(p.p2Ball);
    if (matByName.mat_arcade_glow) {
      matByName.mat_arcade_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arcade_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_arcade_glow, gHex, 1.35);
    }
    if (matByName.mat_coin_slot_glow) {
      matByName.mat_coin_slot_glow.color.set(p.coinGlow);
      setDayEmissive(matByName.mat_coin_slot_glow, p.coinGlow, 0.28);
      setNightEmissive(matByName.mat_coin_slot_glow, p.coinGlow, 1.4);
    }
    if (matByName.mat_crt_screen) {
      setDayEmissive(matByName.mat_crt_screen, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_crt_screen, '#FFFFFF', 1.15);
    }
    if (matByName.mat_arcade_marquee) {
      setDayEmissive(matByName.mat_arcade_marquee, '#FFFFFF', 0.30);
      setNightEmissive(matByName.mat_arcade_marquee, '#FFFFFF', 1.18);
    }
  });

  // 1. Primary Sculpted Side Panels & T-Molding Edge Trim
  const sidePts = [
    [-L.halfD, L.footH - 0.004 * S],
    [L.frontLowerZ, L.footH - 0.004 * S],
    [L.frontLowerZ, L.deckUnderY],
    [L.deckFrontZ, L.deckUnderY + 0.036 * S],
    [L.deckFrontZ, L.deckTopY],
    [L.screenBotZ, L.screenBotY],
    [L.screenTopZ, L.screenTopY],
    [L.marqueeFrontZ, L.marqueeBotY],
    [L.marqueeFrontZ - 0.028 * S, L.cabH],
    [-L.halfD, L.cabH - 0.032 * S]
  ];
  const sideGeo = makeBeveledExtrude(sidePts, L.sideWallT, 0.008 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  });
  const sideX = L.cabW * 0.5 - L.sideWallT * 0.5;
  const sideL = markNamedPart(makeMesh('cabinet_side_l', sideGeo, matBody));
  sideL.position.set(sideX, 0, 0);
  animGroup.add(sideL);

  const sideR = markNamedPart(makeMesh('cabinet_side_r', sideGeo, matBody));
  sideR.position.set(-sideX, 0, 0);
  animGroup.add(sideR);
  sideGeo.dispose();

  mountSurfaceDecal('side_art_l', sideL, matSideArt, [0.46 * S, 0.46 * S], {
    face: '+x', offsetUV: [-0.04 * S, -0.34 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('side_art_r', sideR, matSideArt, [0.46 * S, 0.46 * S], {
    face: '-x', offsetUV: [0.04 * S, -0.34 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const tMoldPts = [
    [0, L.footH + 0.01 * S, L.frontLowerZ + 0.004 * S],
    [0, L.deckUnderY, L.frontLowerZ + 0.004 * S],
    [0, L.deckUnderY + 0.036 * S, L.deckFrontZ + 0.005 * S],
    [0, L.deckTopY, L.deckFrontZ + 0.005 * S],
    [0, L.screenBotY, L.screenBotZ + 0.004 * S],
    [0, L.screenTopY, L.screenTopZ + 0.004 * S],
    [0, L.marqueeBotY, L.marqueeFrontZ + 0.005 * S],
    [0, L.cabH, L.marqueeFrontZ - 0.024 * S],
    [0, L.cabH - 0.030 * S, -L.halfD + 0.01 * S]
  ];
  const tMoldGeo = makeTaperedTube(tMoldPts, 0.013 * S, 36, 8, {
    profile: 'd_trim', normalHint: [0, 0, 1]
  });
  for (const [sTag, sx] of [['l', sideX], ['r', -sideX]]) {
    const tMold = makeMesh(`cabinet_tmolding_${sTag}`, tMoldGeo, matTrim);
    tMold.position.set(sx, 0, 0);
    animGroup.add(tMold);
  }
  tMoldGeo.dispose();

  // 2. Floor Leveling Feet & Rear Transport Casters
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, L.footH * 0.55], [0.020 * S, L.footH], [0, L.footH]
  ], 12);
  for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
    for (const [sz, fTag] of [[1, 'f'], [-1, 'b']]) {
      const foot = makeMesh(`cabinet_foot_${sTag}_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.055 * S), 0, sz > 0 ? L.frontLowerZ - 0.05 * S : -L.halfD + 0.055 * S);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const casterGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rCaster, -0.014 * S], [L.rCaster, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const casterBrkGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.5);
  for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
    const cx = sx * (L.cabW * 0.5 - 0.095 * S);
    const caster = makeMesh(`rear_caster_${sTag}`, casterGeo, matRubber);
    caster.rotation.z = Math.PI * 0.5;
    caster.position.set(cx, L.rCaster, -L.halfD - 0.012 * S);
    animGroup.add(caster);
    const brk = makeMesh(`rear_caster_bracket_${sTag}`, casterBrkGeo, matIron);
    brk.position.set(cx, L.rCaster + 0.022 * S, -L.halfD + 0.002 * S);
    animGroup.add(brk);
  }
  casterGeo.dispose();
  casterBrkGeo.dispose();

  // 3. Lower Recessed Coin-Bay Cabinet & Upper Rear Electronics Housing
  const lowerBodyGeo = makeRecessedPanel(L.innerW, L.lowerH, L.lowerD, L.bayBorder, L.bayRecessD, 0.012 * S, { face: '+z' });
  const lowerBody = markNamedPart(makeMesh('cabinet_lower_body', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.bayCenterY, L.lowerCenterZ);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const cashBoxGeo = makeRoundedBox(L.bayW * 0.62, L.bayH * 0.30, L.bayRecessD * 0.68, 0.008 * S, 1, 2.5);
  const cashBox = markNamedPart(makeMesh('coin_cash_box', cashBoxGeo, matIron));
  cashBox.position.set(0, L.bayCenterY - L.bayH * 0.30, L.frontLowerZ - L.bayRecessD * 0.56);
  animGroup.add(cashBox);
  cashBoxGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.014 * S, 0.064 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const kickPlate = makeMesh('cabinet_kickplate', kickPlateGeo, matIron);
  kickPlate.position.set(0, L.footH + 0.036 * S, L.frontLowerZ + 0.004 * S);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const upperRearD = L.screenTopZ + L.halfD + 0.02 * S;
  const upperRearH = L.cabH - L.deckUnderY - 0.02 * S;
  const upperRearGeo = makeRoundedBox(L.innerW, upperRearH, upperRearD, 0.016 * S, 2, L.smooth);
  const upperRear = markNamedPart(makeMesh('cabinet_upper_rear', upperRearGeo, matBody));
  upperRear.position.set(0, L.deckUnderY + upperRearH * 0.5 - 0.01 * S, -L.halfD + upperRearD * 0.5);
  animGroup.add(upperRear);
  upperRearGeo.dispose();

  const roofD = L.marqueeFrontZ - 0.028 * S + L.halfD;
  const roofGeo = makeRoundedBox(L.innerW, 0.044 * S, roofD, 0.012 * S, 2, L.smooth);
  const roofDeck = markNamedPart(makeMesh('cabinet_roof_deck', roofGeo, matBody));
  roofDeck.position.set(0, L.cabH - 0.036 * S, (-L.halfD + L.marqueeFrontZ - 0.028 * S) * 0.5);
  animGroup.add(roofDeck);
  roofGeo.dispose();

  // 4. Hinged Front Coin Door (`door_l_pivot` -> `door_l_offset`)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.bayW * 0.5 + 0.004 * S, L.bayCenterY, L.frontLowerZ + 0.008 * S
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorCenterX = L.doorW * 0.5 - 0.012 * S;
  const coinDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.008 * S, 1, 2.8));
  const coinDoor = markNamedPart(makeMesh('coin_door_plate', coinDoorGeo, matIron));
  coinDoor.position.set(doorCenterX, 0, 0);
  doorLOffset.add(coinDoor);
  coinDoorGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.046 * S, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`coin_door_hinge_${hi}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(-0.004 * S, hy, 0.004 * S);
    doorLOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const coinSlotFrameGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const coinButtonGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const coinReturnGeo = makeRecessedPanel(0.054 * S, 0.068 * S, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  for (const [ci, cxOff] of [[1, -0.055 * S], [2, 0.055 * S]]) {
    const slotFrame = makeMesh(`coin_slot_frame_${ci}`, coinSlotFrameGeo, matMetal);
    slotFrame.position.set(doorCenterX + cxOff, L.doorH * 0.19, L.doorThick * 0.5 + 0.004 * S);
    doorLOffset.add(slotFrame);

    const slotBtn = makeMesh(`coin_slot_glow_${ci}`, coinButtonGeo, matCoinGlow, false);
    slotBtn.position.set(doorCenterX + cxOff, L.doorH * 0.19, L.doorThick * 0.5 + 0.012 * S);
    doorLOffset.add(slotBtn);

    const retPocket = makeMesh(`coin_return_${ci}`, coinReturnGeo, matBezel);
    retPocket.position.set(doorCenterX + cxOff, -L.doorH * 0.21, L.doorThick * 0.5 + 0.004 * S);
    doorLOffset.add(retPocket);
  }
  coinSlotFrameGeo.dispose();
  coinButtonGeo.dispose();
  coinReturnGeo.dispose();

  const doorLockGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10);
  const doorLock = makeMesh('coin_door_lock', doorLockGeo, matMetal);
  doorLock.rotation.x = Math.PI * 0.5;
  doorLock.position.set(doorCenterX + L.doorW * 0.34, L.doorH * 0.34, L.doorThick * 0.5 + 0.005 * S);
  doorLOffset.add(doorLock);
  doorLockGeo.dispose();

  // 5. Recessed Angled CRT Monitor Bay & Curved Glass Shield
  const crtGroup = makeGroup('crt_bay_group');
  crtGroup.position.set(0, L.crtCenterY, L.crtCenterZ);
  crtGroup.rotation.x = L.crtTiltX;
  animGroup.add(crtGroup);

  const crtBezelGeo = makeRecessedPanel(L.innerW - 0.008 * S, L.crtH, 0.08 * S, 0.052 * S, 0.048 * S, 0.012 * S, { face: '+z' });
  const crtBezel = markNamedPart(makeMesh('crt_bezel_frame', crtBezelGeo, matBezel));
  crtBezel.position.set(0, 0, -0.02 * S);
  crtGroup.add(crtBezel);
  crtBezelGeo.dispose();

  const crtBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.014 * S, 0.004 * S, 1, 2.4);
  const crtBack = markNamedPart(makeMesh('crt_screen_backing', crtBackGeo, matBezel));
  crtBack.position.set(0, 0, -0.020 * S);
  crtGroup.add(crtBack);
  crtBackGeo.dispose();

  mountSurfaceDecal('crt_screen_display', crtBack, matCrtScreen, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z', surfaceOffset: 0.003 * S, parent: crtGroup
  });

  const crtGlassGeo = makeCurvedPatch(L.screenW * 0.98, L.screenH * 0.98, 0.005 * S, 0.042 * S, 0.042 * S, { segX: 8, segY: 8 });
  const crtGlass = markNamedPart(makeMesh('crt_curved_glass', crtGlassGeo, matGlass, false));
  crtGlass.position.set(0, 0, 0.006 * S);
  crtGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // 6. Illuminated Top Marquee & Under-Marquee Speaker Panel
  const marqueeH = L.cabH - L.marqueeBotY - 0.018 * S;
  const marqueeBoxGeo = makeRoundedBox(L.innerW - 0.006 * S, marqueeH, 0.042 * S, 0.008 * S, 1, 2.6);
  const marqueeBox = markNamedPart(makeMesh('marquee_housing', marqueeBoxGeo, matBezel));
  marqueeBox.position.set(0, L.marqueeBotY + marqueeH * 0.5 + 0.004 * S, L.marqueeFrontZ - 0.028 * S);
  marqueeBox.rotation.x = 0.13;
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  mountSurfaceDecal('marquee_graphic', marqueeBox, matMarquee, [L.innerW - 0.028 * S, marqueeH - 0.022 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const retainerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.004 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  for (const [ri, ry, rz] of [[1, L.cabH - 0.018 * S, L.marqueeFrontZ - 0.024 * S], [2, L.marqueeBotY + 0.004 * S, L.marqueeFrontZ - 0.002 * S]]) {
    const ret = makeMesh(`marquee_retainer_${ri}`, retainerGeo, matMetal);
    ret.position.set(0, ry, rz);
    animGroup.add(ret);
  }
  retainerGeo.dispose();

  const spkPanelD = L.marqueeFrontZ - L.screenTopZ - 0.02 * S;
  const spkPanelGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.024 * S, spkPanelD, 0.006 * S, 1, 2.4);
  const spkPanel = makeMesh('speaker_soffit_panel', spkPanelGeo, matBezel);
  spkPanel.position.set(0, L.marqueeBotY - 0.014 * S, (L.screenTopZ + L.marqueeFrontZ) * 0.5 - 0.01 * S);
  spkPanel.rotation.x = -0.18;
  animGroup.add(spkPanel);
  spkPanelGeo.dispose();

  const spkGrilleGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.012 * S, 14);
  for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
    const grille = makeMesh(`speaker_grille_${sTag}`, spkGrilleGeo, matIron);
    grille.position.set(sx * L.innerW * 0.28, L.marqueeBotY - 0.024 * S, (L.screenTopZ + L.marqueeFrontZ) * 0.5);
    grille.rotation.x = -0.18;
    animGroup.add(grille);
  }
  spkGrilleGeo.dispose();

  // 7. Ergonomic Control Deck, Articulated Joysticks & Tactile Pushbuttons
  const deckD = L.deckFrontZ - L.screenBotZ + 0.05 * S;
  const deckGeo = makeRoundedBox(L.innerW, L.deckTopY - L.deckUnderY, deckD, 0.016 * S, 2, L.smooth);
  const controlDeck = markNamedPart(makeMesh('control_panel_deck', deckGeo, matDeck));
  controlDeck.position.set(0, (L.deckTopY + L.deckUnderY) * 0.5, L.deckFrontZ - deckD * 0.5);
  animGroup.add(controlDeck);
  deckGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.036 * S, 0.032 * S, 0.012 * S, 2, 2.2));
  const bolster = makeMesh('control_wrist_bolster', bolsterGeo, matTrim);
  bolster.position.set(0, L.deckTopY - 0.022 * S, L.deckFrontZ - 0.004 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const dustWasherGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.006 * S], [0.010 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const joyShaftGeo = makeLatheProfile([
    [0, -0.008 * S], [0.006 * S, -0.008 * S], [0.006 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const joyBallGeo = new THREE.SphereGeometry(0.021 * S, 14, 12);
  const btnBezelGeo = makeLatheProfile([
    [0, -0.004 * S], [0.017 * S, -0.004 * S], [0.016 * S, 0.008 * S], [0.012 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const btnCapGeo = makeLatheProfile([
    [0, 0.004 * S], [0.013 * S, 0.004 * S], [0.012 * S, 0.015 * S], [0.007 * S, 0.017 * S], [0, 0.016 * S]
  ], 12);

  const playerConfigs = L.isTwoPlayer
    ? [
        { tag: 'p1', pivotName: 'lever_pivot', joyX: -L.innerW * 0.27, btnBaseX: -L.innerW * 0.14, ballMat: matBallP1, primaryBtnMat: matBallP1 },
        { tag: 'p2', pivotName: 'lever_p2_pivot', joyX: L.innerW * 0.08, btnBaseX: L.innerW * 0.21, ballMat: matBallP2, primaryBtnMat: matBallP2 }
      ]
    : [
        { tag: 'p1', pivotName: 'lever_pivot', joyX: -0.08 * S, btnBaseX: 0.055 * S, ballMat: matBallP1, primaryBtnMat: matBallP1 }
      ];

  const joyZ = L.deckFrontZ - 0.115 * S;
  for (const cfg of playerConfigs) {
    const washer = makeMesh(`joystick_washer_${cfg.tag}`, dustWasherGeo, matRubber);
    washer.position.set(cfg.joyX, L.deckTopY - 0.002 * S, joyZ);
    animGroup.add(washer);

    const joyPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, animGroup, [cfg.joyX, L.deckTopY, joyZ], {
      role: 'joystick_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-28, 28], z: [-28, 28] }
    }));
    const joyOffset = makeOffsetGroup(joyPivot, `${cfg.pivotName}_offset`, { rot: [0, 0, 0] });

    const shaft = makeMesh(`joystick_shaft_${cfg.tag}`, joyShaftGeo, matMetal);
    joyOffset.add(shaft);
    const ball = makeMesh(`joystick_ball_${cfg.tag}`, joyBallGeo, cfg.ballMat);
    ball.position.set(0, 0.068 * S, 0);
    joyOffset.add(ball);

    const btnOffsets = [
      [0, -0.018 * S, cfg.primaryBtnMat],
      [0.036 * S, -0.024 * S, matBtnYellow],
      [0.072 * S, -0.016 * S, matBtnGreen],
      [0, 0.020 * S, cfg.primaryBtnMat],
      [0.036 * S, 0.014 * S, matBtnYellow],
      [0.072 * S, 0.022 * S, matBtnGreen]
    ];
    for (const [bi, [bx, bz, bMat]] of btnOffsets.entries()) {
      const bzMesh = makeMesh(`arcade_btn_bezel_${cfg.tag}_${bi + 1}`, btnBezelGeo, matRubber);
      bzMesh.position.set(cfg.btnBaseX + bx, L.deckTopY - 0.001 * S, joyZ + bz);
      animGroup.add(bzMesh);
      const capMesh = makeMesh(`arcade_btn_cap_${cfg.tag}_${bi + 1}`, btnCapGeo, bMat);
      capMesh.position.set(cfg.btnBaseX + bx, L.deckTopY - 0.001 * S, joyZ + bz);
      animGroup.add(capMesh);
    }

    const startBtn = makeMesh(`arcade_start_btn_${cfg.tag}`, btnCapGeo, matBtnWhite);
    startBtn.position.set(cfg.joyX, L.deckTopY - 0.001 * S, L.screenBotZ + 0.018 * S);
    animGroup.add(startBtn);
  }
  dustWasherGeo.dispose();
  joyShaftGeo.dispose();
  joyBallGeo.dispose();
  btnBezelGeo.dispose();
  btnCapGeo.dispose();

  // 8. Optional Crown Topper Fin (`hasTopperFin` structure knob)
  if (L.hasTopperFin) {
    const topperW = L.innerW * 0.78;
    const topperH = 0.16 * S;
    const topperPts = [
      [-topperW * 0.5, 0],
      [topperW * 0.5, 0],
      [topperW * 0.40, topperH],
      [-topperW * 0.40, topperH]
    ];
    const topperGeo = makeBeveledExtrude(topperPts, 0.044 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    });
    const topperMesh = markNamedPart(makeMesh('cabinet_topper_fin', topperGeo, matTrim));
    topperMesh.position.set(0, L.cabH - 0.012 * S, L.marqueeFrontZ - 0.14 * S);
    animGroup.add(topperMesh);
    topperGeo.dispose();

    const topperCoreGeo = makeRoundedBox(topperW * 0.68, topperH * 0.44, 0.052 * S, 0.008 * S, 1, 2.5);
    const topperCore = makeMesh('cabinet_topper_glow', topperCoreGeo, matGlowAccent, false);
    topperCore.position.set(0, L.cabH + topperH * 0.46 - 0.012 * S, L.marqueeFrontZ - 0.14 * S);
    animGroup.add(topperCore);
    topperCoreGeo.dispose();

    for (const [sx, sTag] of [[1, 'l'], [-1, 'r']]) {
      makeStrutBetween(`topper_strut_${sTag}`,
        [sx * topperW * 0.34, L.cabH - 0.03 * S, L.marqueeFrontZ - 0.14 * S],
        [sx * topperW * 0.34, L.cabH + 0.03 * S, L.marqueeFrontZ - 0.14 * S],
        0.012 * S, matMetal, { embed: 0.012 * S, parent: animGroup });
    }
  }

  // 9. Back-3/4 Polish: Rear Service Access Door, Louver Vents, Serial Plate & Power Cord
  const rearDoorW = L.innerW * 0.74;
  const rearDoorH = 0.64 * S;
  const rearDoorGeo = makeRoundedBox(rearDoorW, rearDoorH, 0.018 * S, 0.008 * S, 1, 2.6);
  const rearDoor = markNamedPart(makeMesh('rear_service_door', rearDoorGeo, matBezel));
  rearDoor.position.set(0, L.footH + rearDoorH * 0.5 + 0.10 * S, -L.halfD - 0.004 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const ventSlatGeo = makeRoundedBox(rearDoorW * 0.78, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let vi = 0; vi < 5; vi++) {
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, ventSlatGeo, matIron);
    slat.position.set(0, L.cabH - 0.24 * S - vi * 0.042 * S, -L.halfD - 0.006 * S);
    slat.rotation.x = 0.32;
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', rearDoor, matSerialPlate, [0.20 * S, 0.088 * S], {
    face: '-z', offsetUV: [0, 0.16 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cordPts = [
    [-L.innerW * 0.24, L.footH + 0.14 * S, -L.halfD + 0.01 * S],
    [-L.innerW * 0.24, L.footH + 0.12 * S, -L.halfD - 0.045 * S],
    [-L.innerW * 0.18, L.footH + 0.045 * S, -L.halfD - 0.055 * S],
    [-L.innerW * 0.10, L.footH + 0.022 * S, -L.halfD - 0.032 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.008 * S, 16, 8);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayCenterY + 0.02 * S, L.frontLowerZ - L.bayRecessD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cabH - 0.014 * S, -0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.38, L.deckTopY, L.deckFrontZ - 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_cabinet_main',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabH * 0.5, (-L.halfD + L.marqueeFrontZ) * 0.5],
    halfExtents: [L.cabW * 0.5, L.cabH * 0.5, (L.halfD + L.marqueeFrontZ) * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_control_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.deckTopY + L.deckUnderY) * 0.5, (L.frontLowerZ + L.deckFrontZ) * 0.5],
    halfExtents: [L.cabW * 0.5, (L.deckTopY - L.deckUnderY) * 0.5, (L.deckFrontZ - L.frontLowerZ) * 0.5],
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