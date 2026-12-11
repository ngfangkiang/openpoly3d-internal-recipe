// Asset: mp3_player_classic | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized classic click-wheel portable MP3 player with recessed LCD, chrome rear shell, optional charging dock & wired retro earbuds.

export const meta = {
  id: 'mp3_player_classic',
  name: 'Classic MP3 Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'retro_electronics', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'mp3', 'music_player', 'gadget', 'portable_audio', 'click_wheel', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center edge of the player for status indicators or small desk props',
    slot_1: 'Top 3.5mm audio jack anchor for headphone plugs or audio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'stealth_black', 'retro_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.15,
      min: 0.11,
      max: 0.22,
      step: 0.01
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHeadphonePlug: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Silver Docked',
      values: { colorway: 'classic_silver', accentColor: '', bodyThickness: 0.15, hasChargingDock: true, hasHeadphonePlug: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Stealth Pocket',
      values: { colorway: 'stealth_black', accentColor: '', bodyThickness: 0.11, hasChargingDock: false, hasHeadphonePlug: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '160GB Studio Bundle',
      values: { colorway: 'classic_silver', accentColor: '', bodyThickness: 0.22, hasChargingDock: true, hasHeadphonePlug: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Backlit Session',
      values: { colorway: 'stealth_black', accentColor: '#00E5FF', bodyThickness: 0.16, hasChargingDock: true, hasHeadphonePlug: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Coral Portable',
      values: { colorway: 'retro_coral', accentColor: '#FF9E2C', bodyThickness: 0.14, hasChargingDock: false, hasHeadphonePlug: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_cassette_walkman',
    'classic_boombox_stereo',
    'vinyl_turntable_deck',
    'crt_desktop_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'stealth_black', 'retro_coral'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyThickness = clamp(options.bodyThickness, 0.11, 0.22, 0.15);
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const hasHeadphonePlug = options.hasHeadphonePlug !== undefined ? Boolean(options.hasHeadphonePlug) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyThickness, hasChargingDock, hasHeadphonePlug, nightMode, scale: S
  });

  const PALETTES = {
    classic_silver: {
      face: '#DCE2E8',
      chrome: '#C8D2DC',
      wheel: '#F2F5F8',
      dock: '#F0F3F6',
      rubber: '#343A42',
      cable: '#EAEFF4',
      hold: '#FF8A2B',
      glow: '#00D4FF'
    },
    stealth_black: {
      face: '#333942',
      chrome: '#6E7784',
      wheel: '#232830',
      dock: '#2A3038',
      rubber: '#1C2026',
      cable: '#2E343E',
      hold: '#FF5A36',
      glow: '#00E5FF'
    },
    retro_coral: {
      face: '#E86A58',
      chrome: '#D2D8E0',
      wheel: '#FFF6EC',
      dock: '#F6EDE4',
      rubber: '#3D3532',
      cable: '#F5ECE2',
      hold: '#FFB833',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const dockPadH = 0.016 * S;
  const dockH = 0.16 * S;
  const dockW = 0.78 * S;
  const dockD = 0.42 * S;
  const footH = 0.014 * S;
  const bodyW = 0.56 * S;
  const bodyH = 0.92 * S;
  const bodyD = bodyThickness * S;
  const bodyBottomY = hasChargingDock ? (dockPadH + dockH - 0.055 * S) : footH;
  const bodyCenterY = bodyBottomY + bodyH * 0.5;
  const bodyTopY = bodyBottomY + bodyH;
  const faceFrontZ = bodyD * 0.5 + 0.014 * S;
  const screenW = bodyW * 0.80;
  const screenH = bodyH * 0.36;
  const screenY = bodyBottomY + bodyH * 0.72;
  const wheelY = bodyBottomY + bodyH * 0.28;
  const rWheel = bodyW * 0.34;
  const rCenter = rWheel * 0.37;
  const jackX = -bodyW * 0.24;
  const holdX = bodyW * 0.20;
  const rJack = 0.028 * S;
  const rCable = 0.011 * S;
  const rEarbud = 0.044 * S;

  const L = strictLayout({
    S,
    dockPadH,
    dockH,
    dockW,
    dockD,
    footH,
    bodyW,
    bodyH,
    bodyD,
    bodyBottomY,
    bodyCenterY,
    bodyTopY,
    faceFrontZ,
    screenW,
    screenH,
    screenY,
    wheelY,
    rWheel,
    rCenter,
    jackX,
    holdX,
    rJack,
    rCable,
    rEarbud
  });

  const matFace = makeMat('mat_mp3_faceplate', 'primary_surface', {
    color: pal.face,
    roughness: 0.34,
    metalness: 0.28,
    hdrMetalness: 0.68,
    hdrClearcoat: 0.35,
    microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_mp3_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWheel = makeMat('mat_mp3_wheel', 'secondary_trim', {
    color: pal.wheel,
    roughness: 0.72,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matDock = makeMat('mat_mp3_dock', 'secondary_trim', {
    color: pal.dock,
    roughness: 0.42,
    metalness: 0.06,
    hdrClearcoat: 0.45
  });
  const matRubber = makeMat('mat_mp3_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCable = makeMat('mat_mp3_cable', 'cloth_accent', {
    color: pal.cable,
    roughness: 0.64,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_mp3_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHold = makeMat('mat_mp3_hold', 'secondary_trim', {
    color: pal.hold,
    roughness: 0.46,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_mp3_glass', 'glass_clear', {
    color: '#D8EEFA',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_mp3_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_mp3_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#13243B');
    grad.addColorStop(1, '#0A1320');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.fillRect(0, 0, w, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('NOW PLAYING', 22, 37, 260);

    ctx2d.strokeStyle = '#6CE5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w - 84, 15, 56, 26);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 79, 20, 38, 16);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.fillRect(w - 28, 22, 6, 12);

    ctx2d.fillStyle = '#203652';
    ctx2d.fillRect(24, 78, 148, 148);
    const artGrad = ctx2d.createLinearGradient(24, 78, 172, 226);
    artGrad.addColorStop(0, '#FF6B4A');
    artGrad.addColorStop(0.5, '#FF9E2C');
    artGrad.addColorStop(1, '#2F6FD6');
    ctx2d.fillStyle = artGrad;
    ctx2d.fillRect(32, 86, 132, 132);
    ctx2d.fillStyle = '#0F1B2B';
    ctx2d.beginPath();
    ctx2d.arc(98, 152, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFD166';
    ctx2d.beginPath();
    ctx2d.arc(98, 152, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('Midnight Synth', 194, 118, 294);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('Retro Wave FM', 194, 154, 294);
    ctx2d.fillStyle = '#A8B8CC';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('04 / 12  ·  320 kbps', 194, 188, 294);

    const bars = [18, 34, 52, 28, 44, 60, 36, 22, 48, 30];
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#00E5FF' : '#56E39F';
      ctx2d.fillRect(194 + i * 28, 226 - bars[i] * 0.45, 18, bars[i] * 0.45);
    }

    ctx2d.fillStyle = '#243B55';
    ctx2d.fillRect(24, 272, w - 48, 22);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 272, (w - 48) * 0.64, 22);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('2:14', 24, 330, 120);
    ctx2d.fillText('-1:18', w - 102, 330, 90);
  }, {
    width: 512,
    height: 360,
    transparent: false,
    roughness: 0.18,
    metalness: 0.06,
    dayEmissive: '#4AB8FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matWheelDecal = makeCanvasDecal('mat_mp3_wheel_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#6E7784';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MENU', w * 0.5, h * 0.16, 110);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('|<', w * 0.16, h * 0.50, 56);
    ctx2d.fillText('>|', w * 0.84, h * 0.50, 56);
    ctx2d.fillText('>||', w * 0.50, h * 0.84, 72);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.55,
    metalness: 0.05
  });

  const matBackDecal = makeCanvasDecal('mat_mp3_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 16, h * 0.34);
    ctx2d.lineTo(w * 0.5 + 18, h * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#4B5563';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CLASSIC 160GB', w * 0.5, h * 0.66, 360);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('DIGITAL AUDIO · MODEL A104', w * 0.5, h * 0.84, 420);
  }, {
    width: 512,
    height: 256,
    roughness: 0.28,
    metalness: 0.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mp3_faceplate) matByName.mat_mp3_faceplate.color.set(p.face);
    if (matByName.mat_mp3_chrome) matByName.mat_mp3_chrome.color.set(p.chrome);
    if (matByName.mat_mp3_wheel) matByName.mat_mp3_wheel.color.set(p.wheel);
    if (matByName.mat_mp3_dock) matByName.mat_mp3_dock.color.set(p.dock);
    if (matByName.mat_mp3_rubber) matByName.mat_mp3_rubber.color.set(p.rubber);
    if (matByName.mat_mp3_cable) matByName.mat_mp3_cable.color.set(p.cable);
    if (matByName.mat_mp3_hold) matByName.mat_mp3_hold.color.set(p.hold);
    if (matByName.mat_mp3_glow) {
      matByName.mat_mp3_glow.color.set(g);
      setDayEmissive(matByName.mat_mp3_glow, g, 0.24);
      setNightEmissive(matByName.mat_mp3_glow, g, 1.45);
    }
    if (matByName.mat_mp3_screen_decal) {
      setDayEmissive(matByName.mat_mp3_screen_decal, '#4AB8FF', 0.22);
      setNightEmissive(matByName.mat_mp3_screen_decal, g, 1.15);
    }
  });

  const backShellGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, 3, 2.6);
  const backShell = markNamedPart(makeMesh('mp3_back_shell', backShellGeo, matChrome));
  backShell.position.set(0, L.bodyCenterY, 0);
  animGroup.add(backShell);
  backShellGeo.dispose();

  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, L.bodyH * 0.965, 0.036 * S, 0.036 * S, 3, 2.55));
  const faceplate = markNamedPart(makeMesh('mp3_front_faceplate', faceplateGeo, matFace));
  faceplate.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(faceplate);
  faceplateGeo.dispose();

  const midBandGeo = makeRoundedBox(L.bodyW + 0.008 * S, L.bodyH + 0.008 * S, 0.018 * S, 0.044 * S, 2, roleProfile.smoothness);
  const midBand = makeMesh('mp3_perimeter_trim', midBandGeo, matChrome);
  midBand.position.set(0, L.bodyCenterY, L.bodyD * 0.36);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.screenW, L.screenH, 0.026 * S, 0.024 * S, 0.015 * S, 0.005 * S);
  const screenBezel = markNamedPart(makeMesh('mp3_screen_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(0, L.screenY, L.faceFrontZ + 0.008 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const lcdBackerGeo = makeRoundedBox(L.screenW - 0.046 * S, L.screenH - 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const lcdBacker = markNamedPart(makeMesh('mp3_screen_lcd_backer', lcdBackerGeo, matRubber));
  lcdBacker.position.set(0, L.screenY, L.faceFrontZ + 0.006 * S);
  animGroup.add(lcdBacker);
  lcdBackerGeo.dispose();

  mountSurfaceDecal('mp3_screen_lcd_face', lcdBacker, matScreenDecal, [L.screenW - 0.056 * S, L.screenH - 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW - 0.042 * S, L.screenH - 0.042 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const screenGlass = markNamedPart(makeMesh('mp3_screen_glass', glassGeo, matGlass, false));
  screenGlass.position.set(0, L.screenY, L.faceFrontZ + 0.022 * S);
  animGroup.add(screenGlass);
  glassGeo.dispose();

  const wheelBezelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rWheel + 0.016 * S, -0.012 * S],
    [L.rWheel + 0.016 * S, 0.006 * S],
    [L.rWheel + 0.008 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 28);
  const wheelBezel = makeMesh('mp3_wheel_bezel', wheelBezelGeo, matChrome);
  wheelBezel.rotation.x = Math.PI * 0.5;
  wheelBezel.position.set(0, L.wheelY, L.faceFrontZ + 0.002 * S);
  animGroup.add(wheelBezel);
  wheelBezelGeo.dispose();

  const wheelDiscGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rWheel, -0.010 * S],
    [L.rWheel, 0.012 * S],
    [L.rWheel - 0.008 * S, 0.017 * S],
    [0, 0.017 * S]
  ], 28);
  const clickWheel = markNamedPart(makeMesh('mp3_click_wheel', wheelDiscGeo, matWheel));
  clickWheel.rotation.x = Math.PI * 0.5;
  clickWheel.position.set(0, L.wheelY, L.faceFrontZ + 0.005 * S);
  animGroup.add(clickWheel);
  wheelDiscGeo.dispose();

  mountSurfaceDecal('mp3_wheel_legend', clickWheel, matWheelDecal, [L.rWheel * 1.82, L.rWheel * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const centerBtnGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rCenter, -0.008 * S],
    [L.rCenter, 0.014 * S],
    [L.rCenter - 0.008 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 24);
  const centerBtn = markNamedPart(makeMesh('mp3_wheel_center_btn', centerBtnGeo, matFace));
  centerBtn.rotation.x = Math.PI * 0.5;
  centerBtn.position.set(0, L.wheelY, L.faceFrontZ + 0.011 * S);
  animGroup.add(centerBtn);
  centerBtnGeo.dispose();

  const wheelGlowGeo = new THREE.TorusGeometry(L.rCenter + 0.008 * S, 0.0045 * S, 8, 24);
  const wheelGlow = makeMesh('mp3_wheel_glow_ring', wheelGlowGeo, matGlow, false);
  wheelGlow.position.set(0, L.wheelY, L.faceFrontZ + 0.024 * S);
  animGroup.add(wheelGlow);
  wheelGlowGeo.dispose();

  const holdSlotGeo = makeRecessedPanel(0.115 * S, 0.022 * S, 0.044 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const holdSlot = markNamedPart(makeMesh('mp3_hold_switch_slot', holdSlotGeo, matRubber));
  holdSlot.position.set(L.holdX, L.bodyTopY + 0.002 * S, 0);
  animGroup.add(holdSlot);
  holdSlotGeo.dispose();

  const holdSliderGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const holdSlider = markNamedPart(makeMesh('mp3_hold_switch_slider', holdSliderGeo, matHold));
  holdSlider.position.set(L.holdX - 0.018 * S, L.bodyTopY + 0.011 * S, 0);
  animGroup.add(holdSlider);
  holdSliderGeo.dispose();

  const jackCollarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rJack, -0.012 * S],
    [L.rJack, 0.008 * S],
    [L.rJack * 0.78, 0.013 * S],
    [0, 0.013 * S]
  ], 18);
  const jackCollar = markNamedPart(makeMesh('mp3_audio_jack_collar', jackCollarGeo, matChrome));
  jackCollar.position.set(L.jackX, L.bodyTopY + 0.001 * S, 0);
  animGroup.add(jackCollar);
  jackCollarGeo.dispose();

  const jackCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rJack * 0.52, 0],
    [L.rJack * 0.52, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const jackCore = makeMesh('mp3_audio_jack_port', jackCoreGeo, matRubber);
  jackCore.position.set(L.jackX, L.bodyTopY + 0.002 * S, 0);
  animGroup.add(jackCore);
  jackCoreGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`mp3_side_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
    screw.rotation.z = Math.PI * 0.5;
    screw.position.set(sx * (L.bodyW * 0.5 + 0.001 * S), L.bodyBottomY + L.bodyH * 0.52, -L.bodyD * 0.14);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  mountSurfaceDecal('mp3_back_engraving', backShell, matBackDecal, [L.bodyW * 0.72, L.bodyH * 0.28], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearStripGeo = makeRoundedBox(L.bodyW * 0.52, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.5);
  const rearStrip = makeMesh('mp3_rear_grip_strip', rearStripGeo, matFace);
  rearStrip.position.set(0, L.bodyBottomY + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearStrip);
  rearStripGeo.dispose();

  if (hasChargingDock) {
    const dockPadGeo = makeRoundedBox(L.dockW * 0.94, L.dockPadH, L.dockD * 0.92, 0.006 * S, 2, 2.4);
    const dockPad = makeMesh('mp3_dock_rubber_pad', dockPadGeo, matRubber);
    dockPad.position.set(0, L.dockPadH * 0.5, 0);
    animGroup.add(dockPad);
    dockPadGeo.dispose();

    const dockBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.036 * S, 3, 2.6, 0.92));
    const dockBase = markNamedPart(makeMesh('mp3_dock_base', dockBaseGeo, matDock));
    dockBase.position.set(0, L.dockPadH + L.dockH * 0.5, 0);
    animGroup.add(dockBase);
    dockBaseGeo.dispose();

    const dockCollarGeo = makeRecessedPanel(L.bodyW + 0.06 * S, 0.034 * S, L.bodyD + 0.06 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
    const dockCollar = markNamedPart(makeMesh('mp3_dock_cradle_trim', dockCollarGeo, matChrome));
    dockCollar.position.set(0, L.dockPadH + L.dockH + 0.002 * S, 0);
    animGroup.add(dockCollar);
    dockCollarGeo.dispose();

    const irPillGeo = makeRoundedBox(0.11 * S, 0.034 * S, 0.018 * S, 0.012 * S, 2, 2.5);
    const irPill = markNamedPart(makeMesh('mp3_dock_ir_sensor', irPillGeo, matRubber));
    irPill.position.set(0, L.dockPadH + L.dockH * 0.48, L.dockD * 0.48);
    animGroup.add(irPill);
    irPillGeo.dispose();

    const dockLedGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const dockLed = makeMesh('mp3_dock_status_led', dockLedGeo, matGlow, false);
    dockLed.position.set(0.14 * S, L.dockPadH + L.dockH * 0.48, L.dockD * 0.48);
    animGroup.add(dockLed);
    dockLedGeo.dispose();

    const rearPortGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.4);
    const rearUsb = makeMesh('mp3_dock_rear_port', rearPortGeo, matRubber);
    rearUsb.position.set(-0.08 * S, L.dockPadH + L.dockH * 0.45, -L.dockD * 0.48);
    animGroup.add(rearUsb);
    rearPortGeo.dispose();

    const lineOutGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.022 * S, -0.010 * S],
      [0.022 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 14);
    const lineOut = makeMesh('mp3_dock_rear_lineout', lineOutGeo, matBrass);
    lineOut.rotation.x = -Math.PI * 0.5;
    lineOut.position.set(0.12 * S, L.dockPadH + L.dockH * 0.45, -L.dockD * 0.48);
    animGroup.add(lineOut);
    lineOutGeo.dispose();

    addAutoCollider(dockBase, { name: 'col_mp3_dock', type: 'box', parentNode: animGroup, layer: 'prop' });
  } else {
    const bumperGeo = makeRoundedBox(0.14 * S, L.footH, L.bodyD * 0.68, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const bumper = makeMesh(`mp3_bottom_foot_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.28), L.footH * 0.5, 0);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const bottomPortGeo = makeRoundedBox(0.17 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.4);
    const bottomPort = makeMesh('mp3_bottom_30pin_port', bottomPortGeo, matBrass);
    bottomPort.position.set(0, L.bodyBottomY + 0.002 * S, 0);
    animGroup.add(bottomPort);
    bottomPortGeo.dispose();
  }

  if (hasHeadphonePlug) {
    const plugGeo = makeLatheProfile([
      [0, -0.014 * S],
      [0.014 * S, -0.014 * S],
      [0.014 * S, 0.008 * S],
      [0.022 * S, 0.012 * S],
      [0.022 * S, 0.068 * S],
      [0.014 * S, 0.074 * S],
      [0.012 * S, 0.095 * S],
      [0, 0.095 * S]
    ], 16);
    const plugMesh = markNamedPart(makeMesh('mp3_headphone_plug', plugGeo, matCable));
    plugMesh.position.set(L.jackX, L.bodyTopY + 0.008 * S, 0);
    animGroup.add(plugMesh);
    plugGeo.dispose();

    const plugRingGeo = new THREE.CylinderGeometry(0.0235 * S, 0.0235 * S, 0.012 * S, 14);
    const plugRing = makeMesh('mp3_plug_gold_ring', plugRingGeo, matBrass);
    plugRing.position.set(L.jackX, L.bodyTopY + 0.026 * S, 0);
    animGroup.add(plugRing);
    plugRingGeo.dispose();

    const sideClearX = -(hasChargingDock ? (L.dockW * 0.5 + 0.11 * S) : (L.bodyW * 0.5 + 0.13 * S));
    const splitPos = [sideClearX - 0.08 * S, 0.024 * S, 0.05 * S];
    const mainCablePts = [
      [L.jackX, L.bodyTopY + 0.095 * S, 0],
      [L.jackX - 0.09 * S, L.bodyTopY + 0.155 * S, -0.02 * S],
      [sideClearX + 0.02 * S, L.bodyTopY * 0.72, -0.04 * S],
      [sideClearX, L.bodyTopY * 0.34, -0.03 * S],
      [sideClearX - 0.02 * S, 0.034 * S, -0.01 * S],
      splitPos
    ];
    const mainCableGeo = makeTaperedTube(mainCablePts, L.rCable, 28, 8, { profile: 'round' });
    const mainCable = markNamedPart(makeMesh('mp3_earbud_cable_main', mainCableGeo, matCable));
    animGroup.add(mainCable);
    mainCableGeo.dispose();

    const splitterGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.5);
    const splitter = markNamedPart(makeMesh('mp3_cable_splitter', splitterGeo, matChrome));
    splitter.position.set(splitPos[0], splitPos[1], splitPos[2]);
    animGroup.add(splitter);
    splitterGeo.dispose();

    const earbudSpecs = [
      { tag: 'l', endPos: [sideClearX - 0.16 * S, L.rEarbud + 0.004 * S, 0.24 * S], midPos: [sideClearX - 0.15 * S, 0.024 * S, 0.15 * S], yaw: 0.38 },
      { tag: 'r', endPos: [sideClearX + 0.01 * S, L.rEarbud + 0.004 * S, 0.27 * S], midPos: [sideClearX - 0.02 * S, 0.024 * S, 0.17 * S], yaw: -0.42 }
    ];
    const budHeadGeo = makeLatheProfile([
      [0, -0.026 * S],
      [L.rEarbud * 0.58, -0.024 * S],
      [L.rEarbud * 0.92, -0.006 * S],
      [L.rEarbud * 0.92, 0.014 * S],
      [0, 0.016 * S]
    ], 16);
    const budFoamGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rEarbud, -0.008 * S],
      [L.rEarbud, 0.014 * S],
      [L.rEarbud * 0.72, 0.020 * S],
      [0, 0.020 * S]
    ], 16);
    const budStemGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.064 * S, 0.006 * S, 2, 2.4);

    for (const eb of earbudSpecs) {
      const branchGeo = makeTaperedTube([splitPos, eb.midPos, [eb.endPos[0], 0.022 * S, eb.endPos[2] - 0.032 * S]], L.rCable * 0.82, 14, 8, { profile: 'round' });
      animGroup.add(makeMesh(`mp3_earbud_branch_${eb.tag}`, branchGeo, matCable));
      branchGeo.dispose();

      const stem = makeMesh(`mp3_earbud_stem_${eb.tag}`, budStemGeo, matCable);
      stem.position.set(eb.endPos[0], 0.024 * S, eb.endPos[2] - 0.022 * S);
      stem.rotation.y = eb.yaw;
      animGroup.add(stem);

      const head = markNamedPart(makeMesh(`mp3_earbud_head_${eb.tag}`, budHeadGeo, matCable));
      head.position.set(eb.endPos[0], eb.endPos[1], eb.endPos[2]);
      head.rotation.set(Math.PI * 0.5, eb.yaw, 0);
      animGroup.add(head);

      const foam = makeMesh(`mp3_earbud_foam_${eb.tag}`, budFoamGeo, matRubber);
      foam.position.set(eb.endPos[0], eb.endPos[1], eb.endPos[2] + 0.012 * S);
      foam.rotation.set(Math.PI * 0.5, eb.yaw, 0);
      animGroup.add(foam);
    }
    budHeadGeo.dispose();
    budFoamGeo.dispose();
    budStemGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.bodyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.jackX, L.bodyTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([backShell, faceplate], {
    name: 'col_mp3_player',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}