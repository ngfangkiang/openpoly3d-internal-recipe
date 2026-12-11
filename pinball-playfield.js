// Asset: pinball_playfield | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized Retro Arcade Pinball Playfield with articulated flippers, spring plunger, pop-bumpers, slingshots, scoreboard backbox, and toggleable upper loop ramp.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'pinball_playfield',
  name: 'Retro Arcade Pinball Playfield',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_minigame', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['pinball', 'arcade', 'minigame', 'retro', 'playfield', 'table', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of tilted playfield deck for spawning powerups, bonus tokens, or VFX',
    top_stack: 'Top center of rear scoreboard backbox for arcade toppers or trophies',
    slot_1: 'Right-hand shooter lane launch cradle for pinball spheres'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cosmic_arcade',
      options: ['cosmic_arcade', 'synthwave_neon', 'retro_woodgrain']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.94,
      step: 0.04
    },
    hasUpperRamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flipperAction: {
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
      label: 'Cosmic Arcade Hero',
      values: { colorway: 'cosmic_arcade', accentColor: '', deckWidth: 0.78, hasUpperRamp: true, flipperAction: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Classic',
      values: { colorway: 'retro_woodgrain', accentColor: '', deckWidth: 0.66, hasUpperRamp: false, flipperAction: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Deluxe Playfield',
      values: { colorway: 'cosmic_arcade', accentColor: '#FF9E2C', deckWidth: 0.94, hasUpperRamp: true, flipperAction: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Synthwave Night Mode',
      values: { colorway: 'synthwave_neon', accentColor: '#00E5FF', deckWidth: 0.82, hasUpperRamp: true, flipperAction: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Classic No-Ramp',
      values: { colorway: 'retro_woodgrain', accentColor: '#FF3B6B', deckWidth: 0.86, hasUpperRamp: false, flipperAction: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_claw_machine',
    'retro_token_dispenser',
    'neon_high_score_sign',
    'arcade_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cosmic_arcade', 'synthwave_neon', 'retro_woodgrain'], 'cosmic_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.66, 0.94, 0.78);
  const hasUpperRamp = options.hasUpperRamp !== undefined ? Boolean(options.hasUpperRamp) : true;
  const flipperAction = clamp(options.flipperAction, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasUpperRamp, flipperAction, nightMode, scale: scaleVal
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
    cosmic_arcade: {
      body: '#26468A',
      trim: '#C93B4B',
      wood: '#7A502C',
      chrome: '#C4D0DC',
      iron: '#2F3642',
      rubber: '#D94352',
      bumper: '#F2B83B',
      glow: '#00E5FF',
      ramp: '#7FE3FF',
      deckBg: '#1B2D5C'
    },
    synthwave_neon: {
      body: '#2C1F4A',
      trim: '#FF3B6B',
      wood: '#4B3358',
      chrome: '#B8C4D4',
      iron: '#221E33',
      rubber: '#00C8E0',
      bumper: '#FF4E88',
      glow: '#FF3B6B',
      ramp: '#FF85C0',
      deckBg: '#1D1438'
    },
    retro_woodgrain: {
      body: '#8E5830',
      trim: '#D4A24C',
      wood: '#6A3E20',
      chrome: '#CBD4DC',
      iron: '#3A3A3E',
      rubber: '#C93B4B',
      bumper: '#E89B32',
      glow: '#FF9E2C',
      ramp: '#FFE08A',
      deckBg: '#274B3E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cosmic_arcade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = deckWidth * S;
  const cabD = 1.18 * S;
  const cabH = 0.24 * S;
  const footH = 0.10 * S;
  const wallThick = 0.048 * S;
  const recessDepth = 0.145 * S;
  const playW = cabW - wallThick * 2 - 0.008 * S;
  const playD = cabD - wallThick * 2 - 0.008 * S;
  const deckThick = 0.024 * S;
  const playfieldBaseY = footH + cabH - recessDepth + deckThick * 0.5 + 0.018 * S;
  const playfieldTilt = 0.085;
  const backboxW = cabW + 0.03 * S;
  const backboxH = 0.44 * S;
  const backboxD = 0.19 * S;
  const backboxY = footH + cabH + backboxH * 0.5 - 0.025 * S;
  const backboxZ = -cabD * 0.5 + backboxD * 0.5 - 0.012 * S;
  const shooterLaneW = 0.068 * S;
  const shooterWallX = playW * 0.5 - shooterLaneW;
  const mainCenterX = -shooterLaneW * 0.5;
  const mainPlayW = playW - shooterLaneW;
  const rBumper = 0.056 * S;
  const rBall = 0.018 * S;
  const rPost = 0.011 * S;
  const rFoot = 0.042 * S;
  const rRail = 0.0085 * S;
  const rKnob = 0.024 * S;

  const L = strictLayout({
    S, cabW, cabD, cabH, footH, wallThick, recessDepth,
    playW, playD, deckThick, playfieldBaseY, playfieldTilt,
    backboxW, backboxH, backboxD, backboxY, backboxZ,
    shooterLaneW, shooterWallX, mainCenterX, mainPlayW,
    rBumper, rBall, rPost, rFoot, rRail, rKnob, hasUpperRamp
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.35;
  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.06
  });
  const matWood = makeMat('mat_cab_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matChrome = makeMat('mat_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBall = makeMat('mat_pinball_steel', 'metal_hardware', {
    color: '#E6EEF5', roughness: 0.10, metalness: 0.58, hdrMetalness: 0.94
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBumper = makeMat('mat_bumper_cap', 'secondary_trim', {
    color: pal.bumper, roughness: 0.34, metalness: 0.06
  });
  const matGlow = makeMat('mat_emissive_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matRampGlass = makeMat('mat_ramp_glass', 'glass_clear', {
    color: pal.ramp, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matDeckBase = makeMat('mat_deck_base', 'wood_natural', {
    color: pal.deckBg, roughness: 0.52, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cosmic_arcade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
    if (matByName.mat_chrome) matByName.mat_chrome.color.set(p.chrome);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_rubber) matByName.mat_rubber.color.set(p.rubber);
    if (matByName.mat_bumper_cap) matByName.mat_bumper_cap.color.set(p.bumper);
    if (matByName.mat_ramp_glass) matByName.mat_ramp_glass.color.set(p.ramp);
    if (matByName.mat_deck_base) matByName.mat_deck_base.color.set(p.deckBg);
    if (matByName.mat_emissive_core) {
      matByName.mat_emissive_core.color.set(gHex);
      setDayEmissive(matByName.mat_emissive_core, gHex, 0.22);
      setNightEmissive(matByName.mat_emissive_core, gHex, 1.40);
    }
    if (matByName.mat_scoreboard_decal) {
      setDayEmissive(matByName.mat_scoreboard_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_scoreboard_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Primary Cabinet Tray (hollow upward-opening) & 4 Chunky Leveling Feet
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const cabMesh = markNamedPart(makeMesh('cabinet_tray', cabGeo, matBody));
  cabMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, 0.018 * S],
    [L.rFoot * 0.72, 0.026 * S],
    [L.rFoot * 0.64, L.footH + 0.015 * S],
    [0, L.footH + 0.015 * S]
  ], 14);
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.08, 0],
    [L.rFoot * 1.08, 0.014 * S],
    [0, 0.014 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.08 * S);
      const fz = sz * (L.cabD * 0.5 - 0.09 * S);
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matChrome);
      foot.position.set(fx, 0.008 * S, fz);
      animGroup.add(foot);

      const pad = makeMesh(`cabinet_pad_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
    }
  }
  footGeo.dispose();
  footPadGeo.dispose();

  // Side Chrome Rails & Tactile Arcade Flipper Pushbuttons
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, L.cabD + 0.012 * S, 0.008 * S, 2, smooth));
  const sideInlayGeo = makeRoundedBox(0.014 * S, L.cabH * 0.44, L.cabD * 0.76, 0.006 * S, 1, smooth);
  const btnBezelGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const btnCapGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.018 * S], [0.014 * S, 0.023 * S], [0, 0.023 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const rail = makeMesh(`side_chrome_rail_${tag}`, sideRailGeo, matChrome);
    rail.position.set(sx * (L.cabW * 0.5 - 0.010 * S), L.footH + L.cabH + 0.008 * S, 0);
    animGroup.add(rail);

    const inlay = makeMesh(`side_wood_inlay_${tag}`, sideInlayGeo, matWood);
    inlay.position.set(sx * (L.cabW * 0.5 + 0.002 * S), L.footH + L.cabH * 0.5, -0.02 * S);
    animGroup.add(inlay);

    const bezel = makeMesh(`flipper_btn_bezel_${tag}`, btnBezelGeo, matIron);
    bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bezel.position.set(sx * (L.cabW * 0.5 - 0.004 * S), L.footH + L.cabH * 0.56, L.cabD * 0.34);
    animGroup.add(bezel);

    const cap = makeMesh(`flipper_btn_cap_${tag}`, btnCapGeo, matTrim);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.footH + L.cabH * 0.56, L.cabD * 0.34);
    animGroup.add(cap);
  }
  sideRailGeo.dispose();
  sideInlayGeo.dispose();
  btnBezelGeo.dispose();
  btnCapGeo.dispose();

  // Front Lockdown Bar & Coin/Start Apron Plate
  const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, 0.044 * S, 0.068 * S, 0.012 * S, 2, smooth));
  const lockBar = markNamedPart(makeMesh('front_lockdown_bar', lockBarGeo, matChrome));
  lockBar.position.set(0, L.footH + L.cabH + 0.006 * S, L.cabD * 0.5 - 0.016 * S);
  animGroup.add(lockBar);
  lockBarGeo.dispose();

  const coinPlateGeo = makeRecessedPanel(0.26 * S, 0.145 * S, 0.026 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const coinPlate = markNamedPart(makeMesh('front_coin_door', coinPlateGeo, matIron));
  coinPlate.position.set(-0.07 * S, L.footH + L.cabH * 0.45, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const startBtnGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.007 * S, 2, smooth);
  const startBtn = markNamedPart(makeMesh('front_start_button', startBtnGeo, matGlow, false));
  startBtn.position.set(-0.24 * S, L.footH + L.cabH * 0.52, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.022 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  for (const [ci, cx] of [[1, -0.115 * S], [2, -0.025 * S]]) {
    const slot = makeMesh(`coin_slot_${ci}`, coinSlotGeo, matTrim);
    slot.position.set(cx, L.footH + L.cabH * 0.45, L.cabD * 0.5 + 0.016 * S);
    animGroup.add(slot);
  }
  coinSlotGeo.dispose();

  // 2. Rear Scoreboard Backbox (front display + rear service/vent detail for back_34)
  const backboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backboxW, L.backboxH, L.backboxD, 0.022 * S, 2, smooth, 0.96));
  const backbox = markNamedPart(makeMesh('scoreboard_backbox', backboxGeo, matBody));
  backbox.position.set(0, L.backboxY, L.backboxZ);
  animGroup.add(backbox);
  backboxGeo.dispose();

  const screenFrameGeo = makeRecessedPanel(L.backboxW * 0.86, L.backboxH * 0.72, 0.036 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const screenFrame = markNamedPart(makeMesh('scoreboard_frame', screenFrameGeo, matIron));
  screenFrame.position.set(0, L.backboxY + 0.018 * S, L.backboxZ + L.backboxD * 0.5 + 0.004 * S);
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  const matScoreDecal = makeCanvasDecal('mat_scoreboard_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#141B3A');
    grad.addColorStop(0.5, '#26184B');
    grad.addColorStop(1, '#10152E');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STAR PINBALL', w * 0.5, 68, w - 56);

    ctx2d.fillStyle = '#090D1A';
    ctx2d.fillRect(36, 92, w - 72, 86);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(36, 92, w - 72, 86);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.fillText('084,920', w * 0.5, 154, w - 96);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BALL 3   BONUS 5X   HIGH SCORE', w * 0.5, 222, w - 60);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.22, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  mountSurfaceDecal('scoreboard_led_decal', screenFrame, matScoreDecal, [L.backboxW * 0.76, L.backboxH * 0.56], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Arcade Speaker Grille on Backbox Lower-Left + Accent Strip
  const spkGeo = makeRoundedBox(0.14 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.8);
  const spkMesh = makeMesh('backbox_speaker_l', spkGeo, matIron);
  spkMesh.position.set(-L.backboxW * 0.28, L.backboxY - L.backboxH * 0.37, L.backboxZ + L.backboxD * 0.5 + 0.006 * S);
  animGroup.add(spkMesh);
  spkGeo.dispose();

  const headerGlowGeo = makeRoundedBox(L.backboxW * 0.80, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.6);
  const headerGlow = makeMesh('backbox_top_accent', headerGlowGeo, matGlow, false);
  headerGlow.position.set(0, L.backboxY + L.backboxH * 0.43, L.backboxZ + L.backboxD * 0.5 + 0.004 * S);
  animGroup.add(headerGlow);
  headerGlowGeo.dispose();

  // Rear Backbox Service Hatch & Ventilation Louvers (for back_34 polish)
  const rearVentGeo = makeRecessedPanel(L.backboxW * 0.74, L.backboxH * 0.62, 0.030 * S, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('backbox_rear_service', rearVentGeo, matIron));
  rearVent.position.set(0, L.backboxY, L.backboxZ - L.backboxD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.backboxW * 0.56, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.backboxY + (0.075 - li * 0.045) * S, L.backboxZ - L.backboxD * 0.5 - 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearPlateGeo = makeRoundedBox(0.22 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.8);
  const rearPlate = makeMesh('cabinet_rear_power_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.footH + L.cabH * 0.48, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 3. Articulated Spring-Loaded Plunger (prismatic_slide on +X front apron)
  const plungerPivot = markNamedPart(mountPivotAtLocal('drawer_plunger_pivot', animGroup, [L.shooterWallX + L.shooterLaneW * 0.5, L.footH + L.cabH * 0.56, L.cabD * 0.5 + 0.018 * S], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, 0.088 * S] },
    defaultOpenRatio: flipperAction
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_pull_offset', [0, 0, 0], [0, 0, flipperAction * 0.072 * S]);

  const plungerCollarGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const plungerCollar = makeMesh('plunger_collar', plungerCollarGeo, matChrome);
  plungerCollar.rotation.x = Math.PI * 0.5;
  plungerCollar.position.set(L.shooterWallX + L.shooterLaneW * 0.5, L.footH + L.cabH * 0.56, L.cabD * 0.5 - 0.004 * S);
  animGroup.add(plungerCollar);
  plungerCollarGeo.dispose();

  const plungerRodGeo = makeLatheProfile([
    [0, -0.09 * S], [0.0075 * S, -0.09 * S], [0.0075 * S, 0.068 * S], [0, 0.068 * S]
  ], 10);
  const plungerRod = markNamedPart(makeMesh('plunger_rod', plungerRodGeo, matChrome));
  plungerRod.rotation.x = Math.PI * 0.5;
  plungerOffset.add(plungerRod);
  plungerRodGeo.dispose();

  const plungerSpringGeo = wrapRibbonOnSurface(0.013 * S, 0.004 * S, 0.056 * S, {
    turns: 5.5, samples: 44, thickness: 0.0035 * S, width: 0.0045 * S, profile: 'round'
  });
  const plungerSpring = makeMesh('plunger_spring', plungerSpringGeo, matChrome);
  plungerSpring.rotation.x = Math.PI * 0.5;
  plungerOffset.add(plungerSpring);
  plungerSpringGeo.dispose();

  const plungerKnobGeo = makeLatheProfile([
    [0, 0.056 * S],
    [0.012 * S, 0.056 * S],
    [L.rKnob, 0.068 * S],
    [L.rKnob * 0.96, 0.092 * S],
    [L.rKnob * 0.55, 0.102 * S],
    [0, 0.104 * S]
  ], 14);
  const plungerKnob = markNamedPart(makeMesh('plunger_knob', plungerKnobGeo, matTrim));
  plungerKnob.rotation.x = Math.PI * 0.5;
  plungerOffset.add(plungerKnob);
  plungerKnobGeo.dispose();

  // 4. Tilted Playfield Deck & Printed Playfield Canvas Art
  const playfieldGroup = makeGroup('playfield_deck_group');
  playfieldGroup.position.set(0, L.playfieldBaseY, 0.015 * S);
  playfieldGroup.rotation.x = L.playfieldTilt;
  animGroup.add(playfieldGroup);

  const deckGeo = makeRoundedBox(L.playW, L.deckThick, L.playD, 0.006 * S, 1, 2.8);
  const deckMesh = markNamedPart(makeMesh('playfield_deck', deckGeo, matDeckBase));
  deckMesh.position.set(0, 0, 0);
  playfieldGroup.add(deckMesh);
  deckGeo.dispose();

  const deckTopY = L.deckThick * 0.5;

  const matPlayfieldArt = makeCanvasDecal('mat_playfield_art_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.deckBg;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle radial starburst in center
    const cx = w * 0.45;
    const cy = h * 0.52;
    for (let i = 0; i < 16; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      const a0 = (i / 16) * Math.PI * 2;
      const a1 = ((i + 0.5) / 16) * Math.PI * 2;
      ctx2d.arc(cx, cy, w * 0.55, a0, a1);
      ctx2d.closePath();
      ctx2d.fillStyle = i % 2 === 0 ? 'rgba(255, 202, 58, 0.10)' : 'rgba(0, 229, 255, 0.07)';
      ctx2d.fill();
    }

    // Center bonus multiplier rings
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BONUS', cx, cy - 6, 120);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('2X  5X', cx, cy + 28, 120);

    // Multiplier chevron diamonds leading down to flippers
    const chevColors = ['#FF3B6B', '#FF9E2C', '#00E5FF'];
    for (let ci = 0; ci < 3; ci++) {
      const yy = cy + 108 + ci * 40;
      ctx2d.fillStyle = chevColors[ci];
      ctx2d.beginPath();
      ctx2d.moveTo(cx, yy - 14);
      ctx2d.lineTo(cx + 22, yy);
      ctx2d.lineTo(cx, yy + 14);
      ctx2d.lineTo(cx - 22, yy);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Right shooter lane guide stripes
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx2d.fillRect(w * 0.87, 30, w * 0.11, h - 60);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    for (let sy = 90; sy < h - 80; sy += 46) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.90, sy);
      ctx2d.lineTo(w * 0.925, sy - 16);
      ctx2d.lineTo(w * 0.95, sy);
      ctx2d.stroke();
    }

    // Outer decorative border
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
  }, { width: 512, height: 512, transparent: false, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('playfield_art_decal', deckMesh, matPlayfieldArt, [L.playW * 0.96, L.playD * 0.96], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: playfieldGroup
  });

  // Shooter Lane Divider Wall & Top Arch Wire Guide Rail
  const shooterWallLen = L.playD * 0.72;
  const shooterWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, shooterWallLen, 0.005 * S, 1, smooth));
  const shooterWall = markNamedPart(makeMesh('shooter_lane_wall', shooterWallGeo, matChrome));
  shooterWall.position.set(L.shooterWallX, deckTopY + 0.018 * S, L.playD * 0.12);
  playfieldGroup.add(shooterWall);
  shooterWallGeo.dispose();

  const archPts = [];
  const archR = L.playW * 0.45;
  const archZCenter = -L.playD * 0.5 + archR + 0.025 * S;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = Math.PI * (0.04 + t * 0.92);
    archPts.push([
      Math.cos(ang) * archR,
      deckTopY + 0.028 * S,
      archZCenter - Math.sin(ang) * (archR * 0.84)
    ]);
  }
  const archRailGeo = makeTaperedTube(archPts, L.rRail, 24, 8, { capEnds: true });
  const archRail = markNamedPart(makeMesh('upper_arch_rail', archRailGeo, matChrome));
  playfieldGroup.add(archRail);
  archRailGeo.dispose();

  // Upper Rollover Lane Dividers & Glowing Lane Arrows
  const laneDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.032 * S, 0.11 * S, 0.004 * S, 1, smooth));
  const laneArrowGeo = makeBeveledExtrude(
    [[0, 0.022 * S], [0.016 * S, -0.016 * S], [-0.016 * S, -0.016 * S]],
    0.009 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  for (let i = 0; i < 4; i++) {
    const lx = L.mainCenterX + (-1.5 + i) * 0.088 * S;
    const div = makeMesh(`rollover_divider_${i + 1}`, laneDivGeo, matTrim);
    div.position.set(lx, deckTopY + 0.014 * S, -L.playD * 0.30);
    playfieldGroup.add(div);
    if (i < 3) {
      const arrow = makeMesh(`rollover_arrow_${i + 1}`, laneArrowGeo, matGlow, false);
      arrow.position.set(lx + 0.044 * S, deckTopY + 0.004 * S, -L.playD * 0.30);
      playfieldGroup.add(arrow);
    }
  }
  laneDivGeo.dispose();
  laneArrowGeo.dispose();

  // 5. Three Sculpted Mushroom Pop-Bumpers (Upper-Mid Triangle)
  const bumperSkirtGeo = makeLatheProfile([
    [0, 0],
    [L.rBumper * 0.96, 0],
    [L.rBumper * 0.80, 0.014 * S],
    [L.rBumper * 0.56, 0.018 * S],
    [L.rBumper * 0.52, 0.046 * S],
    [0, 0.046 * S]
  ], 16);
  const bumperGlowGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rBumper * 0.72, 0.022 * S],
    [L.rBumper * 0.76, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  const bumperCapGeo = makeLatheProfile([
    [0, 0.040 * S],
    [L.rBumper * 1.04, 0.040 * S],
    [L.rBumper * 1.06, 0.056 * S],
    [L.rBumper * 0.88, 0.068 * S],
    [0, 0.072 * S]
  ], 18);

  const bumperPositions = [
    [L.mainCenterX - 0.115 * S, -L.playD * 0.12, '100'],
    [L.mainCenterX + 0.105 * S, -L.playD * 0.10, '250'],
    [L.mainCenterX - 0.008 * S,  L.playD * 0.01, '500']
  ];

  for (let bi = 0; bi < bumperPositions.length; bi++) {
    const [bx, bz, scoreLabel] = bumperPositions[bi];
    const skirt = makeMesh(`pop_bumper_skirt_${bi + 1}`, bumperSkirtGeo, matChrome);
    skirt.position.set(bx, deckTopY - 0.004 * S, bz);
    playfieldGroup.add(skirt);

    const glowRing = makeMesh(`pop_bumper_glow_${bi + 1}`, bumperGlowGeo, matGlow, false);
    glowRing.position.set(bx, deckTopY - 0.002 * S, bz);
    playfieldGroup.add(glowRing);

    const cap = markNamedPart(makeMesh(`pop_bumper_cap_${bi + 1}`, bumperCapGeo, matBumper));
    cap.position.set(bx, deckTopY - 0.002 * S, bz);
    playfieldGroup.add(cap);

    const matCapDecal = makeCanvasDecal(`mat_bumper_decal_${bi + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.stroke();
      ctx2d.fillStyle = '#1B2D5C';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(scoreLabel, w * 0.5, h * 0.52, w * 0.72);
    }, { size: 128, clipCircle: true, roughness: 0.28, metalness: 0.04 });

    mountSurfaceDecal(`pop_bumper_label_${bi + 1}`, cap, matCapDecal, [L.rBumper * 1.45, L.rBumper * 1.45], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: playfieldGroup
    });
  }
  bumperSkirtGeo.dispose();
  bumperGlowGeo.dispose();
  bumperCapGeo.dispose();

  // 6. Twin Slingshot Kickers & Inlane Guide Rails
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost, 0], [L.rPost, 0.042 * S], [L.rPost * 1.2, 0.048 * S], [0, 0.052 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const baseX = L.mainCenterX + sx * (L.mainPlayW * 0.34);
    const p1 = [baseX - sx * 0.055 * S, deckTopY + 0.018 * S, L.playD * 0.24];
    const p2 = [baseX + sx * 0.032 * S, deckTopY + 0.018 * S, L.playD * 0.13];
    const p3 = [baseX + sx * 0.032 * S, deckTopY + 0.018 * S, L.playD * 0.28];

    const slingTri = makeBeveledExtrude([
      [p1[0] - baseX, -(p1[2] - L.playD * 0.215)],
      [p2[0] - baseX, -(p2[2] - L.playD * 0.215)],
      [p3[0] - baseX, -(p3[2] - L.playD * 0.215)]
    ], 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 });
    const slingCap = markNamedPart(makeMesh(`slingshot_cap_${tag}`, slingTri, matTrim));
    slingCap.position.set(baseX, deckTopY + 0.036 * S, L.playD * 0.215);
    playfieldGroup.add(slingCap);
    slingTri.dispose();

    const bandGeo = makeTaperedTube([p1, p2, p3], 0.009 * S, 24, 8, { closed: true });
    const band = makeMesh(`slingshot_rubber_${tag}`, bandGeo, matRubber);
    playfieldGroup.add(band);
    bandGeo.dispose();

    for (const [pi, pt] of [[1, p1], [2, p2], [3, p3]]) {
      const post = makeMesh(`slingshot_post_${tag}_${pi}`, postGeo, matChrome);
      post.position.set(pt[0], deckTopY - 0.004 * S, pt[2]);
      playfieldGroup.add(post);
    }

    // Inlane wire guide leading cleanly toward flipper pivot
    const railPts = [
      [L.mainCenterX + sx * (L.mainPlayW * 0.44), deckTopY + 0.022 * S, L.playD * 0.14],
      [L.mainCenterX + sx * (L.mainPlayW * 0.44), deckTopY + 0.022 * S, L.playD * 0.30],
      [L.mainCenterX + sx * 0.165 * S, deckTopY + 0.022 * S, L.playD * 0.355]
    ];
    const inlaneGeo = makeTaperedTube(railPts, L.rRail * 0.85, 16, 8, { capEnds: true });
    const inlane = makeMesh(`inlane_rail_${tag}`, inlaneGeo, matChrome);
    playfieldGroup.add(inlane);
    inlaneGeo.dispose();
  }
  postGeo.dispose();

  // Asymmetric Left Target Bank (3 glowing drop targets along left wall)
  const targetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.036 * S, 0.004 * S, 1, 2.8));
  for (let ti = 0; ti < 3; ti++) {
    const tgt = makeMesh(`drop_target_${ti + 1}`, targetGeo, matGlow, false);
    tgt.position.set(-L.playW * 0.5 + 0.024 * S, deckTopY + 0.016 * S, -L.playD * 0.06 + ti * 0.052 * S);
    playfieldGroup.add(tgt);
  }
  targetGeo.dispose();

  // 7. Articulated Left & Right Flippers (Zeroed Rest Pose + Preview Offset)
  const flipperLen = 0.135 * S;
  const flipperPivotZ = L.playD * 0.355;
  const flipperPivotX = 0.155 * S;
  const restTiltRad = 0.34;
  const flipSweepRad = 0.62;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const dir = -sx;
    const fPivot = markNamedPart(mountPivotAtLocal(
      `flipper_${tag}_pivot`,
      playfieldGroup,
      [L.mainCenterX + sx * flipperPivotX, deckTopY + 0.018 * S, flipperPivotZ],
      {
        role: 'flipper_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sx < 0 ? { y: [-8, 48] } : { y: [-48, 8] },
        defaultOpenRatio: flipperAction
      }
    ));

    const previewYaw = sx < 0
      ? (-restTiltRad + flipperAction * flipSweepRad)
      : (restTiltRad - flipperAction * flipSweepRad);
    const fOffset = makeOffsetGroup(fPivot, `flipper_${tag}_offset`, { rot: [0, previewYaw, 0] });

    const batGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.019 * S],
      [dir * flipperLen, 0.010 * S],
      [dir * flipperLen, -0.010 * S],
      [0, -0.019 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const bat = markNamedPart(makeMesh(`flipper_bat_${tag}`, batGeo, matBumper));
    fOffset.add(bat);
    batGeo.dispose();

    const rubGeo = makeBeveledExtrude([
      [-dir * 0.003 * S, 0.023 * S],
      [dir * (flipperLen + 0.004 * S), 0.014 * S],
      [dir * (flipperLen + 0.004 * S), -0.014 * S],
      [-dir * 0.003 * S, -0.023 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const rub = makeMesh(`flipper_rubber_${tag}`, rubGeo, matRubber);
    rub.position.y = -0.001 * S;
    fOffset.add(rub);
    rubGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -0.014 * S], [0.014 * S, -0.014 * S], [0.014 * S, 0.016 * S], [0, 0.019 * S]
    ], 12);
    const hub = makeMesh(`flipper_hub_${tag}`, hubGeo, matChrome);
    fOffset.add(hub);
    hubGeo.dispose();
  }

  // Lower Apron Guard Cards (flanking the drain below flippers)
  const apronGeo = makeBeveledExtrude([
    [-L.mainPlayW * 0.48, 0],
    [-0.08 * S, 0],
    [-0.08 * S, 0.055 * S],
    [-L.mainPlayW * 0.48, 0.115 * S]
  ], 0.028 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const apronL = makeMesh('lower_apron_l', apronGeo, matIron);
  apronL.position.set(L.mainCenterX, deckTopY + 0.014 * S, L.playD * 0.48);
  playfieldGroup.add(apronL);
  apronGeo.dispose();

  const apronRGeo = makeBeveledExtrude([
    [0.08 * S, 0],
    [L.mainPlayW * 0.48, 0],
    [L.mainPlayW * 0.48, 0.115 * S],
    [0.08 * S, 0.055 * S]
  ], 0.028 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const apronR = makeMesh('lower_apron_r', apronRGeo, matIron);
  apronR.position.set(L.mainCenterX, deckTopY + 0.014 * S, L.playD * 0.48);
  playfieldGroup.add(apronR);
  apronRGeo.dispose();

  // Chrome Pinball Sphere resting in Shooter Lane
  const ballGeo = new THREE.SphereGeometry(L.rBall, 16, 12);
  const ballMesh = markNamedPart(makeMesh('chrome_pinball', ballGeo, matBall));
  ballMesh.position.set(L.shooterWallX + L.shooterLaneW * 0.5, deckTopY + L.rBall - 0.002 * S, L.playD * 0.28);
  playfieldGroup.add(ballMesh);
  ballGeo.dispose();

  // 8. Optional Elevated Sweeping Wireform / Polycarbonate Loop Ramp (hasUpperRamp)
  if (L.hasUpperRamp) {
    const rampCenterPts = [
      [L.mainCenterX - 0.18 * S, deckTopY + 0.018 * S, -L.playD * 0.02],
      [L.mainCenterX - 0.22 * S, deckTopY + 0.095 * S, -L.playD * 0.24],
      [L.mainCenterX - 0.06 * S, deckTopY + 0.135 * S, -L.playD * 0.36],
      [L.mainCenterX + 0.16 * S, deckTopY + 0.125 * S, -L.playD * 0.28],
      [L.mainCenterX + 0.21 * S, deckTopY + 0.090 * S, -L.playD * 0.08],
      [L.mainCenterX + 0.20 * S, deckTopY + 0.048 * S,  L.playD * 0.14]
    ];

    const rampDeckGeo = makeTaperedTube(rampCenterPts, 0.032 * S, 28, 8, {
      profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0], capEnds: true
    });
    const rampDeck = markNamedPart(makeMesh('upper_loop_ramp_deck', rampDeckGeo, matRampGlass, false));
    playfieldGroup.add(rampDeck);
    rampDeckGeo.dispose();

    for (const sideOff of [-0.028 * S, 0.028 * S]) {
      const railPts = rampCenterPts.map(([px, py, pz]) => [px + sideOff * 0.75, py + 0.018 * S, pz]);
      const rGeo = makeTaperedTube(railPts, 0.0055 * S, 28, 6, { capEnds: true });
      const rMesh = makeMesh(`upper_ramp_rail_${sideOff < 0 ? 'l' : 'r'}`, rGeo, matChrome);
      playfieldGroup.add(rMesh);
      rGeo.dispose();
    }

    // 4 Support Struts anchoring elevated ramp solidly into playfield deck
    for (const [si, pt] of [[1, rampCenterPts[1]], [2, rampCenterPts[2]], [3, rampCenterPts[3]], [4, rampCenterPts[4]]]) {
      makeStrutBetween(
        `ramp_support_${si}`,
        [pt[0], deckTopY - 0.006 * S, pt[2]],
        [pt[0], pt[1] - 0.004 * S, pt[2]],
        0.0065 * S,
        matChrome,
        { embed: 0.006 * S, radialSeg: 8, parent: playfieldGroup }
      );
    }

    // Illuminated Ramp Entry Gate Arch
    const gatePts = [
      [rampCenterPts[0][0] - 0.042 * S, deckTopY - 0.004 * S, rampCenterPts[0][2]],
      [rampCenterPts[0][0] - 0.042 * S, deckTopY + 0.072 * S, rampCenterPts[0][2]],
      [rampCenterPts[0][0] + 0.042 * S, deckTopY + 0.072 * S, rampCenterPts[0][2]],
      [rampCenterPts[0][0] + 0.042 * S, deckTopY - 0.004 * S, rampCenterPts[0][2]]
    ];
    const gateGeo = makeTaperedTube(gatePts, 0.0075 * S, 16, 8, { capEnds: true });
    const gateMesh = markNamedPart(makeMesh('ramp_entry_gate', gateGeo, matGlow, false));
    playfieldGroup.add(gateMesh);
    gateGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', playfieldGroup, [L.mainCenterX, deckTopY + 0.025 * S, L.playD * 0.05], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.backboxY + L.backboxH * 0.5, L.backboxZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', playfieldGroup, [L.shooterWallX + L.shooterLaneW * 0.5, deckTopY + L.rBall, L.playD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'projectile']
  });

  addAutoCollider(cabMesh, {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(backbox, {
    name: 'col_backbox_header',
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