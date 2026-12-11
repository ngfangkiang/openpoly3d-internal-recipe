// Asset: cinema_clapperboard | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cinema_clapperboard',
  name: 'Cinema Clapperboard',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_hinge', 'cinema_prop', 'customizable_colorway'],
  sceneTags: ['cinema', 'film', 'clapperboard', 'slate', 'studio', 'director', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the hinged upper clapstick for studio tags or small markers',
    slot_1: 'Right-edge studio clip anchor for attaching chalk, dry-erase markers, or small tools',
    interior_socket: 'Front slate center anchor for digital sync indicators or VFX overlays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_noir',
      options: ['classic_noir', 'acrylic_studio', 'vintage_wood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasTimecodeDisplay: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Studio Slate',
      values: {
        colorway: 'classic_noir',
        accentColor: '',
        boardWidth: 0.36,
        hasTimecodeDisplay: true,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pocket Slate',
      values: {
        colorway: 'vintage_wood',
        accentColor: '',
        boardWidth: 0.28,
        hasTimecodeDisplay: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Cinema Timecode',
      values: {
        colorway: 'acrylic_studio',
        accentColor: '#FF9E2C',
        boardWidth: 0.48,
        hasTimecodeDisplay: true,
        openAmount: 0.75,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Night Shoot Smart Slate',
      values: {
        colorway: 'classic_noir',
        accentColor: '#00E5FF',
        boardWidth: 0.38,
        hasTimecodeDisplay: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Wide Analog Chalk Slate',
      values: {
        colorway: 'vintage_wood',
        accentColor: '#C93B4B',
        boardWidth: 0.44,
        hasTimecodeDisplay: false,
        openAmount: 0.25,
        nightMode: false,
        scale: 1.15
      }
    }
  },
  relatedAssets: [
    'vintage_cinema_camera',
    'studio_boom_microphone',
    'director_folding_chair',
    'fresnel_studio_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_noir', 'acrylic_studio', 'vintage_wood'], 'classic_noir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.28, 0.48, 0.36);
  const hasTimecodeDisplay = options.hasTimecodeDisplay !== undefined ? Boolean(options.hasTimecodeDisplay) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTimecodeDisplay, openAmount, nightMode, scale: scaleVal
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
    classic_noir: {
      board: '#282C34',
      stick: '#1E222A',
      stripeLight: '#F4F1EA',
      stripeDark: '#1C2026',
      trim: '#3E4652',
      hardware: '#D4A24C',
      rubber: '#2B2F36',
      accent: '#FF3B6B',
      led: '#FF4B4B',
      boardRough: 0.74
    },
    acrylic_studio: {
      board: '#EEF3F8',
      stick: '#262C36',
      stripeLight: '#FFF6E5',
      stripeDark: '#2F6FD6',
      trim: '#525964',
      hardware: '#B8C4D0',
      rubber: '#343B44',
      accent: '#00E5FF',
      led: '#00E5FF',
      boardRough: 0.44
    },
    vintage_wood: {
      board: '#332C26',
      stick: '#8C5B34',
      stripeLight: '#FFF6E5',
      stripeDark: '#3A281A',
      trim: '#6E4726',
      hardware: '#D4A24C',
      rubber: '#3D352E',
      accent: '#FF9E2C',
      led: '#FF9E2C',
      boardRough: 0.78
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_noir;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const standH = 0.036 * S;
  const standW = boardWidth * 0.86 * S;
  const standD = 0.14 * S;
  const boardW = boardWidth * S;
  const boardH = (hasTimecodeDisplay ? 0.275 : 0.245) * S;
  const boardD = 0.022 * S;
  const boardBotY = standH - 0.008 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const stickH = 0.036 * S;
  const stickD = boardD + 0.010 * S;
  const lowerStickCenterY = boardTopY + stickH * 0.5 - 0.006 * S;
  const stickPivotY = boardTopY + stickH - 0.006 * S;
  const hingeXInset = 0.028 * S;
  const tcW = boardW * 0.84;
  const tcH = 0.068 * S;
  const tcD = 0.022 * S;
  const tcCenterY = boardTopY - tcH * 0.5 - 0.018 * S;
  const rBolt = 0.013 * S;
  const rRivet = 0.0055 * S;
  const rMarker = 0.0095 * S;

  const L = strictLayout({
    S, standH, standW, standD, boardW, boardH, boardD,
    boardBotY, boardCenterY, boardTopY,
    stickH, stickD, lowerStickCenterY, stickPivotY, hingeXInset,
    tcW, tcH, tcD, tcCenterY, rBolt, rRivet, rMarker
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matBoard = makeMat('mat_slate_board', 'primary_surface', {
    color: pal.board,
    roughness: pal.boardRough,
    metalness: 0.04,
    microKind: colorway === 'vintage_wood' ? 'wood' : 'panel_lines'
  });
  const matStick = makeMat('mat_clap_stick', 'wood_natural', {
    color: pal.stick,
    roughness: 0.62,
    metalness: 0.04,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_slate_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_hinge_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_studio_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.42,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_tc_glass', 'glass_clear', {
    color: '#AEE4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawStripeDecal = (ctx2d, w, h, flipSlope, cLight, cDark) => {
    ctx2d.fillStyle = cDark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = cLight;
    const stripeCount = 6;
    const pitch = w / stripeCount;
    const slant = flipSlope ? -h * 0.65 : h * 0.65;
    for (let i = -1; i <= stripeCount + 1; i++) {
      const x0 = i * pitch;
      ctx2d.beginPath();
      ctx2d.moveTo(x0, 0);
      ctx2d.lineTo(x0 + pitch * 0.48, 0);
      ctx2d.lineTo(x0 + pitch * 0.48 + slant, h);
      ctx2d.lineTo(x0 + slant, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(20, 24, 30, 0.35)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
  };

  const matLowerStripe = makeCanvasDecal('mat_lower_stripe_decal', (ctx2d, w, h) => {
    drawStripeDecal(ctx2d, w, h, false, pal.stripeLight, pal.stripeDark);
  }, { width: 512, height: 128, roughness: 0.46, metalness: 0.04, transparent: false });

  const matUpperStripe = makeCanvasDecal('mat_upper_stripe_decal', (ctx2d, w, h) => {
    drawStripeDecal(ctx2d, w, h, true, pal.stripeLight, pal.stripeDark);
  }, { width: 512, height: 128, roughness: 0.46, metalness: 0.04, transparent: false });

  const isLightBoard = colorway === 'acrylic_studio';
  const matSlateFront = makeCanvasDecal('mat_slate_front_decal', (ctx2d, w, h) => {
    const bg = isLightBoard ? '#F4F7FA' : '#242830';
    const ink = isLightBoard ? '#1E242E' : '#F4F1EA';
    const sub = isLightBoard ? '#4A5568' : '#A9B4C2';
    const chalk = isLightBoard ? '#1F56B3' : '#FFF6E5';

    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = ink;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    const row1Y = h * 0.26;
    const row2Y = h * 0.60;
    const row3Y = h * 0.80;
    ctx2d.lineWidth = 3;
    for (const ry of [row1Y, row2Y, row3Y]) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, ry);
      ctx2d.lineTo(w - 14, ry);
      ctx2d.stroke();
    }
    for (const cx of [w * 0.34, w * 0.67]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, row1Y);
      ctx2d.lineTo(cx, row2Y);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.56, row2Y);
    ctx2d.lineTo(w * 0.56, h - 14);
    ctx2d.stroke();

    ctx2d.fillStyle = sub;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRODUCTION', 28, 42, w - 56);
    ctx2d.fillText('ROLL', 28, row1Y + 28, w * 0.30);
    ctx2d.fillText('SCENE', w * 0.34 + 14, row1Y + 28, w * 0.30);
    ctx2d.fillText('TAKE', w * 0.67 + 14, row1Y + 28, w * 0.30);
    ctx2d.fillText('DIRECTOR', 28, row2Y + 26, w * 0.48);
    ctx2d.fillText('CAMERA', w * 0.56 + 14, row2Y + 26, w * 0.38);
    ctx2d.fillText('DATE / SYNC', 28, row3Y + 26, w * 0.48);
    ctx2d.fillText('FPS / FILTER', w * 0.56 + 14, row3Y + 26, w * 0.38);

    ctx2d.fillStyle = chalk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OPENPOLY STUDIO', 28, 84, w - 56);
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('A01', 34, row2Y - 22, w * 0.28);
    ctx2d.fillText('14B', w * 0.34 + 22, row2Y - 22, w * 0.28);
    ctx2d.fillText('03', w * 0.67 + 34, row2Y - 22, w * 0.26);

    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('A. CHEN', 28, row3Y - 12, w * 0.48);
    ctx2d.fillText('CAM-A 35MM', w * 0.56 + 14, row3Y - 12, w * 0.38);
    ctx2d.fillText('INT · DAY · MOS', 28, h - 24, w * 0.48);
    ctx2d.fillText('24.00 FPS', w * 0.56 + 14, h - 24, w * 0.38);
  }, { width: 512, height: 384, roughness: isLightBoard ? 0.38 : 0.72, metalness: 0.04, transparent: false });

  const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('OP-SLATE MK.IV', 22, 46, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SYNC: 24/25/30 FPS', 22, 82, w - 44);
    ctx2d.fillText('SN: 042-8819-MY', 22, 110, w - 44);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35, transparent: false });

  const matTimecodeScreen = makeCanvasDecal('mat_timecode_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1117';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#26303D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01:24:08:19', w * 0.5, h * 0.54, w - 40);
  }, {
    width: 512,
    height: 128,
    roughness: 0.16,
    metalness: 0.08,
    transparent: false,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.4 : 0.55,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_noir;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_slate_board) matByName.mat_slate_board.color.set(p.board);
    if (matByName.mat_clap_stick) matByName.mat_clap_stick.color.set(p.stick);
    if (matByName.mat_slate_trim) matByName.mat_slate_trim.color.set(p.trim);
    if (matByName.mat_hinge_hardware) matByName.mat_hinge_hardware.color.set(p.hardware);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_studio_accent) matByName.mat_studio_accent.color.set(aHex);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
    if (matByName.mat_timecode_screen) {
      setDayEmissive(matByName.mat_timecode_screen, lHex, 0.55);
      setNightEmissive(matByName.mat_timecode_screen, lHex, 1.4);
    }
  });

  // 1. Studio Display Stand & Floor Plinth
  const standGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.010 * S, { segments: 2, smoothness: smooth, taper: 0.90 });
  const standMesh = markNamedPart(makeMesh('slate_stand_base', standGeo, matRubber));
  standMesh.position.set(0, L.standH * 0.5, 0);
  animGroup.add(standMesh);
  standGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045 * S, 0], [0.045 * S, 0], [0.026 * S, 0.048 * S], [-0.026 * S, 0.048 * S]],
    0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cradle = makeMesh(`stand_cradle_${side}`, cradleGeo, matTrim);
    cradle.position.set(sx * L.standW * 0.34, L.standH - 0.006 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const footPadGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`stand_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matTrim);
      pad.position.set(sx * (L.standW * 0.42), 0.006 * S, sz * (L.standD * 0.38));
      animGroup.add(pad);
    }
  }
  footPadGeo.dispose();

  // 2. Primary Slate Board & Corner Bumpers
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, { segments: 2, smoothness: smooth });
  const boardMesh = markNamedPart(makeMesh('slate_board', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, L.boardD + 0.010 * S, 0.008 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bumper = makeMesh(`board_bumper_${side}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.boardW * 0.5 - 0.010 * S), L.boardBotY + 0.014 * S, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const sideRailGeo = makeRoundedBox(0.014 * S, L.boardH * 0.86, L.boardD + 0.008 * S, 0.004 * S, 1, 2.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`board_edge_rail_${side}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.boardW * 0.5 + 0.001 * S), L.boardCenterY + 0.006 * S, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const frontDecalH = hasTimecodeDisplay ? (L.boardH - L.tcH - 0.042 * S) : (L.boardH - 0.032 * S);
  const frontDecalOffsetY = hasTimecodeDisplay ? (-L.tcH * 0.5 - 0.010 * S) : 0;
  mountSurfaceDecal('slate_front_grid', boardMesh, matSlateFront, [L.boardW * 0.90, frontDecalH], {
    face: '+z',
    offsetUV: [0, frontDecalOffsetY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Rear Inspection Bay, Carry Grip & Spec Plate (back_34 polish)
  const rearBayW = L.boardW * 0.54;
  const rearBayH = L.boardH * 0.34;
  const rearBayD = 0.014 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, rearBayD, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_spec_bay', rearBayGeo, matTrim));
  rearBay.position.set(-L.boardW * 0.14, L.boardCenterY - L.boardH * 0.16, -L.boardD * 0.5 - rearBayD * 0.5 + 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', rearBay, matRearSpec, [rearBayW * 0.82, rearBayH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.006 * S,
    parent: animGroup
  });

  const gripSpan = L.boardW * 0.34;
  const gripGeo = makeTaperedTube(
    [
      [-gripSpan * 0.5, L.boardCenterY + L.boardH * 0.24, -L.boardD * 0.5 + 0.005 * S],
      [-gripSpan * 0.42, L.boardCenterY + L.boardH * 0.24, -L.boardD * 0.5 - 0.032 * S],
      [gripSpan * 0.42, L.boardCenterY + L.boardH * 0.24, -L.boardD * 0.5 - 0.032 * S],
      [gripSpan * 0.5, L.boardCenterY + L.boardH * 0.24, -L.boardD * 0.5 + 0.005 * S]
    ],
    0.0085 * S, 18, 10, { profile: 'round' }
  );
  const rearGrip = markNamedPart(makeMesh('rear_carry_grip', gripGeo, matHardware));
  animGroup.add(rearGrip);
  gripGeo.dispose();

  // 4. Optional Digital Timecode LED Module + Battery Pack + Side Marker Pen
  if (hasTimecodeDisplay) {
    const tcBezelGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.tcW, L.tcH, L.tcD, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' })
    );
    const tcBezel = markNamedPart(makeMesh('timecode_bezel', tcBezelGeo, matTrim));
    tcBezel.position.set(0, L.tcCenterY, L.boardD * 0.5 + L.tcD * 0.5 - 0.006 * S);
    animGroup.add(tcBezel);
    tcBezelGeo.dispose();

    mountSurfaceDecal('timecode_led_digits', tcBezel, matTimecodeScreen, [L.tcW * 0.84, L.tcH * 0.68], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      insideRecess: true,
      recessDepth: 0.009 * S,
      parent: animGroup
    });

    const tcGlassGeo = makeRoundedBox(L.tcW * 0.86, L.tcH * 0.72, 0.004 * S, 0.0015 * S, 1, 2.2);
    const tcGlass = makeMesh('timecode_glass_lens', tcGlassGeo, matGlass, false);
    tcGlass.position.set(0, L.tcCenterY, L.boardD * 0.5 + L.tcD - 0.007 * S);
    animGroup.add(tcGlass);
    tcGlassGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    const statusLed = markNamedPart(makeMesh('timecode_status_led', ledGeo, matLed, false));
    statusLed.position.set(L.tcW * 0.5 + 0.013 * S, L.tcCenterY, L.boardD * 0.5 + 0.005 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    const battW = L.boardW * 0.24;
    const battH = L.boardH * 0.42;
    const battD = 0.028 * S;
    const battGeo = makeRoundedBox(battW, battH, battD, 0.006 * S, 1, 2.5);
    const battPack = markNamedPart(makeMesh('rear_battery_pack', battGeo, matRubber));
    battPack.position.set(L.boardW * 0.28, L.boardCenterY - L.boardH * 0.12, -L.boardD * 0.5 - battD * 0.5 + 0.006 * S);
    animGroup.add(battPack);
    battGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(battW * 0.55, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const battLatch = makeMesh('rear_battery_latch', latchGeo, matHardware);
    battLatch.position.set(L.boardW * 0.28, L.boardCenterY - L.boardH * 0.12 + battH * 0.46, -L.boardD * 0.5 - battD + 0.004 * S);
    animGroup.add(battLatch);
    latchGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.4));
    const markerClip = makeMesh('side_marker_clip', clipGeo, matHardware);
    markerClip.position.set(L.boardW * 0.5 + 0.010 * S, L.boardCenterY, 0);
    animGroup.add(markerClip);
    clipGeo.dispose();

    const markerLen = L.boardH * 0.62;
    const markerProfile = [
      [0, -markerLen * 0.5],
      [L.rMarker * 0.85, -markerLen * 0.5],
      [L.rMarker, -markerLen * 0.44],
      [L.rMarker, markerLen * 0.22],
      [L.rMarker * 1.12, markerLen * 0.24],
      [L.rMarker * 1.12, markerLen * 0.46],
      [L.rMarker * 0.82, markerLen * 0.5],
      [0, markerLen * 0.5]
    ];
    const markerGeo = makeLatheProfile(markerProfile, 12);
    const markerPen = markNamedPart(makeMesh('studio_marker_pen', markerGeo, matAccent));
    markerPen.position.set(L.boardW * 0.5 + 0.020 * S, L.boardCenterY + 0.008 * S, 0);
    animGroup.add(markerPen);
    markerGeo.dispose();
  }

  // 5. Fixed Lower Clapstick & Magnetic Catch
  const lowerStickGeo = makeRoundedBox(L.boardW, L.stickH, L.stickD, 0.006 * S, { segments: 2, smoothness: smooth });
  const lowerStick = markNamedPart(makeMesh('clapstick_lower', lowerStickGeo, matStick));
  lowerStick.position.set(0, L.lowerStickCenterY, 0);
  animGroup.add(lowerStick);
  lowerStickGeo.dispose();

  mountSurfaceDecal('lower_stripe_front', lowerStick, matLowerStripe, [L.boardW * 0.94, L.stickH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });
  mountSurfaceDecal('lower_stripe_back', lowerStick, matLowerStripe, [L.boardW * 0.94, L.stickH * 0.86], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const magGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.006 * S, 10);
  const lowerMagnet = makeMesh('lower_magnet_pad', magGeo, matHardware);
  lowerMagnet.position.set(L.boardW * 0.5 - 0.028 * S, L.stickPivotY - 0.001 * S, 0);
  animGroup.add(lowerMagnet);

  // 6. Stamped Metal Hinge Plates, Turned Pivot Bolt & Rivets (Left Edge)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.022 * S, -0.056 * S],
      [0.036 * S, -0.056 * S],
      [0.022 * S, 0.026 * S],
      [-0.022 * S, 0.026 * S]
    ],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const hingeX = -L.boardW * 0.5 + L.hingeXInset;

  for (const [side, sz] of [['f', 1], ['b', -1]]) {
    const hPlate = markNamedPart(makeMesh(`hinge_plate_${side}`, hingePlateGeo, matHardware));
    hPlate.position.set(hingeX, L.stickPivotY, sz * (L.stickD * 0.5 + 0.0025 * S));
    animGroup.add(hPlate);

    for (const [ri, rx, ry] of [[1, -0.008, -0.040], [2, 0.018, -0.040], [3, 0.006, -0.018]]) {
      const rv = makeMesh(`hinge_rivet_${side}_${ri}`, rivetGeo, matTrim);
      rv.position.set(hingeX + rx * S, L.stickPivotY + ry * S, sz * (L.stickD * 0.5 + 0.0065 * S));
      animGroup.add(rv);
    }
  }
  hingePlateGeo.dispose();
  rivetGeo.dispose();

  const boltHalfL = L.stickD * 0.5 + 0.014 * S;
  const boltProfile = [
    [0, -boltHalfL],
    [L.rBolt * 0.9, -boltHalfL],
    [L.rBolt, -boltHalfL + 0.006 * S],
    [L.rBolt * 0.72, -boltHalfL + 0.008 * S],
    [L.rBolt * 0.72, boltHalfL - 0.008 * S],
    [L.rBolt, boltHalfL - 0.006 * S],
    [L.rBolt * 0.9, boltHalfL],
    [0, boltHalfL]
  ];
  const boltGeo = makeLatheProfile(boltProfile, 12);
  const hingeBolt = markNamedPart(makeMesh('hinge_pivot_bolt', boltGeo, matHardware));
  hingeBolt.rotation.x = Math.PI * 0.5;
  hingeBolt.position.set(hingeX, L.stickPivotY, 0);
  animGroup.add(hingeBolt);
  boltGeo.dispose();

  // 7. Hinged Upper Clapstick (Zeroed Rest Pose -> lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [hingeX, L.stickPivotY, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, openAmount * 0.68] });

  const upperStickCenterX = L.boardW * 0.5 - L.hingeXInset;
  const upperStickGeo = makeRoundedBox(L.boardW, L.stickH, L.stickD, 0.006 * S, { segments: 2, smoothness: smooth });
  const upperStick = markNamedPart(makeMesh('clapstick_upper', upperStickGeo, matStick));
  upperStick.position.set(upperStickCenterX, L.stickH * 0.5 + 0.002 * S, 0);
  lidOffset.add(upperStick);
  upperStickGeo.dispose();

  mountSurfaceDecal('upper_stripe_front', upperStick, matUpperStripe, [L.boardW * 0.94, L.stickH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });
  mountSurfaceDecal('upper_stripe_back', upperStick, matUpperStripe, [L.boardW * 0.94, L.stickH * 0.86], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const upperMagnet = makeMesh('upper_magnet_pad', magGeo, matHardware);
  upperMagnet.position.set(L.boardW - L.hingeXInset - 0.028 * S, 0.003 * S, 0);
  lidOffset.add(upperMagnet);
  magGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, L.stickD + 0.006 * S, 0.004 * S, 1, 2.5));
  const thumbTab = markNamedPart(makeMesh('clapstick_thumb_tab', thumbTabGeo, matAccent));
  thumbTab.position.set(L.boardW - L.hingeXInset - 0.022 * S, L.stickH + 0.004 * S, 0);
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  const hingeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.stickH + 0.008 * S, L.stickD + 0.006 * S, 0.006 * S, 1, 2.5));
  const hingeCollar = makeMesh('clapstick_hinge_collar', hingeCollarGeo, matTrim);
  hingeCollar.position.set(0, L.stickH * 0.5 + 0.002 * S, 0);
  lidOffset.add(hingeCollar);
  hingeCollarGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [upperStickCenterX, L.stickH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.boardW * 0.5 + 0.022 * S, L.boardCenterY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.boardCenterY, L.boardD * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_clapperboard_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_clapstick_upper',
    type: 'box',
    parentNode: lidOffset,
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