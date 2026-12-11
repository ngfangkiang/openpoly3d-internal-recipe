// Asset: urban_arcade_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright stylized urban arcade cabinet with hinged coin door, articulated joysticks, CRT screen & neon topper.
export const meta = {
  id: 'urban_arcade_machine',
  name: 'Urban Arcade Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'openable_container', 'emissive_night_prop', 'customizable_colorway'],
  sceneTags: ['arcade', 'urban', 'retro', 'tech', 'game', 'cabinet', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower coin vault cavity behind the hinged service door',
    top_stack: 'Top center of cabinet roof for stacking plushies, trophies, or signage',
    slot_1: 'Control deck corner ledge for resting tokens, cans, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_street',
      options: ['neon_street', 'crimson_fighter', 'cyber_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    playerCount: {
      type: 'select',
      group: 'structure',
      default: 'two_player',
      options: ['one_player', 'two_player']
    },
    hasNeonTopper: {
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
      label: 'Neon Street 2P',
      values: { colorway: 'neon_street', accentColor: '', cabinetWidth: 0.74, playerCount: 'two_player', hasNeonTopper: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 1P Alley Cab',
      values: { colorway: 'crimson_fighter', accentColor: '', cabinetWidth: 0.62, playerCount: 'one_player', hasNeonTopper: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Deluxe Versus',
      values: { colorway: 'crimson_fighter', accentColor: '#FF9E2C', cabinetWidth: 0.94, playerCount: 'two_player', hasNeonTopper: true, openAmount: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Service Mode',
      values: { colorway: 'neon_street', accentColor: '#00E5FF', cabinetWidth: 0.78, playerCount: 'two_player', hasNeonTopper: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cyber Mint Solo Crown',
      values: { colorway: 'cyber_mint', accentColor: '#FF3B6B', cabinetWidth: 0.86, playerCount: 'one_player', hasNeonTopper: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_arcade_stool',
    'neon_token_changer',
    'urban_vending_machine',
    'crt_high_score_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_street', 'crimson_fighter', 'cyber_mint'], 'neon_street');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.62, 0.94, 0.74);
  const playerCount = pick(options.playerCount, ['one_player', 'two_player'], 'two_player');
  const hasNeonTopper = options.hasNeonTopper !== undefined ? Boolean(options.hasNeonTopper) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, playerCount, hasNeonTopper, openAmount, nightMode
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
    neon_street: {
      body: '#2C3E7A',
      dark: '#222732',
      trim: '#FF3B6B',
      steel: '#8C9AA8',
      brass: '#E6B84C',
      btnA: '#00E5FF',
      btnB: '#FF9E2C',
      neon: '#00E5FF',
      marqueeBg: '#181436',
      screenBg: '#0E132B'
    },
    crimson_fighter: {
      body: '#9E2A3B',
      dark: '#252329',
      trim: '#FFCA3A',
      steel: '#94A0AD',
      brass: '#D4A24C',
      btnA: '#FF3B6B',
      btnB: '#3FB950',
      neon: '#FF9E2C',
      marqueeBg: '#2B0D18',
      screenBg: '#190E1E'
    },
    cyber_mint: {
      body: '#2A7B6F',
      dark: '#1E282B',
      trim: '#FF6B9D',
      steel: '#9AA8B2',
      brass: '#E2C285',
      btnA: '#FF3B6B',
      btnB: '#FFCA3A',
      neon: '#FF3B6B',
      marqueeBg: '#102A2E',
      screenBg: '#0B1E24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_street;
  const neonHex = resolveHex(accentColor, pal.neon);

  const cabW = cabinetWidth;
  const cabD = 0.72;
  const halfD = cabD * 0.5;
  const footH = 0.042;
  const cabH = 1.78;
  const cheekThick = 0.042;
  const innerW = cabW - cheekThick * 2 + 0.016;
  const frontLowerZ = halfD * 0.80;
  const deckY = 0.90;
  const deckFrontZ = halfD * 1.18;
  const crtBotY = deckY + 0.09;
  const crtBotZ = halfD * 0.58;
  const marqueeBotY = 1.50;
  const crtTopZ = halfD * 0.30;
  const marqueeFrontZ = halfD * 0.94;
  const lowerH = deckY - 0.12 - footH;
  const lowerBayD = 0.34;
  const coinDoorW = Math.min(innerW * 0.68, 0.38);
  const coinDoorH = 0.42;
  const coinDoorCenterY = footH + 0.36;
  const isTwoPlayer = playerCount === 'two_player';

  const L = strictLayout({
    cabW, cabD, halfD, footH, cabH, cheekThick, innerW,
    frontLowerZ, deckY, deckFrontZ, crtBotY, crtBotZ,
    marqueeBotY, crtTopZ, marqueeFrontZ, lowerH, lowerBayD,
    coinDoorW, coinDoorH, coinDoorCenterY, isTwoPlayer, hasNeonTopper
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBody = makeMat('mat_arcade_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_arcade_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_arcade_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.34, metalness: 0.06
  });
  const matSteel = makeMat('mat_arcade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_arcade_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBtnA = makeMat('mat_arcade_btn_a', 'cloth_accent', {
    color: pal.btnA, roughness: 0.18, metalness: 0.08
  });
  const matBtnB = makeMat('mat_arcade_btn_b', 'cloth_accent', {
    color: pal.btnB, roughness: 0.18, metalness: 0.08
  });
  const matCream = makeMat('mat_arcade_cream', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.30, metalness: 0.04
  });
  const matGlass = makeMat('mat_arcade_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_arcade_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.32,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matCoinLed = makeMat('mat_arcade_coin_led', 'emissive_core', {
    color: '#FF3B6B', roughness: 0.18, metalness: 0.08,
    emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.40 : 0.35,
    dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.40
  });

  const matScreenDecal = makeCanvasDecal('mat_arcade_screen', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0B0F2E');
    grad.addColorStop(0.55, '#2A164A');
    grad.addColorStop(1, '#101A38');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.17, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.30, h * 0.47, w * 0.40, 10);
    ctx2d.fillRect(w * 0.34, h * 0.52, w * 0.32, 8);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const yy = h * 0.60 + i * 28;
      ctx2d.beginPath();
      ctx2d.moveTo(20, yy);
      ctx2d.lineTo(w - 20, yy);
      ctx2d.stroke();
    }
    for (let j = -4; j <= 4; j++) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + j * 24, h * 0.60);
      ctx2d.lineTo(w * 0.5 + j * 96, h - 14);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#141A2E';
    const bldgs = [[36, 78, 44], [92, 118, 52], [160, 64, 40], [312, 76, 48], [374, 126, 56], [440, 82, 42]];
    for (const [bx, bh, bw] of bldgs) {
      ctx2d.fillRect(bx, h * 0.60 - bh, bw, bh);
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1UP  099840', w * 0.5, 52, w - 48);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('STREET PULSE', w * 0.5, 112, w - 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('INSERT COIN · PRESS START', w * 0.5, h - 28, w - 44);

    ctx2d.fillStyle = 'rgba(0,0,0,0.18)';
    for (let sy = 0; sy < h; sy += 6) {
      ctx2d.fillRect(0, sy, w, 2);
    }
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_arcade_marquee', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#181436');
    grad.addColorStop(0.5, '#3E1C5A');
    grad.addColorStop(1, '#102846');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(26, h - 26);
    ctx2d.lineTo(130, 26);
    ctx2d.lineTo(164, 26);
    ctx2d.lineTo(60, h - 26);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEO ARCADE', w * 0.5, h * 0.58, w - 64);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('URBAN TURBO EDITION', w * 0.5, h * 0.82, w - 64);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.20, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.30 : 0.36,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.36,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.30
  });

  const matSideArtDecal = makeCanvasDecal('mat_arcade_side_art', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.78);
    ctx2d.lineTo(w * 0.45, h * 0.14);
    ctx2d.lineTo(w * 0.68, h * 0.14);
    ctx2d.lineTo(w * 0.25, h * 0.78);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.84);
    ctx2d.lineTo(w * 0.74, h * 0.22);
    ctx2d.lineTo(w * 0.90, h * 0.22);
    ctx2d.lineTo(w * 0.52, h * 0.84);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.21, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#181C2B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TURBO', w * 0.5, h * 0.54, w * 0.38);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.04 });

  const matSpecDecal = makeCanvasDecal('mat_arcade_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DEE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#222732';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEO-CAB MK.IV', w * 0.5, 42, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 240V · 50/60HZ', w * 0.5, 78, w - 32);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('HIGH VOLTAGE CRT', w * 0.5, 110, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_street;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_arcade_body) matByName.mat_arcade_body.color.set(p.body);
    if (matByName.mat_arcade_dark) matByName.mat_arcade_dark.color.set(p.dark);
    if (matByName.mat_arcade_trim) matByName.mat_arcade_trim.color.set(p.trim);
    if (matByName.mat_arcade_steel) matByName.mat_arcade_steel.color.set(p.steel);
    if (matByName.mat_arcade_brass) matByName.mat_arcade_brass.color.set(p.brass);
    if (matByName.mat_arcade_btn_a) matByName.mat_arcade_btn_a.color.set(p.btnA);
    if (matByName.mat_arcade_btn_b) matByName.mat_arcade_btn_b.color.set(p.btnB);
    if (matByName.mat_arcade_neon) {
      matByName.mat_arcade_neon.color.set(nHex);
      setDayEmissive(matByName.mat_arcade_neon, nHex, 0.32);
      setNightEmissive(matByName.mat_arcade_neon, nHex, 1.55);
    }
    if (matByName.mat_arcade_coin_led) {
      setDayEmissive(matByName.mat_arcade_coin_led, '#FF3B6B', 0.35);
      setNightEmissive(matByName.mat_arcade_coin_led, '#FF3B6B', 1.40);
    }
    if (matByName.mat_arcade_screen) {
      setDayEmissive(matByName.mat_arcade_screen, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_arcade_screen, '#FFFFFF', 1.15);
    }
    if (matByName.mat_arcade_marquee) {
      setDayEmissive(matByName.mat_arcade_marquee, '#FFFFFF', 0.36);
      setNightEmissive(matByName.mat_arcade_marquee, '#FFFFFF', 1.30);
    }
  });

  // 1. Leveling feet & base plinth
  const plinthGeo = makeRoundedBox(L.cabW - 0.04, 0.055, L.cabD * 0.90, 0.012, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + 0.022, -0.02);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.016], [0.026, 0.024], [0.022, L.footH + 0.012], [0, L.footH + 0.012]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`leveling_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.cabW * 0.5 - 0.08), 0, sz * (L.halfD * 0.72) - 0.02);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted upright side cheeks & T-molding trim
  const cheekPts = [
    [-L.halfD, L.footH],
    [L.frontLowerZ, L.footH],
    [L.frontLowerZ, L.deckY - 0.11],
    [L.deckFrontZ, L.deckY - 0.03],
    [L.deckFrontZ, L.deckY + 0.045],
    [L.crtBotZ, L.crtBotY],
    [L.crtTopZ, L.marqueeBotY],
    [L.marqueeFrontZ, L.marqueeBotY + 0.03],
    [L.marqueeFrontZ - 0.04, L.cabH],
    [-L.halfD, L.cabH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.010, {
    axis: 'x', cornerRadius: 0.022, bevelSegments: 2
  }));
  const cheekX = L.cabW * 0.5 - L.cheekThick * 0.5;
  const cheekL = markNamedPart(makeMesh('cabinet_cheek_l', cheekGeo, matBody));
  cheekL.position.set(cheekX, 0, 0);
  animGroup.add(cheekL);
  const cheekR = markNamedPart(makeMesh('cabinet_cheek_r', cheekGeo, matBody));
  cheekR.position.set(-cheekX, 0, 0);
  animGroup.add(cheekR);
  cheekGeo.dispose();

  const tMoldPts = [
    [0, L.footH + 0.01, L.frontLowerZ + 0.008],
    [0, L.deckY - 0.11, L.frontLowerZ + 0.008],
    [0, L.deckY - 0.03, L.deckFrontZ + 0.008],
    [0, L.deckY + 0.045, L.deckFrontZ + 0.008],
    [0, L.crtBotY, L.crtBotZ + 0.008],
    [0, L.marqueeBotY, L.crtTopZ + 0.008],
    [0, L.marqueeBotY + 0.03, L.marqueeFrontZ + 0.008],
    [0, L.cabH + 0.006, L.marqueeFrontZ - 0.036],
    [0, L.cabH + 0.006, -L.halfD + 0.01]
  ];
  const tMoldGeo = makeTaperedTube(tMoldPts, 0.012, 36, 8, { profile: 'round' });
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const tMold = makeMesh(`t_molding_${side}`, tMoldGeo, matTrim);
    tMold.position.set(sx * cheekX, 0, 0);
    animGroup.add(tMold);
  }
  tMoldGeo.dispose();

  // Mount urban side-art decals safely within lower/mid side cheek flat zone
  const cheekCenterY = (L.footH + L.cabH) * 0.5;
  const cheekCenterZ = (-L.halfD + L.deckFrontZ) * 0.5;
  const sideDecalYOff = 0.62 - cheekCenterY;
  const sideDecalZOff = -0.06 - cheekCenterZ;
  mountSurfaceDecal('side_art_l', cheekL, matSideArtDecal, [0.38, 0.38], {
    face: '+x', offsetUV: [-sideDecalZOff, sideDecalYOff], surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('side_art_r', cheekR, matSideArtDecal, [0.38, 0.38], {
    face: '-x', offsetUV: [sideDecalZOff, sideDecalYOff], surfaceOffset: 0.0045, parent: animGroup
  });

  // 3. Rear cabinet core & lower hollow coin-vault bay
  const rearCoreD = L.halfD + L.frontLowerZ - L.lowerBayD + 0.02;
  const rearCoreGeo = makeRoundedBox(L.innerW, L.cabH - L.footH - 0.02, rearCoreD, 0.016, 2, smoothVal);
  const rearCoreMesh = markNamedPart(makeMesh('cabinet_rear_core', rearCoreGeo, matBody));
  rearCoreMesh.position.set(0, L.footH + (L.cabH - L.footH - 0.02) * 0.5, -L.halfD + rearCoreD * 0.5);
  animGroup.add(rearCoreMesh);
  rearCoreGeo.dispose();

  const lowerBayGeo = makeRecessedPanel(L.innerW, L.lowerH, L.lowerBayD, 0.065, 0.18, 0.012, { face: '+z' });
  const lowerBayMesh = markNamedPart(makeMesh('coin_vault_alcove', lowerBayGeo, matDark));
  lowerBayMesh.position.set(0, L.footH + L.lowerH * 0.5, L.frontLowerZ - L.lowerBayD * 0.5);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  // Interior coin bucket & tokens inside vault cavity
  const bucketW = Math.min(L.coinDoorW * 0.72, 0.24);
  const bucketGeo = makeRecessedPanel(bucketW, 0.16, 0.14, 0.016, 0.12, 0.006, { upAxis: '+y' });
  const bucketMesh = makeMesh('coin_vault_bucket', bucketGeo, matSteel);
  bucketMesh.position.set(0, L.footH + 0.15, L.frontLowerZ - 0.10);
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  const tokenMoundGeo = makeSmoothBlob(bucketW * 0.34, {
    wSeg: 10, hSeg: 6, amp: 0.10, freq: 3.5, scaleX: 1.15, scaleY: 0.42, scaleZ: 0.75, seed: 11
  });
  const tokenMound = makeMesh('coin_vault_tokens', tokenMoundGeo, matBrass);
  tokenMound.position.set(0, L.footH + 0.20, L.frontLowerZ - 0.10);
  animGroup.add(tokenMound);
  tokenMoundGeo.dispose();

  // 4. Hinged lower coin service door (door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.coinDoorW * 0.5, L.coinDoorCenterY, L.frontLowerZ + 0.010
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinDoorW, L.coinDoorH, 0.022, 0.008, 2, 2.5));
  const doorPanel = markNamedPart(makeMesh('coin_service_door', doorPanelGeo, matDark));
  doorPanel.position.set(L.coinDoorW * 0.5, 0, 0.006);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinDoorW + 0.016, L.coinDoorH + 0.016, 0.010, 0.005, 1, 2.6));
  const doorTrim = makeMesh('coin_door_bezel', doorTrimGeo, matSteel);
  doorTrim.position.set(L.coinDoorW * 0.5, 0, -0.004);
  doorOffset.add(doorTrim);
  doorTrimGeo.dispose();

  const coinBtnGeo = makeRoundedBox(0.056, 0.068, 0.018, 0.008, 1, 2.4);
  const coinSlotGeo = makeRoundedBox(0.012, 0.044, 0.012, 0.003, 1, 2.5);
  for (const [ci, cx] of [[1, L.coinDoorW * 0.34], [2, L.coinDoorW * 0.66]]) {
    const cBtn = makeMesh(`coin_reject_led_${ci}`, coinBtnGeo, matCoinLed, false);
    cBtn.position.set(cx, 0.075, 0.020);
    doorOffset.add(cBtn);
    const cSlot = makeMesh(`coin_slot_${ci}`, coinSlotGeo, matSteel);
    cSlot.position.set(cx, 0.075, 0.028);
    doorOffset.add(cSlot);
  }
  coinBtnGeo.dispose();
  coinSlotGeo.dispose();

  const chuteGeo = makeRecessedPanel(L.coinDoorW * 0.62, 0.11, 0.024, 0.016, 0.016, 0.005, { face: '+z' });
  const chuteMesh = makeMesh('coin_return_chute', chuteGeo, matSteel);
  chuteMesh.position.set(L.coinDoorW * 0.5, -0.095, 0.020);
  doorOffset.add(chuteMesh);
  chuteGeo.dispose();

  const lockCylGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.016], [0.012, 0.020], [0, 0.020]], 10);
  const lockCyl = makeMesh('coin_door_lock', lockCylGeo, matBrass);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(L.coinDoorW - 0.036, 0.14, 0.014);
  doorOffset.add(lockCyl);
  lockCylGeo.dispose();

  // 5. Control deck, wrist bolster, joysticks & concave buttons
  const deckD = L.deckFrontZ - L.crtBotZ + 0.04;
  const deckCenterZ = (L.deckFrontZ + L.crtBotZ) * 0.5;
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, 0.085, deckD, 0.016, 2, smoothVal));
  const deckMesh = markNamedPart(makeMesh('control_deck', deckGeo, matDark));
  deckMesh.position.set(0, L.deckY, deckCenterZ);
  deckMesh.rotation.x = 0.08;
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.innerW + 0.012, 0.046, 0.048, 0.018, 2, 2.2);
  const bolsterMesh = makeMesh('control_deck_bolster', bolsterGeo, matTrim);
  bolsterMesh.position.set(0, L.deckY - 0.008, L.deckFrontZ - 0.005);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const deckTopY = L.deckY + 0.042;
  const joyZ = deckCenterZ + 0.01;
  const playerXs = L.isTwoPlayer ? [-L.innerW * 0.24, L.innerW * 0.24] : [0];

  const washerGeo = makeLatheProfile([[0, 0], [0.032, 0], [0.032, 0.006], [0.012, 0.010], [0, 0.010]], 12);
  const shaftGeo = makeLatheProfile([[0, 0], [0.007, 0], [0.007, 0.068], [0, 0.068]], 10);
  const rBall = 0.022;
  const ballGeo = new THREE.SphereGeometry(rBall, 14, 10);
  const btnBezelGeo = makeLatheProfile([[0, 0], [0.019, 0], [0.019, 0.009], [0.014, 0.012], [0, 0.012]], 10);
  const btnCapGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.012], [0.010, 0.016], [0, 0.016]], 10);

  playerXs.forEach((px, idx) => {
    const tag = idx === 0 ? 'p1' : 'p2';
    const joyX = L.isTwoPlayer ? px - 0.075 : px - 0.085;
    const pivotName = idx === 0 ? 'lever_pivot' : 'lever_p2_pivot';
    const joyPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [joyX, deckTopY, joyZ], {
      role: 'joystick_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-28, 28], z: [-28, 28] }
    }));

    const washer = makeMesh(`joystick_washer_${tag}`, washerGeo, matDark);
    washer.position.set(joyX, deckTopY - 0.002, joyZ);
    animGroup.add(washer);

    const shaft = makeMesh(`joystick_shaft_${tag}`, shaftGeo, matSteel);
    joyPivot.add(shaft);

    const ball = makeMesh(`joystick_ball_${tag}`, ballGeo, idx === 0 ? matBtnA : matBtnB);
    ball.position.set(0, 0.072, 0);
    joyPivot.add(ball);

    const btnBaseX = joyX + 0.088;
    const btnOffsets = [
      [0, -0.018], [0.038, -0.024], [0.076, -0.018],
      [0, 0.022], [0.038, 0.016], [0.076, 0.022]
    ];
    btnOffsets.forEach(([bx, bz], bi) => {
      const bBez = makeMesh(`btn_bezel_${tag}_${bi + 1}`, btnBezelGeo, matDark);
      bBez.position.set(btnBaseX + bx, deckTopY - 0.002, joyZ + bz);
      animGroup.add(bBez);
      const bCap = makeMesh(`btn_cap_${tag}_${bi + 1}`, btnCapGeo, bi < 3 ? matBtnA : matBtnB);
      bCap.position.set(btnBaseX + bx, deckTopY + 0.004, joyZ + bz);
      animGroup.add(bCap);
    });

    const startBtn = makeMesh(`start_btn_${tag}`, btnCapGeo, matCream);
    startBtn.position.set(joyX + 0.02, deckTopY + 0.004, joyZ - 0.072);
    animGroup.add(startBtn);
  });

  washerGeo.dispose();
  shaftGeo.dispose();
  ballGeo.dispose();
  btnBezelGeo.dispose();
  btnCapGeo.dispose();

  // 6. Recessed angled CRT monitor bezel, glowing screen & protective glass
  const crtCenterY = (L.crtBotY + L.marqueeBotY) * 0.5;
  const crtCenterZ = (L.crtBotZ + L.crtTopZ) * 0.5 - 0.03;
  const crtSlopeAng = -Math.atan2(L.crtBotZ - L.crtTopZ, L.marqueeBotY - L.crtBotY);
  const crtSpanH = Math.hypot(L.marqueeBotY - L.crtBotY, L.crtBotZ - L.crtTopZ);

  const crtBezelGeo = makeRecessedPanel(L.innerW, crtSpanH + 0.02, 0.14, 0.055, 0.075, 0.014, { face: '+z' });
  const crtBezel = markNamedPart(makeMesh('crt_monitor_bezel', crtBezelGeo, matDark));
  crtBezel.position.set(0, crtCenterY, crtCenterZ);
  crtBezel.rotation.x = crtSlopeAng;
  animGroup.add(crtBezel);
  crtBezelGeo.dispose();

  const screenW = L.innerW - 0.125;
  const screenH = crtSpanH - 0.115;
  const screenBackingGeo = makeRoundedBox(screenW, screenH, 0.024, 0.008, 1, 2.4);
  const screenBacking = markNamedPart(makeMesh('crt_screen_panel', screenBackingGeo, matDark));
  screenBacking.position.set(0, 0, 0.004);
  crtBezel.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('crt_screen_display', screenBacking, matScreenDecal, [screenW * 0.94, screenH * 0.92], {
    face: '+z', surfaceOffset: 0.0045, parent: crtBezel
  });

  const crtGlassGeo = makeRoundedBox(screenW + 0.012, screenH + 0.012, 0.010, 0.004, 1, 2.4);
  const crtGlass = markNamedPart(makeMesh('crt_protective_glass', crtGlassGeo, matGlass, false));
  crtGlass.position.set(0, 0, 0.036);
  crtBezel.add(crtGlass);
  crtGlassGeo.dispose();

  // 7. Speaker soffit & illuminated marquee lightbox
  const soffitD = L.marqueeFrontZ - L.crtTopZ;
  const soffitGeo = makeRoundedBox(L.innerW, 0.044, soffitD + 0.04, 0.010, 1, 2.4);
  const soffitMesh = makeMesh('speaker_soffit', soffitGeo, matDark);
  soffitMesh.position.set(0, L.marqueeBotY + 0.01, (L.marqueeFrontZ + L.crtTopZ) * 0.5);
  animGroup.add(soffitMesh);
  soffitGeo.dispose();

  const spkGeo = makeRecessedPanel(0.14, 0.024, 0.09, 0.014, 0.012, 0.004, { upAxis: '-y' });
  for (const [si, sx] of [['l', L.innerW * 0.28], ['r', -L.innerW * 0.28]]) {
    const spk = makeMesh(`speaker_grille_${si}`, spkGeo, matSteel);
    spk.position.set(sx, L.marqueeBotY - 0.014, (L.marqueeFrontZ + L.crtTopZ) * 0.5 + 0.02);
    animGroup.add(spk);
  }
  spkGeo.dispose();

  const marqueeH = L.cabH - L.marqueeBotY - 0.04;
  const marqueeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, marqueeH, 0.14, 0.012, 2, 2.5));
  const marqueeBox = markNamedPart(makeMesh('marquee_lightbox', marqueeBoxGeo, matDark));
  marqueeBox.position.set(0, L.marqueeBotY + 0.03 + marqueeH * 0.5, L.marqueeFrontZ - 0.085);
  marqueeBox.rotation.x = -0.14;
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  mountSurfaceDecal('marquee_banner_art', marqueeBox, matMarqueeDecal, [L.innerW * 0.92, marqueeH * 0.80], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  const retainerGeo = makeRoundedBox(L.innerW + 0.008, 0.020, 0.024, 0.005, 1, 2.6);
  for (const [ri, ry] of [['top', marqueeH * 0.5 - 0.008], ['bot', -marqueeH * 0.5 + 0.008]]) {
    const ret = makeMesh(`marquee_retainer_${ri}`, retainerGeo, matSteel);
    ret.position.set(0, ry, 0.068);
    marqueeBox.add(ret);
  }
  retainerGeo.dispose();

  // Localized neon accent strips along CRT side rails
  const neonRailGeo = makeTaperedTube([[0, -screenH * 0.44, 0], [0, screenH * 0.44, 0]], 0.008, 8, 8);
  for (const [ni, nx] of [['l', L.innerW * 0.5 - 0.028], ['r', -(L.innerW * 0.5 - 0.028)]]) {
    const nRail = makeMesh(`crt_neon_rail_${ni}`, neonRailGeo, matNeon, false);
    nRail.position.set(nx, 0, 0.064);
    crtBezel.add(nRail);
  }
  neonRailGeo.dispose();

  // 8. Optional structural upgrade: 3D Neon Crown Topper + Asymmetric Cup Holder & Headphone Hook
  if (L.hasNeonTopper) {
    const topperW = L.cabW * 0.72;
    const topperH = 0.19;
    const topperY = L.cabH + 0.16;
    const topperZ = 0.04;

    const topperPts = [
      [-topperW * 0.5, -topperH * 0.45],
      [topperW * 0.5, -topperH * 0.45],
      [topperW * 0.44, topperH * 0.45],
      [0, topperH * 0.62],
      [-topperW * 0.44, topperH * 0.45]
    ];
    const topperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topperPts, 0.068, 0.012, {
      axis: 'z', cornerRadius: 0.016, bevelSegments: 2
    }));
    const topperMesh = markNamedPart(makeMesh('neon_crown_topper', topperGeo, matDark));
    topperMesh.position.set(0, topperY, topperZ);
    animGroup.add(topperMesh);
    topperGeo.dispose();

    const neonTubePts = [
      [-topperW * 0.44, -topperH * 0.36, 0.042],
      [-topperW * 0.38, topperH * 0.38, 0.042],
      [0, topperH * 0.54, 0.042],
      [topperW * 0.38, topperH * 0.38, 0.042],
      [topperW * 0.44, -topperH * 0.36, 0.042]
    ];
    const neonCrownGeo = makeTaperedTube(neonTubePts, 0.011, 20, 8);
    const neonCrown = makeMesh('neon_crown_tube', neonCrownGeo, matNeon, false);
    topperMesh.add(neonCrown);
    neonCrownGeo.dispose();

    for (const [bi, bx] of [['l', topperW * 0.32], ['r', -topperW * 0.32]]) {
      makeStrutBetween(`topper_bracket_${bi}`, [bx, L.cabH - 0.01, topperZ], [bx, topperY - topperH * 0.42, topperZ], 0.016, matSteel, {
        embed: 0.020, parent: animGroup
      });
    }

    // Asymmetric side cup holder on -X cheek
    const cupHolderX = -L.cabW * 0.5 - 0.048;
    const cupHolderY = L.deckY - 0.02;
    const cupHolderZ = L.deckFrontZ - 0.10;
    const cupBracketGeo = makeRoundedBox(0.065, 0.045, 0.065, 0.008, 1, 2.5);
    const cupBracket = makeMesh('side_cup_bracket', cupBracketGeo, matSteel);
    cupBracket.position.set(-L.cabW * 0.5 - 0.018, cupHolderY, cupHolderZ);
    animGroup.add(cupBracket);
    cupBracketGeo.dispose();

    const cupRingGeo = makeLatheProfile([
      [0.036, 0], [0.046, 0], [0.046, 0.072], [0.036, 0.072], [0.036, 0.012], [0, 0.012], [0, 0], [0.036, 0]
    ], 14);
    const cupRing = markNamedPart(makeMesh('side_cup_holder', cupRingGeo, matDark));
    cupRing.position.set(cupHolderX, cupHolderY - 0.04, cupHolderZ);
    animGroup.add(cupRing);
    cupRingGeo.dispose();

    // Asymmetric headphone hook on +X cheek
    const hookPts = [
      [L.cabW * 0.5 - 0.01, L.deckY + 0.08, L.deckFrontZ - 0.14],
      [L.cabW * 0.5 + 0.045, L.deckY + 0.08, L.deckFrontZ - 0.14],
      [L.cabW * 0.5 + 0.055, L.deckY + 0.11, L.deckFrontZ - 0.14]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.009, 10, 8);
    const hookMesh = makeMesh('side_headphone_hook', hookGeo, matSteel);
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // 9. Back-3/4 & Top-Down Polish (rear service hatch, louvers, PSU, cable, roof vents)
  const rearHatchGeo = makeRecessedPanel(L.innerW * 0.78, 0.72, 0.048, 0.045, 0.024, 0.008, { face: '-z' });
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matDark));
  rearHatch.position.set(0, 0.68, -L.halfD + 0.014);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.innerW * 0.58, 0.018, 0.022, 0.004, 1, 2.4);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, 1.24 + li * 0.048, -L.halfD - 0.004);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', rearCoreMesh, matSpecDecal, [0.22, 0.11], {
    face: '-z', offsetUV: [0, 0.68], surfaceOffset: 0.0045, parent: animGroup
  });

  const psuGeo = makeRoundedBox(0.18, 0.12, 0.055, 0.008, 1, 2.5);
  const psuMesh = makeMesh('rear_power_box', psuGeo, matSteel);
  psuMesh.position.set(-L.innerW * 0.22, 0.22, -L.halfD - 0.018);
  animGroup.add(psuMesh);
  psuGeo.dispose();

  const cordPts = [
    [-L.innerW * 0.22, 0.17, -L.halfD - 0.024],
    [-L.innerW * 0.22, 0.08, -L.halfD - 0.055],
    [-L.innerW * 0.06, 0.03, -L.halfD - 0.045],
    [0.08, 0.024, -L.halfD - 0.025]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.010, 14, 8);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const roofHatchGeo = makeRecessedPanel(L.innerW * 0.68, 0.036, 0.32, 0.035, 0.016, 0.006, { upAxis: '+y' });
  const roofHatch = makeMesh('roof_vent_hatch', roofHatchGeo, matDark);
  roofHatch.position.set(0, L.cabH - 0.010, -0.10);
  animGroup.add(roofHatch);
  roofHatchGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + 0.24, L.frontLowerZ - 0.10], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cabH + (L.hasNeonTopper ? 0.28 : 0.01), -0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.38, deckTopY + 0.005, deckCenterZ + 0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([cheekL, cheekR, rearCoreMesh, lowerBayMesh, marqueeBox], {
    name: 'col_arcade_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deckMesh, bolsterMesh], {
    name: 'col_arcade_deck',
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